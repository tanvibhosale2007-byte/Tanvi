const WHATSAPP='910000000000'; // replace with your number
const $=s=>document.querySelector(s);let bag=[];
try{bag=JSON.parse(localStorage.getItem('bag'))||[]}catch(e){}
const wa=t=>location.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(t);
function draw(){try{localStorage.setItem('bag',JSON.stringify(bag))}catch(e){}
$('#count').textContent=bag.length;$('#list').innerHTML='';
bag.forEach((x,i)=>{const li=document.createElement('li'),b=document.createElement('button');li.textContent=x.n+' ₹'+x.p;b.textContent='Remove';b.onclick=()=>{bag.splice(i,1);draw()};li.append(' ',b);$('#list').append(li)});
$('#total').textContent=bag.length?'Total ₹'+bag.reduce((a,x)=>a+x.p,0):'Your bag is empty. Add something you like.';$('#send').disabled=!bag.length}
document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{bag.push({n:b.dataset.name,p:+b.dataset.price});draw();$('#toast').textContent='Added to bag';setTimeout(()=>$('#toast').textContent='',1800)});
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.item').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.type!==b.dataset.f)});
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('#nav').classList.toggle('show'));
$('#open').onclick=()=>$('#bag').showModal();$('#close').onclick=()=>$('#bag').close();
$('#send').onclick=()=>wa('Hello, I would like to order:\n'+bag.map(x=>x.n+' ₹'+x.p).join('\n'));
const f=$('#contact');if(f)f.onsubmit=e=>{e.preventDefault();wa('Hello, I am '+f.elements.name.value+'. '+f.elements.msg.value)};
draw();