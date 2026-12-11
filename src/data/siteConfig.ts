/**
 * ============================================
 * SITE CONFIGURATION
 * ============================================
 * Edit this file to customize the template for your organization.
 * All site-wide settings (name, address, meta, etc.) live here.
 */

const appBase = import.meta.env.BASE_URL.replace(/\/+$/, "");

export const withBase = (path: string) =>
  `${appBase}/${path.replace(/^\/+/, "")}`;

export const siteConfig = {
  /** The main name displayed in the navbar, hero, and footer */
  siteName: "P&C Energy",

  /** Subtitle shown below the name in the navbar */
  siteSubtitle: "P&C Energy",

  /** Motto/tagline shown in the hero badge */
  siteMotto: "Energy",

  /** Default meta description for SEO */
  siteDescription:
    "Un sitio web informativo sobre Energia — Somos un empresa de energia. ",

  /** Base URL for Open Graph / canonical links */
  siteUrl: "https://your-domain.com",

  /** Path to Open Graph image (relative to /public) */
  ogImage: "/og-image.jpg",

  /** Headquarters / address shown in the footer */
  address: {
    line1: "Bogotá D.C.",
    line2: "Colombia",
  },

  /** Footer copyright text */
  copyright: "P&C Energy — 2025",

  /** Footer disclaimer text */
  disclaimer:
    "This site was created as a starter template. Replace this text with your own disclaimer.",

  /** Navigation links — adjust labels via i18n translations */
  navLinks: [
    { href: withBase("/"), i18nKey: "nav.home", label: "Inicio" },
    { href: withBase("/servicios"), i18nKey: "nav.history", label: "Servicios" },
    { href: withBase("/nosotros"), i18nKey: "nav.structure", label: "Nosotros" },
    { href: withBase("/proyectos"), i18nKey: "nav.gallery", label: "Proyectos" },
    { href: withBase("/#contacto"), i18nKey: "nav.contact", label: "Contacto" },
  ],
};