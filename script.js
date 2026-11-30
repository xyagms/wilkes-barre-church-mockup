const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const state=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(state));nav.classList.toggle('open',state);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
matchMedia('(min-width:761px)').addEventListener('change',closeMenu);
const modal=document.querySelector('#visit-dialog'),openButton=document.querySelector('#open-visit');
openButton.addEventListener('click',()=>modal.showModal());
modal.querySelector('.close').addEventListener('click',()=>modal.close());
modal.addEventListener('close',()=>openButton.focus());
modal.addEventListener('click',e=>{const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close();});
document.querySelector('#calendar').addEventListener('click',()=>{
 const date=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));const offset=(7-date.getDay())%7;date.setDate(date.getDate()+(offset===0&&(date.getHours()>10||(date.getHours()===10&&date.getMinutes()>=30))?7:offset));
 const day=`${date.getFullYear()}${String(date.getMonth()+1).padStart(2,'0')}${String(date.getDate()).padStart(2,'0')}`;
 const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//First Assembly Mockup//Visit Planner//EN','BEGIN:VEVENT',`UID:visit-${day}@wilkesbarreag.com`,`DTSTAMP:${stamp}`,`DTSTART;TZID=America/New_York:${day}T103000`,'SUMMARY:Sunday worship at First Assembly','LOCATION:424 Stanton Street\, Wilkes-Barre\, PA 18702','DESCRIPTION:Personal visit reminder. Confirm special service schedules with the church at 570-829-0989.','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const url=URL.createObjectURL(new Blob([text],{type:'text/calendar'}));const a=document.createElement('a');a.href=url;a.download='first-assembly-sunday.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});

