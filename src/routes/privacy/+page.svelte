<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Tip Calculator</title>
  <meta name="description" content="Our privacy policy explains why this tip calculator collects absolutely no personal data and keeps everything on your device." />
  <meta property="og:title" content="Privacy Policy | Tip Calculator" />
  <meta property="og:description" content="Our privacy policy explains why this tip calculator collects absolutely no personal data and keeps everything on your device." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: February 27, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Tip Calculator</strong>, a simple, fully client-side web utility designed to calculate tips and split bills with extreme precision. This Privacy Policy explains our approach to your privacy. Because the tool operates <strong>entirely in your browser</strong> with no server backend, <strong>we collect, store, transmit, or process no personal information whatsoever</strong>. Our commitment is zero data collection by design.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We do not collect any of the following:</p>
    <ul>
      <li><strong>Personal Identifiable Information</strong> — names, emails, phone numbers, addresses, or payment details</li>
      <li><strong>Device or Network Data</strong> — IP addresses, browser fingerprints, device type, operating system, or location</li>
      <li><strong>Usage Analytics</strong> — page views, session duration, clicks, or any behavioral tracking</li>
      <li><strong>Input Data</strong> — bill amounts, tip percentages, number of people, or any values you enter are processed locally and never leave your device</li>
    </ul>
    <p>All calculations happen in JavaScript within your browser. <strong>No data is ever sent to us or any third party</strong>.</p>

    <h2>3. How the Tool Operates</h2>
    <p>When you use the Tip Calculator:</p>
    <ul>
      <li>All inputs (bill, tip percentage, number of people) are handled in memory by the browser.</li>
      <li>Results are displayed instantly using client-side math (scaled integers and BigInt for precision).</li>
      <li>No persistent storage is used — localStorage, sessionStorage, IndexedDB, or cookies are not implemented.</li>
      <li>Page reloads or navigation reset everything; your inputs are never saved.</li>
    </ul>

    <h2>4. Third-Party Services and CDNs</h2>
    <p>The site uses Bootstrap via public CDN for styling. CDNs may log standard request metadata (IP, user-agent) for their own infrastructure purposes — this is outside our control and does not involve us collecting or accessing any user data.</p>

    <h2>5. Cookies and Tracking</h2>
    <p>We use <strong>no cookies</strong>, no tracking pixels, no analytics scripts (Google Analytics, Matomo, etc.), and no advertising. The application is completely <strong>stateless</strong>.</p>

    <h2>6. Security Considerations</h2>
    <p>Since no data leaves your device, the main privacy risk is on your local machine. We recommend:</p>
    <ul>
      <li>Using a modern, updated browser</li>
      <li>Avoiding public or shared devices when entering sensitive amounts</li>
      <li>Clearing browser cache if concerned about temporary in-memory data</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>The tool is not directed at children under 13. We do not knowingly collect data from children.</p>

    <h2>8. Changes to This Policy</h2>
    <p>We may update this Privacy Policy. Changes will appear here with a new effective date. Continued use constitutes acceptance.</p>

    <h2>9. Contact</h2>
    <p>For questions about this policy, reach out via the GitHub repository issues page (linked in footer).</p>

    <p class="italic-note">*This tool exists to give you accurate calculations with maximum privacy — zero tracking, zero collection, zero compromise.*</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--bs-secondary-color);
  }
  .breadcrumbs a {
    color: var(--bs-primary);
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .breadcrumbs p {
    margin: 0;
  }

  .prose {
    line-height: 1.8;
  }

  .prose .post-meta {
    color: var(--bs-secondary-color);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--bs-border-color);
    padding-bottom: 1rem;
  }

  .prose h1, .prose h2 {
    color: var(--bs-primary);
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--bs-border-color);
    padding-bottom: 0.5rem;
  }

  .prose p {
    color: var(--bs-body-color);
  }

  .prose ul {
    padding-left: 1.5rem;
    margin-bottom: 1rem;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--bs-secondary-color);
    text-align: center;
    margin-top: 3rem;
  }
</style>