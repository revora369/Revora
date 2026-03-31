import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import craftImg from "@/assets/craft-process.jpg";

const STEPS = [
  {
    num: "01",
    title: "Material Selection",
    desc: "We source full-grain hides from generations-old tanneries in Tuscany — where leather still breathes.",
  },
  {
    num: "02",
    title: "Hand Cutting",
    desc: "Every panel is traced and cut by hand using precision templates, preserving the natural character of each hide.",
  },
  {
    num: "03",
    title: "Saddle Stitching",
    desc: "The ancient two-needle saddle stitch binds each seam with waxed linen thread — stronger than any machine.",
  },
  {
    num: "04",
    title: "Edge Finishing",
    desc: "Edges are burnished and painted multiple times until smooth, sealed, and perfectly rounded.",
  },
];

export default function Craftsmanship() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="craftsmanship" className="py-28 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Label */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="block font-body text-[10px] tracking-ultra uppercase text-muted-foreground mb-4"
        >
          The Process
        </motion.span>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — Image + Pull Quote */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden"
            >
              <img
                src={craftImg}
                alt="Artisan stitching leather"
                loading="lazy"
                width={1024}
                height={768}
                className="w-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-10 pl-6 border-l-2 border-foreground"
            >
              <p className="font-display text-xl italic text-foreground leading-relaxed">
                "We don't make products. We make companions that age with you."
              </p>
              <cite className="block font-body text-[10px] tracking-widest-plus uppercase text-muted-foreground mt-4 not-italic">
                — Neel Vaghani, Founder
              </cite>
            </motion.blockquote>
          </div>

          {/* Right — Steps */}
          <div ref={ref}>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-display-lg text-foreground mb-12"
            >
              Crafted by
              <br />
              <em>Human Hands</em>
            </motion.h2>

            <div className="space-y-0">
              {STEPS.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: 24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex gap-8 py-7 border-b border-border last:border-0"
                >
                  <span className="font-display text-3xl text-border group-hover:text-foreground transition-colors duration-300 leading-none mt-0.5 select-none">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display text-base text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
