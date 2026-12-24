function topics(pool){
 if(!skills[0].attempts)return [1,...pool.filter(n=>n!==1)]
 return pool
}
function banner(){return `<div class="mast"><div><small>${"INTERVIEW ENGLISH   /   CLOZE"}</small><h1>${lang==='cn'&&run()?.deck[run().idx]%12===1?"I look forward to hear 还是 hearing？":t('subtitle')}</h1></div>${button(t('library')+' ↗','special','dark')}</div>`}
function custom(v){return '<div class="letter" dir="ltr"><small>From &nbsp; / &nbsp; Candidate &nbsp; → &nbsp; Recruiting</small><p>'+E(v.ask).replace('___','<b id="blank">_____</b>')+'</p></div>'}
function widget(){return '<h3>'+t('progress')+'</h3>'}
function after(){return ''}
function activate(r){
 if(!r)return
 if(r.feedback!==null){$('#blank').textContent=q.correct;return}
 document.querySelectorAll('.choice').forEach((b,i)=>{b.onpointerenter=b.onfocus=()=>$('#blank').textContent=q.opts[i];b.onpointerleave=b.onblur=()=>$('#blank').textContent='_____'})
}
