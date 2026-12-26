(function(){"use strict";let e=null,t=null;function a(){return e||(e=document.createElement("div"),e.className="toc-tooltip",e.style.cssText=`
      position: fixed;
      background: var(--vp-c-bg-elv, #ffffff);
      border: 1px solid var(--vp-c-divider);
      border-radius: 8px;
      padding: 0.5rem 0.75rem;
      font-size: 13px;
      line-height: 1.5;
      color: var(--vp-c-text-1);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.08);
      max-width: 300px;
      white-space: normal;
      word-wrap: break-word;
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.2s ease, visibility 0.2s ease;
      backdrop-filter: blur(8px);
    `,document.body.appendChild(e),e)}function r(e,n,s){const i=a();i.textContent=n,i.style.opacity="1",i.style.visibility="visible",t=e,o(s)}function s(){e&&(e.style.opacity="0",e.style.visibility="hidden"),t=null}function o(n){if(!e||!t)return;const s=12,a=e.getBoundingClientRect();let o=n.clientX+s,i=n.clientY+s;o+a.width>window.innerWidth&&(o=n.clientX-a.width-s),i+a.height>window.innerHeight&&(i=n.clientY-a.height-s),o=Math.max(s,o),i=Math.max(s,i),e.style.left=o+"px",e.style.top=i+"px"}function n(){const e=document.querySelectorAll(".outline-link");e.forEach(e=>{if(e.dataset.tooltipInitialized)return;e.dataset.tooltipInitialized="true";const i=e.textContent.trim();e.addEventListener("mouseenter",function(t){const n=e.scrollWidth>e.clientWidth;n&&r(e,i,t)});let n=null;e.addEventListener("mousemove",function(s){t===e&&!n&&(n=requestAnimationFrame(()=>{o(s),n=null}))}),e.addEventListener("mouseleave",function(){s()})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n):n();let i;window.addEventListener("resize",function(){clearTimeout(i),i=setTimeout(function(){s()},200)});const c=new MutationObserver(function(){e&&(document.documentElement.classList.contains("dark")||document.documentElement.classList.contains("dark-mode")?(e.style.background="var(--vp-c-bg-elv, #1e293b)",e.style.borderColor="rgba(56, 189, 248, 0.35)",e.style.boxShadow="0 12px 32px rgba(0, 0, 0, 0.6), 0 4px 12px rgba(0, 0, 0, 0.4)"):(e.style.background="var(--vp-c-bg-elv, #ffffff)",e.style.borderColor="var(--vp-c-divider)",e.style.boxShadow="0 12px 32px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.08)"))});c.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});const l=new MutationObserver(function(e){let t=!1;e.forEach(function(e){e.addedNodes.forEach(function(e){if(e.nodeType===1)if(e.classList&&e.classList.contains("outline-link"))t=!0;else if(e.querySelectorAll){const n=e.querySelectorAll(".outline-link");n.length>0&&(t=!0)}})}),t&&n()}),d=document.querySelectorAll(".VPDocAsideOutline, .tk-aside-outline");d.forEach(function(e){l.observe(e,{childList:!0,subtree:!0})})})()