"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Brain,
  Eye,
  MessageSquare,
  Shield,
  Zap,
  Globe,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Brain,
    title: "Deep Learning",
    description:
      "State-of-the-art neural architectures for complex reasoning and decision-making tasks.",
  },
  {
    icon: Eye,
    title: "Computer Vision",
    description:
      "Advanced visual understanding systems for image recognition, segmentation, and generation.",
  },
  {
    icon: MessageSquare,
    title: "Natural Language",
    description:
      "Powerful language models capable of understanding, generating, and translating human language.",
  },
  {
    icon: Shield,
    title: "AI Safety",
    description:
      "Responsible AI development with built-in alignment, fairness, and transparency safeguards.",
  },
  {
    icon: Zap,
    title: "Edge Computing",
    description:
      "Optimized models for deployment on edge devices, enabling real-time inference everywhere.",
  },
  {
    icon: Globe,
    title: "Open Research",
    description:
      "Committed to open science — all papers, datasets, and model weights publicly available.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Research Areas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Exploring the frontiers of artificial intelligence across multiple
            domains
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card className="group h-full border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-2 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
