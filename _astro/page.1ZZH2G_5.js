function e(e){let t=document.getElementById(`collection-aside`),n=document.getElementById(`mobile-catalog-button`),r=document.getElementById(`collection-aside-mask`);t&&(t.classList.toggle(`open`,e),document.body.classList.toggle(`ob-catalog-open`,e),n&&(n.classList.toggle(`open`,e),n.setAttribute(`aria-expanded`,e?`true`:`false`),n.title=e?`关闭侧边栏`:`打开侧边栏`,n.setAttribute(`aria-label`,e?`关闭侧边栏`:`打开侧边栏`)),r&&r.classList.toggle(`open`,e))}function t(){let t=document.getElementById(`rightside`),n=document.getElementById(`rightside-config-show`);(function(){{let e=`oneblog-nav-gear-style`,t=document.getElementById(e);t||(t=document.createElement(`style`),t.id=e,document.head.appendChild(t)),t.textContent=`
#nav-right #nav-rightside-config{position:relative!important;display:flex!important;align-items:center!important;height:auto!important;overflow:visible!important}
#nav-right #nav-rightside-config #rightside-config{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:35px!important;height:35px!important;margin:0!important}
/* icon-gear glyph is denser than outline nav icons — optically match siblings */
#nav-right #nav-rightside-config #rightside-config i,
#nav-right #nav-rightside-config #rightside-config .nav-icon,
#nav-right #nav-rightside-config #rightside-config .icon-gear{
  font-size:17px!important;width:17px!important;height:17px!important;line-height:17px!important;
  display:inline-flex!important;align-items:center!important;justify-content:center!important;
}
#nav-right #nav-rightside-config #rightside-config-hide,
#nav-right #nav-rightside-config #rightside-config-hide.show,
#nav-right #nav-rightside-config #rightside-config-hide.status{
  position:absolute!important;top:calc(100% + 8px)!important;right:0!important;left:auto!important;bottom:auto!important;z-index:1200!important;
  display:none;flex-direction:column!important;gap:6px!important;width:max-content!important;height:auto!important;margin:0!important;padding:8px!important;
  border-radius:12px!important;background:var(--wjx-card-bg,#fff)!important;box-shadow:0 10px 28px rgba(15,23,42,.16)!important;
  opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:none!important;filter:none!important
}
#nav-right #nav-rightside-config #rightside-config-hide.show{display:flex!important}
#nav-right #nav-rightside-config #rightside-config-hide>button{
  display:inline-flex!important;align-items:center!important;justify-content:center!important;width:34px!important;height:34px!important;margin:0!important;border:0!important;border-radius:8px!important;
  background:var(--wjx-main,#4259ef)!important;color:var(--btn-color,#fff)!important;font-size:14px!important;line-height:1!important;cursor:pointer
}
#nav-right #nav-rightside-config #rightside-config-hide>button:hover{background:var(--btn-hover-color,#3742d5)!important}
`}let e=document.getElementById(`rightside-config`),t=document.getElementById(`rightside-config-hide`),n=document.getElementById(`nav-right`);if(!e||!n)return null;let r=document.getElementById(`nav-rightside-config`);if(!r){r=document.createElement(`div`),r.id=`nav-rightside-config`,r.className=`nav-button`;let e=document.getElementById(`nav-console`),t=document.getElementById(`nav-totop`);e?e.insertAdjacentElement(`afterend`,r):t?t.insertAdjacentElement(`beforebegin`,r):n.appendChild(r)}return e.className=`site-page console_switchbutton nav-item`,e.type=`button`,e.setAttribute(`aria-haspopup`,`true`),e.setAttribute(`aria-expanded`,t?.classList.contains(`show`)?`true`:`false`),e.querySelector(`i`)?.classList.add(`nav-icon`),e.parentElement!==r&&r.appendChild(e),t&&t.parentElement!==r&&(t.classList.remove(`status`,`show`),r.appendChild(t)),r.dataset.obGearBound||(r.dataset.obGearBound=`1`,e.addEventListener(`click`,t=>{t.preventDefault(),t.stopPropagation();let n=document.getElementById(`rightside-config-hide`);if(!n)return;let r=!n.classList.contains(`show`);n.classList.toggle(`show`,r),e.setAttribute(`aria-expanded`,r?`true`:`false`)}),r.addEventListener(`click`,e=>{let t=(e.target instanceof Element?e.target:null)?.closest?.(`button`)?.id||``;if(t===`darkmode`)e.preventDefault(),window.navFn?.switchDarkMode?.();else if(t===`hide-aside-btn`)e.preventDefault(),window.wjx?.hideAsideBtn?.();else if(t===`readmode`){e.preventDefault();let t=document.body,n=document.getElementById(`read-mode-styles`);if(n&&(n.media=`all`),t.classList.add(`read-mode`),!t.querySelector(`.exit-readmode`)){let e=document.createElement(`button`);e.type=`button`,e.className=`icon-sign-out-alt exit-readmode`,e.addEventListener(`click`,()=>{t.classList.remove(`read-mode`),e.remove()}),t.appendChild(e)}}})),r})(),document.documentElement.dataset.obNavGearClose!==`1`&&(document.documentElement.dataset.obNavGearClose=`1`,document.addEventListener(`click`,e=>{let t=document.getElementById(`nav-rightside-config`),n=document.getElementById(`rightside-config-hide`),r=document.getElementById(`rightside-config`);if(!t||!n?.classList.contains(`show`))return;let i=e.target instanceof Element?e.target:null;i&&t.contains(i)||(n.classList.remove(`show`),r?.setAttribute(`aria-expanded`,`false`))}),document.addEventListener(`keydown`,e=>{if(e.key!==`Escape`)return;let t=document.getElementById(`rightside-config-hide`),n=document.getElementById(`rightside-config`);t?.classList.contains(`show`)&&(t.classList.remove(`show`),n?.setAttribute(`aria-expanded`,`false`))})),document.getElementById(`go-up`)?.setAttribute(`hidden`,``),document.getElementById(`go-down`)?.setAttribute(`hidden`,``),t&&n&&(function(e){let t=document.getElementById(`collection-aside`),n=document.getElementById(`mobile-catalog-button`);if(!t)return n?.remove(),document.getElementById(`collection-aside-mask`)?.remove(),null;if(!n){n=document.createElement(`button`),n.id=`mobile-catalog-button`,n.type=`button`,n.title=`打开侧边栏`,n.setAttribute(`aria-label`,`打开侧边栏`),n.setAttribute(`aria-expanded`,`false`),n.innerHTML=`<i class="icon-book-open" aria-hidden="true"></i>`;let t=document.getElementById(`mobile-toc-button`);if(t?.parentNode===e)t.insertAdjacentElement(`beforebegin`,n);else{let t=document.getElementById(`go-up`);t?.parentNode===e?t.insertAdjacentElement(`beforebegin`,n):e.appendChild(n)}}let r=document.getElementById(`card-toc`),i=document.getElementById(`mobile-toc-button`);return r&&!i&&(i=document.createElement(`button`),i.id=`mobile-toc-button`,i.type=`button`,i.className=`close`,i.title=`目录`,i.setAttribute(`aria-label`,`目录`),i.innerHTML=`<i class="icon-list-ul" aria-hidden="true"></i>`,n.insertAdjacentElement(`afterend`,i)),n}(n),document.getElementById(`collection-aside`)&&function(){let e=document.getElementById(`collection-aside-mask`);return e||(e=document.createElement(`div`),e.id=`collection-aside-mask`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e)),e}(),document.getElementById(`collection-aside`)?.classList.contains(`open`)||(document.body.classList.remove(`ob-catalog-open`),document.getElementById(`collection-aside-mask`)?.classList.remove(`open`)),function(){let e=document.getElementById(`rightside`),t=document.getElementById(`rightside-config-show`);if(!e||!t)return;let n=[...t.children].some(e=>{if(!(e instanceof HTMLElement)||e.hidden||e.id===`rightside-config`||e.id===`go-up`||e.id===`go-down`)return!1;let t=window.getComputedStyle(e);return t.display!==`none`&&t.visibility!==`hidden`});e.toggleAttribute(`hidden`,!n),e.style.display=n?``:`none`}()),t&&n&&(t.dataset.oneblogRightsideBound||(t.dataset.oneblogRightsideBound=`1`,t.addEventListener(`click`,t=>{let n=(t.target instanceof Element?t.target:null)?.closest?.(`button,a`)?.id||``;if(n===`mobile-catalog-button`){let t=document.getElementById(`collection-aside`);if(!t)return;e(!t.classList.contains(`open`))}else n===`mobile-toc-button`&&e(!1)})),document.documentElement.dataset.oneblogCatalogBound||(document.documentElement.dataset.oneblogCatalogBound=`1`,document.addEventListener(`click`,t=>{let n=t.target instanceof Element?t.target:null;n&&(n.closest?.(`#collection-aside-mask`)?e(!1):document.getElementById(`collection-aside`)?.classList.contains(`open`)&&n.closest?.(`#collection-aside a[href]`)&&setTimeout(()=>e(!1),0))}),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&e(!1)})))}t(),document.addEventListener(`astro:page-load`,t),document.addEventListener(`astro:after-swap`,t),(()=>{let e=`oneblog-rocket-wheel-style`,t=`rocket-wheel`,n=2*Math.PI*30;function r(){let e=location.pathname||`/`;return e===`/`||e===`/index.html`}function i(){{let r=document.getElementById(e);r||(r=document.createElement(`style`),r.id=e,document.head.appendChild(r)),r.textContent=`
:root{
  --wheel-fab:56px;
  --wheel-spoke:48px;
  --wheel-rest-right:8px;
  --wheel-rest-bottom:1.25rem;
}
/* Keep any leftover rightside FABs (catalog/toc) clear of the open rocket. */
#rightside{
  bottom:calc(var(--wheel-rest-bottom) + var(--wheel-fab) + var(--wheel-spoke) + 28px + env(safe-area-inset-bottom,0px))!important;
  right:calc(var(--wheel-rest-right) + env(safe-area-inset-right,0px))!important;
}
#rightside #go-up,
#rightside #go-down{
  display:none!important;
}
#${t}{
  position:fixed;
  bottom:calc(var(--wheel-rest-bottom) + env(safe-area-inset-bottom,0px));
  right:calc(var(--wheel-rest-right) + env(safe-area-inset-right,0px));
  z-index:999;
  width:var(--wheel-fab);
  height:var(--wheel-fab);
  opacity:0;
  overflow:visible!important;
  max-width:none!important;
  transform:translateY(20px);
  pointer-events:none;
  transition:opacity .22s ease,transform .22s ease,bottom .18s ease;
}
#${t}.visible{
  opacity:1;
  transform:none;
  pointer-events:auto;
}
#${t}.visible.wheel-open{
  width:var(--wheel-fab);
  height:var(--wheel-fab);
  bottom:calc(var(--wheel-rest-bottom) + var(--wheel-spoke) + 8px + env(safe-area-inset-bottom,0px));
}
#${t} .rocket-wheel-menu{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  pointer-events:none;
  overflow:visible!important;
}
#${t}.wheel-open .rocket-wheel-menu{pointer-events:auto}
#${t} .wheel-btn{
  position:absolute;
  left:50%;
  display:flex;
  align-items:center;
  justify-content:center;
  width:48px;
  height:48px;
  margin:0;
  padding:0;
  background:#fff;
  border:1px solid #e5e7eb;
  border-radius:50%;
  cursor:pointer;
  box-shadow:0 4px 12px rgba(0,0,0,.08),0 2px 4px rgba(0,0,0,.04);
  opacity:0;
  visibility:hidden;
  pointer-events:none;
  transform:translateX(-50%);
  transition:opacity .12s ease,visibility .12s;
  max-width:none!important;
  z-index:5;
}
#${t}.wheel-open .wheel-btn{
  opacity:1!important;
  visibility:visible!important;
  pointer-events:auto!important;
}
#${t} .wheel-btn-top{
  top:auto;
  bottom:100%;
  margin-bottom:6px;
}
#${t} .wheel-btn-bottom{
  top:100%;
  bottom:auto;
  margin-top:6px;
}
#${t} .wheel-btn-top .wheel-icon{color:#0e7490}
#${t} .wheel-btn-bottom .wheel-icon{color:#7c3aed}
#${t} .wheel-btn-top:hover{
  background:linear-gradient(135deg,#0e7490 0%,#06b6d4 100%);
  border-color:transparent;
}
#${t} .wheel-btn-top:hover .wheel-icon{color:#fff}
#${t} .wheel-btn-bottom:hover{
  background:linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%);
  border-color:transparent;
}
#${t} .wheel-btn-bottom:hover .wheel-icon{color:#fff}
#${t} .wheel-icon{width:22px;height:22px;display:block}
#${t} .wheel-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
#${t} .back-to-top{
  position:absolute;
  inset:0;
  width:var(--wheel-fab);
  height:var(--wheel-fab);
  margin:auto;
  border:none;
  border-radius:50%;
  cursor:pointer;
  background:linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%);
  box-shadow:0 4px 20px rgba(107,70,193,.3);
  display:flex;
  align-items:center;
  justify-content:center;
  overflow:hidden;
  z-index:2;
  transition:background .25s ease,box-shadow .25s ease;
  max-width:none!important;
  touch-action:manipulation;
}
#${t} .back-to-top:hover{
  box-shadow:0 6px 24px rgba(107,70,193,.45);
}
#${t} .back-to-top:hover .rocket-icon{
  transform:translateY(-5px);
}
#${t}.wheel-open .back-to-top{
  background:linear-gradient(135deg,#ef4444 0%,#f87171 100%);
  box-shadow:0 4px 20px rgba(239,68,68,.3);
}
#${t}.wheel-open .back-to-top .rocket-icon{
  transform:rotate(45deg);
}
#${t} .progress-circle{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
}
#${t} .progress-circle-bg,
#${t} .progress-circle-bar{
  fill:none;
  stroke-linecap:round;
}
#${t} .progress-circle-bg{stroke:rgba(255,255,255,.22);stroke-width:4}
#${t} .progress-circle-bar{
  stroke:rgba(255,255,255,.92);
  stroke-width:4;
  stroke-dasharray:${n};
  stroke-dashoffset:${n};
  transition:stroke-dashoffset .2s ease;
}
#${t} .rocket-icon{
  position:relative;
  width:50%;
  height:50%;
  z-index:2;
  transition:transform .22s ease;
}
@media (max-width:768px){
  :root{
    --wheel-rest-right:10px;
    --wheel-rest-bottom:18px;
  }
}
`}let i=document.getElementById(t);i?i.setAttribute(`data-home`,r()?`true`:`false`):(i=function(){let e=document.createElement(`div`);return e.id=t,e.className=`rocket-wheel rocket-wheel--cross rocket-wheel--scroll-only`,e.setAttribute(`data-home`,r()?`true`:`false`),e.setAttribute(`data-mode`,`wheel`),e.innerHTML=`
      <div class="rocket-wheel-menu" aria-hidden="true">
        <button id="wheel-scroll-top" class="wheel-btn wheel-btn-top" type="button" aria-label="回到顶部" title="回到顶部">
          <svg class="wheel-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12l7-7 7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="wheel-label">回到顶部</span>
        </button>
        <button id="wheel-scroll-bottom" class="wheel-btn wheel-btn-bottom" type="button" aria-label="前往底部" title="前往底部">
          <svg class="wheel-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5M5 12l7 7 7-7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="wheel-label">前往底部</span>
        </button>
      </div>
      <button id="back-to-top" class="back-to-top hub-fab hub-fab--rocket vp-rocket-style" type="button" aria-label="打开滚动菜单" title="滚动菜单" aria-expanded="false" aria-haspopup="true">
        <svg class="progress-circle" width="70" height="70" viewBox="0 0 70 70" aria-hidden="true">
          <circle class="progress-circle-bg" cx="35" cy="35" r="30"></circle>
          <circle class="progress-circle-bar" cx="35" cy="35" r="30" transform="rotate(-90 35 35)"></circle>
        </svg>
        <svg class="rocket-icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path fill="#FFF" d="M752.736 431.063C757.159 140.575 520.41 8.97 504.518 0.41V0l-0.45 0.205-0.41-0.205v0.41c-15.934 8.56-252.723 140.165-248.259 430.653-48.21 31.457-98.713 87.368-90.685 184.074 8.028 96.666 101.007 160.768 136.601 157.287 35.595-3.482 25.232-30.31 25.232-30.31l12.206-50.095s52.47 80.569 69.304 80.528c15.114-1.23 87-0.123 95.6 0h0.82c8.602-0.123 80.486-1.23 95.6 0 16.794 0 69.305-80.528 69.305-80.528l12.165 50.094s-10.322 26.83 25.272 30.31c35.595 3.482 128.574-60.62 136.602-157.286 8.028-96.665-42.475-152.617-90.685-184.074z m-248.669-4.26c-6.758-0.123-94.781-3.359-102.891-107.192 2.95-98.714 95.97-107.438 102.891-107.93 6.964 0.492 99.943 9.216 102.892 107.93-8.11 103.833-96.174 107.07-102.892 107.192z m-52.019 500.531c0 11.838-9.42 21.382-21.012 21.382a21.217 21.217 0 0 1-21.054-21.34V821.74c0-11.797 9.421-21.382 21.054-21.382 11.591 0 21.012 9.585 21.012 21.382v105.635z m77.333 57.222a21.504 21.504 0 0 1-21.34 21.626 21.504 21.504 0 0 1-21.34-21.626V827.474c0-11.96 9.543-21.668 21.299-21.668 11.796 0 21.38 9.708 21.38 21.668v157.082z m71.147-82.043c0 11.796-9.42 21.34-21.053 21.34a21.217 21.217 0 0 1-21.013-21.34v-75.367c0-11.755 9.421-21.299 21.013-21.299 11.632 0 21.053 9.544 21.053 21.3v75.366z"></path>
        </svg>
      </button>
    `,e}(),document.body.appendChild(i)),document.getElementById(`go-up`)?.setAttribute(`hidden`,``),document.getElementById(`go-down`)?.setAttribute(`hidden`,``),function(e){if(e.dataset.obBound===`1`)return;e.dataset.obBound=`1`;let t=e.querySelector(`#back-to-top`),i=e.querySelector(`.progress-circle-bar`),a=e.querySelector(`.rocket-wheel-menu`),o=e.querySelector(`#wheel-scroll-top`),s=e.querySelector(`#wheel-scroll-bottom`),c=!1,l=0,u=!1,d=null;function f(n){c=n,e.classList.toggle(`wheel-open`,n),t.setAttribute(`aria-expanded`,n?`true`:`false`),t.setAttribute(`aria-label`,n?`关闭滚动菜单`:`打开滚动菜单`),t.setAttribute(`title`,n?`关闭滚动菜单`:`滚动菜单`),a&&a.setAttribute(`aria-hidden`,n?`false`:`true`),n&&(l=Date.now()+900)}function p(){let e=document.documentElement;return Math.max(0,e.scrollHeight-e.clientHeight)}function m(){let t=window.pageYOffset||document.documentElement.scrollTop||0,a=p(),o=a<=0?0:Math.min(Math.max(t/a,0),1);i&&(i.style.strokeDashoffset=String(n*(1-o)));let s=r()?t>120:t>100;s!==d&&(d=s,e.classList.toggle(`visible`,s),s||f(!1)),u=!1}function h(){u||(u=!0,requestAnimationFrame(m))}function g(e){f(!1);let t=Math.max(0,Math.min(e,p()));typeof btf?.scrollToDest==`function`?btf.scrollToDest(t,500):window.scrollTo({top:t,behavior:`smooth`})}t.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),f(!c)}),o?.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),g(0)}),s?.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),g(p())}),document.addEventListener(`click`,t=>{if(!c||Date.now()<l)return;let n=t.target instanceof Element?t.target:null;n&&e.contains(n)||f(!1)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&f(!1)}),window.addEventListener(`scroll`,h,{passive:!0}),window.addEventListener(`resize`,h,{passive:!0}),m()}(i)}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,i,{once:!0}):i(),document.addEventListener(`astro:page-load`,i),document.addEventListener(`astro:after-swap`,i)})();function n(e){return e===`/collections`||e.startsWith(`/collections/`)}var r=!1;function i(){let e=window.preloader;if(!e||e.__oneblogFastNav)return;let t=e.initLoading.bind(e);e.initLoading=()=>{r?document.getElementById(`loading-box`)?.classList.add(`loaded`):t()},e.__oneblogFastNav=!0}document.addEventListener(`astro:before-preparation`,e=>{i();let t=e.to instanceof URL?e.to.pathname:``;(r=n(location.pathname)&&n(t))&&queueMicrotask(()=>{window.Pace?.stop?.(),document.getElementById(`loading-box`)?.classList.add(`loaded`)})},!0),document.addEventListener(`astro:page-load`,()=>{r=!1,i()}),i();var a=`ob-col-nav`,o=`ob-col-toc`,s=`(min-width: 1200px)`;function c(e,t=180,n=480){return Math.max(t,Math.min(n,e))}function l(e,t){try{let t=parseInt(localStorage.getItem(e)||``,10);if(!Number.isNaN(t)&&t>=180&&t<=480)return t}catch{}return t}function u(e,t){let n=document.documentElement;e!=null&&n.style.setProperty(`--ob-col-nav`,`${c(e)}px`),t!=null&&n.style.setProperty(`--ob-col-toc`,`${c(t)}px`)}function d(){u(l(a,260),l(o,240))}function f(e,t){let n=t===`nav`?`ob-col-resize--nav`:`ob-col-resize--toc`,r=e.querySelector(`.ob-col-resize.${n}`);return r||(r=document.createElement(`div`),r.className=`ob-col-resize ${n}`,r.setAttribute(`role`,`separator`),r.setAttribute(`aria-orientation`,`vertical`),r.title=t===`nav`?`拖动调整目录宽度`:`拖动调整本页导航宽度`,e.appendChild(r),r)}function p(e,{key:t,getStart:n,onDelta:r}){if(e.dataset.obBound===`1`)return;e.dataset.obBound=`1`;let i=!1,a=0,o=0,l=null,u=e=>{i&&(l==null||e.pointerId===l)&&(r(o,e.clientX-a),e.preventDefault())},d=r=>{if(!i||r&&l!=null&&r.pointerId!==l)return;i=!1,e.classList.remove(`is-dragging`),document.body.classList.remove(`is-ob-col-resizing`);try{l!=null&&e.releasePointerCapture(l)}catch{}l=null;let a=n();try{localStorage.setItem(t,String(c(a)))}catch{}};e.addEventListener(`pointerdown`,t=>{if((t.button==null||t.button===0)&&window.matchMedia(s).matches){i=!0,l=t.pointerId,a=t.clientX,o=n(),e.classList.add(`is-dragging`),document.body.classList.add(`is-ob-col-resizing`);try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault(),t.stopPropagation()}}),e.addEventListener(`pointermove`,u),e.addEventListener(`pointerup`,d),e.addEventListener(`pointercancel`,d),e.addEventListener(`lostpointercapture`,d)}function m(){d();let e=document.querySelector(`main.collection-layout`);if(!e||!window.matchMedia(s).matches)return;let t=e.querySelector(`#collection-aside`),n=e.querySelector(`#aside-content`);if(!t||!n)return;let r=f(t,`nav`),i=f(n,`toc`);p(r,{key:a,getStart:()=>parseInt(getComputedStyle(document.documentElement).getPropertyValue(`--ob-col-nav`),10)||t.getBoundingClientRect().width||260,onDelta:(e,t)=>u(e+t,null)}),p(i,{key:o,getStart:()=>parseInt(getComputedStyle(document.documentElement).getPropertyValue(`--ob-col-toc`),10)||n.getBoundingClientRect().width||240,onDelta:(e,t)=>u(null,e-t)})}d(),document.addEventListener(`astro:page-load`,m),document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,m,{once:!0}):m(),(()=>{let e=()=>!!document.querySelector(`#body-wrap.post, .collection-layout, #post .post-content, #article-container`);function t(){let e=window.tocbot;if(!e||typeof e.init!=`function`||e.__obScrollPatched)return!1;let t=e.init.bind(e);return e.init=(e={})=>t({...e,scrollSmooth:!1,headingsOffset:typeof e.headingsOffset==`number`&&e.headingsOffset>-100?e.headingsOffset:80,scrollSmoothOffset:-80}),e.__obScrollPatched=!0,!0}function n(){let e=window.tocbot,n=document.getElementById(`card-toc`),r=document.querySelector(`.post-content`);if(e&&n?.querySelector(`.toc-content`)&&r&&r.querySelector(`h1,h2,h3,h4,h5,h6`)){try{e.destroy?.()}catch{}t(),e.init({tocSelector:`.toc-content`,contentSelector:`.post-content`,headingSelector:`h1,h2,h3,h4,h5,h6`,listItemClass:`toc-item`,activeLinkClass:`active`,activeListItemClass:`active`,headingsOffset:80,scrollSmooth:!1,scrollSmoothOffset:-80,tocScrollOffset:50})}}function r(){if(!e())return;let t=window.scrollY||0,n=performance.now(),r=()=>{performance.now()-n>900||Math.abs(window.scrollY-t)>4&&window.scrollTo(0,t)},i=()=>{performance.now()-n>900?window.removeEventListener(`scroll`,i):window.scrollY-t<-12&&!window.__obPointerDown?window.scrollTo(0,t):t=window.scrollY};window.addEventListener(`pointerdown`,()=>{window.__obPointerDown=!0},{capture:!0,once:!0}),window.addEventListener(`wheel`,()=>{window.__obPointerDown=!0},{capture:!0,once:!0,passive:!0}),window.addEventListener(`touchstart`,()=>{window.__obPointerDown=!0},{capture:!0,once:!0,passive:!0}),window.addEventListener(`scroll`,i,{passive:!0}),requestAnimationFrame(r),setTimeout(r,50),setTimeout(r,200),setTimeout(r,500),setTimeout(()=>{r(),window.removeEventListener(`scroll`,i)},900)}function i(){t(),e()&&window.tocbot&&document.getElementById(`card-toc`)&&n(),r()}t();let a=setInterval(()=>{t()&&clearInterval(a)},20);setTimeout(()=>clearInterval(a),4e3),document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,i,{once:!0}):i(),window.addEventListener(`pageshow`,()=>{e()&&r()}),document.addEventListener(`astro:page-load`,()=>{t(),e()&&(setTimeout(i,0),setTimeout(()=>{window.tocbot&&document.getElementById(`card-toc`)&&n()},50))}),document.addEventListener(`pjax:complete`,()=>{setTimeout(()=>{t(),e()&&window.tocbot&&document.getElementById(`card-toc`)&&(n(),r())},0)})})(),(()=>{let e=`oneblog-wallpaper-style`,t=[],n=[],r=16e3,i=0,a=``,o=`A`,s=!1,c=new Map,l=()=>window.matchMedia(`(max-width: 768px)`).matches,u=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,d=()=>{let e=l()?n:t;return e.length?e:t};function f(){if(document.getElementById(e))return;let t=document.createElement(`style`);t.id=e,t.textContent=`
.pl-container.oneblog-wallpaper{
  --layer-a-bg-image:none;
  --layer-b-bg-image:none;
  --layer-a-opacity:0;
  --layer-b-opacity:0;
  --bg-transition-duration:2s;
  isolation:isolate;
  background-color:#0b1220;
  overflow:hidden;
}
.pl-container.oneblog-wallpaper .pl-img.oneblog-wallpaper-hidden{
  opacity:0!important;
  visibility:hidden!important;
  animation:none!important;
  transition:none!important;
  pointer-events:none!important;
}
.pl-container.oneblog-wallpaper::before,
.pl-container.oneblog-wallpaper::after{
  content:'';
  position:absolute;
  inset:0;
  pointer-events:none;
  background-position:center;
  background-size:cover;
  background-repeat:no-repeat;
  background-color:transparent;
  transform-origin:center bottom;
  backface-visibility:hidden;
  transform:translateZ(0);
  will-change:opacity,transform;
  transition:opacity var(--bg-transition-duration) cubic-bezier(0.4,0,0.2,1);
  animation:oneblog-hero-breathing 18s ease-in-out 1.5s infinite;
  animation-delay:0s;
  opacity:0;
}
.pl-container.oneblog-wallpaper::before{
  background-image:var(--layer-a-bg-image);
  z-index:1;
}
.pl-container.oneblog-wallpaper::after{
  background-image:var(--layer-b-bg-image);
  z-index:2;
}
.pl-container.oneblog-wallpaper.has-layer-a::before{opacity:var(--layer-a-opacity)}
.pl-container.oneblog-wallpaper.has-layer-b::after{opacity:var(--layer-b-opacity)}
@media (max-width:768px){
  .pl-container.oneblog-wallpaper::before,
  .pl-container.oneblog-wallpaper::after{transform-origin:center center}
}
@media (prefers-reduced-motion:reduce){
  .pl-container.oneblog-wallpaper::before,
  .pl-container.oneblog-wallpaper::after{
    animation:none!important;
    transition:none!important;
    will-change:auto;
  }
}
html.is-scrolling .pl-container.oneblog-wallpaper::before,
html.is-scrolling .pl-container.oneblog-wallpaper::after{
  animation-play-state:paused;
}
`,document.head.appendChild(t)}function p(e){return`url(${JSON.stringify(e)})`}function m(e){let t=String(e||``).trim();if(!t||t===`none`)return``;let n=t.match(/^url\(\s*(["']?)(.*?)\1\s*\)$/i);return n?n[2]:t}function h(e){return(Array.isArray(e)?e:[]).map(e=>typeof e==`string`?e:e?.url).filter(Boolean)}function g(){return document.querySelector(`#page-header.full_page .pl-container`)}function _(e){let t=m(e.style.getPropertyValue(`--home-image`))||m(e.style.getPropertyValue(`--home-phone-image`))||m(getComputedStyle(e).getPropertyValue(`--home-image`))||m(getComputedStyle(e).getPropertyValue(`--home-phone-image`));if(t)return t;let n=e.querySelector(`.pl-img:not(.pl-blur)`);if(n)return m(getComputedStyle(n).backgroundImage);let r=e.querySelector(`.pl-img`);return r?m(getComputedStyle(r).backgroundImage):``}function v(e){f(),e.classList.add(`oneblog-wallpaper`),e.dataset.oneblogWallpaper!==`1`&&(e.dataset.oneblogWallpaper=`1`)}function y(e,t,{image:n,opacity:r}){let i=t===`A`?`a`:`b`;n!=null&&e.style.setProperty(`--layer-${i}-bg-image`,n?p(n):`none`),r!=null&&e.style.setProperty(`--layer-${i}-opacity`,String(r))}function b(e){if(!e)return Promise.resolve(!1);if(c.get(e)===!0)return Promise.resolve(!0);let t=c.get(e);if(t?.then)return t;let n=new Promise(t=>{let n=new Image;n.decoding=`async`;let r=n=>{c.set(e,n),t(n)};n.onload=()=>{typeof n.decode==`function`?n.decode().then(()=>r(!0)).catch(()=>r(!0)):r(!0)},n.onerror=()=>r(!1),n.src=e});return c.set(e,n),n}function x(e){let t=d(),n=e?t.indexOf(e):-1;(n>=0?[...t.slice(n+1),...t.slice(0,n)]:t).slice(0,5).forEach(e=>{b(e)})}function S(e){return new Promise(t=>{window.setTimeout(t,e)})}async function C(e,t){v(e);let n=o,r=n===`A`?`B`:`A`;y(e,r,{image:t,opacity:0}),e.classList.add(r===`A`?`has-layer-a`:`has-layer-b`,`dual-layer`),await S(80),y(e,r,{opacity:1}),await S(2e3),y(e,n,{opacity:0}),await S(2e3),e.classList.remove(n===`A`?`has-layer-a`:`has-layer-b`,`dual-layer`),o=r,a=t,e.style.setProperty(`--home-image`,p(t)),e.style.setProperty(`--home-phone-image`,p(t))}async function w(e,{fade:t=!0}={}){if(!e)return;let n=g();if(n&&(e!==a||n.dataset.oneblogWallpaper!==`1`)){if(!t||u()||!a)(function(e,t){f(),y(e,`A`,{image:t,opacity:1}),y(e,`B`,{image:null,opacity:0}),e.classList.add(`oneblog-wallpaper`,`has-layer-a`),e.classList.remove(`has-layer-b`,`dual-layer`),v(e),function(e){e.querySelectorAll(`.pl-img`).forEach(e=>{e.classList.add(`oneblog-wallpaper-hidden`)})}(e),o=`A`,a=t,e.style.setProperty(`--home-image`,p(t)),e.style.setProperty(`--home-phone-image`,p(t))})(n,e),x(e);else if(!s){s=!0;try{if(!await b(e)||!n.isConnected)return;await C(n,e),x(e)}finally{s=!1}}}}function T(){s||document.hidden||w(function(){let e=d();if(!e.length)return``;if(e.length===1)return e[0];let t=a,n=0;for(;t===a&&n++<12;)t=e[Math.floor(Math.random()*e.length)];return t}(),{fade:!0})}function E(){D(),g()&&(d().length<2||(i=window.setInterval(T,r)))}function D(){i&&=(clearInterval(i),0)}function O(){D(),s=!1}async function k(){let e=g();if(!e)return;f();try{let e=await fetch(`/data/wallpapers.json`,{cache:`no-cache`});if(!e.ok)return;let i=await e.json();t=h(i.images),n=h(i.mobileImages),r=Math.max(12e3,Number(i.interval)||16e3)}catch{return}if(!t.length&&!n.length)return;let i=_(e),a=d(),o=i&&a.includes(i)&&i||i||a[0];o&&(await b(o),await w(o,{fade:!1}),x(o),E())}let A=()=>{O(),k()};document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,A,{once:!0}):A(),document.addEventListener(`astro:page-load`,A),document.addEventListener(`astro:before-preparation`,O),document.addEventListener(`visibilitychange`,()=>{document.hidden?D():E()}),window.matchMedia(`(max-width: 768px)`).addEventListener(`change`,()=>{let e=g();if(!e)return;let t=_(e),n=t&&d().includes(t)&&t||d()[0];n&&n!==a&&w(n,{fade:!1})})})(),(()=>{let e=`oneblog-home-nav-style`,t={首页:`icon-house-chimney`,文档:`icon-folder`,专题:`icon-cube`,娱乐:`icon-star`,心路:`icon-pencil`,归档:`icon-list-ul`,关于:`icon-circle-info`};function n(){document.getElementById(`page-header`)&&function(){let e=document.getElementById(`nav`);return e?(e.setAttribute(`data-home-nav`,``),!0):!1}()&&(function(){let t=document.getElementById(e);t||(t=document.createElement(`style`),t.id=e,document.head.appendChild(t)),t.textContent=`
#page-header #nav[data-home-nav],
#page-header #nav[data-home-nav]::before,
#page-header #nav[data-home-nav]::after{
  box-shadow:none!important;
  filter:none!important;
  outline:none!important;
}
#page-header #nav[data-home-nav]{
  transition:background-color .25s ease,color .25s ease,outline-color .25s ease!important;
}
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav]{
  background:transparent!important;
  backdrop-filter:none!important;
  -webkit-backdrop-filter:none!important;
  border:0!important;
  border-bottom:0!important;
  box-shadow:none!important;
  filter:none!important;
  outline:0!important;
}
/* Scrolled: flat solid bar like onedayxyy.cn (no shadow / outline / glass) */
#page-header.full_page.nav-fixed #nav[data-home-nav]{
  background:var(--wjx-card-bg,#f7f9fe)!important;
  backdrop-filter:none!important;
  -webkit-backdrop-filter:none!important;
  border:0!important;
  box-shadow:none!important;
  outline:0!important;
  filter:none!important;
}
/* Never swap menus for centered page title */
#page-header #nav[data-home-nav] #page-name,
#page-header #nav[data-home-nav] #page-name-mask{
  display:none!important;
}
#page-header #nav[data-home-nav] #site-name{
  display:inline-flex!important;
  align-items:center;
  gap:10px;
  padding:4px 8px 4px 4px!important;
  border-radius:999px;
}
#page-header #nav[data-home-nav] #site-name .oneblog-nav-logo{
  width:30px;
  height:30px;
  border-radius:50%;
  object-fit:cover;
  flex:0 0 auto;
  box-shadow:0 0 0 1.5px rgba(255,255,255,.35);
}
#page-header.full_page.nav-fixed #nav[data-home-nav] #site-name .oneblog-nav-logo{
  box-shadow:0 0 0 1.5px rgba(15,23,42,.08);
}
#page-header #nav[data-home-nav] #site-name span{
  font-size:1.05rem;
  font-weight:700;
  letter-spacing:.02em;
}
@media (min-width:901px){
  #page-header #nav[data-home-nav]{
    padding-inline:0!important;
  }
  #page-header #nav[data-home-nav] #nav-group{
    max-width:100%!important;
    width:100%;
    display:flex!important;
    align-items:center;
    justify-content:flex-start;
    gap:0;
    padding-inline:clamp(8px,1.2vw,32px)!important;
    margin:0!important;
  }
  #page-header #nav[data-home-nav] #blog_name{
    position:relative;
    z-index:103;
    flex:0 0 auto;
    display:flex;
    align-items:center;
    gap:8px;
    height:auto;
    padding:0;
    margin:0;
    margin-right:auto;
    background:transparent;
    border:0;
  }
  #page-header #nav[data-home-nav] #blog_name .back-home-button{
    order:2;
    margin-left:2px;
  }
  #page-header #nav[data-home-nav] #blog_name #site-name{
    order:1;
  }
  #page-header #nav[data-home-nav] #menus{
    position:static!important;
    left:auto!important;
    width:auto!important;
    height:auto!important;
    margin:0!important;
    padding:0!important;
    flex:0 0 auto;
    display:flex!important;
    justify-content:flex-end;
    align-items:center;
    min-width:0;
    transform:none!important;
    z-index:102!important;
  }
  /* Flat menu row (no glass capsule), always visible when scrolled */
  #page-header #nav[data-home-nav] #menus .menus_items,
  #page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items,
  #page-header.full_page.nav-fixed.nav-visible #nav[data-home-nav] #menus .menus_items{
    display:flex!important;
    align-items:center;
    justify-content:flex-end;
    gap:0;
    margin:0;
    height:60px;
    padding:0;
    border:0!important;
    border-radius:0!important;
    background:transparent!important;
    width:fit-content;
    box-sizing:border-box;
    position:relative!important;
    top:0!important;
    opacity:1!important;
    visibility:visible!important;
    transform:none!important;
  }
  #page-header #nav[data-home-nav] #menus .menus_items > .menus_item{
    margin:0!important;
    padding:0;
    height:60px;
    display:flex!important;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    position:relative;
  }
  #page-header #nav[data-home-nav] #menus .menus_items > .menus_item > .nav-item,
  #page-header #nav[data-home-nav] #menus .menus_items > .menus_item > .site-page{
    display:inline-flex!important;
    align-items:center;
    gap:5px;
    letter-spacing:0;
    font-size:14px;
    font-weight:500;
    padding:6px 10px;
    height:auto;
    min-height:0;
    line-height:1;
    border-radius:8px;
    background:transparent;
    box-shadow:none;
    white-space:nowrap;
    transition:color .15s ease,background-color .15s ease;
  }
  #page-header #nav[data-home-nav] #menus .menus_items > .menus_item{
    will-change:auto;
  }
  #page-header #nav[data-home-nav] #menus .menus_items > .menus_item > .nav-item .oneblog-menu-icon,
  #page-header #nav[data-home-nav] #menus .menus_items > .menus_item > .site-page .oneblog-menu-icon{
    font-size:15px;
    line-height:1;
    flex:0 0 auto;
  }
  #page-header #nav[data-home-nav] #menus .menus_items > .menus_item > .nav-item .oneblog-menu-caret,
  #page-header #nav[data-home-nav] #menus .menus_items > .menus_item > .site-page .oneblog-menu-caret{
    font-size:10px;
    opacity:.75;
    margin-left:1px;
  }
  #page-header #nav[data-home-nav] #nav-right{
    position:static!important;
    right:auto!important;
    margin:0!important;
    margin-left:4px!important;
    flex:0 0 auto;
    height:60px;
    display:flex;
    align-items:center;
    gap:2px;
    padding:0;
    border:0!important;
    border-radius:0!important;
    background:transparent!important;
    box-sizing:border-box;
  }
  #page-header #nav[data-home-nav] #menus,
  #page-header #nav[data-home-nav] #nav-right{
    justify-self:end;
  }
  #page-header #nav[data-home-nav] #nav-group::after{
    content:none;
  }
  #page-header #nav[data-home-nav] #nav-right > div{
    margin-left:0;
  }
}
/* Top-of-hero: white text (old site) */
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #site-name,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #site-name span,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #site-name .nav-item,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item > .nav-item,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item > .site-page,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item > a,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item > button,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item > summary,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right > .nav-item,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right > a,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right > button,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right > * > .nav-item,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] .back-home-button > .back-home-button-icon{
  color:#fff!important;
  text-shadow:none!important;
  transition:color .25s,background-color .25s;
  font-weight:500;
}
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item > .nav-item i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item > .site-page i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right i{
  color:#fff!important;
  filter:none!important;
  text-shadow:none!important;
}
/* Parent stays highlighted while pointer is in its submenu */
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .nav-item,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .site-page,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .nav-item,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .site-page,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right .nav-item:hover,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right a:hover,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right button:hover,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right .nav-item:focus-visible,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right a:focus-visible,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right button:focus-visible,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #site-name:hover,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #site-name:hover span{
  color:#111!important;
  font-weight:700!important;
  text-shadow:none!important;
  background:#fff!important;
  box-shadow:0 2px 10px rgba(15,23,42,.14)!important;
}
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .nav-item i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .site-page i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .nav-item span,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .site-page span,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .nav-item i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .site-page i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .nav-item span,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .site-page span,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right .nav-item:hover i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right a:hover i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right button:hover i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right .nav-item:focus-visible i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right a:focus-visible i,
#page-header.full_page:not(.nav-fixed) #nav[data-home-nav] #nav-right button:focus-visible i{
  color:#111!important;
  text-shadow:none!important;
  filter:none!important;
}
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .nav-item,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .site-page,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .nav-item,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .site-page{
  color:var(--wjx-card-bg,#fff)!important;
  background:var(--wjx-lighttext,var(--wjx-theme,#3b82f6))!important;
}
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .nav-item i,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .site-page i,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .nav-item span,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .site-page span,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .nav-item i,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .site-page i,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .nav-item span,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .site-page span{
  color:var(--wjx-card-bg,#fff)!important;
}
/* Scrolled: dark text like onedayxyy.cn */
#page-header.full_page.nav-fixed #nav[data-home-nav] #site-name,
#page-header.full_page.nav-fixed #nav[data-home-nav] #site-name span,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item > .nav-item,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item > .site-page,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item > .nav-item i,
#page-header.full_page.nav-fixed #nav[data-home-nav] #menus .menus_items > .menus_item > .site-page i,
#page-header.full_page.nav-fixed #nav[data-home-nav] #nav-right .nav-item:not(.totopbtn),
#page-header.full_page.nav-fixed #nav[data-home-nav] #nav-right i,
#page-header.full_page.nav-fixed #nav[data-home-nav] .back-home-button > .back-home-button-icon{
  color:var(--wjx-fontcolor,#3c3c43)!important;
  text-shadow:none!important;
  filter:none!important;
  font-weight:500;
}
/* Scroll % sits on a dark pill — keep digits light so they stay readable. */
#page-header #nav[data-home-nav] #nav-totop .totopbtn,
#page-header #nav[data-home-nav] #nav-totop .totopbtn #percent,
#page-header.full_page.nav-fixed #nav[data-home-nav] #nav-totop .totopbtn,
#page-header.full_page.nav-fixed #nav[data-home-nav] #nav-totop .totopbtn #percent,
#page-header.full_page.nav-fixed #nav[data-home-nav] #nav-totop .totopbtn i{
  color:var(--wjx-card-bg,#fff)!important;
  text-shadow:none!important;
  filter:none!important;
}
#page-header #nav[data-home-nav] #nav-totop .totopbtn{
  display:inline-flex!important;
  align-items:center!important;
  justify-content:center!important;
  padding:0!important;
  line-height:1!important;
  background:var(--wjx-fontcolor,#363636)!important;
}
#page-header #nav[data-home-nav] #nav-totop .totopbtn #percent{
  position:absolute!important;
  inset:0!important;
  z-index:1;
  display:flex!important;
  align-items:center!important;
  justify-content:center!important;
  margin:0!important;
  padding:0!important;
  min-width:0!important;
  font-size:12px!important;
  font-weight:600!important;
  line-height:1!important;
  color:var(--wjx-card-bg,#fff)!important;
}
/*
 * Dropdown: old-site vertical white card under parent.
 * Keep display toggled but kill theme animation delay; only opacity fades.
 */
#page-header #nav[data-home-nav] #menus .menus_item_child,
#page-header #nav[data-home-nav] #menus .menus_item_child .nav-item,
#page-header #nav[data-home-nav] #menus .menus_item_child .site-page,
#page-header #nav[data-home-nav] #menus .menus_item_child a,
#page-header #nav[data-home-nav] #menus .menus_item_child button,
#page-header #nav[data-home-nav] #menus .menus_item_child span,
#page-header #nav[data-home-nav] #menus .menus_item_child i{
  color:var(--wjx-fontcolor,#363636)!important;
  text-shadow:none!important;
  filter:none!important;
}
#page-header #nav[data-home-nav] #menus .menus_items > .menus_item > .menus_item_child{
  top:100%!important;
  margin-top:0!important;
  left:50%!important;
  right:auto!important;
  transform:translateX(-50%) translateZ(0);
  z-index:220!important;
  min-width:180px;
  width:max-content;
  max-width:min(280px,70vw);
  padding:8px!important;
  /* Keep flex always — only fade opacity/visibility to avoid hover switch jank. */
  display:flex!important;
  flex-direction:column!important;
  align-items:stretch!important;
  gap:2px;
  opacity:0;
  visibility:hidden;
  pointer-events:none;
  background:rgba(255,255,255,.98)!important;
  border:1px solid rgba(15,23,42,.08)!important;
  border-radius:16px!important;
  box-shadow:0 8px 24px -8px rgba(44,45,48,.12)!important;
  backdrop-filter:none!important;
  -webkit-backdrop-filter:none!important;
  white-space:normal!important;
  animation:none!important;
  transition:opacity .12s ease,visibility .12s ease!important;
  contain:layout style;
}
#page-header #nav[data-home-nav] #menus .menus_items > .menus_item > .menus_item_child::before{
  top:-14px!important;
  height:18px!important;
  left:0;
  width:100%;
  content:"";
  position:absolute;
}
#page-header #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .menus_item_child,
#page-header #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .menus_item_child{
  opacity:1!important;
  visibility:visible!important;
  pointer-events:auto!important;
}
#page-header #nav[data-home-nav] #menus .menus_item_child > .recursion_menus_item{
  display:flex!important;
  flex-direction:column!important;
  align-items:stretch!important;
  width:100%!important;
  margin:0!important;
  padding:0!important;
  border-radius:0!important;
  list-style:none!important;
}
#page-header #nav[data-home-nav] #menus .menus_item_child > .recursion_menus_item > .nav-item,
#page-header #nav[data-home-nav] #menus .menus_item_child > .recursion_menus_item > .site-page,
#page-header #nav[data-home-nav] #menus .menus_item_child > .recursion_menus_item > a{
  display:flex!important;
  align-items:center!important;
  justify-content:flex-start!important;
  gap:8px!important;
  width:100%!important;
  min-height:32px;
  margin:0!important;
  padding:6px 10px!important;
  border-radius:8px!important;
  letter-spacing:0!important;
  font-size:14px!important;
  font-weight:500!important;
  line-height:1.35!important;
  box-shadow:none!important;
  transform:none!important;
  transition:background-color .12s ease,color .12s ease!important;
}
#page-header #nav[data-home-nav] #menus .menus_item_child > .recursion_menus_item > .nav-item i,
#page-header #nav[data-home-nav] #menus .menus_item_child > .recursion_menus_item > .site-page i,
#page-header #nav[data-home-nav] #menus .menus_item_child > .recursion_menus_item > a i{
  flex:0 0 16px;
  width:16px;
  margin:0!important;
  font-size:14px!important;
  line-height:1!important;
}
#page-header #nav[data-home-nav] #menus .menus_item_child .nav-item:hover,
#page-header #nav[data-home-nav] #menus .menus_item_child .site-page:hover,
#page-header #nav[data-home-nav] #menus .menus_item_child a:hover,
#page-header #nav[data-home-nav] #menus .menus_item_child .nav-item:hover i,
#page-header #nav[data-home-nav] #menus .menus_item_child .site-page:hover i,
#page-header #nav[data-home-nav] #menus .menus_item_child a:hover i,
#page-header #nav[data-home-nav] #menus .menus_item_child .nav-item:hover span,
#page-header #nav[data-home-nav] #menus .menus_item_child .site-page:hover span,
#page-header #nav[data-home-nav] #menus .menus_item_child a:hover span{
  /* Restore previous strong filled hover (not pale tint). */
  color:var(--wjx-card-bg,#fff)!important;
  background:var(--wjx-lighttext,var(--wjx-theme,#3b82f6))!important;
  transform:none!important;
  box-shadow:none!important;
}
#page-header #nav[data-home-nav] .back-home-button .back-menu-list-groups,
#page-header #nav[data-home-nav] .back-home-button .back-menu-list-groups *{
  color:var(--wjx-fontcolor,#363636)!important;
  text-shadow:none!important;
  filter:none!important;
}
#page-header #nav[data-home-nav] .back-home-button .back-menu-list-groups{
  background:rgba(255,255,255,.96)!important;
  border:1px solid rgba(15,23,42,.08);
  box-shadow:0 10px 28px rgba(15,23,42,.16);
}
#page-header #nav[data-home-nav] .back-home-button .back-menu-list-groups .back-menu-item:hover,
#page-header #nav[data-home-nav] .back-home-button .back-menu-list-groups .back-menu-item:hover *{
  color:var(--wjx-card-bg,#fff)!important;
  background:var(--wjx-lighttext,var(--wjx-theme,#3b82f6))!important;
}

/* Non-home pages: same chrome as scrolled home nav */
#page-header:not(.full_page) #nav[data-home-nav]{
  background:var(--wjx-card-bg,#f7f9fe)!important;
  backdrop-filter:none!important;
  -webkit-backdrop-filter:none!important;
  border:0!important;
  box-shadow:none!important;
  outline:0!important;
  filter:none!important;
}
#page-header:not(.full_page) #nav[data-home-nav] #site-name,
#page-header:not(.full_page) #nav[data-home-nav] #site-name span,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item > .nav-item,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item > .site-page,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item > .nav-item i,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item > .site-page i,
#page-header:not(.full_page) #nav[data-home-nav] #nav-right .nav-item:not(.totopbtn),
#page-header:not(.full_page) #nav[data-home-nav] #nav-right i,
#page-header:not(.full_page) #nav[data-home-nav] .back-home-button > .back-home-button-icon{
  color:var(--wjx-fontcolor,#3c3c43)!important;
  text-shadow:none!important;
  filter:none!important;
  font-weight:500;
}
#page-header:not(.full_page) #nav[data-home-nav] #site-name .oneblog-nav-logo{
  box-shadow:0 0 0 1.5px rgba(15,23,42,.08);
}
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .nav-item,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .site-page,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .nav-item,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .site-page{
  color:var(--wjx-card-bg,#fff)!important;
  background:var(--wjx-lighttext,var(--wjx-theme,#3b82f6))!important;
}
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .nav-item i,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .site-page i,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .nav-item span,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:hover > .site-page span,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .nav-item i,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .site-page i,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .nav-item span,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items > .menus_item:focus-within > .site-page span{
  color:var(--wjx-card-bg,#fff)!important;
}
#page-header.nav-fixed #nav[data-home-nav] #menus .menus_items,
#page-header.nav-fixed.nav-visible #nav[data-home-nav] #menus .menus_items,
#page-header:not(.full_page) #nav[data-home-nav] #menus .menus_items{
  display:flex!important;
  opacity:1!important;
  visibility:visible!important;
  top:0!important;
  transform:none!important;
  position:relative!important;
}
`}(),function(){let e=document.querySelector(`#page-header #nav[data-home-nav] #site-name`);if(!e||e.querySelector(`img.oneblog-nav-logo`))return;let t=document.createElement(`img`);t.className=`oneblog-nav-logo`,t.src=`/img/logo.webp`,t.alt=``,t.width=30,t.height=30,t.decoding=`async`,e.prepend(t)}(),function(){let e=document.querySelector(`#page-header #nav[data-home-nav] #blog_name`),t=e?.querySelector(`#site-name`),n=e?.querySelector(`.back-home-button`);e&&t&&n&&t.nextElementSibling!==n&&t.insertAdjacentElement(`afterend`,n)}(),document.querySelectorAll(`#page-header #nav[data-home-nav] #menus .menus_items > .menus_item`).forEach(e=>{let n=e.querySelector(`:scope > .nav-item, :scope > .site-page, :scope > a, :scope > button`);if(!n||n.dataset.oneblogMenuIcon===`1`)return;let r=(n.querySelector(`span`)?.textContent||n.textContent||``).replace(/\s+/g,` `).trim(),i=t[r];if(i&&!n.querySelector(`.oneblog-menu-icon`)){let e=document.createElement(`i`);e.className=`oneblog-menu-icon ${i}`,e.setAttribute(`aria-hidden`,`true`),n.prepend(e)}if(e.querySelector(`:scope > .menus_item_child`)&&!n.querySelector(`.oneblog-menu-caret`)){let e=document.createElement(`i`);e.className=`oneblog-menu-caret icon-angle-down`,e.setAttribute(`aria-hidden`,`true`),n.append(e)}n.dataset.oneblogMenuIcon=`1`}),document.querySelector(`#page-header.full_page`)&&(function(){let e=document.querySelector(`#page-header.full_page #site-title`);e&&e.dataset.oneblogHeroTitle!==`1`&&(e.textContent=`One Blog 🎉`,e.dataset.oneblogHeroTitle=`1`)}(),function(){let e=document.querySelector(`#page-header.full_page`);e&&(e.querySelector(`svg.hero-waves`)||e.insertAdjacentHTML(`beforeend`,`
<svg class="hero-waves" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto" aria-hidden="true">
  <defs>
    <path id="oneblog-gentle-wave" d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z"></path>
  </defs>
  <rect class="hero-waves__seal" x="-80" y="46" width="320" height="24"></rect>
  <g class="parallax">
    <g class="parallax-wave parallax-wave-1">
      <use class="wave-layer wave-layer--1" href="#oneblog-gentle-wave" x="-128" y="0"></use>
      <use class="wave-layer wave-layer--1" href="#oneblog-gentle-wave" x="48" y="0"></use>
      <use class="wave-layer wave-layer--1" href="#oneblog-gentle-wave" x="224" y="0"></use>
    </g>
    <g class="parallax-wave parallax-wave-2">
      <use class="wave-layer wave-layer--2" href="#oneblog-gentle-wave" x="-128" y="0"></use>
      <use class="wave-layer wave-layer--2" href="#oneblog-gentle-wave" x="48" y="0"></use>
      <use class="wave-layer wave-layer--2" href="#oneblog-gentle-wave" x="224" y="0"></use>
    </g>
  </g>
</svg>`))}()))}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,n,{once:!0}):n(),document.addEventListener(`astro:page-load`,n)})(),(()=>{let e=[{id:`oneblog-tab-threads`,title:`动态`,href:`/threads/`},{id:`oneblog-tab-docs`,title:`文档库`,href:`/collections/`}];function t(){(function(){let e=document.getElementById(`oneblog-home-feed-style`);e||(e=document.createElement(`style`),e.id=`oneblog-home-feed-style`,document.head.appendChild(e)),e.textContent=`
/* Old site has no "博客文章" heading under the category bar. */
#recent-posts .oneblog-section-title{
  display:none!important;
}
#category-bar{
  margin-bottom:0!important;
}
@media (min-width:901px){
  body:has(#page-header.full_page) #recent-posts{
    column-gap:28px!important;
    row-gap:28px!important;
  }
  body:has(#page-header.full_page) #recent-posts > #category-bar{
    margin-bottom:-16px!important;
  }
}
#category-bar .category-bar-item.select a{
  color:#fff!important;
  background:var(--wjx-theme,#1b7898)!important;
  border-radius:999px;
  padding:.28rem .9rem;
}
#category-bar .category-bar-item a{
  border-radius:999px;
  padding:.28rem .75rem;
  transition:background .18s,color .18s;
}
#category-bar .category-bar-item:not(.select) a:hover{
  background:color-mix(in srgb,var(--wjx-theme,#1b7898) 12%,transparent);
  color:var(--wjx-theme,#1b7898);
}
#recent-posts > .recent-post-item .unvisited-post,
#recent-posts > .recent-post-item .sticky-warp,
#recent-posts > .recent-post-item .recent-post-info-top-tips{display:none!important}
#recent-posts > .recent-post-item .post_cover{position:relative!important;border-radius:15px 15px 0 0!important}
/* Theme pads title 0 32px — kills left/right gutters to match old compact cards. */
#recent-posts > .recent-post-item .recent-post-info{
  display:flex!important;flex-direction:column!important;flex:1 1 auto!important;
  padding:12.8px 14.4px 12.48px!important;box-sizing:border-box!important;
}
#recent-posts > .recent-post-item .recent-post-info-top{
  padding:0!important;margin:0!important;width:100%!important;max-width:100%!important;
  box-sizing:border-box!important;position:static!important;
}
#recent-posts > .recent-post-item .article-title,
#recent-posts > .recent-post-item .content{
  width:100%!important;max-width:100%!important;padding:0!important;
  box-sizing:border-box!important;
}
#recent-posts > .recent-post-item .article-title{
  min-height:calc(15.2px * 1.38 * 2)!important;
}
#recent-posts > .recent-post-item .oneblog-feed-badge{
  position:absolute;top:10px;left:10px;z-index:3;
  display:inline-flex;align-items:center;gap:4px;
  padding:2px 8px;border-radius:6px;
  background:#f97316;color:#fff;
  font-size:12px;font-weight:650;line-height:1.4;
  box-shadow:0 2px 8px rgba(0,0,0,.18);
  pointer-events:none;
}
#recent-posts > .recent-post-item .oneblog-feed-badge.is-doc{background:#0ea5e9}
#recent-posts > .recent-post-item .article-meta-wrap{
  display:flex!important;flex-wrap:nowrap!important;align-items:center!important;
  justify-content:flex-start!important;gap:8px!important;
  margin-top:auto!important;padding:6px 0 0!important;
  font-size:11.2px!important;line-height:1.6;
  color:color-mix(in srgb,#574f4e 95%,transparent)!important;
  overflow:hidden;width:100%!important;
}
#recent-posts > .recent-post-item .article-meta-wrap .oneblog-meta-item{
  display:inline-flex!important;align-items:center!important;gap:4.48px!important;
  min-width:0;flex:0 1 auto;
  color:inherit!important;text-decoration:none!important;
  font-size:11.2px!important;line-height:1.6;
  white-space:nowrap;
}
#recent-posts > .recent-post-item .article-meta-wrap .oneblog-meta-item svg{
  width:13px!important;height:13px!important;flex:0 0 auto!important;display:block!important;overflow:visible!important;
}
#recent-posts > .recent-post-item .article-meta-wrap .oneblog-meta-item a,
#recent-posts > .recent-post-item .article-meta-wrap .oneblog-meta-item span,
#recent-posts > .recent-post-item .article-meta-wrap .oneblog-meta-item time{
  color:inherit!important;font-size:inherit!important;
  text-decoration:none!important;padding:0!important;margin:0!important;
  background:none!important;border:0!important;
}
#recent-posts > .recent-post-item .article-meta-wrap .tags-punctuation::before{content:none!important}
/* Profile card visuals live in sidebar-cards-enhance.js (blogger-card port). */
`})(),function(){let t=document.querySelector(`#category-bar-home a`);t&&t.textContent.trim()===`首页`&&(t.textContent=`博客`);let n=document.querySelector(`#category-bar-items`);if(!n||n.dataset.oneblogTabs===`1`)return;let r=document.querySelector(`#category-bar-home`),i=r;for(let t of e){if(document.getElementById(t.id))continue;let e=location.pathname.replace(/\/+$/,`/`)===t.href,a=document.createElement(`div`);a.className=`category-bar-item`+(e?` select`:``),a.id=t.id;let o=document.createElement(`a`);o.href=t.href,o.textContent=t.title,a.appendChild(o),i?i.insertAdjacentElement(`afterend`,a):n.prepend(a),i=a,e&&r?.classList.remove(`select`)}n.dataset.oneblogTabs=`1`}(),document.querySelectorAll(`#recent-posts .oneblog-section-title`).forEach(e=>e.remove()),function(){let e=document.querySelector(`#recent-posts`),t=[...document.querySelectorAll(`#recent-posts > .recent-post-item[data-post-url]`)],n=[];if(t.forEach(e=>{let t=(e.getAttribute(`data-post-url`)||``).includes(`/collections/`),r=e.classList.contains(`pinned-post-item`),i=e.querySelector(`.post_cover`),a=e.querySelector(`.oneblog-feed-badge, .oneblog-doc-badge`);!a&&(t||r)&&(a=document.createElement(`span`),a.className=`oneblog-feed-badge`),a&&(r?(a.textContent=`推荐`,a.classList.remove(`is-doc`)):t&&(a.textContent=`文档`,a.classList.add(`is-doc`)),i?i.appendChild(a):e.prepend(a)),e.querySelectorAll(`.unvisited-post, .sticky-warp`).forEach(e=>e.remove());let o=e.querySelector(`.recent-post-info-top-tips`),s=o?.querySelector(`.original`),c=e.querySelector(`.article-meta-wrap`);if(c&&c.dataset.oneblogMeta!==`1`){let e=c.querySelector(`.post-meta-date time, .post-meta-date`),t=(e?.getAttribute?.(`title`)||e?.getAttribute?.(`datetime`)||e?.textContent||``).trim().slice(0,10)||(e?.textContent||``).trim(),n=s||c.querySelector(`.oneblog-meta-category a, .article-meta__categories, .original`),r=c.querySelector(`.article-meta__tags`);if(c.innerHTML=``,t){let e=document.createElement(`span`);e.className=`oneblog-meta-item meta-date`,e.innerHTML=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg><span>${t}</span>`,c.appendChild(e)}if(n){let e=document.createElement(`span`);e.className=`oneblog-meta-item meta-category`;let t=document.createElement(`a`);t.href=n.getAttribute?.(`href`)||n.href||`#`,t.textContent=(n.textContent||``).trim(),e.innerHTML=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,e.appendChild(t),c.appendChild(e)}if(r){let e=document.createElement(`span`);e.className=`oneblog-meta-item meta-tags`;let t=document.createElement(`a`);t.href=r.getAttribute(`href`)||`#`,t.textContent=(r.textContent||``).trim(),e.innerHTML=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><line x1="7" y1="7" x2="7.01" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round"></line></svg>`,e.appendChild(t),c.appendChild(e)}c.dataset.oneblogMeta=`1`}o?.remove(),r&&n.push(e)}),e&&n.length&&e.getAttribute(`data-ob-feed-ready`)!==`1`){let t=e.querySelector(`.oneblog-section-title`)||e.querySelector(`#category-bar`);n.slice().reverse().forEach(n=>{t?t.insertAdjacentElement(`afterend`,n):e.prepend(n)}),e.setAttribute(`data-ob-feed-ready`,`1`)}}(),document.querySelectorAll(`#aside-content .card-widget .item-headline`).forEach(e=>{let t=(e.textContent||``).replace(/\s+/g,` `).trim();if(t===`分类`||t.endsWith(`分类`)&&!t.includes(`文章`)){let t=e.querySelector(`span`)||e;t.textContent.trim()===`分类`&&(t.textContent=`文章分类`)}if(t===`标签`||t===`Tags`){let t=e.querySelector(`span`)||e;[`标签`,`Tags`].includes(t.textContent.trim())&&(t.textContent=`热门标签`)}})}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,t,{once:!0}):t(),document.addEventListener(`astro:page-load`,t)})(),(()=>{let e=`oneblog-sidebar-cards-style`,t=`oneblog-announcement-card`,n=`oneblog-siteinfo-card`,r=`
#aside-content .oneblog-side-card{
  background:var(--wjx-card-bg,#fff);
  border-radius:16px;
  box-shadow:rgba(44,45,48,.03) 0 1px 2px,rgba(44,45,48,.04) 0 6px 18px;
  border:0;
  margin-top:0;
  margin-bottom:16.8px;
  overflow:hidden;
}
#aside-content .oneblog-side-card__header{
  display:flex;
  align-items:center;
  gap:8px;
  padding:15.2px 19.2px;
  border-bottom:1px solid var(--wjx-card-border,#e3e8f7);
  font-size:15.6px;
  font-weight:650;
  line-height:1.6;
  color:var(--wjx-fontcolor,#1a1816);
}
#aside-content .oneblog-side-card__header i{
  color:var(--wjx-theme,#1b7898);
  font-size:16px;
}
#aside-content #${t} .oneblog-announce-body{
  padding:24px 20px;
}
#aside-content #${t} .oneblog-announce-title{
  margin:0 0 16px;
  font-size:20px;
  font-weight:700;
  line-height:1.4;
  color:var(--wjx-fontcolor,#1a1816);
}
#aside-content #${t} .oneblog-announce-desc{
  margin:0;
  font-size:15.2px;
  line-height:1.7;
  color:rgb(75,85,99);
}
#aside-content #${t} .oneblog-announce-footer{
  margin-top:16px;
}
#aside-content #${t} .oneblog-announce-link{
  display:inline-flex;
  align-items:center;
  gap:5.6px;
  font-size:14px;
  font-weight:500;
  line-height:1.6;
  color:var(--wjx-theme,#1b7898);
  text-decoration:none;
}
#aside-content #${t} .oneblog-announce-link:hover{
  opacity:.85;
}
#aside-content #${n} .oneblog-siteinfo-body{
  padding:12px 16px 14px;
}
#aside-content #${n} .oneblog-info-list{
  display:flex;
  flex-direction:column;
  gap:4px;
}
#aside-content #${n} .oneblog-info-item{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  min-height:20px;
  line-height:1.4;
}
#aside-content #${n} .oneblog-info-label{
  font-size:14px;
  font-weight:400;
  color:rgb(75,85,99);
}
#aside-content #${n} .oneblog-info-value{
  font-size:14px;
  font-weight:400;
  color:var(--wjx-fontcolor,#1a1816);
  text-align:right;
  white-space:nowrap;
}
#aside-content #${n} .oneblog-info-num{
  font-weight:600;
}

/*
 * 个人卡片：完整对齐 onedayxyy.cn .blogger-card
 * （独立背景图 + 头像状态表情 + 毛玻璃社交图标 + 正常文档流）
 */
body:has(#page-header.full_page) #aside-content .card-info{
  position:relative!important;
  padding:0!important;
  background:#1e293b!important;
  overflow:hidden!important;
  isolation:isolate!important;
  min-height:0!important;
  border:0!important;
}
body:has(#page-header.full_page) #aside-content .card-info .ob-blogger-bg{
  position:absolute!important;inset:0!important;z-index:0!important;
  width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;
  pointer-events:none!important;user-select:none!important;border-radius:inherit!important;
}
body:has(#page-header.full_page) #aside-content .card-info .card-content{
  position:relative!important;z-index:1!important;
  min-height:0!important;
  padding:32px 20px 28px!important;
  background:transparent!important;background-image:none!important;
  display:flex!important;flex-direction:column!important;align-items:center!important;
  justify-content:flex-start!important;text-align:center!important;
  border-radius:inherit!important;overflow:visible!important;
}
body:has(#page-header.full_page) #aside-content .card-info .card-info-avatar,
body:has(#page-header.full_page) #aside-content .card-info .author-info__top-group{
  position:static!important;left:auto!important;right:auto!important;top:auto!important;
  width:100%!important;max-width:100%!important;height:auto!important;
  margin:0!important;padding:0!important;
  display:flex!important;flex-direction:column!important;align-items:center!important;
}
body:has(#page-header.full_page) #aside-content .card-info .ob-avatar-wrap{
  position:relative!important;left:auto!important;right:auto!important;top:auto!important;
  width:120px!important;max-width:120px!important;height:120px!important;
  margin:0 auto 16px!important;display:block!important;flex:0 0 auto!important;
}
body:has(#page-header.full_page) #aside-content .card-info .author-info__sayhi{display:none!important}
body:has(#page-header.full_page) #aside-content .card-info .avatar-img,
body:has(#page-header.full_page) #aside-content .card-info .responsive-image,
body:has(#page-header.full_page) #aside-content .card-info picture.responsive-image,
body:has(#page-header.full_page) #aside-content .card-info .ob-avatar-wrap picture{
  position:static!important;left:auto!important;right:auto!important;top:auto!important;inset:auto!important;float:none!important;
  display:block!important;margin:0!important;width:120px!important;height:120px!important;
}
body:has(#page-header.full_page) #aside-content .card-info .avatar-img{
  width:120px!important;height:120px!important;border-radius:50%!important;
  box-shadow:0 0 0 3px rgba(255,255,255,.85);object-fit:cover!important;
  transition:transform .6s linear!important;transform:rotate(0);
}
body:has(#page-header.full_page) #aside-content .card-info .ob-avatar-wrap:hover .avatar-img{
  transform:rotate(360deg);
}
body:has(#page-header.full_page) #aside-content .card-info .ob-status-icon{
  position:absolute!important;bottom:2px!important;right:2px!important;z-index:2;
  display:flex!important;align-items:center!important;justify-content:center!important;
  line-height:1!important;font-size:18px!important;pointer-events:none;
  filter:drop-shadow(0 1px 2px rgba(0,0,0,.35));
}
body:has(#page-header.full_page) #aside-content .card-info .author-info__name{
  position:static!important;width:100%!important;
  font-size:20.8px!important;font-weight:700!important;line-height:1.4!important;
  margin:0 0 8px!important;text-align:center!important;color:#fff!important;
  text-shadow:0 1px 2px rgba(0,0,0,.75),0 2px 12px rgba(0,0,0,.5);
}
body:has(#page-header.full_page) #aside-content .card-info .author-info__description,
body:has(#page-header.full_page) #aside-content .card-info .author-info__desc{
  position:static!important;left:auto!important;right:auto!important;bottom:auto!important;
  width:100%!important;margin:0!important;order:4;
  font-size:14.4px!important;line-height:1.6!important;text-align:center!important;
  color:#fff!important;text-shadow:0 1px 2px rgba(0,0,0,.75),0 2px 12px rgba(0,0,0,.5);
}
body:has(#page-header.full_page) #aside-content .card-info .banner-button-group{display:none!important}
body:has(#page-header.full_page) #aside-content .card-info .card-info-social-icons,
body:has(#page-header.full_page) #aside-content .card-info .ob-social-icons{
  position:static!important;left:auto!important;right:auto!important;bottom:auto!important;
  width:100%!important;max-width:100%!important;box-sizing:border-box!important;
  margin:16px 0 12px!important;padding:0!important;z-index:2;order:3;
  display:flex!important;justify-content:center!important;flex-wrap:wrap!important;gap:10.4px!important;
}
body:has(#page-header.full_page) #aside-content .card-info .ob-social-icons .ob-social-icon{
  width:40px!important;height:40px!important;min-width:40px!important;min-height:40px!important;margin:0!important;
  border-radius:50%!important;
  /* Dark glass — no backdrop-filter (it bled into milky blobs). White glyphs need dark base. */
  background:rgba(0,0,0,.38)!important;
  border:1px solid rgba(255,255,255,.28)!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  overflow:hidden!important;isolation:isolate;
  display:inline-flex!important;align-items:center!important;justify-content:center!important;
  text-decoration:none!important;flex-shrink:0!important;
  box-shadow:0 2px 8px rgba(0,0,0,.22);
  transition:background-color .25s ease,transform .25s ease,box-shadow .25s ease,border-color .25s ease;
}
body:has(#page-header.full_page) #aside-content .card-info .ob-social-icons .ob-social-icon:hover{
  background:rgba(13,91,209,.9)!important;
  border-color:rgba(255,255,255,.5)!important;
  transform:translateY(-3px) scale(1.08);
  box-shadow:0 4px 12px rgba(0,0,0,.35);
}
body:has(#page-header.full_page) #aside-content .card-info .ob-social-icons .ob-social-icon img{
  /* Theme absolute-positions card-info a>img for avatar; keep social glyphs in-flow or overflow clips them. */
  position:static!important;inset:auto!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;
  width:20px!important;height:20px!important;max-width:20px!important;max-height:20px!important;
  margin:0!important;display:block!important;object-fit:contain!important;
  /* Crisp white glyph only — no drop-shadow halos. */
  filter:brightness(0) invert(1);
}
body:has(#page-header.full_page) #aside-content .card-info .card-info-social-icons .social-icon,
body:has(#page-header.full_page) #aside-content .card-info .card-info-social-icons i{display:none!important}

body:has(#page-header.full_page) #aside-content .item-headline{
  margin:0!important;padding:15.2px 19.2px!important;font-size:15.6px!important;font-weight:650!important;line-height:1.6!important;
  border-bottom:1px solid var(--wjx-card-border,#e3e8f7);
}
body:has(#page-header.full_page) #aside-content .item-headline i{font-size:16px!important;color:var(--wjx-theme,#0e7490)!important;margin-right:6px}
body:has(#page-header.full_page) #aside-content .card-tags>.item-headline:empty,
body:has(#page-header.full_page) #aside-content .card-tags>.item-headline:not(:first-child){display:none!important}

body:has(#page-header.full_page) #aside-content .card-categories .aside-list{display:block!important;width:100%!important;padding:12px 16px 14px!important;margin:0!important}
body:has(#page-header.full_page) #aside-content .card-categories .card-category-list{
  display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;gap:0!important;width:100%!important;padding:0!important;margin:0!important;list-style:none!important;
}
body:has(#page-header.full_page) #aside-content .card-categories .card-category-list-item{
  width:100%!important;max-width:100%!important;flex:0 0 auto!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;
}
/* Theme sets flex-direction:column on these anchors — force row. */
#aside-content .card-categories ul.card-category-list > .card-category-list-item a,
#aside-content .card-categories .card-category-list-link,
body:has(#page-header.full_page) #aside-content .card-categories .card-category-list-link{
  display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;
  align-items:center!important;justify-content:space-between!important;align-content:unset!important;
  gap:12px!important;width:100%!important;box-sizing:border-box!important;min-height:0!important;height:auto!important;
  padding:5px 8px!important;margin:0!important;border-radius:2px!important;border:0!important;border-left:2px solid transparent!important;
  background:transparent!important;box-shadow:none!important;font-size:14px!important;line-height:1.4!important;color:inherit!important;text-decoration:none!important;
  transition:background-color .2s,border-color .2s,color .2s;
}
body:has(#page-header.full_page) #aside-content .card-categories .card-category-list-link:hover{
  background:color-mix(in srgb,var(--wjx-theme,#0e7490) 5%,transparent)!important;border-left-color:var(--wjx-theme,#0e7490)!important;
}
body:has(#page-header.full_page) #aside-content .card-categories .card-category-list-name{
  flex:1 1 0%!important;width:auto!important;max-width:none!important;font-size:14px!important;font-weight:500!important;line-height:1.4!important;
  text-align:left!important;color:var(--wjx-fontcolor,#1a1816)!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
}
body:has(#page-header.full_page) #aside-content .card-categories .card-category-list-count{
  display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;
  min-width:24px!important;height:19px!important;padding:0 7.2px!important;margin:0!important;border:0!important;border-radius:10px!important;
  background:color-mix(in srgb,var(--wjx-theme,#229bc3) 12%,transparent)!important;color:rgb(55,65,81)!important;
  font-size:12px!important;font-weight:600!important;line-height:1.4!important;
}
body:has(#page-header.full_page) #aside-content .card-categories .card-category-list-link:hover .card-category-list-count{
  background:var(--wjx-theme,#0e7490)!important;color:#fff!important;
}
body:has(#page-header.full_page) #aside-content .card-categories .ob-category-more{display:flex!important;justify-content:flex-end!important;padding:4px 8px 2px!important}
body:has(#page-header.full_page) #aside-content .card-categories .ob-category-more a{color:var(--wjx-theme,#0e7490)!important;font-size:14px!important;font-weight:500!important;text-decoration:none!important}

body:has(#page-header.full_page) #aside-content .card-tag-cloud{
  padding:10.4px 13.6px 12.8px!important;display:flex!important;flex-wrap:wrap!important;align-content:flex-start!important;gap:5px 6px!important;
}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a,
body:has(#page-header.full_page) #aside-content .card-tag-cloud a.tag-item{
  display:inline-flex!important;align-items:baseline!important;gap:3px!important;height:24px!important;margin:0!important;padding:0 10px!important;
  border-radius:3px!important;border:1px solid!important;box-shadow:none!important;font-size:13px!important;font-weight:500!important;
  line-height:24px!important;text-decoration:none!important;
  transition:transform .25s cubic-bezier(.4,0,.2,1),box-shadow .25s;
}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a:hover{
  transform:translateY(-2px) scale(1.05);box-shadow:rgba(0,0,0,.15) 0 2px 8px!important;background:inherit!important;color:inherit!important;
}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a sup{
  position:relative!important;top:-6px!important;margin-left:2px!important;font-size:11px!important;font-weight:600!important;line-height:1!important;color:inherit!important;
}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a:nth-child(7n+1){background:#eff6ff!important;border-color:#bfdbfe!important;color:#1e40af!important}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a:nth-child(7n+2){background:#faf5ff!important;border-color:#e9d5ff!important;color:#5b21b6!important}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a:nth-child(7n+3){background:#fdf2f8!important;border-color:#fbcfe8!important;color:#9d174d!important}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a:nth-child(7n+4){background:#ecfdf5!important;border-color:#a7f3d0!important;color:#065f46!important}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a:nth-child(7n+5){background:#fffbeb!important;border-color:#fde68a!important;color:#92400e!important}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a:nth-child(7n+6){background:#ecfeff!important;border-color:#a5f3fc!important;color:#155e75!important}
body:has(#page-header.full_page) #aside-content .card-tag-cloud a:nth-child(7n+7){background:#eef2ff!important;border-color:#c7d2fe!important;color:#3730a3!important}
`;function i(e,t){return`<div class="oneblog-info-item"><span class="oneblog-info-label">${e}</span><span class="oneblog-info-value">${t}</span></div>`}async function a(e){try{let t=await fetch(e,{credentials:`same-origin`});return t.ok?await t.json():null}catch{return null}}async function o(){let o=document.querySelector(`#aside-content`);if(!o)return;if(function(){let e=location.pathname||``;return!!(document.querySelector(`#card-toc`)||document.querySelector(`.collection-layout, #body-wrap.post, #post`)||/^\/articles\/[^/]+\/?$/.test(e)||/^\/collections\/[^/]+\/.+/.test(e))}()){{let e=document.querySelector(`#aside-content`);e&&e.querySelector(`#card-toc`)&&e.querySelectorAll(`.card-widget:not(#card-toc), .oneblog-side-card`).forEach(e=>{e.id!==`card-toc`&&e.remove()})}return}if(!o.querySelector(`.card-widget`))return;(function(){let t=document.getElementById(e);t||(t=document.createElement(`style`),t.id=e,document.head.appendChild(t)),t.textContent=r})(),function(){let e=document.querySelector(`#aside-content .card-info`);if(!e)return;let t=e.querySelector(`.card-content`);if(!t||e.dataset.obBlogger===`1`&&e.querySelector(`.ob-blogger-bg`)&&t.querySelector(`.ob-avatar-wrap`)&&t.querySelector(`.ob-social-icons`))return;let n=e.querySelector(`.ob-blogger-bg`);n||(n=document.createElement(`img`),n.className=`ob-blogger-bg`,n.src=`/img/blogger/card-bg.webp`,n.alt=``,n.setAttribute(`aria-hidden`,`true`),n.decoding=`async`,n.loading=`lazy`,e.insertBefore(n,e.firstChild)),t.style.backgroundImage=`none`;let r=t.querySelector(`.card-info-avatar`)||t.querySelector(`.author-info__top-group`)||t,i=t.querySelector(`.ob-avatar-wrap`);if(!i){i=document.createElement(`div`),i.className=`ob-avatar-wrap`;let e=r.querySelector(`picture, .avatar-img`);if(e){let n=r.querySelector(`img.avatar-img`);n&&(n.src=n.getAttribute(`data-original`)||`/img/avatar.webp`,n.removeAttribute(`srcset`),n.removeAttribute(`sizes`),n.width=120,n.height=120),i.appendChild(e);let a=document.createElement(`span`);a.className=`ob-status-icon`,a.title=`困`,a.textContent=`😪`,i.appendChild(a),r===t?t.insertBefore(i,t.firstChild):r.insertBefore(i,r.firstChild)}}let a=[{title:`GitHub`,href:`https://github.com/iWangJiaxiang/WonderShine`,icon:`/icons/github.svg`},{title:`CNB`,href:`https://cnb.cool/onedayxyy/OneBlog-v2`,icon:`/icons/cnb.svg`},{title:`QQ`,href:`/img/blogger/qq-qr.avif`,icon:`/icons/qq.svg`,qr:!0},{title:`微信`,href:`/img/blogger/wechat-qr.avif`,icon:`/icons/weichat.svg`,qr:!0},{title:`RSS`,href:`/rss.xml`,icon:`/icons/rss.svg`}],o=t.querySelector(`.ob-social-icons`);o||(o=document.createElement(`div`),o.className=`ob-social-icons`,a.forEach(e=>{let t=document.createElement(`a`);t.className=`ob-social-icon`+(e.qr?` is-qr`:``),t.href=e.href,t.title=e.title,t.setAttribute(`aria-label`,e.title),e.href.startsWith(`/`)||(t.target=`_blank`,t.rel=`noopener noreferrer`);let n=document.createElement(`img`);n.src=e.icon,n.alt=e.title,n.width=22,n.height=22,n.loading=`lazy`,n.decoding=`async`,t.appendChild(n),o.appendChild(t)})),t.querySelectorAll(`.card-info-social-icons`).forEach(e=>{e.style.display=`none`});let s=t.querySelector(`.author-info__name`),c=t.querySelector(`.author-info__description, .author-info__desc`);i&&i.parentElement!==t&&t.appendChild(i),s&&t.appendChild(s),t.appendChild(o),c&&t.appendChild(c),t.querySelectorAll(`.card-info-avatar, .author-info__top-group`).forEach(e=>{e.querySelector(`.ob-avatar-wrap, .author-info__name, .ob-social-icons`)||(e.style.display=`none`)}),e.querySelector(`.banner-button-group`)?.style.setProperty(`display`,`none`,`important`),e.dataset.obBlogger=`1`}(),function(){let e=document.querySelector(`#aside-content .card-categories`);if(e){let t=e.querySelector(`.item-headline span`);t&&!t.dataset.obLabel&&(t.dataset.obLabel=`1`,t.textContent=`文章分类`),e.querySelectorAll(`.card-category-list-link`).forEach(e=>{e.style.setProperty(`display`,`flex`,`important`),e.style.setProperty(`flex-direction`,`row`,`important`),e.style.setProperty(`flex-wrap`,`nowrap`,`important`),e.style.setProperty(`align-items`,`center`,`important`),e.style.setProperty(`justify-content`,`space-between`,`important`)}),e.querySelectorAll(`.card-category-list-name`).forEach(e=>{e.style.setProperty(`width`,`auto`,`important`),e.style.setProperty(`flex`,`1 1 auto`,`important`),e.style.setProperty(`text-align`,`left`,`important`)}),e.querySelectorAll(`.card-category-list-count`).forEach(e=>{e.style.setProperty(`display`,`inline-flex`,`important`)});let n=e.querySelector(`.aside-list`)||e.querySelector(`.card-category-list`)?.parentElement;if(n&&!e.querySelector(`.ob-category-more`)){let e=document.createElement(`div`);e.className=`ob-category-more`,e.innerHTML=`<a href="/categories/">更多 ...</a>`,n.appendChild(e)}}let t=document.querySelector(`#aside-content .card-tags`);if(t){let e=t.querySelector(`.item-headline span`);e&&!e.dataset.obLabel&&(e.dataset.obLabel=`1`,e.textContent=`热门标签`),t.querySelectorAll(`.card-tag-cloud a`).forEach(e=>{e.style.removeProperty(`color`),e.style.fontSize=`13px`})}}();let[s,c]=await Promise.all([a(`/data/sidebar-cards.json`),a(`/data/site-stats.json`)]);s&&(function(e){if(!e)return;let t=document.querySelector(`#aside-content`);if(!t)return;let n=t.querySelector(`.card-info, .card-widget.card-info`),r=t.querySelector(`#card-wechat`)||n;r?r.insertAdjacentElement(`afterend`,e):t.prepend(e)}(function(e){if(!e?.enable||document.getElementById(t))return null;let n=document.createElement(`div`);n.className=`card-widget oneblog-side-card`,n.id=t;let r=e.link||`/about/`,i=e.linkText||`查看详情`;return n.innerHTML=`
      <div class="oneblog-side-card__header">
        <i class="icon-bullhorn" aria-hidden="true"></i>
        <span>${e.header||`重要公告`}</span>
      </div>
      <div class="oneblog-announce-body">
        <h3 class="oneblog-announce-title">${e.title||`OneBlog`}</h3>
        <p class="oneblog-announce-desc">${e.description||``}</p>
        <div class="oneblog-announce-footer">
          <a class="oneblog-announce-link" href="${r}">
            <span>${i}</span>
            <i class="icon-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>`,n}(s.announcement)),function(e){if(!e)return;let t=document.querySelector(`#aside-content .sticky_layout`),n=document.querySelector(`#aside-content`),r=t||n;r&&r.appendChild(e)}(function(e,t){if(!e?.enable||document.getElementById(n))return null;let r=t||{},a=e.startDate||r.startDate||`2024-11-01`,o=document.createElement(`div`);return o.className=`card-widget oneblog-side-card`,o.id=n,o.innerHTML=`
      <div class="oneblog-side-card__header">
        <i class="icon-chart-line" aria-hidden="true"></i>
        <span>${e.header||`站点统计`}</span>
      </div>
      <div class="oneblog-siteinfo-body">
        <div class="oneblog-info-list">
          ${i(`文章数目`,`<span class="oneblog-info-num">${r.articles??`—`}</span> 篇`)}
          ${i(`说说数目`,`<span class="oneblog-info-num">${r.threads??`—`}</span> 篇`)}
          ${i(`分类数`,`<span class="oneblog-info-num">${r.categories??`—`}</span> 个`)}
          ${i(`标签数`,`<span class="oneblog-info-num">${r.tags??`—`}</span> 个`)}
          ${i(`近一周新增`,`<span class="oneblog-info-num">${r.postsWeek??0}</span> 篇`)}
          ${i(`近一月新增`,`<span class="oneblog-info-num">${r.postsMonth??0}</span> 篇`)}
          ${i(`已运行时间`,function(e){let t=new Date(e);if(Number.isNaN(t.getTime()))return`—`;let n=Math.max(0,Math.floor((Date.now()-t.getTime())/864e5)),r=Math.floor(n/365),i=n%365;return r<=0?`<span class="oneblog-info-num">${n}</span> 天`:`<span class="oneblog-info-num">${r}</span> 年 <span class="oneblog-info-num">${i}</span> 天`}(a))}
          ${i(`本站总字数`,`<span class="oneblog-info-num">${function(e){if(!Number.isFinite(e)||e<=0)return`0`;if(e>=1e4){let t=e/1e4;return`${(Math.round(t*10)/10).toString().replace(/\.0$/,``)}w`}return String(e)}(r.words||0)}</span> 字`)}
          ${i(`最后活动时间`,function(e){let t=new Date(e);if(Number.isNaN(t.getTime())||t.getTime()<=0)return`—`;let n=Math.max(0,Math.floor((Date.now()-t.getTime())/864e5));return n<=0?`<span class="oneblog-info-num">今天</span>`:n<30?`<span class="oneblog-info-num">${n}</span> 天前`:n<365?`<span class="oneblog-info-num">${Math.floor(n/30)}</span> 月前`:`<span class="oneblog-info-num">${Math.floor(n/365)}</span> 年前`}(r.lastActivity))}
          ${i(`本站访问`,`<span class="oneblog-info-num"><span id="busuanzi_site_pv">-</span></span> 次`)}
          ${i(`本站访客`,`<span class="oneblog-info-num"><span id="busuanzi_site_uv">-</span></span> 人`)}
          ${i(`首页浏览`,`<span class="oneblog-info-num"><span id="busuanzi_page_pv">-</span></span> 次`)}
          ${i(`首页访客`,`<span class="oneblog-info-num"><span id="busuanzi_page_uv">-</span></span> 人`)}
        </div>
      </div>`,o}(s.siteinfo,c)),s.siteinfo?.enable!==!1&&function(){if(document.getElementById(`oneblog-busuanzi`))return;let e=document.createElement(`script`);e.id=`oneblog-busuanzi`,e.async=!0,e.src=`//busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js`,document.body.appendChild(e)}())}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,o,{once:!0}):o(),document.addEventListener(`astro:page-load`,o)})(),(()=>{let e=`oneblog-footer-style`,t=`oneblog-site-footer`,n=`teek-home-load-ms-v1`,r=`teek-busuanzi-cache-v1`,i=`https://oneblogadmin.onedayxyy.cn/api/busuanzi-snapshot`,a=[{href:`https://gohugo.io/`,title:`原主题基于 Hugo 框架`,src:`/img/footer/Frame-Hugo.svg`},{href:`https://creativecommons.org/licenses/by-nc-sa/4.0/`,title:`内容采用 CC BY-NC-SA 4.0 国际许可协议进行许可`,src:`/img/footer/Copyright-BY-NC-SA-4.0.svg`},{href:`/about/`,title:`本站评论系统使用自建轻量评论`,src:`/img/footer/Comments-Twikoo.svg`},{href:`https://github.com/nextapps-de/flexsearch`,title:`本站搜索服务使用 Flexsearch`,src:`/img/footer/Search-Flexsearch.svg`},{href:`https://edgeone.ai/zh`,title:`本站部署服务使用 0服务器`,src:`/img/footer/Server-Cloud.svg`},{href:`https://edgeone.ai/zh`,title:`本站部署服务使用 EdgeOne`,src:`/img/footer/CDN-EdgeOne.svg`}],o=[`site_pv`,`site_uv`,`page_pv`,`page_uv`,`today_pv`,`today_uv`,`yesterday_pv`,`yesterday_uv`,`month_pv`,`month_uv`],s=[`site_pv`,`site_uv`,`today_pv`,`today_uv`,`yesterday_pv`,`yesterday_uv`,`month_pv`,`month_uv`],c=[`page_pv`,`page_uv`];function l(){return(location.pathname||`/`)+(location.search||``)}function u(){let e=location.pathname||`/`;return e===`/`||e===`/index.html`}function d(){try{let e=localStorage.getItem(r);if(!e)return null;let t=JSON.parse(e);return!t||typeof t!=`object`||t.ts&&Date.now()-t.ts>6048e5?null:t}catch{return null}}function f(e){e&&(o.forEach(t=>{let n=e[t];if(n==null||n===``)return;let r=document.getElementById(`busuanzi_`+t)||document.getElementById(`busuanzi_value_`+t);r&&(r.textContent=n,r.classList.remove(`busuanzi-unavailable`))}),function(e){if(e)try{let t=d()||{site:{},pages:{}};t.site||={},t.pages||={},s.forEach(n=>{e[n]!==void 0&&e[n]!==null&&e[n]!==``&&(t.site[n]=e[n])});let n=l();t.pages[n]||(t.pages[n]={}),c.forEach(r=>{e[r]!==void 0&&e[r]!==null&&e[r]!==``&&(t.pages[n][r]=e[r])}),t.ts=Date.now(),localStorage.setItem(r,JSON.stringify(t))}catch{}}(e))}function p(){[`busuanzi_today_uv`,`busuanzi_today_pv`,`busuanzi_yesterday_uv`,`busuanzi_yesterday_pv`,`busuanzi_month_uv`,`busuanzi_month_pv`].forEach(e=>{let t=document.getElementById(e);if(!t)return;let n=(t.textContent||``).trim();n&&n!==`--`&&n!==`-`||(t.textContent=`--`,t.classList.add(`busuanzi-unavailable`))})}function m(e,t){let n=document.getElementById(`page-load-time`);if(!n||!(e>0)||(n.textContent=(e/1e3).toFixed(2),!t))return;let r=n.closest(`.oneblog-footer-load-time`);r&&r.classList.add(`is-ready`)}function h(){try{let e=typeof performance<`u`&&performance.getEntriesByType&&performance.getEntriesByType(`navigation`)[0];if(e)return e.loadEventEnd>0?e.loadEventEnd:e.duration>0?e.duration:performance.now();if(performance.timing){let e=performance.timing;if(e.loadEventEnd>0&&e.navigationStart>0)return e.loadEventEnd-e.navigationStart;if(e.navigationStart>0)return Date.now()-e.navigationStart}return performance.now()}catch{return 0}}async function g(){try{let e=await fetch(`/version.json`,{cache:`no-cache`});if(!e.ok)return``;let t=await e.json();if(t&&t.buildStamp)return String(t.buildStamp);if(t&&t.date&&t.commit)return`${t.date}-${t.commit}-${t.commitsToday??0}`}catch{}return``}async function _(){let r=document.querySelector(`#footer`);if(!r)return;{let n=document.getElementById(e);n||(n=document.createElement(`style`),n.id=e,document.head.appendChild(n)),n.textContent=`
#footer > #wjx-footer-bar,
#footer > #footer_deal,
#footer > #wjx-footer,
#footer > #footer-bar{
  display:none!important;
}
#footer{
  background:
    linear-gradient(180deg, transparent 0%, rgba(0,0,0,.03) 100%),
    var(--wjx-background, #f7f9fe)!important;
  border-top:1px solid var(--wjx-card-border, rgba(0,0,0,.06))!important;
  padding:0!important;
  margin-top:0!important;
}
#${t}{
  --footer-pad-y:2.75rem;
  --footer-block-gap:.95rem;
  --footer-info-gap:.7rem;
  --footer-accent:var(--wjx-theme,#1b7898);
  --footer-text:var(--wjx-secondtext,#57534e);
  /* WonderShine html rem is ~20px; pin footer to old-site 13px text. */
  font-size:13px!important;
  line-height:1.65;
  width:100%;
  padding:var(--footer-pad-y) 0 2rem;
  position:relative;
  overflow:visible;
  color:var(--footer-text);
}
#${t} .oneblog-footer-container{
  max-width:1200px;
  margin:0 auto;
  padding:0 1.25rem;
  width:100%;
  box-sizing:border-box;
  overflow:visible;
}
@media (min-width:1440px){
  #${t} .oneblog-footer-container{max-width:1400px}
}
@media (min-width:1920px){
  #${t} .oneblog-footer-container{max-width:1600px}
}
#${t} .oneblog-footer-content{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:var(--footer-block-gap);
  text-align:center;
  width:100%;
}
#${t} .oneblog-footer-animals{
  display:flex;
  justify-content:center;
  align-items:center;
  margin:0 0 var(--footer-block-gap);
  min-height:72px;
  pointer-events:none;
  overflow:visible;
}
#${t} .oneblog-footer-animals img{
  max-width:min(640px,100%);
  height:72px;
  width:auto;
  object-fit:contain;
  display:block;
  opacity:.92;
  filter:drop-shadow(0 4px 12px rgba(15,23,42,.08));
}
#${t} .oneblog-footer-services{
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  align-items:center;
  gap:.5rem .65rem;
  line-height:0;
  width:auto;
  max-width:100%;
}
#${t} .oneblog-footer-services a{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  line-height:0;
  opacity:.92;
  border-radius:4px;
  overflow:hidden;
  transition:opacity .2s ease,transform .2s ease;
}
#${t} .oneblog-footer-services a:hover{
  opacity:1;
  transform:translateY(-1px);
}
#${t} .oneblog-footer-services img{
  height:20px!important;
  width:auto!important;
  max-height:20px;
  display:block;
  object-fit:contain;
  border-radius:3px;
}
#${t} .oneblog-footer-info{
  margin:0;
  width:100%;
}
#${t} .oneblog-footer-info-compact{
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  align-items:center;
  gap:var(--footer-info-gap) .75rem;
  font-size:13px!important;
  color:var(--footer-text);
  line-height:1.65;
}
#${t} .oneblog-footer-info-compact .separator{
  color:var(--wjx-secondtext,#57534e);
  margin:0 .15rem;
  font-weight:500;
}
#${t} .oneblog-footer-credit-line{
  display:inline-flex;
  flex-wrap:wrap;
  justify-content:center;
  align-items:center;
  gap:.4rem .55rem;
  max-width:100%;
}
#${t} .oneblog-footer-powered,
#${t} .oneblog-footer-copyright{
  white-space:nowrap;
  color:var(--footer-text);
}
#${t} .oneblog-footer-beian-group{
  display:inline-flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:center;
  gap:.4rem .65rem;
  max-width:100%;
}
#${t} .oneblog-footer-beian a{
  display:inline-flex;
  align-items:center;
  gap:.28rem;
  white-space:nowrap;
  color:var(--footer-accent);
  text-decoration:none;
  font-weight:500;
}
#${t} .oneblog-footer-beian a:hover{
  text-decoration:underline;
}
#${t} .oneblog-footer-beian-icon{
  width:14px;
  height:14px;
  object-fit:contain;
  flex-shrink:0;
  display:block;
}
#${t} .oneblog-footer-info-compact a.oneblog-footer-brand,
#${t} .oneblog-footer-info-compact a.oneblog-footer-author{
  color:var(--footer-accent);
  text-decoration:none;
  font-weight:500;
}
#${t} .oneblog-footer-info-compact a.oneblog-footer-brand:hover,
#${t} .oneblog-footer-info-compact a.oneblog-footer-author:hover{
  text-decoration:underline;
}
#${t} .oneblog-footer-busuanzi{
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  align-items:center;
  gap:.45rem .7rem;
  flex-basis:100%;
  width:100%;
  margin-top:.15rem;
}
#${t} .oneblog-footer-busuanzi .busuanzi-item{
  white-space:nowrap;
  color:var(--footer-text);
}
#${t} .oneblog-footer-busuanzi span[id^="busuanzi_"]{
  color:var(--footer-accent);
  font-weight:600;
  margin-left:.2rem;
}
#${t} .oneblog-footer-busuanzi span[id^="busuanzi_"].busuanzi-unavailable{
  color:var(--wjx-secondtext,#9ca3af);
  font-weight:400;
}
#${t} .oneblog-footer-load-time{
  flex-basis:100%;
  width:100%;
  text-align:center;
  white-space:nowrap;
  color:var(--footer-text);
  margin-top:.1rem;
}
#${t} .oneblog-footer-load-time #page-load-time{
  color:var(--footer-accent);
  font-weight:600;
  margin:0 .15rem;
  font-variant-numeric:tabular-nums;
}
#${t} .oneblog-footer-load-time:not(.is-ready) #page-load-time{
  color:var(--wjx-secondtext,#9ca3af);
  font-weight:400;
}
#${t} .oneblog-footer-build-sep{
  color:var(--wjx-secondtext,#9ca3af);
  margin:0 .1rem;
}
#${t} .oneblog-footer-build-stamp{
  color:var(--footer-text);
  font-variant-numeric:tabular-nums;
  letter-spacing:.01em;
}
#${t} .oneblog-footer-motto{
  margin-top:.15rem;
  text-align:center;
}
#${t} .oneblog-footer-motto,
#${t} .oneblog-footer-motto p{
  margin:0;
  padding:0;
  font-size:13px!important;
  color:var(--footer-text);
  line-height:1.7;
  letter-spacing:.02em;
}
#${t} .oneblog-footer-busuanzi,
#${t} .oneblog-footer-load-time,
#${t} .oneblog-footer-powered,
#${t} .oneblog-footer-copyright,
#${t} .oneblog-footer-beian a,
#${t} .oneblog-footer-build-stamp{
  font-size:13px!important;
}
@media (max-width:768px){
  #${t}{
    --footer-pad-y:2rem;
    --footer-block-gap:1rem;
    --footer-info-gap:.75rem;
    padding:var(--footer-pad-y) 0 1.5rem;
  }
  #${t} .oneblog-footer-animals{
    min-height:56px;
  }
  #${t} .oneblog-footer-animals img{
    height:52px;
  }
  #${t} .oneblog-footer-load-time{
    white-space:normal;
  }
}
`}let _=function(e){let n=new Date().getFullYear(),r=document.createElement(`div`);r.id=t,r.className=`oneblog-site-footer`;let i=u()?`<span class="oneblog-footer-load-time" aria-live="polite">首页加载耗时 <span id="page-load-time">--</span> 秒${e?`<span class="oneblog-footer-build-sep" aria-hidden="true"> | </span><span class="oneblog-footer-build-stamp" title="构建日期-commit-当日提交次数">${e}</span>`:``}</span>`:``;return r.innerHTML=`
      <div class="oneblog-footer-container">
        <div class="oneblog-footer-animals">
          <img src="/img/footer/animals.avif" alt="Cute Animals" class="animals-image" width="750" height="80" loading="lazy" decoding="async"/>
        </div>
        <div class="oneblog-footer-content">
          <div class="oneblog-footer-services">
            ${a.map(e=>`<a href="${e.href}" target="_blank" rel="noopener noreferrer" class="service-badge" title="${e.title}"><img src="${e.src}" alt="${e.title}" width="100" height="20" loading="lazy" decoding="async"/></a>`).join(``)}
          </div>
          <div class="oneblog-footer-info">
            <div class="oneblog-footer-info-compact">
              <span class="oneblog-footer-credit-line">
                <span class="oneblog-footer-powered">
                  Powered by
                  <a class="oneblog-footer-brand" href="https://cnb.cool/onedayxyy/OneBlog-v2" target="_blank" rel="noopener noreferrer">OneBlog</a>
                </span>
                <span class="separator" aria-hidden="true">|</span>
                <span class="oneblog-footer-copyright">
                  @2024.11-${n} By
                  <a class="oneblog-footer-author" href="/" rel="noopener noreferrer">One</a>
                </span>
                <span class="separator" aria-hidden="true">|</span>
                <span class="oneblog-footer-beian-group">
                  <span class="oneblog-footer-beian icp-record">
                    <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" title="网站备案">
                      <img class="oneblog-footer-beian-icon" src="/icons/icp.svg" alt="ICP备案" width="14" height="14" loading="lazy" decoding="async"/>
                      <span>陇ICP备2023002645号</span>
                    </a>
                  </span>
                  <span class="oneblog-footer-beian police-record">
                    <a href="https://beian.mps.gov.cn/#/query/webSearch?code=62102702000211" target="_blank" rel="noopener noreferrer" title="公安备案">
                      <img class="oneblog-footer-beian-icon" src="/icons/gongan.svg" alt="公安备案" width="14" height="14" loading="lazy" decoding="async"/>
                      <span>甘公网安备62102702000211号</span>
                    </a>
                  </span>
                </span>
              </span>
              <span class="oneblog-footer-busuanzi">
                <span class="busuanzi-item">今日访客数 <span id="busuanzi_today_uv">--</span></span>
                <span class="separator">|</span>
                <span class="busuanzi-item">今日访问量 <span id="busuanzi_today_pv">--</span></span>
                <span class="separator">|</span>
                <span class="busuanzi-item">昨日访客数 <span id="busuanzi_yesterday_uv">--</span></span>
                <span class="separator">|</span>
                <span class="busuanzi-item">昨日访问量 <span id="busuanzi_yesterday_pv">--</span></span>
                <span class="separator">|</span>
                <span class="busuanzi-item">本月访客数 <span id="busuanzi_month_uv">--</span></span>
                <span class="separator">|</span>
                <span class="busuanzi-item">本月访问量 <span id="busuanzi_month_pv">--</span></span>
              </span>
              ${i}
            </div>
          </div>
          <div class="oneblog-footer-motto"><p>初闻不知曲中意，再听已是曲中人</p></div>
        </div>
      </div>
    `,r}(u()?await g():``),v=document.getElementById(t);v?v.replaceWith(_):r.prepend(_),function(){if(function(){let e=d();if(!e)return!1;let t={},n=!1;e.site&&s.forEach(r=>{e.site[r]!==void 0&&e.site[r]!==null&&e.site[r]!==``&&(t[r]=e.site[r],n=!0)});let r=e.pages&&e.pages[l()];return r&&c.forEach(e=>{r[e]!==void 0&&r[e]!==null&&r[e]!==``&&(t[e]=r[e],n=!0)}),n?(o.forEach(e=>{let n=t[e];if(n==null||n===``)return;let r=document.getElementById(`busuanzi_`+e)||document.getElementById(`busuanzi_value_`+e);r&&(r.textContent=n,r.classList.remove(`busuanzi-unavailable`))}),!0):!1}(),function(){let e=i+`?path=`+encodeURIComponent(l());return fetch(e,{method:`GET`,mode:`cors`,credentials:`omit`}).then(e=>e.json()).then(e=>{let t=e&&e.data;return t&&typeof t==`object`&&Object.keys(t).length?(f(t),t):null}).catch(()=>null)}(),function(){let e=l();return fetch(`https://busuanzi-eo.xxdevops.cn/api/count`,{method:`POST`,mode:`cors`,cache:`no-cache`,headers:{"Content-Type":`application/json`,"x-bsz-referer":location.href},body:JSON.stringify({path:e,url:e,page:e})}).then(e=>e.json()).then(t=>{let n=t&&(t.data||t);f(n);try{fetch(i,{method:`POST`,mode:`cors`,headers:{"Content-Type":`application/json`},body:JSON.stringify({path:e,data:n}),keepalive:!0}).catch(()=>{})}catch{}return n}).catch(()=>null)}().finally(p),!document.getElementById(`oneblog-busuanzi-eo`)){let e=document.createElement(`script`);e.id=`oneblog-busuanzi-eo`,e.src=`https://busuanzi-eo.xxdevops.cn/busuanzi.eo.js`,e.async=!0,document.body.appendChild(e)}}(),u()&&function(){let e=document.getElementById(`page-load-time`);if(!e)return;let t=function(){try{let e=localStorage.getItem(n);if(!e)return 0;let t=Number(e);return t>0&&t<12e4?t:0}catch{return 0}}();t&&m(t,!0);let r=()=>{let e=h();e>0&&(m(e,!0),function(e){if(!(!(e>0)||e>=12e4))try{localStorage.setItem(n,String(Math.round(e)))}catch{}}(e))};if(document.readyState===`complete`)requestAnimationFrame(()=>setTimeout(r,0));else{if(e.textContent===`--`){let e=h();e>0&&m(e,!1)}window.addEventListener(`load`,()=>{requestAnimationFrame(()=>setTimeout(r,0))},{once:!0})}}()}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>{_()},{once:!0}):_(),document.addEventListener(`astro:page-load`,()=>{_()})})();var h=`/__oneblog_search/indexes/`,g=window.fetch.bind(window),_;async function v(e,t,n){let r=await(_||=g(`/data/search-index.json`).then(e=>{if(!e.ok)throw Error(`search index missing`);return e.json()}).catch(e=>{throw _=void 0,e})),i=(Array.isArray(r.docs)?r.docs:[]).map(t=>({doc:t,score:function(e,t){let n=t.toLowerCase(),r=String(e.title||``).toLowerCase(),i=String(e.content||e.description||``).toLowerCase();if(!n)return 0;let a=0;r===n&&(a+=100),r.includes(n)&&(a+=40),i.includes(n)&&(a+=10);for(let e of n.split(/\s+/).filter(Boolean))r.includes(e)&&(a+=8),i.includes(e)&&(a+=2);return a}(t,e)})).filter(e=>e.score>0).sort((e,t)=>t.score-e.score||e.doc.title.localeCompare(t.doc.title,`zh`)),a=i.length,o=Math.max(1,Math.ceil(a/n)),s=Math.max(0,t)*n;return{hits:i.slice(s,s+n).map(({doc:e})=>({url:String(e.url||``).startsWith(`/`)?e.url:`/${e.url||``}`,title:e.title,content:e.content||e.description||``,description:e.description||``})),nbHits:a,totalHits:a,nbPages:o,totalPages:o}}function y(){let e=window.GLOBAL_CONFIG?.search;if(!e)return;e.engine=`meilisearch`;let t=e.meilisearch?.indexName||e.meilisearch?.index_name||`site`;e.meilisearch={...e.meilisearch||{},host:`${location.origin}/__oneblog_search`,indexName:t,index_name:t}}window.fetch=async(e,t)=>{let n=String(typeof e==`string`?e:e?.url||``);if(n.includes(h)&&n.includes(`/search`)&&String(t?.method||`GET`).toUpperCase()===`POST`)try{let e=JSON.parse(String(t?.body||`{}`)),n=await v(String(e.q||e.query||``).trim(),Math.max(0,Number(e.page||1)-1),Math.max(1,Number(e.hitsPerPage||6)));return new Response(JSON.stringify(n),{status:200,headers:{"Content-Type":`application/json`}})}catch(e){return new Response(JSON.stringify({message:String(e?.message||e)}),{status:500,headers:{"Content-Type":`application/json`}})}return g(e,t)},y(),document.addEventListener(`astro:page-load`,y),document.addEventListener(`DOMContentLoaded`,y);