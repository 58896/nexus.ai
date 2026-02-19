"use client";
import { useTranslations, useLocale } from "next-intl";
import { Zap, Twitter, Linkedin, Github } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const links = {
    [t("product")]: [
      { label: t("solutions"), href: `/${locale}/solutions` },
      { label: t("pricing"), href: `/${locale}/contact` },
      { label: t("docs"), href: "#" },
      { label: t("api"), href: "#" },
    ],
    [t("company")]: [
      { label: t("about"), href: `/${locale}/about` },
      { label: t("careers"), href: "#" },
      { label: t("blog"), href: `/${locale}/blog` },
      { label: t("press"), href: "#" },
    ],
    [t("legal")]: [
      { label: t("privacy"), href: "#" },
      { label: t("terms"), href: "#" },
      { label: t("security"), href: "#" },
    ],
  };

  return (
    <footer className="relative border-t border-border mt-32">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12", isRTL && "text-right")}>
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href={`/${locale}`} className="flex items-center gap-2 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold text-lg">
                Nexus<span className="text-gradient">AI</span>
              </span>
            </Link>
            <p className={cn("mt-4 text-sm text-gray-400 leading-relaxed max-w-xs", isRTL && "ml-auto")}>{t("desc")}</p>
            <div className={cn("flex gap-4 mt-6", isRTL && "flex-row-reverse justify-end")}>
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-border-light flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/40 transition-all hover:bg-primary/10"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-sm font-semibold text-white mb-4">{section}</h4>
              <ul className="space-y-3">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className={cn("mt-16 pt-8 border-t border-border flex items-center justify-between flex-wrap gap-4", isRTL && "flex-row-reverse")}>
          <p className="text-xs text-gray-500">{t("copyright")}</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-gray-500">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
