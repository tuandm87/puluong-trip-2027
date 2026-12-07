import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lịch trình Pù Luông 3N2Đ - Tết Dương Lịch 2027",
  description: "Kế hoạch du lịch gia đình tự lái Hà Nội - Mai Châu - Pù Luông",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="bg-stone-50 text-stone-800 antialiased">{children}</body>
    </html>
  );
}
