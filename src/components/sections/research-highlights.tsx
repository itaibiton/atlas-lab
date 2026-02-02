"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const papers = [
  {
    title: "Atlas-7B: Efficient Multi-Modal Language Model",
    authors: "Chen, A., Rodriguez, M., Park, S.",
    date: "Jan 2026",
    tags: ["LLM", "Multi-Modal", "Efficiency"],
    abstract:
      "We present Atlas-7B, a 7-billion parameter multi-modal model achieving state-of-the-art on 12 benchmarks while using 40% less compute than comparable models.",
  },
  {
    title: "Self-Supervised Visual Reasoning in Dynamic Environments",
    authors: "Kim, J., Atlas Lab Research Team",
    date: "Dec 2025",
    tags: ["Vision", "Self-Supervised", "Reasoning"],
    abstract:
      "A novel self-supervised approach to visual reasoning that enables agents to understand spatial relationships and causal dynamics without labeled data.",
  },
  {
    title: "Constitutional AI: Alignment Through Iterative Refinement",
    authors: "Patel, R., Nakamura, Y., Davis, L.",
    date: "Nov 2025",
    tags: ["AI Safety", "Alignment", "RLHF"],
    abstract:
      "An improved framework for constitutional AI training that reduces harmful outputs by 94% while maintaining task performance across diverse benchmarks.",
  },
];

export function ResearchHighlights() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-2"
            >
              Latest Research
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              Recent publications from our team
            </motion.p>
          </div>
          <Button asChild variant="outline">
            <Link href="/research">
              View all papers
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {papers.map((paper, i) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card className="h-full group border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-4 w-4 text-primary" />
                    <span className="text-xs text-muted-foreground">
                      {paper.date}
                    </span>
                  </div>
                  <CardTitle className="text-lg leading-snug group-hover:text-primary transition-colors">
                    {paper.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {paper.authors}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {paper.abstract}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {paper.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
