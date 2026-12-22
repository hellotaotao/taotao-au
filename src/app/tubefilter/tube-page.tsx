import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "../site-shell";
import { ProductIcon } from "../product-icon";
import type { Locale } from "../i18n";
import { installUrl, tubeCopy, tubePaths, tubePathUrl, type TubePath } from "./content";

export function TubePage({ path, locale }: { path: TubePath; locale: Locale }) {
  const copy = tubeCopy[path][locale];
  const zh = locale === "zh";
  const home = path === "/tubefilter";
  const install = installUrl(path);
  const labels = {
    cta: zh ? "免费添加至 Chrome" : "Add to Chrome – free",
    guide: zh ? "使用指南" : "How to get started",
    features: zh ? "隐藏哪些内容" : "What TubeFilter hides",
    faq: zh ? "常见问题" : "Common questions",
    more: zh ? "更多使用指南" : "Explore TubeFilter",
    caption: zh ? "TubeFilter 商店示意图：安装前与安装后" : "TubeFilter store illustration: before and after",
  };
  return (
    <SiteShell locale={locale} currentPath={path}>
      <main id="content" className="tube-page">
        <Link href={home ? `/?lang=${locale}#products` : tubePathUrl("/tubefilter", locale)} className="back-link">
          <span aria-hidden="true">←</span>{home ? (zh ? "返回产品" : "Back to products") : "TubeFilter"}
        </Link>
        <section className="tube-hero">
          <div>
            <div className="tube-brand"><span className="tube-icon"><ProductIcon id="tubefilter" /></span><strong>TubeFilter</strong><span className="tube-pill">{zh ? "免费 · 桌面 Chrome" : "Free · Desktop Chrome"}</span></div>
            <h1>{copy.heading}</h1>
            <p>{copy.lead}</p>
            <a href={install} className="product-button tube-install">{labels.cta}<span aria-hidden="true">↗</span></a>
            <p className="tube-note">{zh ? "无需注册 · 可随时关闭过滤" : "No account required · Filters can be switched off anytime"}</p>
          </div>
          <figure className="tube-visual">
            <Image src={`/tubefilter/before-after-${locale}.jpg`} alt={labels.caption} width={1280} height={800} sizes="(max-width: 880px) 95vw, 50vw" loading="eager" />
            <figcaption>{labels.caption}</figcaption>
          </figure>
        </section>
        <section className="tube-section" aria-labelledby="tube-features">
          <h2 id="tube-features">{labels.features}</h2>
          <div className="tube-features">{copy.features.map((f)=><article key={f.title}><h3>{f.title}</h3><p>{f.detail}</p></article>)}</div>
        </section>
        <section className="tube-section tube-steps" aria-labelledby="tube-steps">
          <h2 id="tube-steps">{labels.guide}</h2>
          <ol>{copy.steps.map(step=><li key={step}>{step}</li>)}</ol>
          <a href={install} className="product-button tube-install">{labels.cta}<span aria-hidden="true">↗</span></a>
        </section>
        <section className="tube-section" aria-labelledby="tube-faq">
          <h2 id="tube-faq">{labels.faq}</h2>
          <dl className="tube-faq">{copy.faq.map(f=><div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl>
        </section>
        <section className="tube-section" aria-labelledby="tube-more">
          <h2 id="tube-more">{labels.more}</h2>
          <div className="tube-related">{tubePaths.filter(p=>p!==path).map(p=><Link key={p} href={tubePathUrl(p,locale)}>{p==="/tubefilter" ? (zh?"TubeFilter 产品介绍":"TubeFilter overview") : tubeCopy[p][locale].heading}<span aria-hidden="true"> →</span></Link>)}</div>
        </section>
      </main>
    </SiteShell>
  );
}
