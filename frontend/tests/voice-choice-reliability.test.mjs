import test from 'node:test';
import assert from 'node:assert/strict';
import {endOfTurnSilenceMs} from '../src/recording.js';
import {fixedVoicePrompt} from '../src/fixed-voice-prompt.js';

test('short commands allow a natural response pause without changing long dictation',()=>{
 assert.ok(endOfTurnSilenceMs({shortCommand:true})>=1800);
 assert.equal(endOfTurnSilenceMs(),1350);
});

test('fixed choice audio retries one transient 502 then returns usable audio',async()=>{
 const previous=globalThis.fetch;
 let calls=0;
 globalThis.fetch=async()=>{calls++;return calls===1?
  {ok:false,status:502}:
  {ok:true,status:200,blob:async()=>new Blob(['audio'],{type:'audio/wav'})};};
 try{
  const audio=await fixedVoicePrompt('choose_mode','en-IN');
  assert.equal(await audio.text(),'audio');
  assert.equal(calls,2);
 }finally{globalThis.fetch=previous;}
});

test('fixed choice audio does not retry permanent errors',async()=>{
 const previous=globalThis.fetch;
 let calls=0;
 globalThis.fetch=async()=>{calls++;return {ok:false,status:401,json:async()=>({detail:'Unauthorized'})};};
 try{
  await assert.rejects(()=>fixedVoicePrompt('choose_mode','hi-IN'),/Unauthorized/);
  assert.equal(calls,1);
 }finally{globalThis.fetch=previous;}
});
