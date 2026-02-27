<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
</script>

<svelte:head>
  <title>The Math Behind Monthly Compounding | AxelBase Blog</title>
  <meta name="description" content="Technical breakdown of monthly compounding formulas used in staking rewards." />
</svelte:head>

<div class="reading-progress"></div>

<div class="container py-5 mt-5">
  <div class="row justify-content-center">
    <div class="col-lg-8">
      
      <nav class="mb-4" in:fade={{ delay: 100 }}>
        <ol class="breadcrumb custom-breadcrumb">
          <li class="breadcrumb-item"><a href="{base}/blog">Blog</a></li>
          <li class="breadcrumb-item active" aria-current="page">Staking Math</li>
        </ol>
      </nav>

      <header class="mb-5" in:fly={{ y: 20, duration: 800 }}>
        <h1 class="display-4 fw-bold mb-3 text-gradient">The Math Behind Monthly Compounding</h1>
        <div class="d-flex align-items-center gap-3 text-muted small pb-4 border-bottom border-light">
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-calendar3"></i> January 05, 2026
          </span>
          <span>•</span>
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-clock"></i> 6 min read
          </span>
          <span class="badge bg-light-green text-success ms-auto">Financial Logic</span>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-content shadow-sm" in:fade={{ delay: 300 }}>
        <p class="lead color-green fw-medium mb-4">
          Monthly compounding forms the foundation of accurate reward projections in blockchain staking simulations. 
        </p>

        <p>The process begins with converting the Annual Percentage Yield (APY) into a monthly rate, then applying that rate repeatedly to an updating principal amount. To represent this mathematically, we define the monthly rate $r$ derived from the annual rate $i$ as:</p>

        <div class="math-block my-4 text-center p-3 rounded">
          $$r = (1 + i)^{1/12} - 1$$
        </div>

        <h2 class="mt-5 mb-3 fw-bold">The Compounding Cycle</h2>
        <p>The calculation follows a precise sequence each period. The reward for the current period is computed by multiplying the existing principal by this monthly rate. This "reward-on-reward" mechanism is what separates simple interest from compounding growth.</p>

        

        <h3 class="mt-5 mb-3 fw-bold">Why Compounding Matters</h3>
        <ul class="custom-list">
          <li><strong>Snowball Effect:</strong> Rewards earn rewards in subsequent periods.</li>
          <li><strong>Growth Scaling:</strong> Absolute reward amounts increase even if the rate stays flat.</li>
          <li><strong>Real-World Accuracy:</strong> Closely matches frequent reward distributions on-chain.</li>
        </ul>

        <h2 class="mt-5 mb-3 fw-bold">Precision & Integrity</h2>
        <p>The simulator iterates through each requested month using full floating-point accuracy. We avoid "intermediate rounding," which can lead to significant discrepancies over long time horizons.</p>
        
        <div class="info-callout my-4 d-flex gap-3 align-items-start">
          <i class="bi bi-shield-lock-fill fs-4 color-green"></i>
          <div>
            <strong>Internal Accuracy:</strong> While you see two decimal places in the UI, the engine calculates using the full precision decimal to ensure the final total is correct down to the last cent.
          </div>
        </div>

        <h2 class="mt-5 mb-4 fw-bold">Frequently Asked</h2>
        <div class="faq-container">
          <details class="faq-item">
            <summary>How often is the rate applied?</summary>
            <div class="faq-body">The monthly rate is applied once per simulated month to mimic standard staking epochs.</div>
          </details>
          <details class="faq-item">
            <summary>Does rounding affect accuracy?</summary>
            <div class="faq-body">No. Rounding only happens at the <em>presentation layer</em>. The internal engine preserves the precision.</div>
          </details>
          <details class="faq-item">
            <summary>Why not daily compounding?</summary>
            <div class="faq-body">Monthly provides a balanced "human-readable" estimate for long-term planning without unnecessary UI clutter.</div>
          </details>
        </div>

        <footer class="mt-5 pt-4 border-top border-light text-center">
          <p class="italic-note mb-4">"Compounding is the key to unlocking staking's full potential."</p>
          <a href="{base}/blog/posts/post2" class="btn btn-calculate rounded-pill px-5">
            Previous: Achieving Extreme Accuracy <i class="bi bi-arrow-right ms-2"></i>
          </a>
        </footer>
      </article>
    </div>
  </div>
</div>

<style>
  .text-gradient {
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
    color: var(--color-text-main);
    font-size: 1.1rem;
  }

  .prose-content h2, .prose-content h3 {
    color: var(--color-heading);
  }

  .math-block {
    background: var(--input-bg);
    border: 1px solid var(--glass-border);
    color: var(--color-text-main);
  }

  .custom-list {
    list-style: none;
    padding-left: 0;
  }

  .custom-list li {
    padding-left: 1.5rem;
    position: relative;
    margin-bottom: 0.75rem;
  }

  .custom-list li::before {
    content: "→";
    position: absolute;
    left: 0;
    color: var(--brand-green);
    font-weight: bold;
  }

  .info-callout {
    background: var(--input-bg);
    padding: 20px;
    border-radius: 16px;
    border: 1px solid var(--glass-border);
  }

  .faq-item {
    background: var(--input-bg);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    margin-bottom: 1rem;
    padding: 0.5rem;
  }

  .faq-item summary {
    padding: 0.75rem 1rem;
    cursor: pointer;
    font-weight: 700;
    color: var(--brand-green);
    list-style: none;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .faq-item[open] summary::after { content: "−"; }
  .faq-item summary::after { content: "+"; }

  .faq-body {
    padding: 0 1rem 1rem 1rem;
    font-size: 0.95rem;
    color: var(--color-text-muted);
    border-top: 1px solid var(--glass-border);
    padding-top: 10px;
    margin-top: 5px;
  }

  .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    font-size: 1.1rem;
  }

  .btn-calculate {
    background: var(--brand-green);
    color: white;
    border: none;
    padding: 12px 24px;
    font-weight: 700;
    transition: 0.3s;
  }

  .btn-calculate:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    color: white;
  }

  .color-green { color: var(--brand-green); }

  .bg-light-green {
    background-color: rgba(111, 123, 92, 0.2);
  }

  @media (max-width: 768px) {
    .display-4 { font-size: 2.2rem; }
  }
</style>