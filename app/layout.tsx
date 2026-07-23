import type { Metadata } from "next";
import "./globals.css";
import { PortfolioEnhancements } from "@/components/PortfolioEnhancements";

export const metadata: Metadata = { title: "Nipuna Mahakur, Software Engineer", description: "A warm, editorial portfolio for Nipuna Mahakur, a software engineer and CSE student." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}<PortfolioEnhancements /></body></html>; }
