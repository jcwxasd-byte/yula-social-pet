(()=>{
 if(document.querySelector('#yula-pet-layer'))return
 const host=document.createElement('div')
 host.id='yula-pet-layer'
 document.documentElement.append(host)
 const root=host.attachShadow({mode:'closed'})
 root.innerHTML=`<style>
 :host{all:initial;position:fixed;inset:0;pointer-events:none;z-index:9999}
 button{position:absolute;pointer-events:auto;cursor:pointer;background:transparent;padding:0;border:0;width:54px;bottom:18%;left:3%;filter:drop-shadow(0 1px 2px #0004)}
 .face,.paw,.tail,.eyes{transform-box:fill-box;transform-origin:center bottom}.face{animation:nod 2s ease-in-out infinite}.tail{transform-origin:bottom right;animation:nod 1s infinite alternate}.paw{animation:step .36s ease-in-out infinite alternate}.other{animation-delay:-.36s}.eyes{transform-origin:center;animation:blink 4s infinite}.pet.home{animation:none;left:calc(96% - 60px - clamp(62px,17vw,96px))}.home .paw{animation:none}
@keyframes walk{0%,100%{left:3%}42%,50%{left:57%}49%,99%,0%{transform:scaleX(1)}50%,98%{transform:scaleX(-1)}}@keyframes blink{45%,51%{transform:none}48%{transform:scaleY(.07)}}@keyframes step{to{transform:translate(4px,-4px) rotate(12deg)}}@keyframes nod{50%{transform:rotate(-7deg) translateY(-2px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}

 .pet{animation:walk 17s linear infinite alternate}
 #nest{width:44px;bottom:10%}
 .pet.home{animation:none;left:3%}
 </style><button class="pet" aria-label="打开 Yula"><svg viewBox="0 0 124 112">
<defs><linearGradient id="fur" x2=".4" y2="1"><stop stop-color="#ffbe62"/><stop offset="1" stop-color="#ed772e"/></linearGradient></defs>
<g stroke="#673b2c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" fill="url(#fur)">
<g class="tail" fill="none"><path d="M37 78Q9 77 11 47Q12 32 20 36" stroke-width="16"/><path d="M37 78Q9 77 11 47Q12 32 20 36" stroke="#f9913e" stroke-width="11"/><path d="M11 48Q12 32 20 36" stroke="#fff1d5" stroke-width="11"/></g>
<g fill="#c86837" class="paw other"><rect x="42" y="77" width="15" height="27" rx="7"/><rect x="81" y="76" width="14" height="28" rx="7"/></g>
<path d="M24 77C25 48 86 42 96 72Q101 95 65 94Q23 98 24 77Z"/><path fill="#fff3dc" stroke="none" d="M46 86Q60 98 84 89L91 71Q71 61 46 86"/>
<path stroke="#b45428" stroke-width="5" d="M36 63l5 9m4-14 6 8"/>
<g class="paw"><path d="M28 82l2 17q4 11 16 4q5-5-2-10l1-9M68 83l1 16q5 11 16 4q4-6-2-10l1-10"/><path stroke="#fff2da" stroke-width="8" d="M35 99h6m34 0h5"/></g>
<g class="face"><path d="M51 37Q45 1 55 7L74 20Q85 17 94 21L112 9Q119 5 113 40C128 81 48 88 45 55Q42 46 51 37Z"/>
<path fill="#fa9980" stroke="none" d="M56 31L54 14l13 11M99 26l11-10-2 17"/><path stroke="#bc5524" stroke-width="4" d="M74 23l3 7m6-8v10m9-8-3 6"/>
<path fill="#ffefd4" stroke="none" d="M47 52Q60 61 72 53Q82 44 91 54Q102 61 115 49C119 77 52 87 47 52"/>
<g class="eyes" fill="#203631"><ellipse cx="67" cy="45" rx="6" ry="8"/><ellipse cx="99" cy="45" rx="6" ry="8"/><path stroke="white" stroke-width="4" d="M65 42h1m31 0h1"/></g>
<path fill="#e98271" d="M79 55h8l-4 4Z"/><path fill="none" stroke-width="1.8" d="M83 59q-4 6-8 2m8-2q4 6 8 2M60 57l-18-3m18 7-16 3m60-7 16-3m-16 7 15 3"/></g></g></svg></button><button id="nest" aria-label="召回"><svg viewBox="0 0 80 84"><path fill="#ffe9bd" d="M10 34L40 9l30 25v44H10"/><path fill="#774b36" d="M25 78V56a15 15 0 0 1 30 0V78"/><path stroke="#b64c2f" stroke-linecap="round" stroke-width="10" fill="none" d="M5 38L40 7l35 31"/><path fill="#de7547" d="M40 35q-13-8-6-12q4-2 6 2q4-6 8-1q3 5-8 11"/></svg></button>`
 const pet=root.querySelector('.pet')
 root.querySelector('#nest').onclick=()=>pet.classList.toggle('home')
 pet.onclick=()=>window.open('https://yula-pawpost-4297.tweedykingfisher128.chatgpt.site/','_blank','noopener,noreferrer')
})()
