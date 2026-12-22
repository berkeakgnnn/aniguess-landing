import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Delete your account — AniMyst",
  description: "How to request deletion of your AniMyst account and data",
};

const CONTACT_EMAIL = "vexloftstudio@gmail.com";
const SUBJECT = "Delete my AniMyst account";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold" style={{ color: "#a78bfa" }}>
        {title}
      </h2>
      <div
        className="flex flex-col gap-3 text-base leading-relaxed"
        style={{ color: "#94a3b8" }}
      >
        {children}
      </div>
    </section>
  );
}

// Google Play "account deletion URL": app/developer name, the steps to request deletion,
// what is deleted, what is kept and for how long.
export default function DeleteAccountPage(): React.ReactElement {
  return (
    <div className="min-h-screen" style={{ background: "#0d0820" }}>
      <header
        className="border-b px-6 py-5"
        style={{ borderColor: "#1e1b2e", background: "#0a0618" }}
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            href="/"
            className="text-xl font-black tracking-tight transition-colors hover:text-[#a78bfa]"
            style={{ color: "#f1f5f9" }}
          >
            AniMyst
          </Link>
          <Link
            href="/"
            className="text-sm font-medium transition-colors hover:text-[#a78bfa]"
            style={{ color: "#64748b" }}
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16">
        <div className="mb-12">
          <h1
            className="mb-3 text-4xl font-black md:text-5xl"
            style={{ color: "#f1f5f9" }}
          >
            Delete your AniMyst account
          </h1>
          <p className="text-sm" style={{ color: "#64748b" }}>
            AniMyst is developed by Vexloft.
          </p>
        </div>

        <div className="flex flex-col gap-10">
          <Section title="How to request deletion">
            <ol className="list-decimal pl-6 flex flex-col gap-2">
              <li>
                Send an email to{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(SUBJECT)}`}
                  className="font-bold underline"
                  style={{ color: "#7c3aed" }}
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                with the subject &ldquo;{SUBJECT}&rdquo;.
              </li>
              <li>
                Include your AniMyst username, or your invite code (Profile
                &rarr; Invite), so we can find your account.
              </li>
              <li>
                We confirm by email and delete the account within 30 days.
              </li>
            </ol>
            <p>
              You can also ask us to delete only part of your data (for example
              your leaderboard entries) without deleting the account. Use the
              same email address and say which data you want removed.
            </p>
          </Section>

          <Section title="What we delete">
            <ul className="list-disc pl-6">
              <li>Your account identifier and username</li>
              <li>Your leaderboard and Arena entries</li>
              <li>Game progress and statistics stored on our server</li>
              <li>
                Product analytics events linked to your account identifier
              </li>
            </ul>
            <p>
              Clear local app data to remove progress saved only on your phone.
              Uninstalling the app alone leaves your server account in place.
            </p>
          </Section>

          <Section title="What we keep">
            <p>
              Server backups that may still contain your data are overwritten
              within 30 days of deletion. Purchase records are kept by Apple or
              Google under their own policies; we do not store your payment
              details. Advertising data collected by Google AdMob is governed by
              Google&rsquo;s privacy policy.
            </p>
          </Section>
        </div>
      </main>
    </div>
  );
}
