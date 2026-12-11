import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { strona, TRENINGI } from "../src/index.js";

test("strona pokazuje każdy trening", () => {
  const html = strona(TRENINGI);
  assert.match(html, /2026-12-08 · bieg · 32 min/);
  assert.match(html, /2026-12-10 · rower · 55 min/);
});

test("punkt zdrowia odpowiada ok", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/zdrowie"));
  assert.equal(odpowiedz.status, 200);
  assert.equal(await odpowiedz.text(), "ok");
});

test("strona główna: lista z obejściem, 404 bez niego", async () => {
  const env = { OBEJSCIE: "sekret-testowy" };
  const z = await worker.fetch(new Request("https://przyklad.invalid/", { headers: { "x-obejscie": env.OBEJSCIE } }), env);
  assert.equal(z.status, 200);
  const html = await z.text();
  for (const t of TRENINGI) assert.ok(html.includes(`${t.data} · ${t.rodzaj} · ${t.minuty} min`));
  const bez = await worker.fetch(new Request("https://przyklad.invalid/"), env);
  assert.equal(bez.status, 404);
});
