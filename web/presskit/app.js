import {previewEngine} from './preview.js?v=access1';
const one = (selector, root=document) => root.querySelector(selector);
const all = (selector, root=document) => [...root.querySelectorAll(selector)];
const base = '/presskit/';
const {profiles,tracks,films,photos,version}=window.pressKit;
const query=new URLSearchParams(location.search);
const photoUrl=name=>base+'photos/'+name+'.webp?v='+version;

const symbols = {
  save:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"/>',
  image:'<rect x="2" y="3" width="20" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m2 17 5-5 4 4 4-6 7 8"/>',
  file:'<path d="M5 2h10l4 4v16H5zM14 2v5h5M8 11h8m-8 4h8m-8 4h5"/>',
  chev:'<path d="m8 4 8 8-8 8"/>', plus:'<path d="M4 12h16M12 4v16"/>',
  close:'<path d="M5 5l14 14m0-14L5 19"/>',
  mic:'<rect x="8" y="2" width="8" height="13" rx="4"/><path d="M4.5 10v1a7.5 7.5 0 0 0 15 0v-1M12 19v3m-4 0h8"/>',
  keys:'<rect x="2" y="3.5" width="20" height="17" rx="1"/><path d="M7 3.5v17m5-17v17m5-17v17"/><path stroke-width="2.8" d="M7 4v9m5-9v9m5-9v9"/>',
  record:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r=".6"/><path d="m15 9 4-4M5 10a7 7 0 0 1 5-5"/>',
  ticket:'<path d="m2 15 3-3c2 2 5-1 3-3l7-7 7 7-7 7c-2-2-5 1-3 3l-3 3zM12.5 5l1 1m1.9 1.9 1 1m1.8 1.8 1 1"/>',
  mixer:'<path d="M5 3v12m0 4v2m7-18v4m0 4v10m7-18v9m0 4v5"/><circle cx="5" cy="17" r="2"/><circle cx="12" cy="9" r="2"/><circle cx="19" cy="14" r="2"/>',
  guitar:'<path d="m12 9 6.5-6.5 3 3L15 12c.5 2-.3 3.5-2.7 3.9-1 4.1-4.9 7.7-8.6 4.1s-.1-8 4.4-8.5C8.5 9.5 10 8.6 12 9Zm5-5-1-1m4 4 1 1M5 16l3 3"/><circle cx="10" cy="14" r="1.6"/>',
  star:'<path d="m12 2.2 3.1 6.5 7.2 1-5.2 5.1 1.3 7-6.4-3.3-6.4 3.3 1.3-7-5.2-5.1 7.2-1z"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="1.6"/><path d="m2 6 10 7L22 6"/>',
  globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.6" ry="10"/><path d="M3 8h18M3 16h18"/>',
  external:'<path d="M6 18 18 6M6 6h12v12"/>',
  pause:'<path fill="currentColor" stroke="none" d="M5.5 4h4.8v16H5.5zM13.7 4h4.8v16h-4.8z"/>',
  speaker:'<path d="M3 9h4l5-4v14l-5-4H3zM15.5 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>',
  muted:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6"/>',
  play:'<path d="M7.5 4.5v15L20 12Z" stroke="none" fill="currentColor"/>',
  instagram:'<g stroke-width="2.2"><rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.6"/><circle cx="12" cy="12" r="4.6"/></g><circle cx="17.9" cy="6.25" r="1.3" stroke="none" fill="currentColor"/>',
  tiktok:'<path fill="currentColor" stroke="none" d="M13.2 1.8h3.6a5.6 5.6 0 0 0 5 5.2v3.7a9.5 9.5 0 0 1-5-1.6v6.8A6.8 6.8 0 1 1 11 9.2v3.9a3 3 0 1 0 2.2 2.8Z"/>',
  youtube:'<path fill-rule="evenodd" fill="currentColor" stroke="none" d="M23 7.1a3 3 0 0 0-2.1-2.2c-2-.5-15.8-.5-17.8 0A3 3 0 0 0 1 7.1a29 29 0 0 0 0 9.8 3 3 0 0 0 2.1 2.2c2 .5 15.8.5 17.8 0a3 3 0 0 0 2.1-2.2 29 29 0 0 0 0-9.8ZM10 8.4v7.2l6.3-3.6Z"/>',
  spotify:'<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M23 12a11 11 0 1 1-22 0 11 11 0 0 1 22 0ZM5 7.3c4.6-1.3 10.1-.9 14.3 1.5 1.3.8.3 2.6-1 1.9C14.3 8.5 9 8.4 5.6 9.4 4.1 9.9 3.6 7.7 5 7.3Zm.9 4c4.1-1.1 8.5-.6 12 1.5 1 .6.2 2.2-.9 1.6a14 14 0 0 0-10.6-1.3c-1.2.4-1.7-1.4-.5-1.8Zm.6 3.7c3.5-.8 7.3-.6 10.2 1.2.9.5.1 1.8-.8 1.3-2.8-1.6-5.8-1.8-9.1-1-.9.2-1.3-1.3-.3-1.5Z"/>',
  apple:'<path fill="currentColor" stroke="none" d="M20.5 1.6 7.9 4a1.5 1.5 0 0 0-1.3 1.6V16c0 .6-.2.9-.9 1l-1.8.4c-4.4 1-3.2 6.8 1.7 5.4 2.4-.7 3-2.2 3-4.2V9c0-.5.2-.8.8-.9l9.1-1.8c.5-.1.8.1.8.5v6.6c0 .6-.2.9-.9 1l-2 .4c-4.4 1-3.2 6.9 1.7 5.5 2.2-.6 3.2-2 3.2-4.3V2.4c0-.7-.3-.9-.8-.8Z"/>'
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[name]+'</svg>';
}
all('[data-icon]').forEach(node => node.outerHTML = icon(node.dataset.icon));
let noticeTimeout;
function showNotice(message) {
  const box=one('#notice');
  clearTimeout(noticeTimeout);
  box.textContent=message;
  box.classList.add('visible');
  noticeTimeout=setTimeout(()=>box.classList.remove('visible'),2600);
}
const availability='Not yet available; coming soon.';
all('.socials').forEach(row=>{
  profiles.forEach(([name,logo,href])=>{
    const item=document.createElement(href?'a':'button');
    if(href) Object.assign(item,{href,target:'_blank',rel:'noopener noreferrer'});
    else item.onclick=()=>showNotice(['spotify','apple'].includes(logo)?availability:name+' · Coming Soon');
    item.title=href?name:name+' · Coming Soon';
    item.setAttribute('aria-label',item.title);
    item.innerHTML=icon(logo);
    row.append(item);
  });
});

// Navigation and biography
// Land on the PDF's destination immediately. Animate only later navigation.
addEventListener('load',()=>requestAnimationFrame(()=>document.documentElement.classList.add('loaded')));
const nav=one('nav'), menu=one('#menu');
function setMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{
  if(!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')) {setMenu(false);menu.focus();}
});
one('header').addEventListener('focusout',e=>{
  if(e.relatedTarget && !one('header').contains(e.relatedTarget)) setMenu(false);
});
const navLinks=all('a',nav);
const anchors=navLinks.map(a=>one(a.hash));
function updateNav(){
  let selected=0;
  anchors.forEach((section,i)=>{ if(section.getBoundingClientRect().top<=one('header').offsetHeight+innerHeight*.19) selected=i; });
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3) {
    selected=location.hash==='#photos' && one('#photos').getBoundingClientRect().top>=0?3:anchors.length-1;
  }
  navLinks.forEach((a,i)=>i===selected?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',updateNav,{passive:true});
addEventListener('resize',updateNav);
addEventListener('hashchange',updateNav);
// Keep a local copy available even after the press page goes offline.
one('.bio-file').href=URL.createObjectURL(new Blob([window.pressKit.biography],{type:'text/plain;charset=utf-8'}));
const story=one('#full-story'), storyButton=one('#bio-toggle');
storyButton.onclick=()=>{
  story.hidden=!story.hidden;
  storyButton.setAttribute('aria-expanded',!story.hidden);
  one('span',storyButton).textContent=story.hidden?'Read full biography':'Show less';
  if(story.hidden && one('#bio').getBoundingClientRect().top<0) one('#bio').scrollIntoView();
};

function arrowPair(parent,fn){
  one('.prev',parent).onclick=()=>fn(-1);
  one('.next',parent).onclick=()=>fn(1);
  parent.addEventListener('keydown',e=>{
    if(e.target.tagName==='VIDEO') return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      fn(e.key==='ArrowRight'?1:-1);
    }
  });
}
function swipe(area,fn){
  let start, stopClick=false;
  area.addEventListener('touchstart',e=>{
    start=e.touches.length===1 ? e.touches[0] : null;
    stopClick=false;
  },{passive:true});
  area.addEventListener('touchend',e=>{
    if(!start) return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>Math.max(Math.abs(dy)*1.5,35)){
      fn(dx<0?1:-1);
      stopClick=true;
      setTimeout(()=>stopClick=false,350);
    }
    start=null;
  },{passive:true});
  area.addEventListener('click',e=>{if(stopClick){e.preventDefault();e.stopPropagation();}},true);
}

// The gallery and preview controls share one player.
const covers=one('.covers'), picker=one('.song-picker');
const listen=one('#listen'), sound=one('#sound'), seek=one('#seek');
const elapsed=one('#elapsed'), duration=one('#duration'), ink=all('#wave-ink stop');
let current=Math.max(0,tracks.findIndex(t=>t.slug===query.get('track'))), flipped=false;
const sleeves=tracks.map(({title,genre,status,art,focus},i)=>{
  const b=document.createElement('button');
  b.className='cover';
  b.innerHTML='<span class="album"><span class="front"><img draggable="false" alt="" style="object-position:50% '+focus+'%" src="'+base+art+'?v='+version+'"><strong>'+title+'</strong><small>Nusayb</small></span><span class="back">'+icon('record')+'<strong>'+title+'</strong><small>'+genre+'</small><em>'+status+'</em></span></span>';
  b.onclick=()=>{
    if(i!==current) return selectSong(i);
    flipped=!flipped;
    drawAlbums();
  };
  covers.append(b);
  const dot=document.createElement('button');
  dot.title=title+(status==='Demo'?' · Demo':'');
  dot.setAttribute('aria-label','Select '+dot.title);
  dot.onclick=()=>selectSong(i);
  picker.append(dot);
  return b;
});
function drawAlbums(){
  sleeves.forEach((b,i)=>{
    const {title,status}=tracks[i];
    const pos=(i-current+1+tracks.length)%tracks.length-1;
    b.dataset.pos=pos;
    b.inert=pos>1;
    b.classList.toggle('flipped',pos===0&&flipped);
    const action=pos?'Select track':flipped?'Show front cover':'Show track details';
    b.setAttribute('aria-label',[title,status,action].join(' · '));
    b.setAttribute('aria-current',i===current);
    picker.children[i].setAttribute('aria-current',i===current);
  });
  const {title,genre,status}=tracks[current];
  one('.track-label').innerHTML='<strong>'+title+'</strong><b>·</b>'+genre+'<b>·</b><span>'+status+'</span>';
}
function clock(value){
  const sec=Math.max(0,Math.floor(value));
  return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
}
const player=previewEngine({
  button:listen, mute:sound, level:one('#level'), seek,
  error(message){if(message)showNotice(message);},
  render(t,track,active,muted){
    elapsed.textContent=clock(t);
    ink.forEach(stop=>stop.setAttribute('offset',t/track.seconds));
    const label=(active?'Pause ':'Play ')+track.title+' preview';
    if(listen.getAttribute('aria-label')!==label||listen.classList.contains('playing')!==active){
      listen.innerHTML=icon(active?'pause':'play');
      listen.setAttribute('aria-label',label);
      listen.classList.toggle('playing',active);
    }
    const symbol=muted?'muted':'speaker';
    if(sound.dataset.symbol!==symbol){sound.innerHTML=icon(symbol);sound.dataset.symbol=symbol;}
  }
});
const services=all('#services button');
const serviceStatus=one('#service-status');
function showAvailability(service){
  const button=services.find(item=>item.id===service);
  services.forEach(item=>item.toggleAttribute('data-active',item===button));
  serviceStatus.textContent=button?availability:'';
  if(button) serviceStatus.scrollIntoView({block:'nearest'});
}
services.forEach(button=>button.addEventListener('click',()=>showAvailability(button.id)));

function selectSong(i,initial=false){
  const reload=initial||current!==i;
  current=i;
  flipped=false;
  drawAlbums();
  if(!reload)return;
  const {slug,seconds,bars}=tracks[i];
  duration.textContent=clock(seconds);
  one('#waveform').setAttribute('d',bars.map((bar,n)=>'M'+(4*n+2)+' '+(20-bar/2)+'v'+bar).join(''));
  player.select(tracks[i]);
  showAvailability();
  if(!initial){
    const url=new URL(location.href);
    url.searchParams.delete('video');
    url.searchParams.delete('photo');
    url.searchParams.delete('service');
    url.searchParams.set('track',slug);
    url.hash='music';
    history.replaceState(null,'',url);
  }
}
function turnAlbum(direction){
  selectSong((current+direction+tracks.length)%tracks.length);
}
selectSong(current,true);
arrowPair(one('.music-stage'),turnAlbum);
swipe(covers,turnAlbum);

// Video carousel
const rail=one('.movies'), dots=one('#videos .pagination');
films.forEach(([id,title,venue,time,year,angle],i)=>{
  const b=document.createElement('button');
  b.className='movie';
  const note=angle?' · '+angle:'';
  b.setAttribute('aria-label','Play '+title+' at '+venue+' · '+year+note+', '+time);
  b.innerHTML='<img loading="lazy" alt="" src="'+base+'media/'+id+'.webp?v='+version+'"><span class="play">'+icon('play')+'</span>'+(angle?'<span class="angle">'+angle+'</span>':'')+'<span class="movie-info"><span>'+title+'<span class="venue">'+venue+' · '+year+'</span></span><small>'+time+'</small></span>';
  b.onclick=()=>showViewer('video',i);
  rail.append(b);
});
let step=0,page=0,total=0;
function pointAtPage(){
  page=Math.min(total-1,Math.max(0,Math.round(rail.scrollLeft/step)));
  all('button',dots).forEach((btn,i)=>btn.setAttribute('aria-current',i===page?'true':'false'));
}
function toPage(i){
  rail.scrollTo({left:step*((i+total)%total)});
}
function sizeRail(){
  step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
  if(!step) return;
  const count=1+Math.round((rail.scrollWidth-rail.clientWidth)/step);
  if(count!==total){
    total=count;
    dots.replaceChildren();
    for(let i=0;i<total;i++){
      const dot=document.createElement('button');
      dot.setAttribute('aria-label','Video group '+(i+1));
      dot.onclick=()=>toPage(i);
      dots.append(dot);
    }
  }
  pointAtPage();
}
new ResizeObserver(sizeRail).observe(rail);
rail.addEventListener('scroll',pointAtPage,{passive:true});
arrowPair(one('.movie-rail'),delta=>toPage(page+delta));
sizeRail();

// Press photos
const gallery=one('#press-gallery'), actions=one('.photo-actions');
photos.forEach(([name,alt,pos],i)=>{
  const b=document.createElement('button');
  b.className='photo';
  b.hidden=i>=4;
  b.setAttribute('aria-label','View photo '+(i+1)+' · '+alt);
  b.innerHTML='<img alt="'+alt+'" loading="lazy" style="object-position:'+pos+'" src="'+photoUrl(name)+'">';
  b.onclick=()=>showViewer('photo',i);
  gallery.append(b);
});
const more=document.createElement('button');
more.className='outline see-all';
more.setAttribute('aria-controls','press-gallery');
more.innerHTML=icon('image')+'<span>View &amp; download <br>all press photos</span>';
gallery.append(more);
function showPhotos(open){
  all('.photo',gallery).slice(4).forEach(b=>b.hidden=!open);
  gallery.classList.toggle('expanded',open);
  actions.hidden=!open;
  more.hidden=open;
  if(open) gallery.children[4].focus({preventScroll:true});
  else more.focus({preventScroll:true});
  one('#photos').scrollIntoView({block:'nearest'});
}
more.onclick=()=>showPhotos(true);
one('#less').onclick=()=>showPhotos(false);

// Full-size photographs and videos
const viewer=one('#viewer'), displayBox=one('#screen'), save=one('#save-photo');
let category, index;
function unload(){
  const v=one('video',displayBox);
  if(v){v.pause();v.removeAttribute('src');v.load();}
  displayBox.replaceChildren();
}
function showViewer(type,i){
  unload();
  category=type;
  const photo=category==='photo';
  const items=photo?photos:films;
  index=(i+items.length)%items.length;
  const [id,title,extra,,year,angle]=items[index];
  viewer.dataset.kind=category;
  one('#counter').textContent=(photo?'Press photo':'Live video')+'  '+(index+1)+' / '+items.length;
  one('#media-caption').textContent=photo?title:[title,extra,year,angle].filter(Boolean).join(' · ');
  save.hidden=!photo;
  if(!viewer.open) viewer.showModal();
  if(photo){
    const pic=new Image();
    pic.src=photoUrl(id);
    pic.alt=title;
    save.href=pic.src;
    save.download='Nusayb-'+items[index][3]+'.webp';
    displayBox.append(pic);
  }else{
    player.pause();
    const v=document.createElement('video');
    v.setAttribute('aria-label',title);
    v.src=base+'media/'+id+'.mp4';
    v.poster=base+'media/'+id+'.webp?v='+version;
    v.controls=true;
    v.playsInline=true;
    displayBox.append(v);
    // A PDF deep link may arrive without a browser playback gesture.
    v.play().catch(error=>{
      if(error.name!=='NotAllowedError'||!v.isConnected||!v.paused) return;
      const start=document.createElement('button');
      start.className='play';
      start.setAttribute('aria-label','Play '+title+' at '+extra);
      start.innerHTML=icon('play');
      start.onclick=()=>v.play().catch(()=>v.focus());
      v.addEventListener('play',()=>{
        if(document.activeElement===start) v.focus();
        start.remove();
      },{once:true});
      displayBox.append(start);
    });
  }
}
arrowPair(viewer,d=>showViewer(category,index+d));
swipe(displayBox,d=>{if(category==='photo')showViewer(category,index+d);});
one('.close',viewer).onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer) viewer.close();});
viewer.addEventListener('close',unload);
updateNav();

// Permanent links from the PDF select the intended content on a fresh page load.
const openedVideo=films.findIndex(f=>f[0]===query.get('video'));
const openedPhoto=photos.findIndex(p=>p[3]===query.get('photo'));
// An Access sign-in can return the query without the PDF's fragment.
// Only restore known selections, and always respect an explicit section.
if(!location.hash){
  let section;
  if(query.get('track')===tracks[current].slug) section='#music';
  else if(openedVideo>=0) section='#videos';
  else if(openedPhoto>=0 || query.get('gallery')==='all') section='#photos';
  if(section){
    history.replaceState(history.state,'',section);
    one(section).scrollIntoView({behavior:'instant'});
  }
}
if(location.hash==='#music' && query.has('service') && query.get('track')===tracks[current].slug){
  // Let the browser finish positioning the Music section before revealing the message.
  addEventListener('load',()=>{
    if(tracks[current].slug===query.get('track') && location.hash==='#music' && !serviceStatus.textContent)
      showAvailability(query.get('service'));
  }, {once:true});
} else if(location.hash==='#photos' && (query.get('gallery')==='all'||openedPhoto>=0)){
  showPhotos(true);
  if(openedPhoto>=0) showViewer('photo',openedPhoto);
} else if(location.hash==='#videos' && openedVideo>=0){
  showViewer('video',openedVideo);
}
