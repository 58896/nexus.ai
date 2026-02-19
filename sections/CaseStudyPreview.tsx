"use client";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, TrendingDown, Building2, MapPin } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function CaseStudyPreview() {
  const t = useTranslations("caseStudy");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const results = [
    { value: t("result1"), label: t("result1Label"), icon: TrendingDown },
    { value: t("result2"), label: t("result2Label"), icon: TrendingDown },
    { value: t("result3"), label: t("result3Label"), icon: MapPin },
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className={cn(
            "gradient-border rounded-2xl overflow-hidden",
            "bg-gradient-to-br from-bg-card to-bg-secondary"
          )}>
            <div className={cn("grid grid-cols-1 lg:grid-cols-2 gap-0", isRTL && "lg:grid-cols-2")}>
              {/* Content */}
              <div className={cn("p-10 lg:p-16 flex flex-col justify-center", isRTL && "text-right lg:order-2")}>
                <Badge className="mb-6 w-fit">{t("tag")}</Badge>
                <h2 className={cn("font-black text-white mb-4 leading-tight", isRTL ? "text-2xl sm:text-3xl font-arabic" : "text-3xl sm:text-4xl")}>
                  {t("title")}
                </h2>
                <p className={cn("text-gray-400 mb-8 leading-relaxed", isRTL && "font-arabic text-sm")}>
                  {t("desc")}
                </p>
                <div className={cn("flex flex-col sm:flex-row gap-4", isRTL && "sm:flex-row-reverse")}>
                  <Button size="md" className={cn("gap-2 w-fit", isRTL && "flex-row-reverse")}>
                    {t("cta")} <ArrowRight size={16} className={cn(isRTL && "rotate-180")} />
                  </Button>
                </div>
              </div>

              {/* Results */}
              <div className={cn(
                "lg:border-s border-border bg-bg/30 p-10 lg:p-16 flex flex-col justify-center",
                isRTL ? "lg:order-1 lg:border-s-0 lg:border-e" : ""
              )}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 flex items-center justify-center">
                    <Building2 size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">GlobalRetail Inc.</div>
                    <div className="text-xs text-gray-500">Fortune 500 • Retail</div>
                  </div>
                </div>

                <div className="space-y-6">
                  {results.map(({ value, label }, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 }}
                      className={cn("flex items-center gap-4", isRTL && "flex-row-reverse text-right")}
                    >
                      <div className="flex-shrink-0 w-1 h-12 rounded-full bg-gradient-to-b from-primary to-accent" />
                      <div>
                        <div className={cn("font-black text-white text-2xl sm:text-3xl", isRTL && "font-arabic")}>{value}</div>
                        <div className="text-sm text-gray-400">{label}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
