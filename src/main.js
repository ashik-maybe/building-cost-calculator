// ============ UNIT CONVERSION ============
function convertUnit() {
  const value = parseFloat(document.getElementById("unitValue").value);
  const from = document.getElementById("fromUnit").value;
  const to = document.getElementById("toUnit").value;

  if (isNaN(value)) {
    document.getElementById("unitResult").innerHTML = "⚠️ সঠিক মান লিখুন";
    return;
  }

  const factors = {
    sqm_to_sqft: 10.7639,
    sqft_to_sqm: 1 / 10.7639,
    cft_to_cum: 1 / 35.3147,
    cum_to_cft: 35.3147
  };

  let result;
  if (from === "sqm" && to === "sqft") result = value * factors.sqm_to_sqft;
  else if (from === "sqft" && to === "sqm") result = value * factors.sqft_to_sqm;
  else if (from === "cft" && to === "cum") result = value * factors.cft_to_cum;
  else if (from === "cum" && to === "cft") result = value * factors.cum_to_cft;
  else if (from === to) result = value;
  else {
    document.getElementById("unitResult").innerHTML = "❌ রূপান্তর সম্ভব নয়";
    return;
  }

  document.getElementById("unitResult").innerHTML =
    `<strong>${value} ${from.toUpperCase()} = ${result.toFixed(3)} ${to.toUpperCase()}</strong>`;
}

// ============ ROD CALCULATOR ============
function calculateRod() {
  const diameter = parseFloat(document.getElementById("rodDiameter").value);
  const length = parseFloat(document.getElementById("rodLength").value);
  const weights = { 8: 0.120, 10: 0.188, 12: 0.2706, 16: 0.4812, 20: 0.7518, 22: 0.9097, 25: 1.1747 };
  const weightPerFt = weights[diameter];
  const totalWeight = weightPerFt * length;
  document.getElementById("rodResult").innerHTML =
    `<strong>${length} ফুট ${diameter}mm রড = ${totalWeight.toFixed(3)} কেজি</strong>`;
}

// ============ BRICK CALCULATOR ============
function calculateBricks() {
  const wallType = document.getElementById("wallType").value;
  const area = parseFloat(document.getElementById("wallArea").value);
  if (isNaN(area)) return;

  const bricksPerSqft = wallType === "5" ? 5 : 10;
  const totalBricks = area * bricksPerSqft;
  const cementBags = (area / 100) * 2;

  document.getElementById("brickResult").innerHTML =
    `<strong>${area} sqft ${wallType}" ওয়াল = ${totalBricks} টি ইট</strong><br>
     <small>প্লাস্টারে সিমেন্ট: ${cementBags.toFixed(2)} ব্যাগ (1:4)</small>`;
}

// ============ CONCRETE CALCULATOR ============
function calculateConcrete() {
  const volume = parseFloat(document.getElementById("concreteVolume").value);
  const ratio = document.getElementById("concreteRatio").value;
  if (isNaN(volume)) return;

  let cement, sand, aggregate;

  if (ratio === "1:2:4") {
    cement = volume * 0.17;
    sand = volume * 0.43;
    aggregate = volume * 0.86;
  } else if (ratio === "1:3:6") {
    cement = volume * 0.13;
    sand = volume * 0.65;
    aggregate = volume * 0.90;
  } else if (ratio === "1:1.5:3") {
    cement = volume * 0.23;
    sand = volume * 0.45;
    aggregate = volume * 0.68;
  }

  document.getElementById("concreteResult").innerHTML =
    `<strong>${volume} cft ঢালাই (${ratio}):</strong><br>
     সিমেন্ট: ${cement.toFixed(2)} ব্যাগ<br>
     বালু: ${sand.toFixed(2)} cft<br>
     খোয়া: ${aggregate.toFixed(2)} cft`;
}

// ============ MORTAR CALCULATOR ============
function calculateMortar() {
  const brickCount = parseFloat(document.getElementById("brickCount").value);
  if (isNaN(brickCount)) return;

  const mortarPerBrick = 0.11;
  const totalMortar = brickCount * mortarPerBrick;
  const water = totalMortar * 28.31; // liters

  document.getElementById("mortarResult").innerHTML =
    `<strong>${brickCount} টি ইটের জন্য খোয়া: ${totalMortar.toFixed(2)} cft</strong><br>
     <small>পানি: ~${Math.round(water)} লিটার</small>`;
}

// ============ COST CALCULATOR ============
function calculateCosts() {
  // Get prices
  const pricePerRodKg = parseFloat(document.getElementById("pricePerRodKg").value) || 0;
  const pricePerCementBag = parseFloat(document.getElementById("pricePerCementBag").value) || 0;
  const pricePerBrick = parseFloat(document.getElementById("pricePerBrick").value) || 0;

  // Retrieve previous results (from global state simulation)
  const rodWeightText = document.getElementById("rodResult").textContent || "";
  const brickCountText = document.getElementById("brickResult").textContent || "";
  const concreteResultText = document.getElementById("concreteResult").textContent || "";

  // Extract values using simple parsing
  const rodWeight = rodWeightText.includes("কেজি")
    ? parseFloat(rodWeightText.match(/[\d.]+(?=\s*কেজি)/)?.[0]) || 0
    : 0;

  const brickCount = brickCountText.includes("টি ইট")
    ? parseFloat(brickCountText.match(/[\d,]+(?=\s*টি ইট)/)?.[0]?.replace(/,/g, '')) || 0
    : 0;

  const cementBags = concreteResultText.includes("সিমেন্ট")
    ? parseFloat(concreteResultText.match(/[\d.]+(?=\s*ব্যাগ)/)?.[0]) || 0
    : 0;

  // Calculate costs
  const rodCost = rodWeight * pricePerRodKg;
  const cementCost = cementBags * pricePerCementBag;
  const brickCost = brickCount * pricePerBrick;
  const totalCost = rodCost + cementCost + brickCost;

  // Display result
  document.getElementById("costResult").innerHTML = `
    <strong>আনুমানিক মোট খরচ:</strong><br>
    রড: <strong>৳${rodCost.toFixed(2)}</strong> (${rodWeight.toFixed(2)} কেজি × ৳${pricePerRodKg})<br>
    সিমেন্ট: <strong>৳${cementCost.toFixed(2)}</strong> (${cementBags.toFixed(2)} ব্যাগ × ৳${pricePerCementBag})<br>
    ইট: <strong>৳${brickCost.toFixed(2)}</strong> (${brickCount} টি × ৳${pricePerBrick})<br>
    <strong style="color: var(--primary);">মোট: ৳${totalCost.toLocaleString('bn-BD', { maximumFractionDigits: 2 })}</strong>
  `;
}

// ============ DARK MODE TOGGLE ============
const htmlRoot = document.getElementById("html-root");
const darkModeToggle = document.getElementById("darkModeToggle");
const icon = darkModeToggle.querySelector("i");

// Load saved preference
const savedTheme = localStorage.getItem("theme") || "light";
htmlRoot.setAttribute("data-theme", savedTheme);
updateIcon(savedTheme);

function updateIcon(theme) {
  icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
  darkModeToggle.innerHTML = `<i class="${icon.className}"></i> ${theme === "dark" ? "লাইট মোড" : "ডার্ক মোড"}`;
}

darkModeToggle.addEventListener("click", () => {
  const current = htmlRoot.getAttribute("data-theme");
  const newTheme = current === "dark" ? "light" : "dark";
  htmlRoot.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateIcon(newTheme);
});
