import test from "node:test";
import assert from "node:assert/strict";
import { getPost, getPosts, toText } from "./wp.ts";

process.env.WORDPRESS_API_URL = "https://cms.test/graphql";
const reply = (body, status = 200) => {
  globalThis.fetch = async () => new Response(JSON.stringify(body), { status });
};

test("toText strips tags and decodes entities once", () => {
  assert.equal(toText("<p>It&#8217;s A &amp; B &hellip;</p>\n"), "It’s A & B …");
  assert.equal(toText("&amp;lt;"), "&lt;");
  assert.equal(toText(null), "");
});

test("unknown slug returns undefined", async () => {
  reply({ data: { posts: { nodes: [] } } });
  assert.equal(await getPost("nope"), undefined);
});

test("HTTP and GraphQL errors throw", async () => {
  reply({}, 500);
  await assert.rejects(getPosts(), /WordPress returned 500/);
  reply({ errors: [{ message: "bad query" }] });
  await assert.rejects(getPosts(), /bad query/);
});
