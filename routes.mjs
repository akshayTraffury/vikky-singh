import { mkdirSync, copyFileSync } from 'node:fs';
import { routes, products } from './src/data.ts';
for (const route of routes.filter((r) => r !== '/')) {
  mkdirSync('dist' + route, { recursive: true });
  copyFileSync('dist/index.html', 'dist' + route + '/index.html');
}
console.log(routes.length + ' routes • ' + products.length + ' products');
