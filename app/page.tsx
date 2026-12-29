import Portfolio from "@/components/Portfolio";
import { CONTACT } from "@/lib/content";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hossam Mohammed Farouk Elgarhy",
  alternateName: ["حسام محمد فاروق الجارحي", "Hossam Elgarhy"],
  jobTitle: "Flutter Developer",
  description:
    "Flutter developer building fast, polished apps for Android, iOS, Web & Desktop from one codebase.",
  email: `mailto:${CONTACT.email}`,
  telephone: CONTACT.phoneIntl,
  url: CONTACT.github,
  sameAs: [CONTACT.github, CONTACT.linkedin],
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Egypt",
  },
  knowsAbout: [
    "Flutter",
    "Dart",
    "Mobile App Development",
    "Web Development",
    "Desktop Apps",
    "Firebase",
    "Supabase",
    "Node.js",
    "Clean Architecture",
    "BLoC",
    "Riverpod",
    "TensorFlow Lite",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Faculty of Computers and Artificial Intelligence",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Portfolio />
    </>
  );
}
