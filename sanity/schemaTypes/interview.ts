import { defineField, defineType } from "sanity";

/**
 * A curated row on the Bicara Melodi index.
 *
 * This is not a mirror of the video catalogue — it is the editor's short list of
 * episodes worth putting on the front of the section. The video stats come from
 * the `video` document with the same `youtubeId` (or the catalogue behind it),
 * so nothing here has to be kept in sync by hand.
 *
 * No image field: the card uses the episode's YouTube thumbnail, which is
 * derived from `youtubeId` and therefore always matches the real video.
 */
export const interview = defineType({
  name: "interview",
  title: "Simak (Bicara Melodi)",
  description:
    "Episode untuk halaman Simak (/bicara-melodi), beranda, dan Terkini. Foto diambil dari thumbnail YouTube.",
  type: "document",
  fields: [
    defineField({
      name: "artist",
      title: "Nama musisi",
      type: "string",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "Huruf besar semua, mengikuti judul episode di YouTube.",
      validation: (rule) => rule.required().max(140),
    }),
    defineField({
      name: "youtubeId",
      title: "YouTube ID",
      type: "string",
      description: "Video episodenya. Thumbnail dan statistik diambil dari sini.",
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            typeof value === "string" && !/^[\w-]{11}$/.test(value.trim())
              ? "YouTube ID biasanya 11 karakter."
              : true,
          ),
    }),
    defineField({
      name: "caption",
      title: "Keterangan kecil",
      type: "string",
      description: 'Nomor episode dibaca dari sini, mis. "bicara melodi ep.37".',
    }),
    defineField({
      name: "publishedAt",
      title: "Tanggal tayang",
      type: "date",
      description:
        "Tanggal episode terbit di YouTube. Dipakai daftar terbaru di halaman Terkini.",
    }),
    defineField({
      name: "order",
      title: "Urutan tampil",
      type: "number",
      description: "Kecil ke besar, terbaru di 1. Artis teratas yang juga punya cerita dan sesi jadi sampul beranda.",
    }),
  ],
  orderings: [
    { title: "Urutan tampil", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Nama", name: "artistAsc", by: [{ field: "artist", direction: "asc" }] },
  ],
  preview: {
    select: { title: "artist", subtitle: "headline" },
  },
});
