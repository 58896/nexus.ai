"use client";
import { useTranslations, useLocale } from "next-intl";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { CTASection } from "@/sections/CTASection";
import { cn } from "@/lib/utils";

const cases = [
  { company: "GlobalRetail Inc.", industry: "Retail", result: "68% cost reduction", metric: "$42M saved annually", color: "from-blue-500/20 to-blue-600/5", tag: "Retail" },
  { company: "MedHealth Group", industry: "Healthcare", result: "85% faster processing", metric: "2M patient records automated", color: "from-green-500/20 to-green-600/5", tag: "Healthcare" },
  { company: "FinanceCore Bank", industry: "Banking", result: "99.7% fraud detection", metric: "$120M fraud prevented", color: "from-purple-500/20 to-purple-600/5", tag: "Finance" },
  { company: "LogiTrack Corp", industry: "Logistics", result: "40% delivery optimization", metric: "5,000 routes optimized daily", color: "from-orange-500/20 to-orange-600/5", tag: "Logistics" },
  { company: "TechEdu Systems", industry: "Education", result: "3x student engagement", metric: "500K students served", color: "from-pink-500/20 to-pink-600/5", tag: "Education" },
  { company: "ManufactPro", industry: "Manufacturing", result: "72% defect reduction", metric: "Zero unplanned downtime", color: "from-yellow-500/20 to-yellow-600/5", tag: "Manufacturing" },
];

export function CaseStudiesContent() {
  const t = useTranslations("caseStudies");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <main className="pt-32">
      <section className="relative px-4 pb-20">
        <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
        <div className={cn("max-w-5xl mx-auto text-center", isRTL && "font-arabic")}>
          <FadeIn>
            <Badge className="mb-6 mx-auto">{t("badge")}</Badge>
            <h1 className={cn("font-black text-white mb-6 leading-tight", isRTL ? "text-3xl sm:text-4xl lg:text-5xl" : "text-5xl sm:text-6xl")}>
              {t("title")}
            </h1>
            <p className={cn("text-gray-400 mx-auto", isRTL ? "text-base max-w-xl" : "text-xl max-w-3xl")}>
              {t("subtitle")}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cases.map(({ company, industry, result, metric, color, tag }, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className={cn(
                    "gradient-border rounded-2xl p-8 h-full group cursor-pointer",
                    "hover:bg-bg-card-hover/30 transition-all duration-300"
                  )}
                >
                  <div className={cn(`rounded-xl p-4 bg-gradient-to-br ${color} mb-5`)}>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{tag}</span>
                  </div>
                  <h3 className={cn("font-bold text-white text-lg mb-1", isRTL && "text-right font-arabic")}>{company}</h3>
                  <p className={cn("text-xs text-gray-500 mb-4", isRTL && "text-right")}>{industry}</p>
                  <div className={cn("mb-2", isRTL && "text-right")}>
                    <span className="text-2xl font-black text-gradient">{result}</span>
                  </div>
                  <p className={cn("text-sm text-gray-400 mb-6", isRTL && "text-right font-arabic")}>{metric}</p>
                  <div className={cn("flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all", isRTL && "flex-row-reverse justify-end")}>
                    <span>Read case study</span>
                    <ArrowRight size={14} className={cn(isRTL && "rotate-180")} />
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
