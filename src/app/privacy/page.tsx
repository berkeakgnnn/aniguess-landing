import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — AniMyst",
  description: "Privacy Policy for AniMyst — Anime Character Guessing Game",
};

const LAST_UPDATED = "December 21, 2026";
const CONTACT_EMAIL = "vexloftstudio@gmail.com";

// Shared prose block for policy sections
function PolicySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <section className="flex flex-col gap-4">
      <h2
        className="text-2xl font-bold"
        style={{ color: "#a78bfa" }}
      >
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

export default function PrivacyPage(): React.ReactElement {
  return (
    <div className="min-h-screen" style={{ background: "#0d0820" }}>
      {/* Header */}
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

      {/* Content */}
      <main className="mx-auto max-w-4xl px-6 py-16">
        <div className="mb-12">
          <h1
            className="mb-3 text-4xl font-black md:text-5xl"
            style={{ color: "#f1f5f9" }}
          >
            Privacy Policy
          </h1>
          <p className="text-sm" style={{ color: "#64748b" }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        <div className="flex flex-col gap-10">
          <PolicySection title="Who operates AniMyst">
            <p>
              Vexloft operates AniMyst on iOS and Android. This policy explains
              how we use information when you play, compete, make purchases or
              contact us. You can reach us at {CONTACT_EMAIL}.
            </p>
          </PolicySection>

          <PolicySection title="Your account, progress and public profile">
            <p>
              When you connect, our server creates a player account with a device
              identifier and a player ID. The app saves credentials on your device
              so you can return to that account. On iOS you can also link an Apple
              account. We use the identifier supplied by Apple to sign you in.
            </p>
            <p>
              We store settings, game progress and collection data on the device.
              We also send game information to our servers to synchronize progress,
              calculate rewards, maintain balances, process invitations and check
              scores. This can include your chosen username, profile selections,
              XP, rune transactions, game statistics, Arena answers and timings.
              Connections to our services expose technical data such as IP address
              and app version.
            </p>
            <p>
              Other players can see your public name, profile, featured cards,
              scores and rank. Choose a nickname that protects your identity.
              Anyone you send an invite code or a shared result to can see its contents.
            </p>
          </PolicySection>

          <PolicySection title="Purchases and reminders">
            <p>
              Apple or Google processes payments through the App Store or Google Play.
              We use store product IDs, transaction identifiers and purchase status to
              deliver items, prevent duplicate credits and restore eligible purchases.
              Your card details stay with the payment provider.
            </p>
            <p>
              If you allow notifications, AniMyst can schedule reminders on your
              device. For remote notifications on supported devices we register a
              push token, player ID, language and time zone with our server.
              You can disable notifications in device settings.
            </p>
          </PolicySection>

          <PolicySection title="Advertising and privacy choices">
            <p>
              We use Google AdMob to show ads, measure performance and help detect
              fraud. Google and its ad partners may process the Android advertising
              ID or the iOS advertising identifier (IDFA), IP address, device
              information, diagnostic information and ad interactions, subject
              to platform restrictions and your choices.
            </p>
            <p>
              Where required, the app presents a Google consent form. You can
              revisit available ad privacy choices in Profile under Settings.
              On Android you can manage the advertising ID in system settings.
              On iOS you can manage tracking permission under Privacy &amp; Security
              in Settings. Ads may still appear when tracking is disabled.
              See the{" "}
              <a href="https://policies.google.com/privacy" className="underline">
                Google Privacy Policy
              </a>.
            </p>
          </PolicySection>

          <PolicySection title="Product analytics">
            <p>
              We use PostHog to measure screen visits and events such as completing
              a daily challenge or opening a pack. We link these events to a
              pseudonymous player identifier to understand how people use the game.
              On iOS we also use Firebase Analytics to measure installs and app usage.
              These providers may process information outside your country.
              See the{" "}
              <a href="https://posthog.com/privacy" className="underline">PostHog Privacy Policy</a>
              {" "}and{" "}
              <a href="https://firebase.google.com/support/privacy" className="underline">Firebase privacy information</a>.
            </p>
          </PolicySection>

          <PolicySection title="Website Analytics (Umami)">
            <p>
              This website counts visits with Umami, running on our own server. It
              records the page opened, the referring site, country, and device type.
              It does not use cookies and does not store your IP address. This applies
              to the website only, not the App.
            </p>
          </PolicySection>

          <PolicySection title="Retention and account deletion">
            <p>
              We keep account and gameplay records while we provide the account.
              You can delete it in Profile under Settings or follow the{" "}
              <Link href="/delete-account" className="underline">account deletion instructions</Link>.
              We process email deletion requests within 30 days. Backup copies
              expire within 30 days of deletion. Uninstalling the game alone leaves
              the server account in place. Removing the local app data clears
              progress stored only on that device.
            </p>
            <p>
              Store purchases and subscriptions are managed separately by Apple
              or Google. Cancel subscriptions through the store where you subscribed.
              Third-party providers retain their records under their own policies.
            </p>
          </PolicySection>

          <PolicySection title="Your privacy rights">
            <p>
              Depending on where you live, you may have rights to access, correct,
              export, restrict or delete your data, object to processing, withdraw
              consent or contact a data protection authority. Contact {CONTACT_EMAIL}
              {" "}with your player name or invite code. We may ask for information
              to confirm account ownership.
            </p>
          </PolicySection>

          <PolicySection title="Türkiye’deki kullanıcılar">
            <p lang="tr">
              Vexloft, AniMyst hizmetini sunmak için cihaz ve oyuncu kimliğini,
              seçtiğiniz adı, oyun ilerlemesini ve sıralama bilgilerini işler.
              Profiliniz ve puanınız diğer oyunculara görünebilir. Reklam ve analiz
              hizmetleri kapsamında bilgiler yurt dışında işlenebilir. KVKK
              kapsamındaki talepleriniz için {CONTACT_EMAIL} adresine yazabilir
              veya profil ayarlarından hesabınızı silebilirsiniz.
            </p>
          </PolicySection>

          <PolicySection title="Children’s privacy">
            <p>
              Parents and guardians can contact {CONTACT_EMAIL} to request a
              review or deletion of information associated with a child’s account.
              Keep personal details out of public usernames and shared game results.
            </p>
          </PolicySection>

          <PolicySection title="Third-Party Links">
            <p>
              The App may contain links to third-party services (e.g., the App Store).
              We are not responsible for the privacy practices of these external sites.
              We encourage you to review their privacy policies.
            </p>
          </PolicySection>

          <PolicySection title="Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. We will notify you of
              significant changes by updating the &ldquo;Last updated&rdquo; date at the
              top of this page. Continued use of the App after any changes constitutes
              your acceptance of the updated policy.
            </p>
          </PolicySection>

          <PolicySection title="Contact Us">
            <p>
              If you have any questions, concerns, or requests regarding this Privacy
              Policy, please contact us at:
            </p>
            <p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-bold underline transition-colors hover:text-[#a78bfa]"
                style={{ color: "#7c3aed" }}
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </PolicySection>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="mt-16 border-t px-6 py-8"
        style={{ borderColor: "#1e1b2e", background: "#0a0618" }}
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
          <nav className="flex gap-6">
            <Link
              href="/privacy"
              className="text-sm transition-colors hover:text-[#a78bfa]"
              style={{ color: "#a78bfa" }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/support"
              className="text-sm transition-colors hover:text-[#a78bfa]"
              style={{ color: "#64748b" }}
            >
              Support
            </Link>
          </nav>
          <p className="text-xs" style={{ color: "#64748b" }}>
            &copy; 2026 AniMyst. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
