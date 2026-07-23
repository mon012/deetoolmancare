import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pages = [
  ["app/page.tsx", /Everyday tools/],
  ["app/adjustable-bulb-changer/page.tsx", /Change the bulb/],
  ["app/door-draft-stopper/page.tsx", /Choose the finish/],
  ["app/contactus/page.tsx", /Start a support request/],
  ["app/privacy/page.tsx", /Information Collection And Use/],
  ["app/terms/page.tsx", /Intellectual Property/],
];

test("every public page is present with its migrated content", async () => {
  for (const [path, expected] of pages) {
    const source = await readFile(new URL(`../${path}`, import.meta.url), "utf8");
    assert.match(source, expected, path);
    assert.doesNotMatch(source, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
  }
});

test("purchase and support destinations are present", async () => {
  const door = await readFile(new URL("../app/door-draft-stopper/page.tsx", import.meta.url), "utf8");
  for (const url of ["https://amzn.to/4fsWw4M", "https://amzn.to/3R26RwE", "https://amzn.to/4b6jCgp", "https://amzn.to/45ciK6n"]) assert.match(door, new RegExp(url.replaceAll("/", "\\/")));
  const bulb = await readFile(new URL("../app/adjustable-bulb-changer/page.tsx", import.meta.url), "utf8");
  assert.match(bulb, /https:\/\/amzn.to\/45ciK6n/);
  const contact = await readFile(new URL("../app/contactus/page.tsx", import.meta.url), "utf8");
  assert.match(contact, /a15cacdd-f857-4f78-8c08-a1141c5e3b81/);
  assert.match(contact, /cdn.deftform.com\/embed.js/);
});
