import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gemini AI 챗봇",
  description: "Google Gemini AI와 대화하는 채팅 애플리케이션",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
