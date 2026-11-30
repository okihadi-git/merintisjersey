import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fans Version Football Kit",
  description: "Daftar harga dan katalog jersey lengkap per liga dan klub",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
