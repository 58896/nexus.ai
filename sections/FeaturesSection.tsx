"use client";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Bot, BarChart3, Plug, Shield, Cpu, Clock } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const icons = [Bot, BarChart3, Plug, Shield, Cpu, Clock];

export function FeaturesSection() {
  const t = useTranslations("features");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const items = t.raw("items") as Array<{ title: string; desc: string }>;

  return (
    <section className="py-32 relative">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className={cn("text-center mb-16", isRTL && "font-arabic")}>
          <Badge className="mb-4 mx-auto">Features</Badge>
          <h2 className={cn("font-black text-white mb-4 leading-tight", isRTL ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl")}>
            {t("title")}
          </h2>
          <p className={cn("text-gray-400 mx-auto", isRTL ? "text-base max-w-xl" : "text-lg max-w-2xl")}>
            {t("subtitle")}
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "gradient-border rounded-2xl p-6 h-full group cursor-default",
                    "hover:bg-bg-card-hover/50 transition-colors duration-300"
                  )}
                >
                  <div className={cn("flex gap-4", isRTL && "flex-row-reverse text-right")}>
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                      <Icon size={22} className="text-primary group-hover:text-primary-light transition-colors" />
                    </div>
                    <div>
                      <h3 className={cn("font-semibold text-white mb-2", isRTL && "font-arabic")}>{item.title}</h3>
                      <p className={cn("text-sm text-gray-400 leading-relaxed", isRTL && "font-arabic")}>{item.desc}</p>
                    </div>
                  </div>

                  {/* Hover gradient line */}
                  <div className="mt-4 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/40 transition-all duration-500" />
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
