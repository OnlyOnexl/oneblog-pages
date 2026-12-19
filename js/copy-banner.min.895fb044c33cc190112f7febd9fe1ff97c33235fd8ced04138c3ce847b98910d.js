function showCopyBanner(e){const n=document.querySelector(".slide-banner");n&&n.remove();const t=document.createElement("div");t.className="slide-banner",t.innerHTML=`
    <div class="slide-content">
      <h1>${e||"你拷贝了哦！~被我发现呢，一定要标注本文来源哦！"}</h1>
    </div>
    <div class="slide-block"></div>
  `,document.body.appendChild(t),t.offsetHeight,requestAnimationFrame(()=>{t.classList.add("show")}),setTimeout(()=>{t.classList.add("hide")},3500),setTimeout(()=>{t.remove()},4e3)}function initCopyBanner(e){document.addEventListener("copy",()=>{if(window.__skipNextCopyBanner){window.__skipNextCopyBanner=!1;return}showCopyBanner(e)})}window.showCopyBanner=showCopyBanner,window.initCopyBanner=initCopyBanner,document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){initCopyBanner()}):initCopyBanner()