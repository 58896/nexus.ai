import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NexusAI - Enterprise AI Automation Platform",
  description: "Transform your enterprise with AI-powered automation. Reduce costs by 70%, automate complex workflows, and scale intelligence across every department.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
