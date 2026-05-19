import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Space_Grotesk } from "next/font/google";



export const metadata: Metadata = {
  title: 'NxtGen | M. Harishwaran | Creative Web Designer',
  description: 'NxtGen - M. Harishwaran, a creative web designer specializing in premium, conversion-focused websites for businesses.',
  openGraph: {
    "title": "NxtGen - Creative Web Designer",
    "description": "Professional web design and brand identity services by M. Harishwaran.",
    "siteName": "NxtGen"
  },
};

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${spaceGrotesk.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
