(function(){const u=20;let t=0,o=!1,n=[];const e=document.getElementById("archivesTimeline");if(!e)return;if(!window.archivesData||!window.archivesData.posts){e.innerHTML='<div class="archives-no-data">暂无文章数据</div>';return}const h=window.archivesData.posts;function r(){const e={};h.forEach(t=>{e[t.year]||(e[t.year]={}),e[t.year][t.month]||(e[t.year][t.month]=[]),e[t.year][t.month].push(t)});const t=[];return Object.keys(e).sort((e,t)=>t-e).forEach(n=>{const s=e[n];Object.keys(s).sort((e,t)=>t-e).forEach(e=>{t.push({year:n,month:e,posts:s[e]})})}),t}function d(e,t){return`
      <div class="tk-archives__timeline--year">
        <div class="year">
          ${e}
          <span class="count">${t} 篇</span>
        </div>
      </div>
    `}function c(e){const t=parseInt(e.month),n=e.posts.map(e=>{let t=[];if(e.tags)if(typeof e.tags=="string")try{t=JSON.parse(e.tags)}catch{t=[]}else Array.isArray(e.tags)&&(t=e.tags);const n=t.length>0?`<span class="tags">${t.map(e=>`<span class="tag">${e}</span>`).join("")}</span>`:"";return`
        <li>
          <a href="${e.url}">
            <span class="date">${e.month}-${e.day}</span>
            <span class="title">${e.title}</span>
            ${n}
          </a>
        </li>
      `}).join("");return`
      <div class="tk-archives__timeline__m">
        <div class="tk-archives__timeline__m--month">
          <div class="month">
            <span class="month-name">${t}月</span>
            <span class="count">${e.posts.length} 篇</span>
          </div>
        </div>
        <ul>${n}</ul>
      </div>
    `}function l(e,t){const i=n.slice(e,t);let o="",s=null;return i.forEach((e)=>{if(e.year!==s){s=e.year;const t=i.filter(e=>e.year===s),n=t.reduce((e,t)=>e+t.posts.length,0);o+=d(s,n)}o+=c(e)}),o}function i(){if(o||t>=n.length)return;o=!0;const i=e.querySelector(".archives-loading");i&&i.remove();const a=Math.min(t+u,n.length),r=l(t,a);e.insertAdjacentHTML("beforeend",r),t=a,o=!1,t>=n.length&&(e.insertAdjacentHTML("beforeend",'<div class="archives-no-more">已加载全部文章</div>'),window.removeEventListener("scroll",s))}function s(){if(o)return;const e=window.pageYOffset||document.documentElement.scrollTop,t=window.innerHeight,n=document.documentElement.scrollHeight;e+t>=n-800&&i()}function a(){n=r();const o=parseInt(e.getAttribute("data-ssr-groups")||"0",10)||0;if(o>0&&e.querySelector("a[href]")){if(t=Math.min(o,n.length),t>=n.length){const t=e.querySelector(".archives-loading");t&&t.remove(),e.querySelector(".archives-no-more")||e.insertAdjacentHTML("beforeend",'<div class="archives-no-more">已加载全部文章</div>')}else window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("beforeunload",()=>{window.removeEventListener("scroll",s)}),s();return}e.innerHTML="",i(),window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("beforeunload",()=>{window.removeEventListener("scroll",s)})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",a):a()})()