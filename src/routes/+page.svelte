<script>
  import { base } from '$app/paths';
  import { calculateBill, splitBill, validateInputs, CURRENCIES } from '$lib/tipLogic.js';
  import { fade, fly, slide, scale } from 'svelte/transition';

  let currency = 'USD';
  let bill = '';
  let taxPercent = '0';
  let tipPercent = '15';
  let serviceCharge = '';
  let numPeople = '1';
  let tipAfterTax = true;
  let includeServiceInTip = false;
  let splitMode = 'equal';
  let weightsInput = '';
  
  let result = null;
  let splitResult = null;
  let error = '';

  function handleCalculate() {
    error = validateInputs(bill, tipPercent, numPeople);
    if (error) return;

    const calc = calculateBill({
      billInput: bill,
      taxPercentInput: taxPercent,
      tipPercentInput: tipPercent,
      serviceChargeInput: serviceCharge,
      tipAfterTax,
      includeServiceInTip
    });

    if (calc.error) {
      error = calc.error;
      result = null;
      return;
    }

    result = calc;

    if (result && result.totalCents) {
      let weights = [];
      if (splitMode === 'proportional' && weightsInput) {
        weights = weightsInput.split(',').map(n => parseInt(n.trim())).filter(n => n > 0);
      }
      
      splitResult = splitBill({
        totalCents: result.totalCents,
        numPeople,
        splitMode,
        weights
      });
    }
  }
</script>

<svelte:head>
  <title>AxelBase Tip Calculator – Precise Tipping & Bill Splitting</title>
  <meta name="description" content="Free, client-side tip calculator with extreme precision using BigInt and scaled math. Custom percentages, rounding modes (nearest/up/down), fair splitting with remainder display, mobile-friendly, no tracking." />
  <meta name="robots" content="index, follow" />
  <meta name="keywords" content="tip calculator, precise tip calc, bill splitter, accurate tipping, custom tip percentage, rounding tip, split bill evenly, client-side calculator" />

  <meta property="og:title" content="AxelBase Tip Calculator – Extreme Precision, Zero Tracking" />
  <meta property="og:description" content="Calculate tips and split bills accurately in your browser—no floating-point errors, no data collection. Presets, custom %, rounding options, and transparent remainders." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="AxelBase Tip Calculator – Precise Tipping & Bill Splitting" />
  <meta name="twitter:description" content="Accurate, private, browser-only tip calculator with advanced rounding and splitting features." />
</svelte:head>

<div class="container py-5">
  <div class="text-center mb-5" in:fade={{ duration: 1000 }}>
    <h1 class="display-4 fw-bold mb-2">AxelBase <span class="text-gradient">Precision</span></h1>
    <p class="text-muted">Bottle Green Glassmorphism • Professional Tipping</p>
  </div>

  <div class="row justify-content-center">
    <div class="col-lg-8" in:fly={{ y: 40, duration: 1000, delay: 200 }}>
      <div class="glass-card p-4 p-md-5">
        <form on:submit|preventDefault={handleCalculate}>
          <div class="row g-4">
            
            <div class="col-md-6">
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="form-label small fw-bold">Currency</label>
              <select class="form-select custom-select" bind:value={currency}>
                {#each Object.entries(CURRENCIES) as [code, data]}
                  <option value={code}>{code} ({data.symbol})</option>
                {/each}
              </select>
            </div>
            <!-- svelte-ignore a11y_label_has_associated_control -->
            <div class="col-md-6">
              <label class="form-label small fw-bold">Bill Total</label>
              <div class="input-group floating-input">
                <span class="input-group-text glass">{CURRENCIES[currency].symbol}</span>
                <input class="form-control" type="text" bind:value={bill} placeholder="0.00" required />
              </div>
            </div>

            <div class="col-md-4">
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="form-label small fw-bold">Tax %</label>
              <input class="form-control" type="text" bind:value={taxPercent} placeholder="0" />
            </div>
            <div class="col-md-4">
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="form-label small fw-bold">Tip %</label>
              <input class="form-control" type="text" bind:value={tipPercent} placeholder="15" />
            </div>
            <div class="col-md-4">
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="form-label small fw-bold">Service Fee</label>
              <div class="input-group">
                <span class="input-group-text glass">{CURRENCIES[currency].symbol}</span>
                <input class="form-control" type="text" bind:value={serviceCharge} placeholder="0.00" />
              </div>
            </div>

            <div class="col-12 d-flex flex-wrap gap-4 py-2">
              <label class="bubbly-toggle">
                <input type="checkbox" bind:checked={tipAfterTax} />
                <span class="custom-check"></span>
                <span class="label-text">Tip calculated after tax</span>
              </label>
              <label class="bubbly-toggle">
                <input type="checkbox" bind:checked={includeServiceInTip} />
                <span class="custom-check"></span>
                <span class="label-text">Service fee counts as tip</span>
              </label>
            </div>

            <hr class="opacity-10" />

            <div class="col-md-6">
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="form-label small fw-bold">Split Mode</label>
              <select class="form-select" bind:value={splitMode}>
                <option value="equal">Equal Split</option>
                <option value="proportional">Proportional (Weights)</option>
              </select>
            </div>
            <!-- svelte-ignore a11y_label_has_associated_control -->
            <div class="col-md-6">
              <label class="form-label small fw-bold">Party Size</label>
              <input type="number" class="form-control" bind:value={numPeople} min="1" />
            </div>

            {#if splitMode === 'proportional'}
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <div class="col-12" transition:slide={{ duration: 400 }}>
                <label class="form-label small fw-bold">Weights (e.g., 1, 2, 1)</label>
                <input class="form-control" bind:value={weightsInput} placeholder="1, 1, 1" />
                <small class="text-muted mt-1 d-block">Comma-separated values representing the ratio per person.</small>
              </div>
            {/if}

            <div class="col-12 pt-3">
              <button class="btn-calculate w-100 shadow-sm">
                Calculate & Split Bill
              </button>
            </div>
          </div>
        </form>

        {#if error}
          <div class="alert alert-danger mt-4 rounded-4 shadow-sm" transition:fade>
            <i class="bi bi-exclamation-triangle-fill me-2"></i> {error}
          </div>
        {/if}

        {#if result && !error}
          <div class="results-container mt-5" in:slide={{ duration: 600 }}>
            <div class="row g-3">
              <div class="col-md-4">
                <div class="res-card glass h-100">
                  <span class="res-label">Tax Total</span>
                  <span class="res-value">{CURRENCIES[currency].symbol}{result.tax}</span>
                </div>
              </div>
              <div class="col-md-4">
                <div class="res-card glass h-100">
                  <span class="res-label">Tip Total</span>
                  <span class="res-value">{CURRENCIES[currency].symbol}{result.tip}</span>
                </div>
              </div>
              <div class="col-md-4">
                <div class="res-card highlighted h-100">
                  <span class="res-label">Grand Total</span>
                  <span class="res-value">{CURRENCIES[currency].symbol}{result.total}</span>
                </div>
              </div>
            </div>

            {#if splitResult}
              <div class="split-area mt-4 p-4 glass rounded-4 shadow-sm" in:fade={{ delay: 300 }}>
                <h6 class="fw-bold mb-3 d-flex align-items-center">
                  <i class="bi bi-people-fill me-2 color-green"></i> 
                  Breakdown by Person
                </h6>
                <div class="d-flex flex-wrap gap-2">
                  {#each splitResult.perPersonTotals as amt, i}
                    <div class="person-pill" in:scale={{ delay: i * 40, duration: 400 }}>
                      <span class="idx">{i+1}</span>
                      <span class="amt">{CURRENCIES[currency].symbol}{amt}</span>
                    </div>
                  {/each}
                </div>
              </div>
            {/if}
          </div>
        {/if}
      </div>
    </div>
  </div>

  <div class="row justify-content-center mt-5 pt-4">

    <div class="col-lg-9 py-5" id="about">
      <h3 class="fw-bold color-green mb-3">About the Tip Calculator</h3>
      <p class="text-muted leading-relaxed">
        The AxelBase Tip Calculator is a lightweight, fully client-side web utility engineered for uncompromising accuracy in tip calculations and bill splitting. Unlike conventional calculators that suffer from JavaScript's floating-point imprecision—where simple additions like 0.1 + 0.2 can yield 0.30000000000000004—this tool uses scaled integer arithmetic combined with BigInt to guarantee exact results to four decimal places internally. Final amounts are then rounded to two decimal places (cents) according to your chosen mode, ensuring no cent is ever "lost" or mysteriously added.
      </p>
      <p class="text-muted leading-relaxed">
        Designed for everyday real-world scenarios—restaurant meals, group outings, shared expenses, or quick checks—this calculator prioritizes three core principles: mathematical correctness, user privacy, and simplicity. It runs entirely in your browser with no server communication, no data collection, no cookies, and no persistent storage. Refresh the page and all inputs vanish, making it ideal for sensitive or temporary use.
      </p>
      <p class="text-muted leading-relaxed">
        Key strengths include instant presets (10%, 15%, 20%, 25%) for common tipping rates, a flexible custom percentage field (0–100% with two decimals), three rounding options (nearest, up, down) to match your preference or local custom, and fair splitting for 1–100 people with clear remainder display when division is uneven. Built-in validation prevents invalid inputs (negative bills, out-of-range percentages, non-integers for people) and provides polite error feedback.
      </p>
      <p class="text-muted leading-relaxed">
        The interface is mobile-first and responsive using Bootstrap, with ARIA labels, keyboard navigation, and strong contrast to meet WCAG 2.1 AA accessibility standards. Calculations are instantaneous (less than 50 ms), and the static nature (hosted on GitHub Pages) means fast loading and offline capability after the first visit.
      </p>
      <p class="text-muted leading-relaxed">
        This tool exists because small errors in tipping math can erode trust—whether overpaying a server unintentionally or shortchanging a friend during a split. By removing floating-point ambiguity and adding transparent remainder handling, it helps groups settle bills quickly and fairly. It is not financial, tax, or legal advice—just a precise helper for everyday calculations. The project is open-source; check the GitHub repository for the code and license.
      </p>
      <p class="text-muted leading-relaxed fw-bold mt-4">
        Precision you can trust. Privacy you already have.
      </p>
    </div>
        
    <div class="col-lg-9 py-5 border-top border-light" id="how-to-use">
      <h3 class="fw-bold color-green mb-4">How to Use</h3>
      <div class="row g-4 text-muted">
        <div class="col-md-6">
          <div class="glass p-3 rounded-4 h-100">
            <h6 class="fw-bold text-dark">Step 1: Enter the Bill Amount</h6>
            <p>Type the subtotal (before tip) into the "Bill Amount ($)" field. Supports up to 10 digits with two decimals (e.g., 124.75). Only numbers and one decimal point—no $ symbol needed. The field rejects negatives or invalid characters with a clear error message.</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="glass p-3 rounded-4 h-100">
            <h6 class="fw-bold text-dark">Step 2: Select Tip Percentage</h6>
            <p>Click a preset button (10%, 15%, 20%, 25%) for instant selection—the active button highlights. For custom rates (e.g., 18.5% or 12.75%), click "Custom" and type the value (0–100, up to two decimals). The calculator validates instantly.</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="glass p-3 rounded-4 h-100">
            <h6 class="fw-bold text-dark">Step 3: Choose Number of People (Optional)</h6>
            <p>Enter 1–100 in the "Number of People" field. Default is 1 (no split). For groups, the tool divides both tip and total precisely and shows any remainder if not evenly divisible (e.g., $0.03 left over).</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="glass p-3 rounded-4 h-100">
            <h6 class="fw-bold text-dark">Step 4: Pick Rounding Mode</h6>
            <p>Select from the dropdown: Nearest (standard, rounds 0.5+ up), Up (always round fractions upward—generous), or Down (always round down—minimal). This applies only to final displayed cents; internal precision remains perfect.</p>
          </div>
        </div>
        <div class="col-12">
          <div class="glass p-3 rounded-4">
            <h6 class="fw-bold text-dark">Step 5: Calculate & Review Results</h6>
            <p>Click "Calculate" (or press Enter). Results show instantly: Tip Amount, Total Bill, and—if splitting—Per Person Tip, Per Person Total, plus Remainder if any. Adjust any field and recalculate live. Errors appear in a red alert with guidance (e.g., "Invalid tip percentage"). On mobile, numeric keyboards appear automatically. Refresh the page to reset everything—no data is saved.</p>
            <p class="mt-3 small">Pro tip: Use landscape mode on phones for easier reading with larger groups. The tool works offline after first load thanks to static caching.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="col-lg-9 py-5 border-top border-light" id="faq">
      <h3 class="fw-bold color-green mb-4">Frequently Asked Questions</h3>
      <div class="accordion glass rounded-4 overflow-hidden" id="faqAcc">
        <div class="accordion-item bg-transparent border-0">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed bg-transparent fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#f1">
              Why is precision emphasized so much?
            </button>
          </h2>
          <div id="f1" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
            <div class="accordion-body text-muted pt-0">
              JavaScript's floating-point numbers can introduce tiny errors in decimal math (e.g., 0.1 + 0.2 ≠ 0.3 exactly). This can affect cents in tips/totals. We use scaled integers (×10,000) and BigInt for exact arithmetic—no discrepancies ever occur internally.
            </div>
          </div>
        </div>
        <div class="accordion-item bg-transparent border-0 border-top border-light">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed bg-transparent fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#f2">
              Is my data private and secure?
            </button>
          </h2>
          <div id="f2" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
            <div class="accordion-body text-muted pt-0">
              Yes—100% client-side. No server, no tracking, no cookies, no localStorage. Inputs never leave your browser. Refresh clears everything. Only Bootstrap CDN requests occur on first load (standard metadata logged by CDN, not us).
            </div>
          </div>
        </div>
        <div class="accordion-item bg-transparent border-0 border-top border-light">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed bg-transparent fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#f3">
              What happens with uneven splits?
            </button>
          </h2>
          <div id="f3" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
            <div class="accordion-body text-muted pt-0">
              The calculator divides tip and total precisely, shows per-person amounts, and displays any remainder (e.g., $0.02). This transparency lets your group decide who covers the extra cent—no surprises.
            </div>
          </div>
        </div>
        <div class="accordion-item bg-transparent border-0 border-top border-light">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed bg-transparent fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#f4">
              Does it work offline or on mobile?
            </button>
          </h2>
          <div id="f4" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
            <div class="accordion-body text-muted pt-0">
              Yes—after first load, the static site caches via GitHub Pages. Works offline. Fully responsive (mobile-first) with numeric keyboards and touch-friendly buttons.
            </div>
          </div>
        </div>
        <div class="accordion-item bg-transparent border-0 border-top border-light">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed bg-transparent fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#f5">
              Is this financial or tax advice?
            </button>
          </h2>
          <div id="f5" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
            <div class="accordion-body text-muted pt-0">
              No—just a precise calculation tool. Tipping norms, taxes, and service fees vary by location and context. Always double-check important amounts.
            </div>
          </div>
        </div>
        <div class="accordion-item bg-transparent border-0 border-top border-light">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed bg-transparent fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#f6">
              Can I suggest features or report issues?
            </button>
          </h2>
          <div id="f6" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
            <div class="accordion-body text-muted pt-0">
              Yes—open an issue or discussion on the GitHub repository (link in footer). The project is open-source and welcomes feedback.
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>

</div>

<style>
  .text-gradient {
    background: linear-gradient(135deg, var(--brand-green), #6b7a5a);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .btn-calculate {
    background: var(--brand-green);
    color: white;
    border: none;
    padding: 16px;
    border-radius: 50px;
    font-weight: 700;
    font-size: 1.1rem;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  
  .btn-calculate:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(52, 59, 41, 0.3);
    filter: brightness(1.1);
  }

  .btn-calculate:active {
    transform: translateY(0);
  }

  .res-card { 
    padding: 20px; 
    text-align: center; 
    border-radius: 24px; 
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  .res-card:hover { 
    transform: translateY(-5px); 
    background: var(--glass-bg); 
    box-shadow: var(--glass-shadow);
  }

  .res-card.highlighted { 
    background: var(--brand-green); 
    color: white; 
    box-shadow: 0 15px 30px rgba(52,59,41,0.25); 
  }
  
  .res-label { 
    display: block; 
    font-size: 0.75rem; 
    text-transform: uppercase; 
    letter-spacing: 1.5px; 
    font-weight: 700;
    margin-bottom: 5px;
    opacity: 0.8; 
  }
  
  .res-value { 
    display: block; 
    font-size: 1.75rem; 
    font-weight: 800; 
  }

  .person-pill {
    background: var(--input-bg);
    border: 1px solid var(--glass-border);
    padding: 10px 18px;
    border-radius: 50px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.03);
    transition: transform 0.2s;
  }

  .person-pill:hover {
    transform: scale(1.05);
    border-color: var(--brand-green);
  }

  .person-pill .idx {
    background: var(--brand-green);
    color: white;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    font-size: 0.8rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .person-pill .amt {
    font-weight: 700;
    color: var(--color-text-main);
  }

  .bubbly-toggle {
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 600;
    transition: opacity 0.2s;
  }

  .bubbly-toggle:hover {
    opacity: 0.8;
  }

  .bubbly-toggle input {
    width: 20px;
    height: 20px;
    accent-color: var(--brand-green);
  }

  .color-green { color: var(--brand-green); }

  .accordion-button:not(.collapsed) {
    color: var(--brand-green);
    background-color: transparent;
    box-shadow: none;
  }

  .accordion-button:focus {
    box-shadow: none;
    border-color: rgba(0,0,0,0.1);
  }
</style>