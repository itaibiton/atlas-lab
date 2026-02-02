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
import {
  Brain,
  Eye,
  MessageSquare,
  Code2,
  Github,
  ExternalLink,
  Star,
  GitFork,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const projects = [
  {
    name: "Atlas Core",
    description:
      "Our foundational AI framework for building, training, and deploying large language models. Supports distributed training across thousands of GPUs with automatic mixed precision.",
    icon: Brain,
    status: "Active",
    stars: "4.2K",
    forks: "890",
    language: "Python",
    tags: ["Framework", "Training", "Distributed"],
    color: "text-blue-500",
  },
  {
    name: "Atlas Vision",
    description:
      "A comprehensive computer vision toolkit built on top of Atlas Core. Includes pre-trained models for detection, segmentation, classification, and generation.",
    icon: Eye,
    status: "Active",
    stars: "2.8K",
    forks: "520",
    language: "Python",
    tags: ["Vision", "Detection", "Segmentation"],
    color: "text-purple-500",
  },
  {
    name: "Atlas NLP",
    description:
      "Production-ready NLP pipeline featuring our custom tokenizer, embedding models, and inference engine. Optimized for low-latency serving.",
    icon: MessageSquare,
    status: "Active",
    stars: "3.1K",
    forks: "670",
    language: "Python / Rust",
    tags: ["NLP", "Inference", "Tokenizer"],
    color: "text-green-500",
  },
  {
    name: "Atlas API",
    description:
      "RESTful and gRPC API for accessing Atlas models. Includes client libraries for Python, JavaScript, Go, and Rust with streaming support.",
    icon: Code2,
    status: "Beta",
    stars: "1.5K",
    forks: "230",
    language: "TypeScript / Go",
    tags: ["API", "SDK", "Streaming"],
    color: "text-orange-500",
  },
];

const benchmarks = [
  { name: "MMLU", score: "89.7%", rank: "#2" },
  { name: "HumanEval", score: "92.4%", rank: "#1" },
  { name: "GSM8K", score: "96.1%", rank: "#1" },
  { name: "ImageNet", score: "91.3%", rank: "#3" },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-16 md:py-24 border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="relative container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <Badge variant="secondary" className="mb-4">
              <Code2 className="h-3.5 w-3.5 mr-1.5" />
              Open Source
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Projects</h1>
            <p className="text-lg text-muted-foreground">
              Open-source tools and models powering the next generation of AI
              applications. Everything we build is available on GitHub.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="group h-full border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ${project.color}`}
                        >
                          <project.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <CardTitle className="text-xl group-hover:text-primary transition-colors">
                            {project.name}
                          </CardTitle>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Star className="h-3 w-3" />
                              {project.stars}
                            </span>
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <GitFork className="h-3 w-3" />
                              {project.forks}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {project.language}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge
                        variant={
                          project.status === "Active" ? "default" : "secondary"
                        }
                        className="text-xs"
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base mb-4">
                      {project.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href="#">
                          <Github className="h-4 w-4 mr-1.5" />
                          GitHub
                        </Link>
                      </Button>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href="#">
                          Docs
                          <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benchmarks */}
      <section className="py-12 md:py-16 border-t border-border/50 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Benchmark Results</h2>
            <p className="text-muted-foreground">
              Atlas models consistently rank among the top performers
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {benchmarks.map((bench, i) => (
              <motion.div
                key={bench.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              >
                <Card className="text-center border-border/50 bg-card/50">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground mb-1">
                      {bench.name}
                    </p>
                    <p className="text-3xl font-bold text-gradient">
                      {bench.score}
                    </p>
                    <Badge variant="secondary" className="mt-2 text-xs">
                      {bench.rank}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
