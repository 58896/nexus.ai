"use client";
import { useTranslations, useLocale } from "next-intl";
import { Mail, Phone, MapPin } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { ContactForm } from "@/components/ContactForm";
import { cn } from "@/lib/utils";

export function ContactContent() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <main className="pt-32 pb-32 px-4">
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <FadeIn className={cn("text-center mb-16", isRTL && "font-arabic")}>
          <Badge className="mb-6 mx-auto">Contact</Badge>
          <h1 className={cn("font-black text-white mb-4", isRTL ? "text-3xl sm:text-4xl" : "text-5xl sm:text-6xl")}>
            {t("title")}
          </h1>
          <p className={cn("text-gray-400 mx-auto", isRTL ? "text-base max-w-lg" : "text-xl max-w-2xl")}>
            {t("subtitle")}
          </p>
        </FadeIn>

        <div className={cn("grid grid-cols-1 lg:grid-cols-5 gap-10", isRTL && "lg:grid-flow-col-dense")}>
          {/* Contact info */}
          <FadeIn className={cn("lg:col-span-2 space-y-6", isRTL && "lg:order-2")}>
            {[
              { icon: Mail, label: "Email", value: "sales@nexusai.com" },
              { icon: Phone, label: "Phone", value: "+1 (888) 639-8724" },
              { icon: MapPin, label: "HQ", value: "San Francisco, CA" },
            ].map(({ icon: Icon, label, value }, i) => (
              <div
                key={i}
                className={cn(
                  "gradient-border rounded-xl p-5 flex items-center gap-4",
                  isRTL && "flex-row-reverse text-right"
                )}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-primary" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">{label}</div>
                  <div className="text-sm font-medium text-white">{value}</div>
                </div>
              </div>
            ))}

            {/* Response time */}
            <div className={cn("gradient-border rounded-xl p-5 bg-primary/5", isRTL && "text-right")}>
              <div className={cn("flex items-center gap-2 mb-2", isRTL && "flex-row-reverse justify-end")}>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-green-400">Average response time</span>
              </div>
              <div className={cn("text-3xl font-black text-white", isRTL && "font-arabic")}>{"< 2 hours"}</div>
              <div className="text-xs text-gray-500 mt-1">During business hours, M–F</div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.2} className={cn("lg:col-span-3 gradient-border rounded-2xl p-8", isRTL && "lg:order-1")}>
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </main>
  );
}
