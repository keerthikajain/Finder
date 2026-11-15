import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('picking card reserves readable title width and wraps at narrow breakpoints',async()=>{
 const css=await readFile(new URL('../src/warehouse.css',import.meta.url),'utf8');
 assert.match(css,/\.sf-picking-card-header\{display:grid;grid-template-columns:96px minmax\(0,1fr\)/);
 assert.match(css,/\.sf-picking-card-header \.sf-item-name-guide\{[^}]*word-break:normal/);
 assert.match(css,/@media\(max-width:700px\)\{\.wh-task-list > article\.wh-task > \.sf-picking-card-header\{grid-template-columns:72px minmax\(0,1fr\)/);
});
test('deferred cards identify item and reuse retry and owner review paths',async()=>{
 const src=await readFile(new URL('../src/warehouse.jsx',import.meta.url),'utf8');
 assert.match(src,/line\.selected\.name\+' — location under review/);
 assert.match(src,/onClick=\{\(\)=>retryPick\(line\.index\)\}/);
 assert.match(src,/line\.deferred_reason==='reported'&&owner&&<button/);
 assert.match(src,/onClick=\{\(\)=>navigate\('review'\)\}/);
});
