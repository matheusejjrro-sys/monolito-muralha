# monolito-muralha
Ferramenta leve e open-source para carteira de longo prazo (50+ anos) na B3 — Método Monólito.
# MONÓLITO MURALHA `v0.1 Beta`

> Ferramenta open-source, ultra-leve (< 100 KB), sem anúncios e *offline-first* para acompanhamento de carteira previdenciária de **longo prazo (50+ anos)** na B3, baseada no **Método Monólito**.

![Status](https://img.shields.io/badge/status-0.1%20Beta-D4AF37?style=flat-square&labelColor=050505)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-2ecc71?style=flat-square&labelColor=050505)
![Hospedagem](https://img.shields.io/badge/host-GitHub%20Pages-050505?style=flat-square&labelColor=D4AF37)

---

## 🎯 Por que este projeto existe?

Plataformas tradicionais são cheias de anúncios, notícias de curto prazo e centenas de ativos que não servem para quem busca sobrevivência e juros compostos em 50+ anos.

O **Monólito Muralha** foca **somente no essencial**:
- **Zero ruído:** Apenas os 4 pilares da carteira + suas substitutas oficiais.
- **Radar cirúrgico:** Monitoramento automático de notícias com filtro anti-ruído e **Alerta Vermelho** para casos graves (fraude, corrupção ou perda estrutural).
- **100% Privado:** Não exige login nem banco de dados. A carteira de cada usuário fica salva apenas no próprio aparelho (`localStorage`).
- **Extremamente leve:** Hospedado no GitHub Pages com atualizações via GitHub Actions (`Python puro`).

---

## 🛡️ A Carteira Muralha (4 Pilares — 25% cada)

| Pilar | Ticker (Fracionário) | Papel | Substituta Oficial |
| :--- | :---: | :--- | :---: |
| **WEG** | `WEGE3` (`WEGE3F`) | Escudo Cambial e Industrial | `INTB3` |
| **Itaú Unibanco** | `ITUB3` (`ITUB3F`) | Escudo Financeiro | `B3SA3` |
| **Porto Seguro** | `PSSA3` (`PSSA3F`) | Escudo Defensivo / Seguros | `RADL3` |
| **Engie Brasil** | `EGIE3` (`EGIE3F`) | Escudo Contra Inflação | `EQTL3` |

---

## ⚙️ Como funciona (Arquitetura)

1. **Robô Diário (GitHub Actions + `scripts/fetch_b3.py`):**
   Busca cotações e notícias via RSS do Google News e salva tudo em um único arquivo `dados.json` minúsculo.
2. **Classificação de Alertas:**
   - 🟢 **Verde:** Operação normal.
   - 🟡 **Amarelo:** 1 menção suspeita encontrada (acompanhar).
   - 🔴 **Vermelho:** Múltiplas menções a fraude/investigação/risco estrutural — dispara notificação urgente (via `ntfy.sh`) para avaliar a **Regra de Expulsão**.
3. **Frontend (`index.html`, `styles.css`, `app.js`):**
   Interface minimalista *Obsidian & Gold* (`#050505` / `#D4AF37`), pronta para uso no celular e instalável como atalho/PWA.

---

## 🔒 Privacidade e Segurança

- **Dados de mercado (`dados.json`):** Públicos e iguais para todos.
- **Sua carteira (quantidade e Cofre Travado):** Armazenados **exclusivamente no seu navegador**. Nada é enviado para servidores externos ou para este repositório.
- **Backup:** Opção para exportar e importar os dados localmente.

---

## 🗺️ Roadmap

- [x] **v0.1 Beta:** Documentação base e arquitetura definida.
- [ ] **v0.2:** Upload dos arquivos do site (`index.html`, `styles.css`, `app.js`) e ativação do GitHub Pages.
- [ ] **v0.3:** Ativação do robô `fetch_b3.py` no GitHub Actions + alertas via `ntfy.sh`.
- [ ] **v0.4:** Backup protegido por senha (AES-GCM 256-bit) e suporte a PWA (*Service Worker*).
- [ ] **v1.0:** Ficha fundamentalista completa (ROE, ROIC, Dívida Líq./EBITDA, P/VP e Dividend Yield).

---

> ⚠️ **Aviso:** Este projeto tem fins exclusivamente educacionais e de organização pessoal. Não constitui recomendação de compra ou venda de ativos.
