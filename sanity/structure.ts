import type { StructureBuilder } from "sanity/structure";

/**
 * Structures for the two workspaces.
 *
 * The only real job here is pinning the singletons: they must open directly,
 * and they must not appear in a list where an editor could create a second
 * one. Everything else is the default document-type list.
 */

/** Singletons: one fixed document each, opened directly. */
const SINGLETONS = ["terkiniPage", "videosPage", "siteSettings"];

/** The sidebar follows the website's menu; `null` draws a divider. */
const ORDER = [
  "terkiniPage",
  null,
  "article",
  null,
  "video",
  "playlist",
  "videosPage",
  null,
  "interview",
  null,
  "pillarPost",
  null,
  "siteSettings",
];

export const contentStructure = (S: StructureBuilder) => {
  const all = S.documentTypeListItems();

  const items = ORDER.map((name) => {
    if (!name) return S.divider();
    const listed = all.find((item) => item.getId() === name)!;
    if (!SINGLETONS.includes(name)) return listed;
    return S.listItem()
      .title(listed.getTitle()!)
      .id(name)
      .child(S.document().schemaType(name).documentId(name));
  });

  // A type added to the schema but not listed above must still be reachable.
  const rest = all.filter((item) => !ORDER.includes(item.getId()!));

  return S.list()
    .title("Konten")
    .items([...items, ...rest]);
};

export const submissionsStructure = (S: StructureBuilder) =>
  S.list().title("Submit Karya").items(S.documentTypeListItems());
