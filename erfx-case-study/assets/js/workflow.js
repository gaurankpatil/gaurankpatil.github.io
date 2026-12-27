(function(){
 const section=byId('workflow'), pick=s=>section.querySelector(s), all=s=>Array.from(section.querySelectorAll(s));
 const preview=pick('#wf-preview'), buttons=all('[data-wf]'), devices=all('[data-wf-device]'), name=pick('.wf-name'), launch=pick('.wf-try');
 const narrow=matchMedia('(max-width:56rem)'), phone=matchMedia('(max-width:40rem)');
 const data={
  scope:["Request details", "Open the buyer’s draft"],
  choose:["Supplier selection", "Review the invitation list"],
  answer:["Questions and replies", "Read Greenhill’s reply"],
  revision:["Supplier pricing", "Review and submit the revision"],
  heroBuyer:["Bid comparison", "Compare bids and shortlist suppliers"],
  recommend:["Supplier recommendation", "Review the recommendation"],
 };
 const g={stage:pick('.preview-stage'),canvas:pick('.preview-canvas'),zoom:pick('.zoom-action')};
 let current=buttons[0], selectedDevice=null;
 const bar=()=>Math.ceil(document.querySelector('header').offsetHeight+document.querySelector('.case-nav').offsetHeight);
 function resize(){
  if(preview.hidden)return;
  section.style.setProperty('--wf-nav',bar()+'px');
  const w=g.canvas.clientWidth;
  g.canvas.style.setProperty('--wf-mobile',Math.min(267,Math.max(206,w*.32))+'px');
  scaleGallery(g);
 }
 function show(b,byClick=false,startClosed=false){
  current=b;
  const mobile=(selectedDevice||(phone.matches?'mobile':'desktop'))==='mobile';
  const scene=b.dataset.wf;
  const closing=narrow.matches&&(startClosed||(byClick&&preview.parentElement===b.parentElement&&!preview.hidden));
  const [title,action]=data[scene];
  if(narrow.matches){
   if(preview.parentElement!==b.parentElement)b.after(preview);
  }else if(preview.parentElement!==pick('.wf-story'))pick('.wf-story').append(preview);
  preview.hidden=closing;
  buttons.forEach(el=>{
   const active=el===b&&!closing;
   if(narrow.matches){el.removeAttribute('aria-pressed');el.setAttribute('aria-expanded',String(active))}
   else{el.removeAttribute('aria-expanded');pressed(el,active)}
  });
  if(!closing){
   name.textContent=title;launch.textContent=action;
   g.scene=scene;g.device=mobile?'mobile':'desktop';
   devices.forEach(d=>pressed(d,d.dataset.wfDevice===g.device));
   g.zoom.setAttribute('aria-label','Enlarge '+title.toLowerCase()+' on '+g.device);
   [g.w,g.h]=sizes[g.device];
   g.canvas.classList.toggle('mobile',mobile);
   g.stage.style.setProperty('--wf-ratio',100*g.h/g.w+'%');
   renderFrame(g);
   resize();
  }
  if(byClick){
   const bounds=b.getBoundingClientRect(),pos=bounds.top;
   const h=bar()+15;
   if(narrow.matches || pos<h-1 || bounds.bottom>innerHeight-15 || pick('.wf-story').getBoundingClientRect().top>innerHeight*.43){
    const html=document.documentElement,prior=html.style.scrollBehavior;
    html.style.scrollBehavior='auto';
    window.scrollBy(0,narrow.matches?pos-h:Math.max(pick('.wf-story').getBoundingClientRect().top-h,bounds.bottom-innerHeight+16));
    html.style.scrollBehavior=prior;
   }
  }
 }
 buttons.forEach((b,i)=>{
  b.addEventListener('click',()=>show(b,true));
  b.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
   const next={ArrowUp:(i+buttons.length-1)%buttons.length,ArrowDown:(i+1)%buttons.length,Home:0,End:buttons.length-1}[e.key];
   if(typeof next==='number'){e.preventDefault();buttons[next].focus({preventScroll:true});show(buttons[next],true)}
  })
 });
 devices.forEach(d=>d.addEventListener('click',()=>{selectedDevice=d.dataset.wfDevice;show(current)}));
 g.zoom.addEventListener('click',()=>openViewer({...g}));
 launch.addEventListener('click',()=>openDemo(g.scene,launch));
 [narrow,phone].forEach(query=>{if(query.addEventListener)query.addEventListener('change',()=>show(current));else query.addListener(()=>show(current))});
 window.addEventListener('resize',resize);
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(g.canvas);
 show(current,false,narrow.matches);
})();
