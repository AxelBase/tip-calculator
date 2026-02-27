<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
</script>

<svelte:head>
  <title>Input Validation & Error Prevention | AxelBase Blog</title>
  <meta name="description" content="Learn how our built-in validation ensures sensible values and prevents calculation errors." />
</svelte:head>

<div class="reading-progress"></div>

<div class="container py-5 mt-5">
  <div class="row justify-content-center">
    <div class="col-lg-8">
      
      <nav class="mb-4" in:fade={{ delay: 100 }}>
        <ol class="breadcrumb custom-breadcrumb">
          <li class="breadcrumb-item"><a href="{base}/blog">Blog</a></li>
          <li class="breadcrumb-item active" aria-current="page">Validation</li>
        </ol>
      </nav>

      <header class="mb-5" in:fly={{ y: 20, duration: 800 }}>
        <h1 class="display-4 fw-bold mb-3 text-gradient">Input Validation & Guardrails</h1>
        <div class="d-flex align-items-center gap-3 text-muted small pb-4 border-bottom border-light">
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-calendar3"></i> March 02, 2026
          </span>
          <span>•</span>
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-shield-check"></i> Reliability
          </span>
          <span class="badge bg-light-green text-success ms-auto">User Experience</span>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-content shadow-sm" in:fade={{ delay: 300 }}>
        <p class="lead color-green fw-medium mb-4">
          A high-precision tool is only as good as the data it receives. Our validation engine acts as a silent guardian, ensuring your results are always grounded in reality.
        </p>

        <p>This tip calculator includes thoughtful validation on every input field so you get reliable output every time and clear messages when something needs fixing.</p>

        

        <h2 class="mt-5 mb-3 fw-bold">1. Bill Amount Checks</h2>
        <p>The bill must be a positive number greater than zero and no larger than <strong>ten billion dollars</strong>. While we don't expect many ten-billion-dollar dinners, setting these bounds prevents computational overflows.</p>
        
        <div class="validation-status my-4 p-3 border-start border-4 border-danger">
           <div class="d-flex gap-2 text-danger small fw-bold mb-1">
             <i class="bi bi-x-circle"></i> INVALID INPUT
           </div>
           <code class="theme-code">Bill Amount: -45.00</code>
           <p class="small text-muted mt-2 mb-0">Error: "Bill amount must be greater than zero."</p>
        </div>

        <h2 class="mt-5 mb-3 fw-bold">2. Tip Percentage Rules</h2>
        <p>Whether using a preset or custom entry, the percentage must be between <strong>0 and 100 inclusive</strong>. Entering a value outside this range triggers an immediate warning so you can correct it before calculating.</p>
        
        <h2 class="mt-5 mb-3 fw-bold">3. Party Size Restrictions</h2>
        <p>The people field accepts only whole numbers from <strong>1 to 100</strong>. Zero or negative values are blocked, as are decimals or text. This prevents the dreaded "Division by Zero" error that crashes simpler calculators.</p>
        
        <div class="info-callout my-4 d-flex gap-3 align-items-start">
          <i class="bi bi-lightning-charge-fill fs-4 color-green"></i>
          <div>
            <strong>Real-Time Feedback:</strong> All errors are shown in a visible alert box right below the calculate button. The message is written in plain language without technical jargon, making it easy to fix mistakes instantly.
          </div>
        </div>

        <h2 class="mt-5 mb-3 fw-bold">Why Validation Improves Trust</h2>
        <p>By catching problems early, the tool ensures every result you see is meaningful. You never have to wonder whether a strange output came from bad input. The combination of strict rules and friendly feedback makes the calculator suitable for quick use in any environment.</p>
        
        <div class="quote-box my-5">
          <p class="m-0 italic">"Trust is built when a tool tells you 'no' for the right reasons, so it can say 'yes' with absolute certainty."</p>
        </div>

        <footer class="mt-5 pt-4 border-top border-light text-center">
          <p class="text-muted small mb-3">Final Article in Series:</p>
          <a href="{base}/blog/posts/post7" class="btn btn-calculate rounded-pill px-5">
            Next: Responsive Design & Accessibility <i class="bi bi-arrow-right ms-2"></i>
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

  .prose-content h2 {
    color: var(--color-heading);
    font-size: 1.75rem;
  }

  .color-green { color: var(--brand-green); }

  .validation-status {
    background: var(--input-bg);
    border-radius: 0 12px 12px 0;
  }

  .theme-code {
    color: var(--color-text-main);
    background: rgba(255, 0, 0, 0.05);
    padding: 2px 6px;
    border-radius: 4px;
  }

  .info-callout {
    background: var(--input-bg);
    padding: 20px;
    border-radius: 16px;
    border: 1px solid var(--glass-border);
    color: var(--color-text-main);
  }

  .quote-box {
    border-left: 4px solid var(--brand-green);
    padding: 1.5rem 2rem;
    background: var(--input-bg);
    font-size: 1.25rem;
    color: var(--color-text-muted);
    border-radius: 0 20px 20px 0;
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
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
    color: white;
  }

  .bg-light-green {
    background-color: rgba(111, 123, 92, 0.2);
  }

  @media (max-width: 768px) {
    .display-4 { font-size: 2.2rem; }
  }
</style>