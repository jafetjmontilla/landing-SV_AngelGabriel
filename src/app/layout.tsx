import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Servicios Generales Angel Gabriel | Mantenimiento Doméstico en Maracaibo",
  description: "Servicios profesionales de plomería, electricidad, pintura, carpintería y más en Maracaibo, Estado Zulia. Calidad, experiencia y compromiso para tu hogar.",
  keywords: ["servicios generales", "mantenimiento doméstico", "plomería", "electricidad", "pintura", "maracaibo", "zulia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
