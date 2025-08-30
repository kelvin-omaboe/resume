import type { Metadata } from "next";
import { Inter, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sourceCodePro = Source_Code_Pro({ subsets: ["latin"], variable: "--font-source-code-pro" });

export const metadata: Metadata = {
  title: "Tech Resume Generator - Create and Share Your Professional Resume",
  description: "Build, customize, and download your professional tech resume in minutes. Our intuitive resume builder helps you stand out.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sourceCodePro.variable} font-sans antialiased`}>
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
        <div
          className="fixed top-0 left-0 w-full h-full -z-10 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath opacity='.5' d='M96 95h4v1h-4v-1zm-7 5h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1zm-1 0h1v-1h-1v1z'/%3E%3Cpath d='M6 5V0h1v5h5v1H6zM95 0v1h4v-1h-4zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1zm-1 0v1h-1v-1h1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <main>{children}</main>
      </body>
    </html>
  );
}
