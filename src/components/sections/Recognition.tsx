import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const items = [
  {
    title: "Rector’s Merit Award",
    meta: "Fall 2024 · 4.00 / 4.00 · UMT",
    image: "/recognition/rector-merit.jpg",
    alt: "UMT Rector’s Merit Award certificate for Fall 2024",
  },
  {
    title: "Database Decathlon",
    meta: "3rd place · Talent Quest Fest 1.0 · 2024",
    image: "/recognition/talent-quest-decathlon.jpg",
    alt: "Certificate for 3rd place in the Database Decathlon Battle",
  },
  {
    title: "IREG-IT internship letter",
    meta: "Java Intern · Sep 2024 – Feb 2025",
    image: "/recognition/ireg-internship.jpg",
    alt: "IREG-IT internship completion letter for Hammad Tahir",
  },
  {
    title: "Python for Machine Learning",
    meta: "e-Rozgaar Center · University of the Punjab · 2023",
    image: "/recognition/python-ml.jpg",
    alt: "Python for Machine Learning certificate from e-Rozgaar Center",
  },
];

export function Recognition() {
  return (
    <section id="recognition" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">Recognition</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Merit award, competition result, internship letter, and coursework. Open any scan to read it.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {items.map((item, index) => (
              <motion.a
                key={item.title}
                href={item.image}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group overflow-hidden rounded-xl border border-border/50 bg-card shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="h-72 bg-muted flex items-center justify-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="max-h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-heading font-semibold text-lg">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.meta}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 mt-1 text-muted-foreground group-hover:text-primary" />
                </div>
              </motion.a>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Coursera OOP specialization:{" "}
            <a
              href="/recognition/coursera-oop.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium hover:underline"
            >
              view the certificate PDF
            </a>
            . Degree CGPA is 3.76 / 4.00.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
