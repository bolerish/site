import { createFileRoute, notFound } from "@tanstack/react-router";
import { Heading } from "@bolerish/ui/heading";
import { Link } from "@bolerish/ui/link";
import * as stylex from "@stylexjs/stylex";
import { MarkdownContent } from "~/app/writing/$slug/_ui/MarkdownContent";
import { NotFoundPage } from "~/app/not-found";
import { RouterLink } from "~/shared/ui/RouterLink";
import { pageLayout } from "~/shared/styles/page-layout.stylex";
import lessKo from "../_content/less.md?raw";
import lessEn from "../_content/less.en.md?raw";
import minKo from "../_content/min.md?raw";
import minEn from "../_content/min.en.md?raw";

export const Route = createFileRoute("/privacy/$app/")({
  staticData: { lang: "en" },
  loader: ({ params }) => {
    if (params.app === "less") return { name: "Less", en: lessEn, ko: lessKo };
    if (params.app === "min") return { name: "Min", en: minEn, ko: minKo };
    throw notFound();
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.name ?? "App"} Privacy Policy · bolerish` }],
  }),
  component: PrivacyPage,
  notFoundComponent: NotFoundPage,
});

function PrivacyPage() {
  const policy = Route.useLoaderData();
  return (
    <main {...stylex.props(pageLayout.page)}>
      <div {...stylex.props(pageLayout.content)}>
        <nav aria-label="Home">
          <RouterLink to="/">bolerish</RouterLink>
        </nav>
        <nav aria-label="Policy language">
          <Link href="#en" lang="en">
            English
          </Link>
          {" · "}
          <Link href="#ko" lang="ko">
            한국어
          </Link>
        </nav>
        {(["en", "ko"] as const).map((lang) => (
          <article key={lang} id={lang} lang={lang} tabIndex={-1} aria-labelledby={`${lang}-title`}>
            <Heading id={`${lang}-title`} level={1} size="page">
              {policy.name} {lang === "en" ? "Privacy Policy" : "개인정보처리방침"}
            </Heading>
            <MarkdownContent
              article={{ body: policy[lang].slice(policy[lang].indexOf("\n") + 1), headings: [] }}
            />
          </article>
        ))}
      </div>
    </main>
  );
}
