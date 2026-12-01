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


// Load third-party video only on an explicit visitor request; keep a direct-link fallback.
const servicePreview=document.querySelector('#service-preview');
servicePreview.addEventListener('click',event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 const wrap=document.createElement('div');wrap.className='service-player';
 const frame=document.createElement('iframe');
 frame.src='https://www.youtube-nocookie.com/embed/EFYd3pND7sc?autoplay=1&rel=0';
 frame.title='Recorded service from First Assembly of God, Wilkes-Barre';
 frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
 frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
 wrap.append(frame);servicePreview.replaceWith(wrap);frame.focus();
});
