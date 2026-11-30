export const siteConfig = {
  name: "Hammad Tahir",
  title: "Hammad Tahir — Backend & Applied AI Engineer",
  description:
    "CS graduate building FastAPI backends and LLM-powered product features. Open to ASE / Backend / Applied AI roles in Lahore.",
  url: "https://hammad-portfolio-cyan-pi.vercel.app",
  author: "Hammad Tahir",
  keywords: [
    "Hammad Tahir",
    "Associate Software Engineer",
    "FastAPI",
    "Python Backend",
    "Applied AI",
    "LLM",
    "RAG",
    "Lahore",
    "Pakistan",
  ],

  contact: {
    email: "hammadtahir760@gmail.com",
    phone: "+92 300 500 8369",
    location: "Lahore, Pakistan",
  },

  social: {
    linkedin: "https://www.linkedin.com/in/hammad-tahir1",
    github: "https://github.com/Hadi11223344",
    email: "mailto:hammadtahir760@gmail.com",
    whatsapp: "https://wa.me/923005008369",
  },

  nav: [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Timeline", href: "#timeline" },
    { name: "Recognition", href: "#recognition" },
    { name: "Contact", href: "#contact" },
  ],

  resume: {
    url: "/resume_hammad.pdf",
    note: "Updated for ASE / Backend applications",
  },
};

export type SiteConfig = typeof siteConfig;
