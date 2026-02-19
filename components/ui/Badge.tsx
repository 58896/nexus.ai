import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold",
        "bg-primary/10 text-primary border border-primary/20",
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-slow" />
      {children}
    </span>
  );
}
