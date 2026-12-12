/* Paul&Mark EN analytics (GA4) 2026-12-12. No personal data: no form values, emails, phone numbers or names of visitors are sent. */
(function(){var s=document.currentScript,ID=(s&&s.getAttribute('data-ga'))||window.PNM_GA_ID;if(!ID||!/^G-[A-Z0-9]+$/.test(ID))return;
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(g);
gtag('js',new Date());gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
var page=location.pathname.replace(/^\//,'')||'index.html';
function secName(el){var s=el&&el.closest('section,footer,header');if(!s)return 'page';if(s.tagName==='FOOTER')return 'footer';if(s.tagName==='HEADER')return 'header';var h=s.id||((s.querySelector('h1,h2,.eyebrow')||{}).textContent||'').trim();return (h||s.className||'section').toString().slice(0,60);}
function ev(n,p){try{gtag('event',n,p)}catch(e){}}
// section_view (home only)
if(page==='index.html'&&'IntersectionObserver' in window){var seen={};var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var n=secName(e.target.querySelector('*')||e.target);if(!seen[n]){seen[n]=1;ev('section_view',{section_name:n,page:page});}io.unobserve(e.target);}})},{threshold:0.4});
document.querySelectorAll('main section, body > section').forEach(function(s){if(s.offsetHeight>0&&!s.parentElement.closest('section'))io.observe(s)});}
document.addEventListener('click',function(e){var a=e.target.closest('a,button');if(!a)return;var href=a.getAttribute('href')||'',txt=(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,60),loc=secName(a);
 if(a.closest('.ic')){var nm=((a.closest('.ic').querySelector('h3')||{}).textContent||'').trim();ev('instructor_card_click',{instructor:nm,page:page});}
 if(a.matches('button.yt,[data-id].yt')){ev('video_play',{video_id:a.getAttribute('data-id')||'',location:loc,page:page});return;}
 if(/contact\.html|^mailto:|^tel:/.test(href)||/contact|inquir|enquir|talk to us|문의/i.test(txt)){ev('cta_click',{cta_text:txt,location:loc,page:page,cta_type:/^mailto:/.test(href)?'email':/^tel:/.test(href)?'phone':'contact'});}
 if(/^https?:\/\//.test(href)){try{var u=new URL(href);if(u.hostname!==location.hostname)ev('outbound_click',{link_domain:u.hostname,link_url:u.origin+u.pathname,location:loc,page:page});}catch(x){}}
},true);
// video_play for embedded YouTube iframes (focus moves into the iframe)
window.addEventListener('blur',function(){setTimeout(function(){var f=document.activeElement;if(f&&f.tagName==='IFRAME'&&/youtube/.test(f.src)){var id=(f.src.match(/embed\/([\w-]+)/)||[])[1]||'';var c=f.closest('.ic');ev('video_play',{video_id:id,location:secName(f),instructor:c?((c.querySelector('h3')||{}).textContent||'').trim():'',page:page});}},0)});
})();
