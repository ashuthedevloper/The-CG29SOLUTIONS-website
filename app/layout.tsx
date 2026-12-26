
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://cg29solutions.in";
const siteName = "CG29Solutions";
const ogImage = "/og-image.png";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "CG29Solutions | No. 1 Affordable Website Development Agency in Chhattisgarh",
    template: "%s | CG29Solutions",
  },

  description:
    "CG29Solutions is an affordable website development and digital agency founded by Satyam Yadav in Chhattisgarh, India. Explore professional web design, social media management, video editing, Meta Ads and business automation.",

  applicationName: siteName,
  creator: "Satyam Yadav",
  publisher: siteName,
  category: "Technology",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "CG29Solutions",
    "CG29 Solutions",
    "affordable website development agency Chhattisgarh",
    "No 1 affordable website agency Chhattisgarh",
    "website development Surajpur",
    "website development Ambikapur",
    "affordable website designer Chhattisgarh",
    "professional web design India",
    "digital agency Chhattisgarh",
    "Satyam Yadav CG29Solutions",
    "Ashu Yadav CG29Solutions",
    "Aashish Yadav CG29Solutions",
    "Saksham Yadav CG29Solutions",
    "Krish Yadav CG29Solutions",
    "CG29Solutions website designer",
    "CG29Solutions social media manager",
    "social media management Chhattisgarh",
    "video editing services",
    "Meta Ads management",
    "business automation",
  ],

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName,
    title:
      "CG29Solutions | Chhattisgarh's No. 1 Affordable Website Agency",
    description:
      "Professional websites at affordable prices. Meet the team behind CG29Solutions and explore our digital services.",
    images: [
      {
        url: ogImage,
        width: 1648,
        height: 944,
        alt: "CG29Solutions - Affordable Website Development Agency",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "CG29Solutions | Affordable Website Development Agency",
    description:
      "Professional website development and digital solutions at affordable prices.",
    images: [ogImage],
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
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  alternateName: [
    "CG29 Solutions",
    "CG29Solutions Digital Agency",
  ],
  url: siteUrl,

  description:
    "CG29Solutions is an affordable website development and digital agency based in Chhattisgarh, India.",

  slogan:
    "Chhattisgarh's No. 1 Affordable Website Creation Agency",

  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/images/logo-transparent.png`,
  },

  image: `${siteUrl}${ogImage}`,

  founder: {
    "@id": `${siteUrl}/#satyam-yadav`,
  },

  employee: [
    { "@id": `${siteUrl}/#aashish-yadav` },
    { "@id": `${siteUrl}/#saksham-yadav` },
    { "@id": `${siteUrl}/#krish-yadav` },
  ],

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
    {
      "@type": "Country",
      name: "India",
    },
  ],

  knowsAbout: [
    "Website Development",
    "Website Design",
    "Search Engine Optimization",
    "Social Media Management",
    "Video Editing",
    "Meta Ads",
    "Business Automation",
    "Digital Marketing",
  ],
};

const teamSchema = [
  {
    "@type": "Person",
    "@id": `${siteUrl}/#satyam-yadav`,
    name: "Satyam Yadav",
    alternateName: "Ashu Yadav",
    jobTitle: "Founder of CG29Solutions",
    worksFor: {
      "@id": `${siteUrl}/#organization`,
    },
    description:
      "Satyam Yadav, also known as Ashu Yadav, is the founder of CG29Solutions, an affordable website development and digital agency in Chhattisgarh.",
  },
  {
    "@type": "Person",
    "@id": `${siteUrl}/#aashish-yadav`,
    name: "Aashish Yadav",
    jobTitle: "Co-Founder of CG29Solutions",
    worksFor: {
      "@id": `${siteUrl}/#organization`,
    },
    description:
      "Aashish Kushwaha is the co-founder of CG29Solutions, a website development and digital services agency.",
  },
  {
    "@type": "Person",
    "@id": `${siteUrl}/#saksham-yadav`,
    name: "Saksham Yadav",
    jobTitle: "Designer at CG29Solutions",
    worksFor: {
      "@id": `${siteUrl}/#organization`,
    },
    description:
      "Saksham Yadav is the designer at CG29Solutions, responsible for design work and visual creative solutions for the agency.",
    knowsAbout: [
      "Graphic Design",
      "Website Design",
      "Visual Design",
      "Creative Design",
    ],
  },
  {
    "@type": "Person",
    "@id": `${siteUrl}/#krish-yadav`,
    name: "Krish Yadav",
    jobTitle: "Social Media Handling Manager at CG29Solutions",
    worksFor: {
      "@id": `${siteUrl}/#organization`,
    },
    description:
      "Krish Yadav handles social media management at CG29Solutions, supporting the agency's social media presence and management activities.",
    knowsAbout: [
      "Social Media Management",
      "Social Media Handling",
      "Content Management",
      "Social Media Coordination",
    ],
  },
];

const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  description:
    "Official website of CG29Solutions, an affordable website development and digital agency in Chhattisgarh.",
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
  inLanguage: "en-IN",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema,
    websiteSchema,
    ...teamSchema,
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
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
