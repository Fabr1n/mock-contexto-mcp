import { describe, expect, it } from "vitest";
import { CONTEXTO_MOCK_SOFTWARE_ARCHITECT } from "./mock.js";
import { ContextoSoftwareArchitectSchema } from "./schema.js";

describe("contexto da plataforma — fatia do SoftwareArchitect", () => {
  const minimo = {
    governingPatterns: [],
    freshness: { status: "unknown" },
  };

  it("aceita o mock conforme o contrato", () => {
    expect(ContextoSoftwareArchitectSchema.parse(CONTEXTO_MOCK_SOFTWARE_ARCHITECT)).toEqual(
      CONTEXTO_MOCK_SOFTWARE_ARCHITECT,
    );
    expect(CONTEXTO_MOCK_SOFTWARE_ARCHITECT.testingConventions?.length).toBeGreaterThan(0);
    expect(CONTEXTO_MOCK_SOFTWARE_ARCHITECT.warnings?.length).toBeGreaterThan(0);
  });

  it("aceita somente os campos obrigatórios, inclusive governança vazia", () => {
    expect(ContextoSoftwareArchitectSchema.parse(minimo)).toEqual(minimo);
  });

  it("rejeita ausência de campo obrigatório ou formato incompatível", () => {
    for (const entrada of [
      {},
      { freshness: minimo.freshness },
      { governingPatterns: minimo.governingPatterns },
      { ...minimo, freshness: { status: "outdated" } },
      { ...minimo, testingConventions: ["Unit tests"] },
    ]) {
      expect(ContextoSoftwareArchitectSchema.safeParse(entrada).success).toBe(false);
    }
  });
});
