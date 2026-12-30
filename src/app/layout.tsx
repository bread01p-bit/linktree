import type { Metadata } from "next";
import { Jua } from "next/font/google";
import { profile } from "@/data";
import "./globals.css";

const jua = Jua({ weight: "400", subsets: ["latin"], variable: "--font-jua" });

export const metadata: Metadata = {
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={jua.variable}>
      <body className="bg-sky font-sans text-ink">{children}</body>
    </html>
  );
}
