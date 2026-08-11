export type RegistrationPayload = {
  name: string
  organization?: string
  email: string
  phone?: string
  eventType?: string
  eventDate?: string
  details?: string
  source?: "register" | "hero" | "contact"
}

export type RegistrationResult = {
  ok: boolean
  message: string
}

const API_URL = import.meta.env.VITE_API_URL || ""

async function submitViaFormSubmit(
  payload: RegistrationPayload
): Promise<RegistrationResult> {
  const primary = "dasarisindhu61@gmail.com"
  const body = new URLSearchParams({
    name: payload.name,
    organization: payload.organization || "",
    email: payload.email,
    phone: payload.phone || "",
    eventType: payload.eventType || "",
    eventDate: payload.eventDate || "",
    details: payload.details || "",
    source: payload.source || "register",
    _subject: "New Event Registration — SKAURA Event Management",
    _template: "table",
    _captcha: "false",
    _cc: "sindhudasari61@gmail.com",
  })

  const response = await fetch(`https://formsubmit.co/ajax/${primary}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body,
  })

  const text = await response.text()
  let parsed: { success?: string | boolean; message?: string } = {}
  try {
    parsed = JSON.parse(text)
  } catch {
    parsed = {}
  }

  if (!response.ok || parsed.success === "false" || parsed.success === false) {
    throw new Error(parsed.message || "Email notification failed.")
  }

  return {
    ok: true,
    message:
      "Registration submitted. Check dasarisindhu61@gmail.com inbox/spam and activate FormSubmit if asked.",
  }
}

export async function submitRegistration(
  payload: RegistrationPayload
): Promise<RegistrationResult> {
  if (!payload.name.trim() || !payload.email.trim()) {
    return { ok: false, message: "Please enter your name and email." }
  }

  // Prefer browser FormSubmit first (works with Origin header for email delivery)
  try {
    const emailResult = await submitViaFormSubmit(payload)

    // Also try saving to local API database (best effort, no second email)
    try {
      await fetch(`${API_URL}/api/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, skipNotify: true }),
      })
    } catch {
      // API offline is fine; email already sent from browser
    }

    return emailResult
  } catch (formError) {
    // Fallback: local API (SMTP / FormSubmit server-side)
    try {
      const response = await fetch(`${API_URL}/api/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        const data = (await response.json()) as {
          message?: string
          emailWarning?: string | null
        }
        return {
          ok: true,
          message:
            data.emailWarning
              ? `${data.message || "Saved."} Email issue: ${data.emailWarning}`
              : data.message || "Registration saved successfully.",
        }
      }
    } catch {
      // ignore
    }

    return {
      ok: false,
      message:
        formError instanceof Error
          ? formError.message
          : "Could not submit registration. Please try again or call us.",
    }
  }
}
