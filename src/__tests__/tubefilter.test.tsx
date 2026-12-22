import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TubePage } from "../app/tubefilter/tube-page";
import { installUrl, tubeCopy, tubePaths } from "../app/tubefilter/content";

describe("TubeFilter landing pages", () => {
  it("attributes installs to the exact originating page", () => {
    expect(new Set(tubePaths.map(path => new URL(installUrl(path)).searchParams.get("utm_campaign"))).size).toBe(3);
    for (const path of tubePaths) {
      const url = new URL(installUrl(path));
      expect(url.hostname).toBe("chromewebstore.google.com");
      expect(url.pathname).toContain("mfhflkedbldmbkfnpekebilfcnpfbafh");
      expect(url.searchParams.get("utm_source")).toBe("taotao.au");
      expect(url.searchParams.get("utm_medium")).toBe("referral");
    }
  });
  for (const path of tubePaths) {
    it.each(["en", "zh"] as const)(`renders ${path} in %s with two install links and related guides`, locale => {
      render(<TubePage path={path} locale={locale} />);
      expect(screen.getByRole("heading", {level:1})).toHaveTextContent(tubeCopy[path][locale].heading);
      const main = screen.getByRole("main");
      const links = within(main).getAllByRole("link");
      expect(links.filter(link => link.getAttribute("href") === installUrl(path))).toHaveLength(2);
      for (const related of tubePaths.filter(p => p!==path)) {
        expect(links.some(link => link.getAttribute("href") === related + (locale==="zh"?"?lang=zh":""))).toBe(true);
      }
      expect(screen.getByRole("link", {name: locale === "zh" ? "切换语言" : "Switch language"})).toHaveAttribute("href", path + (locale==="zh"?"?lang=en":"?lang=zh"));
    });
  }
});
