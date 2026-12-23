import { defineField, defineType } from "sanity";
import { ARTICLE_CATEGORY_VALUES, CATEGORY_LABELS } from "../../lib/taxonomy";

/**
 * An editorial article — the "Baca" page on the site. Lives in the public
 * `production` dataset, so reads need no token and can be served through the CDN.
 */
export const article = defineType({
  name: "article",
  title: "Baca (Cerita)",
  description:
    "Esai, liputan panggung, dan catatan redaksi. Tampil di halaman Baca (/stories), beranda, dan Terkini.",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul",
      type: "string",
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "Menjadi alamat URL: /stories/<slug>. Ganti setelah terbit akan mematikan URL lama.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Rubrik",
      type: "string",
      options: {
        list: ARTICLE_CATEGORY_VALUES.map((value) => ({ title: CATEGORY_LABELS[value], value })),
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Tanggal terbit",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Penulis",
      description:
        "Nama yang tampil di byline dan JSON-LD. Untuk tulisan tim, tulis nama desk redaksi (mis. Redaksi Melodi Alam).",
      type: "string",
      initialValue: "Redaksi Melodi Alam",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "mediaType",
      title: "Sumber",
      type: "string",
      description: "Post feed foto atau reel. Artikel foto didahulukan sebagai judul utama; artikel reel tampil dengan sampul utuh di bagian Cerita dari reel.",
      options: {
        list: [
          { title: "Foto — post feed", value: "foto" },
          { title: "Reel — video", value: "reel" },
        ],
        layout: "radio",
      },
      initialValue: "foto",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Ringkasan",
      description: "Muncul di bawah judul, di hasil pencarian Google, dan saat tautan dibagikan.",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: "note",
      hidden: true,
      title: "Catatan panel hover",
      description:
        "Teks di panel hijau saat kartu artikel di-hover (beranda & Stories). Kosongkan untuk memakai Ringkasan.",
      type: "text",
      rows: 2,
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: "image",
      title: "Sampul",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "imagePath",
      title: "Path gambar sementara",
      type: "string",
      description:
        "Untuk artikel yang belum punya sampul terunggah: path lokal seperti /photos/dsc09408.webp. Dipakai hanya kalau Sampul kosong — unggah Sampul untuk menggantinya.",
      hidden: ({ document }) => Boolean(document?.image),
    }),
    defineField({
      name: "body",
      title: "Isi",
      type: "array",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true } },
      ],
    }),
  ],
  orderings: [
    {
      title: "Terbaru",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "image" },
  },
});
