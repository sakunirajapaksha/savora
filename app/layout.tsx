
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
  title: "SAVORA | Personalized Websites & Digital Experiences",
  description:
    "SAVORA creates personalized birthday websites, romantic digital experiences, anniversary surprises and elegant digital invitations. Turning Moments Into Memories.",
  keywords: [
    "SAVORA",
    "Birthday Websites Sri Lanka",
    "Personalized Websites",
    "Digital Invitations",
    "Anniversary Websites",
    "Wedding Invitations",
    "Romantic Digital Experiences",
  ],


verification: {
  google: "MAgSH2H-JRPqoFCOBLgPejSzc2cGxZ-3H1ggeEUkKz4",
},

  openGraph: {
    title: "SAVORA | Turning Moments Into Memories",
    description:
      "Beautiful personalized digital experiences for your special moments.",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "SAVORA - Turning Moments Into Memories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAVORA | Turning Moments Into Memories",
    description:
      "Beautiful personalized digital experiences for your special moments.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
