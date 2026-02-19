"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [submitted, setSubmitted] = useState(false);

  const schema = z.object({
    name: z.string().min(2, t("errors.nameMin")),
    email: z.string().email(t("errors.emailInvalid")),
    company: z.string().min(1, t("errors.companyMin")),
    message: z.string().min(10, t("errors.messageMin")),
  });

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200));
    console.log(data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClass = cn(
    "w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border",
    "text-white placeholder-gray-600 text-sm",
    "focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30",
    "transition-all duration-200",
    isRTL && "text-right font-arabic"
  );

  const labelClass = cn("block text-sm font-medium text-gray-300 mb-2", isRTL && "text-right font-arabic");

  return (
    <div className={cn("relative", isRTL && "font-arabic")}>
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn(
              "flex items-center gap-3 p-4 rounded-xl mb-6",
              "bg-green-500/10 border border-green-500/20 text-green-400 text-sm",
              isRTL && "flex-row-reverse text-right"
            )}
          >
            <CheckCircle size={18} className="flex-shrink-0" />
            {t("success")}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className={cn("grid grid-cols-1 sm:grid-cols-2 gap-5", isRTL && "")}>
          <div>
            <label className={labelClass}>{t("name")}</label>
            <input
              {...register("name")}
              placeholder={t("namePlaceholder")}
              className={cn(inputClass, errors.name && "border-red-500/50 focus:border-red-500/60 focus:ring-red-500/20")}
              dir={isRTL ? "rtl" : "ltr"}
            />
            {errors.name && (
              <p className={cn("mt-1.5 text-xs text-red-400", isRTL && "text-right")}>{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass}>{t("email")}</label>
            <input
              {...register("email")}
              type="email"
              placeholder={t("emailPlaceholder")}
              className={cn(inputClass, errors.email && "border-red-500/50")}
              dir="ltr"
            />
            {errors.email && (
              <p className={cn("mt-1.5 text-xs text-red-400", isRTL && "text-right")}>{errors.email.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className={labelClass}>{t("company")}</label>
          <input
            {...register("company")}
            placeholder={t("companyPlaceholder")}
            className={cn(inputClass, errors.company && "border-red-500/50")}
            dir={isRTL ? "rtl" : "ltr"}
          />
          {errors.company && (
            <p className={cn("mt-1.5 text-xs text-red-400", isRTL && "text-right")}>{errors.company.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>{t("message")}</label>
          <textarea
            {...register("message")}
            placeholder={t("messagePlaceholder")}
            rows={5}
            className={cn(inputClass, "resize-none", errors.message && "border-red-500/50")}
            dir={isRTL ? "rtl" : "ltr"}
          />
          {errors.message && (
            <p className={cn("mt-1.5 text-xs text-red-400", isRTL && "text-right")}>{errors.message.message}</p>
          )}
        </div>

        <Button type="submit" size="lg" disabled={isSubmitting} className={cn("w-full gap-3", isRTL && "flex-row-reverse")}>
          {isSubmitting ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
              />
              {t("sending")}
            </>
          ) : (
            <>
              <Send size={16} />
              {t("submit")}
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
