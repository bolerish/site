export type Project = Readonly<{
  id: "ui" | "edge" | "anew" | "less";
  name: string;
  description: string;
  href: `https://${string}` | null;
}>;

export const projects: readonly Project[] = [
  {
    id: "ui",
    name: "ui",
    description: "A React design system for consistent interfaces.",
    href: "https://ui.bolerish.com",
  },
  {
    id: "edge",
    name: "edge",
    description: "UI, a little more alive.",
    href: "https://edge.bolerish.com",
  },
  {
    id: "anew",
    name: "Anew",
    description: "A fresh start, every new tab.",
    href: "https://chromewebstore.google.com/detail/ldneponnlimkbgkfnafacikfdoijkmph?utm_source=item-share-cb",
  },
  {
    id: "less",
    name: "Less",
    description: "Hide what you don’t need.",
    href: "https://chromewebstore.google.com/detail/felknppmojnegbopgfkballkfijgijbg?utm_source=item-share-cb",
  },
];
