import {
	type NavBarConfig,
	type NavBarLink,
	type NavBarSearchConfig,
	NavBarSearchMethod,
} from "../types/navBarConfig";

// ============================================================================
// 导航栏配置 - 根据顺序动态生成导航栏链接
// NavBar Configuration - Dynamically generate navigation bar links based on order
// ============================================================================
const getDynamicNavBarConfig = (): NavBarConfig => {
	const links: NavBarLink[] = [
		LinkPresets.Home,
		{
			name: "文章",
			icon: "material-symbols:article-outline",
			url: "#",
			children: [LinkPresets.Archive, LinkPresets.Categories, LinkPresets.Tags],
		},
		{
			name: "阅读",
			icon: "material-symbols:menu-book-outline",
			url: "#",
			children: [
				LinkPresets.Series,
				{
					name: "使用指南",
					url: "/posts/welcome/",
					icon: "material-symbols:auto-stories-outline",
				},
				LinkPresets.Booknav,
				LinkPresets.Bilibili,
				LinkPresets.Bangumi,
				LinkPresets.MAL,
				LinkPresets.VNDB,
			],
		},
		{
			name: "发现",
			icon: "material-symbols:explore-outline",
			url: "#",
			children: [
				LinkPresets.Dynamic,
				LinkPresets.Gallery,
				LinkPresets.Friends,
				LinkPresets.Projects,
				LinkPresets.Guestbook,
				{
					name: "主题源码",
					icon: "fa7-brands:github",
					url: "https://github.com/replow/replow.github.io/tree/theme",
					external: true,
				},
			],
		},
		{
			name: "站点",
			icon: "material-symbols:language",
			url: "#",
			children: [
				LinkPresets.About,
				LinkPresets.Sponsor,
				{ name: "RSS 订阅", icon: "fa7-solid:rss", url: "/rss/" },
				{ name: "Atom 订阅", icon: "fa7-solid:atom", url: "/atom/" },
			],
		},
	];
	return { links } as NavBarConfig;
};

// 导航搜索配置
export const navBarSearchConfig: NavBarSearchConfig = {
	method: NavBarSearchMethod.PageFind,
};

// ============================================================================
// 链接预设 - 可自由自定义导航栏链接的名称、图标和URL
// Link Presets - Allows free customization of the name, icon, and URL of navigation bar links
// ============================================================================
export const LinkPresets: Record<string, NavBarLink> = {
	Home: {
		name: "主页",
		url: "/",
		icon: "material-symbols:home",
	},
	Archive: {
		name: "归档",
		url: "/archive/",
		icon: "material-symbols:archive",
	},
	Categories: {
		name: "分类",
		url: "/categories/",
		icon: "material-symbols:folder-open-rounded",
	},
	Tags: {
		name: "标签",
		url: "/tags/",
		icon: "material-symbols:tag-rounded",
	},
	Series: {
		name: "系列",
		url: "/series/",
		icon: "material-symbols:layers",
	},
	Friends: {
		name: "友链",
		url: "/friends/",
		icon: "material-symbols:link-2-rounded",
		pageKey: "friends",
	},
	Guestbook: {
		name: "留言",
		url: "/guestbook/",
		icon: "material-symbols:chat",
		pageKey: "guestbook",
	},
	Dynamic: {
		name: "动态",
		url: "/dynamic/",
		icon: "material-symbols:forum-rounded",
		pageKey: "dynamic",
	},
	Projects: {
		name: "项目",
		url: "/projects/",
		icon: "material-symbols:rocket-launch",
		pageKey: "projects",
	},
	Gallery: {
		name: "相册",
		url: "/gallery/",
		icon: "material-symbols:photo-library",
		pageKey: "gallery",
	},
	Booknav: {
		name: "书签导航",
		url: "/booknav/",
		icon: "material-symbols:bookmarks",
		pageKey: "booknav",
	},
	Bilibili: {
		name: "哔哩哔哩",
		url: "/bilibili/",
		icon: "fa7-brands:bilibili",
		pageKey: "bilibili",
	},
	Bangumi: {
		name: "番组计划",
		url: "/bangumi/",
		icon: "material-symbols:movie",
		pageKey: "bangumi",
	},
	VNDB: {
		name: "VNDB",
		url: "/vndb/",
		icon: "material-symbols:chrome-reader-mode-rounded",
		pageKey: "vndb",
	},
	MAL: {
		name: "AnimeList",
		url: "/myanimelist/",
		icon: "material-symbols:menu-book",
		pageKey: "mal",
	},
	Sponsor: {
		name: "打赏",
		url: "/sponsor/",
		icon: "material-symbols:favorite",
		pageKey: "sponsor",
	},
	About: {
		name: "关于我",
		url: "/about/",
		icon: "material-symbols:person",
	},
};

export const navBarConfig: NavBarConfig = getDynamicNavBarConfig();
