# MONÓLITO MURALHA `v0.1 Beta`

> Ferramenta open-source, ultra-leve (< 100 KB), sem anúncios e *offline-first* para acompanhamento de carteira previdenciária de **longo prazo (50+ anos)** na B3, baseada no **Método Monólito**.

![Status](https://img.shields.io/badge/status-0.1%20Beta-D4AF37?style=flat-square&labelColor=050505)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-2ecc71?style=flat-square&labelColor=050505)
![Hospedagem](https://img.shields.io/badge/host-GitHub%20Pages-050505?style=flat-square&labelColor=D4AF37)

---

## 🎯 Por que este projeto existe?

Plataformas tradicionais são cheias de anúncios, notícias de curto prazo e centenas de ativos que não servem para quem busca sobrevivência e juros compostos em 50+ anos.

O **Monólito Muralha** foca **somente no essencial**:
- **Zero ruído:** Apenas os 4 pilares da carteira e a alternativa oficial aprovada.
- **Radar cirúrgico:** Monitoramento automático de notícias com filtro anti-ruído e **Alerta Vermelho** para casos graves (fraude, corrupção ou perda estrutural).
- **100% Privado:** Não exige login nem banco de dados. A carteira de cada usuário fica salva apenas no próprio aparelho (`localStorage`).
- **Extremamente leve:** Hospedado no GitHub Pages com atualizações via GitHub Actions (`Python puro`).

---

## 🛡️ Carteiras Oficiais (4 Pilares — 25% cada)

| Pilar | Muralha Principal | Alternativa Oficial | Papel na Carteira |
| :--- | :---: | :---: | :--- |
| **1** | `WEGE3` (`WEGE3F`) | `WEGE3` (`WEGE3F`) | **Escudo Cambial e Industrial** (Pilar fixo) |
| **2** | `ITUB3` (`ITUB3F`) | `ITUB3` (`ITUB3F`) | **Escudo Financeiro** (Pilar fixo) |
| **3** | `PSSA3` (`PSSA3F`) | `RADL3` (`RADL3F`) | **Escudo Defensivo** (Seguros ou Saúde) |
| **4** | `EGIE3` (`EGIE3F`) | `CPFE3` (`CPFE3F`) | **Escudo Contra Inflação** (Energia) |

> **Regra de Substituição e Exposição Setorial:**
> - **WEG (`WEGE3`)** e **Itaú (`ITUB3`)** são pilares fixos das duas formações.
> - Para quem deseja **menor concentração no setor financeiro/bancário**, na Alternativa Oficial sai **`PSSA3`** (Porto Seguro) e entra **`RADL3`** (Raia Drogasil) — tendo **`FLRY3`** (Fleury) como reserva no setor de saúde.
> - No setor de energia, **`CPFE3`** (CPFL Energia) atua como alternativa oficial direta para **`EGIE3`** (Engie Brasil).

---

## ⚙️ Como funciona (Arquitetura)

1. **Robô Diário (GitHub Actions + `scripts/fetch_b3.py`):**
   Busca cotações e notícias via RSS do Google News das ações monitoradas e salva tudo em um único arquivo `dados.json` minúsculo.
2. **Classificação de Alertas:**
   - 🟢 **Verde:** Operação normal.
   - 🟡 **Amarelo:** 1 menção suspeita encontrada (acompanhar).
   - 🔴 **Vermelho:** Múltiplas menções a fraude, investigação ou risco estrutural — dispara notificação urgente (via `ntfy.sh`) para avaliar a **Regra de Expulsão**.
3. **Frontend (`index.html`, `styles.css`, `app.js`):**
   Interface minimalista *Obsidian & Gold* (`#050505` / `#D4AF37`), pronta para uso no celular e instalável como atalho/PWA.

---

## 🔒 Privacidade e Segurança

- **Dados de mercado (`dados.json`):** Públicos e iguais para todos.
- **Sua carteira (quantidade e Cofre Travado):** Armazenados **exclusivamente no seu navegador**. Nada é enviado para servidores externos ou para este repositório.
- **Backup:** Opção para exportar e importar os dados localmente (com proteção opcional por senha).

---

## 🗺️ Roadmap

- [x] **v0.1 Beta:** Documentação base e arquitetura definida.
- [ ] **v0.2:** Upload dos arquivos do site (`index.html`, `styles.css`, `app.js`) e ativação do GitHub Pages.
- [ ] **v0.3:** Ativação do robô `fetch_b3.py` no GitHub Actions + alertas via `ntfy.sh`.
- [ ] **v0.4:** Backup protegido por senha (AES-GCM 256-bit) e suporte a PWA (*Service Worker*).
- [ ] **v1.0:** Ficha fundamentalista completa (ROE, ROIC, Dívida Líq./EBITDA, P/VP e Dividend Yield).

---

> ⚠️ **Aviso:** Este projeto tem fins exclusivamente educacionais e de organização pessoal. Não constitui recomendação de compra ou venda de ativos.
