<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
</script>

<svelte:head>
  <title>Understanding Rounding Modes: Nearest, Up, or Down | AxelBase Blog</title>
  <meta name="description" content="Explore the three rounding options—nearest, up, or down—and how each affects your final total." />
</svelte:head>

<div class="reading-progress"></div>

<div class="container py-5 mt-5">
  <div class="row justify-content-center">
    <div class="col-lg-8">
      
      <nav class="mb-4" in:fade={{ delay: 100 }}>
        <ol class="breadcrumb custom-breadcrumb">
          <li class="breadcrumb-item"><a href="{base}/blog">Blog</a></li>
          <li class="breadcrumb-item active" aria-current="page">Rounding Modes</li>
        </ol>
      </nav>

      <header class="mb-5" in:fly={{ y: 20, duration: 800 }}>
        <h1 class="display-4 fw-bold mb-3 text-gradient">Understanding Rounding Modes</h1>
        <div class="d-flex align-items-center gap-3 text-muted small pb-4 border-bottom border-light">
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-calendar3"></i> February 26, 2026
          </span>
          <span>•</span>
          <span class="d-flex align-items-center gap-1">
            <i class="bi bi-clock"></i> 5 min read
          </span>
          <span class="badge bg-light-green text-success ms-auto">Math Deep-Dive</span>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-content shadow-sm" in:fade={{ delay: 300 }}>
        <p class="lead color-green fw-medium mb-4">
          Even with perfect precision, final amounts often need to be rounded to two decimal places since physical currency is handled in cents.
        </p>

        <p>This tip calculator gives you control over that process through three modes: <strong>Nearest</strong>, <strong>Up</strong>, or <strong>Down</strong>. Choosing the right one lets you align the result with your personal preference or the social agreement at the table.</p>

        <h2 class="mt-5 mb-3 fw-bold">Rounding in Practice</h2>
        <p>After the exact tip and total are computed using scaled arithmetic, the tool applies rounding only to the final displayed amounts. This ensures the underlying math remains accurate until the very last step.</p>
        
        

        <div class="table-responsive my-4">
          <table class="table custom-table">
            <thead>
              <tr>
                <th>Raw Value</th>
                <th>Nearest</th>
                <th>Always Up</th>
                <th>Always Down</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$12.341</td>
                <td>$12.34</td>
                <td><span class="text-accent fw-bold">$12.35</span></td>
                <td>$12.34</td>
              </tr>
              <tr>
                <td>$12.345</td>
                <td><span class="text-accent fw-bold">$12.35</span></td>
                <td><span class="text-accent fw-bold">$12.35</span></td>
                <td>$12.34</td>
              </tr>
              <tr>
                <td>$12.349</td>
                <td><span class="text-accent fw-bold">$12.35</span></td>
                <td><span class="text-accent fw-bold">$12.35</span></td>
                <td>$12.34</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="mt-5 mb-3 fw-bold"><i class="bi bi-dash-circle me-2"></i>Nearest: The Standard Choice</h3>
        <p>This is the default setting. If the third decimal is five or above, the amount rounds up. Below five, it rounds down. It follows the standard "half-up" arithmetic generally considered the fairest for casual dining.</p>
        
        <h3 class="mt-5 mb-3 fw-bold"><i class="bi bi-arrow-up-circle me-2"></i>Always Up: Generous Tipping</h3>
        <p>The <strong>Up</strong> mode (ceiling) forces rounding upward whenever there is any fractional cent. This ensures the server receives at least the calculated percentage and is often used as a small gesture of appreciation.</p>
        
        <h3 class="mt-5 mb-3 fw-bold"><i class="bi bi-arrow-down-circle me-2"></i>Always Down: Mathematical Minimalism</h3>
        <p>The <strong>Down</strong> mode (floor) truncates any fraction downward. This appeals to users who want to keep the total strictly within a budget or are calculating for scenarios where every cent matters.</p>

        <div class="quote-box my-5">
          <p class="m-0 italic">"Rounding is the bridge between the infinite precision of mathematics and the finite reality of physical currency."</p>
        </div>

        <h2 class="mt-5 mb-3 fw-bold">Switching on the Fly</h2>
        <p>The AxelBase interface allows you to toggle these modes instantly. When you change the setting, the results update in real-time without requiring a fresh calculation, allowing you to "shop" for the total that feels right.</p>
        
        <footer class="mt-5 pt-4 border-top border-light text-center">
          <p class="text-muted small mb-3">Up next: Splitting the bill with precision</p>
          <a href="{base}/blog/posts/post5" class="btn btn-calculate rounded-pill px-5">
            Next: Mastering Bill Splitting <i class="bi bi-arrow-right ms-2"></i>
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

  /* Comparison Table Styles */
  .custom-table {
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid var(--glass-border);
    background: var(--input-bg);
    color: var(--color-text-main);
  }

  .custom-table th {
    background: var(--brand-green);
    color: white;
    padding: 12px;
    font-size: 0.9rem;
    text-transform: uppercase;
    border-color: var(--glass-border);
  }

  .custom-table td {
    padding: 12px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.95rem;
    border-color: var(--glass-border);
  }

  .text-accent {
    color: #6f7b5c; /* A visible olive tone for dark/light emphasis */
  }


  .color-green { color: var(--brand-green); }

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