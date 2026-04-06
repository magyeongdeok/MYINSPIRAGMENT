// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Myinspiragment",
  description: "나만의 지식 조각 저장소",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      {/* flex와 min-h-screen을 줘서 푸터가 항상 화면 맨 밑에 붙어있게 만듭니다 */}
      <body className="flex flex-col min-h-screen">
        <Navbar />
        {/* main 영역이 남은 공간을 꽉 채우도록 flex-grow를 줍니다 */}
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}