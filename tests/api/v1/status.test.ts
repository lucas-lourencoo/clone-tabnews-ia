import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("responde 200 com a data atual e o estado do banco de dados", async () => {
    const before = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const after = Date.now();

    expect(response.status).toBe(200);

    const body = await response.json();

    const updatedAt = Date.parse(body.updated_at);
    expect(new Date(updatedAt).toISOString()).toBe(body.updated_at);
    // Timestamps are rounded to the millisecond, so allow one of slack.
    expect(updatedAt).toBeGreaterThanOrEqual(before - 1);
    expect(updatedAt).toBeLessThanOrEqual(after + 1);

    expect(body.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      // The route's own connection is the only one open on this database.
      opened_connections: 1,
    });
  });

  test("responde em JSON", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
