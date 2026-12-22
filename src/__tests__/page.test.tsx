import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AboutPage } from "../app/about/about-page";
import { getHubProjects, hubCopy } from "../app/hub-data";
import { getProjects } from "../app/i18n";
import { ArchivePage } from "../app/archive/archive-page";

import { HomePage } from "../app/home-page";
import {
  detectLocaleFromAcceptLanguage,
  detectLocaleFromLanguageParam,
  resolveLocale,
} from "../app/i18n";

describe("i18n locale detection", () => {
  it("detects Chinese from zh language tags and defaults to English", () => {
    expect(detectLocaleFromAcceptLanguage("zh-CN,zh;q=0.9,en;q=0.8")).toBe(
      "zh",
    );
    expect(detectLocaleFromAcceptLanguage("zh-TW,en;q=0.7")).toBe("zh");
    expect(detectLocaleFromAcceptLanguage("en-AU,en;q=0.9")).toBe("en");
    expect(detectLocaleFromAcceptLanguage(undefined)).toBe("en");
    expect(detectLocaleFromAcceptLanguage("fr-FR,fr;q=0.9")).toBe("en");
  });

  it("detects manual Chinese language query values", () => {
    for (const value of ["zh", "cn", "zh-cn", "zh-tw", "chinese", "\u4e2d\u6587"]) {
      expect(detectLocaleFromLanguageParam(value)).toBe("zh");
      expect(detectLocaleFromLanguageParam(` ${value.toUpperCase()} `)).toBe(
        "zh",
      );
    }
  });

  it("detects manual English language query values", () => {
    for (const value of ["en", "en-au", "en-us", "english"]) {
      expect(detectLocaleFromLanguageParam(value)).toBe("en");
      expect(detectLocaleFromLanguageParam(` ${value.toUpperCase()} `)).toBe(
        "en",
      );
    }
  });

  it("ignores unknown or missing manual language query values", () => {
    expect(detectLocaleFromLanguageParam(undefined)).toBeUndefined();
    expect(detectLocaleFromLanguageParam(null)).toBeUndefined();
    expect(detectLocaleFromLanguageParam("")).toBeUndefined();
    expect(detectLocaleFromLanguageParam("fr")).toBeUndefined();
    expect(detectLocaleFromLanguageParam(["unknown", "zh"])).toBeUndefined();
  });

  it("resolves manual language query values before Accept-Language fallback", () => {
    expect(
      resolveLocale({
        languageParam: "en",
        acceptLanguage: "zh-CN,zh;q=0.9,en;q=0.8",
      }),
    ).toBe("en");

    expect(
      resolveLocale({
        languageParam: "cn",
        acceptLanguage: "en-AU,en;q=0.9",
      }),
    ).toBe("zh");

    expect(
      resolveLocale({
        languageParam: "unknown",
        acceptLanguage: "zh-TW,en;q=0.7",
      }),
    ).toBe("zh");

    expect(
      resolveLocale({
        languageParam: undefined,
        acceptLanguage: "fr-FR,fr;q=0.9",
      }),
    ).toBe("en");
  });
});

describe("Product hub", () => {
  it.each(["en", "zh"] as const)("keeps every project reachable in %s", (locale) => {
    render(<HomePage locale={locale} />);
    const links = screen.getAllByRole("link").filter((link) => /betterschool.au|typealoud.app|kanadrill.taotao|mathtrainer.taotao|apps\.apple\.com\/app\/id6746871154|everlog.taotao|stringart.taotao|mathplay.taotao|menti.taotao|avalon.taotao|casemap.taotao|badinstinct.taotao|yourstory.taotao|quotaswap.taotao|chromewebstore.google.com/.test(link.getAttribute("href") ?? ""));
    expect(links).toHaveLength(8);
    expect(screen.getAllByText(locale === "en" ? "Live product" : "\u5df2\u4e0a\u7ebf\u4ea7\u54c1", { ignore: ".lab-details[hidden] *" })).toHaveLength(4);
    expect(screen.getAllByText(locale === "en" ? "Active build" : "\u6d3b\u8dc3\u5f00\u53d1\u4e2d", { ignore: ".lab-details[hidden] *" })).toHaveLength(2);
    expect(screen.getAllByText(locale === "en" ? "Prototype" : "\u539f\u578b", { ignore: ".lab-details[hidden] *" })).toHaveLength(3);
    expect(new Set(links.map((link) => link.getAttribute("href"))).size).toBe(8);
  });

  it("puts products first and moves the biography off the homepage", () => {
    render(<HomePage locale="en" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Useful tools. Playful experiments.");
    expect(screen.queryByRole("heading", { name: "Tao Wang" })).not.toBeInTheDocument();
    expect(screen.queryByText(/Based in Adelaide/)).not.toBeInTheDocument();
    const featured = screen.getByRole("region", { name: "Try these first" });
    const featuredGrid = featured.querySelector<HTMLElement>(".featured-grid")!;
    const lab = screen.getByRole("region", { name: "In the lab" });
    expect(within(featuredGrid).getAllByRole("link")).toHaveLength(3);
    expect(within(lab).getAllByRole("link")).toHaveLength(1);
    expect(within(lab).getAllByRole("button")).toHaveLength(6);
    expect(within(lab).getByRole("link", { name: "Older projects" })).toHaveAttribute("href", "/archive?lang=en");
    expect(within(featuredGrid).getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual([
      "TypeAloud",
      "Voicely",
      "Veiled Roundtable",
    ]);
    for (const name of ["TypeAloud", "Voicely", "Veiled Roundtable"]) {
      expect(within(featuredGrid).getByRole("heading", { name })).toBeInTheDocument();
    }
    expect(screen.getAllByRole("link", { name: "About" })[0]).toHaveAttribute("href", "/about?lang=en");
  });
});

describe("Hub data and About", () => {
  it.each(["en", "zh"] as const)("preserves existing destinations and maturity in %s", (locale) => {
    const original = getProjects(locale);
    const { featured, more, lab, archive } = getHubProjects(locale);
    expect(featured.map((project) => project.name)).toEqual(["TypeAloud", "Voicely", "Veiled Roundtable"]);
    expect(more.map((project) => project.name)).toEqual(["TubeFilter", "BetterSchool", "MathTrainer", "QuotaSwap", "KanaDrill"]);
    expect([...featured, ...more, ...lab, ...archive]).toHaveLength(original.length);
    for (const project of original) {
      expect([...featured, ...more, ...lab, ...archive].find((item) => item.name === project.name)).toMatchObject(project);
    }
  });

  it.each(["en", "zh"] as const)("moves profile and contact to About in %s", (locale) => {
    render(<AboutPage locale={locale} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(hubCopy[locale].hello);
    expect(screen.getAllByRole("link", { name: /LinkedIn/ })[0]).toHaveAttribute("href", "https://www.linkedin.com/in/ta0wang");
    expect(screen.getByRole("link", { name: new RegExp(hubCopy[locale].backToProducts) })).toHaveAttribute("href", `/?lang=${locale}#products`);
    expect(screen.getByRole("link", { name: hubCopy[locale].language })).toHaveAttribute("href", `/about?lang=${locale === "en" ? "zh" : "en"}`);
  });
});

describe("About identity and contact priorities", () => {
  it.each(["en", "zh"] as const)("distinguishes employment from hobbies in %s", (locale) => {
    render(<AboutPage locale={locale} />);
    expect(screen.getByText(locale === "en" ? /full-time software engineer/ : /\u5168\u804c\u8f6f\u4ef6\u5de5\u7a0b\u5e08/)).toBeInTheDocument();
    expect(screen.getByText(locale === "en" ? /side projects/ : /\u4e1a\u4f59\u9879\u76ee/)).toBeInTheDocument();
    expect(screen.getByRole("heading", {name: locale === "en" ? "Lately" : "最近在做什么"})).toBeInTheDocument();
    const contact = screen.getByRole("region", {name: locale === "en" ? "Contact" : "\u8054\u7cfb"});
    expect(within(contact).getAllByRole("link").map(a => a.textContent?.replace("↗", ""))).toEqual(["LinkedIn"]);
  });
});


describe("TypeAloud local transcription positioning", () => {
  it.each(["en", "zh"] as const)("shows the local promise in %s", (locale) => {
    render(<HomePage locale={locale} />);
    const project = getHubProjects(locale).featured.find((item) => item.name === "TypeAloud")!;
    const card = screen.getByRole("heading", { name: "TypeAloud" }).closest("article")!;
    const expected = locale === "en"
      ? "Free voice typing, 100% local. Your audio is never uploaded."
      : "免费的语音输入软件，100% 本地处理，音频不上传。";
    expect(within(card).getByText(expected)).toBeInTheDocument();
    expect(project.platform).toBe("macOS \u00b7 Windows \u00b7 Linux");
    expect(project.description).toContain(locale === "en" ? "Optional cloud" : "\u53ef\u9009\u4e91\u7aef");
    expect(project.description).toContain(locale === "en" ? "model download" : "\u4e0b\u8f7d\u6a21\u578b");
    expect(within(card).getByRole("link")).toHaveAttribute("href", "https://typealoud.app/");
  });
});

it.each(["en", "zh"] as const)("orders secondary products and keeps Threadline in the lab in %s", (locale) => {
  const { lab } = getHubProjects(locale);
  expect(lab.map(p => p.name)).toEqual(["Threadline Studio", "Bad Instinct", "YourStory", "CaseMap", "EverLog", "Mentii"]);
  render(<HomePage locale={locale} />);
  expect(screen.queryByText("AI Ops Canvas")).not.toBeInTheDocument();
  expect(screen.queryByRole("button", {name: /TubeFilter/})).not.toBeInTheDocument();
  const more = screen.getByRole("region", {name: hubCopy[locale].moreTitle});
  expect(within(more).getAllByRole("link")).toHaveLength(6);
  expect(within(more).getByRole("link", {name: locale === "en" ? /Features & how-to guides/ : /查看功能与使用指南/})).toHaveAttribute("href", `/tubefilter?lang=${locale}`);
  expect(getHubProjects(locale).more.map(p => p.name)).toEqual(["TubeFilter", "BetterSchool", "MathTrainer", "QuotaSwap", "KanaDrill"]);
  expect(within(more).getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual([
    "TubeFilter",
    "BetterSchool",
    "MathTrainer",
    "QuotaSwap",
    "KanaDrill",
  ]);
  expect(within(more).getByRole("heading", { name: "MathTrainer" })).toBeInTheDocument();
  const mathTrainer = within(more).getByRole("heading", { name: "MathTrainer" }).closest("article")!;
  expect(within(mathTrainer).getByRole("link", { name: `${hubCopy[locale].visitProduct} MathTrainer` })).toHaveAttribute("href", "https://mathtrainer.taotao.au/");
  const betterSchool = within(more).getByRole("heading", { name: "BetterSchool" }).closest("article")!;
  expect(within(betterSchool).getByRole("link", { name: `${hubCopy[locale].visitProduct} BetterSchool` })).toHaveAttribute("href", "https://betterschool.au/");
  const featured = screen.getByRole("region", { name: hubCopy[locale].featuredTitle });
  const avalon = within(featured).getByRole("heading", { name: "Veiled Roundtable" }).closest("article")!;
  expect(within(avalon).getByRole("link", { name: locale === "en" ? "Open Veiled Roundtable" : "打开 Veiled Roundtable" })).toHaveAttribute("href", "https://avalon.taotao.au/");
  expect(within(more).queryByText("Threadline Studio")).not.toBeInTheDocument();
  expect(screen.queryByText("Maths Practice")).not.toBeInTheDocument();
  expect(screen.getByRole("link", {name: hubCopy[locale].installProduct})).toHaveAttribute("href", "https://chromewebstore.google.com/detail/tubefilter-%E2%80%93-block-youtub/mfhflkedbldmbkfnpekebilfcnpfbafh");
});

it.each(["en", "zh"] as const)("keeps collapsed lab links in the markup for crawlers in %s", (locale) => {
  const { container } = render(<HomePage locale={locale} />);
  const hrefs = [...container.querySelectorAll(".lab-details[hidden] a")].map((link) => link.getAttribute("href"));
  expect(hrefs).toEqual(getHubProjects(locale).lab.map((project) => project.href));
});

it.each(["en", "zh"] as const)("expands one project at a time with explicit destinations in %s", (locale) => {
  render(<HomePage locale={locale} />);
  const { lab } = getHubProjects(locale);
  for (const project of lab) {
    const trigger = screen.getByRole("button", {name: new RegExp(project.name)});
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = document.getElementById(trigger.getAttribute("aria-controls")!)!;
    expect(panel).toBeVisible();
    expect(within(panel).getByText(project.description)).toBeVisible();
    expect(within(panel).getByRole("link")).toHaveAttribute("href", project.href);
    expect(screen.getAllByRole("button", {expanded: true})).toHaveLength(1);
  }
  const last = screen.getByRole("button", {name: /Mentii/});
  fireEvent.click(last);
  expect(last).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(last);
  fireEvent.keyDown(document.getElementById(last.getAttribute("aria-controls")!)!, {key: "Escape"});
  expect(last).toHaveFocus();
  expect(last).toHaveAttribute("aria-expanded", "false");
});


describe("Product-first portfolio links", () => {
  it.each(["en", "zh"] as const)("keeps GitHub out of home and About in %s", (locale) => {
    const { unmount } = render(<HomePage locale={locale} />);
    expect(screen.queryByText(/github/i)).not.toBeInTheDocument();
    for (const link of screen.getAllByRole("link")) {
      expect(link.getAttribute("href")).not.toMatch(/github\.com/i);
    }
    unmount();
    render(<AboutPage locale={locale} />);
    expect(screen.queryByText(/github/i)).not.toBeInTheDocument();
    for (const link of screen.getAllByRole("link")) {
      expect(link.getAttribute("href")).not.toMatch(/github\.com/i);
    }
  });
});


it.each(["en", "zh"] as const)("uses each more product's own illustration in %s", (locale) => {
  render(<HomePage locale={locale} />);
  for (const project of getHubProjects(locale).more) {
    const card = screen.getByRole("heading", { name: project.name }).closest("article")!;
    const image = card.querySelector("img")!;
    expect(image).not.toBeNull();
    expect(decodeURIComponent(image.getAttribute("src")!)).toContain(`/illustrations/${project.id}.png`);
  }
});

it.each(["en", "zh"] as const)("features Voicely with its App Store listing in %s", (locale) => {
  render(<HomePage locale={locale} />);
  const card = screen.getByRole("heading", { name: "Voicely" }).closest("article")!;
  expect(card).toHaveClass("featured-card");
  expect(within(card).getByText("iPhone \u00b7 iPad \u00b7 Mac")).toBeInTheDocument();
  expect(within(card).getByRole("link")).toHaveAttribute("href", "https://apps.apple.com/app/id6746871154");
});

it.each(["en", "zh"] as const)("keeps dormant projects online on the archive page in %s", (locale) => {
  render(<HomePage locale={locale} />);
  expect(screen.queryByText("MathPlay AU")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: hubCopy[locale].archiveLink })).toHaveAttribute("href", `/archive?lang=${locale}`);
  document.body.innerHTML = "";
  render(<ArchivePage locale={locale} />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(hubCopy[locale].archiveTitle);
  expect(screen.getByRole("button", { name: /MathPlay AU/ })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: hubCopy[locale].language })).toHaveAttribute("href", `/archive?lang=${locale === "en" ? "zh" : "en"}`);
  expect(screen.getByRole("link", { name: new RegExp(hubCopy[locale].backToLab) })).toHaveAttribute("href", `/?lang=${locale}#lab`);
});
