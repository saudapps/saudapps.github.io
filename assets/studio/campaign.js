function tour(){
 const ar=document.documentElement.lang==='ar';
 const parts=['01-work','02-annual','03-dashboard','04-break','05-rotation','06-edit','07-share','08-widget']
 const titles=ar?['المناوبات','الإجازة السنوية','لوحة المعلومات','البحث عن راحة','نظام المناوبات','تعديل يوم','المشاركة','الودجت']:['Shifts','Annual leave','Dashboard','Find a break','Rotations','Edit day','Share','Widgets']
 return `<section data-band data-tone="sshift" data-at="preview" class="tour"><div class="wrap"><h2 tabindex="-1">${ar?'نظرة على SShift 6.0':'Explore SShift 6.0'}</h2><p>${ar?'اختر صورة لعرضها بالحجم الكامل.':'Select a screenshot for a closer look.'}</p>
 <div class="reel">${parts.map((p,i)=>`<button data-photo="${i}"><img loading="lazy" width="1206" height="2622" src="/assets/studio/campaign/${ar?'ar/':''}${p}.jpg" alt="${titles[i]}"><span aria-hidden="true">${titles[i]}</span></button>`).join('')}</div>
 <dialog id="slide" aria-label="${ar?'صور SShift 6.0':'SShift 6.0 gallery'}"><div><button data-exit aria-label="${ar?'إغلاق':'Close'}">×</button><span role="status" aria-live="polite"></span><button data-turn="-1" aria-label="${ar?'السابق':'Previous'}">${ar?'→':'←'}</button><button data-turn="1" aria-label="${ar?'التالي':'Next'}">${ar?'←':'→'}</button></div><img alt=""></dialog></div></section>`
}
let activeSlide=0
function seeSlide(n){
 const photos=document.querySelectorAll('[data-photo] img'),d=document.querySelector('#slide')
 activeSlide=(n+photos.length)%photos.length
 let p=photos[activeSlide];d.querySelector('img').src=p.src;d.querySelector('img').alt=p.alt;d.querySelector('span').textContent=p.alt+' · '+(activeSlide+1)+' / '+photos.length
 if(!d.open)d.showModal()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-photo],[data-exit],[data-turn]')
 if(!b)return
 if(b.hasAttribute('data-exit'))document.querySelector('#slide').close()
 else seeSlide(b.hasAttribute('data-turn')?activeSlide+ +b.dataset.turn:+b.dataset.photo)
})

document.addEventListener('keydown',e=>{
 if(!document.querySelector('#slide[open]')||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 e.preventDefault();
 seeSlide(activeSlide+(e.key==='ArrowRight'?1:-1)*(document.dir==='rtl'?-1:1));
});
let swipeOrigin=null
document.addEventListener('pointerdown',e=>{
 if(!e.target.matches('#slide img')||!e.isPrimary||e.button!==0)return
 swipeOrigin={id:e.pointerId,x:e.clientX,y:e.clientY}
 e.target.setPointerCapture(e.pointerId)
})
document.addEventListener('pointercancel',()=>{swipeOrigin=null})
document.addEventListener('pointerup',e=>{
 if(!swipeOrigin||swipeOrigin.id!==e.pointerId)return
 const dx=e.clientX-swipeOrigin.x,dy=e.clientY-swipeOrigin.y
 swipeOrigin=null
 if(Math.abs(dx)<35||Math.abs(dx)<1.25*Math.abs(dy)||!document.querySelector('#slide[open]'))return
 seeSlide(activeSlide+Math.sign(dx)*(document.dir==='rtl'?1:-1))
})
