import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy | LaunchWeek.ai",
  description: "What LaunchWeek collects, why, who sees it and how to reach us. In plain words.",
  alternates: { canonical: "/policy" },
  openGraph: { title: "Privacy policy | LaunchWeek.ai", url: "/policy", siteName: "LaunchWeek.ai", type: "website" },
};

export default function PolicyPage() {
  return (
    <LegalPage title="Privacy policy" updated="2026-12-13">
      <p>
        This page says what we collect when you use launchweek.ai, why, and who sees it. LaunchWeek is run by
        Data Advantage LLC. When this page says &quot;we&quot;, it means Data Advantage LLC.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>You don&apos;t need an account. We don&apos;t ask for your name or email.</li>
        <li>We count visits to see which pages help people. We don&apos;t sell anything about you.</li>
        <li>We don&apos;t show ads.</li>
        <li>If you use the template tool, the words you type go to an AI service to write your draft.</li>
      </ul>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Visit counts.</strong> We use Vercel Web Analytics. It records which page you opened, the page
          you came from, your country, and your device and browser type. It does not use cookies. We see totals,
          not a profile of you.
        </li>
        <li>
          <strong>Basic server logs.</strong> The company that hosts the site (Vercel today) keeps short logs of
          requests, such as your IP address, the page and the time. These help keep the site working and safe.
        </li>
        <li>
          <strong>What you type in the template tool.</strong>{" "}
          On the template pages you can fill in a form and
          ask for a draft. We send what you typed to Anthropic, the maker of Claude, so it can write the draft. We
          don&apos;t save that text on our servers. Your draft is saved only in your own browser, so you can come
          back to it. To stop spam, we keep your IP address in memory for up to one hour to limit how many drafts
          one person can ask for.
        </li>
      </ul>

      <h2>Why we collect it</h2>
      <ul>
        <li>To see which guides are useful, so we can make them better.</li>
        <li>To keep the site running and stop abuse.</li>
        <li>To write the template draft you asked for.</li>
      </ul>

      <h2>Who we share it with</h2>
      <ul>
        <li>Vercel, which hosts the site and runs the visit counts.</li>
        <li>Cloudflare, which runs our domain name service.</li>
        <li>Anthropic, only for text you type into the template tool.</li>
      </ul>
      <p>Each of these companies follows its own privacy rules. We don&apos;t sell or rent your data to anyone.</p>

      <h2>How long we keep it</h2>
      <p>
        We don&apos;t keep template text at all. Visit counts and server logs are kept for as long as Vercel keeps
        them for our account. If we change the tools we use, we will update this page.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>You can read every guide without typing anything in.</li>
        <li>You can clear your saved drafts by clearing your browser&apos;s site data for launchweek.ai.</li>
        <li>You can ask us what we have about you, or ask us to delete it.</li>
      </ul>

      <h2>Children</h2>
      <p>LaunchWeek is made for adults who run a business. It is not meant for children.</p>

      <h2>How to reach us</h2>
      <p>
        Contact Data Advantage LLC through{" "}
        <a href="https://www.buildadataadvantage.com">buildadataadvantage.com</a>.
      </p>

      <h2>Changes</h2>
      <p>If we change this page, we will change the date at the top.</p>
    </LegalPage>
  );
}
