import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import initSqlJs from 'sql.js';
const SQL = await initSqlJs();
globalThis.window = {};
await import('../public/content.js');
const C=window.SQL_COURSE;
const seeds=Object.fromEntries(await Promise.all(Object.entries({event:'seed.sql',test:'test-seed.sql',test2:'test2-seed.sql'}).map(async ([k,v])=>[k,await readFile(new URL('../public/'+v,import.meta.url),'utf8')])));
const tasks=[...C.tasks,...C.bonusTasks];
assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length,'Aufgaben-IDs müssen eindeutig sein');
let sqlCount=0;
for(const task of tasks.filter(t=>t.type==='sql')){
  const db=new SQL.Database();
  try{
    db.exec(seeds[task.database||'event']);
    const result=db.exec(task.expectedSql);
    const expected=Number(task.rowHint.match(/\d+/)[0]);
    const actual=task.mode==='mutation'?db.getRowsModified():result[0]?.values.length||0;
    assert.equal(actual,expected,`${task.id}: Datensatzzahl stimmt nicht`);
    if(task.mode==='mutation')db.exec(task.verifySql);
    assert.equal(db.exec('PRAGMA foreign_key_check;').length,0,`${task.id}: Fremdschlüsselfehler`);
    sqlCount++;
  }finally{db.close();}
}
for(const key of ['test','test2']){
  const ts=tasks.filter(t=>t.isTest&&t.database===key);
  assert.equal(ts.length,36);
  for(const [afb,count] of [['I',9],['II',18],['III',9]])assert.equal(ts.filter(t=>t.afb===afb).length,count);
  assert(!ts.some(t=>/\bJOIN\b/i.test(t.expectedSql||'')),`${key}: JOIN ist nicht Bestandteil des Tests`);
  const db=new SQL.Database();
  try{db.exec(seeds[key]);for(const table of C.finalCases[key].tables)assert.equal(db.exec(`SELECT COUNT(*) FROM ${table.name}`)[0].values[0][0],table.count,`${key}: ${table.name}`);}finally{db.close();}
}
console.log(`OK: ${sqlCount} SQL-Aufgaben, zwei getrennte Abschlusstests mit je 36 Aufgaben.`);

// Verify the worked examples against exactly the same SQL engine and seed.
function readRows(db,sql){
  const result=db.exec(sql);
  if(result.length)return result[0];
  const stmt=db.prepare(sql);try{return {columns:stmt.getColumnNames(),values:[]};}finally{stmt.free();}
}
function assertRows(actual,expected,label){
  assert.equal(actual.length,expected.length,label);
  for(let i=0;i<actual.length;i++){
    assert.equal(actual[i].length,expected[i].length,label);
    for(let j=0;j<actual[i].length;j++){
      const a=actual[i][j],b=expected[i][j];
      if(typeof a==='number'&&typeof b==='number')assert(Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a),Math.abs(b)),label);
      else assert.equal(a,b,label);
    }
  }
}
assert.equal(new Set(C.lessonExamples.map(x=>x.id)).size,C.lessonExamples.length);
for(const ex of C.lessonExamples){
  const db=new SQL.Database();
  try{
    db.exec(seeds.event);
    let r;
    if(ex.verifySql){
      assertRows(readRows(db,ex.verifySql).values,ex.beforeRows,ex.id+' vorher');
      db.exec(ex.sql);assert.equal(db.getRowsModified(),ex.changed,ex.id+' Änderungen');
      r=readRows(db,ex.verifySql);
    }else r=readRows(db,ex.sql);
    assert.deepEqual(r.columns,ex.columns,ex.id+' Spalten');assertRows(r.values,ex.rows,ex.id+' Ergebnis');
    assert.equal(db.exec('PRAGMA foreign_key_check;').length,0,ex.id+' Fremdschlüssel');
  }finally{db.close();}
}
console.log(`OK: ${C.lessonExamples.length} ausgearbeitete Lernbeispiele.`);
