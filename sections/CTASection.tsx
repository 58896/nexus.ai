"use client";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function CTASection() {
  const t = useTranslations("cta");
  const locale = useLocale();
  const router = useRouter();
  const isRTL = locale === "ar";

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-glow opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className={cn(
            "gradient-border rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden",
            isRTL && "font-arabic"
          )}>
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent mb-8 shadow-lg shadow-primary/30">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  ⚡
                </motion.div>
              </div>

              <h2 className={cn("font-black text-white mb-4 leading-tight", isRTL ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl lg:text-6xl")}>
                {t("title")}
              </h2>
              <p className={cn("text-gray-400 mb-10 mx-auto", isRTL ? "text-base max-w-lg" : "text-lg max-w-2xl")}>
                {t("subtitle")}
              </p>

              <div className={cn("flex flex-col sm:flex-row gap-4 justify-center", isRTL && "sm:flex-row-reverse")}>
                <Button
                  size="lg"
                  className="gap-3"
                  onClick={() => router.push(`/${locale}/contact`)}
                >
                  <ArrowRight size={18} className={cn(isRTL && "rotate-180")} />
                  {t("cta1")}
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-3"
                  onClick={() => router.push(`/${locale}/contact`)}
                >
                  <MessageSquare size={18} />
                  {t("cta2")}
                </Button>
              </div>
            </motion.div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
