
const data=JSON.parse(document.getElementById('frames').textContent),get=id=>document.getElementById(id),dlg=get('dialog');
const help={staffhome:'Coordinator · Choose New case to start a registration.','0':'Open Maya Ellis or choose 15 December to see an empty schedule.','1':'Try all 17 controls with fictional data. Nothing is sent.','2':'Open Profile, View appointment or the Treatment plan tab.','3':'Open the schedule, draft preview or review summary.',empty:'Use Back to today to restore the appointments for 14 December.',profile:'Select Case summary to return to Maya’s overview.'};
let active=(window.matchMedia('(max-width: 820px)').matches?'M':'D')+'listall';
const geometry={"Dstaff": {"fields": [[290, 297, 222, 44], [529, 297, 222, 44], [768, 297, 222, 44], [290, 396, 342, 44], [648, 396, 342, 44], [290, 580, 99, 44], [406, 580, 218, 44], [648, 580, 342, 44], [290, 679, 700, 44], [290, 864, 110, 44], [408, 864, 76, 44], [516, 864, 110, 44], [634, 864, 76, 44], [1074, 297, 342, 44], [1074, 396, 342, 44], [1074, 580, 342, 44], [1074, 679, 342, 44]], "submit": [1245, 108, 1452, 152], "notice": [1074, 782, 1416, 908], "alert": "@@image(assets/images/oncology/desktop/registration-alert.png)@@"}, "Dstaffready": {"fields": [[290, 297, 222, 44], [529, 297, 222, 44], [768, 297, 222, 44], [290, 396, 342, 44], [648, 396, 342, 44], [290, 580, 99, 44], [406, 580, 218, 44], [648, 580, 342, 44], [290, 679, 700, 44], [290, 864, 110, 44], [408, 864, 76, 44], [516, 864, 110, 44], [634, 864, 76, 44], [1074, 297, 342, 44], [1074, 396, 342, 44], [1074, 580, 342, 44], [1074, 679, 342, 44]], "submit": [1245, 108, 1452, 152], "notice": [1074, 782, 1416, 908], "alert": "@@image(assets/images/oncology/desktop/registration-alert.png)@@"}, "D1": {"fields": [[290, 297, 222, 44], [529, 297, 222, 44], [768, 297, 222, 44], [290, 396, 342, 44], [648, 396, 342, 44], [290, 580, 99, 44], [406, 580, 218, 44], [648, 580, 342, 44], [290, 679, 700, 44], [290, 864, 110, 44], [408, 864, 76, 44], [516, 864, 110, 44], [634, 864, 76, 44], [1074, 297, 342, 44], [1074, 396, 342, 44], [1074, 580, 342, 44], [1074, 679, 342, 44]], "submit": [1245, 108, 1452, 152], "notice": [1074, 782, 1416, 908], "alert": "@@image(assets/images/oncology/desktop/registration-alert.png)@@"}, "Dready": {"fields": [[290, 297, 222, 44], [529, 297, 222, 44], [768, 297, 222, 44], [290, 396, 342, 44], [648, 396, 342, 44], [290, 580, 99, 44], [406, 580, 218, 44], [648, 580, 342, 44], [290, 679, 700, 44], [290, 864, 110, 44], [408, 864, 76, 44], [516, 864, 110, 44], [634, 864, 76, 44], [1074, 297, 342, 44], [1074, 396, 342, 44], [1074, 580, 342, 44], [1074, 679, 342, 44]], "submit": [1245, 108, 1452, 152], "notice": [1074, 782, 1416, 908], "alert": "@@image(assets/images/oncology/desktop/registration-alert.png)@@"}, "Mstaff": {"fields": [[34, 313, 334, 44], [34, 399, 334, 44], [34, 485, 334, 44], [34, 571, 334, 44], [34, 657, 334, 44], [34, 821, 99, 44], [150, 821, 218, 44], [34, 907, 334, 44], [34, 993, 334, 44], [34, 1157, 152, 44], [194, 1157, 99, 44], [34, 1243, 152, 44], [194, 1243, 99, 44], [34, 1407, 334, 44], [34, 1493, 334, 44], [34, 1657, 334, 44], [34, 1743, 334, 44]], "submit": [179, 157, 386, 201], "notice": [34, 1803, 368, 1897], "alert": "@@image(assets/images/oncology/mobile/registration-alert.png)@@"}, "Mstaffready": {"fields": [[34, 313, 334, 44], [34, 399, 334, 44], [34, 485, 334, 44], [34, 571, 334, 44], [34, 657, 334, 44], [34, 821, 99, 44], [150, 821, 218, 44], [34, 907, 334, 44], [34, 993, 334, 44], [34, 1157, 152, 44], [194, 1157, 99, 44], [34, 1243, 152, 44], [194, 1243, 99, 44], [34, 1407, 334, 44], [34, 1493, 334, 44], [34, 1657, 334, 44], [34, 1743, 334, 44]], "submit": [179, 157, 386, 201], "notice": [34, 1803, 368, 1897], "alert": "@@image(assets/images/oncology/mobile/registration-alert.png)@@"}, "M1": {"fields": [[34, 313, 334, 44], [34, 399, 334, 44], [34, 485, 334, 44], [34, 571, 334, 44], [34, 657, 334, 44], [34, 821, 99, 44], [150, 821, 218, 44], [34, 907, 334, 44], [34, 993, 334, 44], [34, 1157, 152, 44], [194, 1157, 99, 44], [34, 1243, 152, 44], [194, 1243, 99, 44], [34, 1407, 334, 44], [34, 1493, 334, 44], [34, 1657, 334, 44], [34, 1743, 334, 44]], "submit": [179, 157, 386, 201], "notice": [34, 1803, 368, 1897], "alert": "@@image(assets/images/oncology/mobile/registration-alert.png)@@"}, "Mready": {"fields": [[34, 313, 334, 44], [34, 399, 334, 44], [34, 485, 334, 44], [34, 571, 334, 44], [34, 657, 334, 44], [34, 821, 99, 44], [150, 821, 218, 44], [34, 907, 334, 44], [34, 993, 334, 44], [34, 1157, 152, 44], [194, 1157, 99, 44], [34, 1243, 152, 44], [194, 1243, 99, 44], [34, 1407, 334, 44], [34, 1493, 334, 44], [34, 1657, 334, 44], [34, 1743, 334, 44]], "submit": [179, 157, 386, 201], "notice": [34, 1803, 368, 1897], "alert": "@@image(assets/images/oncology/mobile/registration-alert.png)@@"}};
const schema=[
 ['First name','Nora','text'],['Middle name (optional)','','text'],['Last name','Martin','text'],
 ['Date of birth','1982-09-24','date'],
 ['Gender','Female',['Female','Male','Other','Prefer not to say']],
 ['Calling code','+1',['+1','+44','+61','+91','+971']],
 ['Phone number','202 555 0163','tel'],['Email address','nora.martin@example.org','email'],
 ['Home address','28 Grove Street, Brookfield','text'],
 ['Height','168','decimal'],['Height unit','cm',['cm','in']],
 ['Weight','62','decimal'],['Weight unit','kg',['kg','lb']],
 ['Institute','Brookfield Cancer Centre',['Brookfield Cancer Centre','Westlake Cancer Centre']],
 ['Treating oncologist','Dr. Elena Vance',['Dr. Elena Vance','Dr. Priya Roy']],
 ['Known allergies','Penicillin','text'],
 ['Current medications','None reported',['History not yet recorded','Recorded separately','None reported']]
];
const hints=['First name','Middle name','Last name','DD / MM / YYYY','Select gender','Code','Phone number','name@example.org','Street and city','Height','Unit','Weight','Unit','Select institute','Select oncologist','Enter known allergies','Select medication status'];
let values=schema.map(()=>''),controls=[],submitButton=null,warningCover=null;
const formKey=(ready)=>active[0]+(active.slice(1).startsWith('staff')?(ready?'staffready':'staff'):(ready?'ready':'1'));
function setRect(node,rect,d){
 const [x,y,w,h]=rect;
 Object.assign(node.style,{left:x/d.w*100+'%',top:y/d.h*100+'%',width:w/d.w*100+'%',height:h/d.h*100+'%'});
}
function insets(rect){return [rect[0],rect[1],rect[2]-rect[0],rect[3]-rect[1]]}
function refresh(){
 const complete=values.every((v,i)=>i===1||v.trim()!==''),unknown=values[16]==='History not yet recorded';
 const wrong=controls.findIndex(c=>!c.checkValidity());
 const ready=complete&&wrong<0&&!unknown;
 controls.forEach((c,i)=>c.setAttribute('aria-invalid',String(!c.checkValidity())));
 const error=get('formIssue');
 error.hidden=wrong<0;
 error.textContent=wrong===7?'Email address needs a complete address such as name@example.org.':wrong>=0?schema[wrong][0]+' needs a number, such as 165.':'';
 const empty=values.every(v=>v==='');
 const target=formKey(ready),img=data[target].url;
 if(pinned){
   if(pinned.base.src!==img){pinned.base.src=img;pinned.duplicate.src=img}
 }
 submitButton.disabled=!ready;
 submitButton.setAttribute('aria-disabled',String(!ready));
 if(warningCover)warningCover.hidden=!unknown;
 get('clear').setAttribute('aria-pressed',String(empty));
 get('example').setAttribute('aria-pressed',String(values.every((v,i)=>v===schema[i][1])));
 get('label').textContent=empty?'Empty registration':ready?'Populated registration':'Registration in progress';
 get('hint').textContent=ready?'Preview submission for senior review.':empty?'Enter fictional details or choose Populated.':unknown?'Medication history is marked as unknown.':'Complete the example fields. Middle name is optional.';
 controls.forEach((c,i)=>{if(c.tagName==='SELECT')c.style.color=values[i]?'#0f172a':'#526379'});
}
function populate(filled){
 values=schema.map(f=>filled?f[1]:'');
 openScreen(formKey(filled));
}
get('clear').onclick=()=>populate(false);
get('example').onclick=()=>populate(true);
get('reviewAgain').onclick=()=>get('submitted').close();
function addControls(stage,d){
 const layout=geometry[active];controls=[];submitButton=null;warningCover=null;
 get('formIssue').hidden=true;get('samplebar').hidden=!layout;
 if(!layout)return;
 const mobile=active[0]==='M';
 const cover=(where,style)=>{
   const o=document.createElement('div');o.className=style;o.setAttribute('aria-hidden','true');setRect(o,where,d);stage.appendChild(o);return o;
 };
 layout.fields.forEach((where,index)=>{
  const [label,initial,kind]=schema[index],isSelect=Array.isArray(kind);
  cover([where[0]-1,where[1]-1,where[2]+2,where[3]+2],'fieldBacking');
  const c=document.createElement(isSelect?'select':'input');
  c.setAttribute('aria-label',label);c.setAttribute('aria-describedby','formIssue');c.autocomplete='off';c.spellcheck=false;
  c.className='registrationControl'+(mobile?' phone':'');
  if(isSelect){
   for(const value of ['',...kind]){const op=document.createElement('option');op.value=value;op.textContent=value||hints[index];c.appendChild(op)}
  }else{
   c.type=kind==='decimal'?'text':kind;
   if(kind==='decimal'){c.inputMode='decimal';c.pattern='[0-9]+([.,][0-9]+)?'}
   c.placeholder=hints[index];
  }
  c.value=values[index];setRect(c,where,d);
  c.oninput=c.onchange=()=>{values[index]=c.value;refresh()};
  stage.appendChild(c);controls.push(c);
 });
 warningCover=cover(insets(layout.notice),'noNotice');
 warningCover.style.backgroundImage='url('+layout.alert+')';
 warningCover.style.backgroundSize='100% 100%';
 warningCover.setAttribute('aria-hidden','false');
 warningCover.setAttribute('aria-label','Medication history is still unknown. Check it during the initial assessment.');
 warningCover.setAttribute('role','note');
 submitButton=document.createElement('button');submitButton.type='button';
 submitButton.className='hot moving';submitButton.setAttribute('aria-label','Submit for approval');submitButton.title='Submit for approval';
 setRect(submitButton,insets(layout.submit),d);
 submitButton.onclick=()=>{
  if(submitButton.disabled)return;
  for(const c of controls){if(!c.reportValidity())return}
  get('submitted').showModal()
 };
 stage.appendChild(submitButton);refresh();
}

let pinned=null;
function pinRow(){
 if(!pinned)return;
 const {stage,row,mask,chip,frame}=pinned;
 const rect=stage.getBoundingClientRect(),scale=rect.width/frame.w;
 const delta=window.innerHeight<420?0:Math.min((frame.h-row.bottom)*scale,Math.max(0,-rect.top-row.top*scale));
 mask.hidden=delta<.01;
 const shift='translateY('+delta+'px)';
 if(delta>0)mask.style.transform=shift;
 if(chip)chip.style.transform=shift;
 for(const button of pinned.moves)button.style.transform=shift;
 if(submitButton)submitButton.style.transform=shift;
}
window.addEventListener('scroll',pinRow,{passive:true});
window.addEventListener('resize',pinRow);
function draw(el,entry){
 el.replaceChildren();el.style.width='100%';el.style.maxWidth=entry.w+'px';
 const i=document.createElement('img');i.src=entry.url;i.alt=entry.overlay?entry.text:entry.name;i.width=entry.w;i.height=entry.h;el.appendChild(i);
 let chip=null,moves=[];
 for(const a of entry.links){
  if(a.label==='Preview populated registration')continue;
  let b=document.createElement('button');b.type='button';b.className='hot';b.setAttribute('aria-label',a.label);b.title=a.label;
  if(a.label==='Cancel registration'){b.className='hot moving';chip=b}
  if(/^[DM](review|draft)$/.test(a.to)){b.className='hot moving';moves.push(b)}
  Object.assign(b.style,{left:a.x+'%',top:a.y+'%',width:a.w+'%',height:a.h+'%'});b.onclick=()=>{
    if(a.label==='Cancel registration'||a.to.slice(1)==='staff'||a.to.slice(1)==='1')values=schema.map(()=>'');
    openScreen(a.to,true);
  };el.appendChild(b)
 }
 if(el===get('stage')){
  pinned=null;
  if(entry.pin){
   const r=entry.pin,mask=document.createElement('div'),copy=document.createElement('img');
   mask.className='pin';mask.hidden=true;mask.setAttribute('aria-hidden','true');
   Object.assign(mask.style,{left:100*r.left/entry.w+'%',top:100*r.top/entry.h+'%',height:100*(r.bottom-r.top)/entry.h+'%'});
   copy.src=i.src;copy.alt='';
   Object.assign(copy.style,{width:100*entry.w/(entry.w-r.left)+'%',left:-100*r.left/(entry.w-r.left)+'%',top:-100*r.top/(r.bottom-r.top)+'%'});
   mask.appendChild(copy);el.appendChild(mask);
   pinned={stage:el,row:r,mask,chip,moves,frame:entry,base:i,duplicate:copy};
  }
 }
}
function openScreen(key,fromCanvas=false){
 if(dlg.open)dlg.close();
 if(key==='close')return;
 let d=data[key];
 if(d.overlay){dlg.style.width=d.w+'px';dlg.setAttribute('aria-label',d.name);draw(get('panel'),d);dlg.showModal();return}
 active=key;const page=key.slice(1),device=key[0];document.body.classList.toggle('desk',device==='D');
 if(!launchDirectory(key))draw(get('stage'),d);
 get('readout').hidden=Boolean(geometry[key]||/^(list|team)all$/.test(page));
 get('transcript').textContent=d.text||d.name;get('readout').open=false;
 get('label').textContent=d.name;if(!/^(list|team)all$/.test(page)){get('hint').textContent=help[page]||'';addControls(get('stage'),d)}
 for(const x of document.querySelectorAll('[data-device]'))x.setAttribute('aria-pressed',x.dataset.device===device?'true':'false');
 for(const x of document.querySelectorAll('[data-page]'))x.setAttribute('aria-pressed',x.dataset.page===(page==='teamall'?'listall':geometry[key]?'1':page==='empty'||page==='staffhome'?'0':page==='profile'?'2':page)?'true':'false');
 get('frame').scrollLeft=0;window.scrollTo(0,0);pinRow();
 if(fromCanvas){get('label').tabIndex=-1;get('label').focus({preventScroll:true})}
}
for(const b of document.querySelectorAll('[data-page]'))b.onclick=()=>{
 const staff=/^[DM](staff|team)/.test(active),go=b.dataset.page;
 openScreen(active[0]+(go==='1'?'staff':staff&&go==='0'?'staffhome':staff&&go==='listall'?'teamall':go));
};
for(const b of document.querySelectorAll('[data-device]'))b.onclick=()=>openScreen(b.dataset.device+active.slice(1));
get('hotspots').onchange=e=>document.body.classList.toggle('hints',e.target.checked);
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const allCases=[{"name": "Maya Ellis", "patient": "ONC-6482", "case": "C-2048", "doctor": "Dr. Elena Vance", "status": "Active", "next": "14 Dec 2026", "updated": "14 Dec 2026", "index": 0}, {"name": "Tom Walton", "patient": "ONC-4517", "case": "C-2047", "doctor": "Dr. Priya Roy", "status": "Pending approval", "next": "Not scheduled", "updated": "14 Dec 2026", "index": 1}, {"name": "Lina Silva", "patient": "ONC-5369", "case": "C-2046", "doctor": "Dr. Elena Vance", "status": "Active", "next": "14 Dec 2026", "updated": "14 Dec 2026", "index": 2}, {"name": "Jon Reed", "patient": "ONC-4551", "case": "C-2045", "doctor": "Dr. Aris Raj", "status": "Pending review", "next": "Not scheduled", "updated": "14 Dec 2026", "index": 3}, {"name": "Hugo Patel", "patient": "ONC-7630", "case": "C-2044", "doctor": "Dr. Leo Chen", "status": "Active", "next": "14 Dec 2026", "updated": "14 Dec 2026", "index": 4}, {"name": "Elise Tran", "patient": "ONC-4585", "case": "C-2043", "doctor": "Dr. Priya Roy", "status": "Transferred", "next": "\u2014", "updated": "13 Dec 2026", "index": 5}, {"name": "Robin Park", "patient": "ONC-9462", "case": "C-2042", "doctor": "Dr. Elena Vance", "status": "Active", "next": "21 Dec 2026", "updated": "13 Dec 2026", "index": 6}, {"name": "Nadia Ross", "patient": "ONC-4619", "case": "C-2041", "doctor": "Dr. Leo Chen", "status": "Archived", "next": "\u2014", "updated": "13 Dec 2026", "index": 7}, {"name": "Oscar Reed", "patient": "ONC-1628", "case": "C-2040", "doctor": "Dr. Elena Vance", "status": "Active", "next": "14 Dec 2026", "updated": "13 Dec 2026", "index": 8}, {"name": "Aisha Noor", "patient": "ONC-8021", "case": "C-2039", "doctor": "Dr. Priya Roy", "status": "Active", "next": "14 Dec 2026", "updated": "13 Dec 2026", "index": 9}, {"name": "Luis Ortega", "patient": "ONC-4670", "case": "C-2038", "doctor": "Dr. Elena Vance", "status": "Active", "next": "26 Dec 2026", "updated": "12 Dec 2026", "index": 10}, {"name": "Anika Das", "patient": "ONC-4687", "case": "C-2037", "doctor": "Dr. Aris Raj", "status": "In progress", "next": "2 Jan 2027", "updated": "12 Dec 2026", "index": 11}, {"name": "David Liu", "patient": "ONC-4704", "case": "C-2036", "doctor": "Dr. Leo Chen", "status": "Active", "next": "20 Dec 2026", "updated": "12 Dec 2026", "index": 12}, {"name": "Sarah Shah", "patient": "ONC-4721", "case": "C-2035", "doctor": "Dr. Priya Roy", "status": "Active", "next": "27 Dec 2026", "updated": "12 Dec 2026", "index": 13}, {"name": "Iman Aziz", "patient": "ONC-4738", "case": "C-2034", "doctor": "Dr. Elena Vance", "status": "Pending approval", "next": "Not scheduled", "updated": "12 Dec 2026", "index": 14}, {"name": "Clara Fox", "patient": "ONC-4755", "case": "C-2033", "doctor": "Dr. Leo Chen", "status": "Active", "next": "21 Dec 2026", "updated": "11 Dec 2026", "index": 15}, {"name": "Omar Abbas", "patient": "ONC-4772", "case": "C-2032", "doctor": "Dr. Elena Vance", "status": "Transferred", "next": "\u2014", "updated": "11 Dec 2026", "index": 16}, {"name": "Jay Patel", "patient": "ONC-4789", "case": "C-2031", "doctor": "Dr. Priya Roy", "status": "Active", "next": "4 Jan 2027", "updated": "11 Dec 2026", "index": 17}, {"name": "Mira Rao", "patient": "ONC-4806", "case": "C-2030", "doctor": "Dr. Elena Vance", "status": "Pending review", "next": "Not scheduled", "updated": "11 Dec 2026", "index": 18}, {"name": "Laila Hussain", "patient": "ONC-4823", "case": "C-2029", "doctor": "Dr. Aris Raj", "status": "Active", "next": "29 Dec 2026", "updated": "11 Dec 2026", "index": 19}, {"name": "Avery Jones", "patient": "ONC-4840", "case": "C-2028", "doctor": "Dr. Leo Chen", "status": "Active", "next": "16 Dec 2026", "updated": "10 Dec 2026", "index": 20}, {"name": "Naomi Grey", "patient": "ONC-4857", "case": "C-2027", "doctor": "Dr. Priya Roy", "status": "In progress", "next": "23 Dec 2026", "updated": "10 Dec 2026", "index": 21}, {"name": "Daniel Reed", "patient": "ONC-4874", "case": "C-2026", "doctor": "Dr. Elena Vance", "status": "Active", "next": "30 Dec 2026", "updated": "10 Dec 2026", "index": 22}, {"name": "Elliot Lane", "patient": "ONC-4891", "case": "C-2025", "doctor": "Dr. Leo Chen", "status": "Active", "next": "17 Dec 2026", "updated": "10 Dec 2026", "index": 23}, {"name": "Ethan Hall", "patient": "ONC-4908", "case": "C-2024", "doctor": "Dr. Elena Vance", "status": "Archived", "next": "\u2014", "updated": "10 Dec 2026", "index": 24}, {"name": "Chen Wei", "patient": "ONC-4925", "case": "C-2023", "doctor": "Dr. Priya Roy", "status": "Active", "next": "31 Dec 2026", "updated": "9 Dec 2026", "index": 25}, {"name": "Jamie Cole", "patient": "ONC-4942", "case": "C-2022", "doctor": "Dr. Elena Vance", "status": "Active", "next": "18 Dec 2026", "updated": "9 Dec 2026", "index": 26}, {"name": "Isaac Thomas", "patient": "ONC-4959", "case": "C-2021", "doctor": "Dr. Aris Raj", "status": "Pending approval", "next": "Not scheduled", "updated": "9 Dec 2026", "index": 27}, {"name": "Talia Green", "patient": "ONC-4976", "case": "C-2020", "doctor": "Dr. Leo Chen", "status": "Active", "next": "1 Jan 2027", "updated": "9 Dec 2026", "index": 28}, {"name": "Eden James", "patient": "ONC-4993", "case": "C-2019", "doctor": "Dr. Priya Roy", "status": "Active", "next": "19 Dec 2026", "updated": "9 Dec 2026", "index": 29}, {"name": "Jake Kim", "patient": "ONC-5010", "case": "C-2018", "doctor": "Dr. Elena Vance", "status": "Transferred", "next": "\u2014", "updated": "8 Dec 2026", "index": 30}, {"name": "Alina Roy", "patient": "ONC-5027", "case": "C-2017", "doctor": "Dr. Leo Chen", "status": "Active", "next": "2 Jan 2027", "updated": "8 Dec 2026", "index": 31}, {"name": "Nate Scott", "patient": "ONC-5044", "case": "C-2016", "doctor": "Dr. Elena Vance", "status": "Active", "next": "20 Dec 2026", "updated": "8 Dec 2026", "index": 32}, {"name": "Olivia Ward", "patient": "ONC-5061", "case": "C-2015", "doctor": "Dr. Priya Roy", "status": "Active", "next": "27 Dec 2026", "updated": "8 Dec 2026", "index": 33}, {"name": "Noah Brown", "patient": "ONC-5078", "case": "C-2014", "doctor": "Dr. Elena Vance", "status": "Active", "next": "3 Jan 2027", "updated": "8 Dec 2026", "index": 34}, {"name": "Alice Roy", "patient": "ONC-5095", "case": "C-2013", "doctor": "Dr. Aris Raj", "status": "Active", "next": "21 Dec 2026", "updated": "7 Dec 2026", "index": 35}, {"name": "Vera Jones", "patient": "ONC-5112", "case": "C-2012", "doctor": "Dr. Leo Chen", "status": "Active", "next": "28 Dec 2026", "updated": "7 Dec 2026", "index": 36}, {"name": "Priya Sethi", "patient": "ONC-5129", "case": "C-2011", "doctor": "Dr. Priya Roy", "status": "Archived", "next": "\u2014", "updated": "7 Dec 2026", "index": 37}, {"name": "Mia Roberts", "patient": "ONC-5146", "case": "C-2010", "doctor": "Dr. Elena Vance", "status": "Active", "next": "22 Dec 2026", "updated": "7 Dec 2026", "index": 38}, {"name": "Sara Khan", "patient": "ONC-5163", "case": "C-2009", "doctor": "Dr. Leo Chen", "status": "Active", "next": "29 Dec 2026", "updated": "7 Dec 2026", "index": 39}, {"name": "Kaito Ito", "patient": "ONC-5180", "case": "C-2008", "doctor": "Dr. Elena Vance", "status": "Active", "next": "16 Dec 2026", "updated": "6 Dec 2026", "index": 40}, {"name": "Sam Bell", "patient": "ONC-5197", "case": "C-2007", "doctor": "Dr. Priya Roy", "status": "Active", "next": "23 Dec 2026", "updated": "6 Dec 2026", "index": 41}, {"name": "Liam Singh", "patient": "ONC-5214", "case": "C-2006", "doctor": "Dr. Elena Vance", "status": "Archived", "next": "\u2014", "updated": "6 Dec 2026", "index": 42}, {"name": "Nathan Cole", "patient": "ONC-5231", "case": "C-2005", "doctor": "Dr. Aris Raj", "status": "Active", "next": "17 Dec 2026", "updated": "6 Dec 2026", "index": 43}, {"name": "Rosa Diaz", "patient": "ONC-5248", "case": "C-2004", "doctor": "Dr. Leo Chen", "status": "Active", "next": "24 Dec 2026", "updated": "6 Dec 2026", "index": 44}, {"name": "Alex Rose", "patient": "ONC-5265", "case": "C-2003", "doctor": "Dr. Priya Roy", "status": "Active", "next": "31 Dec 2026", "updated": "5 Dec 2026", "index": 45}, {"name": "Lea Park", "patient": "ONC-5282", "case": "C-2002", "doctor": "Dr. Elena Vance", "status": "Active", "next": "18 Dec 2026", "updated": "5 Dec 2026", "index": 46}, {"name": "Isa Field", "patient": "ONC-5299", "case": "C-2001", "doctor": "Dr. Leo Chen", "status": "Active", "next": "25 Dec 2026", "updated": "5 Dec 2026", "index": 47}, {"name": "Lily Taylor", "patient": "ONC-5316", "case": "C-2000", "doctor": "Dr. Elena Vance", "status": "Active", "next": "1 Jan 2027", "updated": "5 Dec 2026", "index": 48}, {"name": "Nina Wells", "patient": "ONC-5333", "case": "C-1999", "doctor": "Dr. Priya Roy", "status": "Active", "next": "19 Dec 2026", "updated": "5 Dec 2026", "index": 49}, {"name": "Hazel Smith", "patient": "ONC-5350", "case": "C-1998", "doctor": "Dr. Elena Vance", "status": "Active", "next": "26 Dec 2026", "updated": "4 Dec 2026", "index": 50}, {"name": "Zoe Shaw", "patient": "ONC-5367", "case": "C-1997", "doctor": "Dr. Aris Raj", "status": "Active", "next": "2 Jan 2027", "updated": "4 Dec 2026", "index": 51}, {"name": "Adam Palmer", "patient": "ONC-5384", "case": "C-1996", "doctor": "Dr. Leo Chen", "status": "Active", "next": "20 Dec 2026", "updated": "4 Dec 2026", "index": 52}, {"name": "Lisa Woods", "patient": "ONC-5401", "case": "C-1995", "doctor": "Dr. Priya Roy", "status": "Active", "next": "27 Dec 2026", "updated": "4 Dec 2026", "index": 53}, {"name": "Eva Singh", "patient": "ONC-5418", "case": "C-1994", "doctor": "Dr. Elena Vance", "status": "Active", "next": "3 Jan 2027", "updated": "4 Dec 2026", "index": 54}, {"name": "Mei Lin", "patient": "ONC-5435", "case": "C-1993", "doctor": "Dr. Leo Chen", "status": "Active", "next": "21 Dec 2026", "updated": "3 Dec 2026", "index": 55}], statuses=['All','Active','Pending approval','Pending review','In progress','Transferred','Archived'];
const units=['All oncologists',...new Set(allCases.map(r=>r.doctor))];
const fresh=()=>({q:'',status:'All',doctor:'All oncologists',sort:'new',page:0,state:'data'});
const scopes={list:fresh(),team:fresh()};
let scope='list';
function matchesCases(a){
 let q=a.q.trim().toLowerCase().replace(/[ -]/g,'');
 let filtered=allCases.filter(r=>(a.status==='All'||r.status===a.status)&&(a.doctor===units[0]||r.doctor===a.doctor)&&[r.patient,r.name,r.case].some(s=>s.toLowerCase().replace(/[ -]/g,'').includes(q)));
 if(a.sort==='name')filtered.sort((x,y)=>x.name.localeCompare(y.name));
 if(a.sort==='num')filtered.sort((x,y)=>x.case.localeCompare(y.case));
 if(a.sort==='next')filtered.sort((x,y)=>(Date.parse(x.next)||Infinity)-(Date.parse(y.next)||Infinity));
 return filtered;
}
function make(parent,tag,txt,cls){
 const child=document.createElement(tag);if(cls)child.className=cls;
 if(txt!==undefined)child.textContent=txt;
 parent.appendChild(child);return child;
}
function peek(title,pairs){
 get('quickName').textContent=title;
 const area=get('quickData');area.replaceChildren();
 for(const [key,value] of pairs){make(area,'dt',key);make(area,'dd',value)}
 get('quick').showModal()
}
get('dismiss').onclick=()=>get('quick').close();
function readCase(r){
 if(r.index===0&&scope==='list'){openScreen(active[0]+'2',true);return}
 peek(r.name,[['Patient ID',r.patient],['Case ID',r.case],['Case status',r.status],['Oncologist',r.doctor],['Next visit',r.next==='—'?'Not applicable':r.next],['Updated',r.updated]]);
}
function refreshList(){
 const a=scopes[scope],items=matchesCases(a),n=items.length,pages=Math.ceil(n/8);
 a.page=Math.min(Math.max(0,pages-1),a.page);
 const start=a.page*8,tbody=get('caseRows'),failed=a.state==='error',zero=a.state==='empty',none=failed||zero||n===0;
 tbody.replaceChildren();
 get('statusSelect').value=a.status;get('doctor').value=a.doctor;get('ordering').value=a.sort;get('sampleMode').value=a.state;
 if(get('casetext').value!==a.q)get('casetext').value=a.q;
 for(let i=0;i<statuses.length;i++)get('status'+i).setAttribute('aria-pressed',String(a.status===statuses[i]));
 get('reset').hidden=!(a.q||a.status!=='All'||a.doctor!==units[0]||a.sort!=='new');
 get('feedback').hidden=!none;get('pager').hidden=none||pages<2;
 get('previous').disabled=!a.page;get('nextPage').disabled=a.page>=pages-1;
 get('pageInfo').textContent='Page '+(a.page+1)+' of '+pages;
 get('amount').textContent=failed?'Unable to load':none?'0 cases':n===1?'1 case':(start+1)+'–'+Math.min(n,start+8)+' of '+n+' cases';
 if(none){
  get('reason').textContent=failed?'Couldn’t load cases':zero?'No cases yet':'No matching cases';
  get('detailtext').textContent=failed?'Your search and filters are still here.':zero?'New cases will appear here when available.':'Try another name or clear the filters.';
  get('recover').textContent=failed?'Try again':zero?'Return to dashboard':'Clear filters';
  return
 }
 for(const r of items.slice(start,start+8)){
  const tr=make(tbody,'tr'),first=make(make(tr,'td'),'div',undefined,'rowPerson');
  const av=make(first,'span',r.name.split(' ').map(s=>s[0]).join(''),'avatar');av.setAttribute('aria-hidden','true');
  const name=make(first,'span');make(name,'strong',r.name);make(name,'small',r.patient);
  make(tr,'td',r.case);make(make(tr,'td'),'span',r.status,'caseBadge c'+statuses.indexOf(r.status));
  make(tr,'td',r.doctor);make(tr,'td',r.next);make(tr,'td',r.updated);
  const act=make(make(tr,'td'),'button','View case','openCase');act.setAttribute('aria-label','View case '+r.case+' for '+r.name);act.onclick=()=>readCase(r);
 }
}
function refine(params){Object.assign(scopes[scope],{page:0},params);refreshList()}
function launchDirectory(k){
 const show=/^[DM](team|list)all$/.test(k);
 get('directory').hidden=!show;get('scenario').hidden=!show;get('frame').hidden=show;
 if(!show)return false;
 scope=k.slice(1,5);
 const staff=scope==='team',mobile=k[0]==='M';
 get('directory').className=mobile?'mobile':'';
 get('who').textContent=staff?'JL':'EV';get('details').textContent=staff?'Jordan Lee':'Dr. Elena Vance';make(get('details'),'small',staff?'Coordinator':'Oncologist');get('account').setAttribute('aria-label',staff?'Signed in as Jordan Lee, coordinator':'Signed in as Dr. Elena Vance, oncologist');
 get('hint').textContent=staff?'Coordinator · Preview a record.':'Oncologist · Open Maya Ellis for the full case.';
 get('samplebar').hidden=true;get('formIssue').hidden=true;
 pinned=null;submitButton=null;refreshList();return true
}
for(const [i,title] of statuses.entries()){
 const b=make(get('caseTabs'),'button',title);b.id='status'+i;
 const count=i?allCases.filter(c=>c.status===title).length:allCases.length;
 make(b,'span',String(count));b.onclick=()=>refine({status:title});
 make(get('statusSelect'),'option',i?title:'All statuses').value=title;
}
for(const doc of units)make(get('doctor'),'option',doc).value=doc;
get('casetext').oninput=e=>refine({q:e.target.value});
for(const [id,field] of [['doctor','doctor'],['ordering','sort'],['statusSelect','status'],['sampleMode','state']])get(id).onchange=e=>refine({[field]:e.target.value});
function resetCases(){refine(fresh());get('casetext').focus()}
get('reset').onclick=resetCases;
function dashboard(){openScreen(active[0]+(scope==='team'?'staffhome':'0'),true)}
get('recover').onclick=()=>{const a=scopes[scope];if(a.state==='empty'){a.state='data';dashboard()}else if(a.state==='error'){refine({state:'data',page:a.page});get('casetext').focus()}else resetCases()};
get('account').onclick=()=>openScreen(active[0]+(scope==='team'?'staffacct':'account'));
for(const btn of document.querySelectorAll('.goDash'))btn.onclick=dashboard;
function turnPage(amount){
 const a=scopes[scope];a.page=Math.max(0,a.page+amount);refreshList();const next=get('caseRows').children?.[0]?.querySelector('button');if(next)next.focus({preventScroll:true});get('directory').scrollIntoView({block:'start'})
}
get('previous').onclick=()=>turnPage(-1);get('nextPage').onclick=()=>turnPage(1);

const [startFrame,startOverlay]=__START_VIEW__;
const isDirectory=startFrame.startsWith('list');
const prefix=active[0];
if(startFrame==='staffready') values=schema.map(f=>f[1]);
openScreen(prefix+(isDirectory?'listall':startFrame));
if(startFrame==='listfind')refine({q:'Maya Ellis'});
if(startFrame==='lists2')refine({status:'Pending approval'});
if(startFrame==='listnone')refine({q:'Maya Ellis',status:'Pending approval'});
if(startOverlay) openScreen(prefix+startOverlay);
