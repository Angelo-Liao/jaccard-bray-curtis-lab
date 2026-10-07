'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {compare}=require('../dist/math.js');
const cases=JSON.parse(fs.readFileSync(path.join(__dirname,'cases.json'),'utf8')).cases;
let assertions=0;
const eq=(got,want,label)=>{assertions++;if(want===null)assert.equal(got,null,label);else assert.ok(Number.isFinite(got)&&Math.abs(got-want)<1e-10,`${label}: got ${got}, expected ${want}`);};
const rows=[];
for(const c of cases){const r=compare(c.x,c.y);for(const [key,want]of Object.entries({a:c.shared,j:c.J,jDistance:c.dJ,denom:c.denominator,difference:c.L1,shared:c.W,bcDistance:c.dBC,bc:c.SBC}))eq(r[key],want,`${c.name}/${key}`);eq(r.a+r.b+r.c,c.union,'union');rows.push({name:c.name,pass:true,similarityJ:r.j,similarityBC:r.bc});}
function oracle(x,y,mode){let X=[...x],Y=[...y];if(mode==='binary'){X=X.map(v=>Number(v>0));Y=Y.map(v=>Number(v>0));}let sx=X.reduce((a,b)=>a+b,0),sy=Y.reduce((a,b)=>a+b,0);if(mode==='relative'){if(!sx||!sy)return null;X=X.map(v=>v/sx);Y=Y.map(v=>v/sy);}const den=X.reduce((a,b)=>a+b,0)+Y.reduce((a,b)=>a+b,0);return den?1-X.reduce((s,v,i)=>s+Math.abs(v-Y[i]),0)/den:null;}
const vals=[0,1,2,100],vecs=[];for(const a of vals)for(const b of vals)for(const c of vals)vecs.push([a,b,c]);
for(const x of vecs)for(const y of vecs)for(const mode of ['raw','relative','binary']){
 const r=compare(x,y,mode),s=compare(y,x,mode),z=compare([...x,0,0],[...y,0,0],mode);
 const union=x.filter((v,i)=>v>0||y[i]>0).length,intersection=x.filter((v,i)=>v>0&&y[i]>0).length;
 eq(r.j,union?intersection/union:null,'J oracle');eq(r.bc,oracle(x,y,mode),'BC L1 oracle');
 for(const key of ['j','jDistance','bc','bcDistance']){eq(s[key],r[key],`${key} symmetry`);eq(z[key],r[key],`${key} double-zero invariance`);if(r[key]!==null){assertions++;assert.ok(r[key]>=-1e-12&&r[key]<=1+1e-12,`${key} bounds`);}}
 if(r.bc!==null){eq(r.bc+r.bcDistance,1,'BC complement');eq(compare(x.map(v=>v*7),y.map(v=>v*7),mode).bc,r.bc,'common scaling');}
 if(r.j!==null)eq(r.j+r.jDistance,1,'J complement');
 if(mode==='binary'&&r.j!==null)eq(r.bc,2*r.j/(1+r.j),'Sorensen from J');
 if(mode==='relative'&&r.bc!==null)eq(compare(x.map(v=>v*7),y.map(v=>v*3),mode).bc,r.bc,'separate scaling after relative');
}
const invalid=[()=>compare([],[]),()=>compare([1],[1,2]),()=>compare([-1],[0]),()=>compare([NaN],[1]),()=>compare([Infinity],[1]),()=>compare(['1'],[1]),()=>compare([1],[1],'unknown')];for(const f of invalid){assertions++;assert.throws(f);}
eq(compare([2,1,0],[4,2,0],'relative').bc,1,'relative double');
eq(compare([0,0],[4,2],'relative').bc,null,'relative one empty');
const u=[1,0],v=[1,1],w=[0,1];const triangle={direct:compare(u,w).bcDistance,via:compare(u,v).bcDistance+compare(v,w).bcDistance};assertions++;assert.ok(triangle.direct>triangle.via);
const report={checkedAt:new Date().toISOString(),testedFile:'dist/math.js',syntheticCases:rows,exhaustivePairModes:vecs.length**2*3,assertions,status:'passed',semimetricCounterexample:triangle,notTested:['Rendered desktop/mobile layout','R package execution']};
console.log(JSON.stringify(report,null,2));
