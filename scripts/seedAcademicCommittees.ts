import { createClient } from "@sanity/client";
import dotenv from "dotenv";
import { academicCommittees } from "../src/data/committees";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const token = process.env.SANITY_WRITE_TOKEN || process.env.SANITY_API_TOKEN;

if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET || !token) {
  console.error("Missing Sanity project id, dataset, or write token.");
  process.exit(1);
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: false,
  token,
  apiVersion: "2024-03-01",
});

function withKeys<T extends object>(items: T[] | undefined, prefix: string) {
  return (items ?? []).map((item, index) => ({
    _key: `${prefix}-${index + 1}`,
    ...item,
  }));
}

async function main() {
  const existing = await client.fetch<number>(`count(*[_type == "academicCommittee"])`);
  if (existing > 0) {
    console.log(`Skipping seed: ${existing} academic committees already exist.`);
    return;
  }

  for (const [index, committee] of academicCommittees.entries()) {
    await client.create({
      _type: "academicCommittee",
      title: committee.title,
      slug: { _type: "slug", current: committee.id },
      order: index + 1,
      objectives: committee.objectives,
      members: withKeys(committee.members, "member"),
      squad: withKeys(committee.squad, "squad"),
      documents: withKeys(
        committee.documents?.map((doc) => ({ label: doc.label, url: doc.url })),
        "doc"
      ),
      externalLinks: withKeys(committee.externalLinks, "link"),
    });
    console.log(`Created ${committee.title}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
