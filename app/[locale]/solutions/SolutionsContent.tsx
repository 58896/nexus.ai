"use client";
import { useTranslations, useLocale } from "next-intl";
import { Bot, BarChart3, Plug, Shield, Cpu, Clock, Building, ShoppingCart, Heart, Truck, GraduationCap, DollarSign } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { CTASection } from "@/sections/CTASection";
import { cn } from "@/lib/utils";

const solutions = [
  { icon: Building, title: "Enterprise Operations", desc: "Automate core business workflows and reduce manual overhead by up to 80% with intelligent process automation.", industries: ["Finance", "Insurance", "Legal"] },
  { icon: ShoppingCart, title: "Retail & E-commerce", desc: "AI-driven inventory, personalization, and supply chain optimization for modern retail at any scale.", industries: ["Retail", "CPG", "Wholesale"] },
  { icon: Heart, title: "Healthcare AI", desc: "Streamline clinical workflows, patient communications, and compliance management with HIPAA-ready AI.", industries: ["Hospitals", "Clinics", "Pharma"] },
  { icon: Truck, title: "Supply Chain", desc: "Predictive logistics, demand forecasting, and vendor management powered by real-time AI intelligence.", industries: ["Manufacturing", "Logistics", "3PL"] },
  { icon: GraduationCap, title: "Education Technology", desc: "Personalized learning, administrative automation, and student success prediction for educational institutions.", industries: ["K-12", "Higher Ed", "EdTech"] },
  { icon: DollarSign, title: "Financial Services", desc: "AI-powered risk assessment, fraud detection, and customer service automation for banks and fintechs.", industries: ["Banking", "FinTech", "Insurance"] },
];

export function SolutionsContent() {
  const t = useTranslations("solutions");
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
            {solutions.map(({ icon: Icon, title, desc, industries }, i) => (
              <StaggerItem key={i}>
                <div className={cn("gradient-border rounded-2xl p-8 h-full group hover:bg-bg-card-hover/30 transition-all duration-300 cursor-pointer", isRTL && "text-right")}>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 flex items-center justify-center mb-5 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                    <Icon size={22} className="text-primary" />
                  </div>
                  <h3 className={cn("font-bold text-white text-lg mb-3", isRTL && "font-arabic")}>{title}</h3>
                  <p className={cn("text-gray-400 text-sm leading-relaxed mb-5", isRTL && "font-arabic")}>{desc}</p>
                  <div className={cn("flex flex-wrap gap-2", isRTL && "justify-end")}>
                    {industries.map((ind) => (
                      <span key={ind} className="text-xs px-2.5 py-1 rounded-full bg-bg border border-border text-gray-500">
                        {ind}
                      </span>
                    ))}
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
