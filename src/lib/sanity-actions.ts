import { client } from "../../sanity/sanity.client";

export async function getNotices() {
  return await client.fetch(
    `*[_type == "notice"] | order(date desc) {
      ...,
      "pdfUrl": pdfFile.asset->url
    }`,
    {},
    { cache: 'no-store', next: { revalidate: 0 } }
  );
}

export async function getNoticesByCategory(category: string) {
  return await client.fetch(
    `*[_type == "notice" && category == $category] | order(date desc) {
      ...,
      "pdfUrl": pdfFile.asset->url
    }`,
    { category },
    { cache: 'no-store', next: { revalidate: 0 } }
  );
}

export async function getFaculty() {
  return await client.fetch(
    `*[_type == "faculty"] | order(name asc)`,
    {},
    { cache: 'no-store', next: { revalidate: 0 } }
  );
}

export async function getFacultyBySlug(slug: string) {
  return await client.fetch(
    `*[_type == "faculty" && slug.current == $slug][0]`,
    { slug },
    { cache: 'no-store', next: { revalidate: 0 } }
  );
}

export async function getGallery() {
  return await client.fetch(`*[_type == "gallery"]`);
}

export async function getNews() {
  return await client.fetch(
    `*[_type == "news"] | order(date desc)`,
    {},
    { cache: 'no-store', next: { revalidate: 0 } }
  );
}

export async function getEvents() {
  return await client.fetch(
    `*[_type == "event"] | order(date asc)`,
    {},
    { cache: 'no-store', next: { revalidate: 0 } }
  );
}

export async function getLibraryResources() {
  return await client.fetch(`*[_type == "library"] {
    ...,
    "fileUrl": file.asset->url
  } | order(category asc, title asc)`);
}

export async function getPrograms() {
  return await client.fetch(`*[_type == "program"] | order(type asc, title asc)`);
}

export async function getProgramBySlug(slug: string) {
  return await client.fetch(`*[_type == "program" && slug.current == $slug][0]`, { slug });
}

export async function getAcademicCalendars() {
  return await client.fetch(`*[_type == "academicCalendar"] | order(year desc) {
    _id,
    year,
    pdfs[] {
      title,
      "pdfUrl": pdfFile.asset->url
    }
  }`);
}

export async function getLaboratories() {
  return await client.fetch(`*[_type == "laboratory"] | order(roomNo asc)`);
}

export async function getLaboratoryBySlug(slug: string) {
  return await client.fetch(`*[_type == "laboratory" && slug.current == $slug][0] {
    ...,
    "manualUrl": manual.asset->url,
    "images": gallery[].asset->url
  }`, { slug });
}

export async function getAcademicCommittees() {
  return await client.fetch(
    `*[_type == "academicCommittee"] | order(order asc, title asc) {
      "id": coalesce(slug.current, _id),
      title,
      objectives,
      members[] { sno, name, designation, mobile },
      squad[] { sno, name, designation, mobile },
      "documents": documents[] {
        label,
        "url": coalesce(file.asset->url, url)
      }[defined(url) && url != ""],
      "externalLinks": externalLinks[] { label, url }[defined(url) && url != ""]
    }`,
    {},
    { cache: "no-store", next: { revalidate: 0 } }
  );
}

export async function getInstitutionalBodyBySlug(slug: string) {
  return await client.fetch(`*[_type == "institutionalBody" && slug.current == $slug][0] {
    title,
    summary,
    membersList,
    description,
    term,
    "membersFileUrl": membersFile.asset->url,
    meetingCategories[] {
      ...,
      meetings[] {
        ...,
        "fileUrl": meetingFile.asset->url
      }
    }
  }`, { slug });
}

export async function getAffiliations() {
  return await client.fetch(`*[_type == "affiliation"][0] {
    ...,
    approvals[] {
      ...,
      "fileUrl": document.asset->url
    }
  }`);
}

export async function getDepartments() {
  return await client.fetch(
    `*[_type == "department"] | order(order asc, name asc)`,
    {},
    { cache: 'no-store', next: { revalidate: 0 } }
  );
}

export async function getAcademicToolkit() {
  return await client.fetch(
    `*[_type == "academicToolkit" && isActive != false][0] {
      _id,
      title,
      category,
      description,
      isActive,
      "pdfUrl": pdfFile.asset->url,
      "docxUrl": docxFile.asset->url
    }`,
    {},
    { cache: 'no-store', next: { revalidate: 0 } }
  );
}
