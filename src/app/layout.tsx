import type { Metadata } from "next";
import "./globals.css";
import { Inter, Poppins } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ weight: ['400', '500', '600', '700'], subsets: ['latin'], variable: '--font-poppins' });

export const metadata: Metadata = {
  title: "Sohit Singh - Full Stack Developer",
  description: "Portfolio of Sohit Singh - B.Tech CSE student and full stack developer specializing in React, Next.js, and modern web technologies.",
  keywords: "Sohit Singh, full stack developer, React developer, Next.js, TypeScript, portfolio, web development",
  authors: [{ name: "Sohit Singh" }],
  openGraph: {
    title: "Sohit Singh - Full Stack Developer Portfolio",
    description: "Portfolio of Sohit Singh - B.Tech CSE student and full stack developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
