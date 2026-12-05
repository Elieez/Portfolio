/** Drafts (notes and projects) show up in `npm run dev` but are left out of production builds. */
export const showDrafts = process.env.NODE_ENV !== "production";
