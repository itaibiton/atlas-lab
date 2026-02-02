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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  FileText,
  ExternalLink,
  Search,
  Download,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const allPapers = [
  {
    title: "Atlas-7B: Efficient Multi-Modal Language Model",
    authors: "Chen, A., Rodriguez, M., Park, S.",
    date: "Jan 2026",
    category: "llm",
    tags: ["LLM", "Multi-Modal", "Efficiency"],
    abstract:
      "We present Atlas-7B, a 7-billion parameter multi-modal model achieving state-of-the-art on 12 benchmarks while using 40% less compute than comparable models.",
    citations: 142,
    featured: true,
  },
  {
    title: "Self-Supervised Visual Reasoning in Dynamic Environments",
    authors: "Kim, J., Atlas Lab Research Team",
    date: "Dec 2025",
    category: "vision",
    tags: ["Vision", "Self-Supervised", "Reasoning"],
    abstract:
      "A novel self-supervised approach to visual reasoning that enables agents to understand spatial relationships and causal dynamics without labeled data.",
    citations: 89,
    featured: true,
  },
  {
    title: "Constitutional AI: Alignment Through Iterative Refinement",
    authors: "Patel, R., Nakamura, Y., Davis, L.",
    date: "Nov 2025",
    category: "safety",
    tags: ["AI Safety", "Alignment", "RLHF"],
    abstract:
      "An improved framework for constitutional AI training that reduces harmful outputs by 94% while maintaining task performance across diverse benchmarks.",
    citations: 203,
    featured: true,
  },
  {
    title: "Sparse Attention Mechanisms for Long-Context Understanding",
    authors: "Wang, L., Chen, A.",
    date: "Oct 2025",
    category: "llm",
    tags: ["Attention", "Efficiency", "Long-Context"],
    abstract:
      "A new sparse attention mechanism that enables processing of 1M+ token contexts with linear memory complexity.",
    citations: 67,
    featured: false,
  },
  {
    title: "Neural Radiance Fields for Real-Time Scene Reconstruction",
    authors: "Park, S., Kim, J.",
    date: "Sep 2025",
    category: "vision",
    tags: ["NeRF", "3D", "Real-Time"],
    abstract:
      "An optimized NeRF architecture enabling real-time 3D scene reconstruction from monocular video at 60fps.",
    citations: 156,
    featured: false,
  },
  {
    title: "Federated Learning with Differential Privacy Guarantees",
    authors: "Rodriguez, M., Davis, L.",
    date: "Aug 2025",
    category: "safety",
    tags: ["Federated Learning", "Privacy", "Distributed"],
    abstract:
      "A practical federated learning framework providing formal differential privacy guarantees while maintaining model utility within 2% of centralized training.",
    citations: 45,
    featured: false,
  },
];

export default function ResearchPage() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");

  const filtered = allPapers.filter((paper) => {
    const matchesSearch =
      search === "" ||
      paper.title.toLowerCase().includes(search.toLowerCase()) ||
      paper.authors.toLowerCase().includes(search.toLowerCase()) ||
      paper.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesTab = tab === "all" || paper.category === tab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-16 md:py-24 border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <Badge variant="secondary" className="mb-4">
              <FileText className="h-3.5 w-3.5 mr-1.5" />
              Research
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our Research
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore our publications, spanning deep learning, computer vision,
              natural language processing, and AI safety. All papers and code are
              openly available.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Papers */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search papers, authors, topics..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="llm">LLMs</TabsTrigger>
                <TabsTrigger value="vision">Vision</TabsTrigger>
                <TabsTrigger value="safety">Safety</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {filtered.map((paper, i) => (
              <motion.div
                key={paper.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Card className="group border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          {paper.featured && (
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          )}
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {paper.title}
                          </CardTitle>
                        </div>
                        <CardDescription>
                          {paper.authors} · {paper.date} ·{" "}
                          {paper.citations} citations
                        </CardDescription>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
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

            {filtered.length === 0 && (
              <div className="text-center py-16 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-30" />
                <p className="text-lg">No papers found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
