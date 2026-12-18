'use strict';
const $=s=>document.querySelector(s);
const grid=$('#grid'), search=$('#search'), empty=$('#empty');
const buttons=[...document.querySelectorAll('.tabs button')];
const storageKey='n-oosaka-apps:favorites';
let category='すべて', favorites=new Set(), timer;
try { favorites=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]')); } catch {}

function notice(message){
  const el=$('#notice');
  el.textContent=message;
  el.classList.add('show');
  clearTimeout(timer);
  timer=setTimeout(()=>el.classList.remove('show'),2000);
}

function normalize(str){
  return str.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s.・!！?？-]/g,'');
}

const cards=apps.map(app=>{
  const card=$('#app').content.firstElementChild.cloneNode(true);
  const link=card.querySelector('a'),art=card.querySelector('.art'),fav=card.querySelector('button');
  link.href=app.url;
  link.setAttribute('aria-label',app.name+'を開く（新しいタブ）');
  card.querySelector('h2').textContent=app.name;
  card.querySelector('p').textContent=app.description||'';
  const initial=()=>{art.textContent=Array.from(app.name)[0]};
  if(app.image){
    const img=new Image();
    img.alt='';img.onerror=initial;
    art.append(img);img.src=app.image;
  } else if(app.tile) art.dataset.tile=app.tile;
  else initial();

  fav.setAttribute('aria-label',app.name+'のお気に入り');
  fav.onclick=()=>{
    const saved=!favorites.has(app.url);
    if(saved)favorites.add(app.url);
    else favorites.delete(app.url);
    let msg=saved?'お気に入りに追加しました':'お気に入りから外しました';
    try { localStorage.setItem(storageKey,JSON.stringify([...favorites])); }
    catch { msg='このページを閉じるまで反映されます'; }
    notice(msg);
    filter();
  };
  grid.append(card);
  const text=normalize([app.name,app.url,app.description,app.keywords].join(' '));
  return {app,card,fav,text};
});

function filter(){
  const terms=search.value.trim().split(/\s+/).map(normalize);
  let n=0;
  for(const {card,app,fav,text} of cards){
    const saved=favorites.has(app.url);
    fav.setAttribute('aria-pressed',String(saved));
    const match=category==='すべて'||(category==='お気に入り'?saved:app.category===category);
    card.hidden=!match||!terms.every(word=>text.includes(word));
    if(!card.hidden)n++;
  }
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===category)));
  $('#count').textContent=n+'件';
  empty.hidden=n!==0;
  if(!n){
    const first=category==='お気に入り'&&!search.value.trim();
    empty.querySelector('.art').hidden=!first;
    empty.querySelector('h2').textContent=first?'お気に入りはまだありません':'アプリが見つかりません';
    empty.querySelector('p').textContent=first?'ハートを押すと、よく使うアプリをここにまとめられます。':'キーワードや種類を変えてみてください。';
  }
}
buttons.forEach(button=>button.onclick=()=>{category=button.dataset.type;filter()});
search.oninput=filter;
$('#reset').onclick=()=>{search.value='';category='すべて';filter()};
$('#share').onclick=async()=>{
  const url='https://n-oosaka.github.io/';
  try { await navigator.clipboard.writeText(url);notice('リンクをコピーしました'); }
  catch { window.prompt('このページのURLをコピーしてください',url); }
};
filter();
