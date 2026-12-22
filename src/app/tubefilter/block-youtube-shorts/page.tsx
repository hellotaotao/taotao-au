import type { Metadata } from "next";
import { pageMetadata, type LocaleSearchParams } from "../../seo";
import { detectLocaleFromLanguageParam } from "../../i18n";
import { TubePage } from "../tube-page";

const path = "/tubefilter/block-youtube-shorts" as const;
async function localeFor(searchParams: LocaleSearchParams) {
  const query = await searchParams;
  return detectLocaleFromLanguageParam(query.language ?? query.lang) ?? "en";
}
export async function generateMetadata({ searchParams }: {searchParams: LocaleSearchParams}): Promise<Metadata> {
  return pageMetadata(path, await localeFor(searchParams));
}
export default async function Page({ searchParams }: {searchParams: LocaleSearchParams}) {
  return <TubePage path={path} locale={await localeFor(searchParams)} />;
}
