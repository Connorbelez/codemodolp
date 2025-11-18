"use client";
import React, { useState } from "react";
import { Container } from "./container";
import { Badge } from "./badge";
import { SectionHeading } from "./seciton-heading";
import { SubHeading } from "./subheading";
import {
  DevopsIcon,
  PhoneIcon,
  TruckIcon,
  DatabaseIcon,
  WalletIcon,
  GraphIcon,
} from "@/icons/card-icons";
import { Scale } from "./scale";
import { motion } from "motion/react";

export const UseCases = () => {
  const useCases = [
    {
      title: "Large-Scale Refactoring",
      description:
        "Refactor symbols across hundreds of files with 99%+ token reduction. Real LSP calls return precise, tiny payloads instead of reading entire files.",
      icon: <DevopsIcon className="text-brand size-6" />,
    },
    {
      title: "GitHub Automation",
      description:
        "Process 50+ issues in one execution. Update labels, create summaries, triage bugs with 98.2% token savings versus traditional tool calling.",
      icon: <GraphIcon className="text-brand size-6" />,
    },
    {
      title: "Parallel Feature Work",
      description:
        "Spawn isolated sub-agents in git worktrees. Work on 3+ features simultaneously without merge conflicts. Cursor-style orchestration.",
      icon: <TruckIcon className="text-brand size-6" />,
    },
    {
      title: "Code Navigation & LSP",
      description:
        "Call real LSP methods for definitions, references, and hover. Get precise symbol information with 95%+ token reduction vs reading files.",
      icon: <PhoneIcon className="text-brand size-6" />,
    },
    {
      title: "Multi-File Processing",
      description:
        "Process 100+ files in a single execution. Filter, transform, and analyze code in TypeScript with 98.3% token reduction.",
      icon: <DatabaseIcon className="text-brand size-6" />,
    },
    {
      title: "Complex Workflow Orchestration",
      description:
        "Write loops, conditionals, and state in TypeScript. Native programming constructs impossible with traditional one-tool-call-per-round-trip agents.",
      icon: <WalletIcon className="text-brand size-6" />,
    },
  ];
  const [activeUseCase, setActiveUseCase] = useState<number | null>(null);
  return (
    <Container className="border-divide relative overflow-hidden border-x px-4 md:px-8">
      <div className="relative flex flex-col items-center py-20">
        <Badge text="Real-World Use Cases" />
        <SectionHeading className="mt-4">
          For Engineering Teams Shipping AI Coding Agents
        </SectionHeading>

        <SubHeading as="p" className="mx-auto mt-6 max-w-xl">
          CodeModo replaces expensive traditional tool calling with real
          TypeScript execution on top of Continue.dev. See how teams use it for
          large-scale refactoring, GitHub automation, and parallel feature
          development.
        </SubHeading>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase, index) => (
            <div
              onMouseEnter={() => setActiveUseCase(index)}
              key={useCase.title}
              className="relative"
            >
              {activeUseCase === index && (
                <motion.div
                  layoutId="scale"
                  className="absolute inset-0 z-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  exit={{ opacity: 0 }}
                >
                  <Scale />
                </motion.div>
              )}
              <div className="relative z-10 rounded-lg bg-gray-50 p-4 transition duration-200 hover:bg-transparent md:p-5 dark:bg-neutral-800">
                <div className="flex items-center gap-2">{useCase.icon}</div>
                <h3 className="mt-4 mb-2 text-lg font-medium">
                  {useCase.title}
                </h3>
                <p className="text-gray-600">{useCase.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};
