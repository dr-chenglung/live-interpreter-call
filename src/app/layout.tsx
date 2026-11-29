import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Live Interpreter Call",
  description:
    "多語即時口譯視訊會議，使用 Gemini Live API 與 LiveKit。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant-TW">
      <body>{children}</body>
    </html>
  );
}
