(function(){
var D=document,$=function(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))};
var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* WhatsApp: cada botão com a própria mensagem */
$('[data-zap]').forEach(function(a){a.href='https://wa.me/'+KS.whatsapp+'?text='+encodeURIComponent(a.dataset.zap);a.target='_blank';a.rel='noopener'});
/* entrada dos blocos */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
$('.s,.ass').forEach(function(e){io.observe(e)});
/* antes e depois */
$('.comp').forEach(function(c){
  var r=c.querySelector('input'),tocou=0;
  function pos(v){c.style.setProperty('--x',v+'%')}
  c.pos=pos;r.addEventListener('input',function(){tocou=1;pos(r.value)});
  function mostra(){if(calmo||tocou)return;var t0=performance.now();(function f(t){if(tocou)return;var p=Math.min(1,(t-t0)/2400),v=50+Math.sin(p*Math.PI*2)*34*(1-p*.25);pos(v);r.value=v;if(p<1)requestAnimationFrame(f)})(t0)}
  c.mostra=function(){tocou=0;mostra()};
  new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();mostra()}},{threshold:.55}).observe(c)
});
/* vídeos: tocam quando aparecem; se o aparelho bloquear, tocam no primeiro toque */
$('video[autoplay]').forEach(function(v){
  v.muted=true;v.defaultMuted=true;var vis=false;
  function toca(){if(vis&&v.paused){var p=v.play();p&&p.catch(function(){})}}
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;vis?toca():v.pause()},{threshold:.05}).observe(v);
  ['canplay','loadeddata'].forEach(function(n){v.addEventListener(n,toca)});
  ['touchstart','click','scroll'].forEach(function(n){addEventListener(n,toca,{passive:true})});
  D.addEventListener('visibilitychange',function(){D.hidden||toca()})
});
/* aberto agora, no fuso de São Paulo */
$('[data-aberto]').forEach(function(e){
  try{var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
  var dia={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[p.weekday],h=+p.hour+p.minute/60,j=KS.horario[dia],n=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],t;
  if(j&&h>=j[0]&&h<j[1])t='Aberta agora, até as '+j[1]+'h';
  else if(j&&h<j[0])t='Abre hoje às '+j[0]+'h';
  else for(var k=1;k<8;k++){var q=(dia+k)%7;if(KS.horario[q]){t='Abre '+(k==1?'amanhã':(q==6?'no ':'na ')+n[q])+' às '+KS.horario[q][0]+'h';break}}
  e.textContent=t;e.hidden=false}catch(x){}
});
/* pincel da abertura */
var cv=D.getElementById('pintura');
if(cv){
  var box=cv.parentNode,x=cv.getContext('2d'),A=box.querySelector('.a'),B=box.querySelector('.b'),W,H,msk=D.createElement('canvas'),mx=msk.getContext('2d'),tmp=D.createElement('canvas'),tx=tmp.getContext('2d'),pin=D.getElementById('pincel'),bt=$('[data-ver]'),ult=null,anim=0,sujo=1;
  var dab=D.createElement('canvas');dab.width=dab.height=200;(function(){var d=dab.getContext('2d'),g=d.createRadialGradient(100,100,10,100,100,100);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.45,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=g;d.fillRect(0,0,200,200)})();
  function monta(){var k=Math.min(devicePixelRatio||1,2),w=Math.min(1400,Math.round(box.clientWidth*k)),h=Math.round(w*A.naturalHeight/A.naturalWidth),velho=W?msk:null,c;
    if(w==W)return;if(velho){c=D.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(msk,0,0)}
    W=w;H=h;[cv,msk,tmp].forEach(function(e){e.width=W;e.height=H});if(c)mx.drawImage(c,0,0,W,H);sujo=1}
  function dese(){if(!sujo)return;sujo=0;x.drawImage(A,0,0,W,H);tx.globalCompositeOperation='source-over';tx.clearRect(0,0,W,H);tx.drawImage(msk,0,0);tx.globalCompositeOperation='source-in';tx.drawImage(B,0,0,W,H);x.drawImage(tmp,0,0)}
  function toque(px,py,r){if(ult){var dx=px-ult[0],dy=py-ult[1],n=Math.ceil(Math.hypot(dx,dy)/(r*.18))||1;for(var i=1;i<=n;i++)mx.drawImage(dab,ult[0]+dx*i/n-r,ult[1]+dy*i/n-r,r*2,r*2)}else mx.drawImage(dab,px-r,py-r,r*2,r*2);ult=[px,py];sujo=1}
  function poe(px,py,v){pin.style.transform='translate('+px/W*100*box.clientWidth/100+'px,'+py/H*100*box.clientHeight/100+'px)';pin.style.opacity=v}
  function marca(q){bt.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.ver==q)})}
  function auto(todo,fim){var id=++anim,t0=performance.now(),T=todo?1500:2600;ult=null;(function f(t){if(id!=anim)return;var p=Math.min(1,Math.max(0,(t-t0)/T)),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,px,py,r;
      if(todo){px=W*(.5+Math.sin(e*Math.PI*7)*.5);py=H*e*1.05;r=W*.24}
      else{var ida=e<.55?e/.55:1-(e-.55)/.45;px=W*(.27+ida*.45);py=H*(.678+Math.sin(ida*Math.PI)*(e<.55?.035:.085)-.012);r=W*(e<.55?.095:.11)}
      toque(px,py,r);dese();poe(px,py,p<1?1:0);if(p<1)requestAnimationFrame(f);else{ult=null;if(todo){mx.fillStyle='#000';mx.fillRect(0,0,W,H);sujo=1;dese()}fim&&fim()}})(t0)}
  function comeca(){monta();dese();box.classList.add('ok');if(calmo){mx.fillRect(0,0,W,H);sujo=1;dese();marca('depois');return}setTimeout(function(){auto(0,function(){marca('')})},900)}
  var carrega=function(i){return i.complete&&i.naturalWidth?Promise.resolve():new Promise(function(r){i.onload=i.onerror=r})};
  Promise.all([carrega(A),carrega(B)]).then(comeca);
  addEventListener('resize',function(){if(W){monta();dese()}});
  function pt(e){var b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]}
  box.addEventListener('pointermove',function(e){if(!W)return;var p=pt(e);anim++;toque(p[0],p[1],W*.105);poe(p[0],p[1],1);marca('');dese()});
  box.addEventListener('pointerdown',function(){ult=null});
  ['pointerleave','pointerup','pointercancel'].forEach(function(n){box.addEventListener(n,function(){ult=null;pin.style.opacity=0})});
  bt.forEach(function(b){b.onclick=function(){if(!W)return;marca(b.dataset.ver);if(b.dataset.ver=='antes'){anim++;ult=null;poe(0,0,0);mx.clearRect(0,0,W,H);sujo=1;dese()}else calmo?(mx.fillRect(0,0,W,H),sujo=1,dese()):auto(1)}});
}
/* galeria de casos */
var g=D.getElementById('caso');
if(g){var ims=$('img',g),tb=$('[data-caso]');tb.forEach(function(b){b.onclick=function(){tb.forEach(function(o){o.setAttribute('aria-pressed',o==b)});var n=b.dataset.caso;ims[0].src='../img/caso'+n+'-antes.webp';ims[1].src='../img/caso'+n+'-depois.webp';ims[0].alt='Antes, caso '+n;ims[1].alt='Depois, caso '+n;Promise.all(ims.map(function(i){return i.decode().catch(function(){})})).then(g.mostra)}})}
/* lupa do detalhe */
var lp=D.getElementById('lupa');
if(lp){var im=lp.querySelector('img'),ps=$('[data-foco]'),at=0,man=0,v=0;
  function foco(n){at=n;ps.forEach(function(p,k){p.setAttribute('aria-pressed',k==n)});var f=ps[n].dataset.foco.split(' ');im.style.transformOrigin=f[0]+'% '+f[1]+'%';im.style.transform='scale('+f[2]+')'}
  ps.forEach(function(p,k){p.onclick=function(){man=1;foco(k)}});foco(0);
  new IntersectionObserver(function(e){v=e[0].isIntersecting},{threshold:.4}).observe(lp);
  if(!calmo)setInterval(function(){if(v&&!man)foco((at+1)%ps.length)},4200)}
/* botões redondos: WhatsApp depois da abertura e até o fim; voltar ao topo no trecho final */
var z=D.querySelector('.zap'),up=D.querySelector('.topo-b'),ini=D.querySelector('.hero,.bts');
if(z&&up&&ini){var flu=function(){var y=scrollY,fim=D.documentElement.scrollHeight-innerHeight;z.classList.toggle('v',ini.getBoundingClientRect().bottom<80||y>fim-4);up.classList.toggle('v',y>200&&y>fim-innerHeight*.9)};
  addEventListener('scroll',flu,{passive:true});addEventListener('resize',flu);flu();
  up.onclick=function(){scrollTo({top:0,behavior:calmo?'auto':'smooth'})}}
/* setas da galeria de rostos */
var gl=D.getElementById('rostos');if(gl)$('[data-ir]').forEach(function(b){b.onclick=function(){gl.scrollBy({left:gl.clientWidth*.7*b.dataset.ir,behavior:'smooth'})}});
})();
