import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/language-provider";
import { vi } from "@/locales/vi";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: vi["common.appName"],
  description: vi["home.tagline"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <div className="mx-auto min-h-dvh w-full max-w-[520px] px-5 py-4">{children}</div>
        </LanguageProvider>
      </body>
    </html>
  );
}
