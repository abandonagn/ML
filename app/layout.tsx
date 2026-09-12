import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "personal-space",
  description: "个人数字空间",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
