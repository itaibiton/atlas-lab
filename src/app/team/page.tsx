"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Users,
  Twitter,
  Linkedin,
  Github,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const leadership = [
  {
    name: "Dr. Alex Chen",
    role: "Founder & CEO",
    initials: "AC",
    bio: "Former research scientist at DeepMind. PhD in Machine Learning from Stanford. 15+ years in AI research with 200+ publications.",
    location: "San Francisco, CA",
    education: "Stanford University",
    links: { twitter: "#", linkedin: "#", github: "#" },
  },
  {
    name: "Dr. Maya Rodriguez",
    role: "CTO",
    initials: "MR",
    bio: "Ex-Google Brain team lead. Specializes in distributed systems and large-scale model training. Built infrastructure serving billions of queries.",
    location: "New York, NY",
    education: "MIT",
    links: { twitter: "#", linkedin: "#", github: "#" },
  },
  {
    name: "Dr. James Kim",
    role: "Head of Vision Research",
    initials: "JK",
    bio: "Pioneer in self-supervised visual learning. Former professor at UC Berkeley. Key contributor to major computer vision breakthroughs.",
    location: "Berkeley, CA",
    education: "UC Berkeley",
    links: { twitter: "#", linkedin: "#", github: "#" },
  },
];

const researchers = [
  {
    name: "Dr. Soo-Jin Park",
    role: "Senior Research Scientist",
    initials: "SP",
    focus: "Multi-Modal Models",
  },
  {
    name: "Raj Patel",
    role: "Research Scientist",
    initials: "RP",
    focus: "AI Safety & Alignment",
  },
  {
    name: "Yuki Nakamura",
    role: "Research Scientist",
    initials: "YN",
    focus: "Reinforcement Learning",
  },
  {
    name: "Lisa Davis",
    role: "Research Engineer",
    initials: "LD",
    focus: "Privacy & Federated Learning",
  },
  {
    name: "Omar Hassan",
    role: "Research Engineer",
    initials: "OH",
    focus: "Inference Optimization",
  },
  {
    name: "Emma Wilson",
    role: "ML Engineer",
    initials: "EW",
    focus: "Data Engineering",
  },
  {
    name: "David Lee",
    role: "ML Engineer",
    initials: "DL",
    focus: "Model Serving",
  },
  {
    name: "Ana Santos",
    role: "Research Intern",
    initials: "AS",
    focus: "Code Generation",
  },
];

export default function TeamPage() {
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
              <Users className="h-3.5 w-3.5 mr-1.5" />
              Our Team
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Meet the Team
            </h1>
            <p className="text-lg text-muted-foreground">
              A diverse group of researchers, engineers, and thinkers united by a
              shared mission: advancing AI for the benefit of everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold mb-8">Leadership</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {leadership.map((person, i) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  <CardHeader className="text-center pb-2">
                    <Avatar className="h-20 w-20 mx-auto mb-3 text-lg">
                      <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                        {person.initials}
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-xl">{person.name}</CardTitle>
                    <CardDescription className="text-primary font-medium">
                      {person.role}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-sm text-muted-foreground mb-4">
                      {person.bio}
                    </p>
                    <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {person.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <GraduationCap className="h-3 w-3" />
                        {person.education}
                      </span>
                    </div>
                    <div className="flex justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        asChild
                      >
                        <Link href={person.links.twitter}>
                          <Twitter className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        asChild
                      >
                        <Link href={person.links.linkedin}>
                          <Linkedin className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        asChild
                      >
                        <Link href={person.links.github}>
                          <Github className="h-4 w-4" />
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

      {/* Researchers */}
      <section className="py-12 md:py-16 border-t border-border/50 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold mb-8">Research Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {researchers.map((person, i) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Card className="border-border/50 bg-card/50 hover:border-primary/30 transition-all duration-300">
                  <CardContent className="pt-6 text-center">
                    <Avatar className="h-14 w-14 mx-auto mb-3">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">
                        {person.initials}
                      </AvatarFallback>
                    </Avatar>
                    <p className="font-semibold text-sm">{person.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {person.role}
                    </p>
                    <Badge
                      variant="secondary"
                      className="mt-2 text-xs"
                    >
                      {person.focus}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            We're always looking for exceptional talent. If you're passionate
            about AI research and engineering, we'd love to hear from you.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">View Open Positions</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
