<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
</script>

<svelte:head>
  <title>Design & Accessibility | AxelBase Blog</title>
  <meta name="description" content="Discover how our calculator adapts to any screen size and includes accessibility features for everyone." />
</svelte:head>

<div class="reading-progress"></div>

<div class="container py-5 mt-5">
  <div class="row justify-content-center">
    <div class="col-lg-8">
      
      <nav class="mb-4" in:fade={{ delay: 100 }}>
        <ol class="breadcrumb custom-breadcrumb">
          <li class="breadcrumb-item"><a href="{base}/blog">Blog</a></li>
          <li class="breadcrumb-item active" aria-current="page">Design</li>
        </ol>
      </nav>

      <header class="mb-5" in:fly={{ y: 20, duration: 800 }}>
        <h1 class="display-4 fw-bold mb-3 text-gradient">Inclusive Design & Performance</h1>
        <div class="d-flex align-items-center gap-3 text-muted small pb-4 border-bottom border-light">
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-calendar3"></i> March 04, 2026
          </span>
          <span>•</span>
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-universal-access"></i> WCAG 2.1 Compliant
          </span>
          <span class="badge bg-light-green text-success ms-auto">Final Post</span>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-content shadow-sm" in:fade={{ delay: 300 }}>
        <p class="lead color-green fw-medium mb-4">
          A tool is only truly powerful if it can be used by everyone, anywhere. Our commitment to precision extends beyond the math into the user interface itself.
        </p>

        <p>This tip calculator is designed with modern responsive principles and accessibility best practices so it works beautifully on phones, tablets, and desktops alike.</p>

        

        <h2 class="mt-5 mb-3 fw-bold">Mobile-First Architecture</h2>
        <p>The interface starts with a narrow, single-column layout ideal for small screens. As the display gets wider, elements expand naturally without becoming cramped. Input fields and buttons are sized to meet "fat-finger" touch targets, ensuring you never mis-tap in a busy restaurant environment.</p>
        
        <div class="row g-4 my-4">
          <div class="col-md-6">
            <div class="feature-box p-3 border rounded-3 h-100">
              <i class="bi bi-phone fs-3 color-green mb-2"></i>
              <h5 class="fw-bold">Touch Optimized</h5>
              <p class="small text-muted m-0">Minimum 44px tap targets for effortless mobile interaction in any lighting.</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="feature-box p-3 border rounded-3 h-100">
              <i class="bi bi-keyboard fs-3 color-green mb-2"></i>
              <h5 class="fw-bold">Keyboard Navigation</h5>
              <p class="small text-muted m-0">Full tab-index support for users who prefer hardware controls or assistive switches.</p>
            </div>
          </div>
        </div>

        <h2 class="mt-5 mb-3 fw-bold">ARIA & Assistive Tech</h2>
        <p>Every input and button includes descriptive <strong>ARIA labels</strong>. This ensures that screen readers can announce exactly what an element does—reading <em>"Bill Amount in Dollars"</em> rather than just <em>"Input Field."</em></p>

        <h2 class="mt-5 mb-3 fw-bold">Color Contrast & Clarity</h2>
        <p>Text meets <strong>AA contrast standards</strong>, making it readable in bright sunlight or for those with low vision. Important totals are emphasized with bolder weights, creating a clear visual hierarchy that guides your eyes to the most important data points first.</p>
        
        <div class="quote-box my-5">
          <p class="m-0 italic">"Accessibility is not a feature; it is a fundamental requirement for building trust through technology."</p>
        </div>

        <div class="series-complete-box p-4 text-center mt-5">
          <i class="bi bi-check2-circle fs-1 color-green"></i>
          <h4 class="fw-bold mt-2">Series Complete</h4>
          <p class="text-muted">You've explored the precision engine, the rounding logic, the splitting mechanics, and the design ethics behind AxelBase.</p>
          <a href="{base}/" class="btn btn-calculate rounded-pill px-5 mt-2">
            Back to Calculator
          </a>
        </div>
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

  .feature-box {
    background: var(--input-bg);
    border: 1px solid var(--glass-border) !important;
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

  .series-complete-box {
    background: var(--input-bg);
    border-radius: 24px;
    border: 2px dashed var(--brand-green);
    color: var(--color-text-main);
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