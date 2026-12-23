const STORAGE_KEY = "monolito_muralha_v02";

const CATALOGO = [
  { ticker: "WEGE3", nome: "WEG S.A.", categoria: "Ação B3", cotacao: 52.00, justo: 55.00 },
  { ticker: "ITUB3", nome: "Itaú Unibanco", categoria: "Ação B3", cotacao: 32.80, justo: 38.50 },
  { ticker: "PSSA3", nome: "Porto Seguro", categoria: "Ação B3", cotacao: 40.20, justo: 46.00 },
  { ticker: "EGIE3", nome: "Engie Brasil", categoria: "Ação B3", cotacao: 41.50, justo: 45.00 },
  { ticker: "RADL3", nome: "Raia Drogasil", categoria: "Ação B3", cotacao: 21.00, justo: 23.00 },
  { ticker: "CPFE3", nome: "CPFL Energia", categoria: "Ação B3", cotacao: 34.00, justo: 39.00 },
  { ticker: "FLRY3", nome: "Fleury", categoria: "Ação B3", cotacao: 13.50, justo: 16.00 },
  { ticker: "SELIC", nome: "Tesouro Selic", categoria: "Pós-fixado", cotacao: 1.00, justo: 1.00 },
  { ticker: "CDB110", nome: "CDB 110% CDI (Liquidez)", categoria: "Pós-fixado", cotacao: 1.00, justo: 1.00 },
  { ticker: "PREFIX", nome: "Tesouro Prefixado", categoria: "Prefixado", cotacao: 1.00, justo: 1.00 },
  { ticker: "IPCA+", nome: "Tesouro IPCA+", categoria: "Tesouro IPCA+", cotacao: 1.00, justo: 1.00 }
];

let ativos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let selecionado = null;

function brl(v) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function abrirModal(somenteCofre = false) {
  document.getElementById("modal-bg").classList.add("open");
  document.getElementById("input-data").value = new Date().toISOString().split("T")[0];
  document.getElementById("check-cofre").checked = somenteCofre;
  document.getElementById("input-busca").value = "";
  document.getElementById("info-justo").style.display = "none";
  document.getElementById("sugestoes").style.display = "none";
  selecionado = null;
}

function fecharModal() {
  document.getElementById("modal-bg").classList.remove("open");
}

const inputBusca = document.getElementById("input-busca");
const boxSug = document.getElementById("sugestoes");
const infoJusto = document.getElementById("info-justo");

inputBusca.addEventListener("input", () => {
  const q = inputBusca.value.trim().toLowerCase();
  if (!q) { boxSug.style.display = "none"; return; }

  const achados = CATALOGO.filter(a =>
    a.ticker.toLowerCase().includes(q) || a.nome.toLowerCase().includes(q)
  );

  if (!achados.length) {
    boxSug.style.display = "none";
    return;
  }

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
    infoJusto.textContent = `Cotação: ${brl(a.cotacao)} | Valor Justo (Método): ${brl(a.justo)} (${margem >= 0 ? "+" : ""}${margem}%)`;
  } else {
    infoJusto.textContent = `${a.categoria} selecionado — base R$ 1,00 por cota.`;
  }
  infoJusto.style.display = "block";
}

function confirmarAdicao() {
  const ticker = selecionado ? selecionado.ticker : inputBusca.value.trim();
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

  ativos.push({ id: Date.now(), ticker, nome, categoria, data, qtd, preco, cofre });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ativos));
  fecharModal();
  renderizar();
}

function removerAtivo(id) {
  ativos = ativos.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ativos));
  renderizar();
}

function renderizar() {
  const total = ativos.reduce((s, a) => s + a.qtd * a.preco, 0);
  const cofre = ativos.filter(a => a.cofre).reduce((s, a) => s + a.qtd * a.preco, 0);

  document.getElementById("stat-total").textContent = brl(total);
  document.getElementById("stat-cofre").textContent = brl(cofre);
  document.getElementById("count-ativos").textContent = ativos.length;

  const lista = document.getElementById("lista-ativos");
  if (!ativos.length) {
    lista.innerHTML = `<p style="font-size:12px; color:#9CA3AF; text-align:center; padding:12px 0;">Nenhum ativo ainda. Toque em <strong>+ Adicionar Ativo / Cofre</strong>.</p>`;
  } else {
    lista.innerHTML = ativos.map(a => `
      <div class="ativo-item">
        <div class="ativo-nome">
          <strong>${a.ticker}</strong>
          <span>${a.nome} • ${a.data}</span>
        </div>
        <div class="ativo-val">
          <strong>${brl(a.qtd * a.preco)}</strong>
          <span>${a.qtd} × ${brl(a.preco)}</span>
        </div>
        <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
          <span class="badge ${a.cofre ? "cofre" : "verde"}">${a.cofre ? "COFRE" : "VERDE"}</span>
          <button onclick="removerAtivo(${a.id})" style="background:none;border:none;color:#9CA3AF;font-size:10px;cursor:pointer;">remover</button>
        </div>
      </div>
    `).join("");
  }

  desenharGrafico();
}

function desenharGrafico() {
  const svg = document.getElementById("chart-svg");
  const muralha = [100, 104, 103, 109, 114, 118, 124.8];
  const cdi     = [100, 101.8, 103.5, 105.4, 107.2, 109.1, 111.2];
  const ibov    = [100, 99, 102, 101, 105, 107, 109.4];

  const toPoints = (arr) => arr.map((v, i) => {
    const x = (i / (arr.length - 1)) * 350 + 5;
    const y = 110 - ((v - 96) / 34) * 100;
    return `${x},${y}`;
  }).join(" ");

  svg.innerHTML = `
    <polyline fill="none" stroke="#9CA3AF" stroke-width="1.5" stroke-dasharray="3,3" points="${toPoints(ibov)}" />
    <polyline fill="none" stroke="#38BDF8" stroke-width="1.6" points="${toPoints(cdi)}" />
    <polyline fill="none" stroke="#D4AF37" stroke-width="2.6" points="${toPoints(muralha)}" />
  `;
}

document.querySelectorAll(".period-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".period-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    desenharGrafico();
  });
});

function exportarBackup() {
  const blob = new Blob([JSON.stringify(ativos, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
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
    } catch {
      alert("Arquivo de backup inválido.");
    }
  };
  reader.readAsText(file);
}

renderizar();
