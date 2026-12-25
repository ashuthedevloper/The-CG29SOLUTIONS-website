
import type { Metadata } from "next";

const siteUrl = "https://cg29solutions.in";

export const metadata: Metadata = {
  title: "Meet Our Founders | Satyam Yadav & Aashish Kushwaha",

  description:
    "Meet Satyam Yadav (Ashu Yadav) and Aashish Kushwaha, the founders behind CG29Solutions. Discover our vision, team and approach to digital solutions.",

  alternates: {
    canonical: `${siteUrl}/about`,
  },

  openGraph: {
    title: "Meet Our Founders | CG29Solutions",
    description:
      "Get to know Satyam Yadav and Aashish Kushwaha, the people behind CG29Solutions and its vision for creative digital solutions.",
    url: `${siteUrl}/about`,
    siteName: "CG29Solutions",
    locale: "en_IN",
    type: "profile",
  },

  robots: {
    index: true,
    follow: true,
  },
};

const peopleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/about#satyam-yadav`,
      name: "Satyam Yadav",
      alternateName: "Ashu Yadav",
      url: `${siteUrl}/about`,
      jobTitle: "Founder of CG29Solutions",
      description:
        "Satyam Yadav, also known as Ashu Yadav, is the founder of CG29Solutions.",
      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },
      sameAs: [
        "https://www.linkedin.com/in/satyam-yadavv/",
      ],
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/about#aashish-kushwaha`,
      name: "Aashish Kushwaha",
      url: `${siteUrl}/about`,
      jobTitle: "Co-Founder of CG29Solutions",
      description:
        "Aashish Kushwaha is the co-founder of CG29Solutions.",
      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(peopleSchema),
        }}
      />
      {children}
    </>
  );
}
