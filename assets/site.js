// The home page's demos and small behaviours, one per block. index.html loads
// this deferred; the blocks run one at a time with a pause between, so a slow
// phone stays responsive to touch while the page wakes up.
(function () {
var q = [];

q.push(function () {
// High-performance throttled scroll handler for Mobile Quick Dock (60/120fps)
    let isScrollTicking = false;
    window.addEventListener('scroll', function() {
      if (!isScrollTicking) {
        window.requestAnimationFrame(function() {
          const dock = document.getElementById('mobileQuickDock');
          const drawer = document.getElementById('mobileDrawer');
          const isDrawerOpen = drawer && drawer.classList.contains('active');
          if (dock) {
            if (window.innerWidth <= 768 && window.scrollY > 380 && !isDrawerOpen) {
              dock.classList.add('visible');
            } else {
              dock.classList.remove('visible');
            }
          }
          isScrollTicking = false;
        });
        isScrollTicking = true;
      }
    }, { passive: true });
});

q.push(function () {
(function () {
  var body = document.body;
  var onScroll = function () { body.classList.toggle('nav-scrolled', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  var items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
})();
});

q.push(function () {
(function(){var card=document.querySelector('.ev-card');if(!card)return;var note=card.querySelector('.ev-note');
document.querySelectorAll('.ev-role-btn').forEach(function(b){b.addEventListener('click',function(){var r=b.getAttribute('data-role');card.setAttribute('data-view',r);
document.querySelectorAll('.ev-role-btn').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');});
note.textContent=note.getAttribute('data-'+r);});});})();
});

q.push(function () {
(function(){var $=function(i){return document.getElementById(i)};if(!$('stChat'))return;
var dno=$('stDno'),rate=$('stRate'),chat=$('stChat');
function fmt(v){v=(v||'').replace(/[^0-9]/g,'');if(!v)return '';var n=v.length>3?v.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,',')+','+v.slice(-3):v;return '\u20B9'+n;}
function upd(){ $('stStampDno').textContent=(dno.value||'').trim()||'\u2014';$('stStampRate').textContent=fmt(rate.value)||'\u20B9\u2014';
var s=[].map.call(document.querySelectorAll('.st-size.on'),function(b){return b.dataset.s});$('stStampMeta').textContent=s.length?s.join(' \u00B7 '):'No sizes selected';}
dno.addEventListener('input',upd);rate.addEventListener('input',function(){rate.value=rate.value.replace(/[^0-9]/g,'');upd();});
document.querySelectorAll('.st-size').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');upd();});});
document.querySelectorAll('.st-col').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.st-col').forEach(function(x){x.classList.toggle('on',x===b)});$('stPhotoMsg').style.setProperty('--garment',b.dataset.c);$('stColName').textContent=b.dataset.n;});});
var t;$('stSend').addEventListener('click',function(){send();if(window.innerWidth<1025)chat.scrollIntoView({behavior:'smooth',block:'center'});});
upd();
function send(){chat.classList.remove('sent','replied');void chat.offsetWidth;chat.classList.add('sent');clearTimeout(t);t=setTimeout(function(){chat.classList.add('replied')},1300);}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();setTimeout(function(){if(!chat.classList.contains('sent'))send();},1600);}},{threshold:.5});io.observe(chat);}
})();
});

q.push(function () {
(function(){var btn=document.getElementById('scBtn');if(!btn)return;
var C=['Pink','Blue','Cream'],S=['S','M','L','XL'],who=['Counter 1','Counter 2','Godown'];
var cells=[].slice.call(document.querySelectorAll('.sc-cell')),led=document.getElementById('scLedger'),ac;
function paint(){var t=0;cells.forEach(function(c){var v=+c.textContent;t+=v;c.classList.toggle('lo',v>0&&v<=2);c.classList.toggle('out',v===0);});document.getElementById('scTotal').textContent=t;return t;}
function beep(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=1900;g.gain.value=0.04;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+0.09);}catch(e){}}
btn.addEventListener('click',function(){var live=cells.filter(function(c){return +c.textContent>0});
if(!live.length){cells.forEach(function(c,i){c.textContent=[6,9,7,3,4,8,5,2,5,6,4,3][i];});paint();led.innerHTML='<li class="sc-empty">Restocked. Scan again.</li>';return;}
var c=live[Math.floor(Math.random()*live.length)],r=+c.dataset.r,k=+c.dataset.c;
document.getElementById('scTagMeta').textContent=C[r]+' \u00B7 '+S[k];
c.textContent=(+c.textContent)-1;c.classList.add('hit');setTimeout(function(){c.classList.remove('hit')},300);
var f=document.getElementById('scFlash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');beep();if(navigator.vibrate)navigator.vibrate(30);
var e=led.querySelector('.sc-empty');if(e)e.remove();var now=new Date(),tm=('0'+now.getHours()).slice(-2)+':'+('0'+now.getMinutes()).slice(-2);
var li=document.createElement('li');li.innerHTML='<span>Sold 1 \u00B7 4233 \u00B7 '+C[r]+' '+S[k]+'</span><span>'+who[Math.floor(Math.random()*3)]+' \u00B7 '+tm+'</span>';led.insertBefore(li,led.firstChild);
while(led.children.length>4)led.removeChild(led.lastChild);
if(!paint()){btn.lastChild.textContent='Restock and start again';}else{btn.lastChild.textContent='Scan a tag';}});
paint();})();
});

q.push(function () {
(function(){var st=document.getElementById('osStage');if(!st)return;
function run(){st.classList.remove('run','done');void st.offsetWidth;st.classList.add('run');setTimeout(function(){st.classList.add('done')},1300);}
document.getElementById('osBtn').addEventListener('click',run);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();setTimeout(run,400);}},{threshold:.35});io.observe(st);}else{st.classList.add('done');}
})();
});

q.push(function () {
(function(){var t=document.querySelectorAll('.sg-tab');t.forEach(function(b){b.addEventListener('click',function(){t.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);var p=document.getElementById('sgp-'+x.dataset.k);p.hidden=!on;p.classList.toggle('on',on);});});});})();
});

q.push(function () {
(function(){document.querySelectorAll('.nx-cards,.ev-grid').forEach(function(r){var n=r.children.length,dots=document.createElement('div');dots.className='rail-dots';dots.setAttribute('aria-hidden','true');
for(var i=0;i<n;i++){dots.appendChild(document.createElement('i'));}dots.firstChild.className='on';r.parentNode.insertBefore(dots,r.nextSibling);
var h=document.createElement('small');h.className='rail-hint';h.textContent='Swipe for more →';dots.parentNode.insertBefore(h,dots.nextSibling);
var t;r.addEventListener('scroll',function(){cancelAnimationFrame(t);t=requestAnimationFrame(function(){var w=r.children[0].getBoundingClientRect().width+12,k=Math.round(r.scrollLeft/w);[].forEach.call(dots.children,function(x,j){x.className=j===k?'on':''});if(r.scrollLeft>20)h.style.visibility='hidden';});},{passive:true});});})();
});

q.push(function () {
(function(){if(!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('anim-off',!e.isIntersecting);});},{rootMargin:'100px 0px'});
document.querySelectorAll('main section, .hero-keynote-section, .mq').forEach(function(s){io.observe(s);});})();
});

q.push(function () {
(function(){var bar=document.getElementById('mobileQuickDock'),fin=document.getElementById('qr-install');if(!bar||!fin||!('IntersectionObserver' in window))return;
new IntersectionObserver(function(e){bar.style.visibility=e[0].isIntersecting?'hidden':'';},{threshold:.25}).observe(fin);})();
});

q.push(function () {
(function(){var c=document.getElementById('cmp');if(!c)return;var r=c.querySelector('.cmp-range');r.addEventListener('input',function(){c.style.setProperty('--x',r.value+'%');});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var io=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;io.disconnect();var t0=null;function f(t){if(!t0)t0=t;var p=(t-t0)/1600;if(p>1)p=1;var v=50+30*Math.sin(p*Math.PI*2)*(1-p);c.style.setProperty('--x',v+'%');r.value=v;if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);},{threshold:.5});io.observe(c);}})();
});

q.push(function () {
(function(){var bar=document.getElementById('chProg'),rail=document.querySelector('.ch-rail');if(!bar)return;var tk=false;
function upd(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';if(rail)rail.classList.toggle('show',scrollY>innerHeight*0.8);tk=false;}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd);}},{passive:true});upd();
if(!rail||!('IntersectionObserver' in window))return;var links={};rail.querySelectorAll('a').forEach(function(a){links[a.dataset.ch]=a;});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){for(var k in links)links[k].classList.toggle('on',k===e.target.id);}});},{rootMargin:'-45% 0px -50% 0px'});
Object.keys(links).forEach(function(k){var s=document.getElementById(k);if(s)io.observe(s);});})();
});

q.push(function () {
(function(){var tag=document.getElementById('lbTag');if(!tag)return;
document.querySelectorAll('.lb-tg input').forEach(function(i){function a(){tag.querySelectorAll('[data-f="'+i.dataset.f+'"]').forEach(function(f){f.classList.toggle('off',!i.checked);});}i.addEventListener('change',a);a();});
document.querySelectorAll('.lb-seg').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);});
if(b.dataset.code)tag.setAttribute('data-code',b.dataset.code);if(b.dataset.sz){tag.classList.remove('wide','tall');tag.classList.add(b.dataset.sz);}});});})();
});

q.push(function () {
(function(){var ph={};document.querySelectorAll('.ts-ph').forEach(function(p){ph[p.dataset.role]=p;});if(!ph.ctr)return;
var st={S:4,M:8,L:5,XL:2},log=document.getElementById('tsLog'),btns=document.querySelectorAll('.ts-btn'),busy=false;
function paint(p,sz){p.querySelectorAll('[data-s]').forEach(function(b){var v=st[b.dataset.s];if(+b.textContent!==v){b.textContent=v;if(b.dataset.s===sz){b.classList.remove('chg');void b.offsetWidth;b.classList.add('chg');}}});var t=0;for(var k in st)t+=st[k];p.querySelector('.ts-n').textContent=t;}
function sync(p,sz,ms){p.classList.add('wait');p.querySelector('.ts-sync em').textContent='Syncing';setTimeout(function(){paint(p,sz);p.classList.remove('wait');p.querySelector('.ts-sync em').textContent='Up to date';},ms);}
btns.forEach(function(b){b.addEventListener('click',function(){if(busy)return;if(b.dataset.act==='sell'&&st.M<2){log.textContent='Only '+st.M+' × M left. Add stock in the godown first.';return;}busy=true;btns.forEach(function(x){x.disabled=true;});
var sell=b.dataset.act==='sell',sz=sell?'M':'L',src=sell?ph.ctr:ph.gdn,others=sell?[ph.own,ph.gdn]:[ph.own,ph.ctr];
st[sz]+=sell?-2:6;paint(src,sz);var stg=src.parentNode;if(stg.scrollWidth>stg.clientWidth+4)stg.scrollTo({left:src.offsetLeft-16,behavior:'smooth'});
log.textContent=(sell?'Counter 2 sold 2 × M':'Godown added 6 × L')+' · saved with name and time';
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;sync(others[0],sz,rm?0:1400);sync(others[1],sz,rm?0:2100);
setTimeout(function(){busy=false;btns.forEach(function(x){x.disabled=false;});},rm?0:2200);});});})();
});

q.push(function () {
(function(){var q=document.getElementById('hcQ'),m=document.getElementById('hcM');if(!q)return;var bars=document.getElementById('hcBars');
function f(){var h=q.value*m.value*26/60,dd=h/8;document.getElementById('hcQv').textContent=q.value;document.getElementById('hcMv').textContent=m.value;
document.getElementById('hcH').textContent=Math.round(h);document.getElementById('hcD').textContent=dd<1?'less than 1':(Math.round(dd*10)/10).toString().replace(/\.0$/,'');
var n=Math.min(Math.ceil(dd),60),html='';for(var i=0;i<n;i++)html+='<i'+(i===n-1&&dd%1>0&&dd%1<0.5?' class="part"':'')+'></i>';bars.innerHTML=html;}
q.addEventListener('input',f);m.addEventListener('input',f);f();})();
});

q.push(function () {
(function(){var h=document.getElementById('ibHead'),s=document.getElementById('ibSub');if(!h||!('IntersectionObserver' in window))return;var box=h.parentNode;
var M={'try':['Rate on every photo','Free for 14 days'],'for-you':['Made for your trade','Free for 14 days'],'smart':['Photos that fill in','Free for 14 days'],'sizes':['Any size, any set','Free for 14 days'],'control':['Retire the register','Free for 14 days'],'cost':['Let photos answer','Free for 14 days'],'compare':['All of it, one app','Free for 14 days'],'features':['Scan, sell, print tags','Free for 14 days'],'extras':['Speak stock, ring staff','Free for 14 days'],'team':['Whole team, one stock','Free for 14 days'],'labels':['Print price tags','Free for 14 days'],'order-scan':['Snap fair order slips','Free for 14 days'],'alerts':['Know before it runs out','Free for 14 days'],'digest':['Your day on one screen','Free for 14 days'],'backup':['Encrypted backups','Free for 14 days'],'never':['Your data stays yours','Free for 14 days'],'qr-install':['Three taps to start','Free for 14 days'],'faq':['Still unsure? Try it','Free for 14 days']};
var cur='';function set(k){var v=M[k]||['StockGrid','14 days free · Google Play'];if(k===cur)return;cur=k;box.classList.add('swap');setTimeout(function(){h.textContent=v[0];var tr={mfg:'Made for manufacturers',whl:'Made for wholesalers',rtl:'Made for retail shops'}[document.documentElement.getAttribute('data-trade')];s.textContent=/iPhone|iPad|iPod/i.test(navigator.userAgent)?'Android app · 14 days free':(tr?tr+' · 14 days free':v[1]);box.classList.remove('swap');},220);}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)set(e.target.id);});},{rootMargin:'-40% 0px -55% 0px'});
Object.keys(M).forEach(function(k){var el=document.getElementById(k);if(el)io.observe(el);});})();
});

q.push(function () {
(function(){var row=document.querySelector('.fc-row'),fig=document.querySelector('.hero-film');if(!row||!fig)return;var v=fig.querySelector('video'),bs=[].slice.call(row.querySelectorAll('button'));
row.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var lb=fig.querySelector('.hero-film-light');if(lb)lb.click();fig.classList.remove('is-ended');
var go=function(){v.currentTime=+b.dataset.t;v.play().catch(function(){});};if(v.readyState>=1)go();else v.addEventListener('loadedmetadata',go,{once:true});});
var last=null;v.addEventListener('timeupdate',function(){var t=v.currentTime,a=null;bs.forEach(function(b){if(t>=+b.dataset.t-0.05)a=b;});if(a&&t>=+a.dataset.t+3.3)a=null;if(a!==last){bs.forEach(function(b){b.classList.toggle('on',b===a);});if(a&&row.scrollWidth>row.clientWidth)row.scrollTo({left:a.offsetLeft-40,behavior:'smooth'});last=a;}});})();
});

q.push(function () {
(function(){var b=document.getElementById('bkBtn'),f=document.getElementById('bkFlow');if(!b)return;var w=document.getElementById('bkWhen'),file=f.querySelector('.bk-file');
function run(){b.disabled=true;b.textContent='Encrypting and uploading...';f.classList.remove('run');void f.offsetWidth;f.classList.add('run');
setTimeout(function(){var d=new Date();w.textContent='Last backup: today, '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);file.classList.remove('flash');void file.offsetWidth;file.classList.add('flash');b.disabled=false;b.textContent='Back up again';},matchMedia('(prefers-reduced-motion: reduce)').matches?100:1600);}
b.addEventListener('click',run);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();setTimeout(run,500);}},{threshold:0.6});io.observe(f);}})();
});

q.push(function () {
(function(){var q=document.getElementById('fdQ');if(!q)return;var li=[].slice.call(document.querySelectorAll('#fdList li')),none=document.getElementById('fdNone');
q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),n=0;li.forEach(function(l){var ok=!v||l.dataset.k.indexOf(v)>-1;l.hidden=!ok;if(ok)n++;var b=l.querySelector('b'),t=l.dataset.n,i=v?t.indexOf(v):-1;b.innerHTML=i>-1?t.slice(0,i)+'<mark>'+t.slice(i,i+v.length)+'</mark>'+t.slice(i+v.length):t;});none.hidden=n>0;});})();
});

q.push(function () {
(function(){var g=document.getElementById('psGrid'),b=document.getElementById('psBtn');if(!g)return;var s=[].slice.call(g.querySelectorAll('.ps-s'));
b.addEventListener('click',function(){var r0=s.map(function(e){return e.getBoundingClientRect();});var on=!g.classList.contains('split');g.classList.toggle('split',on);b.textContent=on?'Back to the shoot':'Split into designs';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;s.forEach(function(e,i){var r1=e.getBoundingClientRect();var dx=r0[i].left-r1.left,dy=r0[i].top-r1.top,sc=r0[i].width/r1.width;
e.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+sc+')',transformOrigin:'0 0'},{transform:'none',transformOrigin:'0 0'}],{duration:500,easing:'cubic-bezier(.2,.8,.2,1)',delay:i*25});});});})();
});

q.push(function () {
(function(){var mic=document.getElementById('vxMic');if(!mic)return;var demo=mic.parentNode,said=document.getElementById('vxSaid'),line=document.getElementById('vxLine'),busy=false;
mic.addEventListener('click',function(){if(busy)return;busy=true;line.classList.remove('on');demo.classList.add('live');mic.classList.add('live');said.textContent='Listening...';
var w='\u201c5582 pink 24 pieces\u201d',i=0;setTimeout(function t(){said.textContent=w.slice(0,++i);if(i<w.length)setTimeout(t,55);else{demo.classList.remove('live');mic.classList.remove('live');setTimeout(function(){line.classList.add('on');busy=false;},250);}},700);});
var ph=document.getElementById('vxPh'),to=document.getElementById('vxTo');
document.querySelectorAll('.vx-name').forEach(function(b){b.addEventListener('click',function(){to.textContent='to '+b.dataset.n;ph.classList.add('on');if(navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))try{navigator.vibrate([200,100,200]);}catch(e){}});});
document.getElementById('vxSeen').addEventListener('click',function(){ph.classList.remove('on');});})();
});

q.push(function () {
(function(){var b=document.getElementById('smBtn');if(!b)return;var shot=document.getElementById('smShot'),f1=document.getElementById('smDno'),f2=document.getElementById('smCol'),w=document.getElementById('smWarn'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function reset(){f1.innerHTML='&nbsp;';f2.innerHTML='&nbsp;';f1.parentNode.classList.remove('on');f2.parentNode.classList.remove('on');w.classList.remove('on');shot.classList.remove('run','done');}
function run(){reset();b.disabled=true;void shot.offsetWidth;shot.classList.add('run');var t=rm?0:1200;
setTimeout(function(){shot.classList.add('done');f1.textContent='4233';f1.parentNode.classList.add('on');},t);
setTimeout(function(){f2.textContent='Peach';f2.parentNode.classList.add('on');},t+(rm?0:450));
setTimeout(function(){w.classList.add('on');b.disabled=false;b.textContent='Take it again';},t+(rm?0:900));}
b.addEventListener('click',run);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();setTimeout(run,400);}},{threshold:0.5});io.observe(shot);}})();
});

q.push(function () {
(function(){var pill=document.getElementById('cnPill');if(!pill)return;var rail=document.querySelectorAll('.ch-rail a'),list=document.getElementById('cnList'),sheet=document.getElementById('cnSheet'),back=document.getElementById('cnBack'),cur=document.getElementById('cnCur');
var items=[];rail.forEach(function(a,i){var li=document.createElement('li'),b=document.createElement('a');b.href=a.getAttribute('href');b.innerHTML='<small>'+(i+1)+'</small>'+a.querySelector('span').innerHTML;li.appendChild(b);list.appendChild(li);items.push(b);});
function open(){sheet.hidden=false;back.hidden=false;pill.setAttribute('aria-expanded','true');var on=list.querySelector('.on');(on||items[0]).focus({preventScroll:true});}
function close(){sheet.hidden=true;back.hidden=true;pill.setAttribute('aria-expanded','false');}
pill.addEventListener('click',open);back.addEventListener('click',close);list.addEventListener('click',function(e){if(e.target.closest('a'))close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sheet.hidden){close();pill.focus();}});
var tk=false;addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){var f=document.getElementById('qr-install'),fr=f?f.getBoundingClientRect():null;pill.classList.toggle('show',scrollY>innerHeight*0.9&&!(fr&&fr.top<innerHeight&&fr.bottom>0));tk=false;});},{passive:true});
if(!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;items.forEach(function(b){var on=b.getAttribute('href')==='#'+e.target.id;b.classList.toggle('on',on);if(on)cur.textContent=b.textContent.replace(/^\d+/,'');});});},{rootMargin:'-40% 0px -55% 0px'});
items.forEach(function(b){var s=document.querySelector(b.getAttribute('href'));if(s)io.observe(s);});})();
});

q.push(function () {
(function(){var qp=document.getElementById('qp'),bk=document.getElementById('qpBack');if(!qp)return;var desk=matchMedia('(min-width: 1025px) and (pointer: fine)'),last=null;
function isAndroid(){return /Android/i.test(navigator.userAgent);}
function open(t){last=t;qp.hidden=false;bk.hidden=false;document.getElementById('qpX').focus();}
function close(){qp.hidden=true;bk.hidden=true;if(last)last.focus();}
document.addEventListener('click',function(e){var a=e.target.closest('a.nav-cta-btn, a.hero-btn-main, a.hc-cta');if(!a||!desk.matches||isAndroid()||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();open(a);});
document.getElementById('qpX').addEventListener('click',close);bk.addEventListener('click',close);qp.querySelector('.qp-play').addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!qp.hidden)close();});})();
});

q.push(function () {
(function(){var q=document.getElementById('fqQ');if(!q)return;var it=[].slice.call(document.querySelectorAll('.fq-item')),none=document.getElementById('fqNone');
var syn={price:'cost plan pay billing',offline:'internet',print:'printer tag label',printer:'print label tag',backup:'drive restore',staff:'pin employee',whatsapp:'share'};
q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),n=0;var words=v?v.split(/\s+/):[];
it.forEach(function(el){var t=(el.querySelector('summary').textContent+' '+el.querySelector('p').textContent).toLowerCase();var ok=!words.length||words.every(function(w){return t.indexOf(w)>-1||(syn[w]||'').split(' ').some(function(x){return x&&t.indexOf(x)>-1;});});el.hidden=!ok;if(ok)n++;if(words.length&&ok&&n===1)el.open=true;});
none.hidden=n>0;});})();
});

q.push(function () {
(function(){if(!/iPhone|iPad|iPod/i.test(navigator.userAgent)&&!/[?&]ios=1/.test(location.search))return;var n=document.getElementById('iosNote');if(!n)return;
var sub=document.getElementById('ibSub');if(sub)sub.textContent='Android app · 14 days free';var b=document.querySelector('#mobileQuickDock .ib-btn');if(b)b.textContent='Get link';
document.addEventListener('click',function(e){var a=e.target.closest('a[href*="play.google.com/store/apps/details?id=com.stockgrid"]');if(!a||n.contains(a))return;e.preventDefault();n.hidden=false;n.querySelector('.wa').focus();},true);
document.getElementById('iosX').addEventListener('click',function(){n.hidden=true;});})();
});

q.push(function () {
(function(){var p=document.getElementById('cnPill');if(!p||!window.MutationObserver)return;new MutationObserver(function(){document.documentElement.classList.toggle('cn-on',p.classList.contains('show'));}).observe(p,{attributes:true,attributeFilter:['class']});})();
});

q.push(function () {
(function(){var b=document.getElementById('stSave');if(!b)return;
b.addEventListener('click',function(){var ph=document.querySelector('#stPhotoMsg .st-photo'),svg=ph&&ph.querySelector('svg');var col=(document.querySelector('.st-col.on')||{}).dataset||{};
var W=900,H=1125,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#FFFDF8');g.addColorStop(1,'#F5EEDF');x.fillStyle=g;x.fillRect(0,0,W,H);
function finish(){var dno=document.getElementById('stStampDno').textContent,meta=document.getElementById('stStampMeta').textContent,rate=document.getElementById('stStampRate').textContent;
x.fillStyle='rgba(11,15,23,0.9)';var bx=40,by=H-300,bw=460,bh=250;x.beginPath();x.roundRect?x.roundRect(bx,by,bw,bh,28):x.rect(bx,by,bw,bh);x.fill();
x.fillStyle='#fff';x.font='800 84px Outfit, sans-serif';x.fillText(dno,bx+34,by+100);x.fillStyle='#CBD5E1';x.font='700 38px "Plus Jakarta Sans", sans-serif';x.fillText(meta,bx+34,by+158);
x.fillStyle='#FDA4AF';x.font='800 56px Outfit, sans-serif';x.fillText(rate,bx+34,by+222);
x.fillStyle='rgba(11,15,23,0.45)';x.font='700 24px "Plus Jakarta Sans", sans-serif';x.textAlign='right';x.fillText('Stamped with StockGrid · stockgrid.co.in',W-36,H-28);
c.toBlob(function(bl){var name='design-'+dno.replace(/[^A-Za-z0-9-]/g,'')+'.png';var f=window.File?new File([bl],name,{type:'image/png'}):null;
if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Design '+dno}).catch(function(){});}
else{var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}},'image/png');}
var own=ph&&ph.classList.contains('has-own')&&ph.querySelector('.st-userimg');if(own&&own.complete&&own.naturalWidth){var r=Math.max(W/own.naturalWidth,H/own.naturalHeight),w=own.naturalWidth*r,h=own.naturalHeight*r;x.drawImage(own,(W-w)/2,(H-h)/2,w,h);finish();return;}
if(!svg){finish();return;}var cl=svg.cloneNode(true);cl.setAttribute('xmlns','http://www.w3.org/2000/svg');cl.setAttribute('width','640');cl.setAttribute('height','800');
var live=svg.querySelectorAll('*'),cop=cl.querySelectorAll('*');for(var k=0;k<live.length;k++){var st=getComputedStyle(live[k]);if(live[k].getAttribute('class')){cop[k].setAttribute('fill',st.fill);cop[k].setAttribute('stroke',st.stroke);if(st.opacity!=='1')cop[k].setAttribute('opacity',st.opacity);}}var s=new XMLSerializer().serializeToString(cl);
var im=new Image();im.onload=function(){x.drawImage(im,(W-640)/2,40,640,800);finish();};im.onerror=finish;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);});})();
});

q.push(function () {
(function(){var b=document.getElementById('lbSheetBtn'),tag=document.getElementById('lbTag');if(!b||!tag)return;
b.addEventListener('click',function(){var old=document.getElementById('lbSheet');if(old)old.remove();var sh=document.createElement('div');sh.id='lbSheet';
sh.innerHTML='<h1>StockGrid sample tag sheet</h1><p>A sample of the tags StockGrid prints for your designs. Your real sheet uses your own design numbers, sizes and rates.</p><div class="g"></div>';var g=sh.querySelector('.g');
var dn=['4233','4233','4233','4234','4234','4234','2904','2904','2904','5120','5120','5120','4233','4234','2904','5120','4233','4234'],sz=['M','L','XL'];
dn.forEach(function(n,i){var c=tag.cloneNode(true);c.removeAttribute('id');var x=c.querySelector('.lb-dno');if(x)x.textContent=n;var s=c.querySelector('[data-f="size"]');if(s)s.textContent=sz[i%3];g.appendChild(c);});
document.body.appendChild(sh);document.body.classList.add('lb-printing');var done=function(){document.body.classList.remove('lb-printing');sh.remove();removeEventListener('afterprint',done);};addEventListener('afterprint',done);setTimeout(function(){window.print();},50);});})();
});

q.push(function () {
(function(){var t=document.querySelector('#compare table.cx');if(!t)return;var mq=matchMedia('(max-width: 640px)'),moved=false;
function apply(){var want=mq.matches;if(want===moved)return;moved=want;[].forEach.call(t.rows,function(r){var c=r.cells;if(c.length<5)return;if(want)r.insertBefore(c[4],c[1]);else r.appendChild(c[1]);});t.classList.toggle('cx-sgfirst',want);}
apply();mq.addEventListener&&mq.addEventListener('change',apply);})();
});

q.push(function () {
(function(){['.sz-grid','.ts-stage'].forEach(function(sel){var g=document.querySelector(sel);if(!g)return;var kids=[].slice.call(g.children);var dots=document.createElement('div');dots.className='sw-dots';dots.setAttribute('aria-hidden','true');
kids.forEach(function(k,i){var b=document.createElement('button');b.type='button';b.tabIndex=-1;b.addEventListener('click',function(){g.scrollTo({left:k.offsetLeft-g.offsetLeft-(g.clientWidth-k.offsetWidth)/2,behavior:'smooth'});});dots.appendChild(b);});
g.parentNode.insertBefore(dots,g.nextSibling);var bs=dots.children;
function upd(){var sc=g.scrollWidth>g.clientWidth+4;dots.classList.toggle('show',sc);if(!sc)return;var mid=g.scrollLeft+g.clientWidth/2,best=0,bd=1e9;kids.forEach(function(k,i){var c=k.offsetLeft-g.offsetLeft+k.offsetWidth/2,dd=Math.abs(c-mid);if(dd<bd){bd=dd;best=i;}});for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',i===best);}
var t=false;g.addEventListener('scroll',function(){if(t)return;t=true;requestAnimationFrame(function(){upd();t=false;});},{passive:true});addEventListener('resize',upd);
// Measuring makes the browser lay the section out, so wait until it is near, or until everything is laid out (a jump).
var done=false;function first(){if(done)return;done=true;upd();}
if(!document.documentElement.classList.contains('cv')||!('IntersectionObserver' in window))return first();
addEventListener('sg-laid',first,{once:true});new IntersectionObserver(function(es,o){if(es.some(function(e){return e.isIntersecting;})){o.disconnect();first();}},{rootMargin:'600px 0px'}).observe(g);});})();
});

q.push(function () {
(function(){var K='sg_trade',L={mfg:['manufacturers','Made for manufacturers'],whl:['wholesalers','Made for wholesalers'],rtl:['retailers','Made for retail shops']};
function get(){try{return localStorage.getItem(K);}catch(e){return null;}}
function put(k){try{localStorage.setItem(K,k);}catch(e){}}
function apply(k,greet){var v=L[k];if(!v)return;document.documentElement.setAttribute('data-trade',k);
if(greet){var hl=document.querySelector('.hp-long'),hs=document.querySelector('.hp-short');if(hl)hl.textContent='Welcome back · for garment '+v[0];if(hs)hs.textContent='Welcome back · '+v[0];
var t=document.getElementById('sgt-'+k);if(t&&!t.classList.contains('on'))t.click();}
var s=document.getElementById('ibSub');if(s&&!/iPhone|iPad|iPod/i.test(navigator.userAgent))s.textContent=v[1]+' · 14 days free';}
var saved=get();if(saved)apply(saved,true);
document.addEventListener('click',function(e){var t=e.target.closest('.sg-tab');if(!t||!e.isTrusted)return;put(t.dataset.k);apply(t.dataset.k,false);});})();
});

q.push(function () {
(function(){var b=document.getElementById('qpCopy');if(!b)return;b.addEventListener('click',function(){var u='https://stockgrid.co.in/download/';var ok=function(){b.textContent='Link copied ✓';setTimeout(function(){b.textContent='Copy link';},2200);};
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,function(){prompt('Copy this link',u);});else prompt('Copy this link',u);});})();
});

q.push(function () {
(function(){var sh=document.getElementById('cnSheet'),bk=document.getElementById('cnBack'),q=document.getElementById('cnQ'),fl=document.getElementById('cnFaq'),list=document.getElementById('cnList');if(!sh||!q)return;
var faqs=[].map.call(document.querySelectorAll('.fq-item'),function(d){return {el:d,q:d.querySelector('summary').textContent.trim(),t:d.textContent.toLowerCase()};});
function open(){sh.hidden=false;bk.hidden=false;q.value='';filter();setTimeout(function(){q.focus();},30);}
function close(){sh.hidden=true;bk.hidden=true;}
function filter(){var v=q.value.trim().toLowerCase(),words=v?v.split(/\s+/):[];
[].forEach.call(list.children,function(li){var t=li.textContent.toLowerCase(),id=(li.querySelector('a')||{}).getAttribute?li.querySelector('a').getAttribute('href').slice(1):'';var sec=document.getElementById(id);var st=sec?sec.textContent.toLowerCase():'';li.hidden=words.length&&!words.every(function(w){return t.indexOf(w)>-1||st.indexOf(w)>-1;});});
fl.innerHTML='';var n=0;if(words.length)faqs.forEach(function(f){if(n<4&&words.every(function(w){return f.t.indexOf(w)>-1;})){n++;var li=document.createElement('li'),a=document.createElement('a');a.href='#faq';a.innerHTML='<small>Question</small>';a.appendChild(document.createTextNode(f.q));a.addEventListener('click',function(e){e.preventDefault();close();f.el.open=true;f.el.scrollIntoView({behavior:'smooth',block:'center'});});li.appendChild(a);fl.appendChild(li);}});fl.hidden=!n;}
q.addEventListener('input',filter);
q.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=sh.querySelector('#cnFaq a, #cnList li:not([hidden]) a');if(a){e.preventDefault();a.click();}}});
list.addEventListener('click',function(e){if(e.target.closest('a'))close();});
document.getElementById('fqFind').addEventListener('click',open);
document.addEventListener('keydown',function(e){var tag=(document.activeElement||{}).tagName;if(((e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(tag))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))&&sh.hidden){e.preventDefault();open();}});})();
});

q.push(function () {
(function(){var b=document.getElementById("fqFind"),f=document.querySelector(".ft-bottom");if(!b||!f||!("IntersectionObserver" in window))return;new IntersectionObserver(function(es){b.classList.toggle("off",es[0].isIntersecting);}).observe(f);})();
});

q.push(function () {
(function(){var inp=document.getElementById('stOwn'),ph=document.querySelector('#stPhotoMsg .st-photo');if(!inp||!ph)return;
inp.addEventListener('change',function(){var f=inp.files&&inp.files[0];if(!f||!/^image\//.test(f.type))return;var url=URL.createObjectURL(f);var im=ph.querySelector('.st-userimg');if(!im){im=document.createElement('img');im.className='st-userimg';im.alt='Your design photo';ph.insertBefore(im,ph.firstChild);}
if(im.dataset.url)URL.revokeObjectURL(im.dataset.url);im.dataset.url=url;im.src=url;ph.classList.add('has-own');document.getElementById('stPriv').hidden=false;
var lbl=inp.parentNode.querySelector('span');if(lbl)lbl.textContent='Change photo';var send=document.getElementById('stSend');if(send)send.click();});})();
});

q.push(function () {
(function(){var ids=['qp','cnSheet','iosNote'];var sel='a[href],button:not([disabled]),input:not([type=hidden]),[tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown',function(e){if(e.key!=='Tab')return;for(var i=0;i<ids.length;i++){var d=document.getElementById(ids[i]);if(!d||d.hidden)continue;var f=[].filter.call(d.querySelectorAll(sel),function(x){return x.offsetParent!==null;});if(!f.length)return;var a=f[0],z=f[f.length-1];
if(!d.contains(document.activeElement)){e.preventDefault();a.focus();return;}
if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}return;}});})();
});

q.push(function () {
(function(){var ds=['qp','cnSheet','iosNote'].map(function(i){return document.getElementById(i);}).filter(Boolean);if(!window.MutationObserver)return;function upd(){document.documentElement.classList.toggle('dlg-open',ds.some(function(d){return !d.hidden;}));}
ds.forEach(function(d){new MutationObserver(upd).observe(d,{attributes:true,attributeFilter:['hidden']});});})();
});

q.push(function () {
(function(){var st=document.getElementById('lkStock'),mn=document.getElementById('lkMin'),mo=document.getElementById('lkMinOut'),sell=document.getElementById('lkSell'),rs=document.getElementById('lkReset'),list=document.querySelector('.lk-list');if(!st||!list)return;var n=6,fired=false;
function upd(){st.textContent=n;mo.textContent=mn.value;st.classList.toggle('low',n<=+mn.value);sell.disabled=n<=0;}
function alertNow(){var li=document.createElement('li');li.className='lk-n lk-live';li.style.setProperty('--c','#F59E0B');li.innerHTML='<span class="lk-app"><i></i>StockGrid · now</span><b>Low stock</b><span>4233 Blue · size M is down to '+n+(n===1?' piece.':' pieces.')+'</span>';list.insertBefore(li,list.firstChild);document.getElementById('lkSent').hidden=false;while(list.children.length>4)list.removeChild(list.lastChild);}
sell.addEventListener('click',function(){if(n<=0)return;n--;upd();if(n<=+mn.value&&!fired){fired=true;alertNow();}});
rs.addEventListener('click',function(){n=6;fired=false;upd();document.getElementById('lkSent').hidden=true;});
mn.addEventListener('input',function(){upd();if(n<=+mn.value&&!fired){fired=true;alertNow();}});upd();})();
});

q.push(function () {
(function(){var K='sg_resume',t=document.getElementById('rsToast');if(!t||!('IntersectionObserver' in window))return;var skip={'try':1,'for-you':1};
var names={};[].forEach.call(document.querySelectorAll('.ch-rail a'),function(a){names[a.getAttribute('href').slice(1)]=a.textContent.trim();});
function get(){try{return JSON.parse(localStorage.getItem(K)||'null');}catch(e){return null;}}
var prev=get();
if(prev&&!location.hash&&scrollY<50&&!skip[prev.id]&&names[prev.id]&&Date.now()-prev.t<7*864e5){var go=document.getElementById('rsGo');go.textContent=names[prev.id]+' →';go.href='#'+prev.id;t.hidden=false;
var hide=function(){t.hidden=true;};go.addEventListener('click',hide);document.getElementById('rsX').addEventListener('click',function(){hide();try{localStorage.removeItem(K);}catch(e){}});setTimeout(hide,12000);addEventListener('scroll',function sc(){if(scrollY>innerHeight){hide();removeEventListener('scroll',sc);}},{passive:true});}
var last=null;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&e.target.id!==last){last=e.target.id;try{localStorage.setItem(K,JSON.stringify({id:last,t:Date.now()}));}catch(x){}if(!t.hidden&&scrollY>400)t.hidden=true;}});},{rootMargin:'-45% 0px -50% 0px'});
Object.keys(names).forEach(function(id){var s=document.getElementById(id);if(s)io.observe(s);});})();
});

q.push(function () {
(function(){var a=document.getElementById('hcShare'),h=document.getElementById('hcH'),q=document.getElementById('hcQv');if(!a||!h)return;
function upd(){var t='I just worked it out: I spend about '+h.textContent+' hours a month answering "Rate? Size? Colour?" on WhatsApp ('+q.textContent+' questions a day). StockGrid puts the rate and sizes on the photo instead. Try your own number: https://stockgrid.co.in/#cost';a.href='https://wa.me/?text='+encodeURIComponent(t);}
['hcQ','hcM'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('input',function(){setTimeout(upd,0);});});a.addEventListener('pointerdown',upd);a.addEventListener('focus',upd);upd();})();
});

q.push(function () {
(function(){var fig=document.querySelector('.hero-film'),btn=document.querySelector('.hero-watch'),bk=document.getElementById('thBack');if(!fig||!btn||!bk)return;var v=fig.querySelector('video'),ph=null,wide=matchMedia('(min-width: 1025px) and (pointer: fine)');
function open(){if(!wide.matches||fig.classList.contains('theater'))return;ph=document.createElement('div');ph.className='hero-film-ph';ph.style.cssText='display:block;width:'+fig.offsetWidth+'px;height:'+fig.offsetHeight+'px';fig.parentNode.insertBefore(ph,fig);document.body.appendChild(fig);fig.classList.add('theater');bk.hidden=false;document.documentElement.classList.add('dlg-open');document.getElementById('thX').focus({preventScroll:true});}
function close(){if(!fig.classList.contains('theater'))return;fig.classList.remove('theater');bk.hidden=true;document.documentElement.classList.remove('dlg-open');if(ph){ph.parentNode.insertBefore(fig,ph);ph.remove();ph=null;}btn.focus({preventScroll:true});}
btn.addEventListener('click',function(){setTimeout(open,0);});
document.getElementById('thX').addEventListener('click',function(e){e.stopPropagation();close();});bk.addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});v.addEventListener('ended',function(){setTimeout(close,1200);});})();
});

q.push(function () {
(function(){var btn=document.querySelector('.hero-watch'),fig=document.querySelector('.hero-film');if(!btn||!fig)return;var v=fig.querySelector('video'),narrow=matchMedia('(max-width: 1024px)');
btn.addEventListener('click',function(){if(!narrow.matches)return;var fs=v.requestFullscreen||v.webkitRequestFullscreen||v.webkitEnterFullscreen;if(!fs)return;try{var p=fs.call(v);if(p&&p.catch)p.catch(function(){});}catch(e){}});})();
});

q.push(function () {
(function(){var t=document.getElementById('tt'),r=document.getElementById('ttRing');if(!t)return;var tick=false;
function upd(){tick=false;var h=document.documentElement.scrollHeight-innerHeight,p=h>0?scrollY/h:0;t.hidden=scrollY<innerHeight*1.5;r.style.strokeDashoffset=(119.4*(1-p)).toFixed(1);}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});
t.addEventListener('click',function(e){e.preventDefault();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});var h=document.querySelector('h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}});upd();})();
});

q.push(function () {
(function(){var cards=document.querySelectorAll('#sizes .sz-c');if(!cards.length)return;var seed=[[6,12,9,4,2],[8,7,5,3],[4,6,3,2],[10,14,9,6,3],[2,3,2,1],[7,11,8,5]];
cards.forEach(function(c,ci){var chips=c.querySelectorAll('.sz-chips span'),set=/set/i.test(c.querySelector('p').textContent)&&ci!==1;var unit=ci===2?'sets':'pcs';var tot=document.createElement('div');tot.className='sz-tot';c.querySelector('.sz-chips').after(tot);
function sum(){var n=0;chips.forEach(function(x){n+=+x.dataset.n;});tot.innerHTML='<b>'+n+'</b> '+unit+' in stock';}
chips.forEach(function(x,i){var n=(seed[ci]||[])[i]||5;x.dataset.n=n;x.classList.add('sz-t');x.setAttribute('role','button');x.tabIndex=0;var lbl=x.textContent;x.innerHTML=lbl+' <i>'+n+'</i>';
function paint(){var v=+x.dataset.n;x.querySelector('i').textContent=v;x.classList.toggle('low',v>0&&v<=2);x.classList.toggle('out',v===0);x.setAttribute('aria-label',lbl+', '+v+' in stock. Sell one');}
function sell(){var v=+x.dataset.n;if(v>0){x.dataset.n=v-1;}else{x.dataset.n=(seed[ci]||[])[i]||5;}paint();sum();x.classList.add('hit');setTimeout(function(){x.classList.remove('hit');},200);}
x.addEventListener('click',sell);x.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sell();}});paint();});sum();});})();
});

q.push(function () {
(function(){var ph=document.querySelector('.dg-phone');if(!ph)return;var hl=document.createElement('div');hl.className='dg-hl';ph.appendChild(hl);var cos=document.querySelectorAll('.dg-co');var phoneW=matchMedia('(max-width: 900px)');
var tip=document.createElement('p');tip.className='dg-tip';tip.textContent='Tap a line to see it on the screen';var st=document.querySelector('.dg-stage');st.parentNode.insertBefore(tip,st);
var HB=[[36,6],[40,6],[55,19],[13,11],[77,13],[88,8]];function show(c,scroll){var k=[].indexOf.call(cos,c),b=HB[k]||[parseFloat(c.style.getPropertyValue('--y'))||0,11];hl.style.top=(b[0]-b[1]/2)+'%';hl.style.height=b[1]+'%';ph.classList.add('hl-on');cos.forEach(function(x){x.classList.toggle('on',x===c);});if(scroll&&phoneW.matches){var r=ph.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight)ph.scrollIntoView({behavior:'smooth',block:'center'});}}
function hide(){ph.classList.remove('hl-on');cos.forEach(function(x){x.classList.remove('on');});}
cos.forEach(function(c){c.addEventListener('mouseenter',function(){if(!phoneW.matches)show(c);});c.addEventListener('mouseleave',function(){if(!phoneW.matches)hide();});c.addEventListener('click',function(){show(c,true);});});
ph.addEventListener('click',hide);})();
});

q.push(function () {
(function(){var qs=document.querySelectorAll('#fitQs .fit-q');if(!qs.length)return;var a=[],st=document.getElementById('fitStep'),bar=document.getElementById('fitBar'),res=document.getElementById('fitRes');
function go(i){qs.forEach(function(q,k){q.hidden=k!==i;});st.textContent=i<3?'Question '+(i+1)+' of 3':'Your first day';bar.style.width=(i/3*100)+'%';}
function done(){qs.forEach(function(q){q.hidden=true;});st.textContent='Your first day';bar.style.width='100%';var t=document.getElementById('fitTitle'),s=document.getElementById('fitSub'),ol=document.getElementById('fitPlan'),p=[];
if(a[0]==='o'){t.textContent='Probably not, honestly.';s.textContent='StockGrid is built for garment businesses: designs, colours and sizes. If you sell something else, it may still work, but it was not made for you.';p=['Look through the questions below first','If your goods come in sizes and colours, try it free for 14 days'];}
else{t.textContent=a[1]==='w'?'Yes. This is exactly what it is for.':'Yes, it fits your shop.';s.textContent='Here is what to do on day one of your free trial:';
p.push('Add 5 of your best designs with a photo for each colour and the sizes you keep');
if(a[1]==='w')p.push('Next time a buyer asks “Rate? Size?”, share the photo: rate and sizes are already on it');else p.push('Sell from the app at the counter and watch stock drop size by size');
if(a[2]==='t')p.push('Give each staff phone its own Staff PIN, so every entry shows who made it');else p.push('Set a minimum on your fast sellers, so your phone warns you before you run out');}
ol.innerHTML='';p.forEach(function(x){var li=document.createElement('li');li.textContent=x;ol.appendChild(li);});res.hidden=false;var w=document.getElementById('fitWa');w.href='https://wa.me/?text='+encodeURIComponent('My StockGrid day-one plan:\n'+p.map(function(x,k){return (k+1)+'. '+x;}).join('\n')+'\nStart the 14-day free trial: https://play.google.com/store/apps/details?id=com.stockgrid.android');w.hidden=a[0]==='o';}
qs.forEach(function(q,i){q.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){a[i]=b.dataset.v;if(i===0&&b.dataset.v==='o'){done();return;}if(i<2){go(i+1);var n=qs[i+1].querySelector('button');n&&n.focus({preventScroll:true});}else done();});});});
document.getElementById('fitAgain').addEventListener('click',function(){a=[];res.hidden=true;go(0);});go(0);})();
});

q.push(function () {
(function(){var x=document.getElementById('xi');if(!x)return;var desk=matchMedia('(min-width: 1025px) and (pointer: fine)'),t0=Date.now(),K='sg_xi';
function seen(){try{return sessionStorage.getItem(K);}catch(e){return 1;}}
document.addEventListener('mouseout',function(e){if(e.relatedTarget||e.clientY>8||!desk.matches||/Android/i.test(navigator.userAgent)||seen()||Date.now()-t0<15000)return;if(document.documentElement.classList.contains('dlg-open'))return;try{sessionStorage.setItem(K,'1');}catch(z){}x.hidden=false;setTimeout(function(){x.hidden=true;},20000);});
document.getElementById('xiX').addEventListener('click',function(){x.hidden=true;});document.addEventListener('keydown',function(e){if(e.key==='Escape')x.hidden=true;});})();
});

q.push(function () {
(function(){var rows=document.getElementById('bkRows');if(!rows)return;var D=[['4233','Pink','#F472B6',14],['2904','Peach','#FDA481',6],['5120','Cream','#F5E6C8',9],['4233','Blue','#60A5FA',0]],bk=[0,0,0,0];var plan=document.getElementById('bkPlan'),empty=document.getElementById('bkEmpty');
function draw(){plan.innerHTML='';var any=false;D.forEach(function(x,i){var r=rows.children[i],sh=Math.max(0,bk[i]-x[3]);r.querySelector('.bkd').textContent=bk[i];var s=r.querySelector('.sh');s.textContent=sh;s.classList.toggle('on',sh>0);
if(sh>0){any=true;var li=document.createElement('li');li.innerHTML='<span>'+x[0]+' '+x[1]+'</span><em>make '+sh+' pcs</em>';plan.appendChild(li);}});empty.hidden=any;}
D.forEach(function(x,i){var r=document.createElement('div');r.className='bk-r';r.innerHTML='<b><i style="--c:'+x[2]+'"></i>'+x[0]+' <small>'+x[1]+'</small></b><span>'+x[3]+'</span><span class="bkd">0</span><span class="sh">0</span><button type="button" aria-label="Book 6 pieces of '+x[0]+' '+x[1]+'">Book 6</button>';
r.querySelector('button').addEventListener('click',function(){bk[i]+=6;draw();var b=r.querySelector('.bkd');b.classList.add('flash');setTimeout(function(){b.classList.remove('flash');},400);});rows.appendChild(r);});
document.getElementById('bkReset').addEventListener('click',function(){bk=[0,0,0,0];draw();});window.sgBook=function(add){add.forEach(function(n,i){bk[i]+=n;});draw();[].forEach.call(rows.children,function(r,i){if(add[i]){var b=r.querySelector('.bkd');b.classList.add('flash');setTimeout(function(){b.classList.remove('flash');},900);}});};draw();})();
});

q.push(function () {
(function(){var its=document.querySelectorAll('.fq-item');if(!its.length)return;function slug(t){return 'q-'+t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);}
its.forEach(function(it){var q=it.querySelector('summary span').textContent.trim(),a=it.querySelector('p'),id=slug(q);it.id=id;var url='https://stockgrid.co.in/#'+id;
var bar=document.createElement('div');bar.className='fq-sh';var wa=document.createElement('a');wa.className='wa';wa.target='_blank';wa.rel='noopener noreferrer';wa.textContent='Send on WhatsApp';wa.href='https://wa.me/?text='+encodeURIComponent(q+'\n'+a.textContent.trim()+'\n'+url);
var cp=document.createElement('button');cp.type='button';cp.textContent='Copy link';cp.addEventListener('click',function(){var done=function(){cp.textContent='Link copied';setTimeout(function(){cp.textContent='Copy link';},1600);};if(navigator.clipboard)navigator.clipboard.writeText(url).then(done,function(){prompt('Copy this link',url);});else prompt('Copy this link',url);});
bar.appendChild(wa);bar.appendChild(cp);a.after(bar);});
function fromHash(){var h=location.hash.slice(1);if(!/^q-/.test(h))return;var it=document.getElementById(h);if(!it)return;it.open=true;it.classList.add('hit');setTimeout(function(){it.scrollIntoView({block:'center'});},50);setTimeout(function(){it.classList.remove('hit');},2500);}
addEventListener('hashchange',fromHash);fromHash();})();
});

q.push(function () {
(function(){var go=document.getElementById('tourGo'),bar=document.getElementById('tourBar');if(!go||!bar)return;var T=document.getElementById('tourT'),P=document.getElementById('tourP'),i=-1,tm=[],spot=null,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function q(s){return document.querySelector(s);}function clk(s){var e=q(s);if(e)e.click();return e;}
function at(ms,f){tm.push(setTimeout(f,ms));}
function mark(e){if(spot)spot.classList.remove('tour-spot');spot=e;if(e)e.classList.add('tour-spot');}
function view(s){window.sgLay&&sgLay();var e=q(s);if(!e)return;var r=e.getBoundingClientRect();scrollTo({top:r.top+scrollY-(innerHeight-r.height)/2+30,behavior:still?'instant':'smooth'});}
var S=[
['#try .st-col','A buyer asks \u201cRate? Size?\u201d. Pick a colour: the photo carries the design number, rate and sizes.',function(){view('#try');var c=document.querySelectorAll('#try .st-col');at(900,function(){c[1]&&c[1].click();mark(c[1]);});at(1900,function(){c[3]&&c[3].click();mark(c[3]);});at(2900,function(){var s=clk('#stSend');mark(s);});}],
['#sizes .sz-grid','Sell from your phone: every size keeps its own live count.',function(){view('#sizes .sz-grid');var t=document.querySelectorAll('#sizes .sz-t');[1,1,4].forEach(function(k,j){at(900+j*700,function(){t[k]&&t[k].click();mark(t[k]);});});}],
['#bookings .bk-stage','Take orders at the fair. Short pieces go straight to the Production Plan.',function(){view('#bookings .bk-stage');var b=document.querySelectorAll('.bk-r button');at(900,function(){b[1]&&b[1].click();mark(b[1]);});at(1700,function(){b[1]&&b[1].click();});at(2500,function(){b[3]&&b[3].click();mark(b[3]);});at(3300,function(){mark(q('.bk-plan'));});}],
['#alerts .lk-try','Set a minimum and your phone warns you before the buyer does.',function(){view('#alerts');at(900,function(){var s=q('#lkSell');mark(s);[0,1,2].forEach(function(j){at(j*600,function(){s&&s.click();});});});}],
['#fit .fit-card','That is StockGrid. Three taps tell you if it fits your shop.',function(){view('#fit .fit-card');at(800,function(){mark(q('#fit .fit-card'));});}]];
function step(n){tm.forEach(clearTimeout);tm=[];if(n>=S.length){stop();return;}i=n;T.textContent=(n+1)+'/'+S.length+' \u00b7 '+S[n][1];P.style.width=((n+1)/S.length*100)+'%';document.getElementById('tourNext').textContent=n===S.length-1?'Done':'Next';S[n][2]();at(still?9000:6500,function(){step(i+1);});}
function stop(){tm.forEach(clearTimeout);tm=[];mark(null);bar.hidden=true;i=-1;}
go.addEventListener('click',function(){var rt=document.getElementById('rsToast');if(rt)rt.hidden=true;document.querySelectorAll('[data-reveal]').forEach(function(e){e.classList.add('in');});bar.hidden=false;step(0);});
document.getElementById('tourNext').addEventListener('click',function(){step(i+1);});if(/[?&]tour=1/.test(location.search))setTimeout(function(){go.click();},1200);document.getElementById('tourStop').addEventListener('click',stop);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!bar.hidden)stop();});
addEventListener('wheel',function(){if(!bar.hidden&&i>=0){tm.forEach(clearTimeout);tm=[];}},{passive:true});addEventListener('touchstart',function(e){if(!bar.hidden&&!bar.contains(e.target)){tm.forEach(clearTimeout);tm=[];}},{passive:true});})();
});

q.push(function () {
(function(){var p=document.querySelector('.cx-pick'),t=document.querySelector('#compare table.cx');if(!p||!t)return;t.setAttribute('data-k','3');
p.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.classList.contains('on'));b.addEventListener('click',function(){p.querySelectorAll('button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});t.setAttribute('data-k',b.dataset.k);});});})();
});

q.push(function () {
(function(){var s=document.getElementById('osSave');if(!s)return;s.addEventListener('click',function(){if(!window.sgBook)return;window.sgBook([10,10,12,6]);s.disabled=true;s.textContent='Saved to Bookings \u2713';var t=document.querySelector('#bookings .bk-stage');if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});setTimeout(function(){s.disabled=false;s.innerHTML='Save to Bookings &darr;';},5000);});})();
});

q.push(function () {
(function(){var P=document.getElementById('dmPill');if(!P)return;var M={'Photo stamp':'#stSend, #try .st-col','Size stock':'#sizes .sz-t','Price tags':'#labels input, #labels .lb-seg button','Team phones':'#team button','Bookings':'.bk-r button, #osSave','Low-stock alert':'#lkSell','Daily digest':'.dg-co','Quick sum':'#hcQ, #hcM'};
var keys=Object.keys(M),N=keys.length,K='sg_demos',got={},tm;try{got=JSON.parse(sessionStorage.getItem(K)||'{}');}catch(e){}
var dots=document.getElementById('dmDots');keys.forEach(function(){dots.appendChild(document.createElement('i'));});
function show(name){var n=Object.keys(got).length;[].forEach.call(dots.children,function(x,i){x.classList.toggle('on',i<n);});var go=document.getElementById('dmGo');
document.getElementById('dmTxt').textContent=n>=4?'You have tried '+n+' of '+N+' demos.':'\u2713 '+name+' \u00b7 '+n+' of '+N+' demos tried';go.hidden=n<4;
var tb=document.getElementById('tourBar');if(tb&&!tb.hidden)return;P.hidden=false;clearTimeout(tm);tm=setTimeout(function(){P.hidden=true;},n>=4?6000:2600);}
document.addEventListener('pointerdown',function(e){if(!e.isTrusted)return;for(var i=0;i<N;i++){if(e.target.closest&&e.target.closest(M[keys[i]])){if(got[keys[i]])return;got[keys[i]]=1;try{sessionStorage.setItem(K,JSON.stringify(got));}catch(z){}show(keys[i]);return;}}},true);})();
});

q.push(function () {
(function(){var T='StockGrid: stock register and photo catalog app for garment businesses. Rate and sizes go on the photo you share, stock stays live on every phone. 14 days free on Google Play.',U='https://stockgrid.co.in/';
document.querySelectorAll('[data-tell]').forEach(function(b){b.addEventListener('click',function(){if(navigator.share&&/Android|iPhone|iPad/i.test(navigator.userAgent)){navigator.share({title:'StockGrid',text:T,url:U}).catch(function(){});}else{window.open('https://wa.me/?text='+encodeURIComponent(T+' '+U),'_blank','noopener');}});});})();
});

q.push(function () {
(function(){var i=document.getElementById('lbShop'),f=document.querySelector('#lbTag [data-f="shop"]');if(!i||!f)return;i.addEventListener('input',function(){var v=i.value.trim();f.textContent=v?v.toUpperCase():'YOUR SHOP';});})();
});

q.push(function () {
(function(){[['#bkPlan','polite'],['#lkStock','polite'],['#hcH','polite']].forEach(function(x){var e=document.querySelector(x[0]);if(e)e.setAttribute('aria-live',x[1]);});
document.querySelectorAll('#sizes .sz-tot').forEach(function(e){e.setAttribute('aria-live','polite');});
var bs=document.querySelector('.bk-board');if(bs)bs.setAttribute('aria-label','Bookings board: ready, booked and short pieces per design');
var lk=document.querySelector('.lk-list');if(lk){lk.setAttribute('aria-live','polite');lk.setAttribute('aria-label','Lock screen notifications');}})();
});

function run() {
  var until = performance.now() + 8;
  while (q.length && performance.now() < until) {
    try { q.shift()(); } catch (e) { console.error(e); }
  }
  if (q.length) setTimeout(run, 0);
}
// Let the first screen paint before any of this runs.
if (document.hidden) run(); else requestAnimationFrame(function () { setTimeout(run, 0); });
})();
