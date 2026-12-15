import Link from "next/link";
import { MapPin, Mail } from "lucide-react";
import { siteConfig, navigationMenu } from "@/data/fuwavitaData";

export default function Footer() {
  return (
    <footer className="w-full bg-fuwa-blue-deep text-white">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 pt-16 pb-10">
        {/* Top Compact 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12">
          {/* 1. Brand & Social Media Icons (5 Cols) */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="FUWAVITA Home"
              className="inline-flex items-stretch gap-3 group mb-5"
            >
              <img
                src="/logo.png"
                alt="FUWAVITA Logo"
                className="h-[58px] sm:h-[64px] w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
              />

              <div className="flex flex-col justify-between text-left">
                <span className="font-logo text-[21px] sm:text-[24px] font-black tracking-tight text-fuwa-gold leading-[0.9]">
                  FUWAVITA
                </span>

                <span className="block text-[10px] sm:text-[10.5px] font-bold text-white leading-[1.18]">
                  Furaha ya Wanawake
                  <br />
                  Wajasiliamali Viziwi
                  <br />
                  Tanzania
                </span>
              </div>
            </Link>

            <p className="text-sm text-white/80 leading-relaxed max-w-sm mb-6">
              {siteConfig.fullName} — advancing rights, economic independence, and Sign Language inclusion for women, girls, and children with disabilities.
            </p>

            {/* Real Social Media Icons */}
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.2 1.4C1.2 2.7.8 3.4.5 4.2c-.3.8-.5 1.7-.5 3C0 8.4 0 8.8 0 12s0 3.6.1 4.9c.1 1.3.3 2.2.6 3 .3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 3 .6 1.3.1 1.7.1 4.9.1s3.6 0 4.9-.1c1.3-.1 2.2-.3 3-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.6-3 .1-1.3.1-1.7.1-4.9s0-3.6-.1-4.9c-.1-1.3-.3-2.2-.6-3-.3-.8-.7-1.5-1.4-2.2-.7-.7-1.4-1.1-2.2-1.4-.8-.3-1.7-.5-3-.6C15.6 0 15.2 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z" />
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="X Twitter"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-fuwa-gold text-white hover:text-[#102532] flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8.2h4.6V23H.2V8.2zm7.6 0h4.4v2h.1c.6-1.2 2.1-2.4 4.3-2.4 4.6 0 5.4 3 5.4 6.9V23h-4.6v-7.3c0-1.7 0-4-2.4-4s-2.8 1.9-2.8 3.9V23H7.8V8.2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* 2. Quick Links (3 Cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-logo text-base font-extrabold text-fuwa-gold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navigationMenu.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm font-semibold text-white/80 hover:text-fuwa-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Office & Contact (4 Cols) */}
          <div className="lg:col-span-4">
            <h3 className="font-logo text-base font-extrabold text-fuwa-gold mb-4">
              Reach Us
            </h3>

            <div className="space-y-3.5 text-sm text-white/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-fuwa-gold shrink-0 mt-1" />
                <span>
                  {siteConfig.office} ({siteConfig.postal})
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-fuwa-gold shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-fuwa-gold transition-colors"
                >
                  {siteConfig.email}
                </a>
              </div>

              <p className="text-xs text-white/65 pt-1">
                {siteConfig.regInfo}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 bg-white/5 rounded-xl px-5 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-white/75 gap-2">
          <p>
            © 2026 {siteConfig.fullName}. All rights reserved.
          </p>
          <p className="font-semibold text-fuwa-gold">
            Motto: “{siteConfig.motto}”
          </p>
        </div>
      </div>
    </footer>
  );
}