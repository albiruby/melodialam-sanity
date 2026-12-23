import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * The editor's picks for the /terkini page — a singleton with the fixed id
 * `terkiniPage`.
 *
 * Order is the whole point: the first pick opens the page, the next five are
 * the numbered list. Drag to reorder. Left empty, the site shows the newest
 * content on its own, so nothing breaks when nobody has picked anything.
 */
export const terkiniPage = defineType({
  name: "terkiniPage",
  title: "Terkini: Pilihan Redaksi",
  description: "Pilihan redaksi untuk halaman Terkini.",
  type: "document",
  fields: [
    defineField({
      name: "picks",
      title: "Pilihan redaksi",
      type: "array",
      description:
        "Urutan teratas jadi berita pembuka, lima berikutnya jadi daftar bernomor. Kosong = situs menampilkan yang terbaru.",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          name: "pick",
          title: "Pilihan",
          type: "object",
          fields: [
            defineField({
              name: "item",
              title: "Konten",
              type: "reference",
              to: [{ type: "article" }, { type: "video" }, { type: "interview" }],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "hook",
              title: "Kalimat pancingan",
              type: "string",
              description:
                "Satu kalimat yang bikin pembaca penasaran. Kosong = memakai ringkasan konten.",
              validation: (rule) => rule.max(160),
            }),
          ],
          preview: {
            select: { title: "item.title", artist: "item.artist", subtitle: "hook" },
            prepare: ({ title, artist, subtitle }) => ({
              title: title ?? (artist ? `Bicara Melodi: ${artist}` : "(belum dipilih)"),
              subtitle,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Terkini: Pilihan Redaksi" }),
  },
});
