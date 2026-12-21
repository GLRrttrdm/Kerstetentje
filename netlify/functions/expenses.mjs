import { getStore } from "@netlify/blobs";

const PEOPLE = new Set(["joost","anita","tinne","marjanne","marijn","renske","bas","lieneke","henri","gerben","theo"]);
const okId = (id) => typeof id === "string" && /^[a-z0-9]{6,32}$/i.test(id);

export default async (req) => {
  const store = getStore({ name: "etentje", consistency: "strong" });

  if (req.method === "GET") {
    const { blobs } = await store.list({ prefix: "exp/" });
    const items = await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })));
    return Response.json(items.filter(Boolean), { headers: { "Cache-Control": "no-store" } });
  }

  if (req.method === "POST") {
    let b;
    try { b = await req.json(); } catch { return new Response("Ongeldige invoer", { status: 400 }); }
    const amt = Number(b.amt);
    if (!okId(b.id) || !PEOPLE.has(b.by) || !Number.isInteger(amt) || amt <= 0 || amt > 1000000) {
      return new Response("Ongeldige invoer", { status: 400 });
    }
    const item = { id: b.id, by: b.by, what: String(b.what || "").slice(0, 80), amt, t: Number(b.t) || Date.now() };
    await store.setJSON("exp/" + b.id, item);
    return Response.json(item);
  }

  if (req.method === "DELETE") {
    const id = new URL(req.url).searchParams.get("id");
    if (!okId(id)) return new Response("Ongeldig id", { status: 400 });
    await store.delete("exp/" + id);
    return new Response(null, { status: 204 });
  }

  return new Response("Niet toegestaan", { status: 405 });
};

export const config = { path: "/api/expenses" };
