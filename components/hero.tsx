"use client";
import React from "react";
import { Container } from "./container";
import { Heading } from "./heading";
import { ShimmerText } from "./shimmer-text";
import { SubHeading } from "./subheading";
import { GartnerLogo, GartnerLogoText, Star } from "@/icons/general";
import { motion } from "motion/react";
import { Button } from "./button";
import { Badge } from "./badge";
import Link from "next/link";

export const Hero = () => {
  return (
    <Container className="border-divide flex flex-col items-center justify-center border-x px-4 pt-10 pb-10 md:pt-32 md:pb-20">
      <Badge text="Open-source Continue.dev fork for MCP-powered agents." />
      <Heading className="mt-4">
        CodeModo for AI coding agents: <br />
        execute real <span className="text-brand">TypeScript</span>, not JSON
      </Heading>

      <SubHeading className="mx-auto mt-6 max-w-2xl">
        CodeModo is a production-ready, open-source fork of Continue.dev that
        replaces traditional JSON tool calling with real TypeScript execution in
        secure sandboxes. Use all your MCP servers without context bloat, write
        loops and state like normal code, and get 75–98% token reduction for
        complex engineering workflows.
      </SubHeading>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button as={Link} href="/sign-up">
          Get started
        </Button>
        <Button variant="secondary" as={Link} href="/pricing">
          View pricing
        </Button>
      </div>
      <div className="mt-6 flex items-center gap-2">
        <GartnerLogo />
        <div className="-gap-5 flex items-center">
          {[...Array(5)].map((_, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{ duration: 1, delay: index * 0.05 }}
            >
              <Star key={index} />
            </motion.div>
          ))}
        </div>
        <span className="border-l border-gray-500 pl-4 text-[10px] text-gray-600 sm:text-sm">
          Innovative AI solution 2025 by
        </span>
        <GartnerLogoText className="size-12 sm:size-16" />
      </div>
    </Container>
  );
};
