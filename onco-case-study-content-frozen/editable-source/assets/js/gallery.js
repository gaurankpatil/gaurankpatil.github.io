(()=>{
'use strict';
const el=id=>document.getElementById(id), qs=(s,p=document)=>p.querySelector(s), list=(s,p=document)=>Array.from(p.querySelectorAll(s));
const images=JSON.parse(el('shots').textContent);
for(const img of list('img[data-seed]'))images[img.dataset.seed]=img.getAttribute('src');
const dialog=el('viewer'),pic=el('zoomed'),pane=el('pane');
let opener=null;
function zoomTo(full){
 pane.classList.toggle('enlarged',full);el('scale').textContent=full?'Fit image':'Zoom in';pane.scrollTop=pane.scrollLeft=0;
}
function enlarge(g,dev,detail){
 const slide=qs('[aria-pressed=true]',g), overlay=detail&&slide.dataset.overlay;
 const record=images[dev+(overlay||slide.dataset.frame)];
 const name=g.dataset.name+' · '+slide.textContent+' · '+(dev==='M'?'Mobile':'Desktop');
 pic.src=record;pic.alt=name;pic.className=overlay?'popup':dev==='M'?'mobilepic':'';
 el('vtitle').textContent=name;opener=document.activeElement;dialog.showModal();zoomTo(false);el('close').focus()
}
function change(g,tab){
 list('[data-frame]',g).forEach(b=>b.setAttribute('aria-pressed',String(b===tab)));
 const id=tab.dataset.frame,overlay=tab.dataset.overlay;
 const hero=g.id==='screen-dashboard';
 const trial=hero?qs('.oc-demo-cta'):qs('.inline',g);
 if(trial){
  trial.href='#prototype/'+tab.dataset.route;
  trial.setAttribute('aria-label', (hero?'Open interactive prototype':'Try this view')+' · '+g.dataset.name+', '+tab.textContent+', in a new tab');
 }
 g.classList.toggle('dialogview',!!overlay);
 for(const device of ['D','M']){
  const area=qs('.openimg[data-device="'+device+'"]',g),img=qs('img',area),pop=qs('.modalshot',area);
  const deviceName=device==='M'?'mobile':'desktop';
  img.src=images[device+id];img.alt=(tab.dataset.description||g.dataset.name+' · '+tab.textContent)+' · '+deviceName;
  img.classList.toggle('tallshot',id!=='listfind'&&id!=='listnone');
  area.setAttribute('aria-label','Enlarge '+img.alt);
  pop.hidden=!overlay;
  if(overlay){
   const inner=qs('img',pop);inner.src=images[device+overlay];inner.alt=tab.textContent;
   inner.style.setProperty('--mw',device==='M'?'91%':overlay==='visit'?'34%':overlay==='account'?'23%':'32%');
  }
 }
 const caption=qs('.caption',g);if(caption)caption.textContent=tab.dataset.caption;
}
for(const g of list('.shots')){
 const tabs=list('[data-frame]',g);
 tabs.forEach(b=>b.onclick=()=>change(g,b));
 list('button[data-device]',g).forEach(b=>b.onclick=()=>enlarge(g,b.dataset.device,true));
 change(g,tabs[0]);
}
el('scale').onclick=()=>zoomTo(!pane.classList.contains('enlarged'));
el('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{opener?.focus({preventScroll:true});pic.removeAttribute('src')};
const title=document.title;
function route(){
 const [hash,...parts]=location.hash.split('/');const step=parts.join('/');
 const isDemo=hash==='#prototype',shell=el('prototypeView'),iframe=el('application');
 document.documentElement.classList.toggle('show-demo',isDemo);
 shell.hidden=!isDemo;
 if(!isDemo){
  if(iframe.hasAttribute('srcdoc'))iframe.removeAttribute('srcdoc');
  document.title=title;
  if(hash==='#screen-summary'||hash==='#screen-plan'){
   const figure=el(hash.slice(1));
   const details=figure.closest('details.oc-full');
   if(details){
    details.open=true;
    window.requestAnimationFrame(()=>figure.scrollIntoView({block:'start',behavior:'instant'}));
   }
  }
  return
 }
 document.title='OncoCore · Interactive prototype | Gaurank Patil';
 const routes=JSON.parse(el('routes').textContent);
 const picked=step==='dashboard/account'?'dashboard':Object.prototype.hasOwnProperty.call(routes,step)?step:'cases';
 const config=routes[picked],base=picked.split('/')[0];
 el('return').href=step?'#screen-'+base:'#overview';
 if(step){
  const g=el('screen-'+base);
  const tab=list('[data-route]',g).find(b=>b.dataset.route===picked);
  if(tab)change(g,tab);
 }
 const src=new TextDecoder().decode(Uint8Array.from(atob(el('demo').textContent.trim()),c=>c.charCodeAt(0)));
 iframe.srcdoc=src.replace(/__OCIMG_([a-z0-9]+)__/gi,(_,k)=>images[k]).replace('__START_VIEW__',()=>JSON.stringify(config));
}
window.addEventListener('hashchange',route);route();
})();
