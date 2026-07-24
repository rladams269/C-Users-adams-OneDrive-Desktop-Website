import { Linkedin, Twitter, Mail } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="container-site py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#top" className="flex items-center gap-2.5 font-bold text-brand-ink">
              <Logo className="h-8 w-8" />
              <span className="text-lg">{site.name}</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-brand-slate">{site.tagline}.</p>
            <p className="mt-2 max-w-xs text-sm text-brand-slate">{site.trustLine}.</p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-ink">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-brand-slate hover:text-brand-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-ink">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-slate">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-brand-accent">
                  {site.email}
                </a>
              </li>
              {site.phone && <li>{site.phone}</li>}
              {site.location && <li>{site.location}</li>}
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href={site.social.linkedin}
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-brand-slate transition-colors hover:border-brand-accent hover:text-brand-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={site.social.x}
                aria-label="X (Twitter)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-brand-slate transition-colors hover:border-brand-accent hover:text-brand-accent"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={site.social.email}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-brand-slate transition-colors hover:border-brand-accent hover:text-brand-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-sm text-brand-slate sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Built for value-added food manufacturing.</p>
        </div>
      </div>
    </footer>
  );
}
