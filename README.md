# Mocks de ContextPack por agente

Referência de estrutura para os mocks de contexto do AI4SDLC. O exemplo do SoftwareArchitect contém uma projeção de `data` devolvido pelo cliente MCP do Danilo ao chamar `context.prepare_for_agent`. A origem é uma instância local da plataforma com o projeto de demonstração de pedidos.

## Estrutura

| Arquivo | Papel |
| --- | --- |
| [`src/software-architect/schema.ts`](src/software-architect/schema.ts) | Contrato Zod da fatia e tipo derivado por `z.infer`. |
| [`src/software-architect/mock.ts`](src/software-architect/mock.ts) | Constante tipada com os valores selecionados da captura. |
| [`src/software-architect/index.test.ts`](src/software-architect/index.test.ts) | Casos de mock válido, entrada mínima e rejeição de entradas incompatíveis. |

## Execução

Use Node.js 24 e rode:

```bash
npm ci
npm run typecheck
npm test
```

## Padrão para outro agente

1. A partir da matriz, selecione os campos de `result.data`, preservando os nomes e os tipos do fornecedor. Registre em comentário a origem e qualquer projeção.
2. Exporte `Contexto<Agente>Schema`, o tipo `Contexto<Agente>` e a constante tipada `CONTEXTO_MOCK_<AGENTE>`. Use listas vazias quando a plataforma devolver listas vazias.
3. Inclua uma amostra opcional preenchida e um aviso no exemplo. Teste o mock, o mínimo válido e a falta de cada campo obrigatório.
4. Ao transportar para o framework, reúna schema, tipo e constante no fim do `index.ts` do agente. Coloque os testes no `index.test.ts` existente ou ao lado do agente.

O campo `testingConventions` é uma lista de convenções retornada no ContextPack. `checklists` também é uma lista, fornecida por `get_baseline_context`, e aparece na matriz como uma consulta complementar.

## Referências

- [Issue #536 · SoftwareArchitect](https://github.com/CEIA-PDC2-ESIA/ai-4sdlc-platform/issues/536)
- [Schema oficial em `2b1275d`](https://github.com/CEIA-PDC2-ESIA/sdlc-context-platform/blob/2b1275d/src/domain/context/schemas.ts)
- [Cliente usado na captura em `680aa98`](https://github.com/CEIA-PDC2-ESIA/context-platform-mcp-client/tree/680aa98)
