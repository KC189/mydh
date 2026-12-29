import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const iconService = 'https://t3.gstatic.cn/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&size=256&url=';

// 数据源：src/data/links-source.json
// 结构: [{ key, name, icon, sites: [[标题, 网址, 描述], ...] }, ...]
// 容错：允许数组/对象末尾多余的逗号（手动编辑 JSON 时不用care尾逗号）
const source = JSON.parse(
  readFileSync(resolve(root, 'src/data/links-source.json'), 'utf8').replace(/,(\s*[\]}])/g, '$1'),
);

// 图标探测：gstatic 对没有 favicon 的站点会返回 404 + 一张 16x16 的默认占位图，
// 浏览器仍会把这张占位图渲染出来（很难看）。这里先探测一遍，探测不到的站点
// 直接不给 image，前端就会用「彩色渐变首字头像」代替。
const hasFavicon = async url => {
  try {
    const res = await fetch(`${iconService}${encodeURIComponent(url)}`, {
      method: 'HEAD',
      signal: AbortSignal.timeout(8000),
    });
    return res.status === 200;
  } catch {
    return true; // 网络异常时保守处理：保留图标，避免误伤
  }
};

const probeAll = async (urls, limit = 12) => {
  const result = new Map();
  let cursor = 0;
  const worker = async () => {
    while (cursor < urls.length) {
      const url = urls[cursor++];
      result.set(url, await hasFavicon(url));
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, urls.length) }, worker));
  return result;
};

const allUrls = [...new Set(source.flatMap(group => (group.sites || []).map(site => site[1])))];
const iconAvailable = await probeAll(allUrls);

const output = source.map(group => ({
  id: group.key,
  key: group.key,
  name: group.name,
  slug: group.key,
  url: '',
  iconName: group.icon || 'folder',
  sites: (group.sites || []).map((site, index) => ({
    id: `${group.key}-${index}`,
    title: site[0],
    url: site[1],
    description: site[2] || '',
    detail: site[3] || '',
    image: iconAvailable.get(site[1]) === false ? '' : `${iconService}${encodeURIComponent(site[1])}`,
    permalink: `#site-${group.key}-${index}`,
  })),
})).filter(group => group.sites.length);

writeFileSync(
  resolve(root, 'src/data/sites.json'),
  `${JSON.stringify(output, null, 2)}\n`,
);
const totalSites = output.reduce((total, group) => total + group.sites.length, 0);
const missingIcons = allUrls.length - [...iconAvailable.values()].filter(Boolean).length;
console.log(
  `Built ${output.length} categories with ${totalSites} sites (no favicon: ${missingIcons}/${allUrls.length} → 使用首字头像)`,
);
