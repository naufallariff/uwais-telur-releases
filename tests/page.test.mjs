import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const html=readFileSync(new URL('../site/index.html',import.meta.url),'utf8');
test('download hub exposes approved website and developer contacts',()=>{for(const href of ['https://uwais-telur-website.pages.dev/','https://github.com/naufallariff','mailto:naufalarif09@gmail.com'])assert.ok(html.includes(`href="${href}"`),href);});
test('brand assets referenced by HTML are published locally',()=>{const images=[...html.matchAll(/<img[^>]+src="([^"]+)"/g)];assert.ok(images.length);for(const [,src] of images)assert.ok(existsSync(new URL('../site/'+src,import.meta.url)),src);assert.ok(!html.includes('>UT</div>'));});
