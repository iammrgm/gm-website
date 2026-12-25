// departmnt.xyz is the source of truth for DEPARTMNT case studies, figures and product wording.
export const DEPARTMNT_SITE = "https://departmnt.xyz";

export const departmntWorkUrl = (labsSlug: string) => `${DEPARTMNT_SITE}/work/${labsSlug}`;

export const STATUS_LABEL = { live: "Live", completed: "Completed", opening: "Opening" } as const;
