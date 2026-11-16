"use client";
import { useState } from "react";
import type { FormEvent } from "react";
import { profile } from "@/lib/data";

type Status = "idle" | "sending" | "success" | "error";

// Updated field styling for better visibility and focus states
const field =
  "w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm text-ink placeholder:text-mute/50 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  if (!profile.formKey) {
    return (
      <p className="text-sm text-mute">
        The contact form isn&apos;t set up yet. Email me at{" "}
        <a href={`mailto:${profile.email}`} className="text-accent underline underline-offset-4">
          {profile.email}
        </a>
        .
      </p>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: profile.formKey,
          subject: `New portfolio message from ${data.name}`,
          from_name: "Portfolio website",
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setError(json.message ?? json.body?.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* spam trap: real visitors never see or tick this */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.2em] text-mute">
          Name
        </label>
        <input id="name" name="name" type="text" required placeholder="Your name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.2em] text-mute">
          Email
        </label>
        <input id="email" name="email" type="email" required placeholder="you@company.com" className={field} />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.2em] text-mute">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell me about the role or project..."
          className={`${field} resize-none`}
        />
      </div>

      {/* Updated Submit Button (w-full) */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 flex w-full items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition hover:bg-accent disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message ↗"}
      </button>

      <p aria-live="polite" className="min-h-5 text-sm">
        {status === "success" && <span className="text-accent">Thanks! Your message was sent. I&apos;ll reply soon.</span>}
        {status === "error" && <span className="text-red-400">{error}</span>}
      </p>
    </form>
  );
}