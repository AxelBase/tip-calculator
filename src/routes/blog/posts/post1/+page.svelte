<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
</script>

<svelte:head>
  <title>Introducing the High-Precision Tip Calculator | AxelBase Blog</title>
  <meta name="description" content="Learn about this fully client-side tip calculator that delivers exact results using precise math and fair bill splitting." />
</svelte:head>

<div class="reading-progress"></div>

<div class="container py-5 mt-5">
  <div class="row justify-content-center">
    <div class="col-lg-8">
      
      <nav class="mb-4" in:fade={{ delay: 100 }}>
        <ol class="breadcrumb custom-breadcrumb">
          <li class="breadcrumb-item"><a href="{base}/blog">Blog</a></li>
          <li class="breadcrumb-item active" aria-current="page">Introduction</li>
        </ol>
      </nav>

      <header class="mb-5" in:fly={{ y: 20, duration: 800 }}>
        <h1 class="display-4 fw-bold mb-3 text-gradient">Introducing the High-Precision Tip Calculator</h1>
        <div class="d-flex align-items-center gap-3 text-muted small pb-4 border-bottom border-light">
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-calendar3"></i> February 20, 2026
          </span>
          <span>•</span>
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-clock"></i> 4 min read
          </span>
          <span class="badge bg-light-green text-success ms-auto">Technical Overview</span>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-content shadow-sm" in:fade={{ delay: 300 }}>
        <p class="lead color-green fw-medium mb-4">
          This tip calculator is a simple, browser-based tool built to solve a common everyday problem: calculating tips and splitting bills with absolute certainty.
        </p>

        <p>Unlike many mobile apps or online calculators that suffer from small rounding mistakes due to how computers handle decimal numbers, this utility guarantees exact results every time.</p>
        
        

        <h2 class="mt-5 mb-3 fw-bold">What Makes This Calculator Different</h2>
        <p>The core strength lies in its focus on mathematical precision. Standard JavaScript numbers can produce tiny errors when adding or multiplying decimals—the infamous <code>0.1 + 0.2 !== 0.3</code> problem. This tool avoids those issues completely by using scaled integer calculations.</p>

        <h2 class="mt-5 mb-3 fw-bold">Core Features at a Glance</h2>
        <div class="feature-highlight mb-4">
          <ul class="list-unstyled d-flex flex-column gap-3 mb-0">
            <li class="d-flex gap-3">
              <i class="bi bi-check-circle-fill color-green"></i>
              <span><strong>Preset Percentages:</strong> Quick-tap 10%, 15%, 20%, or 25% with zero lag.</span>
            </li>
            <li class="d-flex gap-3">
              <i class="bi bi-check-circle-fill color-green"></i>
              <span><strong>Custom Inputs:</strong> Flexibility to enter any value between 0% and 100%.</span>
            </li>
            <li class="d-flex gap-3">
              <i class="bi bi-check-circle-fill color-green"></i>
              <span><strong>Remainder Handling:</strong> If a split isn't even, we show the exact cent-difference.</span>
            </li>
          </ul>
        </div>
        
        <h2 class="mt-5 mb-3 fw-bold">Practical Everyday Use</h2>
        <p>Imagine finishing dinner and quickly figuring out a fair tip without pulling out your phone to search for another app. Within a fraction of a second, you see the exact tip, the grand total, and how much each person owes.</p>
        
        <div class="quote-box my-5">
          <p class="m-0 italic">"In many countries tipping customs vary, but getting the math right builds trust at the table."</p>
        </div>

        <p>The interface is clean and mobile-friendly, working just as well on a small phone screen as it does on a laptop. This tool removes that worry by delivering results you can trust.</p>
        
        <footer class="mt-5 pt-4 border-top border-light text-center">
          <p class="text-muted small mb-3">Up next in this series:</p>
          <a href="{base}/blog/posts/post2" class="btn btn-outline-success rounded-pill px-4">
            Extreme Accuracy & Scaled Integers <i class="bi bi-arrow-right ms-2"></i>
          </a>
        </footer>
      </article>
    </div>
  </div>
</div>

<style>
  .text-gradient {
    /* Uses brand-green for light and heading color for dark mode compatibility */
    background: linear-gradient(135deg, var(--brand-green), var(--color-text-muted));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .reading-progress {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 4px;
    background: var(--brand-green);
    z-index: 2000;
    transform-origin: left;
    animation: scroll-progress linear;
    animation-timeline: scroll();
  }

  @keyframes scroll-progress {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }

  .custom-breadcrumb .breadcrumb-item a {
    color: var(--brand-green);
    text-decoration: none;
    font-weight: 600;
  }

  .prose-content {
    line-height: 1.8;
    color: var(--color-text-main); /* Fixed: No longer hardcoded #444 */
    font-size: 1.1rem;
  }

  .prose-content h2 {
    color: var(--color-heading); /* Fixed: Linked to CSS variable */
    font-size: 1.75rem;
  }

  .color-green { color: var(--brand-green); }

  .bg-light-green {
    background-color: rgba(111, 123, 92, 0.2);
  }

  .feature-highlight {
    background: var(--input-bg); /* Use input-bg for contrast against glass */
    border-left: 4px solid var(--brand-green);
    padding: 20px;
    border-radius: 0 16px 16px 0;
    border-top: 1px solid var(--glass-border);
    border-right: 1px solid var(--glass-border);
    border-bottom: 1px solid var(--glass-border);
  }

  .quote-box {
    border-left: 4px solid var(--brand-green);
    padding: 1.5rem 2rem;
    background: var(--input-bg); /* Fixed: Switched from #f8faf9 */
    font-size: 1.25rem;
    color: var(--color-text-muted); /* Fixed: Switched from #555 */
    border-radius: 0 20px 20px 0;
  }

  code {
    background: var(--input-bg);
    border: 1px solid var(--input-border);
    padding: 2px 6px;
    border-radius: 4px;
    color: #d63384; /* Standard code color, usually stays constant */
    font-size: 0.95em;
  }

  @media (max-width: 768px) {
    .display-4 { font-size: 2.2rem; }
  }
</style>