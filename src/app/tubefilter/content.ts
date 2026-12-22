import type { Locale } from "../i18n";

export const tubePaths = ["/tubefilter", "/tubefilter/block-youtube-shorts", "/tubefilter/block-facebook-reels"] as const;
export type TubePath = (typeof tubePaths)[number];

const storeUrl = "https://chromewebstore.google.com/detail/tubefilter-%E2%80%93-block-youtub/mfhflkedbldmbkfnpekebilfcnpfbafh";
const campaigns = {
  "/tubefilter": "tubefilter-product",
  "/tubefilter/block-youtube-shorts": "block-youtube-shorts",
  "/tubefilter/block-facebook-reels": "block-facebook-reels",
} satisfies Record<TubePath, string>;

export function installUrl(path: TubePath) {
  const url = new URL(storeUrl);
  url.searchParams.set("utm_source", "taotao.au");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", campaigns[path]);
  return url.toString();
}

type Copy = {
  title: string; description: string; heading: string; lead: string;
  features: { title: string; detail: string }[];
  steps: string[];
  faq: { q: string; a: string }[];
};
export const tubeCopy: Record<TubePath, Record<Locale, Copy>> = {
  "/tubefilter": {
    en: {
      title: "TubeFilter – Hide YouTube Shorts & Facebook Reels | Free Chrome Extension",
      description: "Block YouTube Shorts, Playables and Facebook Reels with TubeFilter. Free Chrome extension with separate switches and YouTube channel filtering.",
      heading: "Less scrolling. More of what you came for.",
      lead: "Hide YouTube Shorts, Facebook Reels and YouTube Playables with a free Chrome extension. Keep ordinary videos and posts, and choose which distractions to remove.",
      features: [
        {title:"YouTube Shorts",detail:"Remove Shorts shelves and entries from Home, search and navigation."},
        {title:"Facebook Reels",detail:"Hide Reels from your feed and block direct Reel pages while keeping regular posts."},
        {title:"YouTube Playables",detail:"Hide mini-game cards and entrances when you want to focus on videos."},
        {title:"Channel controls",detail:"Block an unwanted YouTube channel from Home, search and recommendations, or unblock it whenever you want."},
      ],
      steps: ["Open TubeFilter in the Chrome Web Store and select Add to Chrome.", "Refresh your open YouTube and Facebook tabs. The three filters start on.", "Click the TubeFilter toolbar icon (or find it in Extensions) to adjust each switch."],
      faq: [{q:"Is TubeFilter free?",a:"Yes. Install it from the Chrome Web Store without creating a TubeFilter account."},{q:"Can I use it on my phone?",a:"TubeFilter is designed for desktop Chrome. It does not change the native YouTube or Facebook mobile apps."},{q:"Can I turn off one filter without changing the others?",a:"Yes. Shorts, Playables and Reels have independent switches in the TubeFilter side panel."}],
    },
    zh: {
      title:"TubeFilter – 屏蔽 YouTube Shorts 和 Facebook Reels | 免费 Chrome 扩展",
      description:"用 TubeFilter 隐藏 YouTube Shorts、Playables 和 Facebook Reels。免费 Chrome 扩展，三个独立开关，还能过滤 YouTube 频道。",
      heading:"少刷短视频，多看自己想看的内容。",
      lead:"免费 Chrome 扩展，隐藏 YouTube Shorts、Facebook Reels 和 YouTube Playables，保留普通视频和动态，自由选择需要屏蔽的内容。",
      features:[{title:"YouTube Shorts",detail:"隐藏首页、搜索结果和导航中的 Shorts 入口。"},{title:"Facebook Reels",detail:"隐藏动态中的 Reels，屏蔽 Reels 页面，保留普通动态。"},{title:"YouTube Playables",detail:"隐藏小游戏卡片和入口，专心看视频。"},{title:"频道过滤",detail:"过滤不想看到的 YouTube 频道，可随时解除屏蔽。"}],
      steps:["打开 Chrome 网上应用店，点击添加至 Chrome。","刷新已有的 YouTube 和 Facebook 标签页。三个过滤开关默认开启。","点击浏览器工具栏的 TubeFilter 图标（或在扩展菜单找到它），按需调整开关。"],
      faq:[{q:"TubeFilter 免费吗？",a:"免费。从 Chrome 网上应用店安装，不需要注册 TubeFilter 账号。"},{q:"能在手机上用吗？",a:"TubeFilter 面向桌面版 Chrome，不会改变手机上的 YouTube 或 Facebook 原生应用。"},{q:"能单独关闭某个过滤功能吗？",a:"可以。Shorts、Playables 和 Reels 在侧边栏中有独立开关。"}],
    },
  },
  "/tubefilter/block-youtube-shorts": {
    en: {
      title:"How to Block YouTube Shorts on Desktop Chrome | TubeFilter",
      description:"Learn how to hide YouTube Shorts from Home, search and the sidebar in Chrome. Keep regular videos and optionally block mini games with TubeFilter.",
      heading:"How to block YouTube Shorts on Chrome",
      lead:"If Shorts keep drawing you away from a video or search result, remove the Shorts entrances from YouTube on your computer. TubeFilter leaves you in control of which features to hide.",
      features:[{title:"A cleaner home page",detail:"Hide Shorts shelves and cards so ordinary video recommendations have more room."},{title:"Search for normal videos",detail:"Hide Shorts results and navigation entries while keeping YouTube search and long-form videos."},{title:"Choose your filters",detail:"Turn Hide YouTube Shorts on or off in the side panel. Playables and Facebook Reels have their own switches."}],
      steps:["Install TubeFilter from the Chrome Web Store.", "Refresh YouTube, including any tabs that were open during installation.", "Open the TubeFilter side panel and check that Hide YouTube Shorts is switched on. Turn off other filters if you prefer to keep them."],
      faq:[{q:"Does this block all of YouTube?",a:"No. The extension targets Shorts surfaces; ordinary videos remain available. You can separately filter individual channels."},{q:"How do I bring Shorts back?",a:"Open the side panel and switch off Hide YouTube Shorts, then refresh the page if needed."},{q:"Shorts still appear. What should I try?",a:"Check that TubeFilter is enabled in Chrome, the Shorts switch is on, and reload the tab. Use Report a filtering problem in TubeFilter settings if the problem persists."}],
    },
    zh:{
      title:"如何在 Chrome 屏蔽 YouTube Shorts | TubeFilter",
      description:"在电脑 Chrome 中隐藏 YouTube 首页、搜索和侧边栏的 Shorts，保留普通视频，也可选择隐藏小游戏。",
      heading:"如何在 Chrome 屏蔽 YouTube Shorts",
      lead:"如果短视频总让你分心，可以用 TubeFilter 隐藏电脑上 YouTube 的 Shorts 入口，按自己的习惯控制过滤范围。",
      features:[{title:"整洁首页",detail:"隐藏 Shorts 卡片和推荐栏，给普通视频留出空间。"},{title:"搜索普通视频",detail:"隐藏搜索结果和导航中的 Shorts 入口，保留 YouTube 搜索和长视频。"},{title:"独立开关",detail:"在侧边栏控制 Shorts，Playables 和 Facebook Reels 有各自开关。"}],
      steps:["从 Chrome 网上应用店安装 TubeFilter。","刷新 YouTube，包括安装过程中已打开的标签页。","打开 TubeFilter 侧边栏，确认「隐藏 YouTube Shorts」已开启。其他过滤功能可按需关闭。"],
      faq:[{q:"会屏蔽整个 YouTube 吗？",a:"不会。主要针对 Shorts，普通视频仍可观看，也可单独过滤特定频道。"},{q:"想恢复 Shorts 怎么办？",a:"打开侧边栏，关闭「隐藏 YouTube Shorts」，必要时刷新页面。"},{q:"如果 Shorts 仍然出现怎么办？",a:"确认 Chrome 已启用 TubeFilter，Shorts 开关已打开，再刷新页面。如仍有问题，可通过设置中的反馈功能报告。"}],
    },
  },
  "/tubefilter/block-facebook-reels": {
    en:{
      title:"How to Block Facebook Reels on Desktop Chrome | TubeFilter",
      description:"Hide Facebook Reels from your feed and block direct Reel pages in Chrome while keeping regular posts, Stories, Watch and Marketplace.",
      heading:"How to block Facebook Reels without blocking Facebook",
      lead:"Facebook can be useful for friends, groups and Marketplace. Use TubeFilter on desktop Chrome to remove the Reels entrances and keep the rest of your feed.",
      features:[{title:"Hide Reels in the feed",detail:"Remove Reels shelves and entries without hiding ordinary posts."},{title:"Block direct Reel pages",detail:"Avoid getting pulled into a dedicated Reels page when following a link."},{title:"Keep the rest of Facebook",detail:"Stories, regular posts, Watch, Marketplace, profiles and Pages remain available."}],
      steps:["Install TubeFilter in desktop Chrome from the Chrome Web Store.","Refresh Facebook in any open tabs.","Click the TubeFilter icon and make sure Hide Facebook Reels is on. Leave the YouTube switches however you prefer."],
      faq:[{q:"Will Marketplace and Stories still work?",a:"Yes. The Facebook filter is designed for Reels entries and direct Reels pages, not ordinary feed items, Stories or Marketplace."},{q:"Can I hide Reels but keep YouTube Shorts?",a:"Yes. Keep Hide Facebook Reels on and toggle Hide YouTube Shorts off."},{q:"Does it block Reels in the Facebook mobile app?",a:"No. It works on Facebook in desktop Chrome, not inside the native phone app."}],
    },
    zh:{
      title:"如何在 Chrome 屏蔽 Facebook Reels | TubeFilter",
      description:"在 Chrome 隐藏 Facebook 动态中的 Reels，屏蔽Reels 页面，保留普通动态、Stories、Watch 和 Marketplace。",
      heading:"如何屏蔽 Facebook Reels，又不影响正常使用",
      lead:"Facebook 还能用来联系朋友、逛群组、看 Marketplace。用桌面 Chrome 的 TubeFilter 隐藏 Reels 入口，保留其他动态。",
      features:[{title:"隐藏动态中的 Reels",detail:"移除 Reels 推荐栏和入口，保留普通帖子。"},{title:"屏蔽 Reels 页面",detail:"避免点击链接时进入专门的短视频页面。"},{title:"保留 Facebook 其他功能",detail:"Stories、普通动态、Watch、Marketplace、个人主页和公共主页仍可使用。"}],
      steps:["在桌面 Chrome 的网上应用店安装 TubeFilter。","刷新打开的 Facebook 标签页。","点击 TubeFilter 图标，确认「隐藏 Facebook Reels」开启。YouTube 开关按需设置。"],
      faq:[{q:"Marketplace 和 Stories 还能用吗？",a:"可以。Facebook 过滤功能针对 Reels 入口和专门的 Reels 页面，不会针对普通动态、Stories 或 Marketplace。"},{q:"能只屏蔽 Reels，保留 YouTube Shorts 吗？",a:"可以。开启 Facebook Reels 过滤，关闭 YouTube Shorts 过滤即可。"},{q:"能隐藏 Facebook 手机应用中的 Reels 吗？",a:"不能。它适用于桌面 Chrome 中的 Facebook，不适用于手机原生应用。"}],
    },
  },
};

export function tubePathUrl(path: TubePath, locale: Locale) {
  return path + (locale === "zh" ? "?lang=zh" : "");
}
