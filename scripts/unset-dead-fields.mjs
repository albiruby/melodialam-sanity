import { writeFileSync } from "node:fs";

import { getCliClient } from "sanity/cli";

/**
 * One-off cleanup after the five unused fields left the schema (23 Des 2026).
 *
 * Without it the Studio flags every document that still stores one of them as
 * having unknown fields. Lists and backs up by default; set UNSET=1 to write.
 *
 *   BACKUP=<file.json> npx sanity exec scripts/unset-dead-fields.mjs --with-user-token
 */
const FIELDS = {
  article: "note",
  video: "views",
  pillarPost: "likes",
  siteSettings: "cardCurtain",
  videosPage: "samsaraLinkLabel",
};

// "raw" so drafts are cleaned too, not only the published documents.
const client = getCliClient({ apiVersion: "2025-02-19" }).withConfig({ perspective: "raw" });

const filter = Object.entries(FIELDS)
  .map(([type, field]) => `_type == "${type}" && defined(${field})`)
  .join(" || ");
const docs = await client.fetch(
  `*[${filter}]{ _id, _type, ${Object.values(FIELDS).join(", ")} }`,
);

const drafts = docs.filter((doc) => doc._id.includes(".")).length;
const perType = {};
for (const doc of docs) perType[doc._type] = (perType[doc._type] ?? 0) + 1;
console.log(`${docs.length} dokumen (${drafts} draft/versi)`, perType);

if (process.env.BACKUP) {
  writeFileSync(process.env.BACKUP, JSON.stringify(docs, null, 2), { flag: "wx" });
  console.log(`cadangan: ${process.env.BACKUP}`);
}

if (process.env.UNSET === "1") {
  const transaction = client.transaction();
  for (const doc of docs) transaction.patch(doc._id, (patch) => patch.unset([FIELDS[doc._type]]));
  await transaction.commit();
  console.log(`dihapus; sisa: ${await client.fetch(`count(*[${filter}])`)}`);
}
