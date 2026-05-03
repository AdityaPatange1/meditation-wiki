export type GlossaryEntry = {
  id: string;
  term: string;
  slug: string;
  definition: string;
  category?: string;
  aliases?: string[];
};
