"use client";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const logos = [
  "GlobalRetail", "TechCorp", "FinanceHub", "MedSystems",
  "AutoIndustries", "EduGroup", "LogiTrack", "CloudBase",
];

export function TrustedBySection() {
  const t = useTranslations("trusted");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={cn("text-center text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-10", isRTL && "tracking-normal")}
        >
          {t("title")}
        </motion.p>

        <div className="relative">
          {/* Gradient masks */}
          <div className={cn("absolute inset-y-0 w-32 z-10 pointer-events-none", isRTL ? "right-0 bg-gradient-to-l" : "left-0 bg-gradient-to-r", "from-bg to-transparent")} />
          <div className={cn("absolute inset-y-0 w-32 z-10 pointer-events-none", isRTL ? "left-0 bg-gradient-to-r" : "right-0 bg-gradient-to-l", "from-bg to-transparent")} />

          {/* Scrolling logos */}
          <div className="overflow-hidden">
            <motion.div
              className={cn("flex gap-16 items-center", isRTL && "flex-row-reverse")}
              animate={{ x: isRTL ? [0, 400] : [0, -400] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ width: "max-content" }}
            >
              {[...logos, ...logos].map((logo, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 px-8 py-3 rounded-xl border border-border/50 bg-bg-card/30 hover:border-primary/30 transition-colors cursor-default"
                >
                  <span className="text-gray-500 font-semibold text-sm whitespace-nowrap hover:text-gray-300 transition-colors">
                    {logo}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
