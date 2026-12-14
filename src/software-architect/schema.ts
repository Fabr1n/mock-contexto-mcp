import { z } from "zod";

const conventionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  convention: z.string().min(1),
  provenanceRef: z.string().min(1),
});

const constraintSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  rule: z.string().min(1),
  severity: z.string().min(1),
  provenanceRef: z.string().min(1),
  framework: z.string().min(1).optional(),
});

// Projeção de ContextPackV1Schema (sdlc-context-platform, 2b1275d).
export const ContextoSoftwareArchitectSchema = z.object({
  governingPatterns: z.array(
    z.object({
      id: z.string().min(1).max(160),
      title: z.string().min(1),
      category: z.string().min(1),
      severity: z.enum(["info", "warning", "error"]),
      mandatory: z.boolean(),
      version: z.number().int().nonnegative(),
      rules: z.record(z.string(), z.unknown()),
      appliesToAgents: z.array(z.string()),
      provenanceRef: z.string().min(1),
    }),
  ),
  freshness: z.object({ status: z.enum(["fresh", "stale", "incomplete", "unknown"]) }),
  developmentConventions: z.array(conventionSchema).optional(),
  testingConventions: z.array(conventionSchema).optional(),
  securityConstraints: z.array(constraintSchema).optional(),
  complianceConstraints: z.array(constraintSchema).optional(),
  evidence: z
    .array(
      z.object({
        id: z.string().min(1),
        sourceType: z.enum([
          "document_chunk",
          "code_chunk",
          "code_file",
          "pattern",
          "baseline",
          "repository",
          "adherence_finding",
        ]),
        title: z.string().min(1).optional(),
        path: z.string().min(1).optional(),
        excerpt: z.string().min(1).optional(),
        summary: z.string().min(1).optional(),
        provenanceRef: z.string().min(1),
      }),
    )
    .optional(),
  warnings: z
    .array(
      z.object({
        code: z.string().min(1),
        message: z.string().min(1),
        blocking: z.boolean(),
      }),
    )
    .optional(),
});

export type ContextoSoftwareArchitect = z.infer<typeof ContextoSoftwareArchitectSchema>;
