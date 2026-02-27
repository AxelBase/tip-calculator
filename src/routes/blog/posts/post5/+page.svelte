<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
</script>

<svelte:head>
  <title>Bill Splitting: Even Division and Handling Remainders | AxelBase Blog</title>
  <meta name="description" content="Learn how our precision engine handles bill splitting and uneven remainders with absolute transparency." />
</svelte:head>

<div class="reading-progress"></div>

<div class="container py-5 mt-5">
  <div class="row justify-content-center">
    <div class="col-lg-8">
      
      <nav class="mb-4" in:fade={{ delay: 100 }}>
        <ol class="breadcrumb custom-breadcrumb">
          <li class="breadcrumb-item"><a href="{base}/blog">Blog</a></li>
          <li class="breadcrumb-item active" aria-current="page">Bill Splitting</li>
        </ol>
      </nav>

      <header class="mb-5" in:fly={{ y: 20, duration: 800 }}>
        <h1 class="display-4 fw-bold mb-3 text-gradient">Bill Splitting & Remainders</h1>
        <div class="d-flex align-items-center gap-3 text-muted small pb-4 border-bottom border-light">
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-calendar3"></i> February 28, 2026
          </span>
          <span>•</span>
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-people"></i> Up to 100 people
          </span>
          <span class="badge bg-light-green text-success ms-auto">Precision Feature</span>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-content shadow-sm" in:fade={{ delay: 300 }}>
        <p class="lead color-green fw-medium mb-4">
          Splitting a bill among friends is a common reason for reaching for a calculator—but it’s also where "rounding errors" usually start to cause friction.
        </p>

        <p>This tool makes the process transparent and fair by dividing both the tip and the total amount evenly, while clearly indicating any tiny leftover amount when the division does not come out perfectly even.</p>

        <h2 class="mt-5 mb-3 fw-bold">How Splitting Is Calculated</h2>
        <p>After computing the precise tip and grand total, the calculator divides each by the number of people entered. We use scaled integer logic to ensure that we don't lose track of fractional cents during the division process.</p>
        
        

        <h2 class="mt-5 mb-3 fw-bold">Per-Person Transparency</h2>
        <p>The results show two key figures for each person: their share of the tip and their share of the total bill. Seeing both values separately helps everyone understand exactly what portion covers the service versus the meal.</p>
        
        <div class="logic-box my-4">
           <div class="d-flex flex-column gap-2">
              <div class="d-flex justify-content-between border-bottom pb-2 border-light-subtle">
                <span>Individual Share</span>
                <span class="fw-bold">$33.33</span>
              </div>
              <div class="d-flex justify-content-between">
                <span>Remaining Cent</span>
                <span class="text-danger fw-bold">+$0.01</span>
              </div>
           </div>
        </div>

        <h2 class="mt-5 mb-3 fw-bold">The "Phantom Cent" (Remainders)</h2>
        <p>When the total does not divide evenly into whole cents, a small remainder appears. For example, splitting a <strong>$100.00</strong> total among three people gives each person <strong>$33.33</strong> with <strong>one cent</strong> left over. </p>
        
        <p>The tool displays this remainder prominently so the group can decide who covers it. This transparency prevents arguments and makes the final settlement quick and agreeable.</p>
        
        <div class="quote-box my-5">
          <p class="m-0 italic">"Fairness in splitting isn't just about the math; it's about making sure everyone can see where every cent is going."</p>
        </div>

        <h2 class="mt-5 mb-3 fw-bold">Practical Scenarios</h2>
        <p>Whether you are a group of four sharing pizza or ten coworkers at a business lunch, entering the number of people instantly updates the results. It is especially useful for:</p>
        
        <ul class="custom-list">
          <li><strong>Large Groups:</strong> Support for up to 100 people without performance lag.</li>
          <li><strong>Separate Tipping:</strong> Clearly distinguish between food costs and gratuity.</li>
          <li><strong>Quick Settlement:</strong> Copy-paste ready amounts for apps like Venmo or CashApp.</li>
        </ul>
        
        <footer class="mt-5 pt-4 border-top border-light text-center">
          <p class="text-muted small mb-3">Up next: Safety first.</p>
          <a href="{base}/blog/posts/post6" class="btn btn-calculate rounded-pill px-5">
            Next: Input Validation & Error Prevention <i class="bi bi-arrow-right ms-2"></i>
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

  .logic-box {
    background: var(--input-bg);
    border: 1px solid var(--glass-border);
    padding: 20px;
    border-radius: 16px;
    font-family: 'JetBrains Mono', monospace;
    max-width: 300px;
    margin: 0 auto;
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
    content: "•";
    position: absolute;
    left: 0;
    color: var(--brand-green);
    font-weight: bold;
    font-size: 1.2rem;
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