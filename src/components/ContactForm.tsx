"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-8 text-center">
        <p className="text-lg font-medium text-foreground">Message sent</p>
        <p className="mt-2 text-sm text-muted">
          This demo form simulates a successful submission. In production, it
          connects to email or a form service.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm text-muted">Name</span>
          <input
            required
            name="name"
            className="w-full rounded-2xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent"
            placeholder="Your name"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm text-muted">Email</span>
          <input
            required
            type="email"
            name="email"
            className="w-full rounded-2xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent"
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-sm text-muted">Project details</span>
        <textarea
          required
          name="message"
          rows={5}
          className="w-full rounded-2xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent"
          placeholder="Tell me about your portfolio, timeline, and CMS needs..."
        />
      </label>

      <button
        type="submit"
        className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition hover:bg-accent-hover"
      >
        Send message
      </button>
    </form>
  );
}
