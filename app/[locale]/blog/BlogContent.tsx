"use client";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const posts = [
  { title: "How Enterprise AI Will Transform Operations in 2025", category: "Trends", readTime: "8 min", date: "Jan 15, 2025", featured: true },
  { title: "Building AI Agents That Actually Work at Scale", category: "Engineering", readTime: "12 min", date: "Jan 10, 2025", featured: false },
  { title: "The ROI of AI Automation: A Complete Framework", category: "Business", readTime: "6 min", date: "Jan 5, 2025", featured: false },
  { title: "GPT-4 vs Specialized Models: What's Right for Enterprise?", category: "AI Research", readTime: "10 min", date: "Dec 28, 2024", featured: false },
  { title: "Case Study Deep Dive: Automating Supply Chain with AI", category: "Case Study", readTime: "15 min", date: "Dec 20, 2024", featured: false },
  { title: "NexusAI Platform Update: New Features for Q1 2025", category: "Product", readTime: "4 min", date: "Dec 15, 2024", featured: false },
];

const categoryColors: Record<string, string> = {
  "Trends": "text-blue-400 bg-blue-400/10",
  "Engineering": "text-green-400 bg-green-400/10",
  "Business": "text-yellow-400 bg-yellow-400/10",
  "AI Research": "text-purple-400 bg-purple-400/10",
  "Case Study": "text-orange-400 bg-orange-400/10",
  "Product": "text-pink-400 bg-pink-400/10",
};

export function BlogContent() {
  const t = useTranslations("blog");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [featured, ...rest] = posts;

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
          {/* Featured */}
          <FadeIn className="mb-8">
            <motion.div
              whileHover={{ y: -4 }}
              className="gradient-border rounded-2xl p-8 lg:p-12 group cursor-pointer hover:bg-bg-card-hover/20 transition-all"
            >
              <div className={cn("flex flex-col lg:flex-row gap-8", isRTL && "lg:flex-row-reverse")}>
                <div className={cn("flex-1", isRTL && "text-right")}>
                  <div className={cn("flex items-center gap-3 mb-4", isRTL && "flex-row-reverse justify-end")}>
                    <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full", categoryColors[featured.category])}>
                      {featured.category}
                    </span>
                    <span className="text-xs text-gray-500">Featured</span>
                  </div>
                  <h2 className={cn("font-black text-white text-3xl lg:text-4xl mb-4 leading-tight group-hover:text-primary-light transition-colors", isRTL && "font-arabic text-2xl lg:text-3xl")}>
                    {featured.title}
                  </h2>
                  <div className={cn("flex items-center gap-4 text-xs text-gray-500", isRTL && "flex-row-reverse justify-end")}>
                    <span>{featured.date}</span>
                    <span className={cn("flex items-center gap-1", isRTL && "flex-row-reverse")}>
                      <Clock size={11} /> {featured.readTime} read
                    </span>
                  </div>
                </div>
                <div className={cn("flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all lg:self-end", isRTL && "flex-row-reverse")}>
                  <span>Read article</span>
                  <ArrowRight size={16} className={cn(isRTL && "rotate-180")} />
                </div>
              </div>
            </motion.div>
          </FadeIn>

          {/* Grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map(({ title, category, readTime, date }, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className={cn(
                    "gradient-border rounded-2xl p-6 h-full group cursor-pointer hover:bg-bg-card-hover/20 transition-all",
                    isRTL && "text-right"
                  )}
                >
                  <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full inline-block mb-4", categoryColors[category])}>
                    {category}
                  </span>
                  <h3 className={cn("font-bold text-white text-base leading-snug mb-4 group-hover:text-primary-light transition-colors", isRTL && "font-arabic")}>
                    {title}
                  </h3>
                  <div className={cn("flex items-center justify-between text-xs text-gray-500 mt-auto", isRTL && "flex-row-reverse")}>
                    <span>{date}</span>
                    <span className={cn("flex items-center gap-1", isRTL && "flex-row-reverse")}>
                      <Clock size={11} /> {readTime}
                    </span>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </main>
  );
}
