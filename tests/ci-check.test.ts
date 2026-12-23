import { expect, inject, test, vi } from "vitest";

const baseUrl = inject("baseUrl");

// Intentional errors to prove that CI blocks them. Removed before merging.

test("variável não usada", async () => {
  const unused = "never read";
  const response = await fetch(`${baseUrl}/`);

  expect(response.status).toBe(200);
});

test("mock", () => {
  const mock = vi.fn(() => 200);

  expect(mock()).toBe(200);
});

test("expect que nunca é executado", () => {
  const statuses: number[] = [];

  for (const status of statuses) {
    expect(status).toBe(200);
  }
});
