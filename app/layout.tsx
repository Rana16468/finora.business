import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import "./globals.css";

const bangla = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-bn" });
const latin = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-en" });

export const metadata: Metadata = {
  title: "Finora (ফিনোরা) – ব্যবসার সহজ হিসাব",
  description:
    "বাংলাদেশের দোকান, হোলসেল ও পণ্যভিত্তিক ব্যবসার জন্য Double-entry হিসাব, বাকি, Supplier Ledger, Invoice, Barcode ও AI Cash Flow।",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0E6B4F" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${bangla.variable} ${latin.variable}`}>
      <body>
        <AntdRegistry>{children}</AntdRegistry>
      </body>
    </html>
  );
}
