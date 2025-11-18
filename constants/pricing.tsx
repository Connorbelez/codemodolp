import { CheckIcon } from "@/icons/card-icons";
import { CloseIcon } from "@/icons/general";

export enum TierName {
  TIER_1 = "Entry",
  TIER_2 = "Pro",
  TIER_3 = "Enterprise",
}

export const tiers = [
  {
    title: TierName.TIER_1,
    subtitle: "Individual developers",
    monthly: 9,
    yearly: 90,
    ctaText: "Get started",
    ctaLink: "/sign-up",
    features: [
      "Up to 5 MCP servers",
      "10,000 sandbox executions/month",
      "Basic LSP features",
      "Community support",
      "Git worktree orchestration",
      "Up to 3 parallel agents",
      "TypeScript type safety",
      "Progressive disclosure",
    ],
  },
  {
    title: TierName.TIER_2,
    subtitle: "Growing engineering teams",
    monthly: 29,
    yearly: 290,
    ctaText: "Start free trial",
    ctaLink: "/sign-up",
    features: [
      "Up to 20 MCP servers",
      "100,000 sandbox executions/month",
      "Full LSP integration",
      "Priority support",
      "Git worktree orchestration",
      "Up to 10 parallel agents",
      "TypeScript type safety",
      "Progressive disclosure",
      "Usage analytics",
    ],
    featured: true,
  },
  {
    title: TierName.TIER_3,
    subtitle: "Large organizations",
    monthly: 99,
    yearly: 990,
    ctaText: "Contact sales",
    ctaLink: "/contact",
    features: [
      "Unlimited MCP servers",
      "Unlimited sandbox executions",
      "Full LSP integration",
      "Dedicated support",
      "Git worktree orchestration",
      "Unlimited parallel agents",
      "TypeScript type safety",
      "Progressive disclosure",
      "Advanced analytics",
      "Custom integrations",
      "SOC 2 compliance",
    ],
  },
];

export const pricingTable = [
  {
    title: "Sandbox Executions",
    tiers: [
      {
        title: TierName.TIER_1,
        value: "10,000 / mo",
      },
      {
        title: TierName.TIER_2,
        value: "100,000 / mo",
      },
      {
        title: TierName.TIER_3,
        value: "Unlimited",
      },
    ],
  },
  {
    title: "MCP Servers",
    tiers: [
      {
        title: TierName.TIER_1,
        value: "Up to 5",
      },
      {
        title: TierName.TIER_2,
        value: "Up to 20",
      },
      {
        title: TierName.TIER_3,
        value: "Unlimited",
      },
    ],
  },
  {
    title: "Parallel Agents",
    tiers: [
      {
        title: TierName.TIER_1,
        value: "Up to 3",
      },
      {
        title: TierName.TIER_2,
        value: "Up to 10",
      },
      {
        title: TierName.TIER_3,
        value: "Unlimited",
      },
    ],
  },
  {
    title: "Full LSP Integration",
    tiers: [
      {
        title: TierName.TIER_1,
        value: <CloseIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_2,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_3,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
    ],
  },
  {
    title: "Git Worktree Orchestration",
    tiers: [
      {
        title: TierName.TIER_1,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_2,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_3,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
    ],
  },
  {
    title: "TypeScript Type Safety",
    tiers: [
      {
        title: TierName.TIER_1,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_2,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_3,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
    ],
  },
  {
    title: "Progressive Disclosure",
    tiers: [
      {
        title: TierName.TIER_1,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_2,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_3,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
    ],
  },
  {
    title: "Usage Analytics",
    tiers: [
      {
        title: TierName.TIER_1,
        value: <CloseIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_2,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_3,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
    ],
  },
  {
    title: "Custom Integrations",
    tiers: [
      {
        title: TierName.TIER_1,
        value: <CloseIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_2,
        value: <CloseIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_3,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
    ],
  },
  {
    title: "SOC 2 Compliance",
    tiers: [
      {
        title: TierName.TIER_1,
        value: <CloseIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_2,
        value: <CloseIcon className="mx-auto size-5 text-gray-600" />,
      },
      {
        title: TierName.TIER_3,
        value: <CheckIcon className="mx-auto size-5 text-gray-600" />,
      },
    ],
  },
];
