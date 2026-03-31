import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import toteImg from "@/assets/product-tote.jpg";
import walletImg from "@/assets/product-wallet.jpg";
import beltImg from "@/assets/product-belt.jpg";

const PRODUCTS = [
  {
    id: 1,
    name: "The Atelier Tote",
    category: "Bags",
    material: "Full-grain Tan",
    price: "Rs. 420",
    img: toteImg,
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "The Fold Wallet",
    category: "Wallets",
    material: "Shell Cordovan",
    price: "Rs. 185",
    img: walletImg,
    tag: "New",
  },
  {
    id: 3,
    name: "The Brass Belt",
    category: "Belts",
    material: "Cognac Vegetable",
    price: "Rs. 150",
    img: beltImg,
    tag: "Classic",
  },
];

function ProductCard({ product, index }: { product: typeof PRODUCTS[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-background-secondary aspect-[3/4] mb-5">
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          width={800}
          height={900}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Tag */}
        <span className="absolute top-4 left-4 font-body text-[9px] tracking-widest-plus uppercase bg-background px-3 py-1.5">
          {product.tag}
        </span>
        {/* Quick View overlay */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/8 transition-all duration-500 flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100">
          <span className="font-body text-[10px] tracking-widest-plus uppercase bg-background text-foreground px-8 py-3">
            Quick View
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-1.5">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-body text-[10px] tracking-widest-plus uppercase text-muted-foreground">
              {product.category}
            </p>
            <h3 className="font-display text-lg text-foreground mt-0.5">
              {product.name}
            </h3>
          </div>
          <span className="font-display text-base text-foreground">
            {product.price}
          </span>
        </div>
        <p className="font-body text-xs text-muted-foreground">{product.material}</p>
      </div>
    </motion.div>
  );
}

export default function Collections() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="collections" className="py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="block font-body text-[10px] tracking-ultra uppercase text-muted-foreground mb-4">
              Curated for you
            </span>
            <h2 className="font-display text-display-lg text-foreground">
              The Collection
            </h2>
          </div>
          <p className="font-body text-sm text-muted-foreground max-w-xs leading-relaxed md:text-right">
            Each piece is individually cut, stitched, and finished — never rushed, never mass-produced.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex justify-center mt-16"
        >
          <a
            href="#"
            className="font-body text-xs tracking-widest-plus uppercase border border-foreground px-12 py-4 hover:bg-foreground hover:text-primary-foreground transition-all duration-300"
          >
            View All Pieces
          </a>
        </motion.div>
      </div>
    </section>
  );
}
