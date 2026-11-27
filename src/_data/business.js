// Site-wide GeneralContractor block. Every other page refers to it by @id.
// Only confirmed facts go here. Unconfirmed items (street address in schema, hours,
// sameAs profiles) are tracked in TODO-confirm.md and left out until Josh confirms them.
const site = require("./site.json");

module.exports = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/assets/img/logo.png`,
  image: `${site.url}/assets/img/og-image.jpg`,
  telephone: "+1-208-676-6738",
  email: site.email,
  description:
    "Post frame shops, pole barns, lean-tos and custom welding across Bonner and Kootenai counties, Idaho.",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.locality,
    addressRegion: site.region,
    postalCode: site.postalCode,
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Bonner County, Idaho" },
    { "@type": "AdministrativeArea", name: "Kootenai County, Idaho" },
    { "@type": "City", name: "Priest River, Idaho" },
  ],
};
