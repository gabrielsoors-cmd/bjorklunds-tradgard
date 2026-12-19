"use client";

import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { mailto, site, telLink } from "@/content/site";
import { Logo } from "./Logo";

const LANKAR = [
  { label: "Plantor", href: "/#plantor" },
  { label: "Amplar", href: "/#amplar" },
  { label: "Självplock", href: "/#sjalvplock" },
  { label: "Tjänster", href: "/#tjanster" },
  { label: "Galleri", href: "/#galleri" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    firstLinkRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const cta = { label: "Kontakta mig", href: mailto("Fråga till Älvdalens Blommor & Trädgård") };

  return (
    <>
      <a
        href="#innehall"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:font-semibold focus:text-ink focus:shadow"
      >
        Hoppa till innehållet
      </a>
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          open ? "border-transparent bg-paper" : "border-line bg-paper/90 backdrop-blur-md"
        }`}
      >
        <div className="behallare flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
          <Link href="/" onClick={close} className="flex shrink-0 items-center gap-2.5" aria-label="Älvdalens Blommor & Trädgård, till toppen">
            <Logo decorative eager sizes="44px" className="h-10 w-auto lg:h-11" />
            <span className="font-serif text-base text-ink sm:text-lg">Älvdalens Blommor & Trädgård</span>
          </Link>

          <nav aria-label="Huvudmeny" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.9375rem] font-medium">
              {LANKAR.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink/80 transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={cta.href} className="knapp min-h-10 px-5 py-2 text-[0.9375rem]">
                  {cta.label}
                </a>
              </li>
            </ul>
          </nav>

          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobilmeny"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-meadow lg:hidden"
          >
            {/* Tre streck som glider ihop till ett kryss. */}
            <span aria-hidden="true" data-open={open} className="hamburgare">
              <span />
              <span />
              <span />
            </span>
            <span className="sr-only">{open ? "Stäng menyn" : "Öppna menyn"}</span>
          </button>
        </div>
      </header>

      {/* Ligger utanför <header>, eftersom headerns oskärpa (backdrop-filter) annars låser fast panelen i headern.
          Panelen finns alltid i sidan men är dold och "inert" när den är stängd, så att den kan glida in mjukt. */}
      <div id="mobilmeny" data-open={open} inert={!open} className="mobilmeny fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper lg:hidden">
        <nav aria-label="Mobilmeny" className="behallare flex min-h-full flex-col pb-8 pt-4">
          <ul className="divide-y divide-line">
            {LANKAR.map((l, i) => (
              <li key={l.href} className="mobilmeny-rad" style={{ "--i": i } as CSSProperties}>
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={l.href}
                  onClick={close}
                  className="group flex items-center justify-between py-4 font-serif text-[1.75rem] text-ink"
                >
                  {l.label}
                  <ArrowRight
                    className="size-5 text-moss opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobilmeny-rad mt-auto grid gap-3 pt-10" style={{ "--i": LANKAR.length } as CSSProperties}>
            <a href={telLink} onClick={close} className="knapp knapp-ljus w-full">
              <Phone className="size-4" aria-hidden="true" />
              Ring {site.phone}
            </a>
            <a href={cta.href} onClick={close} className="knapp w-full">
              {cta.label}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
