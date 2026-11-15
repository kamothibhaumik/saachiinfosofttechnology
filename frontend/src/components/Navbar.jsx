import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, PhoneCall } from "lucide-react";
import Logo from "./Logo";
import { CONTACT } from "../data/content";

const LINKS = [
  { to: "/", label: "Home", id: "home" },
  { to: "/services", label: "Services", id: "services" },
  { to: "/ads", label: "Ads & Offers", id: "ads" },
  { to: "/blog", label: "Blog", id: "blog" },
  { to: "/contact", label: "Contact", id: "contact" },
];

const phoneHref = `tel:${(CONTACT?.phone || "+919510096592").replace(/[^+\d]/g, "")}`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-150 ${
        scrolled
          ? "border-b border-slate-900/[0.08] bg-white/95 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.2)]"
          : "border-b border-transparent bg-white/90"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-12">
        <Link
          to="/"
          data-testid="nav-link-home-logo"
          aria-label="Saachi Infosoft Technologies home"
          onClick={() => setOpen(false)}
        >
          <Logo light={false} />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <NavLink
              key={l.id}
              to={l.to}
              data-testid={`nav-link-${l.id}`}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "border border-red-200 bg-red-50 text-red-600"
                    : "border border-transparent text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={phoneHref}
            data-testid="nav-cta-get-in-touch"
            className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-brand via-brand-bright to-brand-dark px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(220,38,38,0.5)] transition-transform duration-150 hover:scale-[1.03] sm:inline-flex"
          >
            Get in Touch
            <PhoneCall className="h-4 w-4 transition-transform duration-150 group-hover:scale-110" />
          </a>
          <button
            type="button"
            data-testid="nav-mobile-menu-toggle"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm active:scale-95 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-slate-100 bg-white lg:hidden"
          data-testid="nav-mobile-menu"
        >
          <div className="space-y-1.5 px-4 py-5 sm:px-6">
            {LINKS.map((l) => (
              <NavLink
                key={l.id}
                to={l.to}
                onClick={() => setOpen(false)}
                data-testid={`nav-mobile-link-${l.id}`}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3.5 font-display text-lg font-semibold transition-colors ${
                    isActive
                      ? "bg-red-50 text-red-600"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href={phoneHref}
              onClick={() => setOpen(false)}
              data-testid="nav-mobile-cta"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-dark px-4 py-3.5 text-center font-display text-base font-semibold text-white"
            >
              <PhoneCall className="h-4 w-4" />
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}