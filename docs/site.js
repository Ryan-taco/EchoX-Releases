$('.three p').onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}


$('#burger').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
let z=2
$$('.note').forEach(el=>{
let x=0,y=0
el.onpointerdown=e=>{
 if(e.target.closest('label,input,button,[contenteditable]'))return
 const p=e.clientX-x,q=e.clientY-y
 el.style.zIndex=++z
 el.setPointerCapture(e.pointerId)
 el.onpointermove=ev=>{
 x=Math.max(-el.offsetLeft-$('.stage').offsetLeft+$('.stage').offsetWidth/2, Math.min(innerWidth/2+$('.stage').offsetWidth/2-el.offsetLeft-el.offsetWidth,ev.clientX-p))
 y=Math.min($('.hero').offsetHeight-$('.stage').offsetTop-el.offsetTop-el.offsetHeight-12,Math.max(-$('.stage').offsetTop+90,ev.clientY-q))
 el.style.setProperty('--x',x+'px');el.style.setProperty('--y',y+'px')
 }
 el.onlostpointercapture=()=>el.onpointermove=null
}
window.addEventListener('resize',()=>{x=y=0;el.style.removeProperty('--x');el.style.removeProperty('--y')})
})
let left=1500,until=0
function timer(){
 if(!until)return
 left=Math.max(0,Math.ceil((until-Date.now())/1000))
 $('#time').textContent=[Math.floor(left/60),left%60].map(n=>String(n).padStart(2,'0')).join(':')
 if(!left){until=0;$('#play').innerHTML=icons.Play+'重新开始'}
}
setInterval(timer,500)
$('#play').onclick=()=>{until=until?0:Date.now()+(left||1500)*1000;$('#play').innerHTML=until?icons.Pause+'暂停':icons.Play+'继续专注';timer()}
const views=[['app','正文和清单写在一起，想法随手就能记。'],['tasks','按 Tab 下沉一级，按 Shift + Tab 回到上一级。'],['theme','换一张纸，给工作和生活不同的颜色。'],['focus','选一件手头的事，让小猫陪你专注 25 分钟。']]
$$('.choices button').forEach((el,i)=>el.onclick=()=>{
$$('.choices button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.toggle('active',b===el))))
$('#preview').alt=el.textContent+' · 设计预览';$('#why').textContent=views[i][1];$('#preview').src='perch-'+views[i][0]+'.png'
})
$('.choices button').click()
