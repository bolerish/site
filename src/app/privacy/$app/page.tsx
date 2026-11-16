import { createFileRoute, notFound } from "@tanstack/react-router";
import { Heading } from "@bolerish/ui/heading";
import * as stylex from "@stylexjs/stylex";
import { MarkdownContent } from "~/app/writing/$slug/_ui/MarkdownContent";
import { NotFoundPage } from "~/app/not-found";
import { RouterLink } from "~/shared/ui/RouterLink";
import { pageLayout } from "~/shared/styles/page-layout.stylex";
import less from "../_content/less.md?raw";
import anew from "../_content/anew.md?raw";

export const Route = createFileRoute("/privacy/$app/")({
  staticData: { lang: "en" },
  loader: ({ params }) => {
    if (params.app === "less") return { name: "Less", body: less };
    if (params.app === "anew") return { name: "Anew", body: anew };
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
        <article>
          <Heading level={1} size="page">
            {policy.name} Privacy Policy
          </Heading>
          <MarkdownContent
            article={{ body: policy.body.slice(policy.body.indexOf("\n") + 1), headings: [] }}
          />
        </article>
      </div>
    </main>
  );
}
