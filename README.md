# Vértice On — Growth Systems & AI

Landing page em **React** + **Vite** + **Tailwind CSS**.

## Setup

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Coloque os assets na pasta `public`:
   - Se você tiver uma pasta `assets` na raiz do projeto (com `logo.png`, etc.), copie para `public/`:
   ```bash
   cp -r assets public/
   ```
   - Assim a logo ficará em `public/assets/logo.png` e será servida em `/assets/logo.png`.

3. Rode o projeto:
   ```bash
   npm run dev
   ```

4. Build para produção:
   ```bash
   npm run build
   npm run preview
   ```

## Estrutura

- `src/App.jsx` — composição da página
- `src/components/` — Header, Hero, Problem, Solution, Services, HowItWorks, Diferenciais, Results, Offer, CTA, FAQ, Closing, Footer
- `src/hooks/` — useScrollHeader (header ao rolar), useReveal (animação ao entrar na viewport)
- `src/index.css` — diretivas Tailwind + classes de animação (reveal, FAQ)
- `tailwind.config.js` — cores e fontes do tema (bg-dark, accent, font-heading, etc.)

## Stack

- React 18
- Vite 6
- Tailwind CSS 3
