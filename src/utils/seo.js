import { featureDetails } from "../data/featureDetails";

const DEFAULT = {
  title: "OneOS — An AI operating system for your life",
  description:
    "OneOS brings your tasks, memory, wellness and plans together with one intelligent assistant.",
};

/** Static per-route metadata. Feature detail routes resolve dynamically below. */
const ROUTE_META = {
  "/": {
    title: "OneOS — One Assistant. One Memory. One Life.",
    description:
      "OneOS remembers everything, understands what you need, and proactively helps you manage your entire life.",
  },
  "/features": {
    title: "Features — OneOS",
    description:
      "Explore every part of OneOS: AI, Memory, Planning, Wellness, LifeScore and more — all in one place.",
  },
  "/use-cases": {
    title: "Use Cases — OneOS",
    description:
      "See how founders, professionals, students, families and creators use OneOS to run real life.",
  },
  "/lifescore": {
    title: "LifeScore — OneOS",
    description:
      "One honest number for a balanced life. See the bigger picture across mind, work, health and more.",
  },
  "/pricing": {
    title: "Pricing — OneOS",
    description: "Simple, trustworthy pricing. Start free and upgrade when OneOS becomes your daily home base.",
  },
  "/about": {
    title: "About — OneOS",
    description:
      "Technology should make life simpler. The story and philosophy behind OneOS, a calmer personal AI.",
  },
  "/blog": {
    title: "Blog — OneOS",
    description: "Ideas on living well with AI — product notes, design thinking and guides from the OneOS team.",
  },
  "/get-started": {
    title: "Get Started — OneOS",
    description: "Start your OneOS journey and bring your tasks, memory and plans together in minutes.",
  },
  "/contact": {
    title: "Contact — OneOS",
    description: "Let's build a better way to live. Reach the OneOS team and start your journey.",
  },
  "/privacy": {
    title: "Privacy Policy — OneOS",
    description: "How OneOS collects, uses and protects your information — clearly and transparently.",
  },
  "/terms": {
    title: "Terms of Service — OneOS",
    description: "The terms that govern your use of OneOS, written to be readable and fair.",
  },
};

/** Resolve title + description for a pathname. */
export function getMeta(pathname) {
  if (ROUTE_META[pathname]) return ROUTE_META[pathname];

  const match = pathname.match(/^\/features\/([\w-]+)\/?$/);
  if (match) {
    const feature = featureDetails[match[1]];
    if (feature) {
      return {
        title: `${feature.name} — OneOS`,
        description: feature.hero.lead,
      };
    }
  }
  return DEFAULT;
}
