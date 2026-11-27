# 📖 Guia Completo da Fase 4 — Dados Externos (Explicado do Zero)

Este documento explica **tudo o que foi feito na Fase 4** do projeto **AnimeList** em linguagem simples e com analogias do dia a dia, além dos termos técnicos exatos para sua apresentação.

---

## 🧩 1. O que mudou da Fase 3 para a Fase 4?

* **Na Fase 3:** As duas listas de animes (*Em Alta* e *Top 5 Mais Assistidos*) moravam dentro do código do projeto, no arquivo `src/data/animes.ts`. Era como se um restaurante já tivesse o cardápio impresso fixo dentro da cozinha.
* **Na Fase 4:** A nossa **listagem principal (*Top 5 Mais Assistidos*)** passou a vir de uma **fonte externa** — o arquivo [`public/animes.json`](./public/animes.json). Agora, quando o site abre, ele faz um pedido (`fetch`) para buscar esses dados fora do código React, mostra um aviso de **"Carregando..."** enquanto espera e, se algo der errado, mostra uma tela amigável de **"Erro"** com botão para tentar de novo!
* Enquanto isso, a **listagem secundária (*Em Alta*)** continua guardada no vetor local em [`src/data/animes.ts`](./src/data/animes.ts), exatamente como pedido nas orientações da Fase 4.

---

## 🏗️ 2. Os 4 Conceitos Novos da Fase 4 (Com Analogias)

### A. O que é o arquivo JSON em `public/animes.json`?
**JSON** (*JavaScript Object Notation*) é o formato universal que sites e servidores da internet usam para trocar informações.
Colocar o arquivo `animes.json` dentro da pasta `public/` faz com que ele funcione como um **servidor externo**: o navegador precisa acessar o endereço `/animes.json` pela rede para baixar a lista de animes.

### B. O que é o `fetch`?
Pense no `fetch('/animes.json')` como um **motoboy / entregador**.
Quando a página abre, o React chama o `fetch` e diz:
> *"Vá até o endereço `/animes.json`, pegue a lista dos 5 animes mais assistidos e traga para mim!"*

Como essa viagem leva uma fração de segundo (ou mais, se a internet estiver lenta), usamos `async / await` para esperar o entregador voltar com o pacote e transformá-lo em dados que o React entende (`await response.json()`).

### C. O que é o `useEffect`?
Se colocássemos o `fetch` solto no meio do código, toda vez que você clicasse em um botão o site mandaria o entregador buscar a lista de novo sem parar (criando um loop infinito).
O **`useEffect(() => { fetchRankingAnimes() }, [])`** funciona como um **gatilho automático de abertura**:
> *"Execute essa busca **apenas uma única vez**, no exato momento em que a página acabar de abrir na tela!"*
(Quem garante que rode só uma vez ao abrir é aquele par de colchetes vazios `[]` no final).

### D. Por que temos 3 estados (`rankingAnimes`, `isLoading` e `error`)?
Quando pedimos uma entrega pela internet, existem 3 momentos possíveis:
1. **`isLoading` (Carregando = `true` / `false`):** O pedido acabou de sair e ainda está a caminho. Enquanto `isLoading` é `true`, mostramos na tela uma animação giratória (*spinner*) e a frase *"Carregando lista de animes..."*.
2. **`rankingAnimes` (Dados chegaram com sucesso):** O entregador chegou! Guardamos a lista dentro de `useState<RankingAnime[]>([])` (tipado com `RankingAnime[]`) e desenhamos os 5 cartões na tela.
3. **`error` (Deu algum problema no caminho):** Se o arquivo não existir ou a internet cair, o bloco `catch` captura o problema, guarda a mensagem dentro do estado `error` e mostra um quadro vermelho amigável com o botão **"Tentar Novamente"**.

---

## 🧪 3. Como Demonstrar o "Carregando" e o "Erro" no Vídeo para o Professor?

Durante a gravação do vídeo, o professor vai querer ver o estado de **Carregando** e o estado de **Erro** funcionando. Veja como é fácil mostrar:

1. **Para mostrar o Estado de Erro ao vivo:**
   * No arquivo [`src/App.tsx`](./src/App.tsx), na linha 30, onde está:
     `const response = await fetch('/animes.json')`
   * Se você mudar temporariamente o nome para um arquivo que não existe, como `fetch('/animes-erro.json')` e salvar, o site imediatamente exibe o quadro vermelho: **"Não foi possível carregar o Top 5"** com o botão **"Tentar Novamente"**!
   * Depois é só voltar para `fetch('/animes.json')` e clicar em **"Tentar Novamente"** que a lista carrega na hora!

---

## 🗂️ 4. Onde está cada requisito no código?

| Requisito da Fase 4 | Onde encontrar no projeto |
| :--- | :--- |
| **Fonte externa JSON** | [`public/animes.json`](./public/animes.json) |
| **`fetch` dentro de `useEffect`** | [`src/App.tsx`](./src/App.tsx) (linhas 25 a 52) |
| **Estado dos dados externos tipado** | [`src/App.tsx`](./src/App.tsx) (`useState<RankingAnime[]>([])` na linha 14) |
| **Estados de carregando e erro** | [`src/App.tsx`](./src/App.tsx) (linhas 15 e 16) e renderizados em [`src/components/RankingList.tsx`](./src/components/RankingList.tsx) (linhas 62 a 80) |
| **Estilos CSS de loading e erro** | [`src/App.css`](./src/App.css) (classes `.status-box`, `.loading-state`, `.loading-spinner`, `.error-state`, `.btn-retry`) |
| **Listagem secundária em vetor local** | [`src/data/animes.ts`](./src/data/animes.ts) (`trendingAnimes`) |
| **Interações com `useState` da Fase 3** | Favoritos, filtro por categoria, busca em tempo real e menu mobile funcionando com as duas listas |
| **`README.md` atualizado** | [`README.md`](./README.md) (com `npm install`, `npm run dev` e explicação da fonte dos dados) |
