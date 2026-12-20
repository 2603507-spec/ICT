import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const field = "mt-2 h-12 rounded-2xl border-border bg-background text-base";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Frontend concept only — nothing is transmitted.
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="rounded-3xl border border-teal/30 bg-accent/40 p-10 text-center shadow-soft">
        <CheckCircle2 className="mx-auto size-12 text-teal" aria-hidden="true" />
        <h3 className="mt-5 font-display text-2xl font-bold text-deep">Thanks — message received</h3>
        <p className="mt-3 text-muted-foreground">
          A member of the team replies within one working day. For anything urgent, please call the practice.
        </p>
        <p className="mt-4 text-xs text-muted-foreground">Demo only: no backend is connected to this concept site.</p>
        <Button variant="outlineDeep" className="mt-7" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-10"
      aria-labelledby="contact-form-title"
    >
      <h2 id="contact-form-title" className="font-display text-2xl font-bold text-deep">
        Send us a message
      </h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="c-name">Full name *</Label>
          <Input id="c-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <Label htmlFor="c-phone">Phone *</Label>
          <Input id="c-phone" name="phone" type="tel" required autoComplete="tel" className={field} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="c-email">Email *</Label>
          <Input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="c-message">How can we help? *</Label>
          <Textarea
            id="c-message"
            name="message"
            rows={5}
            required
            className="mt-2 rounded-2xl border-border bg-background text-base"
          />
        </div>
      </div>
      <Button type="submit" variant="hero" size="lg" className="mt-8 w-full sm:w-auto">
        <Send aria-hidden="true" />
        Send message
      </Button>
    </form>
  );
}