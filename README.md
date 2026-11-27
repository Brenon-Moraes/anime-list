# 🎌 AnimeList — Plataforma de Animes

Projeto desenvolvido em **React**, **TypeScript** e **Vite**, com foco em design responsivo **Mobile First**, **HTML Semântico**, componentização, gerenciamento de estado (`useState`) e consumo de dados externos assíncronos (`fetch` + `useEffect`).

---

## 🚀 Como Executar o Projeto Localmente

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Acesse no navegador:**
   Abra [http://localhost:5173/](http://localhost:5173/)

4. **Gerar build de produção (opcional):**
   ```bash
   npm run build
   ```

---

## 🌐 Fonte dos Dados (Fase 4 — Dados Externos)

* **Listagem Principal ("Top 5 Mais Assistidos"):**
  * **Origem:** Arquivo JSON externo localizado em [`public/animes.json`](./public/animes.json) (servido estaticamente em `/animes.json`), contendo dados reais extraídos do catálogo oficial [ANIQuim](https://www.aniquim.com.br/).
  * **Carregamento:** Realizado de forma assíncrona no [`src/App.tsx`](./src/App.tsx) utilizando a API nativa `fetch('/animes.json')` dentro do hook `useEffect`.
  * **Tipagem e Estados:** O estado que armazena os dados é tipado com `useState<RankingAnime[]>([])`, acompanhado pelos estados visuais de carregamento (`isLoading`) e tratamento de falha (`error`) com botão de nova tentativa.
* **Listagem Secundária ("Em Alta / Destaques da Semana"):**
  * **Origem:** Mantida como vetor local tipado (`trendingAnimes: TrendingAnime[]`) em [`src/data/animes.ts`](./src/data/animes.ts), preservando o funcionamento conjunto com as interações de `useState` da Fase 3 (sistema de favoritos, filtro por categoria, busca em tempo real e menu mobile).

---

## 📌 Documentação por Fase
* **Fase 4 (Dados Externos com `fetch` e `useEffect`):** 👉 **[DOCUMENTACAO_FASE4.md](./DOCUMENTACAO_FASE4.md)**
* **Fase 3 (Componentes, Dados e Estado):** 👉 **[DOCUMENTACAO_FASE3.md](./DOCUMENTACAO_FASE3.md)**
* **Fase 2 (Interface em JSX e CSS):** 👉 **[DOCUMENTACAO_FASE2.md](./DOCUMENTACAO_FASE2.md)**

---

## 🎨 Paleta de Cores e Responsividade (Mobile First)
* **Tema:** Dark Mode com variáveis CSS em `:root`.
* **Lista 1 ("Top 5 Mais Assistidos"):** Acentos e bordas em **Azul Elétrico** (`#3b82f6` / `#60a5fa`).
* **Lista 2 ("Em Alta / Destaques"):** Acentos e bordas em **Roxo Neon** (`#a855f7` / `#c084fc`).
* **Breakpoints:** Mobile (< 768px), Tablet (768px - 1023px) e Desktop (≥ 1024px).
