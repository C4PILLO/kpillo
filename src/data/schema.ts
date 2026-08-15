import { site } from "./site";

export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        email: site.email,
        description: site.description,
        slogan: site.tagline,
        founder: { "@id": `${site.url}/#frank-capillo` },
        sameAs: [site.linkedin, site.github, site.twitter],
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#frank-capillo`,
        name: site.founder,
        jobTitle: "Fundador",
        worksFor: { "@id": `${site.url}/#organization` },
        sameAs: [site.linkedin, site.github],
      },
    ],
  };
}
