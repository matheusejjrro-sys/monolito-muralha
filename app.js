const STORAGE_KEY = "monolito_muralha_v1";

const CATALOGO = [
  { ticker: "WEGE3", nome: "WEG S.A.", categoria: "Ação B3", cotacao: 52.00, justo: 55.00, roe: "30%", roic: "26%", div: "-0,3x", pvp: "11,2", dy: "1,6%" },
  { ticker: "ITUB3", nome: "Itaú Unibanco", categoria: "Ação B3", cotacao: 32.80, justo: 38.50, roe: "22%", roic: "—", div: "—", pvp: "1,7", dy: "6,5%" },
  { ticker: "PSSA3", nome: "Porto Seguro", categoria: "Ação B3", cotacao: 40.20, justo: 46.00, roe: "19%", roic: "—", div: "—", pvp: "1,9", dy: "5,2%" },
  { ticker: "EGIE3", nome: "Engie Brasil", categoria: "Ação B3", cotacao: 41.50, justo: 45.00, roe: "29%", roic: "17%", div: "2,1x", pvp: "3,4", dy: "6,8%" },
  { ticker: "RADL3", nome: "Raia Drogasil", categoria: "Ação B3", cotacao: 21.00, justo: 23.00, roe: "20%", roic: "16%", div: "1,2x", pvp: "5,6", dy: "1,5%" },
  { ticker: "CPFE3", nome: "CPFL Energia", categoria: "Ação B3", cotacao: 34.00, justo: 39.00, roe: "28%", roic: "15%", div: "2,0x", pvp: "2,1", dy: "7,4%" },
  { ticker: "SELIC", nome: "Tesouro Selic", categoria: "Pós-fixado", cotacao: 1.00, justo: 1.00, roe: "—", roic: "—", div: "—", pvp: "—", dy: "Selic" },
  { ticker: "CDB110", nome: "CDB 110% CDI", categoria: "Pós-fixado", cotacao: 1.00, justo: 1.00, roe: "—", roic: "—", div: "—", pvp: "—", dy: "110% CDI" },
  { ticker: "PREFIX", nome: "Tesouro Prefixado", categoria: "Prefixado", cotacao: 1.00, justo: 1.00, roe: "—", roic: "—", div: "—", pvp: "—", dy: "12,5%" },
  { ticker: "IPCA+", nome: "Tesouro IPCA+", categoria: "Tesouro IPCA+", cotacao: 1.00, justo: 1.00, roe: "—", roic: "—", div: "—", pvp: "—", dy: "IPCA+6,2%" }
];

const SERIES = {
  "1M":  { labels: ["S1","S2","S3","S4"], muralha: [100,101.2,102.1,103.4], cdi: [100,100.3,100.6,100.9], selic: [100,100.3,100.55,100.85], ibov: [100,99.4,100.2,101.0] },
  "6M":  { labels: ["M1","M2","M3","M4","M5","M6"], muralha: [100,102,101.5,105,108,112.4], cdi: [100,100.9,101.8,102.7,103.6,104.5], selic: [100,100.85,101.7,102.6,103.5,104.4], ibov: [100,99,101,102.5,101.8,104.2] },
  "1A":  { labels: ["J","M","M","J","S","N","D"], muralha: [100,104,103,109,114,118,124.8], cdi: [100,101.8,103.5,105.4,107.2,109.1,111.2], selic: [100,101.7,103.4,105.2,107.0,108.9,111.1], ibov: [100,99,102,101,105,107,109.4] },
  "5A":  { labels: ["2022","2023","2024","2025","2026"], muralha: [100,118,142,169,204], cdi: [100,113,126,140,156], selic: [100,112.8,125.6,139.4,155], ibov: [100,106,119,125,138] },
  "MAX": { labels: ["2020","2021","2022","2023","2024","2025","2026"], muralha: [100,122,135,162,195,232,278], cdi: [100,105,118,133,149,166,184], selic: [100,104.8,117.5,132.2,148,165,183], ibov: [100,111,108,124,132,140,154] }
};

let ativos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
if (!ativos) {
  ativos = [
    { id: 1, ticker: "WEGE3", nome: "WEG S.A.", categoria: "Ação B3", data: "2026-01-10", qtd: 20, preco: 52.00, cofre: false, roe: "30%", roic: "26%", div: "-0,3x", pvp: "11,2", dy: "1,6%" },
    { id: 2, ticker: "ITUB3", nome: "Itaú Unibanco", categoria: "Ação B3", data: "2026-02-05", qtd: 30, preco: 32.80, cofre: false, roe: "22%", roic: "—", div: "—", pvp: "1,7", dy: "6,5%" },
    { id: 3, ticker: "SELIC", nome: "Tesouro Selic", categoria: "Pós-fixado", data: "2026-03-01", qtd: 1240, preco: 1.00, cofre: true, roe: "—", roic: "—", div: "—", pvp: "—", dy: "Selic" }
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ativos));
}

let selecionado = null;
let periodoAtual = "1A";

function brl(v) {
  return Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function trocarAba(btn) {
  document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".tab-view").forEach(v => v.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById(btn.dataset.tab).classList.add("active");
}

function abrirModal(somenteCofre = false) {
  document.getElementById("modal-bg").classList.add("open");
  document.getElementById("modal-title").textContent = somenteCofre ? "+ Aporte no Cofre" : "+ Adicionar Ativo";
  document.getElementById("input-data").value = new Date().toISOString().split("T")[0];
  document.getElementById("check-cofre").checked = somenteCofre;
  document.getElementById("input-busca").value = "";
  document.getElementById("input-qtd").value = "";
  document.getElementById("input-preco").value = "";
  document.getElementById("info-justo").style.display = "none";
  document.getElementById("sugestoes").style.display = "none";
  selecionado = null;
}
function fecharModal() { document.getElementById("modal-bg").classList.remove("open"); }
function abrirBackup() { document.getElementById("backup-bg").classList.add("open"); }
function fecharBackup() { document.getElementById("backup-bg").classList.remove("open"); }

const inputBusca = document.getElementById("input-busca");
const boxSug = document.getElementById("sugestoes");
const infoJusto = document.getElementById("info-justo");

inputBusca.addEventListener("input", () => {
  const q = inputBusca.value.trim().toLowerCase();
  if (!q) { boxSug.style.display = "none"; return; }
  const achados = CATALOGO.filter(a => a.ticker.toLowerCase().includes(q) || a.nome.toLowerCase().includes(q));
  if (!achados.length) { boxSug.style.display = "none"; return; }
  boxSug.innerHTML = achados.map(a => `
    <div class="sug-item" onclick='escolherAtivo(${JSON.stringify(a)})'>
      <span><strong>${a.ticker}</strong> — ${a.nome}</span>
      <span class="gold">${a.categoria}</span>
    </div>
  `).join("");
  boxSug.style.display = "block";
});

function escolherAtivo(a) {
  selecionado = a;
  inputBusca.value = `${a.ticker} — ${a.nome}`;
  document.getElementById("input-categoria").value = a.categoria;
  document.getElementById("input-preco").value = a.justo.toFixed(2);
  boxSug.style.display = "none";
  if (a.categoria === "Ação B3") {
    const margem = (((a.justo - a.cotacao) / a.cotacao) * 100).toFixed(1);
    infoJusto.textContent = `Cotação: ${brl(a.cotacao)} • Valor Justo (Método): ${brl(a.justo)} (${margem >= 0 ? "+" : ""}${margem}%)`;
  } else {
    infoJusto.textContent = `${a.categoria} selecionado — base R$ 1,00 por cota.`;
  }
  infoJusto.style.display = "block";
}

function confirmarAdicao() {
  const ticker = selecionado ? selecionado.ticker : inputBusca.value.trim().toUpperCase();
  const nome = selecionado ? selecionado.nome : ticker;
  const categoria = document.getElementById("input-categoria").value;
  const data = document.getElementById("input-data").value;
  const qtd = parseFloat(document.getElementById("input-qtd").value) || 0;
  const preco = parseFloat(document.getElementById("input-preco").value) || 1;
  const cofre = document.getElementById("check-cofre").checked;

  if (!ticker || qtd <= 0 || !data) {
    alert("Preencha o ativo, a quantidade/valor e a data.");
    return;
  }

  ativos.push({
    id: Date.now(), ticker, nome, categoria, data, qtd, preco, cofre,
    roe: selecionado?.roe || "—", roic: selecionado?.roic || "—",
    div: selecionado?.div || "—", pvp: selecionado?.pvp || "—", dy: selecionado?.dy || "—"
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ativos));
  fecharModal();
  renderizar();
}

function removerAtivo(id, e) {
  e.stopPropagation();
  ativos = ativos.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ativos));
  renderizar();
}

function sparkSVG(cor) {
  return `<svg class="spark" viewBox="0 0 56 24">
    <polyline fill="none" stroke="${cor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
      points="2,18 12,15 22,16 32,10 44,12 54,4" />
  </svg>`;
}

function criarCardAtivo(a) {
  const valor = a.qtd * a.preco;
  const corSpark = a.cofre ? "#D4AF37" : "#22C55E";
  return `
    <div class="asset-card" onclick="this.classList.toggle('open')">
      <div class="asset-main">
        <div class="avatar">${a.ticker.slice(0, 4)}</div>
        <div class="asset-info">
          <strong>${a.ticker}</strong>
          <span>${a.nome} • ${a.data}</span>
        </div>
        ${sparkSVG(corSpark)}
        <div class="asset-right">
          <strong class="tabular">${brl(valor)}</strong>
          <span class="badge ${a.cofre ? "cofre" : "verde"}">${a.cofre ? "COFRE" : "VERDE"}</span>
        </div>
      </div>
      <div class="asset-details">
        <div class="kpi-grid tabular">
          <div class="kpi"><span>ROE</span><strong>${a.roe}</strong></div>
          <div class="kpi"><span>ROIC</span><strong>${a.roic}</strong></div>
          <div class="kpi"><span>Dív/EB.</span><strong>${a.div}</strong></div>
          <div class="kpi"><span>P/VP</span><strong>${a.pvp}</strong></div>
          <div class="kpi"><span>DY</span><strong>${a.dy}</strong></div>
        </div>
        <div class="detail-actions">
          <span>${a.qtd} × ${brl(a.preco)} • ${a.categoria}</span>
          <button class="btn-del" onclick="removerAtivo(${a.id}, event)">Remover</button>
        </div>
      </div>
    </div>
  `;
}

function renderizar() {
  const total = ativos.reduce((s, a) => s + a.qtd * a.preco, 0);
  const cofre = ativos.filter(a => a.cofre).reduce((s, a) => s + a.qtd * a.preco, 0);
  const acoes = total - cofre;

  document.getElementById("stat-total").textContent = brl(total);
  document.getElementById("stat-acoes").textContent = brl(acoes);
  document.getElementById("stat-cofre").textContent = brl(cofre);
  document.getElementById("cofre-total-view").textContent = brl(cofre);
  document.getElementById("stat-qtd").textContent = ativos.length;
  document.getElementById("count-ativos").textContent = ativos.length;

  const vazio = `<p style="font-size:12px; color:#94A3B8; text-align:center; padding:14px 0;">Nenhum ativo cadastrado ainda.</p>`;
  document.getElementById("lista-ativos").innerHTML = ativos.length ? ativos.map(criarCardAtivo).join("") : vazio;
  document.getElementById("lista-radar").innerHTML = ativos.filter(a => !a.cofre).length ? ativos.filter(a => !a.cofre).map(criarCardAtivo).join("") : vazio;
  document.getElementById("lista-cofre").innerHTML = ativos.filter(a => a.cofre).length ? ativos.filter(a => a.cofre).map(criarCardAtivo).join("") : vazio;

  desenharGrafico(periodoAtual);
}

function desenharGrafico(p) {
  const d = SERIES[p];
  const svg = document.getElementById("chart-svg");
  const tip = document.getElementById("chart-tooltip");
  const all = [...d.muralha, ...d.cdi, ...d.selic, ...d.ibov];
  const min = Math.min(...all) - 1;
  const max = Math.max(...all) + 2;

  const pts = (arr) => arr.map((v, i) => {
    const x = (i / (arr.length - 1)) * 348 + 6;
    const y = 128 - ((v - min) / (max - min)) * 112;
    return [x, y];
  });

  const toLine = (arr) => pts(arr).map(c => c.join(",")).join(" ");
  const mp = pts(d.muralha);
  const area = `${mp[0][0]},132 ${toLine(d.muralha)} ${mp[mp.length - 1][0]},132`;

  svg.innerHTML = `
    <defs>
      <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.32" />
        <stop offset="100%" stop-color="#D4AF37" stop-opacity="0" />
      </linearGradient>
    </defs>
    <line x1="0" y1="35" x2="360" y2="35" stroke="rgba(255,255,255,0.06)" />
    <line x1="0" y1="75" x2="360" y2="75" stroke="rgba(255,255,255,0.06)" />
    <line x1="0" y1="115" x2="360" y2="115" stroke="rgba(255,255,255,0.06)" />
    <polygon points="${area}" fill="url(#goldGrad)" />
    <polyline fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="3,3" points="${toLine(d.ibov)}" />
    <polyline fill="none" stroke="#10B981" stroke-width="1.3" points="${toLine(d.selic)}" />
    <polyline fill="none" stroke="#38BDF8" stroke-width="1.5" points="${toLine(d.cdi)}" />
    <polyline fill="none" stroke="#D4AF37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${toLine(d.muralha)}" />
  `;

  const gain = (d.muralha[d.muralha.length - 1] - 100).toFixed(1);
  document.getElementById("stat-rent").textContent = `+${gain}%`;

  svg.onmousemove = svg.ontouchmove = (ev) => {
    const rect = svg.getBoundingClientRect();
    const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (d.muralha.length - 1));
    tip.textContent = `${d.labels[idx]} • Muralha: ${(d.muralha[idx] - 100).toFixed(1)}% | CDI: ${(d.cdi[idx] - 100).toFixed(1)}%`;
    tip.style.opacity = "1";
  };
  svg.onmouseleave = svg.ontouchend = () => { tip.style.opacity = "0"; };
}

document.querySelectorAll(".pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    periodoAtual = btn.dataset.p;
    desenharGrafico(periodoAtual);
  });
});

function exportarBackup() {
  const blob = new Blob([JSON.stringify(ativos, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "monolito-muralha-backup.json";
  a.click();
}

function importarBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      ativos = JSON.parse(reader.result);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ativos));
      renderizar();
      fecharBackup();
    } catch { alert("Arquivo JSON inválido."); }
  };
  reader.readAsText(file);
}

renderizar();
