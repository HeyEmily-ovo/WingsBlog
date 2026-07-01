import type { MusicPlayerConfig } from "../types/musicConfig";

// 音乐播放器配置
export const musicPlayerConfig: MusicPlayerConfig = {
	// 禁用音乐播放器方法：
	// 模板默认侧边栏和导航栏两个都显示
	// 1. 侧边栏：在sidebarConfig.ts侧边栏配置把音乐组件enable设为false禁用即可
	// 2. 导航栏：在本配置文件把showInNavbar设为false禁用即可

	// 是否在导航栏显示音乐播放器入口
	showInNavbar: true,

	// 使用方式："meting" 使用 Meting API，"local" 使用本地音乐列表
	mode: "local",

	// 默认音量 (0-1)
	volume: 1.0,

	// 播放模式：'list'=列表循环, 'one'=单曲循环, 'random'=随机播放
	playMode: "list",

	// 是否显启用歌词
	showLyrics: true,

	// Meting API 配置（当前未使用，因为 mode 设为 "local"）
	meting: {
		// Meting API 地址
		// 默认使用官方 API，也可以使用自定义 API
		api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
		// 音乐平台：netease=网易云音乐, tencent=QQ音乐, kugou=酷狗音乐, xiami=虾米音乐, baidu=百度音乐
		server: "netease",
		// 类型：song=单曲, playlist=歌单, album=专辑, search=搜索, artist=艺术家
		type: "playlist",
		// 歌单/专辑/单曲 ID 或搜索关键词
		id: "10046455237",
		// 认证 token（可选）
		auth: "",
		// 备用 API 配置（当主 API 失败时使用）
		fallbackApis: [
			"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
			"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
		],
	},

	// 本地音乐配置（当 mode 为 'local' 时使用）
	// 添加歌曲：在 playlist 数组中按格式添加即可
	// 格式：{ name: "歌名", artist: "歌手", url: "/assets/music/文件名.mp3", cover: "/assets/music/cover/封面.webp", lrc: "" }
	// lrc 字段可选：留空不显示歌词，或传入歌词文件路径 "/assets/music/lrc/歌词.lrc"
	local: {
		playlist: [
			{
				name: "爱在西元前",
				artist: "周杰伦",
				url: "/assets/music/爱在西元前.mp3",
				cover: "/assets/music/cover/爱在西元前-cover.jpg",
				lrc: "",
			},
			{
				name: "龙卷风",
				artist: "周杰伦",
				url: "/assets/music/龙卷风.mp3",
				cover: "/assets/music/cover/龙卷风-cover.jpg",
				lrc: "",
			},
		],
	},
};
