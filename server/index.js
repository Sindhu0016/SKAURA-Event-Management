import cors from "cors"
import express from "express"
import nodemailer from "nodemailer"
import path from "path"
import { fileURLToPath } from "url"
import fs from "fs"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function loadEnvFile() {
  const envPath = path.join(__dirname, "..", ".env")
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const eq = trimmed.indexOf("=")
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (!(key in process.env) || process.env[key] === "") {
      process.env[key] = value
    }
  }
}

loadEnvFile()

const dataDir = path.join(__dirname, "data")
const dbPath = path.join(dataDir, "registrations.json")

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify({ registrations: [] }, null, 2))
}

function readDb() {
  return JSON.parse(fs.readFileSync(dbPath, "utf8"))
}

function writeDb(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2))
}

const NOTIFY_EMAILS = [
  "dasarisindhu61@gmail.com",
  "sindhudasari61@gmail.com",
]

const app = express()
app.use(cors())
app.use(express.json())

function isPlaceholderSecret(value) {
  if (!value) return true
  const cleaned = value.replace(/\s+/g, "").toLowerCase()
  return (
    cleaned.includes("xxxx") ||
    cleaned.includes("your_gmail") ||
    cleaned.includes("app_password") ||
    cleaned.length < 8
  )
}

function createTransporter() {
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()
  if (!user || !pass || isPlaceholderSecret(pass)) return null

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass: pass.replace(/\s+/g, "") },
  })
}

async function sendViaFormSubmit(payload) {
  const primary = NOTIFY_EMAILS[0]
  const body = new URLSearchParams()
  for (const [key, value] of Object.entries({
    name: payload.name,
    organization: payload.organization || "",
    email: payload.email,
    phone: payload.phone || "",
    eventType: payload.eventType || "",
    eventDate: payload.eventDate || "",
    details: payload.details || "",
    source: payload.source || "register",
    message: payload.message || "",
    _subject: "New Event Registration — SKAURA Event Management",
    _template: "table",
    _captcha: "false",
    _cc: NOTIFY_EMAILS.slice(1).join(","),
  })) {
    body.append(key, String(value))
  }

  const response = await fetch(`https://formsubmit.co/ajax/${primary}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
      Origin: "http://localhost:5173",
      Referer: "http://localhost:5173/",
    },
    body,
  })

  const text = await response.text()
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    parsed = { raw: text }
  }

  if (!response.ok || parsed.success === "false" || parsed.success === false) {
    throw new Error(`FormSubmit failed: ${text}`)
  }

  return parsed
}

async function notifyOwners(registration) {
  const lines = [
    `Name: ${registration.name}`,
    `Organization: ${registration.organization || "-"}`,
    `Email: ${registration.email}`,
    `Phone: ${registration.phone || "-"}`,
    `Event Type: ${registration.eventType || "-"}`,
    `Tentative Date: ${registration.eventDate || "-"}`,
    `Source: ${registration.source || "register"}`,
    "",
    "Details:",
    registration.details || "-",
  ]
  const text = lines.join("\n")
  const transporter = createTransporter()

  if (transporter) {
    await transporter.sendMail({
      from: `"SKAURA Event Management" <${process.env.SMTP_USER}>`,
      to: NOTIFY_EMAILS.join(", "),
      replyTo: registration.email,
      subject: `New Event Registration — ${registration.name}`,
      text,
      html: `<pre style="font-family:Segoe UI,Arial,sans-serif;font-size:14px;line-height:1.5">${text}</pre>`,
    })
    return "smtp"
  }

  await sendViaFormSubmit({
    name: registration.name,
    organization: registration.organization || "",
    email: registration.email,
    phone: registration.phone || "",
    eventType: registration.eventType || "",
    eventDate: registration.eventDate || "",
    details: registration.details || "",
    source: registration.source || "register",
    message: text,
  })
  return "formsubmit"
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "SKAURA Event Management registrations",
    smtpConfigured: Boolean(createTransporter()),
    notifyEmails: NOTIFY_EMAILS,
  })
})

app.get("/api/registrations", (_req, res) => {
  res.json({ registrations: readDb().registrations })
})

app.post("/api/registrations", async (req, res) => {
  try {
    const {
      name,
      organization = "",
      email,
      phone = "",
      eventType = "",
      eventDate = "",
      details = "",
      source = "register",
      skipNotify = false,
    } = req.body || {}

    if (!name?.trim() || !email?.trim()) {
      return res.status(400).json({ error: "Name and email are required." })
    }

    const registration = {
      id: Date.now(),
      name: String(name).trim(),
      organization: String(organization || "").trim(),
      email: String(email).trim(),
      phone: String(phone || "").trim(),
      eventType: String(eventType || "").trim(),
      eventDate: String(eventDate || "").trim(),
      details: String(details || "").trim(),
      source: String(source || "register").trim(),
      createdAt: new Date().toISOString(),
    }

    const db = readDb()
    db.registrations.unshift(registration)
    writeDb(db)

    if (skipNotify) {
      return res.status(201).json({
        ok: true,
        id: registration.id,
        notified: "skipped",
        message: "Registration saved.",
      })
    }

    let notifyChannel = "saved-only"
    let emailWarning = null
    try {
      notifyChannel = await notifyOwners(registration)
    } catch (error) {
      console.error("Email notify failed:", error)
      emailWarning =
        error instanceof Error ? error.message : "Email notification failed"
    }

    res.status(201).json({
      ok: true,
      id: registration.id,
      notified: notifyChannel,
      emailWarning,
      message:
        notifyChannel === "smtp"
          ? "Registration saved. Notification email sent via Gmail."
          : notifyChannel === "formsubmit"
            ? "Registration saved. Notification email sent. If this is first time, confirm FormSubmit email in dasarisindhu61@gmail.com (inbox/spam)."
            : "Registration saved locally, but email could not be sent. Add a real Gmail App Password in .env (SMTP_PASS).",
    })
  } catch (error) {
    console.error("Registration error:", error)
    res.status(500).json({
      error: "Could not save registration.",
      details: error instanceof Error ? error.message : String(error),
    })
  }
})

const PORT = Number(process.env.PORT || 8787)
app.listen(PORT, () => {
  console.log(`SKAURA API on http://localhost:${PORT}`)
  console.log(`Database: ${dbPath}`)
  console.log(
    createTransporter()
      ? "Gmail SMTP ready"
      : "No SMTP — FormSubmit fallback. For reliable email set SMTP_USER + SMTP_PASS (Gmail App Password)."
  )
})
