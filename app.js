const $=s=>document.querySelector(s);const input=$('#videoUrl'),status=$('#status'),preview=$('#previewCard'),player=$('#player'),download=$('#downloadLink');
let items=JSON.parse(localStorage.getItem('video-pocket-history')||'[]');
function valid(value){try{const u=new URL(value);return ['http:','https:'].includes(u.protocol)}catch{return false}}
function nameFor(url){try{return decodeURIComponent(new URL(url).pathname.split('/').pop())||'Video link'}catch{return 'Video link'}}
function show(url){if(!valid(url)){status.textContent='Please paste a complete link beginning with https://';return}status.textContent='';player.src=url;download.href=url;preview.classList.remove('hidden');items=[url,...items.filter(x=>x!==url)].slice(0,8);localStorage.setItem('video-pocket-history',JSON.stringify(items));render();preview.scrollIntoView({behavior:'smooth',block:'start'})}
function render(){const box=$('#history');if(!items.length){box.innerHTML='<p class="empty">Your recent links will appear here.</p>';return}box.innerHTML=items.map((url,i)=>`<div class="history-item"><button data-open="${i}"><strong>${escapeHtml(nameFor(url))}</strong><small>${escapeHtml(url)}</small></button><button class="remove" data-remove="${i}" aria-label="Remove">×</button></div>`).join('')}
function escapeHtml(s){return s.replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
$('#openButton').onclick=()=>show(input.value.trim());input.addEventListener('keydown',e=>{if(e.key==='Enter')show(input.value.trim())});
$('#pasteButton').onclick=async()=>{try{input.value=await navigator.clipboard.readText();status.textContent=''}catch{status.textContent='Touch and hold the box, then choose Paste.'}};
$('#closePreview').onclick=()=>{player.pause();player.removeAttribute('src');player.load();preview.classList.add('hidden')};
$('#saveButton').onclick=async()=>{const url=download.href;try{if(navigator.share){await navigator.share({title:nameFor(url),url})}else{window.open(url,'_blank')}}catch(e){if(e.name!=='AbortError')window.open(url,'_blank')}};
$('#history').onclick=e=>{const open=e.target.closest('[data-open]'),remove=e.target.closest('[data-remove]');if(open){input.value=items[+open.dataset.open];show(input.value)}if(remove){items.splice(+remove.dataset.remove,1);localStorage.setItem('video-pocket-history',JSON.stringify(items));render()}};
$('#clearButton').onclick=()=>{items=[];localStorage.removeItem('video-pocket-history');render()};
$('#themeButton').onclick=()=>{document.documentElement.classList.toggle('light');localStorage.setItem('video-pocket-theme',document.documentElement.classList.contains('light')?'light':'dark')};
if(localStorage.getItem('video-pocket-theme')==='light')document.documentElement.classList.add('light');render();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js'));
