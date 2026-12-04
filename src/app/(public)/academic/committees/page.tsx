import CommitteesClient from "./CommitteesClient";
import { Metadata } from "next";
import { getAcademicCommittees } from "@/lib/sanity-actions";
import { academicCommittees } from "@/data/committees";

export const metadata: Metadata = {
  title: "Committees | Chalapathi Institute of Pharmaceutical Sciences",
  description: "Learn more about the Committees guidelines, schedules, and academic quality assurance at Chalapathi Institute of Pharmaceutical Sciences (CLPT), Guntur.",
};

export default async function Page() {
  let committees = academicCommittees;

  try {
    const fromCms = await getAcademicCommittees();
    if (Array.isArray(fromCms) && fromCms.length > 0) {
      committees = fromCms;
    }
  } catch (error) {
    console.error("Failed to load academic committees from Sanity:", error);
  }

  return <CommitteesClient committees={committees} />;
}
