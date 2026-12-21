const root=document.documentElement, toggle=document.querySelector('#toggle'),theme=document.querySelector('#theme')
function mode(dark){root.classList.toggle('dark',dark);theme.setAttribute('aria-pressed',String(dark))}
try{mode(localStorage.getItem('fk-theme')==='dark')}catch{}
theme.onclick=()=>{mode(!root.classList.contains('dark'));try{localStorage.setItem('fk-theme',root.classList.contains('dark')?'dark':'light')}catch{}}
function menu(open){toggle.setAttribute('aria-expanded',open);root.classList.toggle('open',open);toggle.textContent=open?'Close':'Menu'}
toggle.onclick=()=>menu(!root.classList.contains('open'))
document.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu(false)))
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal())
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target===d)d.close()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})

// The hero mascot responds only to actual pointer input, never recording it.
const alien=document.querySelector('.alien-mascot'), gaze=alien.querySelector('.alien-gaze')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let blinkTimer, blinkEnd, frame, pointer
function blink(){
  if(reduced.matches)return
  alien.classList.add('blink')
  clearTimeout(blinkEnd)
  blinkEnd=setTimeout(()=>alien.classList.remove('blink'),160)
}
function scheduleBlink(){
  clearTimeout(blinkTimer)
  if(!reduced.matches&&!document.hidden)blinkTimer=setTimeout(()=>{blink();scheduleBlink()},3300+Math.random()*3900)
}
function neutral(){gaze.removeAttribute('transform')}
document.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType!=='mouse')return
  pointer={x:e.clientX,y:e.clientY}
  if(frame)return
  frame=requestAnimationFrame(()=>{
    frame=null
    const r=alien.getBoundingClientRect()
    if(r.bottom<0||r.top>innerHeight){neutral();return}
    const dx=pointer.x-r.left-r.width/2,dy=pointer.y-r.top-r.height/2
    const len=Math.max(100,Math.hypot(dx,dy))
    gaze.setAttribute('transform','translate('+ (dx/len*2.1).toFixed(2)+' '+(dy/len*1.8).toFixed(2)+')')
  })
},{passive:true})
document.documentElement.addEventListener('pointerleave',neutral)
alien.addEventListener('click',()=>{blink();scheduleBlink()})
document.addEventListener('visibilitychange',scheduleBlink)
reduced.addEventListener('change',()=>{neutral();alien.classList.remove('blink');scheduleBlink()})
scheduleBlink()
