"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "50+", label: "Research Papers" },
  { value: "12", label: "Open Source Models" },
  { value: "99.2%", label: "Benchmark Accuracy" },
  { value: "10K+", label: "Community Members" },
];

export function StatsSection() {
  return (
    <section className="border-y border-border/50 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
