<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Tip Calculator</title>
  <meta name="description" content="Terms of use for the Tip Calculator — a free, client-side tipping and bill-splitting tool provided as-is." />
  <meta property="og:title" content="Terms and Conditions | Tip Calculator" />
  <meta property="og:description" content="Terms of use for the Tip Calculator — a free, client-side tipping and bill-splitting tool provided as-is." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: February 27, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Tip Calculator</strong> (the "Service"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree, do not use the Service. These Terms may be updated; continued use after changes constitutes acceptance.</p>

    <h2>2. Description of Service</h2>
    <p>The Tip Calculator is a free, open-source, client-side web application that performs tip calculations and bill splitting using precise arithmetic. All processing occurs in your browser. <strong>No account, login, or personal data is required or collected</strong>.</p>

    <h2>3. Permitted Use</h2>
    <p>You may use the Service for personal, non-commercial purposes including calculating tips and splitting bills. You agree not to:</p>
    <ul>
      <li>Use the Service for illegal activities</li>
      <li>Attempt to reverse-engineer, decompile, or extract source code</li>
      <li>Introduce malware, scripts, or automated tools that disrupt the Service</li>
      <li>Misrepresent the results as financial, tax, or legal advice</li>
    </ul>

    <h2>4. Accuracy Disclaimer</h2>
    <p>We strive for mathematical precision using scaled integers and BigInt. However, <strong>the Service is provided "as is"</strong> without warranty of any kind. Results depend on correct user input. We are not responsible for any errors, miscalculations, or financial decisions based on the output. Always verify important amounts independently.</p>

    <h2>5. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from use of or inability to use the Service, even if advised of the possibility of such damages. This includes (but is not limited to) lost profits, data issues, or incorrect tipping amounts.</p>

    <h2>6. No Warranty</h2>
    <p>The Service is provided **without warranties** of any kind, express or implied, including but not limited to fitness for a particular purpose, non-infringement, or uninterrupted operation. We do not guarantee that the Service will be error-free or always available.</p>

    <h2>7. Intellectual Property</h2>
    <p>The design, code, and content (except third-party libraries like Bootstrap) are owned by the creator and licensed under an open-source license (see GitHub repository for details). You may not remove copyright notices or claim ownership.</p>

    <h2>8. Third-Party Resources</h2>
    <p>The Service uses Bootstrap via public CDN. Your use of those resources is governed by their respective terms. We have no control over and assume no responsibility for third-party content or services.</p>

    <h2>9. Termination</h2>
    <p>We reserve the right to modify, suspend, or discontinue the Service at any time without notice or liability.</p>

    <h2>10. Governing Law</h2>
    <p>These Terms are governed by the laws of the jurisdiction where the maintainer resides, without regard to conflict of law principles.</p>

    <h2>11. Contact</h2>
    <p>Questions about these Terms should be directed to the GitHub repository issues page.</p>

    <p class="italic-note">*Use this tool responsibly and enjoy accurate, private tipping calculations — free from tracking or obligations.*</p>
  </article>
</div>

<style>
  /* Identical style block as the Privacy Policy page above */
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