
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://cg29solutions1.vercel.app";
// IMPORTANT:
// After cg29solutions.com is purchased and connected to Vercel,
// change the URL above to https://cg29solutions.com

const siteName = "CG29Solutions";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "CG29Solutions | Website Development & Digital Marketing Agency",
    template: "%s | CG29Solutions",
  },

  description:
    "CG29Solutions is a creative digital agency offering professional website development, digital marketing, social media management, SEO, Meta Ads and business automation in Surajpur, Ambikapur and across Chhattisgarh.",

  applicationName: siteName,
  creator: siteName,
  publisher: siteName,

  keywords: [
    "CG29Solutions",
    "digital marketing agency Chhattisgarh",
    "website development Chhattisgarh",
    "website designer Surajpur",
    "website development Ambikapur",
    "digital marketing Surajpur",
    "SEO services Chhattisgarh",
    "social media marketing Chhattisgarh",
    "website development company Ambikapur",
    "Satyam Yadav CG29Solutions",
    "Ashu Yadav CG29Solutions",
    "Aashish Kushwaha CG29Solutions",
  ],

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName,
    title:
      "CG29Solutions | Build Your Digital Presence",
    description:
      "Professional websites, digital marketing, social media management and business automation for growing businesses.",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "CG29Solutions | Website Development & Digital Marketing",
    description:
      "Helping businesses grow through creative digital solutions.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "CG29Solutions",
  url: siteUrl,
  description:
    "A creative digital agency providing website development, digital marketing, social media management and business automation.",
  logo: `${siteUrl}/images/logo-transparent.png`,
  areaServed: [
    {
      "@type": "City",
      name: "Surajpur",
    },
    {
      "@type": "City",
      name: "Ambikapur",
    },
    {
      "@type": "AdministrativeArea",
      name: "Chhattisgarh",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
