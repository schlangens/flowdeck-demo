import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FlowDeck — Workflow Automation & Integration Hub",
  description: "Connect your tools, automate the busywork, and see every run step by step.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <div className="bg-amber-100 text-amber-900 text-center text-[12px] leading-tight py-1.5 px-3 border-b border-amber-200">
          <strong>Demo</strong> — mock connectors (deterministic, no real API keys). In production these are your real APIs. Per-user row-level security.
        </div>
        <StoreProvider>
          <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
            <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-4 sm:gap-6">
              <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
                <span className="grid place-items-center w-7 h-7 rounded-lg bg-violet-600 text-white text-sm">⚡</span>
                FlowDeck
              </Link>
              <nav className="flex items-center gap-1 text-sm">
                <Link href="/" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Dashboard</Link>
                <Link href="/flows" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Flows</Link>
                <Link href="/runs" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Run&nbsp;log</Link>
                <Link href="/connectors" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Connectors</Link>
                <Link href="/alerts" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Alerts</Link>
              </nav>
            </div>
          </header>
          <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
        </StoreProvider>
      </body>
    </html>
  );
}
