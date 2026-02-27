// src/lib/tipLogic.js
// Hardened calculation engine with full tracing + defensive parsing

export const CURRENCIES = {
  USD: { symbol: '$', name: 'US Dollar' },
  EUR: { symbol: '€', name: 'Euro' },
  GBP: { symbol: '£', name: 'British Pound' },
  CAD: { symbol: '$', name: 'Canadian Dollar' },
  AUD: { symbol: '$', name: 'Australian Dollar' }
};

/* ===============================
   Utilities
================================ */

function safeNumber(value) {
  try {
    if (value === null || value === undefined) return 0;
    if (typeof value === 'number') return value;
    if (typeof value === 'string') {
      const cleaned = value.replace(/[^0-9.-]/g, '');
      return parseFloat(cleaned) || 0;
    }
    return 0;
  } catch (err) {
    console.error("safeNumber ERROR:", err);
    return 0;
  }
}

function parseMoneyToCents(value) {
  try {
    const num = safeNumber(value);
    return Math.round(num * 100);
  } catch (err) {
    console.error("parseMoneyToCents ERROR:", err);
    return 0;
  }
}

function percentToBasisPoints(value) {
  try {
    const num = safeNumber(value);
    return Math.round(num * 100); // 15% => 1500
  } catch (err) {
    console.error("percentToBasisPoints ERROR:", err);
    return 0;
  }
}

function formatCents(cents) {
  try {
    return (cents / 100).toFixed(2);
  } catch (err) {
    console.error("formatCents ERROR:", err);
    return "0.00";
  }
}

/* ===============================
   Validation
================================ */

export function validateInputs(bill, tipPercent, numPeople) {
  try {
    if (safeNumber(bill) <= 0) return "Bill must be greater than zero.";
    if (safeNumber(tipPercent) < 0) return "Tip cannot be negative.";
    if (parseInt(numPeople) < 1) return "Must have at least one person.";
    return "";
  } catch (err) {
    console.error("validateInputs ERROR:", err);
    return "Validation failure.";
  }
}

/* ===============================
   Main Calculation
================================ */

export function calculateBill({
  billInput,
  taxPercentInput,
  tipPercentInput,
  serviceChargeInput,
  tipAfterTax,
  includeServiceInTip
}) {
  console.log("=== calculateBill START ===");
  console.log("Input:", {
    billInput,
    taxPercentInput,
    tipPercentInput,
    serviceChargeInput,
    tipAfterTax,
    includeServiceInTip
  });

  try {
    const billCents = parseMoneyToCents(billInput);
    const taxBP = percentToBasisPoints(taxPercentInput);
    const tipBP = percentToBasisPoints(tipPercentInput);
    const serviceCents = parseMoneyToCents(serviceChargeInput);

    console.log("Bill cents:", billCents);
    console.log("Tax BP:", taxBP);
    console.log("Tip BP:", tipBP);
    console.log("Service cents:", serviceCents);

    const taxCents = Math.round((billCents * taxBP) / 10000);
    console.log("Tax cents:", taxCents);

    let tipBase = billCents;
    if (tipAfterTax) tipBase += taxCents;
    if (includeServiceInTip) tipBase += serviceCents;

    console.log("Tip base cents:", tipBase);

    const tipCents = Math.round((tipBase * tipBP) / 10000);
    console.log("Tip cents:", tipCents);

    const totalCents =
      billCents + taxCents + serviceCents + tipCents;

    console.log("Total cents:", totalCents);
    console.log("=== calculateBill END ===");

    return {
      bill: formatCents(billCents),
      tax: formatCents(taxCents),
      tip: formatCents(tipCents),
      service: formatCents(serviceCents),
      total: formatCents(totalCents),
      totalCents,
      tipCents
    };
  } catch (err) {
    console.error("calculateBill ERROR:", err);
    return {
      bill: "0.00",
      tax: "0.00",
      tip: "0.00",
      service: "0.00",
      total: "0.00",
      totalCents: 0,
      tipCents: 0
    };
  }
}

/* ===============================
   Splitting
================================ */

export function splitBill({
  totalCents,
  numPeople,
  splitMode,
  weights = []
}) {
  console.log("=== splitBill START ===");
  console.log("Total cents:", totalCents);

  try {
    const people = parseInt(numPeople);

    if (!totalCents || people < 1) {
      throw new Error("Invalid split parameters.");
    }

    let shares = [];

    if (splitMode === "proportional" && weights.length === people) {
      console.log("Using proportional split");

      const weightSum = weights.reduce((a, b) => a + b, 0);

      let distributed = 0;

      for (let w of weights) {
        const share = Math.floor((totalCents * w) / weightSum);
        shares.push(share);
        distributed += share;
      }

      let remainder = totalCents - distributed;
      console.log("Remainder:", remainder);

      for (let i = 0; remainder > 0; i = (i + 1) % shares.length) {
        shares[i]++;
        remainder--;
      }

    } else {
      console.log("Using equal split");

      const base = Math.floor(totalCents / people);
      let remainder = totalCents % people;

      for (let i = 0; i < people; i++) {
        shares.push(base + (remainder > 0 ? 1 : 0));
        if (remainder > 0) remainder--;
      }
    }

    console.log("Shares cents:", shares);

    const formatted = shares.map(s => formatCents(s));

    console.log("=== splitBill END ===");

    return {
      perPersonTotals: formatted
    };
  } catch (err) {
    console.error("splitBill ERROR:", err);
    return {
      perPersonTotals: []
    };
  }
}