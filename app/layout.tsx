import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
export const metadata: Metadata = {
  title: { default: "CRYPTOPULSE — Digital Asset Newsroom", template: "%s | CRYPTOPULSE" },
  description: "A professional news desk covering Bitcoin, Ethereum, digital-asset markets, DeFi, regulation and Web3.",
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader/><main>{children}</main><footer className="footer"><div className="wrap footer-inner"><div><div className="footer-brand">CRYPTOPULSE</div><p>Independent perspective on the digital asset economy.</p></div><div className="footer-right"><a href="/about">About</a> · © {new Date().getFullYear()} CRYPTOPULSE · Editorial news aggregation</div></div></footer></body></html>;
}