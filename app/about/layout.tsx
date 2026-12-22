
import type { Metadata } from "next";

const siteUrl = "https://cg29solutions1.vercel.app";
// Change this after connecting the custom domain.

export const metadata: Metadata = {
  title: "Meet Our Founders | Satyam Yadav & Aashish Kushwaha",
  description:
    "Meet Satyam Yadav, also known as Ashu Yadav, founder of CG29Solutions, and Aashish Kushwaha, co-founder of the creative digital agency.",

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "Satyam Yadav & Aashish Kushwaha | CG29Solutions",
    description:
      "Meet the people behind CG29Solutions and discover their vision for creative digital solutions.",
    url: `${siteUrl}/about`,
    type: "profile",
  },
};

const peopleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/about#satyam-yadav`,
      name: "Satyam Yadav",
      alternateName: ["Ashu Yadav"],
      url: `${siteUrl}/about`,
      jobTitle: "Founder of CG29Solutions",
      description:
        "Satyam Yadav, also known as Ashu Yadav, is the founder of CG29Solutions, a creative digital agency focused on website development and digital solutions.",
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
        "Aashish Kushwaha is the co-founder of CG29Solutions, working alongside the team to build creative digital solutions.",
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
