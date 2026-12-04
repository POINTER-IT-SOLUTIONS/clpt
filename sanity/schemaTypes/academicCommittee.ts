import { defineArrayMember, defineField, defineType } from "sanity";

const memberFields = [
  defineField({
    name: "sno",
    title: "S.No",
    type: "string",
  }),
  defineField({
    name: "name",
    title: "Name",
    type: "string",
    validation: (Rule) => Rule.required(),
  }),
  defineField({
    name: "designation",
    title: "Designation",
    type: "string",
  }),
  defineField({
    name: "mobile",
    title: "Mobile",
    type: "string",
  }),
];

export const academicCommittee = defineType({
  name: "academicCommittee",
  title: "Academic Committee",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first on the Academic Committees page.",
      initialValue: 10,
    }),
    defineField({
      name: "objectives",
      title: "Objectives",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "members",
      title: "Members",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "committeeMember",
          title: "Member",
          fields: memberFields,
        }),
      ],
    }),
    defineField({
      name: "squad",
      title: "Squad Members",
      type: "array",
      description: "Optional second roster. The Anti Ragging committee uses this for the squad.",
      of: [
        defineArrayMember({
          type: "object",
          name: "committeeSquadMember",
          title: "Squad Member",
          fields: memberFields,
        }),
      ],
    }),
    defineField({
      name: "documents",
      title: "Documents",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "committeeDocument",
          title: "Document",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "file",
              title: "File",
              type: "file",
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "string",
              description: "Used when a file is not uploaded. A site path such as /documents/... or a full URL both work.",
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "externalLinks",
      title: "External Links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "committeeExternalLink",
          title: "External Link",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (Rule) => Rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "slug.current",
    },
  },
});

export default academicCommittee;
