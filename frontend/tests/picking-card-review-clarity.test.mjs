import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('picking card reserves readable title width and wraps at narrow breakpoints',async()=>{
 const css=await readFile(new URL('../src/warehouse.css',import.meta.url),'utf8');
 assert.match(css,/\.wh-task-list > article\.wh-task > \.sf-picking-card-header\s*\{[^}]*grid-template-columns:88px minmax\(0,1fr\)/);
 assert.match(css,/\.sf-picking-card-header \.sf-item-name-guide\s*\{[^}]*word-break:normal/);
 assert.match(css,/@media\(max-width:700px\)\s*\{[\s\S]*?\.sf-picking-card-header\s*\{grid-template-columns:64px minmax\(0,1fr\)/);
 assert.match(css,/@media\(max-width:360px\)\s*\{[\s\S]*?\.sf-picking-card-header\s*\{grid-template-columns:52px minmax\(0,1fr\)/);
});
test('deferred cards identify item and reuse retry and owner review paths',async()=>{
 const src=await readFile(new URL('../src/warehouse.jsx',import.meta.url),'utf8');
 assert.match(src,/line\.selected\.name\+' — location under review/);
 assert.match(src,/onClick=\{\(\)=>retryPick\(line\.index\)\}/);
 assert.match(src,/line\.deferred_reason==='reported'&&owner&&<button/);
 assert.match(src,/onClick=\{\(\)=>navigate\('review'\)\}/);
});
