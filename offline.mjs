import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const read = (path) => readFileSync('dist/' + path, 'utf8');
const asData = (path, mime) => 'data:' + mime + ';base64,' + readFileSync('dist/' + path).toString('base64');
let page = read('index.html').replace('<html ', '<html data-standalone ');
const js = read(page.match(/<script[^>]*src="\/([^"]+)"/)[1]);
const css = read(page.match(/<link rel="stylesheet"[^>]*href="\/([^"]+)"/)[1]);
page = page
  .replace(/<script type="module".*?<\/script>/, '')
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + css + '</style>')
  .replace(
    '</body>',
    () => '<script type="module">' + js.replace(/<\/script/gi, '<\\/script') + '</script></body>',
  );
for (const path of readdirSync('dist/assets', { withFileTypes: true })
  .map((a) => a.name)
  .filter((p) => p.endsWith('woff2'))) {
  page = page.replaceAll('/assets/' + path, asData('assets/' + path, 'font/woff2'));
}
for (const name of ['hand.webp', 'sky.webp', 'stories.webp', 'people.webp', 'vs.svg']) {
  page = page.replaceAll('/' + name, asData(name, name.endsWith('svg') ? 'image/svg+xml' : 'image/webp'));
}
writeFileSync('Vicky-Singh-Demo.html', page);
