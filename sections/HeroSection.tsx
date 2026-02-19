"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { gsap } from "gsap";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!orb1Ref.current || !orb2Ref.current || !orb3Ref.current) return;

    gsap.to(orb1Ref.current, {
      x: 60, y: -40, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut",
    });
    gsap.to(orb2Ref.current, {
      x: -50, y: 60, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2,
    });
    gsap.to(orb3Ref.current, {
      x: 40, y: 30, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 4,
    });
  }, []);

  const stats = [
    { value: t("stat1"), label: t("stat1Label") },
    { value: t("stat2"), label: t("stat2Label") },
    { value: t("stat3"), label: t("stat3Label") },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-20">
      {/* Background orbs */}
      <div ref={orb1Ref} className="orb orb-blue absolute top-1/4 left-1/4 w-[500px] h-[500px] opacity-60" />
      <div ref={orb2Ref} className="orb orb-purple absolute bottom-1/4 right-1/4 w-[400px] h-[400px] opacity-50" />
      <div ref={orb3Ref} className="orb orb-blue absolute top-1/2 right-1/3 w-[300px] h-[300px] opacity-30" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className={cn("relative z-10 max-w-5xl mx-auto text-center", isRTL && "font-arabic")}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <Badge>{t("badge")}</Badge>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6"
        >
          <h1 className={cn("font-black leading-[1.05] tracking-tight", isRTL ? "text-4xl sm:text-5xl lg:text-6xl" : "text-5xl sm:text-6xl lg:text-7xl xl:text-8xl")}>
            <span className="block text-white">{t("headline1")}</span>
            <span className="block text-gradient">{t("headline2")}</span>
            <span className="block text-white">{t("headline3")}</span>
          </h1>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className={cn("text-gray-400 mx-auto mb-10 leading-relaxed", isRTL ? "text-base max-w-xl" : "text-lg sm:text-xl max-w-2xl")}
        >
          {t("subtext")}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className={cn("flex flex-col sm:flex-row gap-4 justify-center", isRTL && "sm:flex-row-reverse")}
        >
          <Button size="lg" className="gap-3">
            {t("cta1")}
            <ArrowRight size={18} className={cn(isRTL && "rotate-180")} />
          </Button>
          <Button size="lg" variant="secondary" className="gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <Play size={12} className={cn("fill-current", isRTL && "mr-0.5")} />
            </div>
            {t("cta2")}
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className={cn("grid grid-cols-3 gap-8 mt-20 max-w-lg mx-auto", isRTL && "flex-row-reverse")}
        >
          {stats.map(({ value, label }, i) => (
            <div key={i} className="text-center">
              <div className={cn("font-black text-gradient", isRTL ? "text-2xl" : "text-3xl sm:text-4xl")}>
                {value}
              </div>
              <div className="text-xs text-gray-500 mt-1 font-medium">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-gray-600"
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
