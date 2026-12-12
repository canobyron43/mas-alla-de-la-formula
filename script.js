const coefficient = 0.00385;
const nominalResistance = 100;

function resistanceAt(temp) {
  return nominalResistance * (1 + coefficient * temp);
}

function formatNumber(value) {
  return value.toFixed(2).replace(".", ",");
}

// Gráfico dibujado en Canvas: no requiere instalar librerías.
function drawChart() {
  const canvas = document.getElementById("mainChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const width = rect.width;
  const height = rect.height;
  const margin = { top: 18, right: 20, bottom: 42, left: 58 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;
  const xMin = 0, xMax = 100, yMin = 98, yMax = 142;
  const x = v => margin.left + (v - xMin) / (xMax - xMin) * plotW;
  const y = v => margin.top + (yMax - v) / (yMax - yMin) * plotH;

  ctx.clearRect(0, 0, width, height);
  ctx.font = "10px DM Sans, sans-serif";
  ctx.lineWidth = 1;
  for (let value = 100; value <= 140; value += 10) {
    const yy = y(value);
    ctx.strokeStyle = "#e9eff0";
    ctx.beginPath(); ctx.moveTo(margin.left, yy); ctx.lineTo(width - margin.right, yy); ctx.stroke();
    ctx.fillStyle = "#819198";
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText(value + " Ω", margin.left - 10, yy);
  }
  for (let value = 0; value <= 100; value += 20) {
    const xx = x(value);
    ctx.strokeStyle = "#f0f3f4";
    ctx.beginPath(); ctx.moveTo(xx, margin.top); ctx.lineTo(xx, height - margin.bottom); ctx.stroke();
    ctx.fillStyle = "#819198";
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText(value, xx, height - margin.bottom + 12);
  }

  const gradient = ctx.createLinearGradient(0, margin.top, 0, height - margin.bottom);
  gradient.addColorStop(0, "rgba(18,169,154,.20)");
  gradient.addColorStop(1, "rgba(18,169,154,0)");
  ctx.beginPath();
  for (let t = 0; t <= 100; t++) {
    const px = x(t), py = y(resistanceAt(t));
    if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.lineTo(x(100), height - margin.bottom);
  ctx.lineTo(x(0), height - margin.bottom);
  ctx.closePath(); ctx.fillStyle = gradient; ctx.fill();

  ctx.beginPath();
  for (let t = 0; t <= 100; t++) {
    const px = x(t), py = y(resistanceAt(t));
    if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = "#12a99a"; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.stroke();

  [0,20,40,60,80,100].forEach(t => {
    ctx.beginPath(); ctx.arc(x(t), y(resistanceAt(t)), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = "#12a99a"; ctx.lineWidth = 2; ctx.stroke();
  });
}

function populateTable() {
  const tbody = document.getElementById("dataRows");
  const temps = [0, 20, 40, 60, 80, 100];
  tbody.innerHTML = temps.map(t => {
    const r = resistanceAt(t);
    return `<tr><td>${t} °C</td><td>${formatNumber(r)} Ω</td><td>+${formatNumber(r - 100)} Ω</td></tr>`;
  }).join("");
}

function updateSimulator() {
  const slider = document.getElementById("tempRange");
  if (!slider) return;
  const t = Number(slider.value);
  const r = resistanceAt(t);
  document.getElementById("tempValue").textContent = `${t} °C`;
  document.getElementById("resultTemp").textContent = `${t} °C`;
  document.getElementById("resValue").textContent = formatNumber(r);
  document.getElementById("increaseValue").textContent = `+${formatNumber(r - 100)} Ω`;
  document.getElementById("progressBar").style.width = `${t}%`;
}

document.addEventListener("DOMContentLoaded", () => {
  populateTable();
  drawChart();
  updateSimulator();
  document.getElementById("tempRange").addEventListener("input", updateSimulator);
  window.addEventListener("resize", drawChart);
});
