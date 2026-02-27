<script lang="ts">
  import "../app.css";
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';
  import { onMount } from 'svelte';

  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;
  let isDark = false;

  function toggleTheme() {
    isDark = !isDark;
    document.body.dataset.bsTheme = isDark ? 'dark' : 'light';
  }

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1050;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm">
    
    <div class="d-flex align-items-center gap-2 gap-md-3">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none logo-group">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="nav-logo" />
        <span class="fw-bold fs-5 d-none d-sm-inline brand-text">AxelBase</span>
      </a>

      <button class="btn-theme-toggle" on:click={toggleTheme} aria-label="Toggle Theme">
        <i class="bi {isDark ? 'bi-sun-fill' : 'bi-moon-stars-fill'}"></i>
      </button>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 border-0 px-3 px-md-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline fw-bold">Buy me a Coffee</span>
          <span class="d-sm-none fw-bold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown glass mt-3" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount crypto-link"
            >
              <i class="bi bi-currency-bitcoin"></i> Buy via Crypto
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav d-none d-lg-flex align-items-center gap-4 m-0 list-unstyled">
      <li><a class="nav-link-custom" href="{base}/">Home</a></li>
      <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
      <li><a class="nav-link-custom" href="{base}/#how-to-use">How to Use</a></li>
      <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
      <li><a class="btn btn-brand px-4" href="{base}/blog">Blog</a></li>
    </ul>
  </nav>
</header>

<main class="pt-5 mt-5">
  <slot />
</main>

<footer class="glass border-top py-4 mt-5">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small">
    <p class="m-0 text-muted">© {currentYear} AxelBase Tip Calculator</p>
    <div class="d-flex gap-4 mt-2 mt-md-0">
      <a href="{base}/privacy" class="footer-link">Privacy Policy</a>
      <a href="{base}/terms" class="footer-link">Terms & Conditions</a>
    </div>
  </div>
</footer>

<style>
  .nav-logo { height: 32px; transition: transform 0.4s; }
  .logo-group:hover .nav-logo { transform: rotate(15deg) scale(1.1); }
  .brand-text { color: var(--brand-green); margin-left: 8px; font-family: 'Poppins', sans-serif; }

  .btn-theme-toggle {
    background: transparent;
    border: 1px solid var(--glass-border);
    color: var(--color-text-main);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.3s;
  }
  .btn-theme-toggle:hover { background: var(--glass-border); transform: scale(1.1); }

  /* Buy Me A Coffee Styles */
  .bmac-button {
    background: #FFDD00; /* Keeping original yellow */
    color: #000;
    font-size: 0.9rem;
    transition: all 0.3s ease;
  }
  .bmac-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 221, 0, 0.4);
    filter: brightness(1.05);
  }

  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 240px;
    border-radius: 20px;
    overflow: hidden;
    z-index: 1000;
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 16px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 500;
    border-radius: 12px;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: var(--brand-green);
    color: white;
    padding-left: 22px;
  }
  
  .bmac-dropdown a:hover .amount {
    color: white;
  }

  .bmac-dropdown .amount {
    font-weight: 800;
    color: var(--brand-green);
    font-size: 1.1rem;
    transition: color 0.2s;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    border-top: 1px solid var(--glass-border);
    justify-content: center !important;
    margin-top: 4px;
    padding-top: 12px;
  }

  .crypto-link {
    color: var(--brand-green) !important;
    font-size: 0.85rem !important;
  }

  /* Nav Links */
  .nav-link-custom {
    text-decoration: none;
    color: var(--color-text-muted);
    font-weight: 600;
    font-size: 0.95rem;
    transition: 0.3s;
  }
  .nav-link-custom:hover { color: var(--brand-green); }

  .btn-brand {
    background: var(--brand-green);
    color: white;
    border-radius: 50px;
    font-weight: 600;
    transition: 0.3s;
  }
  .btn-brand:hover { transform: translateY(-2px); filter: brightness(1.2); color: white; }

  .footer-link { color: var(--color-text-muted); text-decoration: none; transition: 0.3s; }
  .footer-link:hover { color: var(--brand-green); }
</style>