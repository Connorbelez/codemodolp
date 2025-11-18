import { Contact } from "@/components/contact";
import { DivideX } from "@/components/divide";

import { getSEOTags } from "@/lib/seo";

export const metadata = getSEOTags({
  title: "Contact | CodeModo",
  description:
    "Reach out to the CodeModo team about using the open-source Continue.dev fork, integrating MCP servers, or running large-scale agent workflows.",
});

export default function SignupPage() {
  return (
    <main>
      <DivideX />
      <Contact />
      <DivideX />
    </main>
  );
}
