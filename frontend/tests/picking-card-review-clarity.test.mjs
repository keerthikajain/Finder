import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('picking card reserves readable title width and wraps at narrow breakpoints',async()=>{
 const css=await readFile(new URL('../src/warehouse.css',import.meta.url),'utf8');
 assert.match(css,/\.wh-task-heading\{display:grid;grid-template-columns:auto auto minmax\(0,1fr\) auto/);
 assert.match(css,/\.wh-task-heading \.sf-item-name-guide\{[^}]*word-break:normal/);
 assert.match(css,/@media\(max-width:850px\)/);
});
test('deferred cards identify item and reuse retry and owner review paths',async()=>{
 const src=await readFile(new URL('../src/warehouse.jsx',import.meta.url),'utf8');
 assert.match(src,/line\.selected\.name\+' — location under review/);
 assert.match(src,/onClick=\{\(\)=>retryPick\(line\.index\)\}/);
 assert.match(src,/line\.deferred_reason==='reported'&&owner&&<button/);
 assert.match(src,/onClick=\{\(\)=>navigate\('review'\)\}/);
});
