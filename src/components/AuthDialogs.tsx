import { useState } from "react"
import type { FormEvent } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { submitRegistration } from "@/lib/registrations"

interface LoginDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSwitchToRegister: () => void
}

export function LoginDialog({
  open,
  onOpenChange,
  onSwitchToRegister,
}: LoginDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Client Login</DialogTitle>
          <DialogDescription>
            Access your event proposals and booking details.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <Label htmlFor="login-email">Email</Label>
            <Input id="login-email" type="email" placeholder="name@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <Input id="login-password" type="password" />
          </div>
          <Button type="submit" className="w-full">
            Login
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            New here?{" "}
            <button
              type="button"
              className="font-medium text-secondary hover:underline"
              onClick={onSwitchToRegister}
            >
              Create an account
            </button>
          </p>
        </form>
      </DialogContent>
    </Dialog>
  )
}

interface RegisterDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RegisterDialog({ open, onOpenChange }: RegisterDialogProps) {
  const [status, setStatus] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setStatus(null)

    const form = event.currentTarget
    const data = new FormData(form)

    const result = await submitRegistration({
      name: String(data.get("name") || ""),
      organization: String(data.get("organization") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      eventType: String(data.get("eventType") || ""),
      eventDate: String(data.get("eventDate") || ""),
      details: String(data.get("details") || ""),
      source: "register",
    })

    setSubmitting(false)
    setStatus(result.message)

    if (result.ok) {
      form.reset()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Register Your Event</DialogTitle>
          <DialogDescription>
            Share your event details and receive a curated proposal.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="reg-name">Name</Label>
              <Input id="reg-name" name="name" placeholder="Your name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-org">Organization</Label>
              <Input id="reg-org" name="organization" placeholder="Company / Institution" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-email">Email</Label>
              <Input id="reg-email" name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-phone">Phone</Label>
              <Input id="reg-phone" name="phone" type="tel" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-type">Event Type</Label>
              <select
                id="reg-type"
                name="eventType"
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                defaultValue="Corporate Event"
              >
                <option>Corporate Event</option>
                <option>School / University</option>
                <option>Wedding</option>
                <option>Social Gathering</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-date">Tentative Date</Label>
              <Input id="reg-date" name="eventDate" type="date" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="reg-details">Event Details</Label>
            <Textarea
              id="reg-details"
              name="details"
              placeholder="Tell us about your event..."
            />
          </div>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Submitting..." : "Register & Request Proposal"}
          </Button>
          {status ? (
            <p className="text-center text-sm text-muted-foreground">{status}</p>
          ) : null}
        </form>
      </DialogContent>
    </Dialog>
  )
}
