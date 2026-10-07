const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const {parseHTML}=require('linkedom');
const {window}=parseHTML(fs.readFileSync(__dirname+'/../dist/index.html','utf8'));const {document}=window;
Object.defineProperty(window.HTMLSelectElement.prototype,'value',{get(){return this._value??this.querySelector('option')?.getAttribute('value')},set(v){this._value=v},configurable:true});
Object.defineProperty(window.HTMLSelectElement.prototype,'selectedOptions',{get(){return [...this.querySelectorAll('option')].filter(x=>x.getAttribute('value')===this.value)},configurable:true});
window.HTMLElement.prototype.scrollIntoView=()=>{};
const context=vm.createContext({document,window,globalThis:window,SimilarityMath:require('../dist/math.js'),matchMedia:()=>({matches:true}),console});
vm.runInContext(fs.readFileSync(__dirname+'/../dist/app.js','utf8'),context);
const q=s=>document.querySelector(s),click=s=>q(s).dispatchEvent(new window.Event('click',{bubbles:true})),change=()=>q('#mode').dispatchEvent(new window.Event('change'));
let count=0;const check=(a,b)=>{assert.equal(a,b);count++};
check(q('#j-score').textContent,'0.750');check(q('#bc-score').textContent,'0.560');
const expected={same:['1.000','1.000'],disjoint:['0.000','0.000'],swap:['1.000','0.200'],rare:['0.333','0.990'],double:['1.000','0.667'],binary:['0.333','0.500'],empty:['0.000','0.000'],bothEmpty:['—','—']};
for(const [key,values] of Object.entries(expected)){click(`[data-key="${key}"]`);check(q('#j-score').textContent,values[0]);check(q('#bc-score').textContent,values[1]);}
click('[data-key="double"]');q('#mode').value='relative';change();check(q('#bc-score').textContent,'1.000');
click('[data-key="binary"]');q('#mode').value='binary';change();assert.match(q('#interpretation').textContent,/分母不同/);count++;
q('#extra-zero').checked=true;q('#extra-zero').dispatchEvent(new window.Event('change'));check(q('#bc-score').textContent,'0.500');check(q('#contribution').children.length,6);
const input=q('#data-rows input');input.value='';input.dispatchEvent(new window.Event('input',{bubbles:true}));check(q('#bc-score').textContent,'—');assert.match(q('#input-error').textContent,/空白/);count++;
input.value='-1';input.dispatchEvent(new window.Event('input',{bubbles:true}));check(q('#j-score').textContent,'—');
click('#reset');check(q('#j-score').textContent,'0.750');check(q('#mode').value,'raw');
click('[data-key="empty"]');q('#mode').value='relative';change();check(q('#bc-score').textContent,'—');check(q('#j-score').textContent,'0.000');
click('[aria-controls="answer1"]');check(q('#answer1').hidden,false);click('[aria-controls="answer1"]');check(q('#answer1').hidden,true);
click('[data-key="bothEmpty"]');for(const el of document.querySelectorAll('#data-rows input[data-i="0"]'))el.value='0.0001';q('#data-rows input').dispatchEvent(new window.Event('input',{bubbles:true}));assert.match(q('#bc-working').textContent,/e-4/);count++;
const ids=[...document.querySelectorAll('[id]')].map(x=>x.id);check(new Set(ids).size,ids.length);
for(const a of document.querySelectorAll('a[href^="#"]')){assert.ok(document.querySelector(a.getAttribute('href')));count++;}
for(const el of document.querySelectorAll('[src],link[href]')){const f=el.getAttribute('src')||el.getAttribute('href');if(!f.match(/^(https:|#)/))assert.ok(fs.existsSync(__dirname+'/../dist/'+f),f);count++;}
console.log(JSON.stringify({passed:count,scope:'DOM interaction, math display, controls, internal anchors, local assets',not_tested:'real browser layout, actual keyboard navigation, live production rendering'}));
