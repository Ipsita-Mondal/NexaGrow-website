// app/layout.js
import "./globals.css";
import type { Metadata, Viewport } from "next";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import QueryProvider from '@/providers/QueryProvider';
import ClientProviders from "./ClientProviders";
import ScrollbarVisibility from "@/components/ScrollbarVisibility";
import Footer from "@/components/organisms/Footer";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from 'sonner';

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "NexaGrow | Organic Moringa & Wellness",
  description: "Organic moringa products and wellness from farm to table.",
  icons: {
    icon: "/Nexagrow logo.png",
    apple: "/Nexagrow logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/Nexagrow%20logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/Nexagrow%20logo.png" />
      </head>
      <body>
        <QueryProvider>
          <ClientProviders>
            <ScrollbarVisibility />
            {children}
            <Footer />
          </ClientProviders>
        </QueryProvider>
        <Toaster 
          position="top-right"
          richColors
          closeButton
          duration={3000}
        />
        <Analytics />
      </body>
    </html>
  );
}