import { useState, type FormEvent } from "react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { appointmentTimes, services, type AppointmentRequest } from "@/data/site";

const field =
  "mt-2 h-12 rounded-2xl border-border bg-background text-base focus-visible:ring-2 focus-visible:ring-ring";

export function BookingForm() {
  const [submitted, setSubmitted] = useState<AppointmentRequest | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // Frontend concept only — no data leaves the browser.
    setSubmitted({
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      date: String(data.get("date") ?? ""),
      time: String(data.get("time") ?? ""),
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? ""),
    });
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-teal/30 bg-accent/40 p-8 text-center shadow-soft sm:p-12"
      >
        <CheckCircle2 className="mx-auto size-12 text-teal" aria-hidden="true" />
        <h3 className="mt-5 font-display text-2xl font-bold text-deep">Request received, {submitted.name || "there"}</h3>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          We have pencilled in <strong className="text-deep">{submitted.date || "your preferred date"}</strong> at{" "}
          <strong className="text-deep">{submitted.time || "your preferred time"}</strong>. A coordinator will confirm
          by phone within one working hour.
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          Demo only: this concept site has no backend, so nothing was sent or stored.
        </p>
        <Button variant="outlineDeep" className="mt-7" onClick={() => setSubmitted(null)}>
          Book another appointment
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-10"
      aria-labelledby="booking-form-title"
    >
      <h3 id="booking-form-title" className="flex items-center gap-2 font-display text-2xl font-bold text-deep">
        <CalendarCheck className="size-5 text-teal" aria-hidden="true" />
        Request an appointment
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Tell us when suits you and we will confirm by phone. Fields marked * are required.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name *</Label>
          <Input id="name" name="name" required autoComplete="name" className={field} placeholder="Alex Morgan" />
        </div>
        <div>
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={field}
            placeholder="(555) 000-0000"
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={field}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <Label htmlFor="date">Preferred date *</Label>
          <Input id="date" name="date" type="date" required className={field} />
        </div>
        <div>
          <Label htmlFor="time">Preferred time *</Label>
          <select
            id="time"
            name="time"
            required
            defaultValue=""
            className="mt-2 h-12 w-full rounded-2xl border border-border bg-background px-4 text-base text-foreground"
          >
            <option value="" disabled>
              Select a time
            </option>
            {appointmentTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="service">Treatment of interest</Label>
          <select
            id="service"
            name="service"
            defaultValue=""
            className="mt-2 h-12 w-full rounded-2xl border border-border bg-background px-4 text-base text-foreground"
          >
            <option value="">Not sure yet</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">Anything we should know?</Label>
          <Textarea
            id="message"
            name="message"
            rows={4}
            className="mt-2 rounded-2xl border-border bg-background text-base"
            placeholder="Nervous patient, existing pain, accessibility needs…"
          />
        </div>
      </div>

      <Button type="submit" variant="hero" size="lg" className="mt-8 w-full sm:w-auto">
        Request appointment
      </Button>
    </form>
  );
}