import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import logo from "@/app/assets/logo.jpg";
import { categories } from "./home/data";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Upcoming Events", href: "/upcoming-event" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
] as const;

const involvedLinks = [
  { label: "Explore Events", href: "/upcoming-event" },
  { label: "Create Event", href: "/create-event" },
  { label: "Join & Volunteer", href: "/sign-up" },
  { label: "Dashboard", href: "/dashboard" },
] as const;

const headingStyles =
  "text-xs font-bold uppercase tracking-[0.18em] text-gold";
const linkStyles =
  "rounded-sm text-sm text-cream/65 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

// Premium footer: forest background, real links, newsletter = contact page (dead control na).
const Footer = () => {
  return (
    <footer className="relative mt-auto overflow-hidden bg-forest-deep text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-leaf/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="ChangeNest home"
              className="inline-flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Image
                src={logo}
                alt="ChangeNest logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-gold/40"
              />
              <span className="flex flex-col">
                <span className="font-serif text-2xl tracking-tight">
                  Change<span className="italic text-gold">Nest</span>
                </span>
                <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cream/55">
                  Together We Grow
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-cream/65">
              Connecting volunteers with meaningful events to create a better
              tomorrow, together.
            </p>

            <p className="mt-5 flex items-center gap-2 text-sm text-cream/65">
              <MapPin aria-hidden="true" className="h-4 w-4 text-gold" />
              Dhaka, Bangladesh
            </p>
            <a
              href="mailto:support@changenest.com"
              className="mt-2 flex items-center gap-2 text-sm text-cream/65 transition hover:text-cream"
            >
              <Mail aria-hidden="true" className="h-4 w-4 text-gold" />
              support@changenest.com
            </a>
          </div>

          <nav aria-label="Footer quick links" className="lg:col-span-2">
            <h2 className={headingStyles}>Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkStyles}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer get involved" className="lg:col-span-2">
            <h2 className={headingStyles}>Get Involved</h2>
            <ul className="mt-4 space-y-2.5">
              {involvedLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkStyles}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer categories" className="lg:col-span-2">
            <h2 className={headingStyles}>Categories</h2>
            <ul className="mt-4 space-y-2.5">
              {categories.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/categories/${category.id}`}
                    className={linkStyles}
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-2">
            <h2 className={headingStyles}>Stay Inspired</h2>
            <p className="mt-4 text-sm leading-6 text-cream/65">
              Get volunteer opportunities and stories of impact. Write to us
              and we will keep you in the loop.
            </p>
            <Link
              href="/contact"
              className="group mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-forest-deep transition hover:-translate-y-0.5 hover:bg-[#f0c678] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest-deep motion-reduce:transform-none"
            >
              Contact us
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs text-cream/50 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© 2026 ChangeNest. Made with care for a better world.</p>
          <p className="font-serif italic text-cream/60">
            Together We Grow. Together We Change.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
