import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { profile } from "@/data";
import "./globals.css";

const noto = Noto_Sans_KR({ subsets: ["latin"], variable: "--font-noto" });

export const metadata: Metadata = {
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={noto.variable}>
      <body className="bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
