
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Timer, CheckCircle2, Gift } from "lucide-react";
import { Reveal, SectionTag } from "@/components/Reveal";

const SPECIAL_OFFER = {
  title: "Exclusive December Website Offer",
  badge: "50% OFF Every Project",
  discount: "₹9,999",
  offerPrice: "₹4,999",
  subDiscount: "Save 50% — December Special!",
  description:
    "Give your business the online presence it deserves! Get a professionally designed, modern and responsive website at 50% OFF. This special discount is available for projects booked during December only.",
  features: [
    "Custom 1–3 page website development",
    "Modern, professional & responsive design",
    "Mobile-friendly & fast-loading website",
    "1 Year Domain & Hosting (Free)*",
    "1 Month Free Website Maintenance",
    "Contact form & WhatsApp integration",
  ],
  validUntil: "Valid until Dec 31, 2026",
  slotsLeft: "December Special Offer",
};

export default function Ads() {
  return (
    <div data-testid="ads-page" className="overflow-hidden">
      {/* HERO SECTION */}
      <section
        className="noise relative overflow-hidden pb-12 sm:pb-14 pt-32 sm:pt-36 lg:pb-16 lg:pt-44"
        data-testid="ads-hero"
      >
        <div className="hero-grid absolute inset-0" />

        <div className="absolute -top-32 left-1/3 h-[350px] w-[350px] sm:h-[420px] sm:w-[420px] rounded-full bg-brand/15 blur-[120px] sm:blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <SectionTag>Limited Time Promotion</SectionTag>

          <h1 className="mt-4 sm:mt-5 max-w-3xl font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
            Get your website at{" "}
            <span className="text-gradient-red">50% OFF.</span>
          </h1>

          <p className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-slate-600">
            December special! Build a powerful online presence for your
            business at half the price. Limited-time offer on every project.
          </p>
        </div>
      </section>

      {/* OFFER CARD */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:pb-20 sm:px-6 lg:px-12 lg:pb-28">
        <Reveal>
          <div className="group relative overflow-hidden rounded-3xl border border-red-200 bg-white p-6 sm:p-8 lg:p-12 shadow-[0_4px_24px_-4px_rgba(220,38,38,0.12)] transition-all duration-300 hover:border-red-300 hover:shadow-[0_24px_60px_-16px_rgba(220,38,38,0.25)]">

            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-red-100/50 blur-3xl pointer-events-none" />

            {/* OFFER BADGES */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2 rounded-full bg-red-100 px-3.5 sm:px-4 py-1.5 font-mono text-xs font-bold text-brand">
                <Gift className="h-4 w-4" />
                {SPECIAL_OFFER.badge}
              </span>

              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Timer className="h-4 w-4 text-brand" />
                {SPECIAL_OFFER.validUntil}
              </span>
            </div>

            {/* OFFER DETAILS */}
            <div className="mt-6 sm:mt-8">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
                {SPECIAL_OFFER.title}
              </h2>

              {/* PRICING */}
              <div className="mt-5 rounded-2xl border border-red-100 bg-red-50/70 p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xl sm:text-2xl font-bold text-slate-400 line-through">
                    {SPECIAL_OFFER.discount}
                  </span>

                  <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                    50% OFF
                  </span>
                </div>

                <p className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gradient-red">
                  {SPECIAL_OFFER.offerPrice}
                </p>

                <p className="mt-2 text-sm sm:text-base font-semibold text-slate-700">
                  {SPECIAL_OFFER.subDiscount}
                </p>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                {SPECIAL_OFFER.description}
              </p>

              {/* FEATURES */}
              <div className="mt-6 sm:mt-8 rounded-2xl border border-slate-100 bg-slate-50/80 p-5 sm:p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  What's included in this offer:
                </p>

                <ul className="mt-3.5 sm:mt-4 grid gap-3 sm:gap-3.5 sm:grid-cols-2">
                  {SPECIAL_OFFER.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-6 sm:pt-8">
              <span className="rounded-full bg-amber-50 px-4 py-1.5 font-mono text-xs font-bold text-amber-700 border border-amber-200">
                🔥 {SPECIAL_OFFER.slotsLeft}
              </span>

              <Link
                to="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand via-brand-bright to-brand-dark px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white shadow-[0_10px_30px_-8px_rgba(220,38,38,0.5)] transition-all duration-300 hover:scale-[1.03]"
              >
                Get 50% OFF Now
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </div>

          </div>
        </Reveal>
      </section>
    </div>
  );
}
