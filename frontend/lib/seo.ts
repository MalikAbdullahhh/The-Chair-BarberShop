// Shared SEO facts for THE CHAIR: used by metadata, JSON-LD and the visible FAQ section.
export const SITE_URL = "https://the-chair.fluxwright.co";
export const REPO_URL = "https://github.com/MalikAbdullahhh/The-Chair-BarberShop";
export const SITE_TITLE = "Barbershop Booking Website (Next.js) · THE CHAIR";
export const SITE_DESCRIPTION =
  "Full-stack barbershop booking website: book by service, barber and time, with client accounts and an admin dashboard. Next.js + Express, by Abdullah Malik.";

export const INTRO =
  "THE CHAIR is a full-stack barbershop booking website built by Abdullah Malik at Fluxwright. Clients choose a service, a barber, a date and a time, then book online with live availability; barbershop staff run appointments, services, barbers, clients, reviews and content from an admin dashboard. It is built with Next.js 15, TypeScript, Tailwind CSS, Express and MongoDB.";

export const FAQ: [string, string][] = [
  ["What is THE CHAIR?", "THE CHAIR is a full-stack barbershop booking website and appointment system built by Abdullah Malik at Fluxwright. It pairs an editorial public site — services, barbers, lookbook, membership, journal and visit pages — with online booking, client accounts and an admin dashboard."],
  ["How does online barber booking work?", "The booking flow has five steps: service, barber, date, time and your details. Availability is calculated live from each barber's schedule and existing appointments, and a slot is locked while you book so two clients can't take the same chair. You get a confirmation page with a booking reference."],
  ["What can the barbershop admin dashboard do?", "Staff can manage appointments (create, edit, cancel, approve or reject change requests), services, barbers, clients, reviews, journal stories, lookbook images, memberships, site content and settings."],
  ["What tech stack does this barbershop website use?", "The frontend is Next.js 15 (App Router) with React 19, TypeScript, Tailwind CSS, Framer Motion and Lenis. The backend is a Node.js + Express REST API with MongoDB (Mongoose) and JWT authentication. Both run on Cloudflare Workers."],
  ["Is the source code available?", "Yes. The full source code — frontend and backend — is public on GitHub at MalikAbdullahhh/The-Chair-BarberShop."],
  ["Is THE CHAIR a real barbershop?", "No. THE CHAIR is a concept brand created to demonstrate a premium barbershop booking system, so the shop details are illustrative and bookings made here go to a demo database."],
  ["Can I get a booking website like this for my barbershop or salon?", "Yes. Fluxwright, the studio that built THE CHAIR, designs and builds custom booking websites and web apps — get in touch at fluxwright.co."],
];

export const PERSON = {
  "@type": "Person",
  "@id": "https://abdullahmalik.work/#person",
  name: "Abdullah Malik",
  url: "https://abdullahmalik.work",
  jobTitle: "Full-stack and AI developer",
  sameAs: ["https://github.com/MalikAbdullahhh", "https://www.linkedin.com/in/abdullahmalik7/"],
};
export const ORG = {
  "@type": "Organization",
  "@id": "https://www.fluxwright.co/#organization",
  name: "Fluxwright",
  alternateName: ["Flux Wright", "FluxWright", "Flux Write"],
  url: "https://www.fluxwright.co",
  sameAs: [
    "https://www.linkedin.com/company/fluxwright",
    "https://x.com/fluxwright",
    "https://github.com/fluxwright",
    "https://dribbble.com/fluxwright",
  ],
};

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      PERSON,
      ORG,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "THE CHAIR — Barbershop Booking Website",
        inLanguage: "en",
        author: { "@id": PERSON["@id"] },
        publisher: { "@id": ORG["@id"] },
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}/#app`,
        name: "THE CHAIR — Barbershop Booking System",
        url: `${SITE_URL}/`,
        description: INTRO,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Barbershop appointment booking",
        operatingSystem: "Web",
        image: `${SITE_URL}/og-image.jpg`,
        featureList: [
          "Online booking by service, barber, date and time",
          "Live availability with slot locking to prevent double bookings",
          "Client accounts, booking change requests and reviews",
          "Admin dashboard for appointments, services, barbers, clients, reviews and content",
          "Membership, lookbook and journal pages",
        ],
        author: { "@id": PERSON["@id"] },
        creator: { "@id": PERSON["@id"] },
        publisher: { "@id": ORG["@id"] },
      },
      {
        "@type": "SoftwareSourceCode",
        name: "The-Chair-BarberShop",
        codeRepository: REPO_URL,
        programmingLanguage: ["TypeScript", "JavaScript"],
        runtimePlatform: ["Next.js", "Node.js", "Cloudflare Workers"],
        targetProduct: { "@id": `${SITE_URL}/#app` },
        author: { "@id": PERSON["@id"] },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
}

/** Per-route metadata with an absolute canonical on the custom domain. */
export function pageMeta(path: string, title: string, description: string) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} — THE CHAIR`, description, url },
    twitter: { title: `${title} — THE CHAIR`, description },
  };
}
