export const site = {
  name: '我的网址导航',
  tagline: '个人网址收藏',
  description: '个人网址收藏夹，收录网盘、古籍、自媒体、AI 等常用网站。',
  homeUrl: '/mydh/',
  logoMark: '/assets/brand/logo-mark.svg',
  githubUrl: 'https://github.com/KC189/mydh',
  contributeUrl: '',
};

export const engines = [
  { id: 'local', name: '站内', url: '', placeholder: '搜索工具名称或功能' },
  { id: 'baidu', name: '百度', url: 'https://www.baidu.com/s?wd=', placeholder: '百度一下' },
  { id: 'google', name: 'Google', url: 'https://www.google.com/search?q=', placeholder: '使用 Google 搜索' },
  { id: 'bing', name: 'Bing', url: 'https://cn.bing.com/search?q=', placeholder: '使用 Bing 搜索' },
  { id: 'perplexity', name: 'AI 搜索', url: 'https://www.perplexity.ai/search?q=', placeholder: '使用 AI 搜索' },
];

export const options = {
  detailsPage: true,
  lazyload: true,
};

export const footer = {
  year: new Date().getFullYear(),
  icp: '',
  icpUrl: '',
  police: '',
  policeUrl: '',
};
