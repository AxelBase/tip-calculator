<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';

  const posts = [
    { href: '/blog/posts/post1', icon: 'bi-cpu', title: 'Introducing the High-Precision Tip Calculator', description: 'An overview of this fully client-side utility designed for accurate tip calculations and precise decimal handling.' },
    { href: '/blog/posts/post2', icon: 'bi-bullseye', title: 'Achieving Extreme Accuracy', description: 'Explore how we avoid JavaScript floating-point errors using scaled integer arithmetic and BigInt to guarantee results.' },
    { href: '/blog/posts/post3', icon: 'bi-sliders', title: 'Preset and Custom Tip Percentages', description: 'How to quickly select standard tipping rates or enter any custom percentage with real-time updates.' },
    { href: '/blog/posts/post4', icon: 'bi-arrow-left-right', title: 'Understanding Rounding Modes', description: 'A detailed look at three rounding options — nearest, up, or down — and how they affect your final bill.' },
    { href: '/blog/posts/post5', icon: 'bi-people', title: 'Mastering Bill Splitting', description: 'Learn how we evenly divide totals and handle remainders clearly when division isn’t perfectly exact.' },
    { href: '/blog/posts/post6', icon: 'bi-shield-check', title: 'Input Validation & Error Prevention', description: 'Why the tool enforces positive amounts and valid ranges to ensure you never get a "NaN" result.' },
    { href: '/blog/posts/post7', icon: 'bi-phone', title: 'Responsive Design & Accessibility', description: 'How the calculator adapts seamlessly to mobile screens and follows WCAG guidelines for accessibility.' }
  ];
</script>

<svelte:head>
  <title>Blog | AxelBase Precision Insights</title>
  <meta name="description" content="In-depth articles on accurate tipping, precision math, and bill splitting." />
</svelte:head>

<div class="container py-5 mt-5">
  <header class="text-center mb-5" in:fade={{ duration: 1000 }}>
    <h1 class="display-4 fw-bold mb-3">
      <span class="text-gradient">Precision</span> Insights
    </h1>
    <p class="subtitle mx-auto">
      Technical guides and practical tips for getting the most accurate results from our 
      client-side calculator. No server math, just pure precision.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post, i}
      <div in:fly={{ y: 30, duration: 800, delay: i * 100 }}>
        <a href="{base}{post.href}" class="glass-card post-card h-100">
          <div class="card-body p-4">
            <div class="icon-box mb-3">
              <i class="bi {post.icon}"></i>
            </div>
            <h2 class="post-title h5 fw-bold">{post.title}</h2>
            <p class="post-description small">{post.description}</p>
            
            <div class="mt-auto pt-3 d-flex align-items-center read-more-text">
              <span class="fw-bold me-2">Read Article</span>
              <i class="bi bi-arrow-right"></i>
            </div>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  .text-gradient {
    background: linear-gradient(135deg, var(--brand-green), #6b7a5a);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .subtitle {
    font-size: 1.15rem;
    color: var(--color-text-muted);
    max-width: 650px;
    line-height: 1.6;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
  }

  .post-card {
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    border: 1px solid var(--glass-border);
    position: relative;
    overflow: hidden;
  }

  .post-card::before {
    content: "";
    position: absolute;
    top: 0; left: 0; width: 100%; height: 4px;
    background: var(--brand-green);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
  }

  .post-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 35px rgba(52, 59, 41, 0.15);
    background: rgba(255, 255, 255, 0.9);
  }

  .post-card:hover::before {
    transform: scaleX(1);
  }

  .icon-box {
    width: 50px;
    height: 50px;
    background: var(--brand-light-green);
    color: var(--brand-green);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    transition: 0.3s;
  }

  .post-card:hover .icon-box {
    background: var(--brand-green);
    color: white;
    transform: rotate(-10deg);
  }

  .post-title {
    color: var(--color-text-main);
    transition: color 0.3s;
    margin-bottom: 0.75rem;
    line-height: 1.4;
  }

  .post-card:hover .post-title {
    color: var(--brand-green);
  }

  .post-description {
    color: var(--color-text-muted);
    line-height: 1.6;
  }

  .read-more-text {
    color: var(--brand-green);
    font-size: 0.9rem;
    opacity: 0.8;
    transition: 0.3s;
  }

  .post-card:hover .read-more-text {
    opacity: 1;
    transform: translateX(5px);
  }

  @media (max-width: 768px) {
    .posts-grid {
      grid-template-columns: 1fr;
    }
    
    .display-4 {
      font-size: 2.5rem;
    }
  }
</style>