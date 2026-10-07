/* Nonnegative, finite, commensurate vectors; explicit undefined empty cases. */
(function(root){
'use strict';
function compare(x,y,mode='raw') {
 if(!Array.isArray(x)||!Array.isArray(y)||x.length!==y.length||x.length===0) throw new Error('需要相同長度、至少一個物種的資料。');
 if(!['raw','relative','binary'].includes(mode)) throw new Error('未知的轉換方式。');
 if([...x,...y].some(v=>typeof v!=='number'||!Number.isFinite(v)||v<0)) throw new Error('資料必須是有限、非負數。');
 const a=x.filter((v,i)=>v>0&&y[i]>0).length,b=x.filter((v,i)=>v>0&&y[i]===0).length,c=x.filter((v,i)=>v===0&&y[i]>0).length,d=x.length-a-b-c;
 const tx=x.reduce((s,v)=>s+v,0),ty=y.reduce((s,v)=>s+v,0);
 const j=a+b+c?a/(a+b+c):null;
 const defined=mode!=='relative'||(tx>0&&ty>0);
 const X=x.map(v=>mode==='binary'?Number(v>0):mode==='relative'?(tx?v/tx:0):v);
 const Y=y.map(v=>mode==='binary'?Number(v>0):mode==='relative'?(ty?v/ty:0):v);
 const min=X.map((v,i)=>Math.min(v,Y[i])),diff=X.map((v,i)=>Math.abs(v-Y[i]));
 const denom=X.reduce((s,v)=>s+v,0)+Y.reduce((s,v)=>s+v,0),shared=min.reduce((s,v)=>s+v,0),difference=diff.reduce((s,v)=>s+v,0);
 const bc=defined&&denom>0?2*shared/denom:null;
 return {a,b,c,d,j,jDistance:j===null?null:1-j,bc,bcDistance:bc===null?null:difference/denom,X,Y,min,diff,denom,shared,difference,tx,ty,mode,defined};
}
const api={compare}; if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SimilarityMath=api;
})(typeof globalThis!=='undefined'?globalThis:this);
