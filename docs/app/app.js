{
const $=i=>document.getElementById(i),N={olx:'OLX',vinted:'Vinted',allegro:'Allegro',lokalnie:'Allegro Lokalnie',ebay:'eBay',sprzedajemy:'Sprzedajemy'};
const slug=s=>s.trim().toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const qs=a=>a.filter(x=>x[1]).map(x=>encodeURIComponent(x[0])+'='+encodeURIComponent(x[1])).join('&');
const U={
olx:v=>'https://www.olx.pl/'+(slug(v.miasto)||'oferty')+'/q-'+encodeURIComponent(v.q.replace(/[\s\/]+/g,'-'))+'/?'+qs([['search[filter_float_price:from]',v.od],['search[filter_float_price:to]',v.do],['search[filter_enum_state][0]',v.stan],['search[order]','created_at:desc']]),
vinted:v=>'https://www.vinted.pl/catalog?'+qs([['search_text',v.q],['price_from',v.od],['price_to',v.do],['currency','PLN'],...({new:[6,1],used:[2,3,4]}[v.stan]||[]).map(i=>['status_ids[]',i]),['order','newest_first']]),
lokalnie:v=>'https://allegrolokalnie.pl/oferty/q/'+encodeURIComponent(v.q.replace(/\//g,' '))+'?'+qs([['price_from',v.od],['price_to',v.do],['sort','startingTime-desc']]),
ebay:v=>'https://www.ebay.pl/sch/i.html?'+qs([['_nkw',v.q],['_sop','10'],['LH_PrefLoc','2'],['LH_BIN','1'],['_udlo',v.od],['_udhi',v.do],['LH_ItemCondition',{new:'1000',used:'3000'}[v.stan]]]),
allegro:v=>'https://allegro.pl/listing?'+qs([['string',v.q],['offerTypeBuyNow','1'],['price_from',v.od],['price_to',v.do],['stan',{new:'nowe',used:'używane'}[v.stan]],['order','n']]),
sprzedajemy:v=>'https://sprzedajemy.pl/wszystkie-ogloszenia?'+qs([['inp_text[v]',v.q]])};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let L=get('ova-szukania',[]);if(!Array.isArray(L))L=[];
const draw=()=>{const w=$('w');if(!L.length){w.replaceChildren(el('p','e','Tu pojawią się Twoje wyszukiwania. Zostaną zapisane w tym telefonie.'));return}
 w.replaceChildren(...L.map(s=>{const c=el('article','c'),t=el('div','t'),x=el('button','x','Usuń');x.type='button';x.setAttribute('aria-label','Usuń: '+s.q);x.onclick=()=>{L=L.filter(o=>o!==s);put('ova-szukania',L);draw()};t.append(el('h3','',s.q),x);
 const ls=el('div','ls');for(const k in N){const a=el('a','',N[k]);a.href=U[k](s);a.target='_blank';a.rel='noopener';a.onclick=()=>a.classList.add('v');ls.append(a)}
 c.append(t,el('small','',[(s.od||s.do)&&(s.od||0)+'–'+(s.do||'∞')+' zł',{used:'używane',new:'nowe'}[s.stan]||'dowolny stan',s.miasto].filter(Boolean).join(' · ')),ls);return c}))};
let mk=null,sel=[],more=false;
const brands=()=>{const f=MARKI.find($('q').value),n=f&&!f.own?f:null;if((n&&n.id)!==(mk&&mk.id)){sel=[];more=false}mk=n;$('mk').hidden=!mk;if(!mk)return;
 $('mh').textContent=sel.length?'Osobno poszukam: '+sel.join(', '):'Wybierz markę (najwyżej 4) albo szukaj wszystkich';
 $('ml').replaceChildren(...mk.brands.slice(0,more?99:8).map(b=>{const on=sel.includes(b),e=el('button','',b);e.type='button';e.setAttribute('aria-pressed',on);e.disabled=!on&&sel.length>3;e.onclick=()=>{sel=on?sel.filter(x=>x!==b):[...sel,b];brands();[...$('ml').children].find(x=>x.textContent===b)?.focus()};return e}));
 if(!more&&mk.brands.length>8){const e=el('button','mw','Więcej marek');e.type='button';e.onclick=()=>{more=true;brands()};$('ml').append(e)}};
$('q').addEventListener('input',brands);
$('fo').onsubmit=e=>{e.preventDefault();const v={};['q','od','do','stan','miasto'].forEach(i=>v[i]=$(i).value.trim());v.od=v.od.replace(/\D/g,'');v.do=v.do.replace(/\D/g,'');
 const m=!v.q?'Wpisz, czego szukasz.':v.od&&v.do&&+v.od>+v.do?'Cena „od” jest wyższa niż „do”.':'';$('err').textContent=m;if(m)return;
 const A=(sel.length?sel:['']).map(b=>({...v,q:b?v.q+' '+b:v.q}));const key=s=>[s.q.toLowerCase(),s.od,s.do,s.stan,s.miasto].join('|');L=[...A,...L.filter(o=>!A.some(a=>key(a)===key(o)))].slice(0,60);
 const ok=put('ova-szukania',L);['q','od','do'].forEach(i=>$(i).value='');brands();document.activeElement?.blur();draw();$('err').textContent=ok?'':'Telefon nie pozwolił zapisać wyszukiwania.';$('wh').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
draw();
// instalacja
const app=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1);
if(!app&&!get('ova-pozniej',false)){
 if(/FBAN|FBAV|FB_IAB|Instagram|Messenger|Snapchat|musical_ly|TikTok/i.test(ua)){$('it').replaceChildren(el('p','','Ta przeglądarka nie potrafi dodać ikony. Dotknij „…” w rogu i wybierz otwarcie w '+(ios?'Safari':'Chrome')+'.'));$('in').hidden=false}
 else if(ios){const o=el('ol');['Dotknij przycisku udostępniania (kwadrat ze strzałką w górę). Jeśli go nie widać, najpierw dotknij „…”.','Wybierz „Do ekranu początkowego”.','Dotknij „Dodaj”.'].forEach(x=>o.append(el('li','',x)));$('it').replaceChildren(o);$('in').hidden=false}
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();$('it').replaceChildren(el('p','','Będzie miał własną ikonę i otworzy się bez paska przeglądarki.'));$('ib').hidden=false;$('in').hidden=false;$('ib').onclick=async()=>{$('in').hidden=true;await e.prompt()}});
}
$('il').onclick=()=>{$('in').hidden=true;put('ova-pozniej',true)};
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
