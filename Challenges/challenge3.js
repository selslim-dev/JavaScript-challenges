import promptSync from "prompt-sync";

// Default configs ------------------------
const DEFAULT_CONFIG = {
  minThreshold: 50,
  maxThreshold: 300,
  baseTipRate: 0.15,
  alternateTipRate: 0.2,
};

// calc bill function
function calculateBillDetails(bill, config = DEFAULT_CONFIG) {
  const { minThreshold, maxThreshold, baseTipRate, alternateTipRate } = config;

  let tiprate =
    bill >= minThreshold && bill <= maxThreshold
      ? baseTipRate
      : alternateTipRate;
  const tip = bill * tiprate;
  const total = bill + tip;

  return {
    bill,
    total: Number(total.toFixed(2)),
    tip: Number(tip.toFixed(2)),
  };
}

// calc revenue -----------------------------
/**
 * Processes an array of bills and generates aggregate statistics.
 * @param {number[]} bills
 * @returns {Object} summary statistics
 */

function processBatchBills(bills) {
  const processed = bills.map((bill) => calculateBillDetails(bill));

  const totalRevenue = processed.reduce((sum, item) => sum + item.total, 0);
  const totalTips = processed.reduce((sum, item) => sum + item.tip, 0);

  return {
    breakdown: processed,
    summary: {
      totalRevenue: Number(totalRevenue.toFixed(2)),
      totalTips: Number(totalTips.toFixed(2)),
      averageTip: Number((totalTips / bills.length).toFixed(2)),
    },
  };
}

// application -------------------------------
const prompt = promptSync({ sigint: true });

console.log("=== Restaurant Financial Engine ===");
const inputBills = prompt(
  "Enter bill values separated by commas (e.g., 275, 40, 430): ",
);

// Parse string input into an array of numbers
const bills = inputBills
  .split(",")
  .map((val) => parseFloat(val.trim()))
  .filter((val) => !isNaN(val));

if (bills.length === 0) {
  console.log("Invalid input. Please provide valid numeric bill values.");
} else {
  const results = processBatchBills(bills);

  console.log("\n--- Individual Bill Breakdown ---");
  results.breakdown.forEach((item) => {
    console.log(
      `The bill was ${item.bill}, the tip was ${item.tip}, and the total value was ${item.total}`,
    );
  });

  console.log("\n--- Batch Summary ---");
  console.log(`Total Revenue: ${results.summary.totalRevenue}`);
  console.log(`Total Tips Generated: ${results.summary.totalTips}`);
  console.log(`Average Tip: ${results.summary.averageTip}`);
}
