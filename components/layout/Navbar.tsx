"use client";
import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const navLinks = ["solutions", "about", "caseStudies", "blog", "contact"] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isRTL = locale === "ar";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchLocale = () => {
    const newLocale = locale === "en" ? "ar" : "en";
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  const getHref = (key: string) => {
    const paths: Record<string, string> = {
      solutions: `/${locale}/solutions`,
      about: `/${locale}/about`,
      caseStudies: `/${locale}/case-studies`,
      blog: `/${locale}/blog`,
      contact: `/${locale}/contact`,
    };
    return paths[key] || `/${locale}`;
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-bg/80 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/20"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={cn("flex items-center justify-between h-16 lg:h-18", isRTL && "flex-row-reverse")}>
            {/* Logo */}
            <Link href={`/${locale}`} className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/30 transition-shadow">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">
                Nexus<span className="text-gradient">AI</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className={cn("hidden lg:flex items-center gap-8", isRTL && "flex-row-reverse")}>
              {navLinks.map((key) => (
                <Link
                  key={key}
                  href={getHref(key)}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200 relative group"
                >
                  {t(key)}
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform" />
                </Link>
              ))}
            </div>

            {/* CTA + Lang Toggle */}
            <div className={cn("hidden lg:flex items-center gap-3", isRTL && "flex-row-reverse")}>
              {/* Language Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={switchLocale}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-bold tracking-widest",
                  "border border-border-light text-gray-400 hover:text-white hover:border-primary/40",
                  "transition-all duration-200",
                  isRTL && "font-sans"
                )}
              >
                {t("lang")}
              </motion.button>
              <Button size="sm" onClick={() => router.push(`/${locale}/contact`)}>
                {t("getDemo")}
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className={cn("flex lg:hidden items-center gap-2", isRTL && "flex-row-reverse")}>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={switchLocale}
                className="px-2.5 py-1 rounded-lg text-xs font-bold border border-border-light text-gray-400 hover:text-white transition-colors"
              >
                {t("lang")}
              </motion.button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 text-gray-400 hover:text-white"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-bg-secondary/95 backdrop-blur-xl border-b border-border lg:hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((key) => (
                <Link
                  key={key}
                  href={getHref(key)}
                  onClick={() => setMobileOpen(false)}
                  className={cn("text-gray-300 hover:text-white text-base py-2 transition-colors", isRTL && "text-right")}
                >
                  {t(key)}
                </Link>
              ))}
              <Button className="w-full mt-2" onClick={() => { router.push(`/${locale}/contact`); setMobileOpen(false); }}>
                {t("getDemo")}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
