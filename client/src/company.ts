// Facts about jodulabs shown on the site. Legal details are from the certificate
// of incorporation; publish only the town for the registered office, never the
// street address, PAN or TAN.
export const company = {
  name: "jodulabs",
  legalName: "Jodulabs (OPC) Private Limited",
  cin: "U62011KA2025OPC213343",
  location: "Honavar, Uttara Kannada, Karnataka",
  email: "support@jodu.io",
};
export const privacyUrl = "https://jodu.io/privacy";

// Shown in the scrolling strip above every page header and in the recognition
// card on About. Awarded to jodulabs for Jodu; prize announced at ADC 2026.
export const award = {
  title: "Most Unique Product",
  event: "Clerwell Ignite 2026",
  stage: "ADC 2026",
  href: "/company/about#recognition",
  // Clerwell's own announcement, linked from About as the source.
  announcement:
    "https://www.linkedin.com/posts/clerwellignite-founders-ai-share-7534569728179134464-9Zr7/",
};

export type Person = {
  name: string;
  role: string;
  bio: string;
  // Path under /company/team/; people without one show their initials.
  photo?: string;
  links: { label: string; href: string }[];
};

export const team: Person[] = [
  {
    name: "Guruprasad Hegde",
    role: "Founder",
    photo: "/company/team/guruprasad-hegde.jpg",
    bio: "Software engineer building Jodu from Honavar, Karnataka. I believe buildings should be rehearsed in software before work starts on site — not as marketing renders, and not only on high-end commercial projects, but as real, buildable models.",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/guruprasad-hegde-9b6830356/",
      },
      { label: "X", href: "https://x.com/gruuprasad" },
      { label: "GitHub", href: "https://github.com/gruuprasad" },
    ],
  },
  {
    name: "Mahabaleshwar Hegde",
    role: "Investor & Advisor",
    photo: "/company/team/mahabaleshwar-hegde.jpg",
    bio: "Software engineer with decades of experience in the IT industry. Focused on solving real customer problems, product direction and long-term strategy.",
    links: [],
  },
];
