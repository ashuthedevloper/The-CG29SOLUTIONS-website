
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://cg29solutions.in";
const siteName = "CG29Solutions";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Website Development & Digital Marketing in Chhattisgarh | CG29Solutions",
    template: "%s | CG29Solutions",
  },

  description:
    "CG29Solutions builds professional websites and provides SEO, digital marketing and social media services for businesses in Surajpur, Ambikapur and across Chhattisgarh.",

  applicationName: siteName,
  creator: siteName,
  publisher: siteName,

  keywords: [
    "CG29Solutions",
    "web development company in Chhattisgarh",
    "website development company in Chhattisgarh",
    "website design company in Chhattisgarh",
    "best web agency in CG",
    "digital agency in Chhattisgarh",
    "website development in Surajpur",
    "website designer in Surajpur",
    "website development in Ambikapur",
    "web development company in Ambikapur",
    "digital marketing agency in Chhattisgarh",
    "SEO services in Chhattisgarh",
    "social media marketing in Chhattisgarh",
    "business website development",
    "professional website development",
    "Best Website Development Company in Chhattisgarh",
    "Founded by Satyam yadav (Ashu Yadav),"
  ],

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: siteName,
    title:
      "CG29Solutions | Professional Website Development & Digital Services",
    description:
      "Build your digital presence with professional website development, SEO and digital marketing services across Chhattisgarh.",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "CG29Solutions | Website Development in Chhattisgarh",
    description:
      "Professional websites, SEO and digital marketing solutions for growing businesses.",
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
  name: siteName,
  url: siteUrl,
  description:
    "CG29Solutions provides website development, SEO, digital marketing, social media management and business automation services.",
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