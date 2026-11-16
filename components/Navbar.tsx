"use client";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const links = ["about", "projects", "skills", "experience"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* fade strip so content doesn't show through the gap above the navbar */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-linear-to-b from-bg via-bg/80 to-transparent"
      />

      <header className="sticky top-4 z-50 px-4">
        <nav className="mx-auto max-w-5xl rounded-3xl border border-line bg-surface/90 px-6 py-3 text-sm backdrop-blur-md">
          <div className="flex items-center justify-between">
            <a href="#top" onClick={() => setOpen(false)} className="font-serif text-lg sm:text-xl">
              {profile.name}
            </a>

            {/* Desktop links */}
            <div className="hidden items-center gap-6 md:flex">
              <div className="flex gap-6 text-mute">
                {links.map((s) => (
                  <a key={s} href={`#${s}`} className="capitalize transition hover:text-accent">
                    {s}
                  </a>
                ))}
              </div>
              <a
                href="#contact"
                className="rounded-full border border-line px-4 py-2 transition hover:border-accent hover:text-accent"
              >
                Let&apos;s talk ↗
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition hover:border-accent md:hidden"
            >
              <span className="relative block h-4 w-5">
                <span
                  className={`absolute left-0 top-[2px] h-px w-5 bg-ink transition-transform duration-300 ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[8px] h-px w-5 bg-ink transition-opacity duration-200 ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] h-px w-5 bg-ink transition-transform duration-300 ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Mobile dropdown */}
          {open && (
            <div id="mobile-menu" className="mt-4 flex flex-col border-t border-line pt-2 md:hidden">
              {links.map((s) => (
                <a
                  key={s}
                  href={`#${s}`}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base capitalize text-mute transition hover:text-accent"
                >
                  {s}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-ink px-4 py-3 text-center text-bg transition hover:bg-accent"
              >
                Let&apos;s talk ↗
              </a>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
