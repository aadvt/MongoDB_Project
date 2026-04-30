import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import NavBar from "./NavBar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Advaith Shajeendran | Portfolio",
  description: "A MongoDB-backed portfolio for full-stack and ML work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f7f6ef] text-[#17201b]">
        <div className="app-shell flex min-h-screen flex-col">
          <header className="top-bar sticky top-0 z-30 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
              <Link
                href="/"
                className="focus-ring flex items-center gap-3 rounded-full"
              >
                <span className="grid size-10 place-items-center rounded-full bg-[#17201b] text-sm font-semibold text-white shadow-sm">
                  AS
                </span>
                <span className="hidden text-sm font-semibold tracking-tight text-[#17201b] sm:block">
                  Advaith Shajeendran
                </span>
              </Link>
              <NavBar />
            </div>
          </header>

          <main className="flex-1">
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
              {children}
            </div>
          </main>

          <footer className="border-t border-[var(--line)]/80 bg-white/35">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
              <span>Built with Next.js, MongoDB, and a little taste.</span>
              <span className="font-mono text-xs">dynamic data from Atlas</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
