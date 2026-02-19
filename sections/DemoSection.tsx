"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, useInView } from "framer-motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { Activity, TrendingUp, Zap, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const chartData = [35, 55, 40, 65, 50, 75, 60, 80, 70, 90, 78, 95];

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = value / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export function DemoSection() {
  const t = useTranslations("demo");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const metrics = [
    { icon: Zap, label: t("metric1"), value: 12400, suffix: "", color: "text-primary" },
    { icon: TrendingUp, label: t("metric2"), value: 99, suffix: ".2%", color: "text-green-400" },
    { icon: Activity, label: t("metric3"), value: 2800000, suffix: "$", color: "text-accent-light" },
    { icon: Globe, label: t("metric4"), value: 847, suffix: "", color: "text-yellow-400" },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className={cn("text-center mb-16", isRTL && "font-arabic")}>
          <Badge className="mb-4 mx-auto">Live Platform</Badge>
          <h2 className={cn("font-black text-white mb-4", isRTL ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl")}>
            {t("title")}
          </h2>
          <p className={cn("text-gray-400 mx-auto", isRTL ? "text-base max-w-xl" : "text-lg max-w-2xl")}>
            {t("subtitle")}
          </p>
        </FadeIn>

        {/* Dashboard Mock */}
        <FadeIn delay={0.2}>
          <div className="gradient-border rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
            {/* Window chrome */}
            <div className={cn("flex items-center gap-2 px-5 py-3 bg-bg-card border-b border-border", isRTL && "flex-row-reverse")}>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-lg bg-bg text-xs text-gray-500 border border-border">
                  app.nexusai.com/dashboard
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-400 font-medium">Live</span>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="bg-bg-secondary p-6">
              {/* Metric cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {metrics.map(({ icon: Icon, label, value, suffix, color }, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={cn("bg-bg-card rounded-xl p-4 border border-border", isRTL && "text-right")}
                  >
                    <div className={cn("flex items-center justify-between mb-3", isRTL && "flex-row-reverse")}>
                      <span className="text-xs text-gray-500 font-medium">{label}</span>
                      <Icon size={14} className={color} />
                    </div>
                    <div className={cn("text-2xl font-black", color)}>
                      {suffix === "$" && suffix}
                      <AnimatedCounter value={value} />
                      {suffix !== "$" && suffix}
                    </div>
                    <div className="mt-1 text-xs text-green-400 font-medium">↑ +12.5%</div>
                  </motion.div>
                ))}
              </div>

              {/* Chart area */}
              <div className={cn("grid grid-cols-1 lg:grid-cols-3 gap-4", isRTL && "")}>
                {/* Main chart */}
                <div className="lg:col-span-2 bg-bg-card rounded-xl p-5 border border-border">
                  <div className={cn("flex items-center justify-between mb-4", isRTL && "flex-row-reverse")}>
                    <span className="text-sm font-semibold text-white">Automation Performance</span>
                    <span className="text-xs text-gray-500">Last 12 hours</span>
                  </div>
                  <div className={cn("flex items-end gap-1.5 h-28", isRTL && "flex-row-reverse")}>
                    {chartData.map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t-sm bg-gradient-to-t from-primary to-accent-light opacity-70 hover:opacity-100 transition-opacity"
                        style={{ height: `${h}%` }}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        transformOrigin="bottom"
                      />
                    ))}
                  </div>
                </div>

                {/* AI Status */}
                <div className="bg-bg-card rounded-xl p-5 border border-border">
                  <span className="text-sm font-semibold text-white block mb-4">AI Agents Status</span>
                  <div className="space-y-3">
                    {[
                      { name: "Inventory Agent", status: "Running", pct: 87, color: "bg-green-400" },
                      { name: "Support Agent", status: "Active", pct: 94, color: "bg-primary" },
                      { name: "Analytics Agent", status: "Running", pct: 71, color: "bg-accent-light" },
                      { name: "Finance Agent", status: "Idle", pct: 45, color: "bg-yellow-400" },
                    ].map(({ name, status, pct, color }, i) => (
                      <div key={i}>
                        <div className={cn("flex items-center justify-between mb-1", isRTL && "flex-row-reverse")}>
                          <span className="text-xs text-gray-400">{name}</span>
                          <span className={cn("text-xs font-medium", color.replace("bg-", "text-"))}>{status}</span>
                        </div>
                        <div className="h-1.5 bg-bg rounded-full overflow-hidden">
                          <motion.div
                            className={cn("h-full rounded-full", color)}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
