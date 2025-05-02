import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider"
import ClientLayout from "@/components/ClientLayout"
import { metadata } from "./metadata"
import CameraComponent from "@/components/CameraComponent"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export { metadata };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased dark:bg-gray-900`}>
        <ThemeProvider>
          <ClientLayout>
            <CameraComponent />
            {children}
          </ClientLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
