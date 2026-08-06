import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/images/logo.png";
import { BOOKING_URL, NAV_LINKS } from "./data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-border bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 lg:px-10">
          <a href="#inicio" className="flex min-w-0 items-center" aria-label="Wolf Barbershop">
          <img src={logo} alt="Wolf Barbershop" className="h-8 w-auto shrink-0" />
        </a>

        <div className="flex items-center gap-8">
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-gold hidden px-5 py-3 sm:inline-flex"
          >
            Agendar Horário
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="shrink-0 p-2 text-foreground lg:hidden"
            aria-label="Abrir menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-6 pb-8 pt-4 lg:hidden">
          <div className="flex flex-col gap-5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-gold mt-2 w-full"
            >
              Agendar Horário
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
