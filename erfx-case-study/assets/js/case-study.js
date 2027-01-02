'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const byId=s=>document.getElementById(s);
const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on));
const app=window.erfxApp;
const scenes={
 workspace:['Sourcing Events','Explore the buyer and supplier workspaces.'],
 heroBuyer:['Compare bids','Compare both bids for the same support coverage.'],
 recommend:['Supplier recommendation','Review the supplier recommendation.'],
 heroSupplier:['Supplier revision','Revise a submitted offer.'],
 answer:['Buyer reply','Riverline IT reads the buyer’s reply about support hours.'],
 resubmitted:['Revised bid','The buyer sees Riverline IT’s revised offer after resubmission.'],
 home:['Sourcing events','The buyer’s list shows the next date, supplier participation and update for each request.'],
 board:['Board','The same requests grouped by stage. Open a card to check what needs to happen next.'],
 myBids:['My bids','Riverline IT can return to its draft or submitted bids.'],
 myQuestions:['Questions','Riverline IT checks the buyer’s answer and other open questions.'],
 inbox:['Invitations','The supplier sees invitations, bid deadlines and the status of their own response.'],
 lines:['Line items','The buyer sets the quantity and delivery date for each item. Suppliers see what to quote without seeing internal estimates.'],
 weights:['Weights','The buyer assigns 60% to technical criteria and 40% to price. The total must reach 100% before publication.'],
 ask:['Questions','The supplier asks about test systems. Try replying that weekdays are enough for testing, while the live store needs 24-hour cover.'],
 quote:['Pricing','One item is priced. Enter 32000 as the daily setup rate in rupees and 18 as the example tax rate, then continue.'],
 bids:['Responses','The buyer sees Riverline IT’s submitted offer. Its lower draft rate stays private until the supplier resubmits.'],
 fix:['Missing price','The supplier can locate the missing rate and tax directly from the Pricing step.'],
 priority:['Needs attention','Events requiring follow-up.'],scope:['RFx details','Buyer setup.'],review:['Review','Check the details before publication.'],
 revision:['Revision','Saved draft of an updated bid.'],invitation:['Invitation','A supplier’s invitation.'],choose:['Suppliers','Review the five selected suppliers for the monitoring request.']
};
function frameFor(scene,preview){
 if(!Object.prototype.hasOwnProperty.call(scenes,scene))scene='home';
 const fr=document.createElement('iframe');
 
 fr.setAttribute('sandbox','allow-scripts allow-forms allow-downloads');
 fr.title=preview?scenes[scene][1]:'Interactive eRFx prototype, starting at '+scenes[scene][0];
 if(preview){fr.tabIndex=-1;fr.setAttribute('aria-hidden','true')}
 scene=({workspace:'home',heroBuyer:'buyer',heroSupplier:'supplier'})[scene]||scene;
 fr.srcdoc=app.replace('SCENESTART',(preview?'preview':'')+scene);
 return fr;
}
function replaceFrame(target,scene,preview=true){
 const f=frameFor(scene,preview);target.innerHTML='';target.appendChild(f);return f
}
// Match the desktop and mobile frames in eRFx Workspaces. Scale the entire frame together.
const sizes={desktop:[1440,1000],mobile:[390,844]};
const galleries=[];
function prototypeURL(scene){
 if(!Object.prototype.hasOwnProperty.call(scenes,scene))scene='home';
 return 'prototype.html?scene='+encodeURIComponent(scene);
}
function setPrototypeLink(link,scene){
 link.href=prototypeURL(scene);link.target='_blank';link.rel='noopener';
 link.setAttribute('aria-label',link.textContent.trim()+' (opens in a new tab)');
}
function scaleGallery(g){
 const k=g.stage.clientWidth/g.w;
 if(g.fr)g.fr.style.transform='scale('+k+')'
}
function renderFrame(g){
 if(g.el)g.stage.style.setProperty('--gal-ratio',100*g.h/g.w+'%');
 if(g.loaded===g.scene+'-'+g.device){scaleGallery(g);return}
 g.loaded=g.scene+'-'+g.device;
 g.fr=replaceFrame(g.stage,g.scene);
 g.fr.width=g.w;g.fr.height=g.h;scaleGallery(g);
}
function updateGallery(g,force=false){
 g.device=g.chosen||(window.innerWidth<560?'mobile':'desktop');
 [g.w,g.h]=sizes[g.device];
 g.canvas.classList.toggle('mobile',g.device==='mobile');
 const name=scenes[g.scene][0],info=scenes[g.scene][1];
 g.zoom.setAttribute('aria-label','Enlarge '+name+' preview, '+g.device+'. '+info);
 g.options.forEach(b=>pressed(b,b.dataset.view===g.scene));
 g.devices.forEach(b=>pressed(b,b.dataset.device===g.device));
 if(g.note)g.note.innerHTML='<b>'+name+'</b>'+info;
 g.caption.textContent=info;
 if(g.el)setPrototypeLink(g.el.querySelector('.try'),g.scene);
 if(force||g.fr)renderFrame(g)
}
const lazy='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 entries.forEach(e=>{if(e.isIntersecting){const g=galleries.find(g=>g.el===e.target);if(g)renderFrame(g);lazy.unobserve(e.target)}})
},{rootMargin:'500px 0px'}):null;
$$('[data-gallery]').forEach(el=>{
 const views=el.dataset.gallery.split(' '),title=el.dataset.title;
 const tabs=views.map(v=>'<button data-view="'+v+'">'+scenes[v][0]+'</button>').join('');
 el.innerHTML='<div class="preview-canvas"><div class="preview-stage" inert aria-hidden="true"></div><button class="zoom-action" type="button"><span><svg class="ic" aria-hidden="true"><use href="#i-expand"></use></svg></span></button></div><figcaption><div class="options" aria-label="'+title+' views" role="group">'+tabs+'</div><div class="links"><div class="device" role="group" aria-label="Preview size"><button data-device="desktop">Desktop</button><button data-device="mobile">Mobile</button></div><a class="try" href="prototype.html?scene=home" target="_blank" rel="noopener">Try this view</a></div><p class="screen-note" aria-live="polite"></p></figcaption>';
 const child=q=>el.querySelector(q);
 const g={el,scene:views[0],title,canvas:child('.preview-canvas'),stage:child('.preview-stage'),zoom:child('.zoom-action'),devices:[...el.querySelectorAll('[data-device]')],options:[...el.querySelectorAll('[data-view]')],caption:child('.screen-note'),note:byId(el.dataset.note||'none')};
 if(g.note)g.caption.hidden=true;
 g.options.forEach(b=>b.onclick=()=>{g.scene=b.dataset.view;updateGallery(g,true)});
 g.devices.forEach(b=>b.onclick=()=>{
  const pos=b.getBoundingClientRect().top;g.chosen=b.dataset.device;updateGallery(g,true);
  const diff=b.getBoundingClientRect().top-pos;
  if(Math.abs(diff)>2){const html=document.documentElement;html.style.scrollBehavior='auto';window.scrollBy(0,diff);html.style.scrollBehavior=''}
 });
 g.zoom.onclick=()=>openViewer(g);
 setPrototypeLink(child('.try'),g.scene);
 g.el.setAttribute('aria-label',title);galleries.push(g);updateGallery(g,!lazy);if(lazy)lazy.observe(el)
});
const demo=byId('demo'),viewer=byId('viewer'),port=byId('viewport'),sheet=byId('sheet');
let returnTo,zoomGallery,zoom,fit;
function pop(d,origin){
 returnTo=origin;document.body.classList.add('menu-open');d.showModal();
 d.querySelector('[data-close]').focus({preventScroll:true});
}
function openDemo(scene,origin){
 const link=document.createElement('a');setPrototypeLink(link,scene);link.click()
}
$$('[data-demo]').forEach(link=>setPrototypeLink(link,link.dataset.demo));
$$('[data-close]').forEach(b=>b.onclick=()=>byId(b.dataset.close).close());
[viewer,demo].forEach(d=>{
 d.addEventListener('close',()=>{
  if(d===demo&&!d.open){const fr=d.querySelector('iframe');if(fr)fr.remove()}
  // A queued close event can run after the next photo is already open.
  else if(!viewer.open)sheet.innerHTML='';
  if(!viewer.open&&!demo.open){
   document.body.classList.remove('menu-open');
   if(returnTo)returnTo.focus({preventScroll:true})
  }
 });
});
window.addEventListener('message',e=>{
 if(demo.open&&demo.querySelector('iframe')&&e.source===demo.querySelector('iframe').contentWindow&&e.data==='gp-exit-demo')demo.close()
});
const zLevel=byId('zoomLevel');
function resizeView(level=0){
 if(!viewer.open)return;
 const g=zoomGallery,fr=sheet.firstElementChild;
 fit=Math.min((port.clientWidth-18)/g.w,(port.clientHeight-20)/g.h,1.35);
 zoom=level?Math.max(fit,Math.min(3,level)):fit;
 sheet.style.width=(g.w*zoom)+'px';sheet.style.height=(g.h*zoom)+'px';
 sheet.style.marginTop=Math.max(0,(port.clientHeight-g.h*zoom)/2)+'px';
 fr.style.transform='scale('+zoom+')';
 zLevel.textContent=Math.round(zoom*100)+'% · '+(g.device==='image'?'Detail':g.device==='mobile'?'Mobile':'Desktop');
 byId('less').disabled=zoom<=fit;byId('more').disabled=zoom>=3;
 if(g.highlight){
   const point=g.highlight;
   port.scrollTo((point.offsetLeft+point.offsetWidth/2)*zoom-port.clientWidth/2,
                 (point.offsetTop+point.offsetHeight/2)*zoom-port.clientHeight/2);
 }
}
function openViewer(g){
 byId('tryZoom').hidden=false;setPrototypeLink(byId('tryZoom'),g.scene);zoomGallery=g;byId('viewer-label').textContent=scenes[g.scene][0];
 const fr=replaceFrame(sheet,g.scene);fr.width=g.w;fr.height=g.h;
 pop(viewer,g.zoom);resizeView();port.scrollTo(0,0);
}
byId('more').onclick=()=>resizeView(zoom*1.35);
byId('less').onclick=()=>resizeView(zoom/1.35);
byId('fitZoom').onclick=()=>resizeView();
byId('tryZoom').onclick=()=>viewer.close();
let pan;
port.onpointerdown=e=>{if(e.pointerType==='mouse'&&zoom>fit){pan=[e.clientX,e.clientY,port.scrollLeft,port.scrollTop];port.setPointerCapture(e.pointerId);port.style.cursor='grabbing'}};
port.onpointermove=e=>{if(pan){port.scrollTo(pan[2]+pan[0]-e.clientX,pan[3]+pan[1]-e.clientY)}};
port.onlostpointercapture=()=>{pan=null;port.style.cursor=''};
function switcher(key,change){
 const buttons=$$('[data-'+key+']');buttons.forEach(b=>b.onclick=()=>{buttons.forEach(c=>pressed(c,b===c));change(b.getAttribute('data-'+key))})
}
switcher('bid',v=>{
 byId('suppAmount').textContent=v==='first'?'₹27,80,080':'₹26,66,800';
 byId('buyerAmount').textContent=v==='last'?'₹26,66,800':'₹27,80,080';
 byId('suppLabel').textContent=v==='first'?'Submitted v1':v==='edit'?'Saved revision':'Submitted v2';
 byId('buyerLabel').textContent=v==='last'?'Submitted v2':'Submitted v1'
});
const layoutExample=byId('dd-layout');
switcher('layout',layout=>{
 const split=layout==='split';
 byId('dd-lists').hidden=!split;
 byId('dd-table').hidden=split;
 if(split && removal===1)setRemoval(0,false);
});
let removal=0;
const tryRemoval=byId('tryRemoval'),stopRemoval=byId('stopRemoval');
function setRemoval(n,restoreFocus=true){
 removal=n;
 const removed=n===2;
 layoutExample.classList.toggle('dd-preview',n===1);
 layoutExample.classList.toggle('dd-removed',removed);
 byId('dd-available').textContent=removed?'37':'35';
 byId('dd-shortlist').textContent=byId('nAll').textContent=removed?'3':'5';
 byId('nHere').textContent=removed?'0':'2';
 byId('nExplanation').textContent=[
  'Preview which two suppliers would come off the invitation list.',
  'Remove Northlake Labs and Ashwood Solutions? Three suppliers will remain on the invitation list.',
  'Three suppliers remain. All three offer round-the-clock support.',
  'All five suppliers are selected again, including Northlake Labs and Ashwood Solutions.'
 ][n];
 tryRemoval.textContent=['Preview removal','Remove 2 suppliers','Undo removal','Preview removal'][n];
 stopRemoval.hidden=n!==1;
 if(restoreFocus)tryRemoval.focus({preventScroll:true});
}
tryRemoval.onclick=()=>setRemoval(removal===3?1:removal+1);
stopRemoval.onclick=()=>setRemoval(0);
const topLink=$('.to-top'),siteHeader=$('.site-header'),caseNav=$('.case-nav'),navRow=$('.case-nav__inner');
const anchors=$$('.case-nav a'),sections=anchors.map(a=>$(a.hash));
let active=-1,willScroll=false;
function markSection(){
 willScroll=false;siteHeader.classList.toggle('is-scrolled',window.scrollY>12);topLink.hidden=window.scrollY<750;
 let n=0,line=siteHeader.offsetHeight+caseNav.offsetHeight+window.innerHeight*.18;
 sections.forEach((el,j)=>{if(el.getBoundingClientRect().top<=line)n=j});
 if(Math.ceil(window.scrollY+innerHeight)>=document.documentElement.scrollHeight-2)n=anchors.length-1;
 if(n!==active){active=n;anchors.forEach((a,j)=>{
   a.classList.toggle('is-active',j===n);if(n===j)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 });
 revealNav(anchors[n]);
 }
}
function requestMark(){if(!willScroll){requestAnimationFrame(markSection);willScroll=true}}
window.addEventListener('scroll',requestMark,{passive:true});
window.addEventListener('resize',()=>{if(anchors[active])revealNav(anchors[active]);galleries.forEach(g=>updateGallery(g));requestMark();if(viewer.open)resizeView()});
window.addEventListener('beforeprint',()=>galleries.forEach(g=>renderFrame(g)));
window.addEventListener('afterprint',()=>galleries.forEach(g=>scaleGallery(g)));
$('[data-current-year]').textContent=new Date().getFullYear();markSection();


$$('[data-screen]').forEach(el=>{
 const scene=el.dataset.screen,zoom=el.querySelector('.zoom-action');
 const g={scene,device:'desktop',zoom,canvas:el.querySelector('.preview-canvas'),stage:el.querySelector('.preview-stage'),w:sizes.desktop[0],h:sizes.desktop[1]};
 g.stage.style.setProperty('--ratio',100*g.h/g.w+'%');
 renderFrame(g);
 function resize(){scaleGallery(g)}
 window.addEventListener('resize',resize);
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(g.stage);
 [zoom,el.querySelector('.full-size')].forEach(b=>b.addEventListener('click',()=>openViewer({...g,zoom:b})));
});
switcher('mode',mode=>{
 const board=mode==='board';
 byId('list-sample').hidden=board;
 byId('board-sample').hidden=!board;
 byId('compare-layout').textContent=board?'The board groups related stages so buyers can see where work is building up.':'The list lines up outstanding tasks across different stages.';
 const link=$('#dd-1').parentNode.querySelector('[data-demo]');
 setPrototypeLink(link,board?'board':'home')
});
navRow.addEventListener('keydown',event=>{
 if(event.altKey||event.ctrlKey||event.metaKey)return;
 const i=anchors.indexOf(event.target);
 const index={ArrowLeft:Math.max(i-1,0),ArrowRight:Math.min(i+1,anchors.length-1),Home:0,End:anchors.length-1}[event.key];
 if(i<0||index===undefined)return;
 event.preventDefault();
 anchors[index].focus({preventScroll:true});
 revealNav(anchors[index])
});
function revealNav(a){
 const rect=a.getBoundingClientRect(),v=navRow.getBoundingClientRect();
 if(rect.right>v.right-1||rect.left<v.left+1)navRow.scrollLeft+=rect.left-v.left-(v.width-rect.width)/2
}
navRow.addEventListener('focusin',e=>{if(e.target.matches('a'))revealNav(e.target)});
$('a.to-top').addEventListener('click',()=>{navRow.scrollLeft=0});
function navEdges(){
 navRow.classList.toggle('has-start',navRow.scrollLeft>3);
 navRow.classList.toggle('has-end',navRow.scrollWidth-navRow.clientWidth-navRow.scrollLeft>3);
}
navRow.addEventListener('scroll',navEdges,{passive:true});
window.addEventListener('resize',navEdges);
document.fonts.ready.then(navEdges);
navEdges();
