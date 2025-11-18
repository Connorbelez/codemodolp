import { DivideX } from "@/components/divide";
import { SignUp } from "@/components/sign-up";

import { getSEOTags } from "@/lib/seo";

export const metadata = getSEOTags({
  title: "Sign Up | CodeModo",
  description:
    "Create a CodeModo account and start running real TypeScript in secure sandboxes with your existing MCP servers and Continue.dev setup.",
});

export default function SignupPage() {
  return (
    <main>
      <DivideX />
      <SignUp />
      <DivideX />
    </main>
  );
}
