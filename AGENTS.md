# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br), comunidade brasileira de tecnologia em que usuários publicam conteúdo, comentam e votam, implementado com agentes de IA. Na dúvida sobre como uma funcionalidade deve se comportar, o site original é a referência.

## Next.js

A versão instalada pode ser mais nova que o material de treino. Antes de usar uma API do Next, leia a documentação dessa versão em `node_modules/next/dist/docs/` (App Router em `01-app/`).

## Verificação

Uma mudança está verificada quando estes comandos passam:

```bash
npx next typegen && npx tsc --noEmit
npm run build
```

O `typegen` vem primeiro porque `LayoutProps` e `PageProps` são tipos globais, usados sem import e gerados em `.next/types`. Em um clone novo, o `tsc` sozinho falha por não encontrá-los.

## Testes

Toda rota, de página ou de API, precisa de um teste E2E em `tests/`, com o caminho espelhando a rota (por exemplo, `/api/v1/status` em `tests/api/v1/status.test.ts`). O teste faz requisições HTTP ao servidor de verdade, que acessa o banco de verdade: não use mocks do servidor nem do banco.

O `npm test` gera um build de produção, sobe o servidor e roda o Vitest. O banco local precisa estar no ar antes:

```bash
docker compose -f infra/compose.yaml up -d --wait
npm test
```

## Fluxo de trabalho

Siga o GitHub Flow: toda mudança entra na `main` por uma branch e um pull request.

1. Parta da `main` atualizada: `git switch main && git pull`, e só então `git switch -c <branch>`.
2. Abra o PR para a `main`.
3. Depois do merge, apague a branch remota e a local, e volte para a `main` atualizada. `gh pr merge --delete-branch` faz as duas exclusões.

## Convenções

- Interface em português do Brasil.
- Mensagens de commit em inglês, no imperativo.
- Dependências via npm.
