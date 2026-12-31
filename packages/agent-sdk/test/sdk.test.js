import test from "node:test";
import assert from "node:assert/strict";
import { createClient, SoroushTechCraftApiError } from "../src/index.js";

test("listPosts sends bounded GET request and returns JSON", async () => {
  let captured;
  const client = createClient({
    fetchImpl: async (url, options) => {
      captured = { url: String(url), options };
      return new Response(JSON.stringify([{ id: 10, slug: "python" }]), {
        status: 200, headers: { "content-type": "application/json", "X-WP-Total": "1" }
      });
    }
  });
  const result = await client.listPosts({ search: "Python", perPage: 5 });
  assert.equal(captured.options.method, "GET");
  assert.equal(new URL(captured.url).searchParams.get("search"), "Python");
  assert.equal(new URL(captured.url).searchParams.get("per_page"), "5");
  assert.equal(result.data[0].slug, "python");
});

test("non-2xx WordPress JSON errors become typed errors", async () => {
  const client = createClient({
    fetchImpl: async () => new Response(JSON.stringify({
      code: "rest_post_invalid_id", message: "Invalid post ID.", data: { status: 404 }
    }), { status: 404, headers: { "content-type": "application/json" } })
  });
  await assert.rejects(() => client.getPost(999999), error => {
    assert.ok(error instanceof SoroushTechCraftApiError);
    assert.equal(error.status, 404);
    assert.equal(error.code, "rest_post_invalid_id");
    return true;
  });
});

test("invalid IDs are rejected before network access", async () => {
  let called = false;
  const client = createClient({ fetchImpl: async () => { called = true; } });
  await assert.rejects(() => client.getPost(0), TypeError);
  assert.equal(called, false);
});
