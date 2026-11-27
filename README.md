# Receitas da Casa — Site + PowerPoint + ZIP

Pacote completo gerado a partir da conversa "Design sobre bolo de laranja" no Claude.

## 📦 Conteúdo do ZIP

```
Receitas_da_Casa_COMPLETO.zip
├── Receitas_da_Casa.pptx      # Apresentação PowerPoint (12 slides)
├── README.md                   # Este arquivo
└── site/                       # Site completo para deploy
    ├── index.html              # HTML principal
    ├── styles.css              # CSS com design system + animações
    ├── app.js                  # JS interativo (modal, seleção, busca, tema)
    └── recipes.json            # Dados das 8 receitas
```

## 🍰 Receitas Incluídas

| # | Receita | Categoria | Status |
|---|---------|-----------|--------|
| 1 | 🍊 Bolo de Laranja com Suco | Bolos | ✅ Completa |
| 2 | 🥕 Bolo de Cenoura com Cobertura | Bolos | ✅ Completa |
| 3 | 🌽 Bolo de Fubá Cremoso | Bolos | ✅ Completa |
| 4 | 🍮 Pudim de Leite Condensado | Sobremesas | ✅ Completa |
| 5 | 🍫 Brigadeiro Tradicional | Sobremesas | ✅ Completa |
| 6 | 🧀 Pão de Queijo Mineiro | Lanches | ✅ Completa |
| 7 | 🍋 Limonada Suíça | Bebidas | ✅ Completa |
| 8 | 🍓 Milkshake de Morango | Bebidas | ✅ Completa |
| 9 | 🍫 Milkshake de Chocolate Belga | Bebidas | ✅ Completa |

> **Nota:** As receitas 2-6 eram "Em breve" no site original — aqui têm receitas completas com quantidades base para 8 porções (exceto milkshakes = 2 porções, limonada = 4, brigadeiro = 30 unidades, pão de queijo = 20 unidades).

## 🎨 Design System

- **Cores:** Laranja (#E85D04) · Marrom (#5D3A1A) · Creme (#F5E6D3)
- **Fontes:** Baloo 2 (display) + DM Sans (corpo) — Google Fonts
- **Espaçamento:** Escala 8px (8, 16, 24, 32, 48, 64, 96, 128)
- **Border-radius:** 8px / 16px / 24px / 9999px
- **Sombras:** 3 níveis (sm/md/lg) com rgba(93,58,26,α)

## ✨ Funcionalidades do Site

- **Hero animado:** Bolo sobe em camadas, cobertura escorre, fatia de laranja balança, copo desliza, bolinhas flutuam, faixa de texto corre
- **Grade responsiva:** 1/2/3/4 colunas conforme largura
- **Busca em tempo real** + **Filtro por categoria** (chips)
- **Seletor de porções** no modal (slider 2-24 porções, recalcula quantidades)
- **Checkbox de ingredientes** (marcar como comprado/pronto)
- **Seleção de receitas** para PowerPoint (barra inferior)
- **Tema claro/escuro** (persiste no localStorage)
- **Acessibilidade:** `prefers-reduced-motion`, foco visível, ARIA labels, navegação por teclado
- **Impressão otimizada** (CSS @media print)

## 🖥️ Como Rodar o Site Localmente

```bash
cd site/
python3 -m http.server 8000
# Abra http://localhost:8000
```

Ou simplesmente abra `index.html` no navegador (algumas features de fetch podem precisar de servidor).

## 📦 Deploy Rápido

| Plataforma | Comando |
|---|---|
| **Netlify Drop** | Arraste a pasta `site/` para https://app.netlify.com/drop |
| **Vercel** | `npx vercel site/` |
| **GitHub Pages** | Push pasta `site/` para branch `gh-pages` |
| **Firebase** | `firebase deploy --only hosting` (configure `site/` como public) |

## 🐍 Gerar PowerPoint + ZIP Novamente

```bash
# Requer: pip install python-pptx
python3 generate_package.py recipes.json
```

Saída: `output/Receitas_da_Casa.pptx` + `output/Receitas_da_Casa_COMPLETO.zip`

### Slides do PowerPoint (12 slides)

1. **Capa** — "Receitas da Casa" + badge
2. **Sumário** — Grid visual das 9 receitas
3-11. **Uma slide por receita** — Ingredientes (esq) + Modo de preparo (dir) + Dicas
12. **Princípios de Design** — Os 10 princípios do pôster do Bolo de Laranja
13. **Créditos** — Footer visual

## 📋 Origem

Gerado a partir da conversa **"Design sobre bolo de laranja"** no Claude (Sonnet 5.5):
- Pôster → Site de receitas "Receitas da Casa"
- Animações CSS (respeita `prefers-reduced-motion`)
- Cards interativos + seleção para PPTX
- Entrega em ZIP único

---

**Feito com carinho** 🍊 — Receitas da Casa