// Offline regression test: emulate a per-invocation Netlify Blobs token.
// This does not contact the actual Netlify site or change real user data.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {readFile} from 'node:fs/promises';
const stores=new Map();
const map=name=>{if(!stores.has(name))stores.set(name,new Map());return stores.get(name);};
let generation=0, fail=false, opens=[];
globalThis.__testGetStore=({name,region})=>{
  const captured=generation; opens.push([generation,name,region]);
  const check=()=>{if(fail||captured!==generation)throw new Error('Failed to decode token: Token expired');};
  const m=map(name);
  return {
    async get(key){check();return m.has(key)?JSON.parse(m.get(key)):null;},
    async set(key,value,opts={}){check();if(opts.onlyIfNew&&m.has(key))return {modified:false};m.set(key,value);return {modified:true};},
    async delete(key){check();m.delete(key);},
    async list({prefix=''}){check();return {blobs:[...m.keys()].filter(k=>k.startsWith(prefix)).map(key=>({key}))};}
  };
};
const source=(await readFile(new URL('../netlify/functions/api.mjs',import.meta.url),'utf8')).replace("import { getStore } from '@netlify/blobs';",'const getStore=globalThis.__testGetStore;');
const {default:handler}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
assert.equal(opens.length,0,'Stores must not be opened at module initialization');
const oldUser={userId:'existing-student-01',className:'FOS12A',classSlug:'fos12a',nickname:'AltKonto',nickSlug:'altkonto',role:'student',salt:'existing-salt'};
const password='original-password';oldUser.passwordHash=crypto.scryptSync(password,oldUser.salt,64).toString('hex');
const userKey='u/fos12a/altkonto',progressKey='p/fos12a/existing-student-01';
const oldProgress={xp:70,completed:{w1:true,w2:true},answers:{w1:'SELECT * FROM kunden;'}};
const originalUser=JSON.stringify(oldUser);
map('sqlq-users').set(userKey,originalUser);
map('sqlq-classes').set('c/fos12a',JSON.stringify({className:'FOS12A',classSlug:'fos12a'}));
map('sqlq-progress').set(progressKey,JSON.stringify(oldProgress));
const login={action:'login',className:'FOS12A',nickname:'AltKonto',password};
async function call(body){generation++;const res=await handler(new Request('https://example.invalid/api',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}));return {status:res.status,...await res.json()};}
const first=await call(login);assert.equal(first.status,200);assert.deepEqual(first.progress,oldProgress);assert.equal(first.user.userId,oldUser.userId);
const second=await call(login);assert.equal(second.status,200);assert.deepEqual(second.progress,oldProgress);assert.notEqual(first.token,second.token);
const restored=await call({action:'getProgress',token:first.token});assert.equal(restored.status,200);assert.deepEqual(restored.progress,oldProgress);
const saved=await call({action:'saveProgress',token:second.token,progress:{...oldProgress,xp:105,completed:{...oldProgress.completed,w3:true}}});assert.equal(saved.status,200);
const restoredAgain=await call(login);assert.equal(restoredAgain.progress.xp,105);assert.equal(restoredAgain.progress.completed.w3,true);
assert.equal(map('sqlq-users').get(userKey),originalUser,'Account/hash/id must remain unchanged');
const bad=await call({...login,password:'incorrect'});assert.equal(bad.status,401);
const expired='old-expired-session';map('sqlq-sessions').set('s/'+crypto.createHash('sha256').update(expired).digest('hex'),JSON.stringify({userKey,userId:oldUser.userId,expiresAt:Date.now()-1}));
const ex=await call({action:'getProgress',token:expired});assert.equal(ex.status,401);assert.match(ex.error,/Sitzung abgelaufen/);
fail=true;const unavailable=await call(login);assert.equal(unavailable.status,503);assert.equal(unavailable.code,'BLOBS_TOKEN_ERROR');assert.match(unavailable.error,/nicht neu erstellt/);fail=false;
assert.equal((await call(login)).progress.xp,105);
assert.equal(map('sqlq-users').size,1);assert.equal(map('sqlq-progress').size,1);
console.log('OK: existing account and progress, repeated warm invocations with rotating runtime tokens, save/restore, invalid password, expired student session, temporary Blobs error.');
