"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid dark:bg-grid bg-grid-light" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      {/* Glow orbs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative container mx-auto px-4 md:px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="secondary"
              className="mb-6 px-4 py-1.5 text-sm font-medium border border-primary/20 bg-primary/5"
            >
              <Sparkles className="h-3.5 w-3.5 mr-1.5 text-primary" />
              Now Open for Research Collaboration
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            Building the Future of{" "}
            <span className="text-gradient">
              Artificial Intelligence
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
          >
            Atlas Lab is a cutting-edge AI research hub dedicated to developing
            intelligent systems that push the boundaries of machine learning,
            natural language processing, and computer vision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button asChild size="lg" className="text-base px-8">
              <Link href="/research">
                Explore Research
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-base px-8"
            >
              <Link href="/projects">
                <Play className="mr-2 h-4 w-4" />
                View Projects
              </Link>
            </Button>
          </motion.div>

          {/* Terminal preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16 w-full max-w-3xl"
          >
            <div className="rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm shadow-2xl overflow-hidden glow">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-muted/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-muted-foreground font-mono ml-2">
                  atlas-lab — research-pipeline
                </span>
              </div>
              {/* Terminal body */}
              <div className="p-6 font-mono text-sm space-y-2">
                <div className="text-muted-foreground">
                  <span className="text-primary">$</span> atlas init
                  --model transformer-v4
                </div>
                <div className="text-muted-foreground">
                  <span className="text-green-500">✓</span> Model initialized
                  with 7.2B parameters
                </div>
                <div className="text-muted-foreground">
                  <span className="text-primary">$</span> atlas train
                  --dataset research-corpus --epochs 100
                </div>
                <div className="text-muted-foreground">
                  <span className="text-green-500">✓</span> Training complete —
                  accuracy: <span className="text-primary">97.3%</span>
                </div>
                <div className="text-muted-foreground">
                  <span className="text-primary">$</span> atlas deploy
                  --env production
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-green-500">✓</span> Deployed to
                  production
                  <span className="inline-block w-2 h-4 bg-primary animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
