const PRODUCT='offer-line';
const tracks=[PRODUCT];
const icons=['M7 37 19 7h5l12 30 M12 26h19 M30 8l7 5-7 5'];
function glyph(i){return '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round" d="'+icons[i]+'"/></svg>'}
const E=v=>String(v).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const enPractice=[
['Could we ___ the meeting to Friday?','move','give','push at','move a meeting to + day'],
['I look forward to ___ from you.','hearing','hear','heard','look forward to + verb-ing'],
['I was responsible ___ quality checks.','for','at','to','be responsible for + noun'],
['We finished ___ schedule.','ahead of','on ahead','ahead from','ahead of schedule = early'],
['Thank you for ___ the call.','taking','take','taken','for + verb-ing'],
['Revenue rose ___ 20% from 100 to 120.','by','to','with','by = change · to = final value'],
['I ___ a team of four last summer.','led','lead','leaded','lead → led → led'],
['Could you walk me ___ your approach?','through','over at','with','walk someone through a plan'],
['We agreed ___ a launch date.','on','into','for at','agree on + plan'],
['Would you mind ___ that last point?','repeating','to repeat','repeated','mind + verb-ing'],
['I would like to ___ up on our conversation.','follow','look','make','follow up on + topic'],
['What would success ___ like here?','look','looks','looking','would + base verb']];
function rng(v){return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296}}
function shuffle(a,r=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const dims=[6,6,6,6,6,12,6,10,6,6];
function generate(i,seed){
 const v=seed%dims[i],r=rng(Math.imul(seed+13,317701)),n=(b=6)=>Math.floor(r()*b)+1;
 const num=(prompt,ans,eq,extra='')=>({kind:'number',prompt,ans,eq,extra});
 if(i===5||i===7){
  const [ask,correct,x,y,why]=enPractice[v]
  return {kind:'pick',prompt:i===5?t('practice')+' · English':t('pick'),ask,correct,opts:shuffle([correct,x,y],r),why:i===7?t(why):why}
 }

}
function makeSet(i){const pool=shuffle(Array.from({length:dims[i]},(_,j)=>j));return topics(pool).slice(0,5).map(v=>Math.floor(Math.random()*1000000)*dims[i]+v)}
function asNumber(s){
 s=s.trim().normalize('NFKC').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[٫,]/g,'.').replace('−','-').replace('٪','%')
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:\/\d+\.?\d*|%)?$/.test(s))return NaN;
 if(s.endsWith('%'))return +s.slice(0,-1)/100
 const [a,b=1]=s.split('/');return a/b
}
