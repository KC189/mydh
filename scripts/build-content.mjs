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
    image: `${iconService}${encodeURIComponent(site[1])}`,
    permalink: `#site-${group.key}-${index}`,
  })),
})).filter(group => group.sites.length);

writeFileSync(
  resolve(root, 'src/data/sites.json'),
  `${JSON.stringify(output, null, 2)}\n`,
);
console.log(`Built ${output.length} categories with ${output.reduce((total, group) => total + group.sites.length, 0)} sites`);
