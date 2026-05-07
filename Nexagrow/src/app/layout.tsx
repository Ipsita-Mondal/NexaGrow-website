// app/layout.js
import "./globals.css";
import type { Metadata, Viewport } from "next";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import QueryProvider from '@/providers/QueryProvider';
import ClientProviders from "./ClientProviders";
import ScrollbarVisibility from "@/components/ScrollbarVisibility";
import Footer from "@/components/organisms/Footer";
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
    icon: [{ url: "/icon.png?v=2", type: "image/png", sizes: "any" }],
    apple: "/apple-icon.png?v=2",
    shortcut: "/icon.png?v=2",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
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
      </body>
    </html>
  );
}