<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
</script>

<svelte:head>
  <title>Mastering Preset and Custom Tip Percentages | AxelBase Blog</title>
  <meta name="description" content="How to use preset and custom tip percentages for accurate bill splitting." />
</svelte:head>

<div class="reading-progress"></div>

<div class="container py-5 mt-5">
  <div class="row justify-content-center">
    <div class="col-lg-8">
      
      <nav class="mb-4" in:fade={{ delay: 100 }}>
        <ol class="breadcrumb custom-breadcrumb">
          <li class="breadcrumb-item"><a href="{base}/blog">Blog</a></li>
          <li class="breadcrumb-item active" aria-current="page">Tip Percentages</li>
        </ol>
      </nav>

      <header class="mb-5" in:fly={{ y: 20, duration: 800 }}>
        <h1 class="display-4 fw-bold mb-3 text-gradient">Mastering Preset and Custom Tip Percentages</h1>
        <div class="d-flex align-items-center gap-3 text-muted small pb-4 border-bottom border-light">
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-calendar3"></i> February 24, 2026
          </span>
          <span>•</span>
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-clock"></i> 4 min read
          </span>
          <span class="badge bg-light-green text-success ms-auto">User Guide</span>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-content shadow-sm" in:fade={{ delay: 300 }}>
        <p class="lead color-green fw-medium mb-4">
          Choosing the right tip percentage is often the most personal part of the dining experience, reflecting both the quality of service and local cultural norms.
        </p>

        <p>Our tool offers both quick presets and full custom control so you can match your preference or local custom in seconds. Understanding how these options work helps you get exactly the amount you intend every time.</p>

        <h2 class="mt-5 mb-3 fw-bold">The Convenience of Presets</h2>
        <p>In most North American and European service-based transactions, tips generally fall within a 10% to 25% range. To save you time, we’ve built four instant-access buttons into the interface:</p>
        
        <div class="row g-3 my-4">
          {#each [
            { pct: '10%', label: 'Basic', sub: 'Standard service' },
            { pct: '15%', label: 'Average', sub: 'Good experience' },
            { pct: '20%', label: 'Great', sub: 'Exceptional service' },
            { pct: '25%', label: 'Elite', sub: 'Above and beyond' }
          ] as item}
            <div class="col-6 col-md-3">
              <div class="preset-preview-card text-center p-3 h-100">
                <div class="fw-bold h4 mb-0 color-green">{item.pct}</div>
                <div class="small fw-bold text-uppercase opacity-75">{item.label}</div>
              </div>
            </div>
          {/each}
        </div>

        <h2 class="mt-5 mb-3 fw-bold">Global Tipping Customs</h2>
        <p>Tipping isn't a "one-size-fits-all" calculation. In some regions, a 10% service charge is already included, while in others, a 20% tip is the baseline for standard service. Having a tool that adapts to these variances is crucial for global travelers.</p>
        
        

        <h2 class="mt-5 mb-3 fw-bold">Precision with Custom Rates</h2>
        <p>Sometimes the standard rates do not fit. You might be following a specific corporate policy that mandates exactly 18%, or splitting a bill where the group has agreed on a 12.5% "discretionary" service charge. </p>
        
        <div class="info-callout my-4 d-flex gap-3 align-items-start">
          <i class="bi bi-info-circle-fill fs-4 color-green"></i>
          <div>
            <strong>Did you know?</strong> AxelBase allows for two decimal places in the custom field (e.g., 17.55%). This ensures that even the most hyper-specific requirements are calculated using our high-precision engine.
          </div>
        </div>

        <div class="quote-box my-5">
          <p class="m-0 italic">"Precision isn't just about the math; it's about the flexibility to pay exactly what you feel is right, down to the last decimal."</p>
        </div>

        <h2 class="mt-5 mb-3 fw-bold">Real-Time Validation</h2>
        <p>To prevent errors, the calculator validates your custom inputs instantly. If you accidentally type a negative number or a percentage over 100%, the tool provides a gentle correction, ensuring your final bill calculation remains grounded in reality.</p>
        
        <footer class="mt-5 pt-4 border-top border-light text-center">
          <p class="text-muted small mb-3">Continue your journey into precision:</p>
          <a href="{base}/blog/posts/post4" class="btn btn-calculate rounded-pill px-5">
            Next: Rounding Modes Explained <i class="bi bi-arrow-right ms-2"></i>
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

  .preset-preview-card {
    background: var(--input-bg);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    transition: 0.3s;
    color: var(--color-text-main);
  }

  .preset-preview-card:hover {
    background: var(--brand-green);
    color: white !important;
    transform: translateY(-5px);
  }
  
  .preset-preview-card:hover .color-green {
    color: white;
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
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    color: white;
  }

  .bg-light-green {
    background-color: rgba(111, 123, 92, 0.2);
  }

  @media (max-width: 768px) {
    .display-4 { font-size: 2.2rem; }
  }
</style>