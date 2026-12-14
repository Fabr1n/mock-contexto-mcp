import type { ContextoSoftwareArchitect } from "./schema.js";

// Captura de context.prepare_for_agent em 14/12/2026 com o cliente MCP (680aa98)
// e a plataforma (2b1275d) no projeto local de demonstração de pedidos.
// Seleção de itens de result.data com valores originais. Usado em testes offline.
export const CONTEXTO_MOCK_SOFTWARE_ARCHITECT: ContextoSoftwareArchitect = {
  governingPatterns: [
    {
      id: "entity-framework-migration-standard",
      title: "Entity Framework Migration Standard",
      category: "database",
      severity: "warning",
      mandatory: true,
      version: 1,
      rules: {
        standard: "entity-framework-migration-standard"
      },
      appliesToAgents: [
        "design_agent",
        "implementation_agent",
        "test_agent"
      ],
      provenanceRef: "pattern:entity-framework-migration-standard"
    }
  ],
  freshness: {
    status: "stale"
  },
  developmentConventions: [
    {
      id: "service-and-repository-standard",
      title: "Service and Repository Standard",
      convention: "Service and Repository Standard for the replaceable sample project.",
      provenanceRef: "pattern:service-and-repository-standard"
    }
  ],
  testingConventions: [
    {
      id: "test-coverage-standard",
      title: "Test Coverage Standard",
      convention: "Test Coverage Standard for the replaceable sample project.",
      provenanceRef: "pattern:test-coverage-standard"
    }
  ],
  securityConstraints: [],
  complianceConstraints: [],
  evidence: [
    {
      id: "80ba3121-1a24-4ce5-85a8-aa4fbc17d643",
      sourceType: "document_chunk",
      title: "testing.md",
      excerpt: "## Test Coverage\n- Keep regression tests under tests/ or __tests__ paths.",
      provenanceRef: "document_chunk:80ba3121-1a24-4ce5-85a8-aa4fbc17d643"
    },
    {
      id: "9bd75f2a-9d0c-46b6-8c1f-b4534cc873cd",
      sourceType: "document_chunk",
      title: "standards.md",
      excerpt: "## Database Migration Rule\n- Schema changes must include migration files.",
      provenanceRef: "document_chunk:9bd75f2a-9d0c-46b6-8c1f-b4534cc873cd"
    }
  ],
  warnings: [
    {
      code: "context_freshness_warning",
      message: "Repository indexing is stale; rebuild context before relying on this output.",
      blocking: false
    },
    {
      code: "context_freshness_warning",
      message: "Repository has no last_indexed_at timestamp.",
      blocking: false
    }
  ]
};
