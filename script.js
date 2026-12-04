(function(){
'use strict';
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var I='assets/images/';

/* ===== EDIT YOUR CONTENT HERE ===== */
var ROLES=['Web Developer','App Developer','Digital Creator','Technology Enthusiast'];
var SKILLS=[
 {t:'Web Development',i:'🌐',s:['Website Development','Responsive Web Design','Frontend Development']},
 {t:'App Development',i:'📱',s:['Application Development','UI/UX Concepts','Mobile-Friendly Interfaces']},
 {t:'Cloud & Networking',i:'☁️',s:['Cloud Networking','Network Architecture','Cloud Infrastructure','Network Security']},
 {t:'Artificial Intelligence',i:'🤖',s:['AI Tools','AI Workflows','Machine Learning Concepts','Practical AI Implementation']}];
/* Certificates: add a new line + image file in assets/images/certificates/ */
var CERTS=[
 {img:'certificate-1.jpg',t:'Professional Cloud Network Engineer',d:'Training: Cloud Networking, Network Architecture, Cloud Infrastructure, Network Security · 12 Feb 2025'},
 {img:'certificate-2.jpg',t:'Advanced Training in AI & Machine Learning',d:'Practical implementation · 12 Feb 2026'},
 {img:'certificate-3.jpg',t:'AI Learning and Workflows Understanding',d:'Deloitte Global Academy, specialised training programme · 14 Jun 2025'},
 {img:'certificate-4.jpg',t:'Professional Training in AI with Tools Learning',d:'Practical applications of modern AI tools and automation · 15 Apr 2026'},
 {img:'certificate-5.jpg',t:'AI with Tools Learning – Recognition',d:'Applying AI tools and optimising workflows · 20 Apr 2026'},
 {img:'certificate-6.jpg',t:'National Essay Writing Contest – First Place',d:'Certificate of Achievement, Borcelle Academy · 30 Oct 2024'},
 {img:'certificate-7.jpg',t:'Certificate of Appreciation – Team Management',d:'Global Enterprises · 26 Oct 2023'}];
var AWARDS=[
 {img:'award-1.jpg',c:'Receiving the award from a Virohan Paramedical Institute representative, framed recognition in hand.'},
 {img:'award-2.jpg',c:'Award presentation moment with the framed recognition from Virohan Paramedical Institute.'}];
/* Projects: add a new {…} object. feat:true makes it a large card */
var PROJECTS=[
 {feat:1,img:'calories-calculator.jpg',t:'Calories Calculator',st:'Live Project',d:'A personal web project designed to provide calorie-related calculations through an easy-to-use interface.',tags:['Web Project','Calculator','Live'],url:'https://copilothub-bro.github.io/CALORIES-CALCULATOR-/index.html'},
 {img:'project-1.jpg',t:'Client Website 1',st:'Delivered',d:'Edit this: describe a website you delivered to a client.',tags:['Website','Client Work']},
 {img:'project-2.jpg',t:'Client Website 2',st:'Delivered',d:'Edit this: describe a website you delivered to a client.',tags:['Website','Client Work']},
 {img:'project-3.jpg',t:'Client Website 3',st:'Delivered',d:'Edit this: describe a website you delivered to a client.',tags:['Website','Client Work']},
 {future:1,t:'Future Digital Projects',st:'Coming Soon',d:'Upcoming website and app development projects.'}];
/* Reviews: replace the placeholder with REAL feedback only */
var REVIEWS=[{name:'Customer Name',text:'Customer Review – Add Real Feedback Here',project:'Project reference (optional)',ph:1}];
var TL=[['Oct 2024','National Essay Writing Contest – First Place'],['Feb 2025','Professional Cloud Network Engineer training'],['Jun 2025','Deloitte AI Learning & Workflows programme'],['Feb 2026','Advanced AI & Machine Learning training'],['Apr 2026','AI with Tools Learning training']];
var VIS=[['🌐','Building professional websites.'],['📱','Developing useful mobile applications.'],['🧠','Creating AI-powered digital products.'],['📚','Learning advanced technologies.'],['🚀','Growing a digital development business.'],['⭐','Building a strong professional identity.']];
/* ================================== */

function ph(img){img.onerror=null;img.style.background='linear-gradient(135deg,#1b1b3a,#3a2a6a)';img.removeAttribute('src')}
function fig(src,t,d,cls){return '<figure class="card fig rv" tabindex="0" data-src="'+src+'" data-cap="'+t+(d?' – '+d:'')+'"><div class="z"><img loading="lazy" src="'+src+'" alt="'+t+'"></div><h4>'+t+'</h4>'+(d?'<p>'+d+'</p>':'')+'</figure>'}

$('#skillGrid').innerHTML=SKILLS.map(function(s){return '<div class="card rv"><div class="ico">'+s.i+'</div><h3>'+s.t+'</h3><ul>'+s.s.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>'}).join('');
$('#certGrid').innerHTML=CERTS.map(function(c){return fig(I+'certificates/'+c.img,c.t,c.d)}).join('');
$('#awardGrid').innerHTML=AWARDS.map(function(a,i){return fig(I+'awards/'+a.img,'Best Lead Generation in Sales – Photo '+(i+1),a.c)}).join('');
$('#visGrid').innerHTML=VIS.map(function(v){return '<div class="card rv"><div class="ico">'+v[0]+'</div><p>'+v[1]+'</p></div>'}).join('');
$('#tl').innerHTML=TL.map(function(t){return '<li class="rv"><small>'+t[0]+'</small><br>'+t[1]+'</li>'}).join('');
$('#stats').innerHTML=[[CERTS.length,'Certificates'],[AWARDS.length>0?1:0,'Sales Award'],[PROJECTS.filter(function(p){return p.url}).length,'Live Project']].map(function(s){return '<div><b data-n="'+s[0]+'">0</b><span>'+s[1]+'</span></div>'}).join('');
$('#projGrid').innerHTML=PROJECTS.map(function(p){
 if(p.future)return '<div class="card future rv"><div><div class="ico">🚀</div><span class="live soon">'+p.st+'</span><h3 style="margin-top:12px">'+p.t+'</h3><p class="mu">'+p.d+'</p></div></div>';
 return '<article class="card proj rv'+(p.feat?' feat':'')+'"><div class="z"><img loading="lazy" src="'+I+'projects/'+p.img+'" alt="Preview of '+p.t+'"></div><div class="pb"><span class="live'+(p.url?'':' soon')+'">'+p.st+'</span><h3>'+p.t+'</h3><p class="mu">'+p.d+'</p><div class="tags">'+p.tags.map(function(t){return '<span>'+t+'</span>'}).join('')+'</div>'+(p.url?'<a class="btn glow" style="margin-top:12px" href="'+p.url+'" target="_blank" rel="noopener noreferrer">VISIT LIVE WEBSITE ↗</a>':'')+'</div></article>'}).join('');
$$('img[src*="assets/"]').forEach(function(im){im.onerror=function(){ph(im)}});

/* reviews carousel */
var ri=0,rt;function showRev(){var r=REVIEWS[ri];$('#rev').innerHTML='<div class="card rv2"><p>“'+r.text+'”</p><b>'+r.name+'</b><small>'+(r.project||'')+'</small></div>'}
function go(d){ri=(ri+d+REVIEWS.length)%REVIEWS.length;showRev()}
showRev();$('#prev').onclick=function(){go(-1)};$('#next').onclick=function(){go(1)};
if(REVIEWS.every(function(r){return r.ph}))$('#revNote').textContent='Real client feedback will be added here.';
if(REVIEWS.length>1&&!RM)rt=setInterval(function(){go(1)},6000);
else if(REVIEWS.length<2)$('#prev').style.visibility=$('#next').style.visibility='hidden';

/* lightbox */
var lb=$('#lb');function openLb(s,c){$('#lb img').src=s;$('#lb img').alt=c;$('#lb p').textContent=c;lb.hidden=false;document.body.style.overflow='hidden'}
function closeLb(){lb.hidden=true;document.body.style.overflow=''}
document.addEventListener('click',function(e){var f=e.target.closest&&e.target.closest('.fig');if(f)openLb(f.dataset.src,f.dataset.cap);else if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb();if(e.key==='Enter'&&document.activeElement.classList.contains('fig'))document.activeElement.click()});
$('#lbx').onclick=closeLb;

/* nav */
var burger=$('#burger'),menu=$('#menu');
burger.onclick=function(){var o=burger.classList.toggle('open');menu.classList.toggle('open',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')};
$$('#menu a').forEach(function(a){a.onclick=function(){burger.classList.remove('open');menu.classList.remove('open')}});
window.addEventListener('scroll',function(){$('#nav').classList.toggle('sc',scrollY>40);$('#top').classList.toggle('show',scrollY>600)},{passive:true});
$('#top').onclick=function(){scrollTo({top:0,behavior:RM?'auto':'smooth'})};

/* reveal, active link, counters */
function count(el){var n=+el.dataset.n,i=0;if(RM||!n){el.textContent=n;return}var t=setInterval(function(){i++;el.textContent=i;if(i>=n)clearInterval(t)},120)}
if('IntersectionObserver' in window){
 var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');$$('b[data-n]').forEach(function(b){if(e.target.contains(b)&&!b.done){b.done=1;count(b)}});ro.unobserve(e.target)}})},{threshold:.12});
 $$('.rv').forEach(function(el){ro.observe(el)});
 var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)$$('#menu a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
 $$('section[id]').forEach(function(s){so.observe(s)});
}else{$$('.rv').forEach(function(el){el.classList.add('in')});$$('b[data-n]').forEach(function(b){b.textContent=b.dataset.n})}

/* typing */
var te=$('#typed'),ti=0,ci=0,del=false;
function type(){var w=ROLES[ti];ci+=del?-1:1;te.textContent=w.slice(0,ci);var d=del?45:90;if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;ti=(ti+1)%ROLES.length;d=300}setTimeout(type,d)}
if(RM)te.textContent=ROLES[0];else type();

/* particles */
var cv=$('#fx');if(cv&&!RM&&cv.getContext){var x=cv.getContext('2d'),P=[],W,H;
 function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}rs();addEventListener('resize',rs);
 for(var k=0;k<40;k++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.4,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3});
 (function loop(){x.clearRect(0,0,W,H);x.fillStyle='rgba(120,200,255,.6)';P.forEach(function(p){p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill()});requestAnimationFrame(loop)})()}

/* contact form: mailto */
$('#cf').addEventListener('submit',function(e){e.preventDefault();
 var b='Name: '+$('#fn').value+'\nEmail: '+$('#fe').value+'\n\n'+$('#fm').value;
 location.href='mailto:suhailchouadhary@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+$('#fn').value)+'&body='+encodeURIComponent(b)});

/* loader */
function hide(){$('#loader').classList.add('hide')}
addEventListener('load',function(){setTimeout(hide,RM?0:700)});setTimeout(hide,3000);
})();
