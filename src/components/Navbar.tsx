"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { navigationMenu } from "@/data/fuwavitaData";
import DonateModal from "@/components/DonateModal";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileCat, setOpenMobileCat] = useState<string | null>(null);
  const [donateOpen, setDonateOpen] = useState(false);

  const isCategoryActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-fuwa-blue text-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="flex items-center justify-between h-24 lg:h-28 gap-6">
            {/* Horizontal Brand Lockup: Natural Clean Text Alignment */}
            <Link
              href="/"
              aria-label="FUWAVITA Home"
              className="shrink-0 inline-flex items-stretch gap-3 group"
            >
              <img
                src="/logo.png"
                alt="FUWAVITA Logo"
                className="h-[56px] sm:h-[60px] lg:h-[64px] w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
              />

              <div className="flex flex-col justify-between text-left">
                <span className="font-logo text-[20px] sm:text-[22px] lg:text-[24px] font-black tracking-tight text-fuwa-gold leading-[0.9]">
                  FUWAVITA
                </span>

                <span className="block text-[9.5px] sm:text-[10px] lg:text-[10.5px] font-bold text-white leading-[1.18]">
                  Furaha ya Wanawake
                  <br />
                  Wajasiliamali Viziwi
                  <br />
                  Tanzania
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links with Dropdown Arrows & Gold Active Indicator */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7 xl:gap-8"
            >
              {navigationMenu.map((category) => {
                const active = isCategoryActive(category.href);
                const hasDropdown = category.items && category.items.length > 0;

                return (
                  <div key={category.label} className="relative group py-4">
                    <Link
                      href={category.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex flex-col items-center text-[16px] xl:text-[17px] font-bold transition-colors whitespace-nowrap ${
                        active
                          ? "text-fuwa-gold"
                          : "text-white hover:text-fuwa-gold"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span>{category.label}</span>
                        {hasDropdown && (
                          <ChevronDown
                            aria-hidden="true"
                            className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:rotate-180"
                          />
                        )}
                      </span>

                      {/* Active Gold Pill Underline */}
                      <span
                        aria-hidden="true"
                        className={`h-1 rounded-full bg-fuwa-gold mt-1.5 transition-all duration-200 ${
                          active
                            ? "w-6 opacity-100"
                            : "w-0 opacity-0 group-hover:w-4 group-hover:opacity-60"
                        }`}
                      />
                    </Link>

                    {/* Clean Minimal Dropdown */}
                    {hasDropdown && (
                      <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute left-0 top-full pt-1 w-60 z-50">
                        <div className="bg-white text-[#102532] rounded-xl py-3 px-2">
                          <ul className="space-y-1">
                            {category.items.map((item) => (
                              <li key={item.label}>
                                <Link
                                  href={item.href}
                                  className="block text-sm font-bold text-[#102532] hover:text-fuwa-blue hover:bg-[#F4F8FA] rounded-lg px-3.5 py-2 transition-colors"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* CTA Button: Donate */}
            <div className="hidden lg:flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setDonateOpen(true)}
                className="bg-fuwa-gold hover:bg-fuwa-gold-hover text-[#102532] font-logo text-sm font-extrabold px-8 py-3.5 rounded-lg transition cursor-pointer"
              >
                Donate
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 text-white"
            >
              {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Accordion Menu with Active Highlight */}
        {mobileOpen && (
          <div className="lg:hidden bg-fuwa-blue-dark px-6 py-6 space-y-2 max-h-[82vh] overflow-y-auto">
            {navigationMenu.map((category) => {
              const isExpanded = openMobileCat === category.label;
              const active = isCategoryActive(category.href);

              return (
                <div
                  key={category.label}
                  className={`rounded-xl px-3.5 py-1 transition-colors ${
                    active ? "bg-white/10" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileCat(isExpanded ? null : category.label)
                    }
                    className={`w-full flex items-center justify-between py-2.5 text-left font-logo text-base font-extrabold ${
                      active ? "text-fuwa-gold" : "text-white"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {active && (
                        <span className="w-2 h-2 rounded-full bg-fuwa-gold" />
                      )}
                      <span>{category.label}</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-fuwa-gold transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="pl-3 pb-2.5 space-y-1.5">
                      {category.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block text-sm font-semibold text-white/90 hover:text-fuwa-gold py-1"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setDonateOpen(true);
                }}
                className="block w-full text-center bg-fuwa-gold text-[#102532] font-logo text-sm font-extrabold px-6 py-3.5 rounded-lg cursor-pointer"
              >
                Donate
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Donate Pop-up Card */}
      <DonateModal isOpen={donateOpen} onClose={() => setDonateOpen(false)} />
    </>
  );
}