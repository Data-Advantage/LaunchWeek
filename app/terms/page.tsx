import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of use | LaunchWeek.ai",
  description: "The simple rules for using LaunchWeek. In plain words.",
  alternates: { canonical: "/terms" },
  openGraph: { title: "Terms of use | LaunchWeek.ai", url: "/terms", siteName: "LaunchWeek.ai", type: "website" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="2026-12-13">
      <p>
        These are the rules for using launchweek.ai. LaunchWeek is run by Data Advantage LLC. When this page says
        &quot;we&quot;, it means Data Advantage LLC. By using the site, you agree to these rules.
      </p>

      <h2>What LaunchWeek is</h2>
      <p>
        LaunchWeek is a free set of guides, agent templates and a public view of our own product pipeline. It
        helps you plan how to launch a product. It is free and you don&apos;t need an account.
      </p>

      <h2>Use it for your own work</h2>
      <ul>
        <li>You can read the guides and use the ideas and templates for your own products.</li>
        <li>Please don&apos;t try to break the site, overload it, or use the template tool to make spam.</li>
      </ul>

      <h2>It is general advice</h2>
      <ul>
        <li>The guides share general ideas. They are not legal, tax, money or investment advice.</li>
        <li>Every business is different. Check the facts for your own case, and ask an expert when it matters.</li>
        <li>Drafts from the template tool are written by AI. They can be wrong. Read and fix them before you use them.</li>
      </ul>

      <h2>No promises</h2>
      <p>
        We work to keep the site correct and online, but we can&apos;t promise it will always be right or always
        work. We give it to you as it is. We can&apos;t promise any result, such as sales or customers. As far as
        the law allows, we are not responsible for losses that come from using the site.
      </p>

      <h2>Other sites</h2>
      <p>
        Guides link to other websites and tools. We don&apos;t run them, and their own rules apply when you use
        them.
      </p>

      <h2>Your privacy</h2>
      <p>
        Our <Link href="/policy">privacy policy</Link> says what we collect and why.
      </p>

      <h2>Changes</h2>
      <p>We may update these rules. When we do, we will change the date at the top.</p>

      <h2>How to reach us</h2>
      <p>
        Contact Data Advantage LLC through{" "}
        <a href="https://www.buildadataadvantage.com">buildadataadvantage.com</a>.
      </p>
    </LegalPage>
  );
}
