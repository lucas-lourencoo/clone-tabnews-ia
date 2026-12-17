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

## Convenções

- Interface em português do Brasil.
- Mensagens de commit em inglês, no imperativo.
- Dependências via npm.
