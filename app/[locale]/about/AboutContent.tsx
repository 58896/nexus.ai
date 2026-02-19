"use client";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { CTASection } from "@/sections/CTASection";
import { cn } from "@/lib/utils";

export function AboutContent() {
  const t = useTranslations("about");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const stats = [
    { value: t("foundedYear"), label: t("founded") },
    { value: t("employeesCount"), label: t("employees") },
    { value: t("customersCount"), label: t("customers") },
    { value: t("fundingAmount"), label: t("funding") },
  ];

  return (
    <main className="pt-32 pb-0">
      {/* Hero */}
      <section className="relative px-4 pb-32">
        <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center">
          <FadeIn className={isRTL ? "font-arabic" : ""}>
            <Badge className="mb-6 mx-auto">{t("badge")}</Badge>
            <h1 className={cn("font-black text-white mb-6 leading-tight", isRTL ? "text-3xl sm:text-4xl lg:text-5xl font-arabic" : "text-5xl sm:text-6xl lg:text-7xl")}>
              {t("title")}
            </h1>
            <p className={cn("text-gray-400 mx-auto", isRTL ? "text-base max-w-xl font-arabic" : "text-xl max-w-3xl")}>
              {t("subtitle")}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ value, label }, i) => (
              <FadeIn key={i} delay={i * 0.1} className={cn("text-center", isRTL && "font-arabic")}>
                <div className={cn("font-black text-gradient", isRTL ? "text-3xl" : "text-4xl sm:text-5xl")}>{value}</div>
                <div className="text-sm text-gray-400 mt-1">{label}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-32 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn className={cn(isRTL && "text-right font-arabic")}>
            <h2 className={cn("font-black text-white mb-6", isRTL ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl")}>{t("mission")}</h2>
            <p className={cn("text-gray-300 leading-relaxed text-xl", isRTL && "text-base")}>{t("missionText")}</p>
          </FadeIn>
        </div>
      </section>

      {/* Team grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Sarah Chen", role: "CEO & Co-founder", initials: "SC" },
              { name: "Marcus Rodriguez", role: "CTO & Co-founder", initials: "MR" },
              { name: "Aisha Al-Rashid", role: "Chief AI Officer", initials: "AA" },
              { name: "David Kim", role: "VP Engineering", initials: "DK" },
              { name: "Emma Wright", role: "VP Product", initials: "EW" },
              { name: "James Okafor", role: "Head of Sales", initials: "JO" },
            ].map(({ name, role, initials }, i) => (
              <StaggerItem key={i}>
                <div className="gradient-border rounded-2xl p-6 flex items-center gap-4 group hover:bg-bg-card-hover/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold flex-shrink-0">
                    {initials}
                  </div>
                  <div className={cn(isRTL && "text-right")}>
                    <div className="font-semibold text-white">{name}</div>
                    <div className="text-sm text-gray-400">{role}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
