'use strict';

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const pad = number => String(number).padStart(2,'0');
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const themeTitle = document.title;
const caseDialog = $('#case');
const lightbox = $('#lightbox');
const gallery = $('.gallery');
const indexList = $('#index');
// Artwork is split across three folders: logos, assets-1 (names a–c) and assets-2 (the rest).
const imageFolder = art => art !== 'logotypes-thumb' && /^(logo|marks)/.test(art) ? 'logos/' : /^[a-c]/.test(art) ? 'assets-1/' : 'assets-2/';
const imagePath = art => imageFolder(art) + art + '.webp';
const projectLink = item => '#project/' + item.id;
const label = item => [item.type,item.year].filter(Boolean).join(' · ');
const plus = '<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#plus"/></svg>';
const work = $('#work');

const local = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function updateTime() {
  const now = new Date();
  $('.baku-time').textContent = local.format(now);
  $('.baku-time').dateTime = now.toISOString();
}
updateTime();
setInterval(updateTime,1000);
$('#year').textContent = new Date().getFullYear();

// The still is also the opening frame. No motion file is requested for reduced motion.
const film = $('#knot');
const motion = $('.motion');
let wantsMotion = !reduced.matches && !navigator.connection?.saveData;
let onStage = false;
let iconTimeout;
function updateFilm() {
  const shouldRun = wantsMotion && onStage && !caseDialog.open && !document.hidden;
  motion.classList.toggle('paused',!wantsMotion);
  motion.setAttribute('aria-label',wantsMotion ? 'Pause animation' : 'Play animation');
  if (!shouldRun) { film.pause(); return; }
  if (!film.hasAttribute('src')) {
    film.muted = true;
    film.src = (matchMedia('(max-width: 940px)').matches || navigator.connection?.effectiveType === '3g') ? 'assets/knot-s.mp4' : 'assets/knot.mp4';
  }
  film.play().catch(err => {
    if (err.name === 'AbortError') return;
    wantsMotion = false;
    motion.classList.add('paused');
    motion.setAttribute('aria-label','Play animation');
  });
}
film.addEventListener('error',() => {
  motion.hidden = true;
  film.hidden = true;
  $('.sculpture').style.background = 'url(assets/knot.webp) center/contain no-repeat';
});
new IntersectionObserver(entries => {
  onStage = entries[0].isIntersecting; updateFilm();
}).observe($('.sculpture'));
motion.addEventListener('click',() => {
  wantsMotion = !wantsMotion;
  updateFilm();
  clearTimeout(iconTimeout);
  motion.classList.add('show-icon');
  iconTimeout = setTimeout(()=>motion.classList.remove('show-icon'),640);
});
reduced.addEventListener('change',()=> {wantsMotion=!reduced.matches;updateFilm();});
document.addEventListener('visibilitychange',updateFilm);

// A soft, slowly shifting chord. The audio graph is created only by the sound button.
const sound = $('#sound');
let context, master, muteTimer;
function ambient() {
  context = new (window.AudioContext || window.webkitAudioContext)();
  master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);
  const chord = [110,164.81,220,246.94,277.18,329.63,415.30,493.88];
  chord.forEach((frequency,i) => {
    const voice = context.createOscillator(), gain = context.createGain();
    const wave = context.createOscillator(), depth = context.createGain();
    voice.frequency.value = frequency;
    voice.detune.value = (i%2?1:-1)*i*.74;
    gain.gain.value = .040/(1+i*.37);
    wave.frequency.value = .033+i*.0154;
    depth.gain.value = gain.gain.value*.87;
    wave.connect(depth); depth.connect(gain.gain);
    voice.connect(gain); gain.connect(master);
    wave.start(); voice.start();
  });
}
function setSoundState(on) {
  sound.setAttribute('aria-pressed',String(on));
  $('.sound-state').textContent = on?'Sound on':'Sound off';
}
if (!window.AudioContext && !window.webkitAudioContext) sound.hidden=true;
sound.addEventListener('click',async () => {
  const on = sound.getAttribute('aria-pressed') !== 'true';
  clearTimeout(muteTimer);
  try {
    if (!context) ambient();
    if (on) await context.resume();
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(on ? .67 : 0,context.currentTime,on ? .64 : .085);
    if (!on) muteTimer=setTimeout(()=>context.suspend(),600);
    setSoundState(on);
  } catch {setSoundState(false);sound.hidden=true;}
});
document.addEventListener('visibilitychange',()=>{
  if(!context || sound.getAttribute('aria-pressed') !== 'true') return;
  if(document.hidden) context.suspend();
  else context.resume().catch(()=>setSoundState(false));
});

function visual(item, mode='gallery') {
  const k = item.art;
  const sourceWidth = k==='starex' || k==='aghdam' ? 2900 : k==='goryachka' ? 2001 : 2240;
  const size = k==='starex' || k==='aghdam' ? (mode==='case' ? '152vw' : '(max-width: 780px) 146vw, 106vw') : (mode==='case' ? '100vw':'(max-width: 780px) 94vw, 63vw');
  const srcset = mode==='index' ? '' : `srcset="${imagePath(k+'-small')} 940w, ${imagePath(k)} ${sourceWidth}w" sizes="${size}"`;
  const imgs = k==='social' ?
    ['appar-8','appar-2','appar-1'].map(art=>`<img loading="lazy" decoding="async" alt="" src="${imagePath(art)}">`).join('') :
    `<img ${srcset} loading="${mode==='case'?'eager':'lazy'}" decoding="async" alt="" src="${imagePath(k+(mode==='index'?'-thumb':''))}">`;
  return `<span class="visual" role="img" aria-label="${item.alt}" data-art="${k}"><span class="visual-inner">${imgs}</span></span>`;
}
function mountWork() {
  $('#covers').innerHTML = projects.map(item => `
    <a class="cover-link" href="${projectLink(item)}" aria-label="View project — ${item.name}">
      ${visual(item)}
      <span class="mobile-caption"><span><strong>${item.name}</strong><span>${label(item)}</span></span>${plus}</span>
    </a>`).join('');
  indexList.innerHTML = projects.map(item => `
    <a href="${projectLink(item)}">${visual(item,'index')}<span class="index-title">${item.name}</span>
      <span class="index-type">${item.type}</span><span class="index-year">${item.year || "5 series"}</span>${plus}
    </a>`).join('');
  $('.total').textContent = pad(projects.length);
}
mountWork();
const covers = $$('.cover-link');
const nav = $$('.nav a');
const anchors = nav.map(a=>$(a.hash));
const changePoint = matchMedia('(max-width: 780px)');
let selected = -1;
let ticking=false;

function setCaption(i) {
  if (i === selected) return;
  const active = projects[i];
  const info = $('.current-info');
  info.innerHTML = `<h3>${active.name}</h3><p class="type">${label(active)}</p><p class="description">${active.intro}</p>`;
  if (selected >=0 && !reduced.matches) {
    info.animate([{opacity:.25,transform:`translateY(${i>selected?'14':'-14'}px)`},{opacity:1,transform:'none'}],{duration:390,easing:'cubic-bezier(.2,.7,.22,1)'});
  }
  const link = $('.open-project');
  link.href = projectLink(active);
  link.setAttribute('aria-label','View project — '+active.name);
  $('.count').textContent = pad(i+1);
  $('.range').style.setProperty('--progress',(i+1)/projects.length);
  selected = i;
}

function onScroll(){
  ticking=false;
  const vh = window.innerHeight;
  const navOffset = $('.header').offsetHeight;
  let section = -1;
  anchors.forEach((anchor,i)=> {
    if(anchor.getBoundingClientRect().top <= navOffset+vh*.28) section=i;
  });
  if (window.scrollY+vh >= root.scrollHeight-3) section=2;
  nav.forEach((a,i)=>{
    if(i===section) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  if (changePoint.matches || gallery.hidden) return;
  const center = (vh+navOffset+$('.work-bar').offsetHeight)/2;
  let position = covers.findIndex(a=>a.getBoundingClientRect().bottom>=center);
  if (position<0) position=covers.length-1;
  setCaption(position);
}
function frame(){if (!ticking){ticking=true;requestAnimationFrame(onScroll);}}
window.addEventListener('scroll',frame,{passive:true});
window.addEventListener('resize',frame,{passive:true});
onScroll();

$$('[data-view]').forEach(button=>button.addEventListener('click',()=>{
  if(button.getAttribute('aria-pressed')==='true')return;
  const index = button.dataset.view==='index';
  $$('[data-view]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
  gallery.hidden=index;
  indexList.hidden=!index;
  work.scrollIntoView({behavior:'instant',block:'start'});
  frame();
}));
$$('a[href^="#"]').filter(a=>!a.hash.startsWith('#project/') && !caseDialog.contains(a)).forEach(a=>{
  const target=$(a.hash);
  if (!target)return;
  a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    history.replaceState(null,'',a.hash);
    target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
    if (a.classList.contains('skip')) $('.views button').focus({preventScroll:true});
  });
});


// Projects open at a shareable hash. Closing a case restores the gallery and its scroll position.
const article = $('#project');
let activeArt = [], photo = 0;
let closingViaHistory = false;
let returnPosition = 0;
function buildRows(item) {
  activeArt=[];
  return item.gallery.map(row=>{
    const heading = row.heading ? `<div class="row-title"><h2>${row.heading}</h2>${row.credit?`<p>${row.credit}</p>`:''}</div>`:'';
    const figures = row.items.map(([art,caption])=>{
      const at=activeArt.push({art,caption})-1;
      const [width,height] = artworkSize[art];
      return `<button class="zoom" type="button" data-art="${art}" data-photo="${at}" aria-label="Enlarge — ${caption}">
        <img width="${width}" height="${height}" src="${imagePath(art)}" alt="${caption}" loading="${at<2?'eager':'lazy'}" decoding="async">${row.style==='logo-grid'?`<span>${caption}</span>`:''}
      </button>`;
    }).join('');
    return `${heading}<div class="sheet ${row.style}">${figures}</div>`;
  }).join('');
}
function openCase(i){
  if (lightbox.open) lightbox.close();
  const item=projects[i], next=projects[(i+1)%projects.length];
  $('.case-name').textContent=item.name;
  document.title=item.name+' — Togrul Aliyev';
  const rows=buildRows(item);
  article.innerHTML = `
    <div class="case-title">
      <h1 id="case-title">${item.name}</h1>
      <div class="case-type">${label(item)}</div>
    </div>
    <div class="case-hero">${visual(item,'case')}</div>
    <div class="case-text">
      <p>${item.story}</p>
      <dl>${item.credits.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    </div>
    <div class="sheets">${rows}</div>
    <a class="next" href="${projectLink(next)}">
      <span><span class="label"><svg class="spark" aria-hidden="true"><use href="#spark"/></svg>Next project</span><strong>${next.name}</strong></span>
      ${visual(next,'index')}
    </a>`;
  if (!caseDialog.open) {
    returnPosition = window.scrollY;
    root.classList.add('locked');
    caseDialog.showModal();
    updateFilm();
  }
  caseDialog.scrollTop=0;
  $('#case .close').focus({preventScroll:true});
  if(!reduced.matches)article.animate([{opacity:.55,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
}
function dismissCase(){
  if(!caseDialog.open)return;
  if(lightbox.open)lightbox.close();
  caseDialog.close();
  root.classList.remove('locked');
  article.replaceChildren();
  document.title=themeTitle;
  updateFilm();
  frame();
}
function route(){
  const i = projects.findIndex(item=>projectLink(item)===location.hash);
  if(i!==-1) openCase(i);
  else dismissCase();
}
function goBack(forceWork=false){
  if(closingViaHistory)return;
  if (history.state?.fromPortfolio && !forceWork){
    closingViaHistory=true;
    history.back();
  } else {
    history.replaceState(null,'','#work');
    dismissCase();
    work.scrollIntoView({behavior:'instant',block:'start'});
  }
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#project/"]');
  if(!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented)return;
  e.preventDefault();
  if(caseDialog.open)history.replaceState(history.state,'',link.hash);
  else history.pushState({fromPortfolio:true},'',link.hash);
  route();
});
window.addEventListener('popstate',()=>{
  const wasOpen = caseDialog.open;
  closingViaHistory=false;
  route();
  if (wasOpen && !caseDialog.open) {
    // A fragment in the previous URL can otherwise jump back to the first cover.
    window.scrollTo({top:returnPosition,behavior:'instant'});
    requestAnimationFrame(()=>window.scrollTo({top:returnPosition,behavior:'instant'}));
  }
});
window.addEventListener('hashchange',()=>{
  if(!caseDialog.open && location.hash.startsWith('#project/'))route();
  else if (caseDialog.open && !location.hash.startsWith('#project/'))dismissCase();
});
caseDialog.addEventListener('cancel', e=>{e.preventDefault();goBack();});
$('#case .close').addEventListener('click',()=>goBack());
$('#case .back').addEventListener('click',e=>{e.preventDefault();goBack(true);});
route();

const stage=$('.light-stage');
function showPhoto(num){
  photo=(num+activeArt.length)%activeArt.length;
  const {art,caption}=activeArt[photo];
  stage.innerHTML=`<img data-art="${art}" src="${imagePath(art)}" alt="${caption}">`;
  $('#art-count').textContent=pad(photo+1)+' / '+pad(activeArt.length);
  $('.art-caption').textContent=caption;
  if (!lightbox.open) lightbox.showModal();
  if(!reduced.matches)stage.firstElementChild.animate([{opacity:.3},{opacity:1}],{duration:190});
}
article.addEventListener('click',e=>{
  const tile=e.target.closest('[data-photo]');
  if(tile)showPhoto(Number(tile.dataset.photo));
});
let touchStart;
stage.addEventListener('touchstart',e=>{touchStart=e.touches.length===1?e.touches[0]:null;},{passive:true});
stage.addEventListener('touchend',e=>{
  if(!touchStart || e.changedTouches.length!==1 || window.visualViewport?.scale>1)return;
  const dx=e.changedTouches[0].screenX-touchStart.screenX;
  const dy=e.changedTouches[0].screenY-touchStart.screenY;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.3)showPhoto(photo+(dx>0?-1:1));
  touchStart=null;
},{passive:true});
lightbox.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showPhoto(photo+(e.key==='ArrowRight'?1:-1));}
});
$$('[data-step]').forEach(btn=>btn.addEventListener('click',()=>showPhoto(photo+Number(btn.dataset.step))));
$('#lightbox .close').addEventListener('click',()=>lightbox.close());
stage.addEventListener('click',e=>{if(e.target===stage)lightbox.close();});
lightbox.addEventListener('close',()=>stage.replaceChildren());

const copy=$('.copy');
let copyTimeout;
copy.addEventListener('click',async ()=>{
  const address=$('.mail a');
  try {
    await navigator.clipboard.writeText(address.textContent);
    $('span',copy).textContent='Copied';
    copy.classList.add('copied');
  } catch {
    const range=document.createRange(), sel=window.getSelection();
    range.selectNodeContents(address);sel.removeAllRanges();sel.addRange(range);
    $('span',copy).textContent = document.execCommand('copy') ? 'Copied' : 'Email selected';
  }
  clearTimeout(copyTimeout);
  copyTimeout=setTimeout(()=>{copy.classList.remove('copied');$('span',copy).textContent='';},2000);
});
