/** The company, as search engines should know it */
export const SITE = {
  url: "https://impossiblelabs.xyz",
  name: "Impossible Labs",
  /** The wordmark's spelling */
  altName: "ImpossibleLabs",
  title: "Impossible Labs: software and hardware R&D studio",
  description:
    "Impossible Labs is a software and hardware R&D studio run by OxMarco, specialised in new product development and commercialisation",
  profiles: ["https://x.com/impossiblelabs_", "https://github.com/impossiblelabs"],
};

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: SITE.altName,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/logo.png`,
  description: SITE.description,
  sameAs: SITE.profiles,
};
