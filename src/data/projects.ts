// Finished sheds, shown on the pages they match. Add one only with the owner's written
// permission and real photos. Use docs/project-data-form.md to collect the details.
export type Project = {
  id: string; town: string; pages: string[]; use: string; size: string; span: string; height: string;
  crane: string; weeks: string; year: string; contractor: string; photo: string; alt: string;
};
export const projects: Project[] = [];
