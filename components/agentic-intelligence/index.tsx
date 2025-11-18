"use client";
import React from "react";
import { Container } from "../container";
import { Badge } from "../badge";
import { SubHeading } from "../subheading";
import { SectionHeading } from "../seciton-heading";
import { Card, CardDescription, CardTitle } from "./card";
import {
  BrainIcon,
  FingerprintIcon,
  MouseBoxIcon,
  NativeIcon,
  RealtimeSyncIcon,
  SDKIcon,
} from "@/icons/bento-icons";
import {
  LLMModelSelectorSkeleton,
  NativeToolsIntegrationSkeleton,
  TextToWorkflowBuilderSkeleton,
} from "./skeletons";

type Tab = {
  title: string;
  description: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  id: string;
};

export const AgenticIntelligence = () => {
  return (
    <Container className="border-divide border-x">
      <div className="flex flex-col items-center py-16">
        <Badge text="Features" />
        <SectionHeading className="mt-4">
          True Code Execution Meets AI Agents
        </SectionHeading>

        <SubHeading as="p" className="mx-auto mt-6 max-w-lg px-2">
          Execute real TypeScript in secure sandboxes. 75-98% token reduction.
          Full composability. Built on Continue.dev + MCP + E2B.
        </SubHeading>
        <div className="border-divide divide-divide mt-16 grid grid-cols-1 divide-y border-y md:grid-cols-2 md:divide-x">
          <Card className="overflow-hidden mask-b-from-80%">
            <div className="flex items-center gap-2">
              <BrainIcon />
              <CardTitle>Multi-Step Workflows</CardTitle>
            </div>
            <CardDescription>
              Single sandboxed execution instead of 10-100+ LLM round-trips.
              Execute complex workflows with 90-98% token savings.
            </CardDescription>
            <LLMModelSelectorSkeleton />
          </Card>
          <Card className="overflow-hidden mask-b-from-80%">
            <div className="flex items-center gap-2">
              <MouseBoxIcon />
              <CardTitle>Native TypeScript</CardTitle>
            </div>
            <CardDescription>
              Write loops, conditionals, state, and error handling across tool
              calls. Real programming instead of one-call-per-roundtrip.
            </CardDescription>
            <TextToWorkflowBuilderSkeleton />
          </Card>
        </div>
        <div className="w-full">
          <Card className="relative w-full max-w-none overflow-hidden">
            <div className="pointer-events-none absolute inset-0 h-full w-full bg-[radial-gradient(var(--color-dots)_1px,transparent_1px)] mask-radial-from-10% [background-size:10px_10px]"></div>
            <div className="flex items-center gap-2">
              <NativeIcon />
              <CardTitle>Real LSP Integration</CardTitle>
            </div>
            <CardDescription>
              Call real Language Server Protocol methods for definitions,
              references, and hover. 95%+ token reduction vs reading entire
              files.
            </CardDescription>
            <NativeToolsIntegrationSkeleton />
          </Card>
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <Card>
            <div className="flex items-center gap-2">
              <FingerprintIcon />
              <CardTitle>Progressive Disclosure</CardTitle>
            </div>
            <CardDescription>
              Tool schemas loaded on-demand via import statements, not sent in
              every prompt. 75-85% token savings with zero MCP modifications.
            </CardDescription>
          </Card>
          <Card>
            <div className="flex items-center gap-2">
              <RealtimeSyncIcon />
              <CardTitle>Parallel Agent Orchestration</CardTitle>
            </div>
            <CardDescription>
              Spawn isolated sub-agents in git worktrees for conflict-free
              parallel development. Cursor-style orchestration for large
              refactors.
            </CardDescription>
          </Card>
          <Card>
            <div className="flex items-center gap-2">
              <SDKIcon />
              <CardTitle>Data Processing in Sandbox</CardTitle>
            </div>
            <CardDescription>
              Filter and process data in the sandbox, return only final results
              to the LLM. Up to 99% token reduction on large datasets.
            </CardDescription>
          </Card>
        </div>
      </div>
    </Container>
  );
};
