const adminSessionStorageKey = 'hercules-admin-token';
const adminTokenPattern = /^\d{10}\.[a-f0-9-]{36}\.[a-f0-9]{64}$/;
let adminToken = '', verifiedAdminToken = '';
try{adminToken=sessionStorage.getItem(adminSessionStorageKey)||'';}catch{}
function setAdminToken(token){
  if(token!==adminToken){
    verifiedAdminToken='';
    adminPreload?.controller.abort();
    adminPreload=undefined;
  }
  adminToken=token;
  try{
    if(token)sessionStorage.setItem(adminSessionStorageKey,token);
    else sessionStorage.removeItem(adminSessionStorageKey);
  }catch{}
}
function currentAdminToken(){
  if(adminToken && (!adminTokenPattern.test(adminToken) ||
    Number(adminToken.split('.')[0])*1000<=Date.now()))setAdminToken('');
  return adminToken;
}
const desktopUiKey='hercules-desktop-ui';
let desktopUi='normal';
try{
  if(localStorage.getItem(desktopUiKey)==='future')desktopUi='future';
}catch{}
document.documentElement.dataset.desktopUi=desktopUi;

const featureStyles=document.createElement('style');
featureStyles.textContent=`
.home-cards{margin-block-start:19px}
.atlas-application{position:fixed;inset:0;width:100%;height:100%;border:0;background:#000}
.site-back{align-items:center;flex-wrap:wrap}
.site-sticky .site-back .admin-link{
  box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;
  min-height:40px;padding:8px 14px;line-height:1.2
}
.site-sticky .site-back [hidden]{display:none}
#adminLogout{margin-inline-start:auto}
html{scrollbar-gutter:stable}
html:has(dialog[open],.modal-backdrop.show),
html:has(dialog[open],.modal-backdrop.show) body{overflow:hidden;overscroll-behavior:none}
dialog[open],.modal-backdrop.show .modal{overscroll-behavior:contain}
.announcement-trigger{position:relative}
.announcement-count{
  position:absolute;top:2px;right:2px;min-width:19px;height:19px;padding:0 3px;
  border:1px solid white;border-radius:10px;background:#a5233d;color:#fff;
  font-size:11px;font-weight:750;line-height:17px;text-align:center
}
.announcement-count[hidden]{display:none}
.announcement-list{list-style:none;display:grid;gap:10px;padding:0;margin:14px 0}
.announcement-list li{padding:12px;border:1px solid var(--line);border-inline-start-width:3px;border-radius:12px}
.announcement-list li.is-unread{border-inline-start-color:#a5233d;background:#fff6f8}
.announcement-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px;color:var(--muted);font-size:.85rem}
.announcement-unread{color:#931b34;font-weight:750}
.announcement-message{margin:.4rem 0;white-space:pre-wrap;overflow-wrap:anywhere}
.announcement-list button{min-height:44px}
.notification-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;background:#e9eef5;border-radius:13px;margin-top:12px}
.notification-tabs button{min-height:42px;border:0;background:transparent;border-radius:10px;color:inherit;font:inherit;font-weight:650;cursor:pointer}
.notification-tabs button[aria-selected="true"]{background:white;box-shadow:0 1px 5px #182d4e25}
.notification-tabs button:focus-visible,.admin-directory-link:focus-visible{outline:2px solid #31598a;outline-offset:2px}
#siteAnnouncement{max-height:calc(100dvh - 28px);overflow:auto}
#siteAnnouncement [role="tabpanel"][hidden]{display:none}
.notification-link{display:inline-block;margin-top:8px}
.admin-directory{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:14px;margin:14px 0}
.admin-directory section{min-width:0;padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--card,white)}
.admin-directory h2,.admin-directory ul{margin:0;padding:0}
.admin-directory h2{display:flex;align-items:center;gap:8px;padding:6px 5px;font-size:1rem}
.admin-directory ul{list-style:none}
.admin-directory-link{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 7px;min-height:48px;color:inherit;text-decoration:none;border-top:1px solid var(--line)}
.admin-directory-link:hover{background:#edf4fb;border-radius:7px}
.admin-directory-link small{display:block;margin-top:3px;color:var(--muted);font-size:.78rem}
.admin-section-nav{display:flex;align-items:center;gap:9px;font-size:.86rem;margin:8px 0}
.admin-jump{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:0 0 14px;font-size:.88rem}
.admin-jump select{width:auto;max-width:100%;min-height:40px}
.menu-drawer{
  --drawer-top:max(12px,env(safe-area-inset-top));
  --drawer-edge:max(12px,env(safe-area-inset-right));
  --drawer-bottom:max(32px,calc(env(safe-area-inset-bottom) + 18px));
  --drawer-radius:18px;
  --drawer-ease:cubic-bezier(.22,.84,.24,1);
  position:fixed;inset:var(--drawer-top) var(--drawer-right,var(--drawer-edge)) auto auto;
  width:min(380px,calc(100vw - var(--drawer-right,var(--drawer-edge)) - 12px));
  height:calc(100% - var(--drawer-top) - var(--drawer-bottom));
  height:calc(100dvh - var(--drawer-top) - var(--drawer-bottom));
  max-width:none;max-height:none;padding:0;border:1px solid #cbddea;border-radius:var(--drawer-radius);
  background:#f9fcff;box-shadow:0 20px 64px #142b4652;
  isolation:isolate;
  overflow:hidden
}
@supports(backdrop-filter:blur(12px)){
  .menu-drawer{background:rgb(249 252 255 / 92%);backdrop-filter:blur(18px)}
}
.menu-drawer[open],.menu-drawer[open].is-closing{
  animation:none;
  clip-path:inset(var(--menu-clip-top) var(--menu-clip-right) var(--menu-clip-bottom) var(--menu-clip-left) round 12px);
  transition:clip-path 280ms cubic-bezier(.45,0,.65,1)
}
.menu-drawer[open].is-visible{
  clip-path:inset(0 round var(--drawer-radius));transition:clip-path 450ms var(--drawer-ease)
}
.menu-drawer::backdrop{background:#14264278;opacity:0;transition:opacity 240ms ease}
.menu-drawer.is-visible::backdrop{opacity:1;transition-duration:360ms}
.menu-drawer-inner{display:flex;flex-direction:column;height:100%;padding:0}
.menu-drawer-head{
  display:flex;align-items:flex-end;flex:none;
  min-height:calc(var(--menu-clip-top) + var(--menu-button-height) + 10px);
  padding:10px 68px 12px 20px;background:#f9fcff;border-bottom:1px solid var(--line)
}
.menu-drawer-head h2{margin:0;font-size:1.125rem}
.menu-trigger:is([data-menu-open],[data-menu-close]){
  box-sizing:border-box;width:44px;height:44px;padding:0
}
.menu-trigger:is([data-menu-open],[data-menu-close]) .line-icon{
  width:22px;height:22px
}
.menu-drawer .menu-dismiss{
  position:absolute;top:var(--menu-clip-top);left:var(--menu-clip-left);z-index:2
}
.menu-drawer nav{
  flex:1;min-height:0;display:grid;align-content:start;gap:4px;padding:12px 14px 20px;
  overflow:auto;overscroll-behavior:contain;overflow-anchor:none
}
.menu-drawer[open] nav > :is(a,.menu-group){
  animation:none;opacity:0;transition:opacity 125ms ease
}
.menu-drawer[open].is-visible nav > :is(a,.menu-group){
  opacity:1;transition:opacity 235ms ease calc(60ms + var(--menu-item-index,0) * 19ms)
}
.menu-drawer nav :is(a,.menu-group-toggle){
  display:flex;align-items:center;gap:12px;min-height:48px;padding:7px 10px;
  border:0;border-radius:12px;color:var(--ink);font-size:1rem;font-weight:650;
  box-shadow:none;background:transparent;text-decoration:none
}
.menu-drawer nav :is(a,.menu-group-toggle):is(:hover,:focus-visible,[aria-current="page"]){
  color:#245c91;background:var(--blue)
}
.menu-drawer nav .menu-icon{
  flex:0 0 32px;width:32px;height:32px;display:grid;place-items:center;
  border-radius:9px;background:var(--blue);color:#245c91
}
.menu-drawer nav .line-icon{width:19px;height:19px}
.menu-drawer nav .menu-group-toggle{width:100%;text-align:left}
.menu-group-toggle::after{
  content:"";flex:0 0 7px;height:7px;margin-inline-start:auto;margin-inline-end:4px;
  border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;
  transform:rotate(45deg);transition:transform 235ms var(--drawer-ease)
}
.menu-group-toggle[aria-expanded="true"]::after{transform:rotate(225deg)}
.menu-group-content{
  display:grid;grid-template-rows:0fr;opacity:0;
  transition:grid-template-rows 310ms ease-in-out,opacity 235ms ease
}
.menu-group-toggle[aria-expanded="true"] + .menu-group-content{
  grid-template-rows:1fr;opacity:1
}
.menu-group-clip{min-height:0;overflow:hidden;contain:paint}
.home-cards .news-card-foot{
  position:static;display:block;min-height:36px;margin:4px 0 -8px auto;padding:0;
  border:0;border-radius:0;background:transparent;box-shadow:none;color:#457ba7;
  font-size:12px;font-weight:700
}
.info-disclosures{display:grid;gap:10px}
.info-disclosures .info-disclosures{margin-top:8px}
.info-disclosure{margin:0}
.info-disclosure > summary{cursor:pointer;font-weight:700;min-height:44px;padding-block:10px}
.info-disclosure dl{margin:4px 0 0}
.info-disclosure dd{margin:0 0 12px}
.info-disclosure dd:last-child{margin-bottom:0}
.info-disclosure .about-copy{overflow-wrap:anywhere}
.ops-list-actions{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;
  gap:12px;margin-top:16px;padding-top:16px;border-top:1px solid var(--line)
}
.ops-list-status{min-height:1.5em;margin:8px 0 0}
.club-notice-dialog{width:min(90vw,520px)}
#clubNoticeLinks .pin-chip{overflow-wrap:anywhere;max-width:100%}
.menu-drawer nav .menu-subitems{margin:2px 0 4px 26px;padding-left:10px;border-left:1px solid var(--line)}
.menu-drawer nav .menu-subitems a{min-height:44px;font-size:.9rem;font-weight:550}
.menu-drawer nav .menu-subitems .menu-icon{background:transparent}
.menu-drawer nav .menu-atlas-icon{width:28px;height:28px;border-radius:7px}
@media(prefers-reduced-motion:reduce){
  .menu-drawer[open],.menu-drawer[open].is-visible,.menu-drawer[open].is-closing,
  .menu-drawer::backdrop,.menu-drawer.is-visible::backdrop,
  .menu-drawer[open] nav > :is(a,.menu-group),.menu-drawer[open].is-visible nav > :is(a,.menu-group),
  .menu-drawer .menu-group-toggle::after,.menu-drawer .menu-group-content,
  .menu-drawer .menu-group-toggle[aria-expanded="true"] + .menu-group-content{transition:none}
  .menu-drawer[open]{clip-path:none}
}
.stats-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
.stats-grid section,.stats-grid li button,.faculty-count>span{min-width:0;overflow-wrap:anywhere}
.stats-grid li strong,.faculty-count strong{flex:none;float:none}
.stats-grid summary .faculty-count{display:inline-grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;vertical-align:top;width:calc(100% - 20px)}
#galleryDeletionRequest[hidden]{display:none}
.guide-loading{
  position:fixed;inset:0;z-index:4;margin:auto;width:max-content;height:max-content;
  display:flex;align-items:center;gap:12px;padding:14px 20px;border:1px solid var(--line);
  border-radius:14px;background:#fff;color:var(--ink);box-shadow:0 12px 40px #142b4638;
  pointer-events:none;font-weight:700
}
.guide-loading[hidden]{display:none}
.guide-loading progress{width:44px;accent-color:#2679a1}
.desktop-ui-choice{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.desktop-ui-choice select{border:1px solid var(--line);border-radius:10px;padding:8px 12px;background:#fff;color:var(--ink);font:inherit}

/* Keep the regular page gutters while letting wide layouts use the viewport. */
@media(min-width:900px){
  #app > .shell,
  .shell :is(.chat-wrap,.admin,.records-track,.planet-panel),
  .coming-shell > .site-sticky{max-width:none}
}
.site-sticky > .top{
  position:relative;isolation:isolate;
  margin-inline:calc(-1 * var(--header-extension,12px));
  padding-inline:var(--header-extension,12px);
}
.site-sticky > .top > :not(.brand-season-leaves){position:relative;z-index:1}
.top .header-clock{display:grid;justify-items:end;gap:1px;line-height:1.3;white-space:nowrap}
.header-clock time{font-variant-numeric:tabular-nums}

.site-data-warning:not([hidden]){display:block;margin:0 0 8px;padding:7px 12px;border:1px solid #e2c1a4;border-radius:10px;background:#fff6eb;color:#673a22;font-size:.85rem;line-height:1.4;overflow-wrap:anywhere}
.brand-season-leaves{
  position:absolute;z-index:0;inset:auto auto 0 50%;width:var(--hercules-viewport-width,100%);min-width:100%;height:25px;transform:translateX(-50%);overflow:hidden;pointer-events:none;
  --leaf-shape:polygon(0 65%,20% 27%,63% 4%,100% 16%,84% 63%,44% 91%,15% 86%);
}
.brand-season-leaves[data-season="spring"]{--leaf-a:#c9869e;--leaf-b:#e9a9be;--leaf-c:#f0b9ce;--leaf-shape:polygon(0 61%,17% 27%,42% 7%,65% 4%,77% 21%,93% 13%,100% 39%,83% 72%,50% 94%,19% 92%)}
.brand-season-leaves[data-season="summer"]{--leaf-a:#609a70;--leaf-b:#8db56f;--leaf-c:#4c866b}
.brand-season-leaves[data-season="autumn"]{
  --leaf-a:#bd6238;--leaf-b:#d4a230;--leaf-c:#a24441;
  --leaf-shape:polygon(0 54%,24% 47%,16% 18%,42% 30%,55% 0,68% 30%,93% 16%,84% 47%,100% 55%,73% 77%,54% 76%,53% 100%,46% 100%,45% 77%,22% 75%);
}
.brand-season-leaves[data-season="autumn"] i:nth-child(3n+2){
  --leaf-shape:polygon(48% 94%,49% 67%,23% 63%,3% 43%,0 21%,19% 7%,36% 3%,49% 14%,63% 3%,81% 7%,100% 23%,95% 44%,75% 63%,53% 67%,54% 98%);
}
.brand-season-leaves[data-season="winter"]{
  --leaf-a:#f9fdff;--leaf-b:#dceefa;--leaf-c:#b8d6eb;
}
.brand-season-leaves[data-season="winter"]::before{
  content:"";position:absolute;inset:auto 0 0;height:15px;
  background:
    radial-gradient(ellipse at 50% 104%,#f8fcff 37%,#bad7ed 57%,#6f9fbf 62%,transparent 65%) 0 2px/54px 15px repeat-x,
    radial-gradient(ellipse at 50% 105%,#eaf6ff 42%,#a9cde6 61%,#7faaca 65%,transparent 68%) 19px 0/64px 15px repeat-x;
}
.brand-season-leaves i{
  position:absolute;left:var(--leaf-x);bottom:var(--leaf-y);width:var(--leaf-size);height:calc(var(--leaf-size) * .72);
  background:var(--leaf-a);clip-path:var(--leaf-shape);transform:rotate(var(--leaf-angle));opacity:.82;
}
.brand-season-leaves i:nth-child(3n+2){background:var(--leaf-b)}
.brand-season-leaves i:nth-child(3n){background:var(--leaf-c)}
.brand-season-leaves[data-season="winter"] i{
  clip-path:none;border:1px solid #6f9dbd;border-radius:50%;opacity:1;
}
.brand-season-leaves[data-season="winter"] i:nth-child(3n+1){
  height:var(--leaf-size);border:0;border-radius:0;
  background:
    linear-gradient(90deg,transparent 43%,#5c86a7 43% 57%,transparent 57%),
    linear-gradient(30deg,transparent 43%,#5c86a7 43% 57%,transparent 57%),
    linear-gradient(150deg,transparent 43%,#5c86a7 43% 57%,transparent 57%);
}
@media(prefers-reduced-motion:no-preference){
  .brand-season-leaves{height:100%}
  .brand-season-leaves:not([data-season="winter"]) i:nth-child(2n){animation:header-gust 24s var(--leaf-delay) infinite}
  .brand-season-leaves[data-season="winter"] i:nth-child(2n){bottom:100%;animation:hercules-snow-drift var(--snow-duration,10s) var(--snow-delay,-3s) linear infinite}
  @keyframes hercules-snow-drift{
    0%{opacity:0;transform:translate3d(0,-3px,0) rotate(var(--leaf-angle))}
    16%{opacity:.82}
    40%{transform:translate3d(var(--snow-sway,11px),20px,0) rotate(calc(var(--leaf-angle) + 36deg))}
    70%{opacity:.66;transform:translate3d(calc(var(--snow-sway,11px) * -0.5),41px,0) rotate(calc(var(--leaf-angle) + 65deg))}
    100%{opacity:0;transform:translate3d(var(--snow-sway,11px),72px,0) rotate(calc(var(--leaf-angle) + 110deg))}
  }
  @keyframes header-gust{
    0%,39%,59%,100%{transform:rotate(var(--leaf-angle))}
    44%{transform:translate(10px,-15px) rotate(calc(var(--leaf-angle) + 50deg))}
    49%{transform:translate(28px,-24px) rotate(calc(var(--leaf-angle) + 128deg))}
    54%{transform:translate(14px,-9px) rotate(calc(var(--leaf-angle) + 45deg))}
  }
}
@media(max-width:700px){
  .site-sticky > .top{--header-extension:7px}
  .top .header-clock{font-size:11px}
  .top .header-date-long{font-size:10px;letter-spacing:0}
  .top .header-clock time{font-size:10px;letter-spacing:0}
  .top-right{gap:7px}
  .site-sticky > .top{gap:8px}
}
@media(min-width:900px){
  :root[data-desktop-ui="future"]{
    --ink:#102e4b;--muted:#4c637c;--line:#abcbd9;--blue:#d1f4fa;
    --mint:#d9f5f0;--peach:#f3ecfb;--bg:#eaf5f9;--shadow:0 12px 28px #123e5a14
  }
  [data-desktop-ui="future"] body{
    min-height:100vh;
    background:
      radial-gradient(ellipse at 80% 0%,#aff1f16e,transparent 56%),
      linear-gradient(#42738d12 1px,transparent 1px),
      linear-gradient(90deg,#42738d12 1px,transparent 1px),var(--bg);
    background-size:auto,32px 32px,32px 32px,auto;
    background-attachment:fixed
  }
  [data-desktop-ui="future"] .site-sticky{
    padding:10px 16px;background:#f2fafbf2;border:1px solid var(--line);
    border-block-end:2px solid #278c9f;border-radius:4px 20px 4px 20px;
    box-shadow:var(--shadow);backdrop-filter:blur(12px)
  }
  [data-desktop-ui="future"] .brand-icon{border:1px solid #79beca;border-radius:4px 16px 4px 16px}
  [data-desktop-ui="future"] :is(.menu-trigger,.secondary,.primary,.pin-chip){border-radius:4px 12px 4px 12px}
  [data-desktop-ui="future"] .home-cards{grid-template-columns:3fr 2fr;gap:12px}
  [data-desktop-ui="future"] :is(.card,.feedback,.guide-layout,.ops-card,.planet-panel,.records-space){
    border-radius:6px 24px;border-color:var(--line)
  }
  [data-desktop-ui="future"] .card{
    border-block-start:2px solid #6faebb;box-shadow:var(--shadow);
    background:linear-gradient(145deg,#f7fdff,#e4f3fa)
  }
  [data-desktop-ui="future"] .card.large{
    border-block-start-color:#1e8d9d;
    background:radial-gradient(ellipse at 95% 5%,#9ce8ec80,transparent 55%),linear-gradient(135deg,#daf5fa,#f7fdff 75%)
  }
  [data-desktop-ui="future"] .card.mint{background:linear-gradient(145deg,var(--mint),#f8fefd 75%)}
  [data-desktop-ui="future"] .card.peach{background:linear-gradient(145deg,var(--peach),#fdfbff 75%)}
  [data-desktop-ui="future"] .card-head{letter-spacing:.02em}
  [data-desktop-ui="future"] .news-item{border-radius:4px 14px}
  [data-desktop-ui="future"] .guide-layout{
    padding:12px 28px 24px;border:1px solid var(--line);background:#f7fdfff5;box-shadow:var(--shadow)
  }
  [data-desktop-ui="future"] .guide-section h2{border-inline-start:3px solid #2a919f;padding-inline-start:12px}
  [data-desktop-ui="future"] .menu-drawer{--drawer-radius:6px 24px;background:#eff9fc;border-color:#87bdcc}
  [data-desktop-ui="future"] .menu-drawer-head{background:#e2f5fa}
}
`;
featureStyles.textContent += "\n@media(min-width:900px){\n[data-desktop-ui=\"future\"] :is(.ops-card,.stats-grid>section,.guide-section,.feature-stack>section,.planet-panel,.records-space,dialog){background:linear-gradient(145deg,#f8fdff,#e5f3fa);border:1px solid #86b7c9;border-top:2px solid #278c9f;border-radius:6px 24px;box-shadow:0 12px 28px #123e5a18}\n[data-desktop-ui=\"future\"] :is(input,select,textarea){border:1px solid #86b7c9;border-radius:4px 12px;background:#f8fdff;color:#102e4b}\n[data-desktop-ui=\"future\"] :is(.feature-stack,.stats-grid) h2{border-inline-start:3px solid #278c9f;padding-inline-start:10px}\n[data-desktop-ui=\"future\"] :is(th,summary){background:#dceff5}\n}\n@media(min-width:900px) and (prefers-reduced-motion:no-preference){\n[data-desktop-ui=\"future\"] :is(.line-icon,.menu-icon,.menu-atlas-icon){transition:transform .25s cubic-bezier(.2,.8,.3,1.4)}\n[data-desktop-ui=\"future\"] :is(a,button,.card):is(:hover,:focus-visible) :is(.line-icon,.menu-icon,.menu-atlas-icon){transform:translateY(-3px) rotate(-8deg) scale(1.12)}\n}\n#galleryViewerImage{cursor:zoom-in;transition:transform .2s ease;transform-origin:center}\n#galleryViewerImage[data-zoom=\"true\"]{max-height:none!important;width:180%!important;max-width:none!important;cursor:zoom-out}\n@media(prefers-reduced-motion:reduce){#galleryViewerImage{transition:none}}\n";
featureStyles.textContent+=`
.bus-timetable{grid-column:1/-1;align-self:start;height:auto;min-height:0}
.bus-timetable h2{margin:0 0 12px}
.bus-timetable select{min-height:44px;margin-inline-start:8px;padding:4px 10px;border:1px solid var(--line);border-radius:8px;background:#fff;color:var(--ink);font:inherit}
#busTimetableResult{margin-top:10px}
#busTimetableResult a{display:inline-flex;align-items:center;min-height:44px}
.menu-icon{display:inline-grid;place-items:center;flex:none}
@media(prefers-reduced-motion:no-preference){
  .menu-drawer :is(a,.menu-group-toggle):is(:hover,:focus-visible,:active) > .menu-icon{
    animation:menu-icon-hop .38s ease-out
  }
  .menu-group-toggle[aria-expanded=true] + .menu-group-content .menu-icon{
    animation:menu-icon-hop .38s ease-out calc(var(--menu-icon-index,0) * 45ms) backwards
  }
  @keyframes menu-icon-hop{
    0%,100%{transform:none}
    45%{transform:translateY(-4px) rotate(-10deg) scale(1.1)}
    72%{transform:rotate(5deg)}
  }
}
`;

featureStyles.textContent += `
  .faq-tag-filters{min-inline-size:0;margin:0 0 12px;padding:0;border:0}
  .faq-tag-filters legend{margin:0 0 6px;padding:0;font-weight:700;color:var(--muted);font-size:.9rem}
  .faq-tag-options{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center}
  .faq-tag-options button{min-height:44px;max-inline-size:100%;padding:7px 12px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--ink);overflow-wrap:anywhere}
  .faq-tag-options button[aria-pressed="true"]{border-color:#32718f;background:#e1f1fa;color:#193e5d;box-shadow:inset 0 0 0 1px #32718f;font-weight:700}
  .faq-tag-options button:focus-visible{outline:2px solid #245d79;outline-offset:2px}
  .admin:has(> #login:not([hidden])){width:100%;max-width:none;margin-inline:0;padding-inline:clamp(12px,2.5vw,32px)}
  .admin > #login{width:100%;min-width:0;max-width:none;margin-inline:0}
  .admin > #login .field input{width:100%;min-width:0;max-width:100%}
`;
document.head.append(featureStyles);
const sitesOrigin = 'https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site';
const publicPageReads=new Map([
  ['home',60],['settings',60],['members',30],['procedures',60],['inventory',30],
  ['space-quiz',120],['records',60],['calendar',30],['club-notices',30],['news',300],
  ['faq',120],['university',120],['bus-timetable/shin-narashino',60],['bus-timetable/tsudanuma',60]
]);
const publicPageRequests=new Map();
const warmPageReads=new Map();
const warmPageLifetime=2500;
function isAdminPage(){return /^\/admin(?:\/|$)/.test(pagePath());}
const snapshotKey=path=>'hercules-read-v2:'+path;
const pageSnapshotStorage=path=>path==='home'||path==='settings'?localStorage:sessionStorage;
function recentPageData(path){
  const ttl=publicPageReads.get(path);
  if(!ttl||/^\/admin(?:\/|$)/.test(pagePath()))return;
  try{
    const storage=pageSnapshotStorage(path);
    const saved=JSON.parse(storage.getItem(snapshotKey(path)));
    if(saved&&Date.now()-saved.at<ttl*1000)return saved.value;
    if(saved)storage.removeItem(snapshotKey(path));
  }catch{}
}
function readPageData(path){
  if(isAdminPage())return api(path);
  if(publicPageRequests.has(path))return publicPageRequests.get(path);
  const warm=warmPageReads.get(path);
  if(warm&&Date.now()-warm.at<warmPageLifetime)return Promise.resolve(warm.value);
  if(warm)warmPageReads.delete(path);
  const started=performance.now();
  const request=api(path).then(value=>{
    try{performance.measure('hercules:read:'+path,{start:started});}catch{}
    if(publicPageRequests.get(path)===request&&publicPageReads.get(path)&&!isAdminPage()&&
      !(path==='home'&&!value.settings)&&!(path==='space-quiz'&&value.unavailable)){
      rememberPageData(path,value);
    }
    return value;
  }).finally(()=>{if(publicPageRequests.get(path)===request)publicPageRequests.delete(path);});
  publicPageRequests.set(path,request);
  return request;
}
function rememberPageData(path,value){
  const at=Date.now();
  warmPageReads.set(path,{at,value});
  try{pageSnapshotStorage(path).setItem(snapshotKey(path),JSON.stringify({at,value}));}catch{}
}
async function showPublicPageData(path,paint,onError){
  const previous=recentPageData(path);
  if(previous!==undefined)paint(previous);
  try{
    const value=await readPageData(path);
    if(JSON.stringify(value)!==JSON.stringify(previous))paint(value);
  }catch(error){
    if(previous===undefined)onError(error);
  }
}
function invalidatePageData(path){
  publicPageRequests.delete(path);
  warmPageReads.delete(path);
  try{pageSnapshotStorage(path).removeItem(snapshotKey(path));}catch{}
}
const adminPageReads={
  about:[['admin/config','POST']],
  announcement:[['settings']],
  calendar:[['calendar']],
  events:[['countdowns?scope=admin']],
  feedback:[['feedback']],
  'club-notices':[['club-notices?scope=admin'],['club-notices']],
  'bus-timetable':[['bus-timetable/shin-narashino'],['bus-timetable/tsudanuma']],
  university:[['university']],
  faq:[['faq']],
  inventory:[['inventory']],
  meeting:[['settings']],
  members:[['admin/config','POST'],['members']],
  photos:[['photos?firstPreviews=8']],
  procedures:[['procedures']],
  quiz:[['admin/quiz','POST']],
  records:[['records']]
};
const adminReadKey=(url,method)=>method+' '+url.pathname+url.search;
let adminPreload;
function fetchGateway(input,options,token){
  const url=new URL(input,location.href);
  const headers=new Headers(options.headers);
  if(token)headers.set('Authorization','Bearer '+token);
  const credentials=url.origin===location.origin?'omit':'same-origin';
  return fetch(input,{...options,headers,credentials,redirect:'error'});
}
function preloadAdmin(page,token){
  if(!Object.hasOwn(adminPageReads,page))return;
  if(adminPreload?.page===page&&adminPreload.token===token&&performance.now()-adminPreload.started<5000)return;
  adminPreload?.controller.abort();
  const controller=new AbortController();
  const requests=new Map();
  adminPreload={page,token,started:performance.now(),controller,requests};
  for(const [path,method='GET'] of adminPageReads[page]){
    const url=new URL('/api/'+path,sitesOrigin);
    const request=fetchGateway(url,{method,cache:'no-store',signal:controller.signal},token).catch(()=>null);
    requests.set(adminReadKey(url,method),request);
  }
}
const pageDataFailures=new Map();
const siteWideReadPaths=new Set(['/api/announcements','/api/club-notices']);
function currentDataRoute(){const value=pagePath();return value.endsWith('/')?value.slice(0,-1)||'/':value;}
function outageScope(url,method,route){
  const path=url.pathname;
  if(method!=='GET'&&!(method==='POST'&&['/api/admin/config','/api/admin/quiz'].includes(path)))return null;
  if(siteWideReadPaths.has(path))return '*';
  if(route==='/admin'||route.startsWith('/admin/'))return path==='/api/admin/session'?null:route;
  if(route==='/')return ['/api/home','/api/settings','/api/countdowns','/api/news','/api/sky'].includes(path)||
    path.startsWith('/api/bus-timetable/')?route:null;
  if(route==='/meeting-offline'&&path==='/api/home')return route;
  if(route==='/photos/cat'&&path.startsWith('/api/photos'))return route;
  return path==='/api'+route||path.startsWith('/api'+route+'/')?route:null;
}
function refreshDataOutageNotice(){
  const route=currentDataRoute();
  const banner=document.getElementById('siteDataWarning');
  if(banner)banner.hidden=![...pageDataFailures.values()].some(scope=>scope==='*'||scope===route);
}
function recordDataResponse(url,method,route,failed){
  const scope=outageScope(url,method,route);
  if(!scope||!(scope==='*'||route===currentDataRoute()))return;
  const key=scope+' '+url.pathname;
  if(failed)pageDataFailures.set(key,scope);
  else pageDataFailures.delete(key);
  refreshDataOutageNotice();
}
async function pagesFetch(input, options = {}, monitorOutage=true, forcePublic=false) {
  const url = new URL(input,location.href);
  if (url.origin !== sitesOrigin || !url.pathname.startsWith('/api/')) return fetch(input,options);
  const token=!forcePublic&&isAdminPage()?currentAdminToken():'';
  const method=(options.method??'GET').toUpperCase();
  const dataRoute=currentDataRoute();
  const preload=adminPreload;
  const key=adminReadKey(url,method);
  let response;
  if(token&&preload?.token===token&&pagePath().replace(/\/$/,'')==='/admin/'+preload.page&&
    performance.now()-preload.started<5000&&options.body===undefined){
    const pending=preload.requests.get(key);
    if(pending){
      preload.requests.delete(key);
      response=await pending;
    }
  }
  try{response??=await fetchGateway(input,options,token);}
  catch(error){
    if(monitorOutage&&error?.name!=='AbortError'&&!options.signal?.aborted)recordDataResponse(url,method,dataRoute,true);
    throw error;
  }
  if(monitorOutage){
    if(response.ok)recordDataResponse(url,method,dataRoute,false);
    else if(response.status>=500||response.status===429)recordDataResponse(url,method,dataRoute,true);
  }
  if(response.ok&&method!=='GET'){
    if(url.pathname==='/api/calendar')invalidatePageData('calendar');
    const changed=url.pathname.slice('/api/'.length).match(/^(club-notices|faq|university|bus-timetable\/(?:shin-narashino|tsudanuma))(?=\/|$)/)?.[1];
    if(changed)invalidatePageData(changed);
    if(url.pathname.startsWith('/api/inventory'))invalidatePageData('inventory');
    if(url.pathname==='/api/records'||url.pathname.startsWith('/api/records/'))invalidatePageData('records');
  }
  if(response.status===401&&token&&token===verifiedAdminToken&&token===adminToken){
    setAdminToken('');
    const route=pagePath().match(/^\/admin(?:\/([^/]+))?\/?$/);
    if(route)admin(route[1]||'');
  }
  return response;
}
function bindPagesLogin(form, onSuccess) {
  form.hidden=false;
  form.onsubmit=async event=>{
    event.preventDefault();
    const button=form.querySelector('button');
    const field=form.querySelector('input');
    const status=form.querySelector('#err');
    const phrase=field.value;
    field.value='';
    const started=performance.now();
    const elapsed=()=>((performance.now()-started)/1000).toFixed(1);
    const label=button.textContent;
    const progress=form.querySelector('progress');
    status.textContent='認証確認中…';
    progress.hidden=false;
    button.disabled=true;
    const tick=()=>{button.textContent='開いています　'+elapsed()+' 秒';};
    tick();
    const timer=setInterval(tick,100);
    try{
      const response=await fetch(sitesOrigin+'/_pages-admin-login',{
        method:'POST',credentials:'omit',redirect:'error',cache:'no-store',
        headers:{'Content-Type':'application/json'},body:JSON.stringify({phrase})
      });
      const value=await response.json();
      if([401,403].includes(response.status)){status.textContent='認証できませんでした。';field.focus();return;}
      if(!response.ok)throw Error(value.error||'認証できませんでした。');
      if(!adminTokenPattern.test(value.token||''))throw Error('認証結果を確認できませんでした。');
      setAdminToken(value.token);
      verifiedAdminToken=value.token;
      onSuccess(elapsed());
    }catch(error){status.textContent=error.message+'（'+elapsed()+' 秒）';field.focus();}
    finally{clearInterval(timer);progress.hidden=true;button.textContent=label;button.disabled=false;}
  };
}
async function galleryFetch(url,options,state){
  const route=currentDataRoute(),endpoint=new URL(url,location.href);
  for(let attempt=0;;attempt++){
    let response;
    try{response=await pagesFetch(url,options,false);}
    catch(error){
      if(error?.name!=='AbortError'&&!options.signal?.aborted)recordDataResponse(endpoint,'GET',route,true);
      throw error;
    }
    if(response.status!==503){
      if(response.ok||response.status>=500||response.status===429)recordDataResponse(endpoint,'GET',route,!response.ok);
      return response;
    }
    const result=await response.clone().json().catch(()=>null);
    if(!result?.preparing||attempt>=(state?12:7)){
      recordDataResponse(endpoint,'GET',route,true);
      return response;
    }
    if(state)state.preparing=true;
    await new Promise(resolve=>setTimeout(resolve,2000));
  }
}
let galleryPageRequest;
function firstGalleryPage(){
  const now=Date.now();
  if(galleryPageRequest&&now-galleryPageRequest.started<10000)return galleryPageRequest;
  const pending={started:now,preparing:false};
  pending.result=api('photos?firstPreviews=8','GET',undefined,pending);
  galleryPageRequest=pending;
  void pending.result.catch(()=>{
    if(galleryPageRequest===pending)galleryPageRequest=undefined;
  });
  return pending;
}

document.addEventListener('click', event=>{
  const link=event.target.closest('a[href]');
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey||!link||link.target)return;
  const url=new URL(link.href);
  const destination=publicPath(url.pathname);
  const current=pagePath().replace(/\/$/,'')||'/';
  if(url.origin===location.origin&&!link.hasAttribute('download')&&
     !/^\/admin(?:\/|$)/.test(current)&&publicRoutes.has(destination)&&
     (publicRoutes.has(current)||destination==='/photos'||destination==='/guide'||destination==='/atlas')&&!url.search&&
     (!url.hash||destination==='/guide')){
    if(destination===current&&location.hash===url.hash){
      event.preventDefault();
      closeSiteMenu(document.getElementById('siteMenu'));
      return;
    }
    event.preventDefault();
    history.pushState({herculesPublic:true},'',url);
    openPublicRoute(destination);
    return;
  }
  const route=url.pathname.match(/^\/HERCULES\/admin(?:\/([^/]+))?\/?$/);
  if(!route||url.origin!==location.origin||route[1]&&!Object.hasOwn(adminPages,route[1]))return;
  event.preventDefault();
  history.pushState(null,'',url);
  admin(route[1]||'');
});
window.addEventListener('popstate',event=>{
  const route=pagePath().match(/^\/admin(?:\/([^/]+))?\/?$/);
  if(route&&(!route[1]||Object.hasOwn(adminPages,route[1])))admin(route[1]||'');
  else if(event.state?.herculesPublic&&publicRoutes.has(publicPath(location.pathname)))openPublicRoute(publicPath(location.pathname),false);
  else location.reload();
});

const pagePath=()=>location.pathname.replace(/^\/HERCULES(?=\/|$)/,'')||'/';

const paths={
 bell:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
 photos:'M3 5h18v14H3z M6 16l4-5 3 3 2-2 3 4 M15 8h.01',
  link:'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
 menu:'M4 6h16M4 12h16M4 18h16',home:'m3 10 9-7 9 7v10H3zM9 20v-7h6v7',
 admin:'M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4',bus:'M5 17V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11H5Zm0-5h14M7 17v3m10-3v3M8 15h1m6 0h1',
 feedback:'M3 6h18v14H3zM3 7l9 7 9-7',members:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-5-7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8',
 procedures:'M6 3h9l4 4v14H6zM14 3v5h5m-9 4h5m-5 4h5',meeting:'m3 10 14-6 2 5-14 6zM10 13l-4 8m6-9 5 9m-5-9v9',
 newMoon:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M9 12h6',fullMoon:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z',
 firstQuarter:'M12 3a9 9 0 0 1 0 18Z',lastQuarter:'M12 3a9 9 0 0 0 0 18Z',
 waxingMoon:'M12 3a9 9 0 0 1 0 18C6 17 6 7 12 3Z',waningMoon:'M12 3a9 9 0 0 0 0 18c6-4 6-14 0-18Z',
 crescent:'M4 15A8.5 8.5 0 0 0 15 4 8.5 8.5 0 1 1 4 15Z',moon:'M20 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 11 11Z',weather:'M6 18h12a4 4 0 1 0-1-8 6 6 0 0 0-11 2 3 3 0 0 0 0 6Z',
 sun:'M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 rain:'M6 15h12a3 3 0 1 0-1-6 5 5 0 0 0-10 1 2.5 2.5 0 1 0-1 5Zm2 3-1 2m6-2-1 2m6-2-1 2',
 school:'M3 21h18M5 21V10l7-6 7 6v11M9 21v-5h6v5M12 8v3m-1.5-1.5h3',megaphone:'M3 10v5h5l9 4V6l-9 4H3Zm4 5 2 5h3l-2-4m10-6 2-2m-2 7 2 2',
 news:'M5 3h14v18H5zM8 7h8m-8 4h8m-8 4h8',about:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Zm0 8v5m0-8h.01',
 calendar:'M4 6h16v14H4zM4 10h16M8 4v4m8-4v4',star:'m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z'
};
const lineIcon=name=>`<svg class="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.calendar}"/></svg>`;
const dateFormat=new Intl.DateTimeFormat('ja-JP',{year:'numeric',month:'long',day:'numeric',timeZone:'Asia/Tokyo'});
const timeFormat=new Intl.DateTimeFormat('ja-JP',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tokyo'});
function displayDate(value){
  const date=new Date(value);
  return Number.isNaN(date.getTime())?'':dateFormat.format(date);
}
function displayTimestamp(value){
  const date=new Date(String(value).includes('T')?value:String(value).replace(' ','T')+'Z');
  return Number.isNaN(date.getTime())?'':displayDate(date)+' '+timeFormat.format(date);
}
function countdownIcon(value){return value==='⭐'?'star':Object.hasOwn(paths,value)?value:'calendar'}

let data={meeting:'',location:'',announcement:''},news=[],countdowns=[];
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const moonPhase=(instant=Date.now())=>{let days=(instant-Date.parse('2000-01-06T18:14:00Z'))/86400000,age=((days%29.530588853)+29.530588853)%29.530588853,phases=['newMoon','moon','firstQuarter','waxingMoon','fullMoon','waningMoon','lastQuarter','crescent'];return{age,icon:lineIcon(phases[Math.round(age/29.530588853*8)%8]),label:age<1?'新月':age<7?'三日月':age<9?'上弦':age<14?'満ちていく月':age<16?'満月':age<22?'欠けていく月':age<24?'下弦':'細い月'}};
const jstDay=date=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(date);
function countDown(event){
  const days=(Date.parse(event.date)-Date.parse(jstDay(new Date())))/86400000;
  if(days<0)return '開催日を過ぎました';
  if(!event.time)return days===0?'今日開催':`あと ${days} 日`;
  const minutes=Math.ceil((Date.parse(event.date+'T'+event.time+':00+09:00')-Date.now())/60000);
  if(minutes<=0)return '開催時刻を迎えました';
  if(days>0)return `あと ${days} 日`;
  return `あと ${Math.floor(minutes/60)} 時間 ${minutes%60} 分`;
}
const eventDate=event=>displayDate(event.date)+(event.time?' '+esc(event.time):'');
const eventExpired=event=>(event.deadline||event.date)<new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date());
function safariFormHref(value){
  if(navigator.standalone!==true)return '';
  try{
    const url=new URL(value);
    if(url.protocol!=='https:'||url.username||url.password||url.port)return '';
    if(url.hostname==='forms.gle'||(url.hostname==='docs.google.com'&&url.pathname.startsWith('/forms/'))||
      ((url.hostname==='forms.google.com'||url.hostname==='www.google.com')&&url.pathname.startsWith('/forms/')))return 'x-safari-'+url.href;
  }catch{}
  return '';
}
function eventLink(title,url){
  const safari=safariFormHref(url);
  return url?`<a href="${esc(safari||url)}"${safari?'':' target="_blank"'} rel="noopener noreferrer">${esc(title)} ↗</a>`:esc(title);
}
function eventDetails(event){
  const rows=[
    ['開催日時',event.date?eventDate(event):''],
    ['開催場所',esc(event.location||'')],
    ['地図',eventLink(event.mapTitle||(event.mapUrl?'地図を開く':''),event.mapUrl)],
    ['主催',eventLink(event.organizer||(event.organizerUrl?'主催者サイト':''),event.organizerUrl)],
    ['持ち物',esc(event.supplies||'')],
    ['注意事項',esc(event.precautions||'')],
    ['メモ',esc(event.memo||'')]
  ];
  return `<div class="detail-box">${event.showCountdown?`<b class="value">${countDown(event)}</b>`:''}
    <dl class="event-details">${rows.filter(([,value])=>value).map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl></div>`;
}
function countdownCards(){
  if(!countdowns.length)return '';
  return `<section class="feature-stack" style="grid-column:1/-1"><h2>イベント</h2><div class="cards">${countdowns.map(event=>card(`countdown-${event.id}`,'peach',lineIcon(countdownIcon(event.icon)),esc(event.title),
    `<div class="card-body">${event.showCountdown?`<div class="value">${countDown(event)}</div>`:''}<div>${eventDate(event)}</div><div class="hint">${esc([event.location,event.organizer].filter(Boolean).join('　'))}</div></div>`)).join('')}</div></section>`;
}
function pinnedStrip(){
  const items=countdowns.filter(event=>event.pinned);
  return items.length?`<nav class="pinned-strip" aria-label="ヘッダー固定イベント">${items.map(event=>`<button class="pin-chip" data-detail="countdown-${event.id}">${lineIcon(countdownIcon(event.icon))} ${esc(event.title)}${event.showCountdown?'　'+countDown(event):''}</button>`).join('')}</nav>`:'';
}
function card(id,cls,icon,title,body){if(id==='news')return `<section class="card ${cls}"><button class="card-head" data-detail="news" style="border:0;background:transparent;color:inherit;padding:0"><span class="glyph">${icon}</span><span>${title}</span></button>${body}<button type="button" class="card-foot news-card-foot" data-detail="news">タップして詳細 →</button></section>`;return `<button class="card ${cls}" data-detail="${id}"><div class="card-head"><span class="glyph">${icon}</span><span>${title}</span></div>${body}<span class="card-foot">タップして詳細 →</span></button>`}
const meetingDateFormat=new Intl.DateTimeFormat('ja-JP',{year:'numeric',month:'long',day:'numeric',weekday:'short',timeZone:'Asia/Tokyo'});
function meetingDateValue(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;
  const date=new Date(value+'T00:00:00Z');
  return Number.isFinite(+date)&&date.toISOString().slice(0,10)===value?date:null;
}
function meetingSchedule(settings=data, today=jstDay(new Date())){
  const todayDate=meetingDateValue(today), anchor=meetingDateValue(settings.meetingDate);
  const repeats=settings.meetingRepeat===true;
  let next=anchor&&(!repeats||anchor>=todayDate)?new Date(anchor):new Date(todayDate);
  if(!anchor||(repeats&&anchor<todayDate)){
    const weekday=anchor?.getUTCDay()??5;
    next.setUTCDate(next.getUTCDate()+(weekday-next.getUTCDay()+7)%7);
  }
  const date=next.toISOString().slice(0,10);
  const start=settings.meetingHolidayStart, end=settings.meetingHolidayEnd;
  const inHoliday=day=>day>=start&&day<=end;
  const holiday=!!(meetingDateValue(start)&&meetingDateValue(end)&&start<=end&&
    (inHoliday(today)||(date>=today&&inHoliday(date))));
  const validStatuses=['scheduled','cancelled','pending'];
  const status=holiday?'holiday':settings.meetingStatusDate===date&&validStatuses.includes(settings.meetingStatus)
    ?settings.meetingStatus:repeats?'scheduled':'pending';
  return {date,status,holiday,start,end};
}
function meetingDisplay(){
  const current=meetingSchedule();
  const label=iso=>meetingDateFormat.format(meetingDateValue(iso));
  return current.holiday?`${label(current.start)}〜${label(current.end)}`:label(current.date);
}
const defaultDescription='千葉工業大学 文化会 天文研究部「ヘラクレス」の情報ページです。';
const siteDescription=()=>esc(data.description??defaultDescription);
function meetingStatus(){return meetingSchedule().status;}
function meetingLocation(){return meetingSchedule().holiday?'':data.location||'';}
function meetingNotes(){return meetingSchedule().holiday?'':data.meeting||'';}
function meetingBadge(){
  const labels={scheduled:'開催予定',cancelled:'中止',pending:'開催未定',holiday:'長期休み・休止'};
  const status=meetingStatus();
  return `<span class="meeting-badge ${status==='holiday'?'cancelled':status}">${labels[status]}</span>`;
}
function meetingCardBody(){return `<div id="homeMeeting" class="card-body"><div class="value" data-meeting-date>${meetingDisplay()}</div><div class="meeting-summary"><span data-meeting-status>${meetingBadge()}</span><span data-meeting-location data-hide-when-paused ${meetingSchedule().holiday?'hidden':''}>${esc(meetingLocation()||"—")}</span></div><div class="meeting-notes meeting-preview" data-meeting-notes data-hide-when-paused ${!meetingNotes()?'hidden':''}>${esc(meetingNotes())}</div></div>`;}
function bindHomeDetails(root){
  root.querySelectorAll('[data-detail]').forEach(button=>{button.onclick=()=>show(button.dataset.detail);});
}
function updateHomeDetails(){
  document.getElementById('homeMeeting').outerHTML=meetingCardBody();
  const events=document.getElementById('homeEvents');
  events.innerHTML=countdownCards();
  bindHomeDetails(events);
  const pinned=document.getElementById('homePinned');
  pinned.innerHTML=pinnedStrip();
  bindHomeDetails(pinned);
}
const jstYearFormat=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tokyo',year:'numeric'});
const currentJstYear=()=>jstYearFormat.format(new Date());
function render(){const m=moonPhase();document.getElementById('app').innerHTML=`<div class="shell">${siteHeader({home:true})}<section class="cards home-cards">${card('meeting','large',lineIcon('meeting'),'今週の観測会',meetingCardBody())}${card('moon','mint',lineIcon('moon'),'今日の惑星情報',`<div class="card-body moonrow"><span class="moon">${m.icon}</span><div><div class="value">${m.label}</div><div class="hint">月齢 約 ${m.age.toFixed(1)} 日</div></div></div>`)}${card('weather','',lineIcon('weather'),'茜浜の天気',`<div class="card-body weatherline"><span class="weathericon" id="wxIcon">${lineIcon('weather')}</span><div><div class="value" id="wxText">取得中</div><div class="hint" id="wxTemp">千葉県習志野市 茜浜</div></div></div>`)}${card('news','news',lineIcon('news'),'今週の天文ニュース',`<div class="card-body" style="margin-left:0"><div id="newsList" class="news-list"><div class="news-state">ニュースを取得中です。</div></div></div>`)}${busTimetableCard()}<div id="homeEvents" style="display:contents">${countdownCards()}</div>${card('about','mint',lineIcon('about'),'ヘラクレスについて','')}</section><footer class="footer">©︎ 千葉工業大学 文化会 天文研究部<br>ヘラクレス <span id="herculesYear">${currentJstYear()}</span><br>All rights reserved.<br>本WebサイトはChatGPTを使用して作成しています。</footer></div>`;bindHomeDetails(document.getElementById('app'))}
const details={meeting:['今週の観測会',()=>`<div class="detail-box"><div class="meeting-summary"><strong data-meeting-date>${meetingDisplay()}</strong><span data-meeting-status>${meetingBadge()}</span></div><p data-meeting-published ${meetingSchedule().holiday?'hidden':''}>場所　<span data-meeting-location>${esc(meetingLocation()||"—")}</span></p><div data-meeting-published ${meetingSchedule().holiday?'hidden':''}><strong>特記事項</strong><div class="meeting-notes" data-meeting-notes>${esc(meetingNotes()||"—")}</div></div></div>`],moon:['今日の惑星情報',()=>{let m=moonPhase();return `<div class="detail-box" style="display:flex;align-items:center;gap:16px"><span style="font-size:52px">${m.icon}</span><div><b>${m.label}</b><br>月齢 約 ${m.age.toFixed(1)} 日</div></div><div class="weather-grid" id="skyTimes">時刻を取得しています。</div><p class="hint">茜浜付近、日本時間。月齢と時刻は目安です。</p>`}],weather:['茜浜の天気',()=>`<div class="detail-box" id="detailWeather">現在の天気を取得しています。</div>${weatherLinks()}`],news:['今週の天文ニュース',()=>`<div id="detailNews" class="detail-list">ニュースを取得中です。</div>`],about:['ヘラクレスについて',()=>`<div class="detail-box about-copy">${siteDescription()}</div>`]};
async function show(id,settingsReadBefore){
  const item=id.startsWith('countdown-')?countdowns.find(event=>String(event.id)===id.slice(10)&&!eventExpired(event)):null;
  const detail=item?[eventLink(item.title,item.eventUrl),()=>eventDetails(item)]:details[id];
  if(!detail)return;
  const modal=document.getElementById('modal');
  const content=document.getElementById('modalContent');
  const body=document.createElement('div');
  body.innerHTML=detail[1]();
  content.innerHTML=`<h2 id="modalTitle">${detail[0]}</h2>`;
  content.append(body);
  if(item)modal.dataset.eventId=item.id;
  else delete modal.dataset.eventId;
  modal.classList.add('show');
  if(id==='weather')void weather(true);
  if(id==='moon')void loadSkyTimes();
  if(id==='news')drawNews(true);
  if(id==='about'||id==='meeting'){
    const loaded=await loadSettings();
    if(loaded&&body.isConnected&&modal.classList.contains('show'))body.innerHTML=detail[1]();
  }
  if(id==='meeting'&&isWebApp()){
    if(settingsReadBefore===undefined){
      const started=Date.now();
      if(await loadSettings()){
        saveObservation();
        if(!body.isConnected||!modal.classList.contains('show'))return;
        body.innerHTML=detail[1]();
        settingsReadBefore=started;
      }
    }
    if(settingsReadBefore)void noticeCount('read-notices',settingsReadBefore,'meeting');
  }
}
function closeModal(){
  const modal=document.getElementById('modal');
  delete modal.dataset.eventId;
  modal.classList.remove('show');
}
document.getElementById('modal').onclick=event=>{if(event.target.id==='modal')closeModal()};
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModal()});
let settingsRequest, settingsUpdated=0;
function loadSettings(){
  if(settingsRequest)return settingsRequest;
  if(Date.now()-settingsUpdated<5000)return Promise.resolve(true);
  settingsRequest=fetchSettings().finally(()=>{settingsRequest=null;});
  return settingsRequest;
}
function settingsWithoutHomeWait(home){
  let timer;
  const fromHome=home.then(value=>{
    if(value?.settings)return value.settings;
    throw Error('Home response has no settings');
  });
  const direct=new Promise((resolve,reject)=>{
    let started=false;
    const start=()=>{
      if(started)return;
      started=true;
      readPageData('settings').then(resolve,reject);
    };
    timer=setTimeout(start,350);
    void fromHome.catch(start);
  });
  return Promise.any([fromHome,direct]).finally(()=>clearTimeout(timer));
}
async function fetchSettings(){
  try{
    const home=publicPageRequests.get('home');
    const settings=/^\/admin(?:\/|$)/.test(pagePath())?await api('settings'):
      home?await settingsWithoutHomeWait(home):await readPageData('settings');
    data={...data,...settings};
    settingsUpdated=Date.now();
    updateAnnouncementBadge();
    return true;
  }catch{return false}
}
async function loadNews(){try{news=await readPageData('news')}catch{}drawNews(false);drawNews(true)}function drawNews(detail){let target=document.getElementById(detail?'detailNews':'newsList');if(!target)return;if(!news.length){target.innerHTML=`<div class="news-state"><p>現在表示できる記事がありません。</p><div class="feature-links"><a class="secondary" href="https://www.astroarts.co.jp/" target="_blank" rel="noopener noreferrer">アストロアーツ ↗</a><a class="secondary" href="https://www.nao.ac.jp/news/topics/" target="_blank" rel="noopener noreferrer">国立天文台 ↗</a><a class="secondary" href="https://www.jaxa.jp/" target="_blank" rel="noopener noreferrer">JAXA ↗</a></div></div>`;return}target.innerHTML=news.slice(0,detail?15:3).map(n=>`<a class="${detail?'detail-news':'news-item'}" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer"><span class="news-source">${esc(n.source)}${n.date?' · '+displayDate(n.date):''}</span>${esc(n.title)}<span class="hint">　元記事 ↗</span></a>`).join('')}
async function weather(detail=false){try{let r=await pagesFetch('https://api.open-meteo.com/v1/forecast?latitude=35.665&longitude=140.012&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FTokyo');if(!r.ok)throw 0;let j=await r.json(),c=j.current,d=j.daily,t=`${wxLabel(c.weather_code)}　${Math.round(c.temperature_2m)}℃`;if(document.getElementById('wxText'))document.getElementById('wxText').textContent=t;if(document.getElementById('wxIcon'))document.getElementById('wxIcon').innerHTML=wxIcon(c.weather_code);if(detail&&document.getElementById('detailWeather'))document.getElementById('detailWeather').innerHTML=`<div class="weather-main"><span class="weather-big">${wxIcon(c.weather_code)}</span><div><b>${wxLabel(c.weather_code)}</b><strong>${Math.round(c.temperature_2m)}℃</strong><span>体感 ${Math.round(c.apparent_temperature)}℃</span></div></div><div class="weather-grid"><div><small>今日の最高 / 最低</small><b>${Math.round(d.temperature_2m_max[0])}℃ / ${Math.round(d.temperature_2m_min[0])}℃</b></div><div><small>湿度</small><b>${Math.round(c.relative_humidity_2m)}%</b></div><div><small>降水量</small><b>${c.precipitation} mm</b></div><div><small>風速</small><b>${c.wind_speed_10m} km/h</b></div></div><p class="hint">茜浜近隣地点の現在値　予報値（取得時刻 ${new Date(c.time).toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})}）</p>`}catch{if(document.getElementById('wxText'))document.getElementById('wxText').textContent='取得できません';if(detail&&document.getElementById('detailWeather'))document.getElementById('detailWeather').textContent='現在の天気を取得できません。'}}function wxIcon(c){return lineIcon(c===0?'sun':c>=51?'rain':'weather')}function wxLabel(c){if(c===0)return'快晴';if(c<=2)return'晴れ';if(c===3)return'くもり';if(c>=51&&c<=67||c>=80&&c<=82)return'雨';if(c>=71&&c<=77)return'雪';if(c>=95)return'雷雨';return'天気情報'}
function weatherLinks(){
  const link=(name,url)=>`<a class="secondary" href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`;
  return `<h3>茜浜</h3><div class="feature-links">${link('Windy（茜浜）','https://www.windy.com/35.665/140.012?35.665,140.012,12')}</div>
    <h3>習志野市</h3><div class="feature-links">${link('Yahoo!天気','https://weather.yahoo.co.jp/weather/jp/12/4510/12216.html')}${link('気象庁','https://www.data.jma.go.jp/yoho/data/jishin/met/kishoushien_Chiba_Narashino-shi.html')}</div>`;
}
async function loadSkyTimes(node=document.getElementById('skyTimes'),date){
  let values={};
  try{const response=await pagesFetch(date?'https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/sky?date='+encodeURIComponent(date):'https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/sky');if(response.ok)values=await response.json()}catch{}
  const labels={moonrise:'月の出',moonset:'月の入',sunrise:'日の出',sunset:'日の入'};
  node.innerHTML=Object.entries(labels).map(([key,label])=>`<div><small>${label}</small><b>${values[key]?timeFormat.format(new Date(values[key])):values[key]===null?'この日はなし':'取得できません'}</b></div>`).join('');
}
const planetViews={
  Neptune:{label:'海王星',diameter:49528,image:'d/d2/Neptune_Full_%28original%29.jpg',credit:'NASA/JPL　ボイジャー2号',source:'https://commons.wikimedia.org/wiki/File:Neptune_Full_%28original%29.jpg'},
  Uranus:{label:'天王星',diameter:51118,image:'8/8b/Uranus_from_Voyager_2.jpg',credit:'NASA　ボイジャー2号',source:'https://commons.wikimedia.org/wiki/File:Uranus_from_Voyager_2.jpg'},
  Saturn:{label:'土星',diameter:120536,image:'c/c7/Saturn_during_Equinox.jpg',credit:'NASA/JPL　カッシーニ',source:'https://commons.wikimedia.org/wiki/File:Saturn_during_Equinox.jpg'},
  Jupiter:{label:'木星',diameter:142984,image:'2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg',credit:'NASA/ESA　ハッブル宇宙望遠鏡',source:'https://commons.wikimedia.org/wiki/File:Jupiter_and_its_shrunken_Great_Red_Spot.jpg'},
  Mercury:{label:'水星',diameter:4879,image:'3/30/Mercury_in_color_-_Prockter07_centered.jpg',credit:'NASA　マリナー10号',source:'https://commons.wikimedia.org/wiki/File:Mercury_in_color_-_Prockter07_centered.jpg'},
  Venus:{label:'金星',diameter:12104,image:'1/11/PIA23791-Venus-NewlyProcessedView-20200608_%28cropped%29.jpg',credit:'NASA/JPL-Caltech',source:'https://science.nasa.gov/photojournal/venus-from-mariner-10/'},
  Mars:{label:'火星',diameter:6779,image:'5/58/Mars_23_aug_2003_hubble.jpg',credit:'NASA/ESA　ハッブル宇宙望遠鏡',source:'https://science.nasa.gov/asset/hubble/mars-near-opposition-1995-2005-2003/'}
};
let astronomyRequest;
function loadCalendarAstronomy(){
  if(!astronomyRequest){
    astronomyRequest=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js';
      script.onload=()=>window.Astronomy?resolve(window.Astronomy):reject(Error());
      script.onerror=()=>reject(Error());
      document.head.append(script);
    }).catch(error=>{astronomyRequest=null;throw error});
  }
  return astronomyRequest;
}
function planetObservation(astro,body,date){
  const observer=new astro.Observer(35.665,140.012,0);
  const direction=(object,time)=>{
    const position=astro.Equator(object,time,observer,true,true);
    return astro.Horizon(time,observer,position.ra,position.dec,'normal');
  };
  const start=+date-12*3600000;
  const intervals=[];
  let best=null;
  for(let minute=0;minute<1440;minute+=10){
    const time=new Date(start+minute*60000);
    if(direction('Sun',time).altitude>-6)continue;
    const {altitude,azimuth}=direction(body,time);
    if(altitude<10)continue;
    const last=intervals.at(-1);
    if(last&&last.end===minute-10)last.end=minute;
    else intervals.push({start:minute,end:minute});
    if(!best||altitude>best.altitude)best={time,altitude,azimuth};
  }
  const localTime=minute=>timeFormat.format(new Date(start+minute*60000));
  const windows=intervals.map(({start,end})=>start===end?localTime(start):localTime(start)+'〜'+localTime(end)).join('／');
  return {best,windows};
}
function planetPhoto(astro,body,date,large=false){
  const view=planetViews[body],light=astro.Illumination(body,date);
  let clip='';
  if(body==='Venus'){
    const points=[];
    const sun=astro.Ecliptic(astro.GeoVector('Sun',date,true)).elon;
    const planet=astro.Ecliptic(astro.GeoVector(body,date,true)).elon;
    const sign=(planet-sun+360)%360<180?1:-1;
    for(const [edgeIndex,edge] of [1,2*light.phase_fraction-1].entries()){
      for(let step=0;step<=24;step++){
        const theta=Math.PI*(edgeIndex===0?step:24-step)/24;
        points.push(`${50+sign*edge*50*Math.sin(theta)}% ${50-50*Math.cos(theta)}%`);
      }
    }
    clip=` style="clip-path:polygon(${points.join(',')})"`;
  }
  if(body==='Mars'){
    const apparentSize=view.diameter/(light.geo_dist*149597870.7)*206264.8;
    const scale=Math.max(.33,Math.min(1,apparentSize/25));
    clip=` style="width:${scale*100}%"`;
  }
  return `<span class="planet-disc"><img src="https://upload.wikimedia.org/wikipedia/commons/${view.image}" width="216" height="216" decoding="async" alt="${large?view.label+'の観測画像':''}"${clip}></span>`;
}
function renderPlanetCalendar(){
  const asDate=(year,month,day)=>new Date(Date.UTC(year,month,day,3));
  const iso=date=>date.toISOString().slice(0,10);
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date());
  const [year,month,day]=today.split('-').map(Number);
  const current=asDate(year,month-1,day);
  const root=document.getElementById('app');
  root.innerHTML=`<div class="shell">${siteHeader()}<main id="planetCalendar" class="planet-panel"><div class="planet-heading"><h1>惑星カレンダー</h1><div class="planet-switch"><select id="planetBody" aria-label="天体"><option value="Moon">月</option>${['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune'].map(key=>`<option value="${key}">${planetViews[key].label}</option>`).join('')}</select></div></div><p>習志野市 茜浜付近 ／ 日本時間</p><div class="planet-controls"><button type="button" data-month="-1" aria-label="前の月">‹</button><strong id="planetMonth" aria-live="polite"></strong><button type="button" data-month="1" aria-label="次の月">›</button><button type="button" data-month="today">今日</button></div><div class="planet-grid" id="planetDays"></div><section id="planetDetail" aria-live="polite"></section><p id="planetCredit" class="planet-notes">月相と月齢は日本時間12時の概算です。月面画像は日本時間12時のNASAによる可視化です。<br><a href="https://svs.gsfc.nasa.gov/gallery/moonphase/">画像提供 NASA Scientific Visualization Studio</a></p></main></div>`;
  const panel=document.getElementById('planetCalendar'),grid=document.getElementById('planetDays'),detail=document.getElementById('planetDetail');
  const credit=panel.querySelector('#planetCredit'),moonCredit=credit.innerHTML;
  let selected=current,body='Moon',astro;
  const monthIndex=date=>date.getUTCFullYear()*12+date.getUTCMonth();
  function moonImage(date,large=false){
    const year=date.getUTCFullYear();
    const series={2025:'a005400/a005415',2026:'a005500/a005587'}[year];
    if(!series)return large?'<span>この年の月面画像は未掲載です。</span>':'';
    const hour=1+(date-Date.UTC(year,0,1))/3600000;
    const frame=String(hour).padStart(4,'0');
    const resolution=large?'730x730':'216x216';
    const src=`https://svs.gsfc.nasa.gov/vis/a000000/${series}/frames/${resolution}_1x1_30p/moon.${frame}.jpg`;
    return `<img src="${src}" width="216" height="216" decoding="async" alt="${large?'選択日の月面（北を上に表示）':''}">`;
  }
  function select(date){
    selected=date;
    const key=iso(date),{age,label}=moonPhase(+date);
    grid.querySelectorAll('[data-date]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.date===key)));
    if(body!=='Moon'){
      const view=planetViews[body],heading=`${date.getUTCMonth()+1}月${date.getUTCDate()}日　${view.label}`;
      if(!astro){detail.innerHTML=`<h2>${heading}</h2><p>天体データを読み込み中…</p>`;return}
      const illumination=astro.Illumination(body,date);
      const {best,windows}=planetObservation(astro,body,date);
      const diameter=view.diameter/(illumination.geo_dist*149597870.7)*206264.8;
      const directions=['北','北東','東','南東','南','南西','西','北西'];
      const position=best?`${timeFormat.format(best.time)}ごろ　${directions[Math.round(best.azimuth/45)%8]}<span class="planet-reading">方位角 ${Math.round(best.azimuth)%360}°　高度 ${Math.round(best.altitude)}°</span>`:'—';
      detail.innerHTML=`<div class="planet-detail">${planetPhoto(astro,body,date,true)}<div><h2>${heading}</h2></div></div><div class="sky-times planet-facts"><div><small>照らされている割合</small><b>${(100*illumination.phase_fraction).toFixed(1)}%</b></div><div><small>明るさ</small><b>${illumination.mag.toFixed(1)}等</b></div><div><small>見かけの直径</small><b>${diameter.toFixed(1)}秒角</b></div></div><div class="sky-times"><div><small>観測しやすい時間帯</small><b>${windows||'目安を満たす時間帯なし'}</b></div><div><small>時間帯内で最も高い頃</small><b>${position}</b></div></div>`;
      return;
    }
    detail.innerHTML=`<div class="planet-detail">${moonImage(date,true)}<div><h2>${date.getUTCMonth()+1}月${date.getUTCDate()}日</h2><p>${label}　月齢 約 ${age.toFixed(1)}日</p></div></div><div class="sky-times">時刻を取得中…</div>`;
    loadSkyTimes(detail.querySelector('.sky-times'),key);
  }
  function showMonth(date){
    const y=date.getUTCFullYear(),m=date.getUTCMonth(),delta=monthIndex(date)-monthIndex(current);
    panel.querySelector('#planetMonth').textContent=`${y}年${m+1}月`;
    panel.querySelector('[data-month="-1"]').disabled=delta<=-11;
    panel.querySelector('[data-month="1"]').disabled=delta>=11;
    const weekdays=[...'日月火水木金土'].map(name=>`<span class="planet-weekday">${name}</span>`).join('');
    const blanks='<span aria-hidden="true"></span>'.repeat(asDate(y,m,1).getUTCDay());
    const days=Array.from({length:asDate(y,m+1,0).getUTCDate()},(_,i)=>{
      const date=asDate(y,m,i+1),key=iso(date),{label}=moonPhase(+date);
      return `<button type="button" class="planet-day" data-date="${key}" aria-label="${m+1}月${i+1}日、${body==='Moon'?label:planetViews[body].label}" ${key===today?'aria-current="date"':''}>${i+1}${body==='Moon'?moonImage(date):astro?planetPhoto(astro,body,date):''}</button>`;
    }).join('');
    grid.innerHTML=weekdays+blanks+days;
    select(date);
  }
  panel.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(button?.dataset.date)select(new Date(button.dataset.date+'T03:00:00Z'));
    if(button?.dataset.month==='today')showMonth(current);
    else if(button?.dataset.month)showMonth(asDate(selected.getUTCFullYear(),selected.getUTCMonth()+Number(button.dataset.month),1));
  });
  panel.querySelector('#planetBody').addEventListener('change',async event=>{
    const next=event.target.value;
    body=next;
    const view=planetViews[body];
    credit.innerHTML=view?`照明率　等級　視直径は正午の計算値です。観測時間帯は太陽高度−6°以下　天体高度10°以上を10分刻みで計算しています。地形や天候は含みません。${body==='Uranus'||body==='Neptune'?' 観測には双眼鏡や望遠鏡が必要です。':''}<br><a href="${view.source}">画像 ${view.credit}</a>（過去の観測画像${body==='Venus'?'にその日の照明率を反映':''}）`:moonCredit;
    showMonth(selected);
    if(!view||astro)return;
    try{
      astro=await loadCalendarAstronomy();
      if(body===next)showMonth(selected);
    }catch{
      if(body===next)detail.innerHTML='<p>天体データを読み込めませんでした。天体を選び直すと再試行できます。</p>';
    }
  });
  showMonth(current);
}
const atlasLaunchUrl='/ATLAS/?from=hercules';
const siteLinks=[['/','home','ホーム'],['/calendar','calendar','部活行事カレンダー','calendar'],['/planet-calendar','moon','惑星カレンダー'],['/members','members','部員統計','members'],['/procedures','procedures','手続き・書類','procedures'],['/space-quiz','star','天文宇宙検定クイズ','quiz'],['/atlas','atlas','3D太陽系シミュレーター'],['/records','calendar','実績・記録','records'],['/inventory','procedures','物品管理','inventory'],['/photos','photos','写真共有','photos'],['/external-services','link','外部リンク'],['/university','school','運営時間','university'],['/guide','about','設定・利用ガイド'],['/faq','about','Ｑ＆Ａ','faq'],['/ikenbako','feedback','意見箱','feedback'],['/admin','admin','運営']];
const adminPages=Object.fromEntries([
  ...siteLinks.filter(link=>link[3]).map(([, , label,key])=>[key,key==='university'?'大学の情報':label]),
  ['bus-timetable','学バス時刻表'],['meeting','観測会'],['announcement','システムのお知らせ'],['club-notices','部からのお知らせ'],['events','イベント'],['about','サイトの説明']
]);
const adminGroups=[
  ['予定・お知らせ','calendar',[
    ['meeting','観測会の日程・開催状況・休止期間を設定'],
    ['calendar','部活行事カレンダーを掲載・差し替え'],
    ['events','イベントとカウントダウンを管理'],
    ['club-notices','部からのお知らせを投稿・編集'],
    ['announcement','システム通知に出す案内を更新']]],
  ['部の記録・情報','procedures',[
    ['records','実績や活動の記録を編集'],['photos','公開写真を管理'],['inventory','物品や在庫を更新'],
    ['members','部員統計の表示や集計を更新'],['procedures','手続きや書類のリンクを編集']]],
  ['大学・コンテンツ','school',[
    ['university','大学の施設情報を編集'],['bus-timetable','学バスの時刻表を更新'],
    ['quiz','クイズの問題シートを管理'],['faq','質問・回答とタグを編集']]],
  ['サイト管理','admin',[['feedback','意見箱に届いた内容を確認'],['about','ヘラクレスの紹介文を編集']]]
];
const adminNavigationEntries=adminGroups.flatMap(([title,icon,entries])=>entries);
function adminNavigation(page){
  const path=key=>'/HERCULES/admin/'+key+'/';
  if(page)return '<nav class="admin-section-nav" aria-label="運営の項目"><a href="/HERCULES/admin/">運営トップ</a><span aria-hidden="true">›</span><span aria-current="page">'+esc(adminPages[page])+'</span></nav><label class="admin-jump">別の項目に移動<select id="adminJump"><option value="">項目を選ぶ</option>'+adminGroups.map(([title,,entries])=>'<optgroup label="'+esc(title)+'">'+entries.filter(([key])=>key!==page&&Object.hasOwn(adminPages,key)).map(([key])=>'<option value="'+key+'">'+esc(adminPages[key])+'</option>').join('')+'</optgroup>').join('')+'</select></label>';
  const listed=new Set(adminNavigationEntries.map(([key])=>key));
  const extras=Object.keys(adminPages).filter(key=>!listed.has(key)).map(key=>[key,'運営項目を開く']);
  return '<p class="hint">管理したい項目を選んでください。</p><nav class="ops-nav admin-directory" aria-label="運営の項目">'+[...adminGroups,...(extras.length?[['その他','admin',extras]]:[])].map(([title,icon,entries])=>'<section><h2>'+lineIcon(icon)+esc(title)+'</h2><ul>'+entries.filter(([key])=>Object.hasOwn(adminPages,key)).map(([key,summary])=>'<li><a class="admin-directory-link" href="'+path(key)+'"><span><strong>'+esc(adminPages[key])+'</strong><small>'+esc(summary)+'</small></span><span aria-hidden="true">›</span></a></li>').join('')+'</ul></section>').join('')+'</nav>';
}
function field(name,label,type='text',attrs=''){
  return `<div class="field"><label for="${name}">${label}</label><input id="${name}" name="${name}" type="${type}" ${attrs}></div>`;
}
async function api(path,method='GET',body,galleryState){
  const route=currentDataRoute();
  const fetcher=method==='GET'&&path.startsWith('photos?')?galleryFetch:pagesFetch;
  const response=await fetcher(sitesOrigin+'/api/'+path,{method,headers:body===undefined?undefined:{'content-type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)},galleryState);
  const result=await response.json().catch(error=>{
    if(response.ok)recordDataResponse(new URL('/api/'+path,sitesOrigin),method,route,true);
    throw error;
  });
  if(!response.ok)throw Error(result.error||'操作できませんでした。');
  return result;
}
const busStations=[
  ['shin-narashino','新習志野発'],
  ['tsudanuma','津田沼発']
];
const busApiPath=station=>'bus-timetable/'+station;
function busTimetableCard(){
  return `<section class="card bus-timetable" aria-labelledby="busTimetableTitle">
    <h2 class="card-head" id="busTimetableTitle"><span class="glyph">${lineIcon('bus')}</span>学バス時刻表</h2>
    <label for="busDeparture">出発地</label>
    <select id="busDeparture">${busStations.map(([id,label])=>`<option value="${id}">${label}</option>`).join('')}</select>
    <div id="busTimetableResult" aria-live="polite"></div>
  </section>`;
}
function busFileLink(station,label){
  return `<a class="secondary" href="${sitesOrigin}/api/${busApiPath(station)}/file" target="_blank" rel="noopener">${esc(label)}の時刻表（PDF）を開く</a>`;
}
function initBusTimetable(){
  const select=document.getElementById('busDeparture');
  const output=document.getElementById('busTimetableResult');
  let latestRead=0;
  async function refresh(){
    const read=++latestRead;
    const station=select.value;
    const label=select.selectedOptions[0].textContent;
    output.textContent='時刻表を読み込み中…';
    await showPublicPageData(busApiPath(station),({file})=>{
      if(read!==latestRead||!output.isConnected)return;
      if(file)output.innerHTML=busFileLink(station,label);
      else output.textContent='時刻表はまだ登録されていません。';
    },()=>{
      if(read===latestRead)output.textContent='時刻表を取得できませんでした。';
    });
  }
  select.onchange=refresh;
  void refresh();
}
function busTimetableAdminPanel(){
  return busStations.map(([station,label])=>`<section class="ops-card"><h2>${label}</h2>
    <p id="busCurrent-${station}" role="status"></p>
    <form id="busUpload-${station}">
      ${field('busFile-'+station,label+'の時刻表','file','accept="application/pdf,.pdf" required')}
      <p class="hint">PDF、最大5 MB。</p>
      <button class="primary" type="submit">登録・差し替え</button>
      <p id="busStatus-${station}" role="status"></p>
    </form></section>`).join('');
}
function initBusTimetableAdmin(){
  for(const [station,label] of busStations){
    const input=document.getElementById('busFile-'+station);
    const current=document.getElementById('busCurrent-'+station);
    const path=busApiPath(station);
    let latestRead=0;
    async function refresh(){
      const read=++latestRead;
      current.textContent='情報を取得中…';
      try{
        const {file}=await api(path);
        if(read!==latestRead)return;
        if(file)current.innerHTML=busFileLink(station,label)+'　'+esc(file.filename);
        else current.textContent='時刻表はまだ登録されていません。';
      }catch{
        if(read===latestRead)current.textContent='掲載状況を取得できませんでした。';
      }
    }
    bindSave('busUpload-'+station,'busStatus-'+station,async()=>{
      const file=input.files[0];
      const saved=await uploadPublishedFile(path,file);
      const filename=saved?.file?.filename??file.name;
      ++latestRead;
      input.value='';
      current.innerHTML=busFileLink(station,label)+'　'+esc(filename);
      rememberPageData(path,{file:{filename}});
    });
    void refresh();
  }
}
async function uploadPublishedFile(path,file){
  if(!file)throw Error('ファイルを選択してください。');
  if(file.size>5*1024*1024)throw Error('ファイルは5 MB以下にしてください。');
  const response=await pagesFetch(sitesOrigin+'/api/'+path,{
    method:'PUT',headers:{'x-calendar-filename':encodeURIComponent(file.name)},body:file
  });
  if(!response.ok){
    const result=await response.json().catch(()=>null);
    throw Error(result?.error||'登録できませんでした。');
  }
  return response.json().catch(()=>null);
}
const statusEffects=new WeakMap();
function showStatus(output,message,temporary=true){
  const previous=statusEffects.get(output);
  if(previous){
    clearTimeout(previous.timer);
    previous.animation?.cancel();
    statusEffects.delete(output);
  }
  output.textContent=message;
  if(!temporary)return;
  const effect={timer:setTimeout(()=>{
    if(output.textContent!==message||!output.isConnected)return;
    effect.animation=output.animate([{opacity:1},{opacity:0}],matchMedia('(prefers-reduced-motion: reduce)').matches?0:650);
    effect.animation.onfinish=()=>{
      if(output.textContent===message)output.textContent='';
      statusEffects.delete(output);
    };
  },3500)};
  statusEffects.set(output,effect);
}
function bindSave(id,status,save){
  const form=document.getElementById(id),output=document.getElementById(status);
  form.onsubmit=async event=>{
    event.preventDefault();
    const submit=form.querySelector('button[type=submit]');
    submit.disabled=true;
    showStatus(output,'保存中…',false);
    try{await save(form);showStatus(output,'保存しました。')}
    catch(error){showStatus(output,error.message,false)}
    finally{submit.disabled=false}
  };
}
function openEditor(title,fields,values,save){
  const dialog=document.getElementById('editor');
  document.getElementById('editorContent').innerHTML=`<h2 id="editorTitle">${title}</h2><form id="editorForm">${fields}
    <div class="feature-links"><button type="submit" class="primary">保存</button><button type="button" class="secondary" id="cancelEditor">キャンセル</button></div>
    <p id="editorStatus" role="status"></p></form>`;
  const form=document.getElementById('editorForm');
  for(const input of form.elements){
    if(!Object.hasOwn(values,input.name))continue;
    if(input.type==='checkbox')input.checked=Boolean(values[input.name]);
    else input.value=values[input.name]??'';
  }
  document.getElementById('cancelEditor').onclick=()=>dialog.close();
  bindSave('editorForm','editorStatus',async form=>{
    await save(form);
    dialog.close();
  });
  dialog.showModal();
}
function openEventEditor(event){
  const key='hercules-event-draft-'+(event?.id??'new');
  let draft={};
  try{draft=JSON.parse(sessionStorage.getItem(key)||'{}')}catch{}
  const values={...(event??{showCountdown:true}),...draft};
  const fields=document.getElementById('eventFields').content.cloneNode(true);
  for(const input of fields.querySelectorAll('[id]')){
    const label=fields.querySelector('label[for="'+input.id+'"]');
    if(label)label.htmlFor='edit-'+input.id;
    input.id='edit-'+input.id;
  }
  const iconSelect=fields.querySelector('select');
  if(values.icon&&!Array.from(iconSelect.options).some(option=>option.value===values.icon))
    iconSelect.add(new Option('現在のアイコン',values.icon));
  const container=document.createElement('div');
  container.append(fields);
  const read=form=>{
    const body=Object.fromEntries(new FormData(form));
    body.pinned=form.elements.pinned.checked;
    body.showCountdown=form.elements.showCountdown.checked;
    return body;
  };
  openEditor(event?'イベントを編集':'イベントを追加',container.innerHTML,values,async form=>{
    await api(event?'countdowns/'+event.id:'countdowns',event?'PUT':'POST',read(form));
    try{sessionStorage.removeItem(key)}catch{}
    await loadCountdowns();
    drawCountdownAdmin();
    showStatus(document.getElementById('saved'),event?'変更を保存しました。':'イベントを追加しました。');
  });
  const form=document.getElementById('editorForm');
  const saveDraft=()=>{try{sessionStorage.setItem(key,JSON.stringify(read(form)))}catch{}};
  form.addEventListener('input',saveDraft);
  form.addEventListener('change',saveDraft);
}
function editEvent(id){
  const event=countdowns.find(item=>item.id===id);
  if(event)openEventEditor(event);
}
let adminProcedures=[];
function procedureKindField(){
  return '<div class="field"><label for="procedureKind">掲載先</label><select name="kind" id="procedureKind"><option value="form">手続き</option><option value="document">書類</option></select></div>';
}
function editProcedure(id){
  const procedure=adminProcedures.find(item=>item.id===id);
  if(!procedure)return;
  openEditor('掲載内容を編集',`${id===0?'':procedureKindField()}${field('editTitle','名称','text','required maxlength="80"')}${field('editUrl','リンク先URL','url','required')}
    <div class="field"><label for="editDescription">説明</label><textarea id="editDescription" name="editDescription" maxlength="500"></textarea></div>`,
    {kind:procedure.kind||'form',editTitle:procedure.title,editUrl:procedure.url,editDescription:procedure.description},async form=>{
      const fields=new FormData(form);
      await api('procedures/'+id,'PUT',{kind:fields.get('kind')??undefined,title:fields.get('editTitle'),url:fields.get('editUrl'),description:fields.get('editDescription')});
      await loadProcedureAdmin();
      showStatus(document.getElementById('procedureStatus'),'変更を保存しました。');
    });
}
function admin(page){
  disposeCalendarViewer?.();
  const title=adminPages[page]||'運営';
  const panels={
    'bus-timetable':busTimetableAdminPanel,
    records:recordsAdminPanel,
    inventory:()=>inventoryPanel(true),
    photos:()=>photoGallery(true),
    calendar:()=>`<section class="ops-card"><h2>掲載ファイル</h2><div id="calendarCurrent"></div>
      <form id="calendarUpload"><div class="field"><label for="calendarFile">カレンダーファイル</label><input id="calendarFile" type="file" accept="application/pdf,image/png,image/jpeg" required></div>
      <p class="hint">PDF　PNG　JPEG、最大5 MB。登録したファイルはサイトの閲覧者が見られます。</p>
      <div class="feature-links"><button type="submit" class="primary">登録　差し替え</button><button type="button" class="secondary" id="calendarRemove" hidden>掲載を取り下げる</button></div>
      <p id="calendarStatus" role="status"></p></form></section>`,

    meeting:()=>`<section class="ops-card"><h2>観測会の管理</h2><p class="hint">日付を空欄にすると次の金曜日を表示します。</p><p><strong data-meeting-date>${meetingDisplay()}</strong></p>
      <form id="meetingForm"><div class="field"><label for="meetingStatusInput">開催状況</label><select id="meetingStatusInput"><option value="pending">未定</option><option value="scheduled">開催予定</option><option value="cancelled">中止</option></select></div>${field('meetingDateInput','観測会の日付（任意）','date')}<label for="meetingRepeatInput"><input id="meetingRepeatInput" type="checkbox" style="width:auto"> 以後も毎週、同じ場所・特記事項で公開する</label><p class="hint">日付を指定した場合は、その日以降、同じ曜日に開催予定を表示します。指定日に「中止」にしても、次週以降は開催予定になります。</p><fieldset><legend>長期休み・休止期間（任意）</legend>${field('meetingHolidayStartInput','開始日','date')}${field('meetingHolidayEndInput','終了日','date')}<p class="hint">開始日・終了日を含む期間は「長期休み・休止」と表示します。空欄で休止設定を解除できます。</p></fieldset><div class="field"><label for="locationInput">場所</label><input id="locationInput" maxlength="200"></div><div class="field"><label for="meetingInput">特記事項</label><textarea id="meetingInput" maxlength="2000"></textarea></div><button class="primary" id="save" disabled>観測会の設定を保存</button><p id="meetingStatus" class="ops-status hint" role="status"></p></form></section>
      `,
    announcement:()=>`<section class="ops-card">
      <form id="announcementForm">
        <div class="field"><label for="announcementInput">お知らせ本文</label><textarea id="announcementInput" maxlength="2000" disabled></textarea></div>
        <p class="hint">空欄で保存すると、お知らせを取り下げます。</p>
        <button class="primary" type="submit" disabled>お知らせを保存</button>
        <p id="announcementStatus" role="status"></p>
      </form>
    </section>`,
    feedback:()=>`<section class="ops-card"><h2>投稿一覧</h2><p id="feedbackStatus" role="status"></p><div id="feedbackRows"></div></section>`,
    events:()=>`<section class="ops-card"><div class="ops-toolbar"><h2>登録済みイベント</h2><button id="addEvent" class="primary" type="button">イベントを追加</button></div><div id="countRows"></div></section><p id="saved" role="status"></p><template id="eventFields">
      <div class="count-form">${field('title','イベント名','text','required maxlength="40"')}${field('eventUrl','イベントのURL','url')}${field('deadline','公開期限（空欄なら開催日）','date')}${field('location','開催場所','text','maxlength="200"')}
      ${field('date','開催日','date','required')}${field('time','開始時刻（日本時間）','time')}${field('organizer','主催者サイトの表示タイトル／主催名','text','maxlength="200"')}${field('organizerUrl','主催者サイトのURL','url')}${field('mapTitle','地図の表示タイトル','text','maxlength="200"')}${field('mapUrl','地図のURL','url','placeholder="https://…"')}
      <div class="field"><label for="icon">アイコン</label><select id="icon" name="icon"><option value="calendar">カレンダー</option><option value="star">星</option><option value="meeting">望遠鏡</option><option value="moon">月</option></select></div></div>
      ${[['supplies','持ち物'],['precautions','注意事項'],['memo','メモ（公開）']].map(([name,label])=>`<div class="field"><label for="${name}">${label}</label><textarea id="${name}" name="${name}" maxlength="1000"></textarea></div>`).join('')}
      <p><label><input name="showCountdown" type="checkbox" checked> カウントダウンを表示</label></p><p><label><input name="pinned" type="checkbox"> ヘッダーに固定</label></p>
      </template>`,
    quiz:()=>`<section class="ops-card"><h2>問題シート</h2><div id="quizSources"></div><form id="quizSheetForm">
      ${field('name','シートの表示名','text','maxlength="80"')}
      ${field('sheetUrl','Google スプレッドシートのURL','url','required maxlength="2048" autocomplete="off"')}
      <p class="hint">リンクで閲覧できる問題専用シートの対象タブを指定してください。1行目は次の列順にします。</p>
      <p>級　章　出題年　問題　選択肢１　選択肢２　選択肢３　選択肢４　正解　解説</p>
      <p class="hint">1行に1問。級と章は番号、正解は1〜4を入力します。出題年と解説は空欄でも構いません。</p>
      <button class="primary" type="submit">確認して連携</button></form><p id="quizSheetStatus" role="status"></p></section>`,
    procedures:()=>`<section class="ops-card"><h2>追加</h2><form id="procedureForm">${procedureKindField()}${field('title','名称','text','required maxlength="80"')}${field('url','リンク先URL','url','required placeholder="https://…"')}
      <div class="field"><label for="description">説明</label><textarea id="description" name="description" maxlength="500"></textarea></div>
      <button class="primary" type="submit">追加</button></form></section><section class="ops-card"><h2>登録済みの手続き</h2><div id="procedureRows"></div></section><section class="ops-card"><h2>登録済みの書類</h2><div id="documentRows"></div></section><p id="procedureStatus" role="status"></p>`,
    university:universityAdminPanel,
    faq:faqAdminPanel,
    'club-notices':clubNoticeAdminPanel,
    about:()=>`<section class="ops-card"><form id="aboutForm"><div class="field"><label for="siteDescription">ヘラクレスについて</label><textarea id="siteDescription" rows="8" maxlength="3000"></textarea></div><button type="submit" class="primary" disabled>保存</button><p id="aboutStatus" role="status"></p></form></section>`,
    members:()=>`<section class="ops-card"><h2>メンテナンス</h2><form id="memberMaintenanceForm">
      <p><label><input id="membersMaintenance" type="checkbox" disabled> メンテナンスモードを有効にする</label></p>
      <p class="hint">有効にすると公開ページにはメンテナンスの案内を表示します。</p>
      <button type="submit" class="primary" disabled>保存</button><p id="maintenanceStatus" role="status"></p></form></section>
      <section class="ops-card"><h2>スプレッドシート連携</h2><form id="sheetForm">${field('sheetUrl','Google スプレッドシートのURL','url','autocomplete="off" maxlength="2048" placeholder="https://docs.google.com/spreadsheets/…"')}
      <p class="hint">リンクで閲覧できる集計用シートの対象タブを指定してください。「部員統計」の集計表、または「区分」「項目」「人数」「学部」形式に対応しています。</p>
      <p class="hint">登録済みのURLは表示されません。集計元を変更する場合は、新しいURLを入力してください。</p>
      <button type="submit" class="primary" disabled>リンクを保存</button> <button type="button" class="secondary" id="removeSheet" disabled>連携を解除</button><p id="sheetStatus" role="status"></p></form></section><section class="ops-card"><h2>学部　学科別の人数</h2><form id="memberForm"><div class="field"><label for="departments">学部、学科、人数（1行に1学科）</label>
      <textarea id="departments" required rows="6" placeholder="工学部,応用化学科,人数"></textarea></div>
      <div class="field"><label for="gender">男女別の人数（1行に1区分）</label><textarea id="gender" required rows="4" placeholder="男性,人数&#10;女性,人数"></textarea></div>
      <p class="hint">総部員数は学科別の人数から集計します。男女別の合計も同じ人数にしてください。</p>
      <button type="submit" class="primary">人数を保存</button> <button type="button" class="secondary" id="resetMembers">手入力を解除</button>
      <p id="memberStatus" role="status"></p></form></section>`
  };
  document.title=title+' | ヘラクレス';
  document.getElementById('app').innerHTML=`<main class="admin">${siteHeader({adminBack:Boolean(page),adminControls:true})}
    <form id="login" class="ops-card"><h1 class="${page==='inventory'?'inventory-heading':''}">${title}</h1><div class="field"><label for="phrase">幹部用の合言葉</label><input id="phrase" type="password" required></div><button class="primary">開く</button> <progress aria-label="運営認証の進行状況" hidden></progress><p id="err" role="status"></p></form>
    <div id="panel" class="ops-panel" hidden><div class="ops-toolbar"><h1 class="${page==='inventory'?'inventory-heading':''}">${title}</h1></div><p class="hint" id="adminOpenTime" role="status" hidden></p>${adminNavigation(page)}${page?panels[page]():''}</div></main>`;
  const login=document.getElementById('login');
  login.hidden=true;
  function open(elapsed){
    login.reset();
    if(elapsed!==undefined){
      const result=document.getElementById('adminOpenTime');
      result.hidden=false;
      showStatus(result,elapsed+' 秒で開きました。');
    }
    login.hidden=true;
    document.getElementById('panel').hidden=false;
    const back=document.getElementById('adminBack');
    if(back)back.hidden=false;
    document.getElementById('adminLogout').hidden=false;
    initAdmin(page);
    const jump=document.getElementById('adminJump');
    if(jump)jump.onchange=()=>{if(Object.hasOwn(adminPages,jump.value))location.assign('/HERCULES/admin/'+jump.value+'/');};
  }
  document.getElementById('adminLogout').onclick=async()=>{
    try{await api('admin/session','DELETE');setAdminToken('');location.reload()}
    catch(error){alert(error.message)}
  };
  const token=currentAdminToken();
  if(!token){bindPagesLogin(login,open);return;}
  preloadAdmin(page,token);
  if(token===verifiedAdminToken){open();return;}
  const status=login.querySelector('#err');
  const button=login.querySelector('button');
  login.hidden=false;
  status.textContent='認証確認中…';
  button.disabled=true;
  const checkSession=async()=>{
    try{
      const response=await pagesFetch(sitesOrigin+'/api/admin/session',{cache:'no-store'});
      if(!login.isConnected)return;
      if(response.ok){verifiedAdminToken=token;open();return;}
      if(response.status===401){
        setAdminToken('');
        status.textContent='';
        button.textContent='開く';
        login.querySelector('input').required=true;
        bindPagesLogin(login,open);
        return;
      }
      throw Error('認証状態を確認できませんでした。');
    }catch(error){
      if(!login.isConnected)return;
      status.textContent=error.message;
      button.textContent='再試行';
      login.querySelector('input').required=false;
      login.onsubmit=event=>{event.preventDefault();button.disabled=true;void checkSession();};
    }finally{
      button.disabled=false;
    }
  };
  void checkSession();
}
function initAdmin(page){
  if(page==='announcement'){
    const form=document.getElementById('announcementForm');
    const input=document.getElementById('announcementInput');
    const button=form.querySelector('button');
    const status=document.getElementById('announcementStatus');
    status.textContent='お知らせを読み込み中…';
    void loadSettings().then(ok=>{
      if(!form.isConnected)return;
      if(!ok){status.textContent='お知らせを取得できませんでした。ページを再読み込みしてください。';return;}
      input.value=data.announcement||'';
      input.disabled=button.disabled=false;
      status.textContent='';
    });
    bindSave('announcementForm','announcementStatus',async()=>{
      const announcement=input.value;
      await api('settings','PUT',{announcement});
      data={...data,announcement};
      await announcementRequest;
      await loadAnnouncements(true);
    });
  }
  if(page==='records')initRecordsAdmin();
  if(page==='calendar')initCalendarAdmin();
  if(page==='bus-timetable')initBusTimetableAdmin();
  if(page==='inventory')initInventory(true);
  if(page==='photos')initPhotoGallery(true);
  if(page==='feedback')loadModeration();
  if(page==='meeting'){
    loadSettings().then(ok=>{
      if(ok){fill();document.getElementById('save').disabled=false}
      else document.getElementById('meetingStatus').textContent='設定を読み込めませんでした。';
    });
      document.getElementById('meetingForm').onsubmit=async event=>{
    event.preventDefault();
    const button=document.getElementById('save');
    const status=document.getElementById('meetingStatus');
    button.disabled=true;
    try{
      const body=Object.fromEntries([['meetingStatus','meetingStatusInput'],['meetingDate','meetingDateInput'],['location','locationInput'],['meeting','meetingInput'],['meetingHolidayStart','meetingHolidayStartInput'],['meetingHolidayEnd','meetingHolidayEndInput']].map(([key,id])=>[key,document.getElementById(id).value]));
      body.meetingRepeat=document.getElementById('meetingRepeatInput').checked;
      if((body.meetingHolidayStart||body.meetingHolidayEnd)&&(!meetingDateValue(body.meetingHolidayStart)||!meetingDateValue(body.meetingHolidayEnd)||body.meetingHolidayStart>body.meetingHolidayEnd)){
        status.textContent='休止期間の開始日と終了日を確認してください。';
        return;
      }
      const response=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/settings',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
      if(!response.ok)throw Error();
      data={...data,...body,meetingStatusDate:body.meetingDate||meetingSchedule({...body,meetingHolidayStart:'',meetingHolidayEnd:''}).date};
      document.querySelectorAll('[data-meeting-date]').forEach(node=>{node.textContent=meetingDisplay()});
      showStatus(status,'保存しました。');
    }catch{status.textContent='保存できませんでした。'}
    finally{button.disabled=false}
  };

  }
  if(page==='events'){
    loadCountdowns().then(drawCountdownAdmin);
    document.getElementById('addEvent').onclick=()=>openEventEditor();
  }
  if(page==='quiz'){
    const status=document.getElementById('quizSheetStatus');
    const list=document.getElementById('quizSources');
    const refresh=async()=>{
      const {sources}=await api('admin/quiz','POST');
      list.innerHTML=sources.map(source=>`<p class="ops-toolbar"><span>${esc(source.name)}</span><button type="button" class="secondary" data-remove-quiz="${source.id}">連携を解除</button></p>`).join('')||'<p class="hint">登録済みのシートはありません。</p>';
    };
    refresh().catch(error=>{status.textContent=error.message});
    list.onclick=async event=>{
      const button=event.target.closest('[data-remove-quiz]');
      if(!button||!confirm('このシートの連携を解除しますか？'))return;
      button.disabled=true;
      try{await api('admin/quiz','DELETE',{id:Number(button.dataset.removeQuiz)});await refresh();showStatus(status,'連携を解除しました。')}
      catch(error){status.textContent=error.message;button.disabled=false}
    };
    bindSave('quizSheetForm','quizSheetStatus',async form=>{
      await api('admin/quiz','PUT',Object.fromEntries(new FormData(form)));
      form.reset();
      await refresh();
    });
  }
  if(page==='procedures'){
    loadProcedureAdmin();
    bindSave('procedureForm','procedureStatus',async form=>{
      await api('procedures','POST',Object.fromEntries(new FormData(form)));
      form.reset();
      await loadProcedureAdmin();
    });
  }
  if(page==='university')void initUniversityAdmin();
  if(page==='faq')void initFaqAdmin();
  if(page==='club-notices')initClubNoticeAdmin();
  if(page==='about'){
    const form=document.getElementById('aboutForm');
    const status=document.getElementById('aboutStatus');
    status.textContent='情報を取得中…';
    api('admin/config','POST').then(config=>{
      document.getElementById('siteDescription').value=config.description??defaultDescription;
      status.textContent='';
      form.querySelector('button').disabled=false;
    }).catch(error=>{document.getElementById('aboutStatus').textContent=error.message});
    bindSave('aboutForm','aboutStatus',()=>api('admin/config','PUT',{description:document.getElementById('siteDescription').value}));
  }
  if(page==='members'){
    const sheetForm=document.getElementById('sheetForm');
    const maintenanceForm=document.getElementById('memberMaintenanceForm');
    const maintenance=document.getElementById('membersMaintenance');
    bindSave('memberMaintenanceForm','maintenanceStatus',async()=>{
      const enabled=maintenance.checked;
      maintenance.disabled=true;
      try{await api('admin/config','PUT',{membersMaintenance:enabled})}
      finally{maintenance.disabled=false}
    });
    const sheetUrl=document.getElementById('sheetUrl');
    const removeSheet=document.getElementById('removeSheet');
    const sheetStatus=document.getElementById('sheetStatus');
    api('admin/config','POST').then(config=>{
      maintenance.checked=Boolean(config.membersMaintenance);
      maintenance.disabled=false;
      maintenanceForm.querySelector('button').disabled=false;
      removeSheet.disabled=!config.sheetConfigured;
      sheetStatus.textContent=config.sheetConfigured?'リンク登録済み':'リンク未登録';
      sheetForm.querySelector('button').disabled=false;
    }).catch(error=>{
      document.getElementById('sheetStatus').textContent=error.message;
      document.getElementById('maintenanceStatus').textContent=error.message;
    });
    bindSave('sheetForm','sheetStatus',async()=>{
      if(!sheetUrl.value.trim())throw Error('スプレッドシートのURLを入力してください。');
      await api('admin/config','PUT',{sheetUrl:sheetUrl.value});
      sheetUrl.value='';
      removeSheet.disabled=false;
      await loadMemberAdmin();
    });
    removeSheet.addEventListener('click',async()=>{
      if(!confirm('登録済みのスプレッドシート連携を解除しますか？'))return;
      removeSheet.disabled=true;
      try{
        await api('admin/config','PUT',{sheetUrl:''});
        sheetUrl.value='';
        showStatus(sheetStatus,'リンクの登録を解除しました。');
        await loadMemberAdmin();
      }catch(error){
        removeSheet.disabled=false;
        sheetStatus.textContent=error.message;
      }
    });
    loadMemberAdmin();
    bindSave('memberForm','memberStatus',async()=>{
      const lines=id=>document.getElementById(id).value.split(/\r?\n/).filter(row=>row.trim()).map(row=>row.split(/[,，]/).map(value=>value.trim()));
      const number=value=>/^\d+$/.test(value)?Number(value):null;
      const departments=lines('departments').map(row=>({faculty:row.length===3?row[0]:'',name:row[1],count:number(row[2])}));
      const gender=lines('gender').map(row=>({name:row[0],count:row.length===2?number(row[1]):null}));
      await api('members','PUT',{departments,gender});
    });
    document.getElementById('resetMembers').onclick=async()=>{
      if(!confirm('手入力を解除しますか？ 集計シートが設定されている場合は、その内容を表示します。'))return;
      try{await api('members','PUT',null);await loadMemberAdmin()}
      catch(error){document.getElementById('memberStatus').textContent=error.message}
    };
  }
}
async function loadMemberAdmin(){
  try{
    const result=await api('members');
    document.getElementById('departments').value=(result.departments||[]).map(row=>[row.faculty||(facultyFor(row)==='学部未分類'?'':facultyFor(row)),row.name,row.count].join(',')).join('\n');
    document.getElementById('gender').value=(result.gender||[]).map(row=>[row.name,row.count].join(',')).join('\n');
    document.getElementById('memberStatus').textContent='';
  }catch(error){document.getElementById('memberStatus').textContent=error.message}
}
function recordActions(edit,remove,id){
  return `<div class="record-actions"><button class="secondary" data-action="${edit}" data-record="${id}">編集</button><button class="secondary" data-action="${remove}" data-record="${id}">削除</button></div>`;
}
async function loadProcedureAdmin(){
  const groups=[
    [document.getElementById('procedureRows'),false,'手続き'],
    [document.getElementById('documentRows'),true,'書類'],
  ];
  try{
    const {items}=await api('procedures');
    adminProcedures=items;
    for(const [node,isDocument,label] of groups){
      const records=items.filter(item=>(item.kind==='document')===isDocument);
      node.innerHTML=records.map(item=>`<article class="ops-post"><div class="ops-toolbar"><b>${esc(item.title)}</b>${recordActions('editProcedure','deleteProcedure',item.id)}</div><p>${esc(item.description)}</p></article>`).join('')||
        `<p class="hint">登録済みの${label}はありません。</p>`;
    }
  }catch(error){for(const [node] of groups)node.textContent=error.message;}
}
async function deleteProcedure(id){
  if(!confirm('この掲載項目を削除しますか？'))return;
  const output=document.getElementById('procedureStatus');
  try{await api('procedures/'+id,'DELETE');await loadProcedureAdmin();showStatus(output,'削除しました。')}
  catch(error){output.textContent=error.message}
}
async function loadCountdowns(){try{let r=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/countdowns'+(document.getElementById('countRows')?'?scope=admin':''));if(r.ok)countdowns=await r.json()}catch{}}function drawCountdownAdmin(){let box=document.getElementById('countRows');if(!box)return;box.innerHTML=countdowns.length?countdowns.map(c=>`<article class="ops-post"><div class="ops-toolbar"><b>${lineIcon(countdownIcon(c.icon))} ${esc(c.title)}${eventExpired(c)?'　<span class="hint">期限切れ</span>':''}</b>${recordActions('editEvent','deleteCountdown',c.id)}</div><p class="hint">${eventDate(c)} ${esc(c.location)} ${esc(c.organizer)}</p><label class="hint"><input type="checkbox" ${c.pinned?'checked':''} data-pin-event="${c.id}"> ヘッダー固定</label></article>`).join(''):'<p class="hint">登録済みのイベントはありません。</p>'}async function pinCountdown(id,pinned){let r=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/countdowns/'+id,{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({pinned})});if(r.ok){await loadCountdowns();drawCountdownAdmin();showStatus(document.getElementById('saved'),'ヘッダー表示を更新しました。')}}async function deleteCountdown(id){if(!confirm('このイベントを削除しますか？'))return;let r=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/countdowns/'+id,{method:'DELETE'});if(r.ok){await loadCountdowns();drawCountdownAdmin();showStatus(document.getElementById('saved'),'削除しました。')}}
let feedbackItems=[];function viewFeedback(id){let x=feedbackItems.find(v=>v.id===id);if(!x)return;document.getElementById('modalContent').innerHTML=`<h2 id="modalTitle">${esc(x.category)}の意見</h2><div class="detail-box" style="white-space:pre-wrap">${esc(x.message)}</div><p class="hint">受信：${displayTimestamp(x.created_at)}</p>`;document.getElementById('modal').classList.add('show')}async function loadModeration(){
  const rows=document.getElementById('feedbackRows');
  const status=document.getElementById('feedbackStatus');
  status.textContent='情報を取得中…';
  try{
    const response=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/feedback');
    if(!response.ok)throw Error();
    feedbackItems=await response.json();
    rows.innerHTML=feedbackItems.length?feedbackItems.map(item=>`<article class="ops-post"><div class="ops-toolbar"><b>${esc(item.category)}</b><time class="hint">${displayTimestamp(item.created_at)}</time></div><p>${esc(item.message)}</p><div class="ops-toolbar"><button class="secondary" data-action="viewFeedback" data-record="${item.id}">詳細</button><button class="secondary" data-action="deleteFeedback" data-record="${item.id}">削除</button></div></article>`).join(''):'<p class="hint">意見箱への投稿はありません。</p>';
    status.textContent='';
  }catch{status.textContent='意見箱の投稿を取得できませんでした。';}
}
async function deleteFeedback(id){
  const status=document.getElementById('feedbackStatus');
  if(status.dataset.deleting||!confirm('この意見を削除しますか？'))return;
  status.dataset.deleting='true';
  status.textContent='削除中…';
  try{
    const response=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/feedback/'+id,{method:'DELETE'});
    if(!response.ok)throw Error();
    feedbackItems=feedbackItems.filter(item=>item.id!==id);
    const rows=document.getElementById('feedbackRows');
    rows?.querySelector(`[data-action="deleteFeedback"][data-record="${id}"]`)?.closest('article').remove();
    if(rows&&!rows.children.length)rows.innerHTML='<p class="hint">意見箱への投稿はありません。</p>';
    showStatus(status,'削除しました。');
  }catch{status.textContent='削除できませんでした。';}
  finally{delete status.dataset.deleting;}
}
function fill(){
  document.getElementById('meetingStatusInput').value=['pending','scheduled','cancelled'].includes(data.meetingStatus)?data.meetingStatus:'pending';
  document.getElementById('meetingRepeatInput').checked=data.meetingRepeat===true;
  for(const [id,key] of [['meetingDateInput','meetingDate'],['locationInput','location'],['meetingInput','meeting'],['meetingHolidayStartInput','meetingHolidayStart'],['meetingHolidayEndInput','meetingHolidayEnd']]){
    document.getElementById(id).value=data[key]||'';
  }
}
let brandCatActivated=false;
document.addEventListener('click',event=>{
  const trigger=event.target.closest('.brand-cat-trigger');
  if(!trigger||brandCatActivated)return;
  brandCatActivated=true;
  trigger.disabled=true;
  const wrap=trigger.parentElement, header=wrap.closest('header');
  const image=wrap.querySelector('img');
  trigger.style.backgroundImage=`url("${image.src}")`;
  trigger.style.backgroundSize='740.741% 100%';
  trigger.style.backgroundPosition='46.24% 0';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced){
    image.style.clipPath='polygon(0 0,40% 0,40% 100%,53.5% 100%,53.5% 0,100% 0,100% 100%,0 100%)';
    trigger.animate([{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}],450).finished.then(()=>{
      image.style.clipPath='';
      trigger.style.backgroundImage='';
    });
  }else trigger.style.backgroundImage='';
  const cat=document.createElementNS('http://www.w3.org/2000/svg','svg');
  cat.setAttribute('viewBox','0 0 40 30');
  cat.setAttribute('aria-hidden','true');
  cat.classList.add('brand-cat');
  const end=Math.min(wrap.offsetWidth+3,header.clientWidth-wrap.offsetLeft-30);
  cat.style.left=end+'px';
  cat.style.top='calc(50% - 10px)';
  wrap.append(cat);
  const legs=[11,26,15,30].map((x,index)=>`<g class="leg" opacity="${index<2?.6:1}"><path d="M${x} 17l-1 5"/><path class="paw" d="M${x-1} 22l1 4h2"/></g>`).join('');
  cat.innerHTML=`<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">${legs}<path class="cat-tail" d="M9 15Q0 15 3 7"/></g>
    <ellipse class="cat-body" cx="19" cy="16" rx="12" ry="6" fill="currentColor"/>
    <g class="cat-head"><path d="M25 13l1-8 4 3 5-3 1 5c5 4 0 8-5 8z" fill="currentColor"/><path class="cat-eye" d="M30 13q1.4 1.4 3 0" fill="none" stroke="white" stroke-width=".8" stroke-linecap="round" opacity="0"/></g>`;
  const settle=()=>{
    const duration=reduced?0:1400;
    const pose=(element,frames)=>element.animate(frames,{duration,fill:'forwards',easing:'ease-in-out'});
    const body=cat.querySelector('.cat-body');
    const restingBody='translate(1px,5px) scale(.94,1.14)';
    body.style.transformOrigin='19px 16px';
    pose(body,[{transform:'none'},{transform:'translateY(3px) rotate(8deg)',offset:.42},{transform:restingBody}]).finished.then(()=>{
      if(reduced)return;
      body.animate([{transform:restingBody},{transform:'translate(1px,4.65px) scale(.94,1.2)'},{transform:restingBody}],{duration:3100,iterations:Infinity,easing:'ease-in-out'});
    });
    const head=cat.querySelector('.cat-head');
    head.style.transformOrigin='30px 13px';
    pose(head,[{transform:'none'},{transform:'translate(-1px,6px) rotate(12deg)',offset:.44},{transform:'translate(-5px,9px) rotate(22deg)'}]);
    pose(cat.querySelector('.cat-eye'),[{opacity:0},{opacity:0,offset:.48},{opacity:1,offset:.65},{opacity:1}]);
    for(const [index,leg] of [...cat.querySelectorAll('.leg')].entries()){
      leg.classList.remove('leg');
      const front=index%2===1;
      pose(leg,[{transform:'none'},{transform:front?'translate(-2px,4px) skewX(-35deg) scaleY(.55)':'none',offset:.43},{transform:front?'translate(-4px,5px) skewX(-35deg) scaleY(.55)':'translate(2px,5px) skewX(26deg) scaleY(.6)'}]);
      leg.style.transformBox='fill-box';
      leg.style.transformOrigin='top center';
    }
    const tail=cat.querySelector('.cat-tail');
    const curled='M9 20Q6 29 21 26';
    if(reduced){tail.setAttribute('d',curled);return;}
    const curl=document.createElementNS(cat.namespaceURI,'animate');
    for(const [name,value] of Object.entries({attributeName:'d',values:`M9 15Q0 15 3 7;M9 19Q0 24 9 26;${curled}`,keyTimes:'0;0.55;1',dur:'1.4s',fill:'freeze',begin:'indefinite'}))curl.setAttribute(name,value);
    tail.append(curl);
    curl.beginElement();
  };
  if(reduced){settle();return;}
  const edge=header.querySelector('.brand-icon').getBoundingClientRect().right-wrap.getBoundingClientRect().left;
  const start=edge-cat.getBoundingClientRect().width;
  const duration=2400;
  const reveal=cat.getBoundingClientRect().width/(end-start);
  cat.animate([
    {transform:`translateX(${start-end}px)`},
    {transform:'translateX(0)'}
  ],{duration,fill:'backwards'}).finished.then(settle);
  cat.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:duration*reveal});
});
const headerMonthFormat=new Intl.DateTimeFormat('en',{month:'numeric',timeZone:'Asia/Tokyo'});
const headerTimeFormat=new Intl.DateTimeFormat('ja-JP',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',timeZone:'Asia/Tokyo'});
function headerTime(now){
  const parts=Object.fromEntries(headerTimeFormat.formatToParts(now).map(({type,value})=>[type,value]));
  return parts.hour+'時'+parts.minute+'分'+parts.second+'秒';
}
function measureHeaderDecoration(){
  const width=document.documentElement.clientWidth;
  if(width>0)document.documentElement.style.setProperty('--hercules-viewport-width',width+'px');
}
window.addEventListener('resize',measureHeaderDecoration,{passive:true});
const headerWeekday=new Intl.DateTimeFormat('ja-JP',{weekday:'short',timeZone:'Asia/Tokyo'});
const headerDate=now=>displayDate(now)+'（'+headerWeekday.format(now)+'）';
function headerSeason(now){
  const month=Number(headerMonthFormat.format(now));
  return month>=3&&month<=5?'spring':month>=6&&month<=8?'summer':month>=9&&month<=11?'autumn':'winter';
}
function headerSeasonLeaves(now=new Date()){
  const leaves=Array.from({length:30},(_,i)=>{
    const x=.1+i*(99.35/29), y=(i*7)%12, size=6+(i*5)%9, angle=(i*37)%150-75;
    return `<i style="--leaf-x:${x}%;--leaf-y:${y}px;--leaf-size:${size}px;--leaf-angle:${angle}deg;--leaf-delay:${(i%5)*.17}s;--snow-delay:-${(i*29%91)/10}s;--snow-duration:${7+(i*5%9)}s;--snow-sway:${(i%4<2?1:-1)*(7+i%19)}px"></i>`;
  });
  return `<span class="brand-season-leaves" data-season="${headerSeason(now)}" aria-hidden="true">${leaves.join('')}</span>`;
}
function headerClock(now){
  return `<span class="date header-clock"><span class="header-date-long">${headerDate(now)}</span><time datetime="${now.toISOString()}">${headerTime(now)}</time></span>`;
}
let headerSecondTimer;
function refreshHeaderClock(){
  clearTimeout(headerSecondTimer);
  const now=new Date();
  for(const clock of document.querySelectorAll('.header-clock')){
    clock.querySelector('.header-date-long').textContent=headerDate(now);
    const time=clock.querySelector('time');
    time.textContent=headerTime(now);
    time.dateTime=now.toISOString();
  }
  const leaves=document.querySelector('.brand-season-leaves');
  if(leaves){
    const season=headerSeason(now);
    if(leaves.dataset.season!==season)leaves.dataset.season=season;
  }
  if(document.querySelector('.header-clock')&&!document.hidden)
    headerSecondTimer=setTimeout(refreshHeaderClock,1000-Date.now()%1000);
}
function siteHeader({home=false,adminBack=false,adminControls=false}={}){
  queueMicrotask(refreshClubNotices);
  queueMicrotask(refreshHeaderClock);
  queueMicrotask(measureHeaderDecoration);
  queueMicrotask(refreshDataOutageNotice);
  const now=new Date();
  return `<div class="site-sticky"><header class="top">${headerSeasonLeaves(now)}<button class="brand-icon" type="button" title="ページを更新" aria-label="ページを更新" data-action="reload"><img class="brand-symbol" alt="" src="/HERCULES/hercules-brand-symbol.webp"></button><span class="brand-wordmark-wrap"><img class="brand-wordmark" alt="HERCULES" src="/HERCULES/hercules-brand-wordmark.webp"><button type="button" class="brand-cat-trigger"${brandCatActivated?' disabled':''} aria-label="猫のアニメーション"></button></span><div class="top-right">${headerClock(now)}${announcementMarkup()}${menuMarkup()}</div></header><p id="siteDataWarning" class="site-data-warning" role="status" hidden>現在、一時的にデータを取得できません。</p>${clubNoticeHeader()}
    ${home?`<div id="homePinned" style="display:contents">${pinnedStrip()}</div>`:`<nav class="site-back" aria-label="戻る"><a class="admin-link" href="/HERCULES/">← ホーム</a>${adminBack?'<a class="admin-link" id="adminBack" href="/HERCULES/admin" hidden>← 運営</a>':''}${adminControls?'<button type="button" class="admin-link" id="adminLogout" hidden>ログアウト</button>':''}</nav>`}</div>`;
}
function clubNoticeHeader(){
  return `<div id="clubNoticeHeader" hidden>
    <nav class="pinned-strip" aria-label="部からのお知らせ" id="clubNoticeLinks"></nav>
    <dialog class="ops-card edit-dialog club-notice-dialog" aria-labelledby="clubNoticeTitle">
      <div class="ops-toolbar"><h2 id="clubNoticeTitle"></h2><form method="dialog"><button class="secondary">閉じる</button></form></div>
      <p class="hint">部からのお知らせ</p><p class="announcement-message" id="clubNoticeMessage"></p>
    </dialog>
  </div>`;
}
async function refreshClubNotices(){
  const header=document.getElementById('clubNoticeHeader');
  if(!header)return;
  const links=header.querySelector('#clubNoticeLinks');
  await showPublicPageData('club-notices',({items})=>{
    const today=jstDay(new Date());
    items=items.filter(item=>!item.deadline||item.deadline>=today);
    const signature=JSON.stringify(items);
    if(links.dataset.items===signature)return;
    links.dataset.items=signature;
    if(!header.isConnected)return;
    links.replaceChildren();
    for(const item of items){
      const button=document.createElement('button');
      button.type='button';
      button.className='pin-chip';
      button.innerHTML=lineIcon('megaphone')+' '+esc(item.title);
      button.onclick=()=>{
        header.querySelector('#clubNoticeTitle').textContent=item.title;
        header.querySelector('#clubNoticeMessage').textContent=item.message;
        header.querySelector('dialog').showModal();
      };
      links.append(button);
    }
    header.hidden=items.length===0;
  },()=>{});
}
function clubNoticeAdminPanel(){
  return `<section class="ops-card"><div class="ops-toolbar"><h2>登録済みのお知らせ</h2>
    <button class="primary" id="addClubNotice" type="button" disabled>お知らせを追加</button></div>
    <p class="hint">掲載中のお知らせは各ページのヘッダーに表示されます。</p>
    <div id="clubNoticeRows"></div><p id="clubNoticeStatus" role="status"></p></section>`;
}
function initClubNoticeAdmin(){
  const rows=document.getElementById('clubNoticeRows');
  const add=document.getElementById('addClubNotice');
  const status=document.getElementById('clubNoticeStatus');
  let items=[];
  async function load(){
    try{
      ({items}=await api('club-notices?scope=admin'));
      rows.innerHTML=items.map(item=>`<article class="ops-post"><div class="ops-toolbar">
        <b>${esc(item.title)}</b><div class="feature-links">
        <button class="secondary" type="button" data-edit-club-notice="${item.id}">編集</button>
        <button class="secondary" type="button" data-delete-club-notice="${item.id}">削除</button></div></div>
        <p class="hint">${item.deadline?'公開期限 '+esc(displayDate(item.deadline)):'公開期限なし'}</p></article>`).join('')||
        '<p class="hint">登録済みのお知らせはありません。</p>';
      add.disabled=false;
      return true;
    }catch(error){status.textContent=error.message;return false;}
  }
  function edit(item){
    openEditor(item?'お知らせを編集':'お知らせを追加',
      field('title','件名','text','required maxlength="80"')+
      '<div class="field"><label for="clubNoticeBody">本文</label><textarea id="clubNoticeBody" name="message" required maxlength="2000"></textarea></div>'+
      field('deadline','公開期限（任意・日本時間）','date'),item??{},async form=>{
        await api(item?'club-notices/'+item.id:'club-notices',item?'PUT':'POST',Object.fromEntries(new FormData(form)));
        showStatus(status,'保存しました。');
        void load();
        void refreshClubNotices();
      });
  }
  add.onclick=()=>edit();
  rows.onclick=async event=>{
    const button=event.target.closest('button');
    if(!button)return;
    const item=items.find(record=>record.id===Number(button.dataset.editClubNotice??button.dataset.deleteClubNotice));
    if(!item)return;
    if(button.dataset.editClubNotice){edit(item);return;}
    if(!confirm('このお知らせを削除しますか？'))return;
    button.disabled=true;
    try{
      await api('club-notices/'+item.id,'DELETE');
      button.closest('.ops-post').remove();
      showStatus(status,'削除しました。');
      void load();
      void refreshClubNotices();
    }catch(error){status.textContent=error.message;}
    finally{button.disabled=false;}
  };
  status.textContent='お知らせを取得中…';
  void load().then(ok=>{if(ok)status.textContent='';});
}

const announcementReadKey='hercules-announcements-read-v1';
let announcementList=null,announcementRequest,announcementLoadedAt=0;
const readAnnouncements=new Set();
let legacyAnnouncementRead='';
try{
  const saved=JSON.parse(localStorage.getItem(announcementReadKey)||'[]');
  if(Array.isArray(saved))for(const id of saved)if(Number.isSafeInteger(id))readAnnouncements.add(id);
  legacyAnnouncementRead=localStorage.getItem('hercules-announcement-seen')||'';
}catch{}
const announcementIsRead=item=>readAnnouncements.has(item.id)||(item.id===0&&item.message===legacyAnnouncementRead.trim());
function announcementMarkup(){
  return `<button class="menu-trigger announcement-trigger" type="button" data-open-announcement aria-label="通知" aria-haspopup="dialog" aria-controls="siteAnnouncement">
    ${lineIcon('bell')}<span class="announcement-count" data-announcement-dot hidden aria-hidden="true"></span></button>
    <dialog class="ops-card edit-dialog" id="siteAnnouncement" aria-labelledby="siteAnnouncementTitle" style="width:min(90vw,520px)">
      <div class="ops-toolbar"><h2 id="siteAnnouncementTitle">通知センター</h2><form method="dialog"><button class="secondary">閉じる</button></form></div>
      <div class="notification-tabs" role="tablist" aria-label="通知の種類">
        <button type="button" id="generalNoticeTab" role="tab" aria-controls="generalNoticePanel" aria-selected="true" data-notice-tab="general">通知</button>
        <button type="button" id="systemNoticeTab" role="tab" aria-controls="systemNoticePanel" aria-selected="false" tabindex="-1" data-notice-tab="system">システム通知</button>
      </div>
      <section id="generalNoticePanel" role="tabpanel" aria-labelledby="generalNoticeTab">
        <p id="generalNoticeStatus" role="status"></p><ul class="announcement-list" id="generalNoticeList"></ul>
      </section>
      <section id="systemNoticePanel" role="tabpanel" aria-labelledby="systemNoticeTab" hidden>
        <p id="siteAnnouncementStatus" role="status"></p>
        <ul class="announcement-list" id="siteAnnouncementList"></ul>
      </section>
      <a class="secondary" href="/HERCULES/guide#herculesNotifications">通知設定</a>
    </dialog>`;
}
const notificationPreferencesKey='hercules-notification-preferences-v1';
const inboxKinds={meeting:'観測会',inventory:'物品管理',members:'部員統計',records:'実績・記録'};
const inboxPaths={meeting:'/HERCULES/',inventory:'/HERCULES/inventory/',members:'/HERCULES/members/',records:'/HERCULES/records/'};
function chosenNotificationKinds(){
  try{
    const saved=JSON.parse(localStorage.getItem(notificationPreferencesKey)||'null');
    return Array.isArray(saved?.categories)?saved.categories.filter(k=>Object.hasOwn(inboxKinds,k)):undefined;
  }catch{return undefined;}
}
let generalUnreadCount=0, inboxGeneration=0;
function updateAnnouncementBadge(){
  const count=(announcementList?.filter(item=>!announcementIsRead(item)).length||0)+generalUnreadCount;
  const badge=document.querySelector('[data-announcement-dot]');
  if(!badge)return;
  badge.hidden=count===0;
  badge.textContent=count||'';
  badge.closest('button').setAttribute('aria-label',count?`通知、未読${count}件`:'通知');
}
function renderAnnouncements(dialog,error=false){
  const status=dialog.querySelector('#siteAnnouncementStatus');
  const list=dialog.querySelector('#siteAnnouncementList');
  const rows=announcementList||[];
  status.textContent=error?'お知らせを更新できませんでした。':announcementList?(rows.length?'':'現在、お知らせはありません。'):'読み込み中…';
  status.hidden=!status.textContent;
  list.innerHTML=rows.map(item=>{
    const read=announcementIsRead(item);
    const date=item.createdAt?displayTimestamp(item.createdAt):'';
    return `<li data-announcement-id="${item.id}" tabindex="-1"${read?'':' class="is-unread"'}>
      <div class="announcement-meta">${read?'':'<span class="announcement-unread">未読</span>'}${date?`<span>${esc(date)}</span>`:''}</div>
      <p class="announcement-message">${esc(item.message)}</p>
      ${read?'':`<button class="secondary" type="button" data-announcement-read="${item.id}">既読にする</button>`}
    </li>`;
  }).join('');
}
async function loadAnnouncements(force=false){
  if(announcementRequest)return announcementRequest;
  if(!force&&Date.now()-announcementLoadedAt<20000)return true;
  announcementRequest=(async()=>{
    try{
      const response=await pagesFetch(sitesOrigin+'/api/announcements',{cache:'no-store'},true,true);
      if(!response.ok)return false;
      const rows=await response.json();
      if(!Array.isArray(rows))return false;
      announcementList=rows.filter(item=>Number.isSafeInteger(item?.id)&&typeof item.message==='string');
      announcementLoadedAt=Date.now();
      updateAnnouncementBadge();
      return true;
    }catch{return false;}
  })().finally(()=>{announcementRequest=null;});
  return announcementRequest;
}
function refreshAnnouncementBadge(){
  updateAnnouncementBadge();
  if(document.querySelector('[data-announcement-dot]')){void loadAnnouncements();void noticeCount('count-notices');}
}
async function selectNoticeTab(dialog,selected,{focus=false}={}){
  const generation=++inboxGeneration;
  for(const tab of dialog.querySelectorAll('[data-notice-tab]')){
    const on=tab.dataset.noticeTab===selected;
    tab.setAttribute('aria-selected',String(on));
    tab.tabIndex=on?0:-1;
    const panel=dialog.querySelector('#'+tab.getAttribute('aria-controls'));
    panel.hidden=!on;
    if(on&&focus)tab.focus();
  }
  const stillCurrent=()=>dialog.open&&dialog.isConnected&&generation===inboxGeneration;
  if(selected==='system'){
    renderAnnouncements(dialog);
    const seenThrough=Date.now();
    const loaded=await loadAnnouncements(true);
    if(!stillCurrent())return;
    renderAnnouncements(dialog,!loaded);
    if(loaded&&announcementList?.length&&isWebApp())void noticeCount('read-notices',seenThrough,'announcement');
    return;
  }
  const status=dialog.querySelector('#generalNoticeStatus'), list=dialog.querySelector('#generalNoticeList');
  status.textContent='読み込み中…';
  status.hidden=false;
  list.replaceChildren();
  if(!isWebApp()){
    status.textContent='ホーム画面からヘラクレスを開くと、この端末に届いたプッシュ通知を確認できます。';
    return;
  }
  try{
    const kinds=chosenNotificationKinds(), inbox=await workerNotificationRequest('list-notices',{kinds});
    if(!stillCurrent())return;
    const entries=(inbox.entries??[]).filter(item=>Object.hasOwn(inboxKinds,item.kind)&&(!kinds||kinds.includes(item.kind)));
    status.textContent=entries.length?'':kinds?.length===0?'通知設定で受け取りたい項目を選んでください。':'この端末に届いた通知はありません。';
    status.hidden=!status.textContent;
    list.innerHTML=entries.map(item=>'<li'+(item.unread?' class="is-unread"':'')+'><div class="announcement-meta"><strong>'+esc(inboxKinds[item.kind])+'</strong><span>'+esc(displayTimestamp(new Date(item.received).toISOString()))+'</span></div><p class="announcement-message">'+esc(item.body)+'</p><a class="notification-link" href="'+inboxPaths[item.kind]+'">内容を開く →</a></li>').join('');
    const ids=entries.filter(item=>item.unread).map(item=>item.id);
    if(ids.length&&stillCurrent())await workerNotificationRequest('view-notices',{ids,kinds});
    void noticeCount('count-notices');
  }catch{
    if(stillCurrent()){status.hidden=false;status.textContent='通知履歴を取得できませんでした。閉じてからもう一度お試しください。';}
  }
}
async function openAnnouncement(preferred){
  const dialog=document.getElementById('siteAnnouncement');
  if(!dialog||dialog.open)return;
  const selected=preferred??(isWebApp()?'general':'system');
  dialog.showModal();
  await selectNoticeTab(dialog,selected);
}
document.addEventListener('keydown',event=>{
  const tab=event.target.closest?.('[data-notice-tab]');
  if(!tab||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();
  const selected=event.key==='Home'?'general':event.key==='End'?'system':tab.dataset.noticeTab==='general'?'system':'general';
  void selectNoticeTab(tab.closest('dialog'),selected,{focus:true});
});
document.addEventListener('click',event=>{
  if(event.target.closest('[data-open-announcement]')){void openAnnouncement('general');return;}
  const tab=event.target.closest('[data-notice-tab]');
  if(tab){void selectNoticeTab(tab.closest('dialog'),tab.dataset.noticeTab);return;}
  const button=event.target.closest('[data-announcement-read]');
  if(!button)return;
  const id=Number(button.dataset.announcementRead);
  if(!announcementList?.some(item=>item.id===id))return;
  readAnnouncements.add(id);
  try{localStorage.setItem(announcementReadKey,JSON.stringify([...readAnnouncements].slice(-100)));}catch{}
  updateAnnouncementBadge();
  const dialog=button.closest('dialog');
  renderAnnouncements(dialog);
  dialog.querySelector(`[data-announcement-id="${id}"]`)?.focus({preventScroll:true});
  if(isWebApp()&&announcementList.every(announcementIsRead))void noticeCount('read-notices',announcementLoadedAt,'announcement');
});
const menuSections=[
  {path:'/'},
  {label:'予定',icon:'calendar',paths:['/calendar','/planet-calendar']},
  {path:'/photos'},
  {label:'クイズ・シュミレーション',icon:'star',paths:['/space-quiz','/atlas']},
  {label:'部の情報',icon:'procedures',paths:['/records','/members','/inventory','/procedures']},
  {label:'大学の情報',icon:'school',paths:['/university']},
  {path:'/external-services'},
  {label:'その他',icon:'about',paths:['/guide','/faq','/ikenbako','/admin']}
];
function menuMarkup(){
  const current=pagePath().replace(/\/$/,'')||'/';
  const linksByPath=new Map(siteLinks.map(entry=>[entry[0],entry]));
  const menuIcon=icon=>`<span class="menu-icon" aria-hidden="true">${icon==='atlas'
    ? '<img class="menu-atlas-icon" src="/ATLAS/icons/icon-192.png?v=round1" width="28" height="28" alt="">'
    : lineIcon(icon)}</span>`;
  const linkMarkup=([href,icon,label],style='')=>{
    const destination='/HERCULES'+href+(href==='/atlas'?'/':'');
    return `<a href="${destination}"${style}${current===href?' aria-current="page"':''}>${menuIcon(icon)}${label}</a>`;
  };
  const links=menuSections.map((section,index)=>{
    const style=` style="--menu-item-index:${index}"`;
    if(section.path)return linkMarkup(linksByPath.get(section.path),style);
    const expanded=section.paths.includes(current);
    const id='siteMenuGroup'+index;
    return `<div class="menu-group"${style}>
      <button type="button" class="menu-group-toggle" aria-controls="${id}" aria-expanded="${expanded}">${menuIcon(section.icon)}${section.label}</button>
      <div class="menu-group-content" id="${id}"${expanded?'':' inert'}><div class="menu-group-clip"><div class="menu-subitems">${section.paths.map((path,index)=>linkMarkup(linksByPath.get(path),` style="--menu-icon-index:${index}"`)).join('')}</div></div></div>
    </div>`;
  }).join('');
  return `<div class="menu"><button class="menu-trigger" type="button" aria-label="メニューを開く" aria-haspopup="dialog" aria-controls="siteMenu" aria-expanded="false" data-menu-open>${lineIcon('menu')}</button>
    <dialog class="menu-drawer" id="siteMenu" aria-labelledby="siteMenuTitle"><div class="menu-drawer-inner">
      <div class="menu-drawer-head"><h2 id="siteMenuTitle">メニュー</h2><button type="button" class="menu-trigger menu-dismiss" aria-label="メニューを閉じる" data-menu-close autofocus>${lineIcon('menu')}</button></div>
      <nav aria-label="サイトメニュー">${links}</nav>
    </div></dialog></div>`;
}
function positionSiteMenu(drawer,button){
  drawer.style.setProperty('--drawer-right',`max(var(--drawer-edge), ${window.innerWidth-button.right-24}px)`);
  const panel=drawer.getBoundingClientRect();
  const left=Math.max(drawer.clientLeft,Math.min(panel.width-button.width-drawer.clientLeft,button.left-panel.left));
  const top=Math.max(drawer.clientTop,Math.min(panel.height-button.height-drawer.clientTop,button.top-panel.top));
  const borderLeft=drawer.clientLeft;
  const borderTop=drawer.clientTop;
  drawer.style.setProperty('--menu-clip-top',`${top}px`);
  drawer.style.setProperty('--menu-clip-left',`${left}px`);
  drawer.style.setProperty('--menu-clip-right',`${Math.max(0,panel.width-left-button.width)}px`);
  drawer.style.setProperty('--menu-clip-bottom',`${Math.max(0,panel.height-top-button.height)}px`);
  drawer.style.setProperty('--menu-button-height',`${button.height}px`);
  const close=drawer.querySelector('[data-menu-close]');
  close.style.left=`${left-borderLeft}px`;
  close.style.top=`${top-borderTop}px`;
}
window.addEventListener('resize',()=>{
  const drawer=document.getElementById('siteMenu');
  const trigger=document.querySelector('[data-menu-open]');
  if(drawer?.open&&trigger)positionSiteMenu(drawer,trigger.getBoundingClientRect());
});
function setMenuGroup(button,expanded){
  button.setAttribute('aria-expanded',String(expanded));
  document.getElementById(button.getAttribute('aria-controls')).inert=!expanded;
}
function closeSiteMenu(drawer){
  if(!drawer?.open||drawer.classList.contains('is-closing'))return;
  drawer.classList.add('is-closing');
  drawer.classList.remove('is-visible');
  const finish=()=>{
    drawer.classList.remove('is-closing');
    if(drawer.open)drawer.close();
  };
  const motion=drawer.getAnimations().find(animation=>animation.transitionProperty==='clip-path');
  if(motion)void motion.finished.then(finish,finish);
  else finish();
}
document.addEventListener('cancel',event=>{
  if(!event.target.matches('.menu-drawer'))return;
  event.preventDefault();
  closeSiteMenu(event.target);
},true);
document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-menu-open]');
  if(trigger){
    const drawer=document.getElementById('siteMenu');
    if(!drawer||drawer.open)return;
    const button=trigger.getBoundingClientRect();
    drawer.addEventListener('close',()=>{
      trigger.setAttribute('aria-expanded','false');
      trigger.focus({preventScroll:true});
    },{once:true});
    drawer.showModal();
    positionSiteMenu(drawer,button);
    drawer.getBoundingClientRect();
    drawer.classList.add('is-visible');
    trigger.setAttribute('aria-expanded','true');
    return;
  }
  if(event.defaultPrevented)return;
  const toggle=event.target.closest('.menu-group-toggle');
  if(toggle){
    const expanded=toggle.getAttribute('aria-expanded')==='true';
    if(!expanded){
      const previous=toggle.closest('nav').querySelector('.menu-group-toggle[aria-expanded="true"]');
      if(previous)setMenuGroup(previous,false);
    }
    setMenuGroup(toggle,!expanded);
    if(!expanded){
      const first=document.getElementById(toggle.getAttribute('aria-controls')).querySelector('a');
      if(first?.matches('a[href="/HERCULES/university"]'))warmMenuLink(first);
    }
    return;
  }
  if(event.target.matches('.menu-drawer')){
    const bounds=event.target.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)closeSiteMenu(event.target);
  }
  else closeSiteMenu(event.target.closest('[data-menu-close]')?.closest('dialog'));
});
const homeScreenGuides={
  'ios-safari':{
    label:'iPhone／iPad　Safari',
    steps:['Safariでヘラクレスのホームを開く。','共有ボタンをタップする。見つからない場合は、その他のメニューから共有を開く。','「ホーム画面に追加」を選ぶ。表示されない場合は「アクションを編集」を確認する。','「ウェブアプリとして開く」が表示される場合はオンにして、「追加」をタップする。'],
    source:'https://support.apple.com/ja-jp/guide/iphone/iphea86e5236/ios'
  },
  'ios-chrome':{
    label:'iPhone／iPad　Chrome',
    steps:['Chromeでヘラクレスのホームを開く。','アドレスバーの右にある共有ボタンをタップする。','「ホーム画面に追加」を選ぶ。','名前を確認して「追加」をタップする。'],
    source:'https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DiOS&hl=ja'
  },
  'android-chrome':{
    label:'Android　Chrome',
    steps:['Chromeでヘラクレスのホームを開く。','アドレスバーの右にある「︙」をタップする。','「ホーム画面に追加」またはインストール・ショートカット作成の項目を開き、「ショートカットを作成」を選ぶ。','名前を確認して「追加」をタップする。'],
    source:'https://support.google.com/chrome/answer/15085120?co=GENIE.Platform%3DAndroid&hl=ja'
  }
};
const guideDevices={ios:'iPhone／iPad',android:'Android',mac:'Mac',windows:'Windows'};
const desktopChromeSteps=['Chromeでヘラクレスのホームを開く。','右上の「︙」から「キャスト、保存、共有」を開く。','「ショートカットを作成」を選び、名前を確認して「作成」を押す。'];
const desktopChromeSource='https://support.google.com/chrome/answer/15085120?co=GENIE.Platform%3DDesktop&hl=ja';
Object.assign(homeScreenGuides,{
  'mac-safari':{
    label:'Mac　Safari',
    steps:['macOS Sonoma 14以降のSafariでヘラクレスのホームを開く。','ツールバーの共有ボタンから「Dockに追加」を選ぶ。','名前を確認し、「追加」をクリックする。'],
    source:'https://support.apple.com/ja-jp/guide/safari/ibrw9e991864/mac'
  },
  'mac-chrome':{label:'Mac　Chrome',steps:desktopChromeSteps,source:desktopChromeSource},
  'windows-chrome':{label:'Windows　Chrome',steps:desktopChromeSteps,source:desktopChromeSource}
});
const guideAlternatives={google:'Google',bing:'Microsoft Bing',yahoo:'Yahoo! JAPAN',duckduckgo:'DuckDuckGo'};
for(const [family,label] of Object.entries(guideDevices)){
  const fallback=family==='ios'||family==='mac'?family+'-safari':family+'-chrome';
  for(const [key,name] of Object.entries(guideAlternatives)){
    const browser=homeScreenGuides[fallback].label.split('　')[1];
    homeScreenGuides[family+'-'+key]={
      label:label+'　'+name,
      steps:[
        'ヘラクレスのホームを表示し、ページのURLをコピーする。共有メニューにURLをコピーする項目がある場合は、そこからコピーする。',
        browser+'を開き、アドレスバーにURLを貼り付けて開く。すでに'+browser+'で表示している場合はこの操作を省略できる。',
        browser+'での追加手順に進む。'
      ],
      fallback
    };
  }
}
const standaloneMode=matchMedia('(display-mode: standalone)');
const isWebApp=()=>standaloneMode.matches||navigator.standalone===true;
const observationSnapshot='hercules-observation-snapshot';
const offlineMeetingPath='/meeting-offline';
let appWorker;

function webAppWorker(){
  if(!('serviceWorker' in navigator))return Promise.reject(new Error('Service Worker unavailable'));
  if(!appWorker)appWorker=navigator.serviceWorker.register('/HERCULES/hercules-sw.js')
    .then(registration=>registration.active?registration:navigator.serviceWorker.ready)
    .catch(error=>{appWorker=null;throw error;});
  return appWorker;
}

navigator.serviceWorker?.addEventListener('message',event=>{
  if(event.data?.type!=='hercules-notice-arrived')return;
  refreshAnnouncementBadge();
  const dialog=document.getElementById('siteAnnouncement');
  if(dialog?.open&&!dialog.querySelector('#generalNoticePanel').hidden)void selectNoticeTab(dialog,'general');
});
async function workerNotificationRequest(type,options={}){
  const registration=await webAppWorker();
  return new Promise((resolve,reject)=>{
    const channel=new MessageChannel();
    const timer=setTimeout(()=>{channel.port1.close();reject(new Error('Service Worker timeout'));},4000);
    channel.port1.onmessage=({data})=>{
      clearTimeout(timer);
      channel.port1.close();
      if(!data||data.error)reject(new Error('Notification state unavailable'));
      else resolve(data);
    };
    try{registration.active.postMessage({type,...options},[channel.port2]);}catch(error){clearTimeout(timer);channel.port1.close();reject(error);}
  });
}
async function noticeCount(type,readBefore,kind){
  if(!isWebApp())return;
  try{
    const result=await workerNotificationRequest(type,{readBefore,kind,kinds:chosenNotificationKinds()});
    generalUnreadCount=result.generalCount??generalUnreadCount;
    updateAnnouncementBadge();
    const label=document.getElementById('unreadNoticeCount');
    if(label)label.textContent='未読通知　'+result.count+'件';
  }catch{}
}

const notificationCategories={announcement:'システムのお知らせ',meeting:'観測会',inventory:'物品管理',members:'部員統計',records:'実績・記録'};
function setupNotificationControls(){
  const button=document.getElementById('announcementNotification');
  const status=document.getElementById('announcementNotificationStatus');
  if(!('Notification' in window)||!('PushManager' in window)||!('serviceWorker' in navigator)){
    button.hidden=true;
    status.textContent='この端末ではプッシュ通知を利用できません。';
    return;
  }
  const categories=document.getElementById('notificationCategories');
  const choices=[...categories.querySelectorAll('input')];
  let manager,subscription,key,ready=false;
  const preferencesKey=notificationPreferencesKey;
  function localPreferences(){
    try{
      const saved=JSON.parse(localStorage.getItem(preferencesKey));
      return Array.isArray(saved?.categories)?saved:null;
    }catch{return null;}
  }
  function remember(categories,pending){
    try{localStorage.setItem(preferencesKey,JSON.stringify({categories,pending}));}catch{}
  }
  function applyPreferences(categories){
    for(const choice of choices)choice.checked=categories.includes(choice.value);
  }
  async function preferences(categories){
    const headers={'content-type':'application/json'};
    const registration=subscription.toJSON();
    const options={method:'POST',headers,body:JSON.stringify({...registration,categories})};
    let response=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/push/preferences',options);
    if(response.status===404){
      const recovered=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/push/subscription',{method:'POST',headers,body:JSON.stringify(registration)});
      if(recovered.ok)response=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/push/preferences',options);
    }
    if(!response.ok)throw new Error('Preferences unavailable');
    const saved=await response.json();
    applyPreferences(saved.categories);
    remember(saved.categories,false);
  }
  categories.onchange=async()=>{
    if(!ready||!subscription)return;
    const selected=choices.filter(choice=>choice.checked).map(choice=>choice.value);
    remember(selected,true);
    categories.disabled=button.disabled=true;
    status.textContent='保存中…';
    try{
      await preferences(selected);
      refresh();
      void noticeCount('count-notices');
    }catch{
      ready=false;
      refresh();
      status.textContent='端末に保存しました。通知の種類を同期するには再読み込みしてください。';
    }
  };
  const refresh=()=>{
    categories.hidden=!subscription;
    categories.disabled=!ready;
    button.textContent=!ready?'通知設定を再読み込み':subscription?'通知をオフにする':'通知を有効にする';
    status.textContent=subscription?'通知はオンです。':Notification.permission==='denied'?
      '通知が拒否されています。端末の通知設定を確認してください。':'通知はオフです。';
    button.disabled=ready&&!subscription&&(!key||Notification.permission==='denied');
  };
  const prepare=async()=>{
    ready=false;
    categories.disabled=button.disabled=true;
    status.textContent='情報を取得中…';
    try{
      const registration=await webAppWorker();
      manager=registration.pushManager;
      subscription=await manager.getSubscription();
      if(subscription){
        const saved=localPreferences();
        if(saved)applyPreferences(saved.categories);
        categories.hidden=!saved;
        await preferences(saved?.pending?saved.categories:undefined);
      }
      if(!subscription){
        const response=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/push/key');
        if(!response.ok)throw new Error('Push key unavailable');
        const {publicKey}=await response.json();
        key=Uint8Array.from(atob(publicKey.replace(/-/g,'+').replace(/_/g,'/')),char=>char.charCodeAt(0));
      }
      ready=true;
      refresh();
      void noticeCount('count-notices');
    }catch{
      button.disabled=false;
      button.textContent='通知設定を再読み込み';
      status.textContent='通知設定を取得できませんでした。';
    }
  };
  button.onclick=async()=>{
    if(!isWebApp())return;
    button.disabled=true;
    if(!ready){await prepare();return;}
    try{
      if(subscription){
        const old=subscription;
        if(!await old.unsubscribe()&&await manager.getSubscription())throw new Error('Unsubscribe failed');
        subscription=null;
        void pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/push/subscription',{method:'DELETE',headers:{'content-type':'application/json'},body:JSON.stringify(old)}).catch(()=>{});
        void noticeCount('read-notices',Date.now());
        await prepare();
        return;
      }
      const latest=await manager.subscribe({userVisibleOnly:true,applicationServerKey:key});
      try{
        const response=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/push/subscription',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(latest)});
        if(!response.ok)throw new Error('Registration failed');
      }catch(error){
        await latest.unsubscribe().catch(()=>{});
        throw error;
      }
      subscription=latest;
      await preferences(localPreferences()?.categories);
      refresh();
    }catch{
      if(subscription)ready=false;
      refresh();
      if(Notification.permission!=='denied')status.textContent='通知設定を変更できませんでした。もう一度お試しください。';
    }
  };
  button.disabled=true;
  return prepare();
}

function saveObservation(){
  const status={scheduled:'開催予定',cancelled:'中止',pending:'開催未定',holiday:'長期休み・休止'};
  const snapshot={
    savedAt:Date.now(),date:meetingDisplay(),status:status[meetingStatus()]||status.pending,
    location:meetingLocation(),notes:meetingNotes()
  };
  try{localStorage.setItem(observationSnapshot,JSON.stringify(snapshot));return true;}
  catch{return false;}
}

function renderOfflineMeeting(message=''){
  document.title='観測会の保存情報 | ヘラクレス';
  let saved;
  if(isWebApp()){
    try{saved=JSON.parse(localStorage.getItem(observationSnapshot));}catch{}
  }
  document.getElementById('app').innerHTML=`<div class="shell">${siteHeader()}<section class="chat-wrap guide-layout">
    <h1>観測会の保存情報</h1><section class="guide-section">
    ${saved?`<p class="hint">保存日時　${dateFormat.format(saved.savedAt)} ${timeFormat.format(saved.savedAt)}（日本時間）</p>
      <p class="hint">端末に保存した情報です。予定が変更されている場合があります。</p>
      <p><strong>${esc(saved.date)}</strong>　${esc(saved.status)}</p><p>場所　${esc(saved.location||'—')}</p>
      <p><strong>特記事項・持ち物</strong></p><div class="meeting-notes">${esc(saved.notes||'—')}</div>`:
      `<p>${isWebApp()?'保存した観測会情報がありません。':'ホーム画面からヘラクレスを開くと利用できます。'}</p>`}
    ${isWebApp()?'<p><button class="primary" type="button" id="refreshObservation">最新情報を取得して保存</button></p>':''}
    <p id="offlineMeetingStatus" class="hint" role="status">${esc(message)}</p></section></section></div>`;
  const button=document.getElementById('refreshObservation');
  if(button)button.onclick=async()=>{
    button.disabled=true;
    try{
      if(!await loadSettings()||!saveObservation())throw new Error('Snapshot unavailable');
      await webAppWorker();
      renderOfflineMeeting('観測会情報を端末に保存しました。');
    }catch{
      button.disabled=false;
      document.getElementById('offlineMeetingStatus').textContent='保存できませんでした。通信状態を確認してもう一度お試しください。';
    }
  };
}

function bindDesktopUi(content){
  const select=content.querySelector('#desktopUi');
  select.value=desktopUi;
  select.onchange=()=>{
    desktopUi=select.value==='future'?'future':'normal';
    document.documentElement.dataset.desktopUi=desktopUi;
    const status=content.querySelector('#desktopUiStatus');
    try{
      localStorage.setItem(desktopUiKey,desktopUi);
      showStatus(status,'表示設定を保存しました。');
    }catch{
      status.textContent='このページに設定を適用しました。端末に保存できませんでした。';
    }
  };
}

function renderGuide(path){
  const base='/guide/home-screen';
  const installed=isWebApp();
  if(installed&&path!=='/guide'){
    location.replace('/HERCULES/guide');
    return;
  }
  const key=path.slice(base.length+1);
  const device=Object.hasOwn(homeScreenGuides,key)?homeScreenGuides[key]:null;
  const browserStep=Object.hasOwn(guideDevices,key);
  const family=key.split('-')[0];
  document.title=(path==='/guide'?'設定・利用ガイド':'ホーム画面に追加')+' | ヘラクレス';
  document.getElementById('app').innerHTML=`<div class="shell">${siteHeader()}<section class="chat-wrap guide-layout" id="guideContent"></section></div>`;
  const content=document.getElementById('guideContent');
  updateAnnouncementBadge();
  if(path==='/guide'){
    content.innerHTML=`<h1>設定・利用ガイド</h1>
      <div class="feature-stack">
      <section class="guide-section"><h2>デスクトップ版のUI</h2>
        <p id="desktopUiDescription" class="hint">画面幅900px以上で適用します。近未来デザインは試験版です。</p>
        <div class="desktop-ui-choice"><label for="desktopUi">デザイン</label>
          <select id="desktopUi" aria-describedby="desktopUiDescription"><option value="normal">通常</option><option value="future">近未来デザイン（試験版）</option></select>
        </div>
        <p id="desktopUiStatus" class="hint" role="status"></p>
      </section>
      <section class="guide-section"><h2>ホーム画面に追加</h2>${installed?'<p>追加済み</p>':`<p>ヘラクレスをホーム画面のアイコンから開けるようにします。</p><a class="primary" href="${base}">追加手順を見る →</a>`}</section>
      ${installed?`<section class="guide-section" id="herculesNotifications"><h2>ヘラクレスの通知</h2><p>受け取りたい通知のカテゴリーを選択してください。</p><fieldset id="notificationCategories" hidden><legend>受け取る通知</legend>${Object.entries(notificationCategories).map(([key,label])=>`<label><input type="checkbox" value="${key}"> ${label}</label>`).join('')}</fieldset><button type="button" class="primary" id="announcementNotification">通知を有効にする</button><p class="hint" id="announcementNotificationStatus" role="status"></p>
      <p class="hint" id="unreadNoticeCount"></p><a class="secondary" href="/HERCULES/?notice=meeting">観測会・お知らせを見る →</a></section>
      <section class="guide-section"><h2>観測会のオフライン閲覧</h2><p>端末に保存した日時・集合場所・特記事項を開けます。</p><a class="secondary" href="${offlineMeetingPath}">観測会の保存情報を見る →</a></section>`:''}
      <section class="guide-section"><h2>本サイトの公開範囲</h2>
        <p>　本サイトの公開範囲は、文化会に登録された天文研究部に所属する部員のみとします。</p>
      </section>
      <section class="guide-section"><h2>セキュリティーについて</h2>
        <p>　本サイトの閲覧に氏名やメールアドレスの入力は不要です。物品管理などでは、機能の提供に必要な入力情報を保存します。</p>
        <p>　全部員に安全にご利用いただくために、利用者は以下を厳守してください。</p>
        <ul><li>部員でない人へのURLの共有をしないこと</li><li>不正アクセス、不正改竄 等の行為をしないこと</li><li>サーバーに負荷を与える 等の行為をしないこと</li></ul>
      </section>
      <section class="guide-section"><h2>安全にご利用いただくために</h2><p>サイトで気づいたことは意見箱から運営へお知らせください。</p><a class="secondary" href="/HERCULES/ikenbako">意見箱を開く</a></section>
    </div>`;
    bindDesktopUi(content);
    if(installed)void setupNotificationControls();
    if(installed&&location.hash==='#herculesNotifications')document.getElementById('herculesNotifications').scrollIntoView();
    return;
  }
  const back=device?base+'/'+family:browserStep?base:'/guide';
  const benefits=`<section class="guide-section"><h2>追加するとできること</h2>
    <ul><li>スマホやタブレットではホーム画面、MacやWindowsではDockや作成したショートカットからヘラクレスを直接開けます。</li><li>対応する端末で「ウェブアプリとして開く」を有効にすると、アドレスバーのないアプリ風の画面で使えます。</li></ul>
    <p class="hint">対応する端末では、Webアプリで開いたときにシステムのお知らせの通知を有効にできます。</p></section>`;
  const heading=`<p><a class="secondary" href="${back}">← 戻る</a></p><h1>ホーム画面に追加</h1>`;
  if(device){
    content.innerHTML=heading+`<section class="guide-section"><h2>3　追加手順</h2><p>${device.label}</p><ol class="guide-steps">${device.steps.map(step=>`<li>${step}</li>`).join('')}</ol>
      <div class="feature-links"><a class="primary" href="/HERCULES/">ヘラクレスのホームを開く</a>${device.fallback?`<a class="secondary" href="/HERCULES${base}/${device.fallback}">${homeScreenGuides[device.fallback].label.split('　')[1]}での追加手順 →</a>`:`<a class="secondary" href="${device.source}" target="_blank" rel="noopener noreferrer">公式の手順 ↗</a>`}</div></section>${benefits}`;
    return;
  }
  const browsers=Object.entries(homeScreenGuides).filter(([id])=>id.startsWith(family+'-'));
  content.innerHTML=heading+`<form id="guideChoice" class="guide-section">
    ${browserStep?`<div class="field"><label for="guideBrowser">2　使用しているブラウザ</label><select id="guideBrowser" name="choice" required><option value="">ブラウザを選択</option>${browsers.map(([id,guide])=>`<option value="${id}">${guide.label.split('　')[1]}</option>`).join('')}</select></div>`:
      `<fieldset class="guide-devices"><legend>1　使用している端末</legend>${Object.entries(guideDevices).map(([id,label])=>`<label><input type="radio" name="choice" value="${id}" required> ${label}</label>`).join('')}</fieldset>`}
    <div class="guide-next"><button type="submit" class="primary">${browserStep?'手順を見る':'次へ'} →</button></div></form>${benefits}`;
  const form=document.getElementById('guideChoice');
  form.onsubmit=event=>{
    event.preventDefault();
    const choice=new FormData(form).get('choice');
    if(browserStep?browsers.some(([id])=>id===choice):Object.hasOwn(guideDevices,choice)){
      location.assign('/HERCULES'+base+'/'+choice);
    }
  };
}
function featurePage(title){
  document.title=title+' | ヘラクレス';
  document.getElementById('app').innerHTML=`<div class="shell">${siteHeader()}<section class="chat-wrap"><div class="feedback" id="featureContent" aria-live="polite">読み込み中…</div></section></div>`;
  return document.getElementById('featureContent');
}
function photoGallery(manage=false){
  return `<section class="feature-stack">
    <div class="ops-toolbar">${manage?'<span></span>':'<h1 style="margin:0">写真</h1>'}<div class="feature-links">${manage?'<button id="galleryRequestListOpen" type="button" class="secondary">削除申請一覧</button>':''}<button id="galleryAdd" type="button" class="primary">追加</button></div></div>
    <dialog id="galleryUploadDialog" class="ops-card edit-dialog" aria-labelledby="galleryUploadTitle" style="width:min(92vw,560px);max-width:92vw;overflow-x:hidden">
    <form id="galleryUpload">
      <div class="ops-toolbar"><h2 id="galleryUploadTitle">写真を追加</h2><button id="galleryUploadClose" class="secondary" type="button">閉じる</button></div>
      <ul style="color:#a51f32;padding-inline-start:1.4em;line-height:1.6">
        <li>他人の顔など、個人を特定できる写真を載せないこと。</li>
        <li>公共の福祉に反しないこと。</li>
        <li>利用者全員が写真をダウンロードできます。</li>
        <li>運営が許可なしに削除する場合があります。</li>
      </ul>
      <div class="field"><label for="galleryFiles">写真（1回10枚・合計10 MBまで）</label><input id="galleryFiles" style="width:100%;min-width:0" type="file" accept=".jpg,.jpeg,.png,.gif,.webp,.avif,.heic,.heif,image/jpeg,image/png,image/gif,image/webp,image/avif,image/heic,image/heif" multiple required></div>
      <div class="field"><label for="galleryTags">選んだ写真に付けるタグ</label><input id="galleryTags" placeholder="例　観測会、茜浜" aria-describedby="galleryTagHelp"><small id="galleryTagHelp">複数のタグは読点またはカンマで区切ります。</small><div id="galleryTagChoices" class="feature-links" aria-label="既存のタグ"></div></div>
      <button type="submit" class="primary">投稿</button>
      <p id="galleryUploadStatus" role="status"></p>
      <div id="galleryUploadProgress" hidden><progress aria-label="写真の投稿"></progress> <output id="galleryUploadElapsed" aria-live="off"></output></div>
    </form>
    </dialog>
    <p id="galleryNotice" role="status" hidden></p>
    <form id="galleryFilter" role="search" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
      <div style="display:flex;align-items:center;gap:8px;flex:1 1 180px;min-width:0"><label for="gallerySearch">タグ</label><input id="gallerySearch" type="search" maxlength="40" placeholder="タグで絞り込む" style="min-width:0;flex:1"></div>
      <div style="display:flex;gap:8px;margin-left:auto"><button class="primary" type="submit">検索</button><button class="secondary" type="reset">解除</button></div>
    </form>
    <div id="gallerySearchTags" class="feature-links" aria-label="検索に使える既存タグ"></div><p id="galleryTagHint" class="hint" style="margin-bottom:8px" hidden>複数選択できます。選んだタグのうち、どれか1つでも付いている写真を表示します。</p>
    <p style="margin:0"><span id="galleryStatus" role="status"></span><span id="galleryElapsed" aria-hidden="true" style="font-variant-numeric:tabular-nums" hidden></span></p>
    <button class="secondary" id="galleryRetry" type="button" hidden>再試行</button>
    <div id="galleryList" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:12px"></div>
    <button class="secondary" id="galleryMore" type="button" hidden>もっと見る</button>
    <dialog id="galleryViewer" class="ops-card edit-dialog" aria-label="拡大写真" style="width:min(92vw,960px);max-width:92vw">
      <div class="ops-toolbar"><a id="galleryOriginal" class="secondary" download>元ファイルを保存</a><div style="display:grid;gap:6px;justify-items:center"><form method="dialog"><button class="secondary" type="submit">閉じる</button></form><a ${manage?'hidden':''} id="galleryDeletionRequest" href="#galleryRequestStatus" style="font-size:.8rem;color:#345d83;text-underline-offset:3px">削除申請</a></div></div>
      <p id="galleryRequestStatus" class="hint" role="status" hidden></p>
      <p id="gallerySavedAt" class="hint" style="font-size:.78rem"></p>
      <p id="galleryViewerStatus" class="hint" role="status" hidden></p>
      <img id="galleryViewerImage" style="display:block;width:100%;max-height:75dvh;object-fit:contain;margin-top:12px" alt="">
    </dialog>
    ${manage?`<dialog id="galleryRequestListDialog" class="ops-card edit-dialog" aria-labelledby="galleryRequestsTitle" style="width:min(92vw,600px)">
      <div class="ops-toolbar"><h2 id="galleryRequestsTitle">削除申請一覧</h2><form method="dialog"><button class="secondary">閉じる</button></form></div>
      <p id="galleryRequestsStatus" role="status"></p>
      <div id="galleryRequestsList" class="feature-stack"></div>
      <button id="galleryRequestsMore" class="secondary" type="button" hidden>もっと見る</button>
    </dialog>`:''}
  </section>`;
}
function renderPhotos(){
  const content=featurePage('写真');
  content.removeAttribute('aria-live');
  content.innerHTML=photoGallery();
  initPhotoGallery();
}
function initPhotoGallery(manage=false){
  const byId=id=>document.getElementById(id);
  const list=byId('galleryList'), status=byId('galleryStatus'), more=byId('galleryMore');
  const filter=byId('galleryFilter'), search=byId('gallerySearch');
  const searchTags=byId('gallerySearchTags');
  const tagStyle='border-radius:999px;background:#e4f8f2;color:#175749;border:1px solid #a8d7c9;padding:5px 12px';
  function expandableTags(labels,attribute,limit){
    const chips=tags=>tags.map(label=>`<button class="secondary" style="${tagStyle}" type="button" ${attribute}="${esc(label)}">${esc(label)}</button>`).join('');
    const visible=chips(labels.slice(0,limit));
    if(labels.length<=limit)return visible;
    return visible+`<details style="flex-basis:100%"><summary class="hint" style="cursor:pointer;width:fit-content">もっと見る →（あと${labels.length-limit}件）</summary><div class="feature-links" style="margin-top:8px">${chips(labels.slice(limit))}</div></details>`;
  }
  const firstPages=new Map();
  const imageRequests=new WeakMap(), imageUrls=new Map();
  const originalRequests=new WeakMap(), originalUrls=new Map();
  const inlineGalleryPhotos=new WeakMap();
  async function loadGalleryImage(image,full=false){
    const separate=full&&image.hasAttribute('data-thumbnail');
    const requests=separate?originalRequests:imageRequests;
    const urls=separate?originalUrls:imageUrls;
    if(urls.has(image))return urls.get(image);
    if(requests.has(image))return requests.get(image);
    const placeholder=!separate&&image.parentElement?.querySelector('[data-gallery-loading]');
    if(placeholder)placeholder.textContent='読み込み中…';
    let url;
    const task=(async()=>{
      try{
        const inline=!separate&&inlineGalleryPhotos.get(image);
        let blob;
        if(inline){
          const bytes=Uint8Array.from(atob(inline.base64),char=>char.charCodeAt(0));
          blob=new Blob([bytes],{type:inline.mime});
          inlineGalleryPhotos.delete(image);
        }else{
          const endpoint=sitesOrigin+'/api/photos/'+encodeURIComponent(image.dataset.galleryImage);
          const response=await galleryFetch(!full&&image.hasAttribute('data-thumbnail')?endpoint+'?preview=1':endpoint,
            full?{priority:'high'}:{});
          if(!response.ok)throw Error('写真を取得できませんでした。');
          blob=await response.blob();
        }
        if(!image.isConnected)return '';
        url=URL.createObjectURL(blob);
        if(!separate){
          image.src=url;
          if(placeholder)await image.decode();
        }
        if(!image.isConnected){URL.revokeObjectURL(url);return '';}
        urls.set(image,url);
        if(placeholder){
          image.style.display='block';
          image.hidden=false;
          placeholder.remove();
        }
        return url;
      }catch{
        if(url)URL.revokeObjectURL(url);
        if(placeholder)placeholder.textContent='写真を読み込めませんでした。';
        return '';
      }
      finally{requests.delete(image);}
    })();
    requests.set(image,task);
    return task;
  }
  const imageObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      imageObserver.unobserve(entry.target);
      const image=entry.target.querySelector('[data-gallery-image]');
      if(image)void loadGalleryImage(image);
    }
  },{rootMargin:'160px'}):null;
  function releaseGalleryImages(container){
    if(container){
      for(const image of container.querySelectorAll('[data-gallery-image]')){
        if(image.parentElement)imageObserver?.unobserve(image.parentElement);
        for(const urls of [imageUrls,originalUrls]){
          const url=urls.get(image);
          if(url)URL.revokeObjectURL(url);
          urls.delete(image);
        }
      }
      return;
    }
    imageObserver?.disconnect();
    for(const url of imageUrls.values())URL.revokeObjectURL(url);
    imageUrls.clear();
    for(const url of originalUrls.values())URL.revokeObjectURL(url);
    originalUrls.clear();
  }
  const elapsed=byId('galleryElapsed');
  let loadTimer;
  const galleryLifecycle=new MutationObserver(()=>{
    if(list.isConnected)return;
    clearInterval(loadTimer);
    releaseGalleryImages();
    galleryLifecycle.disconnect();
  });
  galleryLifecycle.observe(document.getElementById('app'),{childList:true});
  let next=null, revision=0, typedTag='', previousTags='';
  const retry=byId('galleryRetry');
  const chosenTags=new Set();
  const deletions=new Map(), submissions=new Map();
  async function load(append=false){
    const request=++revision;
    const params=new URLSearchParams();
    const tags=[...new Set([...chosenTags,...(typedTag?[typedTag]:[])])].sort();
    for(const tag of tags)params.append('tag',tag);
    if(append&&next)params.set('before',next);
    if(!append)params.set('firstPreviews','8');
    more.disabled=true;
    retry.hidden=true;
    const started=performance.now();
    let state={}, shownPreparing=false;
    const updateElapsed=()=>{
      if(state.preparing&&!shownPreparing){
        shownPreparing=true;
        status.textContent='写真の配信データを準備しています。';
      }
      elapsed.textContent='　'+((performance.now()-started)/1000).toFixed(1)+' 秒';
    };
    clearInterval(loadTimer);
    status.textContent='写真を読み込み中…';
    elapsed.hidden=false;
    updateElapsed();
    loadTimer=setInterval(updateElapsed,100);
    try {
      const key=JSON.stringify(tags);
      const cached=append?null:firstPages.get(key);
      const fresh=cached&&Date.now()-cached.at<15000;
      let page=cached?.page;
      if(!fresh){
        if(!manage&&!append&&!tags.length){
          state=firstGalleryPage();
          updateElapsed();
          page=await state.result;
        }else{
          page=await api('photos?'+params,'GET',undefined,state);
        }
      }
      if(request===revision&&!append&&page!==cached?.page){
        if(firstPages.size>=12)firstPages.delete(firstPages.keys().next().value);
        firstPages.set(key,{page,at:Date.now()});
      }
      if(request!==revision||!list.isConnected)return;
      next=page.next;
      if(Array.isArray(page.tags)&&JSON.stringify(page.tags)!==previousTags){
        previousTags=JSON.stringify(page.tags);
        choices.innerHTML=expandableTags(page.tags,'data-gallery-choice',6);
        searchTags.innerHTML=expandableTags(page.tags,'data-gallery-filter',6);
        byId('galleryTagHint').hidden=!page.tags.length;
      }

      const cards=page.photos.map((photo,index)=>{
        return `<article class="ops-card" style="padding:8px;min-width:0;content-visibility:auto;contain-intrinsic-size:auto 180px">
          <button class="secondary" type="button" data-gallery-view aria-label="写真を拡大" style="display:block;width:100%;padding:0;border:0"><span data-gallery-loading class="hint" style="display:grid;place-items:center;width:100%;aspect-ratio:4/3;border-radius:9px;background:#f4f9fc">読み込み中…</span><img hidden data-gallery-image="${esc(photo.id)}" data-filename="${esc(photo.filename||'写真.jpg')}" data-saved-at="${esc(photo.savedAt||'')}"${photo.hasThumbnail?' data-thumbnail':''}${photo.hasDisplay?' data-gallery-display':''}${!append&&index<2?' data-gallery-eager':''} alt="${esc(photo.tags.join('、')||'部活動の写真')}" decoding="async" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:9px"></button>
          ${manage?`<div class="feature-links" style="margin-top:6px;overflow-wrap:anywhere"><button class="secondary" type="button" data-gallery-delete="${esc(photo.id)}">削除</button><output class="hint" data-gallery-delete-time="${esc(photo.id)}" aria-live="off"></output></div>`:''}
          <output class="hint" data-gallery-request-time="${esc(photo.id)}" aria-live="off" hidden></output>
        </article>`;
      }).join('');
      const startAt=append?list.children.length:0;
      if(append)list.insertAdjacentHTML('beforeend',cards);
      else{
        releaseGalleryImages(list);
        list.innerHTML=cards;
      }
      for(const [index,card] of Array.from(list.children).slice(startAt).entries()){
        const image=card.querySelector('[data-gallery-image]');
        const inline=page.photos[index].inlinePhoto;
        if(inline)inlineGalleryPhotos.set(image,inline);
        if(inline||!imageObserver||image.hasAttribute('data-gallery-eager'))void loadGalleryImage(image);
        else imageObserver.observe(image.parentElement);
      }
      for(const id of deletions.keys())paintDeletion(id);
      for(const id of submissions.keys())paintRequest(id);
      elapsed.hidden=true;
      status.textContent=list.children.length?'':'該当する写真がありません。';
      more.hidden=!next;
    }catch(error){
      if(request===revision){
        updateElapsed();
        elapsed.hidden=!state.preparing;
        status.textContent=state.preparing?'写真の準備に時間がかかっています。':error.message;
        retry.hidden=false;
        retry.onclick=()=>void load(append);
      }
    }finally{
      if(request===revision){clearInterval(loadTimer);more.disabled=false;syncSearchChips();}
    }
  }
  function syncSearchChips(){
    for(const chip of searchTags.querySelectorAll('[data-gallery-filter]')){
      const active=chosenTags.has(chip.dataset.galleryFilter);
      chip.setAttribute('aria-pressed',String(active));
      chip.style.background=active?'#175749':'#e4f8f2';
      chip.style.color=active?'#fff':'#175749';
    }
  }
  function applyTags(){
    syncSearchChips();
    more.hidden=true;
    void load();
  }
  function toggleSearchTag(tag){
    if(chosenTags.has(tag))chosenTags.delete(tag);
    else if(chosenTags.size+(typedTag&&!chosenTags.has(typedTag)?1:0)<12)chosenTags.add(tag);
    else{status.textContent='タグは12個まで選べます。';return;}
    applyTags();
  }
  function clearSearch(){
    search.value=typedTag='';
    chosenTags.clear();
    applyTags();
  }
  filter.onsubmit=event=>{
    event.preventDefault();
    const query=search.value.trim();
    if(query==='ねこ'||query==='ネコ'){
      location.assign('/HERCULES/photos/cat/');
      return;
    }
    if(query&&!chosenTags.has(query)&&chosenTags.size>=12){status.textContent='タグは12個まで選べます。';return;}
    typedTag=query;
    applyTags();
  };
  filter.onreset=event=>{event.preventDefault();clearSearch();};
  searchTags.onclick=event=>{
    const chip=event.target.closest('[data-gallery-filter]');
    if(chip)toggleSearchTag(chip.dataset.galleryFilter);
  };
  more.onclick=()=>void load(true);
  const viewer=byId('galleryViewer'), enlarged=byId('galleryViewerImage');
  enlarged.addEventListener('dblclick',event=>{event.preventDefault();if(event.sourceCapabilities?.firesTouchEvents)return;enlarged.dataset.zoom=String(enlarged.dataset.zoom!=='true');});
  let lastPhotoTap=0;
  enlarged.addEventListener('pointerup',event=>{if(event.pointerType!=='touch')return;const now=performance.now();if(now-lastPhotoTap<300){enlarged.dataset.zoom=String(enlarged.dataset.zoom!=='true');lastPhotoTap=0;}else lastPhotoTap=now;});
  viewer.addEventListener('close',()=>{delete enlarged.dataset.zoom;lastPhotoTap=0;});
  enlarged.addEventListener('dblclick',()=>{viewer.style.overflow='auto';});
  const original=byId('galleryOriginal'), deletionRequest=byId('galleryDeletionRequest');
  const requestStatus=byId('galleryRequestStatus');
  let displayedPhoto='';
  function seconds(milliseconds){return (milliseconds/1000).toFixed(1);}
  function operationText(operation,labels){
    if(!operation)return '';
    const elapsed=seconds(operation.elapsed??(performance.now()-operation.start));
    if(operation.state==='pending')return labels.pending+'　'+elapsed+' 秒';
    if(operation.state==='success')return labels.success+'（'+elapsed+' 秒）';
    return operation.error+'（'+elapsed+' 秒）';
  }
  const deletionLabels={pending:'削除中…',success:'削除しました。'};
  const submissionLabels={pending:'削除申請を送信中…',success:'削除申請しました。'};
  async function runPhotoOperation(operations,id,action,paint){
    const previous=operations.get(id);
    if(previous&&previous.state!=='error')return;
    const operation={state:'pending',start:performance.now()};
    operations.set(id,operation);
    paint(id);
    const timer=setInterval(()=>paint(id),100);
    try{
      await action();
      operation.state='success';
    }catch(error){
      operation.state='error';
      operation.error=error.message||'処理できませんでした。';
    }finally{
      operation.elapsed=performance.now()-operation.start;
      clearInterval(timer);
      paint(id);
    }
  }
  function paintDeletion(id){
    const operation=deletions.get(id);
    const unavailable=operation&&operation.state!=='error';
    const completed=operation?.state==='success';
    for(const output of document.querySelectorAll('[data-gallery-delete-time="'+id+'"]')){
      output.textContent=operationText(operation,deletionLabels);
      const actions=output.parentElement;
      const button=actions.querySelector('[data-gallery-delete],[data-gallery-approve]');
      button.disabled=Boolean(unavailable);
      if(completed){
        const preview=output.closest('article').querySelector('[data-gallery-view]');
        if(preview)preview.disabled=true;
      }
    }
  }
  function deletePhoto(id){
    return runPhotoOperation(deletions,id,async()=>{
      await api('photos/'+encodeURIComponent(id),'DELETE');
      firstPages.clear();
      galleryPageRequest=undefined;
    },paintDeletion);
  }
  function paintRequest(id){
    const operation=submissions.get(id);
    const message=operationText(operation,submissionLabels);
    for(const output of list.querySelectorAll('[data-gallery-request-time="'+id+'"]')){
      output.textContent=message;
      output.hidden=!message;
    }
    if(id!==displayedPhoto)return;
    requestStatus.setAttribute('aria-live',operation?.state==='pending'?'off':'polite');
    requestStatus.textContent=message;
    requestStatus.hidden=!message;
    deletionRequest.setAttribute('aria-disabled',String(Boolean(operation&&operation.state!=='error')));
  }
  const viewerStatus=byId('galleryViewerStatus');
  let viewerRevision=0, renditionUrl;
  function releaseRendition(){
    if(renditionUrl)URL.revokeObjectURL(renditionUrl);
    renditionUrl=undefined;
  }
  viewer.addEventListener('close',()=>{
    if(viewer.open)return;
    viewerRevision++;
    displayedPhoto='';
    releaseRendition();
    enlarged.removeAttribute('src');
    original.removeAttribute('href');
  });
  deletionRequest.onclick=event=>{
    event.preventDefault();
    const photoId=displayedPhoto;
    const operation=submissions.get(photoId);
    if(!photoId||(operation&&operation.state!=='error'))return;
    if(!confirm('この写真の削除を運営に申請しますか？'))return;
    void runPhotoOperation(submissions,photoId,()=>api('photos?deletionRequests=1','POST',{photoId}),paintRequest);
  };
  async function openGalleryPhoto(preview){
    const image=preview.querySelector('[data-gallery-image]');
    if(image.parentElement)imageObserver?.unobserve(image.parentElement);
    const request=++viewerRevision;
    releaseRendition();
    original.onclick=null;
    const isCurrent=()=>viewer.open&&request===viewerRevision;
    const thumbnail=imageUrls.get(image);
    const saved=image.dataset.savedAt;
    const fullUrl=(image.hasAttribute('data-thumbnail')?originalUrls:imageUrls).get(image);
    enlarged.alt=image.alt;
    enlarged.removeAttribute('src');
    if(thumbnail)enlarged.src=thumbnail;
    enlarged.hidden=!thumbnail;
    enlarged.style.display=thumbnail?'block':'none';
    byId('gallerySavedAt').textContent='保存日　'+(saved?displayDate(saved):'記録なし');
    original.download=image.dataset.filename;
    original.textContent='元ファイルを保存';
    original.removeAttribute('href');
    original.hidden=true;
    displayedPhoto=image.dataset.galleryImage;
    paintRequest(displayedPhoto);
    viewerStatus.textContent=image.hasAttribute('data-gallery-display')?'高画質の写真を読み込み中…':thumbnail?'元画像を読み込み中…':'写真を読み込み中…';
    viewerStatus.hidden=false;
    if(!viewer.open)viewer.showModal();

    if(image.hasAttribute('data-gallery-display')){
      original.href='#galleryOriginal';
      original.hidden=false;
      let downloading=false;
      original.onclick=async event=>{
        event.preventDefault();
        if(downloading)return;
        downloading=true;
        original.textContent='元ファイルを取得中…';
        const url=await loadGalleryImage(image,true);
        downloading=false;
        if(!isCurrent())return;
        original.textContent='元ファイルを保存';
        if(!url)return;
        original.href=url;
        original.onclick=null;
        original.click();
      };
      let pending;
      try{
        const endpoint=sitesOrigin+'/api/photos/'+encodeURIComponent(image.dataset.galleryImage)+'?display=1';
        const response=await galleryFetch(endpoint,{priority:'high'});
        if(!response.ok)throw Error('拡大画像を取得できませんでした。');
        pending=URL.createObjectURL(await response.blob());
        const displayImage=new Image();
        displayImage.src=pending;
        await displayImage.decode();
        if(!isCurrent())return;
        renditionUrl=pending;
        pending=undefined;
        enlarged.src=renditionUrl;
        enlarged.hidden=false;
        enlarged.style.display='block';
        viewerStatus.hidden=true;
        return;
      }catch{
        if(!isCurrent())return;
        original.onclick=null;
        original.hidden=true;
        original.removeAttribute('href');
      }finally{
        if(pending)URL.revokeObjectURL(pending);
      }
    }
    const fullLoad=fullUrl||loadGalleryImage(image,true);
    if(!thumbnail&&image.hasAttribute('data-thumbnail')){
      void loadGalleryImage(image).then(url=>{
        if(!url||!isCurrent()||enlarged.hasAttribute('src'))return;
        enlarged.src=url;
        enlarged.hidden=false;
        enlarged.style.display='block';
      });
    }
    const url=await fullLoad;
    if(!isCurrent())return;
    if(!url){
      viewerStatus.textContent='元画像を読み込めませんでした。閉じてもう一度お試しください。';
      return;
    }
    original.href=url;
    original.hidden=false;
    if(enlarged.getAttribute('src')!==url){
      const fullImage=new Image();
      fullImage.src=url;
      try{await fullImage.decode();}
      catch{
        if(isCurrent())viewerStatus.textContent='元画像を表示できませんでした。元ファイルは保存できます。';
        return;
      }
      if(!isCurrent())return;
      enlarged.src=url;
      enlarged.hidden=false;
      enlarged.style.display='block';
    }
    viewerStatus.hidden=true;
  }
  list.onpointerup=event=>{
    if(!event.isPrimary||event.button!==0)return;
    const image=event.target.closest('[data-gallery-view]')?.querySelector('[data-gallery-image]');
    if(image?.hasAttribute('data-thumbnail')&&!image.hasAttribute('data-gallery-display'))void loadGalleryImage(image,true);
  };
  list.onclick=async event=>{
    const preview=event.target.closest('[data-gallery-view]');
    if(preview){await openGalleryPhoto(preview);return;}
    const chip=event.target.closest('[data-gallery-tag]');
    if(chip){toggleSearchTag(chip.dataset.galleryTag);return;}
    const remove=event.target.closest('[data-gallery-delete]');
    if(!manage||!remove||!confirm('この写真をギャラリーから削除しますか？'))return;
    void deletePhoto(remove.dataset.galleryDelete);
  };
  if(manage){
    const requestDialog=byId('galleryRequestListDialog'), requestsList=byId('galleryRequestsList');
    const requestsStatus=byId('galleryRequestsStatus'), requestMore=byId('galleryRequestsMore');
    let cursor=null, revision=0;
    const requestsPath='photos?deletionRequests=1';
    let prefetched=api(requestsPath).then(page=>({page,at:Date.now()})).catch(()=>null);
    async function refreshRequests(append=false){
      const request=++revision;
      requestMore.disabled=true;
      requestsStatus.textContent='削除申請を読み込み中…';
      try{
        const preload=!append&&prefetched;
        if(preload)prefetched=null;
        const ready=preload?await preload:null;
        const page=ready&&Date.now()-ready.at<5000?ready.page:await api(requestsPath+(append&&cursor?'&before='+cursor:''));
        if(request!==revision||!requestDialog.open)return;
        if(!append){
          releaseGalleryImages(requestsList);
          requestsList.replaceChildren();
        }
        const startAt=requestsList.children.length;
        const cards=page.requests.map(photo=>`<article class="ops-post">
          <p><strong>${esc(photo.filename)}</strong></p>
          <p class="hint">申請日　${esc(displayDate(photo.requestedAt))}${photo.tags.length?' ／ '+esc(photo.tags.join('、')):''}</p>
          <div class="feature-links">
            <button class="secondary" type="button" data-gallery-view style="display:grid;gap:6px;width:min(100%,220px);padding:6px"><img alt="${esc(photo.filename)}" data-gallery-image="${esc(photo.id)}" data-filename="${esc(photo.filename)}" data-saved-at="${esc(photo.savedAt||'')}"${photo.hasThumbnail?' data-thumbnail':''} decoding="async" style="display:block;width:100%;aspect-ratio:4/3;object-fit:contain;background:#f3f7fb;border-radius:8px"><span>写真を拡大</span></button>
            <button class="secondary" type="button" data-gallery-approve="${esc(photo.id)}">写真を削除</button>
            <output class="hint" data-gallery-delete-time="${esc(photo.id)}" aria-live="off"></output>
          </div>
        </article>`).join('');
        requestsList.insertAdjacentHTML('beforeend',cards);
        for(const card of Array.from(requestsList.children).slice(startAt)){
          const image=card.querySelector('[data-gallery-image]');
          if(imageObserver)imageObserver.observe(image.parentElement);
          else void loadGalleryImage(image);
        }
        for(const id of deletions.keys())paintDeletion(id);
        cursor=page.next;
        requestMore.hidden=!cursor;
        requestsStatus.textContent=requestsList.children.length?'':'削除申請はありません。';
      }catch(error){
        if(request===revision)requestsStatus.textContent=error.message;
      }finally{if(request===revision)requestMore.disabled=false;}
    }
    requestDialog.addEventListener('close',()=>{
      if(requestDialog.open)return;
      releaseGalleryImages(requestsList);
      requestsList.replaceChildren();
      requestMore.hidden=true;
    });
    byId('galleryRequestListOpen').onclick=()=>{requestDialog.showModal();void refreshRequests();};
    requestMore.onclick=()=>void refreshRequests(true);
    requestsList.onclick=async event=>{
      const preview=event.target.closest('[data-gallery-view]');
      if(preview){await openGalleryPhoto(preview);return;}
      const remove=event.target.closest('[data-gallery-approve]');
      if(!remove||!confirm('申請された写真をギャラリーから削除しますか？'))return;
      void deletePhoto(remove.dataset.galleryApprove);
    };
  }
  const form=byId('galleryUpload'), input=byId('galleryFiles'), labels=byId('galleryTags'), result=byId('galleryUploadStatus');
  const button=form.querySelector('button[type="submit"]');
  const choices=byId('galleryTagChoices');
  const selectedTags=()=>[...new Set(labels.value.split(/[,、，]/).map(value=>value.trim()).filter(Boolean))];
  choices.onclick=event=>{
    const choice=event.target.closest('[data-gallery-choice]');
    if(!choice||labels.disabled)return;
    const tag=choice.dataset.galleryChoice, tags=selectedTags();
    if(tags.includes(tag))return;
    if(tags.length>=12){result.textContent='タグは12個まで選べます。';return;}
    labels.value=[...tags,tag].join('、');
    result.textContent='';
  };
  const uploadDialog=byId('galleryUploadDialog'), notice=byId('galleryNotice');
  const closeUpload=byId('galleryUploadClose');
  byId('galleryAdd').onclick=()=>uploadDialog.showModal();
  closeUpload.onclick=()=>uploadDialog.close();
  uploadDialog.addEventListener('cancel',event=>{
    if(button.disabled)event.preventDefault();
  });
  function fileAsBase64(file){
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(String(reader.result).split(',')[1]);
      reader.onerror=()=>reject(Error('写真を読み込めませんでした。'));
      reader.readAsDataURL(file);
    });
  }
  async function galleryRenditions(file){
    const url=URL.createObjectURL(file);
    const result={};
    try{
      const image=new Image();
      image.src=url;
      await image.decode();
      const canvas=document.createElement('canvas');
      async function encode(maxSize,quality){
        const scale=Math.min(1,maxSize/Math.max(image.naturalWidth,image.naturalHeight));
        canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
        canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
        canvas.getContext('2d',{alpha:false}).drawImage(image,0,0,canvas.width,canvas.height);
        return new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
      }
      const thumbnail=await encode(320,.7);
      if(thumbnail&&thumbnail.size<=40960)result.thumbnail=await fileAsBase64(thumbnail);
      if(result.thumbnail&&file.size>192*1024&&/\.(?:jpe?g|heic|heif)$/i.test(file.name)){
        let display=await encode(1440,.72);
        if(!display||display.size>160*1024)display=await encode(1120,.62);
        if(display&&display.size<=160*1024)result.display=await fileAsBase64(display);
      }
    }catch{}finally{URL.revokeObjectURL(url);}
    return result;
  }
  let selection=[];
  input.onchange=()=>{selection=Array.from(input.files,file=>({file,id:crypto.randomUUID()}));};
  form.onsubmit=async event=>{
    event.preventDefault();
    const tags=selectedTags();
    if(!selection.length||selection.length>10){result.textContent='写真を1〜10枚選んでください。';return;}
    if(selection.reduce((size,{file})=>size+file.size,0)>10*1024*1024){result.textContent='写真は合計10 MBまで選べます。';return;}
    if(tags.length>12||tags.some(value=>value.length>40)){result.textContent='タグは12個まで、1個40文字以内で入力してください。';return;}
    button.disabled=input.disabled=labels.disabled=closeUpload.disabled=true;
    notice.hidden=true;
    const progress=byId('galleryUploadProgress'), output=byId('galleryUploadElapsed');
    const started=performance.now();
    const seconds=()=>((performance.now()-started)/1000).toFixed(1);
    const update=()=>{output.textContent='経過 '+seconds()+' 秒';};
    progress.hidden=false;
    update();
    const timer=setInterval(update,100);
    try{
      const photos=[];
      for(const {file,id} of selection){
        result.textContent=`写真を準備中（${photos.length+1}／${selection.length}）…`;
        const [image,renditions]=await Promise.all([fileAsBase64(file),galleryRenditions(file)]);
        photos.push({id,image,filename:file.name,...renditions});
      }
      result.textContent='写真を保存中…';
      await api('photos','POST',{photos,tags});
      form.reset();
      selection=[];
      result.textContent='';
      showStatus(notice,`${photos.length}枚の登録が完了しました（${seconds()} 秒）。`);
      notice.hidden=false;
      uploadDialog.close();
      firstPages.clear();
      galleryPageRequest=undefined;
      clearSearch();
    }catch(error){result.textContent=error.message+'（経過 '+seconds()+' 秒）';}
    finally{
      clearInterval(timer);
      progress.hidden=true;
      button.disabled=input.disabled=labels.disabled=closeUpload.disabled=false;
    }
  };
  void load();
}
const calendarFileUrl=sitesOrigin+'/api/calendar/file';
const calendarPdfLibrary='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/';
const calendarPdfModule=calendarPdfLibrary+'legacy/build/pdf.mjs';
let disposeCalendarViewer;
function calendarLink(label){
  return `<a class="secondary calendar-open" href="${calendarFileUrl}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}
function preloadCalendarPdf(){
  if(document.querySelector(`link[rel="modulepreload"][href="${calendarPdfModule}"]`))return;
  const link=document.createElement('link');
  link.rel='modulepreload';
  link.href=calendarPdfModule;
  document.head.append(link);
}
function readCalendar(){
  return Promise.resolve(recentPageData('calendar')??readPageData('calendar'));
}
async function renderCalendar(){
  const content=featurePage('部活行事カレンダー');
  content.innerHTML='<h1>部活行事カレンダー</h1><p role="status">カレンダーを読み込み中…</p>';
  try{
    const {file}=await readCalendar();
    if(!content.isConnected)return;
    content.innerHTML=`<h1>部活行事カレンダー</h1>${file?`<div id="calendarViewerHome"><section class="calendar-viewer" aria-label="カレンダー閲覧">
        <div class="calendar-toolbar">
          <button type="button" class="secondary" data-zoom="-1" aria-label="縮小" disabled>−</button>
          <output id="calendarZoom">100%</output>
          <button type="button" class="secondary" data-zoom="1" aria-label="拡大" disabled>＋</button>
          <button type="button" class="secondary" id="calendarFit" disabled>幅に合わせる</button>
          <button type="button" class="secondary" id="calendarFullscreen">全画面</button>
        </div>
        <div class="calendar-toolbar" id="calendarPagination" hidden>
          <button type="button" class="secondary" id="calendarPrevious">前のページ</button>
          <output id="calendarPage" aria-live="polite"></output>
          <button type="button" class="secondary" id="calendarNext">次のページ</button>
        </div>
        <div class="calendar-stage" tabindex="0" aria-label="カレンダー本文"></div>
        <p class="hint" id="calendarViewerStatus" role="status">カレンダーを読み込み中…</p>
      </section></div><dialog class="calendar-dialog" id="calendarDialog" aria-label="カレンダーの全画面表示"></dialog>`:'<p>カレンダーはまだ登録されていません。</p>'}`;
    if(file)await initCalendarViewer(content,file);
  }catch{
    if(content.isConnected)content.querySelector('[role="status"]').textContent='カレンダーを読み込めませんでした。';
  }
}
async function initCalendarViewer(content,file){
  const home=content.querySelector('#calendarViewerHome');
  const viewer=home.firstElementChild;
  const dialog=content.querySelector('#calendarDialog');
  const stage=viewer.querySelector('.calendar-stage');
  const status=document.getElementById('calendarViewerStatus');
  const fullscreen=document.getElementById('calendarFullscreen');
  const zoomOutput=document.getElementById('calendarZoom');
  const [zoomOut,zoomIn]=viewer.querySelectorAll('[data-zoom]');
  const fit=document.getElementById('calendarFit');
  let zoom=1,baseWidth=0,showPage,redraw,loadingTask;
  function resize(){
    if(!baseWidth||!redraw)return;
    const width=Math.max(1,Math.floor(stage.clientWidth*zoom)-2);
    zoomOutput.value=Math.round(zoom*100)+'%';
    zoomOut.disabled=zoom<=0.5;
    zoomIn.disabled=zoom>=4;
    redraw(width);
  }
  fullscreen.onclick=()=>{
    if(dialog.open){dialog.close();return}
    dialog.append(viewer);
    dialog.showModal();
    fullscreen.textContent='全画面を閉じる';
    fullscreen.focus();
    resize();
  };
  dialog.addEventListener('close',()=>{
    home.append(viewer);
    fullscreen.textContent='全画面';
    fullscreen.focus();
    resize();
  });
  for(const button of [zoomOut,zoomIn])button.onclick=()=>{
    zoom=Math.min(4,Math.max(0.5,zoom+Number(button.dataset.zoom)*0.25));
    resize();
  };
  fit.onclick=()=>{zoom=1;stage.scrollLeft=0;resize()};
  const observer=new ResizeObserver(resize);
  observer.observe(stage);
  disposeCalendarViewer=()=>{
    disposeCalendarViewer=undefined;
    observer.disconnect();
    if(loadingTask)void loadingTask.destroy().catch(()=>{});
  };
  try{
    if(file.mimeType.startsWith('image/')){
      const img=new Image();
      img.alt='部活行事カレンダー';
      img.fetchPriority='high';
      img.src=calendarFileUrl;
      await img.decode();
      if(!content.isConnected)return;
      baseWidth=img.naturalWidth;
      stage.replaceChildren(img);
      redraw=width=>{img.style.width=width+'px'};
    }else{
      const lib=calendarPdfLibrary;
      const pdfjs=await import(calendarPdfModule);
      if(!content.isConnected)return;
      pdfjs.GlobalWorkerOptions.workerSrc=lib+'legacy/build/pdf.worker.mjs';
      loadingTask=pdfjs.getDocument({url:calendarFileUrl,cMapUrl:lib+'cmaps/',cMapPacked:true,standardFontDataUrl:lib+'standard_fonts/',isEvalSupported:false});
      const pdf=await loadingTask.promise;
      if(!content.isConnected)return;
      const previous=content.querySelector('#calendarPrevious');
      const next=content.querySelector('#calendarNext');
      const pageOutput=content.querySelector('#calendarPage');
      let index=1,current,revision=0,widthOnScreen=0,rendering;
      redraw=width=>{
        if(!current)return;
        if(width===widthOnScreen)return;
        widthOnScreen=width;
        const page=current,canvas=document.createElement('canvas');
        const viewport=page.getViewport({scale:width/baseWidth});
        const pixelScale=Math.min(window.devicePixelRatio||1,2,Math.sqrt(12000000/(viewport.width*viewport.height)));
        canvas.width=Math.max(1,Math.floor(viewport.width*pixelScale));
        canvas.height=Math.max(1,Math.floor(viewport.height*pixelScale));
        canvas.style.width=width+'px';
        canvas.style.height=viewport.height+'px';
        canvas.setAttribute('aria-label','カレンダー '+index+'ページ');
        rendering?.cancel();
        const task=page.render({canvasContext:canvas.getContext('2d'),viewport,transform:[pixelScale,0,0,pixelScale,0,0]});
        rendering=task;
        task.promise.then(()=>{if(rendering===task){stage.replaceChildren(canvas);status.textContent=''}}).catch(error=>{
          if(rendering===task&&error.name!=='RenderingCancelledException'){
            widthOnScreen=0;
            status.textContent='PDFのページを表示できませんでした。';
          }
        });
      };
      showPage=async number=>{
        const request=++revision;
        index=number;
        pageOutput.value=index+' / '+pdf.numPages;
        previous.disabled=index<=1;
        next.disabled=index>=pdf.numPages;
        try{
          const page=await pdf.getPage(index);
          if(request!==revision)return;
          current=page;
          baseWidth=page.getViewport({scale:1}).width;
          widthOnScreen=0;
          stage.scrollTo(0,0);
          resize();
        }catch{if(request===revision)status.textContent='PDFのページを読み込めませんでした。'}
      };
      previous.onclick=()=>showPage(index-1);
      next.onclick=()=>showPage(index+1);
      content.querySelector('#calendarPagination').hidden=pdf.numPages<2;
      await showPage(1);
    }
    fit.disabled=false;
    resize();
    if(!showPage)status.textContent='';
  }catch{status.textContent='カレンダーファイルを表示できませんでした。再読み込みしてください。'}
}
function initCalendarAdmin(){
  const input=document.getElementById('calendarFile');
  const remove=document.getElementById('calendarRemove');
  const status=document.getElementById('calendarStatus');
  async function refresh(){
    const current=document.getElementById('calendarCurrent');
    current.setAttribute('role','status');
    current.textContent='情報を取得中…';
    const {file}=await api('calendar').catch(error=>{current.textContent='';throw error;});
    current.innerHTML=file?`<p class="calendar-file">${esc(file.filename)}</p>${calendarLink('掲載中のファイルを開く')}`:'<p>カレンダーはまだ登録されていません。</p>';
    remove.hidden=!file;
  }
  bindSave('calendarUpload','calendarStatus',async()=>{
    remove.disabled=true;
    try{
      await uploadPublishedFile('calendar',input.files[0]);
      input.value='';
      await refresh();
    }finally{remove.disabled=false}
  });
  remove.onclick=async()=>{
    if(!confirm('カレンダーの掲載を取り下げますか？'))return;
    const save=document.querySelector('#calendarUpload button[type=submit]');
    remove.disabled=true;
    save.disabled=true;
    showStatus(status,'取り下げ中…',false);
    try{
      await api('calendar','DELETE');
      await refresh();
      showStatus(status,'掲載を取り下げました。');
    }catch(error){status.textContent=error.message}
    finally{remove.disabled=false;save.disabled=false}
  };
  refresh().catch(error=>{status.textContent=error.message});
}
const facultyCatalog={
  '工学部':['機械工学科','宇宙・半導体工学科','先端材料工学科','電気電子工学科','情報通信システム工学科','応用化学科'],
  '創造工学部':['建築学科','都市環境工学科','デザイン科学科'],
  '先進工学部':['未来ロボティクス学科','生命科学科','知能メディア工学科'],
  '情報変革科学部':['情報工学科','認知情報科学科','高度応用情報科学科'],
  '未来変革科学部':['デジタル変革科学科','経営デザイン科学科'],
  '情報科学部':['情報工学科','情報ネットワーク学科'],
  '社会システム科学部':['経営情報科学科','プロジェクトマネジメント学科','金融・経営リスク科学科']
};
function facultyFor(row){
  if(row.faculty)return row.faculty;
  const matches=Object.entries(facultyCatalog).filter(([,names])=>names.includes(row.name));
  return matches.length===1?matches[0][0]:'学部未分類';
}
function intakeYear(value){
  const match=String(value??'').normalize('NFKC').trim().match(/^(\d{4})(?:年度?|[/-]\d{1,2}(?:[/-]\d{1,2})?)?$/);
  return match?Number(match[1]):null;
}
const japanAcademicDate=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'numeric',timeZone:'Asia/Tokyo'});
function academicYear(now=new Date()){
  const parts=japanAcademicDate.formatToParts(now);
  return Number(parts.find(part=>part.type==='year').value)-(Number(parts.find(part=>part.type==='month').value)<4?1:0);
}
function eligibleMemberRow(row,year){
  const start=intakeYear(row.intakeStart)??-Infinity;
  const end=intakeYear(row.intakeEnd)??Infinity;
  if(!Number.isFinite(start)&&!Number.isFinite(end))return row;
  const hidden={male:null,female:null,count:null};
  const grades=(row.grades??[]).map(grade=>{
    const bachelor=grade.name.match(/^B([1-9]\d*)$/);
    const entry=bachelor?year-Number(bachelor[1])+1:year;
    return entry>=start&&entry<=end?grade:{...grade,...hidden};
  });
  if(!grades.length)return year<start||year-3>end?{...row,...hidden}:row;
  const eligible=grades.filter(grade=>grade.count!==null);
  const totals=eligible.length?Object.fromEntries(Object.keys(hidden).map(key=>[
    key,eligible.every(grade=>Number.isSafeInteger(grade[key]))?eligible.reduce((sum,grade)=>sum+grade[key],0):null
  ])):hidden;
  return {...row,...totals,grades};
}
function sharedIntake(items,key){
  const first=items[0]?.[key];
  const year=intakeYear(first);
  return year!==null&&items.every(row=>intakeYear(row[key])===year)?first:undefined;
}
async function renderMembers(){
  const content=featurePage('部員統計');
  const draw=({total=null,faculties:facultyStats=[],departments=[],grades=[]}={},message='')=>{
    const yearNow=academicYear();
    const count=value=>value==null?'-':value+' 名';
    const rows=(items,format)=>items.map(({name,count})=>`<li><span>${esc(name)}</span><strong>${format(count)}</strong></li>`).join('');
    const faculties=new Map(), masters=new Map();
    const masterName=name=>/^M(?:[12])?$/i.test(String(name??'').trim());
    const graduateGroup=name=>masterName(name)||/大学院|研究科|修士|博士前期/.test(name??'');
    for(const row of departments){
      const graduate=graduateGroup(row.faculty)||masterName(row.name)||/専攻$/.test(row.name);
      const groups=graduate?masters:faculties;
      const name=graduate?(row.faculty&&!masterName(row.faculty)?row.faculty:'課程未分類'):facultyFor(row);
      if(!groups.has(name))groups.set(name,[]);
      const item=graduate?{...row,name:masterName(row.name)?'専攻未分類':row.name}:eligibleMemberRow(row,yearNow);
      groups.get(name).push(item);
    }
    if(!departments.length){
      for(const [name,items] of Object.entries(facultyCatalog))faculties.set(name,items.map(name=>({name,count:null})));
    }
    const details=[];
    const addDetail=row=>details.push(row)-1;
    for(const row of facultyStats)if(!graduateGroup(row.name)&&!faculties.has(row.name))faculties.set(row.name,[]);
    const facultyRows=Array.from(faculties,([name,items])=>{
      const stats=facultyStats.find(row=>row.name===name);
      const intakeStart=sharedIntake(items,'intakeStart'),intakeEnd=sharedIntake(items,'intakeEnd');
      const numbers=items.filter(row=>Number.isSafeInteger(row.count));
      const facultyTotal=total===null?null:items.length?(numbers.length?numbers.reduce((sum,row)=>sum+row.count,0):null):stats?.count??null;
      let detail=eligibleMemberRow({...stats,name,count:facultyTotal,intakeStart,intakeEnd},yearNow);
      if(items.some(row=>row.intakeStart||row.intakeEnd)){
        const aggregate=rows=>Object.fromEntries(['count','male','female'].map(key=>{
          const eligible=rows.filter(row=>Number.isSafeInteger(row[key]));
          return [key,eligible.length?eligible.reduce((sum,row)=>sum+row[key],0):null];
        }));
        detail={...detail,...aggregate(items),grades:(stats?.grades??[]).map(grade=>{
          const group=items.flatMap(row=>row.grades?.filter(item=>item.name===grade.name)??[]);
          return group.length?{name:grade.name,...aggregate(group)}:grade;
        })};
      }
      const id=addDetail({...detail,undergraduate:true});
      const listed=items.map(row=>`<li><button type="button" data-member-detail="${addDetail({...row,undergraduate:true})}" style="border:0;background:none;padding:4px 0;text-align:left;color:inherit;text-decoration:underline;text-underline-offset:3px">${esc(row.name)}</button><strong>${count(row.count)}</strong></li>`).join('');
      return `<div style="position:relative"><details><summary style="min-height:36px;padding-inline-end:5rem"><span class="faculty-count"><span>${esc(name)}</span><strong>${count(facultyTotal)}</strong></span></summary><ul>${listed}</ul></details>
        <button class="secondary" type="button" aria-label="${esc(name)}の詳細" data-member-detail="${id}" style="position:absolute;inset-block-start:8px;inset-inline-end:0;padding:6px 9px">詳細</button></div>`;
    }).join('');
    const graduateRows=Array.from(masters,([name,items])=>{
      const stats=facultyStats.find(row=>row.name===name);
      const counts=items.filter(row=>Number.isSafeInteger(row.count));
      const total=stats?.count??(counts.length?counts.reduce((sum,row)=>sum+row.count,0):null);
      const listed=items.map(row=>`<li><button type="button" data-member-detail="${addDetail(row)}" style="border:0;background:none;padding:4px 0;text-align:left;color:inherit;text-decoration:underline;text-underline-offset:3px">${esc(row.name)}</button><strong>${count(row.count)}</strong></li>`).join('');
      return `<div style="position:relative"><details><summary style="min-height:36px;padding-inline-end:5rem"><span class="faculty-count"><span>${esc(name)}</span><strong>${count(total)}</strong></span></summary><ul>${listed}</ul></details>
        <button class="secondary" type="button" aria-label="${esc(name)}の詳細" data-member-detail="${addDetail({...stats,name,count:total})}" style="position:absolute;inset-block-start:8px;inset-inline-end:0;padding:6px 9px">詳細</button></div>`;
    }).join('');
    const countsSection=(title,items,emptyNames,hasDetails=false)=>{
      const values=items.length?items:emptyNames.map(name=>({name,count:null}));
      const listed=hasDetails&&items.length?items.map(row=>`<li><button type="button" data-member-detail="${addDetail(row)}" style="border:0;background:none;padding:4px 0;color:inherit;text-decoration:underline;text-underline-offset:3px">${esc(row.name)}</button><strong>${count(row.count)}</strong></li>`).join(''):rows(values,count);
      return `<section><h2>${title}</h2><ul>${listed}</ul></section>`;
    };
    content.innerHTML=`<h1>総部員数 <span>${count(total)}</span></h1><div class="stats-grid">
      <section><h2>学部学科別</h2>${facultyRows}</section>
      <section><h2>修士専攻別</h2>${graduateRows||'<p>課程・専攻の情報は未登録です。</p>'}</section>
      ${countsSection('学年別',grades,['B1','B2','B3','B4','M1','M2'],true)}</div>${message?`<p class="hint">${esc(message)}</p>`:''}`;
    content.insertAdjacentHTML('beforeend',`<dialog id="memberDetail" class="ops-card edit-dialog" aria-labelledby="memberDetailTitle" style="width:min(92vw,460px)">
      <div class="ops-toolbar"><h2 id="memberDetailTitle"></h2><form method="dialog"><button class="secondary" type="submit">閉じる</button></form></div>
      <div id="memberDetailBody"></div></dialog>`);
    const dialog=content.querySelector('#memberDetail');
    content.onclick=event=>{
      const target=event.target.closest('[data-member-detail]');
      if(!target)return;
      const row=details[Number(target.dataset.memberDetail)];
      if(!row)return;
      dialog.querySelector('#memberDetailTitle').textContent=row.name;
      const body=dialog.querySelector('#memberDetailBody');
      const hasGender=Number.isSafeInteger(row.male)&&Number.isSafeInteger(row.female);
      const members=row.male+row.female;
      const share=members>0?(100*row.male/members):0;
      const ratio=members>0?`男性 ${share.toFixed(1)}% ／ 女性 ${(100-share).toFixed(1)}%`:'割合を計算できる人数がありません。';
      body.innerHTML=`<p>合計 <strong>${count(row.count)}</strong></p>${hasGender?`
        ${members>0?`<div aria-hidden="true" style="width:min(100%,170px);aspect-ratio:1;margin:16px auto;border-radius:50%;background:conic-gradient(#3e6aa2 0% ${share}%, #a45276 ${share}% 100%)"></div>`:''}
        <p style="text-align:center"><strong>${ratio}</strong></p>
        <ul style="list-style:none;padding:0"><li><span aria-hidden="true" style="color:#3e6aa2">●</span> 男性 <strong>${row.male} 名</strong></li>
        <li><span aria-hidden="true" style="color:#a45276">●</span> 女性 <strong>${row.female} 名</strong></li></ul>`:
        row.count===null&&row.grades?.length?'<p>男女比　-</p><p>男性　- ／ 女性　-</p>':'<p class="hint">この区分の男女別人数は未登録です。</p>'}`;
      if(row.intakeStart||row.intakeEnd||row.predecessor){
        const year=value=>/^[０-９0-9]{4}$/.test(value??'')?value+'年度':value;
        const facts=[['受入開始',year(row.intakeStart)],['受入終了',year(row.intakeEnd)],['学科前身',row.predecessor]];
        const entries=facts.filter(([,value])=>value&& !/^[-－—]+$/.test(value.trim())).map(([label,value])=>`<dt style="color:var(--muted)">${label}</dt><dd style="margin:0;white-space:pre-line">${esc(value)}</dd>`).join('');
        if(entries)body.insertAdjacentHTML('beforeend',`<dl style="display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 14px;margin:18px 0">${entries}</dl>`);
      }
      const visibleGrades=row.grades?.filter(grade=>!row.undergraduate||!/^M[12]$/i.test(grade.name));
      if(visibleGrades?.length){
        const format=(number,total)=>number==null?'-':total>0?`${number}名（${(100*number/total).toFixed(1)}%）`:`${number}名`;
        const grades=visibleGrades.map(grade=>`<tr><th scope="row">${esc(grade.name)}</th><td>${format(grade.male,grade.count)}</td><td>${format(grade.female,grade.count)}</td><td>${count(grade.count)}</td></tr>`).join('');
        body.insertAdjacentHTML('beforeend',`<section style="margin-top:18px"><h3>学年別の男女比</h3><div style="overflow-x:auto"><table style="width:100%;text-align:center;border-spacing:6px 9px">
          <thead><tr><th scope="col">学年</th><th scope="col">男性</th><th scope="col">女性</th><th scope="col">合計</th></tr></thead><tbody>${grades}</tbody></table></div></section>`);
      }
      if(!dialog.open)dialog.showModal();
    };
  };
  const display=result=>{
    if(result?.maintenance){
      content.innerHTML='<h1>部員統計</h1><p>現在メンテナンス中です。時間をおいて再度ご確認ください。</p>';
      return;
    }
    draw(result?.configured?result:undefined);
  };
  const previous=recentPageData('members');
  display(previous);
  try{
    const result=await readPageData('members');
    if(JSON.stringify(previous)!==JSON.stringify(result)){
      const detail=content.querySelector('#memberDetail[open]');
      if(detail&&!result.maintenance)detail.addEventListener('close',()=>display(result),{once:true});
      else display(result);
    }
  }catch{if(!previous)draw(undefined,'部員数を取得できませんでした。');}
}
function timeStatus(node,label){
  const started=performance.now();
  const elapsed=()=>((performance.now()-started)/1000).toFixed(1)+' 秒';
  const tick=()=>{node.textContent=label+'　'+elapsed();};
  tick();
  const interval=setInterval(tick,100);
  return ()=>{clearInterval(interval);return elapsed();};
}
async function renderProcedures(){
  document.title='手続き・書類 | ヘラクレス';
  document.getElementById('app').innerHTML=`<div class="shell">${siteHeader()}<main class="chat-wrap feature-stack" id="featureContent" aria-live="polite">読み込み中…</main></div>`;
  const content=document.getElementById('featureContent');
  const fallback={title:'総合手続フォーム',description:'質問、要望、相談、お問い合わせ、退部希望などを受け付けます。'};
  const cards=(items,label)=>items.map(item=>{
    return `<article><h3>${esc(item.title)}</h3>
      ${item.description?`<p class="about-copy">${esc(item.description)}</p>`:''}
      ${item.url?`<a class="primary form-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${lineIcon('procedures')} ブラウザで開く ↗</a>`:`<button class="primary form-link" disabled>${label}</button>`}
    </article>`;
  }).join('');
  const draw=({items})=>{
    const forms=items.filter(item=>item.kind!=='document'),docs=items.filter(item=>item.kind==='document');
    content.innerHTML=`<section class="ops-card"><h2>手続き</h2><div class="procedure-items">${cards(forms.length?forms:[fallback],'回答する')}</div></section>
      <section class="ops-card"><h2>書類</h2><div class="procedure-items">${cards(docs,'書類を開く')||'<p class="hint">掲載中の書類はありません。</p>'}</div></section>`;
  };
  const previous=recentPageData('procedures');
  const finish=previous?null:timeStatus(content,'読み込み中…');
  if(previous)draw(previous);
  try{
    const result=await readPageData('procedures');
    if(JSON.stringify(previous)!==JSON.stringify(result))draw(result);
  }catch{
    if(!previous)content.textContent='手続きや書類を読み込めませんでした。再読み込みしてください。';
  }finally{finish?.();}
}
const quizGrades=[
  ['天文宇宙博士',['','観測','理論','宇宙開発','天文学その他','天文時事','関連分野']],
  ['銀河博士',['','宇宙七不思議','太陽は燃える火の玉か？','まだ謎だらけ（！）の太陽系','十人十色の星たち','星々の一生','天の川銀河は何からできているのか？','銀河の世界','天文学の歴史','人類の宇宙進出と宇宙工学','宇宙における生命']],
  ['星空博士',['','星の名前七不思議','星座は誰が決めたのか','空を廻る太陽や星々','太陽と月、仲良くして','太陽系の仲間たち','太陽系の彼方には何がある','天文学のあゆみ','そして宇宙へ']],
  ['星博士ジュニア',['宇宙にのりだそう','月と地球','太陽と地球','太陽系の世界','星座の世界','星と銀河の世界','天体観察入門']]
];
let originalQuizRequest, baseQuizRequest;
const quizBankVersion=document.currentScript?.src?.match(/(\?v=[a-zA-Z0-9-]+)$/)?.[1]||'';
function loadOriginalQuiz(){
  if(window.herculesOriginalQuiz)return Promise.resolve(window.herculesOriginalQuiz);
  if(originalQuizRequest)return originalQuizRequest;
  originalQuizRequest=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='/HERCULES/quiz-bank.js'+quizBankVersion;
    script.onload=()=>window.herculesOriginalQuiz?resolve(window.herculesOriginalQuiz):reject(Error('問題を読み込めませんでした。'));
    script.onerror=()=>reject(Error('問題を読み込めませんでした。'));
    document.head.append(script);
  }).catch(error=>{originalQuizRequest=null;throw error;});
  return originalQuizRequest;
}
function loadBaseQuiz(){
  return baseQuizRequest??=fetch('/HERCULES/quiz-exam20-20261202.json').then(response=>{
    if(!response.ok)throw Error('Quiz unavailable');
    return response.json();
  }).catch(error=>{baseQuizRequest=null;throw error;});
}
function shuffleQuiz(pool){
  const deck=[...pool];
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  return deck;
}
function openQuizInfo(){
  const dialog=document.createElement('dialog');
  dialog.className='modal edit-dialog quiz-info';
  dialog.setAttribute('aria-labelledby','quizInfoTitle');
  const exam=[[40,70],[60,70],[60,60],[40,60]];
  dialog.innerHTML=`<form method="dialog"><div class="ops-toolbar"><button class="secondary" autofocus>閉じる</button><h2 id="quizInfoTitle">天文宇宙検定の試験情報</h2></div></form>
    <p>公式試験は4択です。合格基準は100点満点での得点です。</p>
    <table><thead><tr><th scope="col">級</th><th scope="col">出題数</th><th scope="col">合格基準</th></tr></thead>
    <tbody>${exam.map(([questions,score],index)=>`<tr><th scope="row">${index+1}級</th><td>${questions}問</td><td>${score}点以上（${score}%）</td></tr>`).join('')}</tbody></table>
    <h3>問題ごとの配点</h3>
    <p>問題番号の横の「☆」を確認します。公式問題・解答で確認できる配点は次のとおりです。</p>
    <table><thead><tr><th scope="col">級</th><th scope="col">☆あり</th><th scope="col">☆なし</th></tr></thead><tbody>
    <tr><th scope="row">1級・4級</th><td>3点</td><td>2点</td></tr>
    <tr><th scope="row">2級・3級</th><td>2点</td><td>1点</td></tr>
    </tbody></table>
    <p>例：2級で☆ありを30問、☆なしを10問正解すると、30×2＋10×1＝70点です。受験する回の問題冊子や公式案内で配点を確認してください。</p>
    <p class="hint">β版では各問を同じ重みで数え、正解数を表示します。</p>
    <p class="hint">1級は60〜69点で準1級認定。β版の出題数は登録問題と出題範囲によって変わります。</p>
    <div class="feature-links"><a class="primary" href="https://www.astro-test.org/" target="_blank" rel="noopener noreferrer">公式ホームページ ↗</a><a class="secondary" href="https://www.astro-test.org/guide/" target="_blank" rel="noopener noreferrer">公式の受験案内 ↗</a></div>`;
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);
  dialog.showModal();
}
async function renderQuiz(){
  const content=featurePage('天文宇宙検定クイズ');
  const title='<div class="quiz-heading"><h1>天文宇宙検定クイズ</h1><button class="secondary quiz-info-button" type="button" data-action="quiz-info" aria-label="天文宇宙検定の試験情報" aria-haspopup="dialog"><span aria-hidden="true">ⓘ</span></button></div>';
  try{
    const previous=recentPageData('space-quiz');
    let bank=previous?.questions??[],unavailable=false,loading=!previous;
    const bankRequest=readPageData('space-quiz');
    if(!previous)void loadBaseQuiz().then(questions=>{
      if(!bank.length){
        bank=questions;
        if(content.querySelector('.quiz-groups'))chooseGrade();
      }
    }).catch(()=>{});
    let questions=[],index=0,score=0,grade=0,answered=0,skipped=0;
    const chapterResults=new Map();
    function start(pool){
      questions=shuffleQuiz(pool);
      index=0;score=0;answered=0;skipped=0;
      chapterResults.clear();
      draw();
    }
    function chooseGrade(){
      content.innerHTML=title+'<div class="feature-stack quiz-groups"><section class="ops-card"><h2>過去問</h2>'+quizGrades.map(([name],i)=>{
        const count=bank.filter(item=>item.grade===i+1).length;
        return `<p><button type="button" class="secondary" data-grade="${i+1}" ${count?'':'disabled'}>${i+1}級　${name}　${count?count+'問':loading?'読み込み中…':'Coming Soon'}</button></p>`;
      }).join('')+(unavailable?'<p class="hint">一部の問題シートを読み込めませんでした。</p>':'')+'</section><section class="ops-card"><h2>オリジナル問題</h2><p><button type="button" class="secondary" id="quizOriginal">Chat GPT</button></p></section></div>';
      content.querySelector('#quizOriginal').onclick=()=>{
        chooseOriginal();
      };
      content.querySelectorAll('[data-grade]:enabled').forEach(button=>button.onclick=()=>{grade=Number(button.dataset.grade);chooseChapter()});
    }
    function chooseOriginal(){
      grade=0;
      content.innerHTML=title+`<h2>Chat GPT</h2><form class="quiz-form">
        <div class="original-quiz-filters"><div class="field"><label for="originalGrade">級</label><select id="originalGrade"><option value="">指定なし</option>${quizGrades.map(([name],i)=>`<option value="${i+1}">${i+1}級　${name}</option>`).join('')}</select></div>
        <div class="field"><label for="originalChapter">章</label><select id="originalChapter"></select></div></div>
        <button type="submit" class="primary">スタート</button><output role="status"></output></form>
        <p><button type="button" class="secondary" id="quizBack">戻る</button></p>`;
      const gradeSelect=content.querySelector('#originalGrade'),chapterSelect=content.querySelector('#originalChapter');
      function updateChapters(){
        chapterSelect.innerHTML='<option value="">指定なし</option>'+quizGrades.map(([,chapters],i)=>{
          if(gradeSelect.value&&Number(gradeSelect.value)!==i+1)return '';
          return chapters.map((label,chapter)=>label?`<option value="${i+1}:${chapter}">${gradeSelect.value?'':(i+1)+'級　'}${chapter}章　${esc(label)}</option>`:'').join('');
        }).join('');
      }
      gradeSelect.onchange=updateChapters;
      updateChapters();
      content.querySelector('#quizBack').onclick=chooseGrade;
      const form=content.querySelector('form');
      const button=form.querySelector('button');
      const status=form.querySelector('output');
      void loadOriginalQuiz().catch(()=>{});
      form.onsubmit=async event=>{
        event.preventDefault();
        if(button.disabled)return;
        button.disabled=true;
        const [chosenGrade,chosenChapter]=chapterSelect.value.split(':').map(Number);
        const selectedGrade=chosenGrade||Number(gradeSelect.value);
        try{
          if(!window.herculesOriginalQuiz)status.textContent='問題を読み込み中…';
          const originalQuiz=await loadOriginalQuiz();
          if(form.isConnected)start(originalQuiz.filter(item=>(!selectedGrade||item.grade===selectedGrade)&&(!chosenChapter||item.chapter===chosenChapter)));
        }catch(error){status.textContent=error.message;}
        finally{button.disabled=false;}
      };
    }
    function chooseChapter(){
      const [name,chapters]=quizGrades[grade-1];
      const pool=bank.filter(item=>item.grade===grade);
      content.innerHTML=title+`<h2>${grade}級　${name}</h2><form class="quiz-form"><div class="field"><label for="quizChapter">出題範囲</label><select id="quizChapter"><option value="">全章からランダム</option>${chapters.map((label,i)=>label?`<option value="${i}" ${pool.some(item=>item.chapter===i)?'':'disabled'}>${i}章　${label}</option>`:'').join('')}</select></div><button class="primary" type="submit">開始する</button></form><p><button type="button" class="secondary" id="quizBack">戻る</button></p>`;
      content.querySelector('#quizBack').onclick=chooseGrade;
      content.querySelector('form').onsubmit=event=>{
        event.preventDefault();
        const chapter=content.querySelector('#quizChapter').value;
        start(chapter===''?pool:pool.filter(item=>item.chapter===Number(chapter)));
      };
    }
    function result(){
      const percent=(correct,total)=>new Intl.NumberFormat('ja-JP',{style:'percent',maximumFractionDigits:1}).format(correct/total);
      const candidates=[...chapterResults].filter(([,stats])=>stats.correct<stats.total)
        .sort(([a,x],[b,y])=>x.correct*y.total-y.correct*x.total||y.total-x.total||a-b).slice(0,3);
      const review=!grade?'':`<section class="quiz-review"><h3>復習候補の章</h3>
        ${candidates.length?`<ul>${candidates.map(([chapter,{correct,total}])=>`<li><strong>${chapter}章　${esc(quizGrades[grade-1][1][chapter]||'')}</strong><br>${total}問中 ${correct}問正解（${percent(correct,total)}）</li>`).join('')}</ul>`:
          `<p>${answered?'今回の回答からは復習候補の章はありません。':'まだ回答がないため、復習候補を表示できません。'}</p>`}
        <p class="hint">今回回答した問題だけを集計した目安です。回答数が少ない章もあるため、苦手と断定するものではありません。</p></section>`;
      content.innerHTML=title+`<section class="quiz-summary"><h2>結果</h2><p class="quiz-accuracy">正答率　<strong>${answered?percent(score,answered):'—'}</strong></p>
        <p>回答 ${answered}問　正解 ${score}問　不正解 ${answered-score}問${grade?'':'　スキップ '+skipped+'問'}</p>
        <p class="hint">正答率は回答した問題が対象です。未回答 ${questions.length-answered-skipped}問。</p>${review}
        <div class="feature-links"><button type="button" class="primary" id="quizRetry">再度挑戦する</button><button type="button" class="secondary" id="quizRetryGrade">戻る</button></div></section>`;
      content.querySelector('#quizRetry').onclick=()=>start(questions);
      content.querySelector('#quizRetryGrade').onclick=chooseGrade;
    }
    function draw(){
      const item=questions[index];
      if(!item){result();return}
      content.innerHTML=title+`<p class="hint">${index+1} / ${questions.length} 問　${grade?item.grade+'級　'+item.chapter+'章':'オリジナル問題　'+item.chapter+'章'}${item.year?'　'+esc(item.year):''}</p><form class="quiz-form">
        <fieldset><legend>${grade?'':`<span class="quiz-level">${item.grade}級レベル（目安）</span>`}${esc(item.question)}</legend>${item.image?`<p><a href="${esc(item.image.startsWith('/quiz/')?'https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site'+item.image:item.image)}" target="_blank" rel="noopener"><img src="${esc(item.image.startsWith('/quiz/')?'https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site'+item.image:item.image)}" alt="問題の図版と選択肢（タップで拡大）" style="display:block;max-width:100%;height:auto"></a></p>`:''}${item.choices.map((choice,i)=>`<label><input type="radio" name="choice" value="${i}" required> <span>${esc(choice)}</span></label>`).join('')}</fieldset>
        <div class="feature-links"><button class="primary" type="submit">回答する</button>${grade?'':'<button type="button" class="secondary" id="quizSkip">スキップ</button>'}</div></form><div id="quizResult" role="status"></div><button type="button" class="primary" id="quizNext" hidden>${index+1===questions.length?'結果を見る':'次の問題'}</button>
        <div class="feature-links quiz-actions"><button type="button" class="secondary" id="quizFinish">ここまでで終了する</button></div>`;
      const followingImage=questions[index+1]?.image;
      if(followingImage?.startsWith('/quiz/')){
        const preload=new Image();
        preload.fetchPriority='low';
        preload.src=sitesOrigin+followingImage;
      }
      const form=content.querySelector('form'),next=content.querySelector('#quizNext');
      const skip=content.querySelector('#quizSkip');
      function reveal(selection){
        const wasSkipped=selection===null;
        if(wasSkipped)skipped++;
        else answered++;
        if(skip)skip.hidden=true;
        const correct=!wasSkipped&&selection===item.answer;
        if(correct)score++;
        if(grade&&!wasSkipped){
          const stats=chapterResults.get(item.chapter)||{correct:0,total:0};
          stats.total++;
          if(correct)stats.correct++;
          chapterResults.set(item.chapter,stats);
        }
        form.querySelector('fieldset').disabled=true;
        form.querySelector('button').hidden=true;
        content.querySelector('#quizResult').innerHTML=`<p class="quiz-verdict ${wasSkipped?'':correct?'quiz-correct':'quiz-incorrect'}"><strong>${wasSkipped?'スキップ':correct?'○ 正解':'× 不正解'}</strong>　正解は ${esc(item.choices[item.answer])}</p>${item.explanation?`<p class="about-copy quiz-explanation"><strong>解説</strong><br>${esc(item.explanation)}</p>`:''}`;
        next.hidden=false;
      }
      if(skip)skip.onclick=()=>reveal(null);
      content.querySelector('#quizFinish').onclick=result;
      form.onsubmit=event=>{
        event.preventDefault();
        const selection=new FormData(form).get('choice');
        if(selection===null)return;
        reveal(Number(selection));
      };
      next.onclick=()=>{index++;draw()};
    }
    chooseGrade();
    void bankRequest.then(result=>{
      bank=result.questions;
      unavailable=result.unavailable;
      loading=false;
      if(content.querySelector('.quiz-groups'))chooseGrade();
    },()=>{
      unavailable=true;
      loading=false;
      if(content.querySelector('.quiz-groups'))chooseGrade();
    });
  }catch{content.innerHTML=title+'<p>問題を読み込めませんでした。時間をおいて再読み込みしてください。</p>'}
}
const inventoryPlaceOptions = `<option value="津田沼 部室">津田沼 部室</option>
          <option value="茜浜 部室">茜浜 部室</option>
          <option value="文化会倉庫">文化会倉庫</option>
          <option value="other">これ以外</option>`;
const facilityFields=[
  ['name','施設名',100],['location','場所',200],['hours','運営時間',500],['notes','備考',500]
];
async function renderUniversity(){
  const content=featurePage('運営時間');
  content.innerHTML='<h1>運営時間</h1><p role="status">情報を取得中…</p><div class="info-disclosures"></div>';
  const status=content.querySelector('[role=status]');
  const list=content.querySelector('.info-disclosures');
  await showPublicPageData('university',({items})=>{
    if(!content.isConnected)return;
    status.textContent=items.length?'':'施設情報はまだ登録されていません。';
    const expanded=new Set([...list.querySelectorAll('details[open]')].map(details=>details.dataset.facility));
    list.innerHTML=items.map(item=>{
      const fields=facilityFields.slice(1).filter(([key])=>item[key]);
      return `<details class="ops-card info-disclosure" data-facility="${esc(item.name)}"${expanded.has(item.name)?' open':''}><summary>${esc(item.name)}</summary>
        ${fields.length?`<dl>${fields.map(([key,label])=>`<dt><strong>${label}</strong></dt><dd class="about-copy">${esc(item[key])}</dd>`).join('')}</dl>`:
          '<p class="hint">場所や運営時間はまだ登録されていません。</p>'}</details>`;
    }).join('');
  },()=>{status.textContent='施設情報を取得できませんでした。';});
}
function universityAdminPanel(){
  return `<section class="ops-card"><form id="universityForm">
    <div id="facilityRows" class="feature-stack"></div>
    <div class="ops-list-actions">
      <button class="secondary" id="addFacility" type="button" disabled>施設を追加</button>
      <button class="primary" type="submit" disabled>保存</button>
    </div>
    <p id="universityStatus" class="ops-list-status" role="status"></p>
  </form></section>`;
}
async function initUniversityAdmin(){
  const form=document.getElementById('universityForm');
  const rows=document.getElementById('facilityRows');
  const add=document.getElementById('addFacility');
  const save=form.querySelector('[type=submit]');
  const status=document.getElementById('universityStatus');
  let nextId=0;
  function appendFacility(item={}){
    const id=nextId++;
    rows.insertAdjacentHTML('beforeend',`<fieldset class="ops-card"><legend>施設</legend>
      ${facilityFields.map(([key,label,max])=>{
        const inputId='facility-'+id+'-'+key;
        const value=esc(item[key]??'');
        return `<div class="field"><label for="${inputId}">${label}</label>${key==='name'
          ?`<input id="${inputId}" name="${key}" value="${value}" maxlength="${max}" required>`
          :`<textarea id="${inputId}" name="${key}" maxlength="${max}" rows="2">${value}</textarea>`}
        </div>`;
      }).join('')}
      <button type="button" class="secondary">一覧から外す</button>
    </fieldset>`);
    const row=rows.lastElementChild;
    row.querySelector('button').onclick=()=>{row.remove();add.disabled=false;};
    add.disabled=rows.children.length>=50;
    return row;
  }
  status.textContent='情報を取得中…';
  try{
    const {items}=await api('university');
    items.forEach(appendFacility);
    add.disabled=rows.children.length>=50;
    save.disabled=false;
    status.textContent='';
  }catch{status.textContent='施設情報を取得できませんでした。';}
  add.onclick=()=>appendFacility().querySelector('input').focus();
  bindSave('universityForm','universityStatus',async()=>{
    const items=Array.from(rows.children,row=>Object.fromEntries(
      Array.from(row.querySelectorAll('[name]'),input=>[input.name,input.value.trim()])
    ));
    const controls=[add,...rows.querySelectorAll('fieldset')];
    controls.forEach(control=>control.disabled=true);
    try{await api('university','PUT',{items});rememberPageData('university',{items});}
    finally{
      controls.forEach(control=>control.disabled=false);
      add.disabled=rows.children.length>=50;
    }
  });
}

const legacyFaqTags=new Map([
  ['hercules','ヘラクレスについて'],['club','部について'],['activities','活動について'],['other','その他']
]);
const faqCollator=new Intl.Collator('ja',{numeric:true});
const faqSearchKey=value=>String(value??'').normalize('NFKC').toLocaleLowerCase('ja')
  .replace(/[\u30a1-\u30f6]/g,char=>String.fromCharCode(char.charCodeAt(0)-0x60));
const faqTags=item=>Array.isArray(item.tags)?item.tags:(legacyFaqTags.has(item.category)?[legacyFaqTags.get(item.category)]:[]);
const compareFaq=(a,b)=>faqCollator.compare(faqSearchKey(a.reading||a.question),faqSearchKey(b.reading||b.question))
  ||faqCollator.compare(a.question,b.question);
async function renderFaq(){
  const content=featurePage('Ｑ＆Ａ');
  content.innerHTML='<h1>Ｑ＆Ａ</h1><div class="field"><label for="faqSearch">Ｑ＆Ａを検索</label><input id="faqSearch" type="search" placeholder="質問・回答・タグで検索" autocomplete="off" aria-controls="faqResults"></div><fieldset class="faq-tag-filters" id="faqTagFilters" hidden><legend>タグで絞り込む</legend><div class="faq-tag-options"></div></fieldset><p role="status" aria-live="polite">Ｑ＆Ａを取得中…</p><div id="faqResults" class="info-disclosures"></div>';
  const status=content.querySelector('[role=status]');
  const list=content.querySelector('#faqResults');
  const search=content.querySelector('#faqSearch');
  const filters=content.querySelector('#faqTagFilters');
  const options=filters.querySelector('.faq-tag-options');
  const expanded=new Set();
  let records=null,activeTag=null,tagChoices=[];
  function syncTagButtons(){
    for(const button of options.querySelectorAll('button')){
      const tag=button.dataset.tag===''?null:tagChoices[Number(button.dataset.tag)];
      button.setAttribute('aria-pressed',String(tag===activeTag));
    }
  }
  function updateTags(){
    const next=[...new Set(records.flatMap(record=>record.tags))].sort(faqCollator.compare);
    if(activeTag!==null&&!next.includes(activeTag))activeTag=null;
    filters.hidden=next.length===0;
    if(next.length===tagChoices.length&&next.every((tag,i)=>tag===tagChoices[i]))return;
    const focusedButton=document.activeElement;
    const focusedTag=focusedButton&&options.contains(focusedButton)
      ? (focusedButton.dataset.tag===''?null:tagChoices[Number(focusedButton.dataset.tag)])
      : undefined;
    tagChoices=next;
    options.replaceChildren();
    if(!next.length){
      if(focusedTag!==undefined)search.focus();
      return;
    }
    [null,...next].forEach((tag,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=tag??'すべて';
      button.dataset.tag=tag===null?'':String(index-1);
      button.setAttribute('aria-controls','faqResults');
      button.addEventListener('click',()=>{
        activeTag=tag===activeTag?null:tag;
        syncTagButtons();
        draw();
      });
      options.append(button);
      if(focusedTag===tag)button.focus();
    });
    if(focusedTag!==undefined&&focusedTag!==null&&!next.includes(focusedTag))options.firstElementChild.focus();
    syncTagButtons();
  }
  function draw(){
    if(!content.isConnected||!records)return;
    for(const node of list.querySelectorAll('details')){
      if(node.open)expanded.add(node.dataset.position);else expanded.delete(node.dataset.position);
    }
    const terms=faqSearchKey(search.value).trim().split(/\s+/).filter(Boolean);
    const matches=records.filter(({item,tags})=>{
      const haystack=faqSearchKey([item.question,item.answer,item.reading,...tags].join(' '));
      return (activeTag===null||tags.includes(activeTag))&&terms.every(term=>haystack.includes(term));
    });
    status.textContent=records.length===0?'Ｑ＆Ａはまだ登録されていません。':
      matches.length===0?'検索条件に一致するＱ＆Ａがありません。':
      (terms.length||activeTag!==null)?matches.length+'件のＱ＆Ａが見つかりました。':'全'+records.length+'件';
    list.innerHTML=matches.map(({item,tags,position})=>
      '<details class="ops-card info-disclosure" data-position="'+position+'"'+(expanded.has(String(position))?' open':'')+'><summary>'+esc(item.question)+'</summary>'+
      '<p class="about-copy">'+esc(item.answer)+'</p>'+
      (tags.length?'<p class="hint">タグ：'+tags.map(esc).join(' ・ ')+'</p>':'')+'</details>').join('');
  }
  search.addEventListener('input',draw);
  await showPublicPageData('faq',({items})=>{
    if(!content.isConnected)return;
    records=[...items].sort(compareFaq).map((item,position)=>({item,tags:faqTags(item),position}));
    updateTags();
    draw();
  },()=>{if(content.isConnected)status.textContent='Ｑ＆Ａを取得できませんでした。';});
}
function faqAdminPanel(){
  return `<section class="ops-card"><form id="faqForm">
    <div id="faqRows" class="feature-stack"></div>
    <div class="ops-list-actions">
      <button class="secondary" id="addFaq" type="button" disabled>質問を追加</button>
      <button class="primary" type="submit" disabled>保存</button>
    </div>
    <p class="ops-list-status" id="faqStatus" role="status"></p>
  </form></section>`;
}
async function initFaqAdmin(){
  const form=document.getElementById('faqForm');
  const rows=document.getElementById('faqRows');
  const add=document.getElementById('addFaq');
  const save=form.querySelector('[type=submit]');
  const status=document.getElementById('faqStatus');
  const limit=50;
  let nextId=0,revision=null;
  function append(item={}){
    const id='faq-'+nextId++;
    rows.insertAdjacentHTML('beforeend',`<fieldset class="ops-card"><legend>質問と回答</legend>
      <div class="field"><label for="${id}-tags">タグ（任意）</label>
      <input id="${id}-tags" name="tags" maxlength="248" placeholder="入部, 観測" value="${esc(faqTags(item).join(', '))}">
      <p class="hint">読点またはカンマで区切って、最大8個まで入力できます。</p></div>
      <div class="field"><label for="${id}-reading">読みがな（任意）</label>
      <input id="${id}-reading" name="reading" maxlength="150" placeholder="しつもんのよみがな" value="${esc(item.reading??'')}">
      <p class="hint">漢字を含む質問の並び順を指定できます。</p></div>
      <div class="field"><label for="${id}-question">質問</label>
      <input id="${id}-question" name="question" maxlength="150" required value="${esc(item.question??'')}"></div>
      <div class="field"><label for="${id}-answer">回答</label>
      <textarea id="${id}-answer" name="answer" rows="4" maxlength="2000" required>${esc(item.answer??'')}</textarea></div>
      <button type="button" class="secondary">一覧から外す</button></fieldset>`);
    const row=rows.lastElementChild;
    row.dataset.legacyCategory=item.category??'other';
    row.querySelector('button').onclick=()=>{row.remove();add.disabled=false;};
    add.disabled=rows.children.length>=limit;
    return row;
  }
  status.textContent='Ｑ＆Ａを取得中…';
  try{
    const data=await api('faq');
    revision=data.revision;
    [...data.items].sort(compareFaq).forEach(append);
    add.disabled=rows.children.length>=limit;
    save.disabled=false;
    status.textContent='';
  }catch{status.textContent='Ｑ＆Ａを取得できませんでした。';}
  add.onclick=()=>append().querySelector('[name=question]').focus();
  bindSave('faqForm','faqStatus',async()=>{
    const items=Array.from(rows.children,row=>{
      const read=name=>row.querySelector('[name='+name+']').value.trim();
      const tags=[...new Set(read('tags').split(/[、,，]/).map(tag=>tag.trim()).filter(Boolean))];
      if(tags.length>8||tags.some(tag=>tag.length>30))throw new Error('タグは8個まで、1個30文字以内で入力してください。');
      return {category:row.dataset.legacyCategory,question:read('question'),answer:read('answer'),reading:read('reading'),tags};
    }).sort(compareFaq);
    const controls=[add,...rows.children];
    controls.forEach(control=>control.disabled=true);
    try{({revision}=await api('faq','PUT',{items,revision}));rememberPageData('faq',{items,revision});}
    finally{
      controls.forEach(control=>control.disabled=false);
      add.disabled=rows.children.length>=limit;
    }
  });
}

function inventoryPlaceValue(preset, custom){
  return preset.value==='other'?custom.value.trim():preset.value;
}
function inventoryPanel(manage=false){
  return `<section class="ops-card inventory-panel">
    <div class="ops-toolbar">
      ${manage?'<h2>登録済みの物品</h2>':'<h1 class="inventory-heading">物品管理</h1>'}
      <div class="inventory-options inventory-toolbar ${manage?'':'inventory-public-toolbar'}">
        <button type="button" id="inventoryOpenSearch" class="secondary" aria-haspopup="dialog">検索</button>
        ${manage?'<button type="button" id="inventoryAdd" class="primary" aria-haspopup="dialog">登録</button>':''}
      </div>
    </div>
    <p id="inventoryConditions" class="hint" hidden></p>
    <p id="inventoryStatus" role="status"></p><div id="inventoryRows" class="inventory-grid"></div>
    <dialog id="inventorySearchDialog" class="ops-card inventory-dialog" aria-labelledby="inventorySearchTitle">
      <h2 id="inventorySearchTitle">検索</h2>
      <form id="inventorySearchForm" method="dialog">
        <div class="field"><label for="inventorySearch">検索</label><input id="inventorySearch" type="search" placeholder="物品名や説明、タグで検索" autofocus></div>
        <div class="field"><label for="inventoryFilter">絞り込み</label><select id="inventoryFilter"><option value="">すべて</option><option value="equipment">備品</option><option value="high_value">高額物品</option><option value="donated">寄付</option><option value="gear">機材</option></select></div>
        <div class="field"><label for="inventoryTagFilter">タグ</label><select id="inventoryTagFilter"><option value="">すべてのタグ</option></select></div>
        <div class="field"><label for="inventoryWhereFilter">所在</label><select id="inventoryWhereFilter"><option value="">すべての所在</option>${inventoryPlaceOptions}</select></div>
        <div class="field"><label for="inventoryStateFilter">状態</label><select id="inventoryStateFilter"><option value="">すべての状態</option><option value="stored">収納済み</option><option value="out">持ち出し中</option><option value="unknown">未登録</option></select></div>
        <div class="inventory-options"><button class="primary" type="submit">検索</button><button class="secondary" id="inventoryClearSearch" type="button">条件をクリア</button><button class="secondary" id="inventoryCloseSearch" type="button">閉じる</button></div>
      </form>
    </dialog>
    ${manage?`<dialog id="inventoryEditDialog" class="ops-card inventory-dialog" aria-labelledby="inventoryFormTitle">
    <h2 id="inventoryFormTitle">登録</h2>
    <form id="inventoryForm">
      ${field('inventoryName','物品名（必須）','text','required maxlength="100" autofocus')}
      ${field('inventoryTags','タグ（任意）','text','maxlength="200" placeholder="例：望遠鏡、観測用" aria-describedby="inventoryTagHint"')}
      <div id="inventoryTagOptions" class="inventory-options inventory-tag-options" role="group" aria-label="登録済みのタグ"></div>
      <p class="hint" id="inventoryTagHint">複数のタグは「、」またはカンマで区切ります。</p>
      <div class="inventory-options">
        <label><input id="inventoryHighValue" type="checkbox"> 高額物品</label>
        <label><input id="inventoryDonated" type="checkbox"> 寄付</label>
        <label><input id="inventoryGear" type="checkbox"> 機材</label>
      </div>
      <div id="inventoryInitialFields">
        <div class="field"><label for="inventoryInitialPreset">所在（任意）</label><select id="inventoryInitialPreset"><option value="">未登録</option>${inventoryPlaceOptions}</select></div>
        <div id="inventoryInitialCustom" hidden>${field('inventoryInitialPlace','所在を入力','text','maxlength="120"')}</div>
        ${field('inventoryInitialStock','在庫（任意）','number','min="0" max="999999" step="1"')}
        <div class="field"><label for="inventoryInitialPhoto">写真（任意）</label><input id="inventoryInitialPhoto" type="file" accept="image/*"></div>
      </div>
      ${field('inventoryRegistrar','登録者名（任意）','text','maxlength="100"')}
      <div class="field"><label for="inventoryMemo">メモ（任意）</label><textarea id="inventoryMemo" maxlength="500"></textarea></div>
      <div class="inventory-options"><button class="primary" type="submit">保存</button><button class="secondary" id="inventoryCancel" type="button">キャンセル</button></div>
      <p id="inventoryEditStatus" role="status"></p>
    </form></dialog>`:''}
    <dialog id="inventoryDetailDialog" class="ops-card inventory-dialog inventory-detail" aria-labelledby="inventoryDetailTitle">
      <h2 id="inventoryDetailTitle"></h2>
      <div id="inventoryDetailBody"></div>
      <div class="inventory-options">
        <button type="button" id="inventoryDetailChange" class="primary">変更</button>
        ${manage?'<button type="button" id="inventoryDetailEdit" class="secondary">編集</button><button type="button" id="inventoryDetailRemove" class="secondary">削除</button>':''}
        <button type="button" id="inventoryCloseDetail" class="secondary">閉じる</button>
      </div>
      <p id="inventoryDetailStatus" role="status"></p>
    </dialog>
    <dialog id="inventoryLocationDialog" class="ops-card inventory-dialog" aria-labelledby="inventoryLocationTitle">
      <h2 id="inventoryLocationTitle">物品の状態を変更</h2>
      <form id="inventoryLocationForm">
        <div class="field"><label for="inventoryLocationItem">物品</label><input id="inventoryLocationItem" readonly></div>
        <p class="hint inventory-current" id="inventoryCurrentLocation"></p>
        <div class="field"><label for="inventoryOperation">操作</label><select id="inventoryOperation" required autofocus><option value="take">持ち出す</option><option value="putAway">収納する</option></select></div>
        <div class="field" id="inventoryStockSourceField" hidden><label for="inventoryStockSource">取り出す場所</label><select id="inventoryStockSource"></select></div>
        ${field('inventoryChangeDate','変更日','date','required')}
        <div id="inventoryQuantityField" hidden>${field('inventoryQuantityAmount','個数','number','max="999999" step="1" inputmode="numeric"')}</div>
        <div class="field" id="inventoryStorageChoices"><label for="inventoryStoragePreset">収納場所</label><select id="inventoryStoragePreset">
          <option value="" disabled selected>収納場所を選択</option>
${inventoryPlaceOptions}
        </select></div>
        <div id="inventoryLocationCustom" hidden>${field('inventoryLocationPlace','収納場所を入力','text','maxlength="120"')}</div>
        <div id="inventoryDestinationField" hidden>${field('inventoryDestination','持ち出し先','text','maxlength="120"')}</div>
        <div id="inventoryHolderField" hidden>${field('inventoryHolder','持ち出し者名','text','maxlength="80"')}</div>
        <div class="field">
          <span id="inventoryChangePhotoLabel">写真</span>
          <div class="inventory-options" role="group" aria-label="ファイルを選択">
            <button type="button" class="secondary" id="inventoryChoosePhoto">写真から選ぶ</button>
          </div>
          <input id="inventoryLibraryPhoto" type="file" accept="image/*" hidden>
          <p id="inventoryPhotoSelection" class="hint" role="status">写真が選択されていません。</p>
        </div>
        <div class="inventory-options"><button class="primary" type="submit">保存</button><button class="secondary" id="inventoryCloseLocation" type="button">キャンセル</button></div>
        <p id="inventoryLocationStatus" role="status"></p>
      </form>
    </dialog>
  </section>`;
}
function renderInventory(){
  document.title='物品管理 | ヘラクレス';
  document.getElementById('app').innerHTML=`<div class="shell">${siteHeader()}<main>${inventoryPanel()}</main></div>`;
  initInventory();
}
async function prepareInventoryPhoto(file){
  if (file.size > 20 * 1024 * 1024) throw new Error('20 MB以下の写真を選んでください。');
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    try { await image.decode(); }
    catch { throw new Error('写真を読み込めません。JPEGやPNGの写真を選んでください。'); }
    const scale = Math.min(1, 1280 / Math.max(image.naturalWidth,image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1,Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1,Math.round(image.naturalHeight * scale));
    canvas.getContext('2d',{alpha:false}).drawImage(image,0,0,canvas.width,canvas.height);
    const photo = await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.82));
    if (!photo || photo.size > 1024 * 1024) throw new Error('写真を圧縮できませんでした。別の写真を選んでください。');
    return photo;
  } finally { URL.revokeObjectURL(url); }
}
function initInventory(manage=false){
  const byId = id=>document.getElementById(id);
  const search = byId('inventorySearch'), filter = byId('inventoryFilter'), tagFilter = byId('inventoryTagFilter');
  const searchDialog = byId('inventorySearchDialog'), searchForm = byId('inventorySearchForm');
  const status = byId('inventoryStatus'), rows = byId('inventoryRows'), summary = byId('inventoryConditions');
  const form = byId('inventoryForm'), editDialog = byId('inventoryEditDialog'), editStatus = byId('inventoryEditStatus');
  const locationDialog = byId('inventoryLocationDialog'), locationForm = byId('inventoryLocationForm');
  const locationItem = byId('inventoryLocationItem'), destination=byId('inventoryDestination');
  const locationPlace = byId('inventoryLocationPlace'), locationStatus = byId('inventoryLocationStatus');
  const storagePreset = byId('inventoryStoragePreset');
  const storagePlaces = [...storagePreset.options].map(option=>option.value).filter(value=>value && value!=='other');
  const detailDialog = byId('inventoryDetailDialog'), whereFilter = byId('inventoryWhereFilter');
  let detailPhotoRequest, detailPhotoUrl;
  function releaseDetailPhoto(){
    detailPhotoRequest?.abort();
    detailPhotoRequest=undefined;
    if(detailPhotoUrl)URL.revokeObjectURL(detailPhotoUrl);
    detailPhotoUrl=undefined;
  }
  detailDialog.addEventListener('close',()=>{if(!detailDialog.open)releaseDetailPhoto();});
  const tagOptions = byId('inventoryTagOptions');
  const tagInput = byId('inventoryTags');
  const operation=byId('inventoryOperation'), quantityAmount=byId('inventoryQuantityAmount');
  const libraryPhoto=byId('inventoryLibraryPhoto');
  const photoSelection=byId('inventoryPhotoSelection');
  byId('inventoryChoosePhoto').onclick=()=>libraryPhoto.click();
  libraryPhoto.onchange=()=>{
    photoSelection.textContent=libraryPhoto.files[0]?.name || '写真が選択されていません。';
  };
  const stockSource=byId('inventoryStockSource');
  const changeDate=byId('inventoryChangeDate'), holder=byId('inventoryHolder');
  let items = null, editing = null, changing = null, busy = false;
  let conditions = {query:'', category:'', tag:'', where:''};
  function announce(message, temporary=false){
    showStatus(status,message,temporary);
  }
  const categories = {equipment:'備品',high_value:'高額物品',donated:'寄付',gear:'機材'};
  const normalize = text=>text.normalize('NFKC').toLocaleLowerCase('ja');
  const tagsOf = item=>(item.tags || '').split('、').filter(Boolean);
  function locationText(item){
    return '場所：'+(item.location || '未登録');
  }
  function stockLocations(item){
    return Object.entries(JSON.parse(item.stock_locations || '{}'));
  }
  function unassignedStock(item){
    return (item.stock ?? 0)-stockLocations(item).reduce((sum,[,count])=>sum+count,0);
  }
  function stockLocationLines(item){
    const lines=stockLocations(item).map(([place,count])=>place+'：'+count+'個');
    const unassigned=unassignedStock(item);
    if (unassigned>0) lines.push('収納場所未割当：'+unassigned+'個');
    return lines;
  }
  function prepareChange(item){
    locationItem.value=item?.name || '';
    byId('inventoryCurrentLocation').textContent=['現在',locationText(item),stockText(item),'持ち出し中：'+item.checked_out+'個',...stockLocationLines(item)].join('\n');
    const currentState=item.location_status==='out'?'out':'stored';
    const savedStorage=currentState==='stored'?item.location||'':'';
    const preset=storagePlaces.includes(savedStorage);
    storagePreset.value=preset?savedStorage:savedStorage?'other':'';
    locationPlace.value=preset?'':savedStorage;
    destination.value=currentState==='out'?item.location||'':'';
    const sources=stockLocations(item).map(([place,count])=>new Option(place+'（'+count+'個）',place));
    if (unassignedStock(item)>0) sources.push(new Option('収納場所未割当（'+unassignedStock(item)+'個）',''));
    stockSource.replaceChildren(...sources);
    operation.value=sources.length?'take':'putAway';
    updateLocationInputs();
  }
  function updateInitialPlace(){
    const custom=byId('inventoryInitialPreset').value==='other';
    byId('inventoryInitialCustom').hidden=!custom;
    byId('inventoryInitialPlace').required=custom;
  }
  function openEditor(item){
    if (busy) return;
    editing = item?.id ?? null;
    form.reset();
    editStatus.textContent='';
    byId('inventoryFormTitle').textContent=item?'物品を編集':'登録';
    byId('inventoryName').value=item?.name ?? '';
    tagInput.value=item?.tags ?? '';
    byId('inventoryHighValue').checked=Boolean(item?.high_value);
    byId('inventoryDonated').checked=Boolean(item?.donated);
    byId('inventoryGear').checked=Boolean(item?.gear);
    byId('inventoryInitialFields').hidden=Boolean(item);
    updateInitialPlace();
    byId('inventoryRegistrar').value=item?.registrar ?? '';
    byId('inventoryMemo').value=item?.description ?? '';
    editDialog.showModal();
  }
  function renderTags(item, parent){
    const tags = tagsOf(item);
    if (!tags.length) return;
    const list = document.createElement('span');
    list.className='inventory-tags';
    list.setAttribute('aria-label','タグ');
    for (const tag of tags) {
      const entry = document.createElement('span');
      entry.textContent=tag;
      list.append(entry);
    }
    parent.append(list);
  }
  function stockText(item){
    return item.stock == null ? '在庫：未登録' : '在庫：'+item.stock+'個';
  }
  function openDetails(item){
    byId('inventoryDetailTitle').textContent=item.name;
    const body = byId('inventoryDetailBody');
    const image = document.createElement('img');
    releaseDetailPhoto();
    image.alt=item.name+'の写真';
    image.decoding='async';
    const labels = document.createElement('p');
    labels.className='inventory-labels';
    labels.textContent=[item.high_value?'高額物品':'',item.donated?'寄付':'',item.gear?'機材':''].filter(Boolean).join('　') || '備品';
    const counts = document.createElement('p');
    counts.className='inventory-quantity-counts';
    counts.textContent=[
      locationText(item),
      stockText(item),
      '持ち出し中：'+item.checked_out+'個',
      '使用：'+item.total_used+'個',
      '返却：'+item.total_returned+'個'
    ].join('\n');
    body.replaceChildren(labels,counts);
    if(item.has_photo){
      const request=new AbortController();
      detailPhotoRequest=request;
      const photoStatus=document.createElement('p');
      photoStatus.className='hint';
      photoStatus.textContent='写真を読み込み中…';
      body.prepend(photoStatus);
      void (async()=>{
        try{
          const response=await pagesFetch(sitesOrigin+'/api/inventory/'+item.id+'/photo',{signal:request.signal});
          if(!response.ok)throw Error();
          const blob=await response.blob();
          if(request.signal.aborted||!photoStatus.isConnected)return;
          detailPhotoUrl=URL.createObjectURL(blob);
          image.src=detailPhotoUrl;
          photoStatus.replaceWith(image);
        }catch{
          if(!request.signal.aborted)photoStatus.textContent='写真を読み込めませんでした。';
        }
      })();
    }
    const locations=stockLocationLines(item);
    if (locations.length) {
      const breakdown=document.createElement('p');
      breakdown.className='inventory-quantity-counts';
      breakdown.textContent=['収納場所別の在庫',...locations].join('\n');
      body.append(breakdown);
    }
    if(item.changed_on||item.last_take_name){
      const change=document.createElement('p');
      change.className='inventory-quantity-counts';
      change.textContent=[
        item.changed_on?'変更日：'+displayDate(item.changed_on):'',
        manage&&item.last_take_name?'最新の持ち出し者名：'+item.last_take_name:''
      ].filter(Boolean).join('\n');
      body.append(change);
    }
    if (manage && item.registrar) {
      const registrar=document.createElement('p');
      registrar.textContent='登録者名：'+item.registrar;
      body.append(registrar);
    }
    renderTags(item,body);
    if (item.description) {
      const description = document.createElement('p');
      description.className='inventory-description';
      description.textContent=item.description;
      body.append(description);
    }
    byId('inventoryDetailChange').onclick=()=>{
      detailDialog.close();
      openLocation(item);
    };
    if (manage) {
      byId('inventoryDetailEdit').onclick=()=>{detailDialog.close();openEditor(item);};
      byId('inventoryDetailRemove').onclick=async()=>{
        if (busy || !confirm(item.name+'を削除しますか？')) return;
        busy=true;
        try {
          await api('inventory/'+item.id,'DELETE');
          if (detailDialog.open) detailDialog.close();
          await refresh('削除しました。');
        } catch(error) {
          if (detailDialog.open) byId('inventoryDetailStatus').textContent=error.message;
          else announce(error.message);
        } finally { busy=false; }
      };
    }
    byId('inventoryDetailStatus').textContent='';
    detailDialog.showModal();
  }
  function draw(){
    if (!items) return;
    const {query,category,tag,where} = conditions;
    const words = normalize(query).split(/\s+/).filter(Boolean);
    const filtered = items.filter(item=>{
      const matchesCategory = category==='equipment'
        ? !item.high_value && !item.donated && !item.gear
        : !category || Boolean(item[category]);
      const text = normalize([item.name,item.description,item.tags || ''].join(' '));
      const places=[item.location,...stockLocations(item).map(([place])=>place)].filter(Boolean);
      const matchesWhere=!where || (where==='other'?places.some(place=>!storagePlaces.includes(place)):places.includes(where.replace(/^place:/,'')));
      const matchesState=!conditions.state || (item.location_status || 'unknown')===conditions.state;
      return matchesCategory && matchesWhere && matchesState && (!tag || tagsOf(item).includes(tag)) && words.every(word=>text.includes(word));
    });
    summary.hidden=!(query || category || tag || where);
    summary.textContent=[categories[category],query,tag && 'タグ '+tag,conditions.state && [...byId('inventoryStateFilter').options].find(option=>option.value===conditions.state)?.text,where && [...whereFilter.options].find(option=>option.value===where)?.text,filtered.length+'件'].filter(Boolean).join('　');
    rows.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement('p');
      empty.textContent=items.length?'条件に一致する物品はありません。':'登録されている物品はありません。';
      rows.append(empty);
      return;
    }
    for (const item of filtered) {
      const card = document.createElement('article');
      card.className='ops-card inventory-item';
      const itemButton = document.createElement('button');
      itemButton.type='button';
      itemButton.className='inventory-item-summary';
      itemButton.setAttribute('aria-haspopup','dialog');
      itemButton.onclick=()=>openDetails(item);
      const title = document.createElement('strong');
      title.textContent=item.name;
      const place = document.createElement('span');
      place.className='inventory-location';
      place.textContent='場所：'+(item.location || '未登録');
      const tagLine = document.createElement('span');
      tagLine.className='inventory-item-tags';
      tagLine.innerHTML=lineIcon('procedures');
      renderTags(item,tagLine);
      const stock = document.createElement('span');
      stock.className='inventory-stock';
      stock.textContent=stockText(item);
      itemButton.append(title,place,tagLine,stock);
      const change = document.createElement('button');
      change.type='button';
      change.className='secondary inventory-item-change';
      change.textContent='変更';
      change.setAttribute('aria-label',item.name+'の状態を変更');
      change.setAttribute('aria-haspopup','dialog');
      change.onclick=()=>openLocation(item);
      card.append(itemButton,change);
      rows.append(card);
    }
  }
  function populateInventory(result){
      items=result;
      const tags=[...new Set(items.flatMap(tagsOf))].sort((a,b)=>a.localeCompare(b,'ja'));
      tagOptions?.replaceChildren();
      for (const tag of manage?tags:[]) {
        const button = document.createElement('button');
        button.type='button';
        button.className='secondary';
        button.textContent=tag;
        button.onclick=()=>{
          const entered = tagInput.value.split(/[,、，]/).map(value=>value.trim()).filter(Boolean);
          if (entered.includes(tag)) return;
          const next = [...entered,tag].join('、');
          if (next.length <= tagInput.maxLength) tagInput.value=next;
          else editStatus.textContent='タグは200字以内で入力してください。';
        };
        tagOptions.append(button);
      }
      const filterTags=conditions.tag && !tags.includes(conditions.tag)?[conditions.tag,...tags]:tags;
      tagFilter.replaceChildren(new Option('すべてのタグ',''),...filterTags.map(tag=>new Option(tag,tag)));
      const customPlaces=[...new Set(items.flatMap(item=>[item.location,...stockLocations(item).map(([place])=>place)]))].filter(place=>place && !storagePlaces.includes(place));
      whereFilter.querySelectorAll('[data-custom]').forEach(option=>option.remove());
      for(const place of customPlaces.sort((a,b)=>a.localeCompare(b,'ja'))){
        const option=new Option(place,'place:'+place);
        option.dataset.custom='';
        whereFilter.add(option);
      }
      draw();
  }
  async function refresh(message=''){
    const previous=items===null&&!manage?recentPageData('inventory'):undefined;
    const finish=previous?null:timeStatus(status,'情報を取得中…');
    if(previous)populateInventory(previous);
    try {
      const result=manage||message?await api('inventory'):await readPageData('inventory');
      if(JSON.stringify(previous)!==JSON.stringify(result))populateInventory(result);
      announce(message,Boolean(message));
    } catch(error) {
      announce([message,error.message].filter(Boolean).join(' '));
    }finally{finish?.();}
  }
  byId('inventoryOpenSearch').onclick=()=>{
    search.value=conditions.query;
    filter.value=conditions.category;
    tagFilter.value=conditions.tag;
    whereFilter.value=conditions.where;
    byId('inventoryStateFilter').value=conditions.state || '';
    searchDialog.showModal();
  };
  byId('inventoryCloseSearch').onclick=()=>searchDialog.close();
  byId('inventoryClearSearch').onclick=()=>searchForm.reset();
  searchForm.onsubmit=event=>{
    event.preventDefault();
    conditions={query:search.value.trim(),category:filter.value,tag:tagFilter.value,where:whereFilter.value,state:byId('inventoryStateFilter').value};
    searchDialog.close();
    draw();
  };
  byId('inventoryCloseDetail').onclick=()=>detailDialog.close();
  function openLocation(item){
    if (busy) return;
    changing = item.id;
    locationStatus.textContent='';
    locationForm.reset();
    photoSelection.textContent='写真が選択されていません。';
    changeDate.value=jstDay(new Date());
    prepareChange(item);
    locationDialog.showModal();
  }
  function updateLocationInputs(){
    const taking=operation.value==='take';
    const fields=[
      ['inventoryStorageChoices',storagePreset,!taking],
      ['inventoryLocationCustom',locationPlace,!taking&&storagePreset.value==='other'],
      ['inventoryDestinationField',destination,taking],
      ['inventoryStockSourceField',stockSource,taking],
      ['inventoryHolderField',holder,taking]
    ];
    for(const [container,input,visible] of fields){
      byId(container).hidden=!visible;
      input.disabled=!visible;
      input.required=visible&&input!==destination&&input!==stockSource;
    }
    byId('inventoryQuantityField').hidden=false;
    quantityAmount.required=true;
    quantityAmount.min='1';
    byId('inventoryChangePhotoLabel').textContent=taking?'写真（任意）':'写真（必須）';
  }
  operation.onchange=updateLocationInputs;
  storagePreset.onchange=updateLocationInputs;
  byId('inventoryCloseLocation').onclick=()=>locationDialog.close();
  locationDialog.oncancel=event=>{if (busy) event.preventDefault();};
  locationForm.onsubmit=async event=>{
    event.preventDefault();
    if (busy) return;
    const item = items.find(item=>item.id===changing);
    const taking=operation.value==='take';
    const storagePlace=inventoryPlaceValue(storagePreset,locationPlace);
    if (!item || (!taking && !storagePlace) || (taking && stockSource.selectedIndex<0)) {
      locationStatus.textContent=taking?'持ち出せる在庫がありません。':'収納場所を入力してください。';
      return;
    }
    const file=libraryPhoto.files[0];
    if (!taking && !file) {
      locationStatus.textContent='収納時の写真を選んでください。';
      byId('inventoryChoosePhoto').focus();
      return;
    }
    const headers={
      'x-inventory-change-date':changeDate.value,
      'x-inventory-location-revision':String(item.location_revision),
      'x-inventory-operation':operation.value,
      'x-inventory-amount':quantityAmount.value,
      'x-inventory-stock-place':encodeURIComponent(taking?stockSource.value:storagePlace)
    };
    if(taking)headers['x-inventory-destination']=encodeURIComponent(destination.value.trim());
    if(!holder.disabled)headers['x-inventory-holder']=encodeURIComponent(holder.value.trim());
    busy=true;
    const controls=[...locationForm.elements];
    controls.forEach(control=>control.disabled=true);
    locationStatus.textContent='保存中…';
    try {
      const body=file?await prepareInventoryPhoto(file):null;
      const response=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/inventory/'+item.id+'/quantity',{method:'PUT',headers,body});
      if (response.status===409) {
        await refresh();
        const current = items.find(current=>current.id===changing);
        if (current) prepareChange(current);
        else {
          locationDialog.close();
          announce('物品が見つかりませんでした。');
          return;
        }
      }
      if (!response.ok) throw new Error((await response.json()).error || '保存できませんでした。');
      locationDialog.close();
      await refresh(taking?'持ち出しを記録しました。':'収納を記録しました。');
    } catch(error) { locationStatus.textContent=error.message; }
    finally { busy=false; controls.forEach(control=>control.disabled=false); updateLocationInputs(); }
  };
  if (manage) {
    byId('inventoryInitialPreset').onchange=updateInitialPlace;
    byId('inventoryAdd').onclick=()=>openEditor();
    byId('inventoryCancel').onclick=()=>editDialog.close();
    editDialog.oncancel=event=>{if (busy) event.preventDefault();};
    form.onsubmit=async event=>{
      event.preventDefault();
      if (busy) return;
      const name=byId('inventoryName').value.trim();
      if (!name) {
        editStatus.textContent='物品名を入力してください。';
        byId('inventoryName').focus();
        return;
      }
      const headers={
        'x-inventory-name':encodeURIComponent(name),
        ...(!editing ? {
          'x-inventory-location':encodeURIComponent(inventoryPlaceValue(byId('inventoryInitialPreset'),byId('inventoryInitialPlace'))),
          'x-inventory-stock':byId('inventoryInitialStock').value
        } : {}),
        'x-inventory-gear':byId('inventoryGear').checked?'1':'0',
        'x-inventory-registrar':encodeURIComponent(byId('inventoryRegistrar').value),
        'x-inventory-description':encodeURIComponent(byId('inventoryMemo').value),
        'x-inventory-tags':encodeURIComponent(byId('inventoryTags').value),
        'x-inventory-high-value':byId('inventoryHighValue').checked?'1':'0',
        'x-inventory-donated':byId('inventoryDonated').checked?'1':'0'
      };
      busy=true;
      const controls=[...form.elements];
      controls.forEach(control=>control.disabled=true);
      editStatus.textContent='保存中…';
      try {
        const file=!editing && byId('inventoryInitialPhoto').files[0];
        const body=file?await prepareInventoryPhoto(file):null;
        const response=await pagesFetch('https://cit-tenmon-service-gateway.rt-earth616.chatgpt.site/api/inventory'+(editing?'/'+editing:''),{method:editing?'PUT':'POST',headers,body});
        if (!response.ok) throw new Error((await response.json()).error || '保存できませんでした。');
        editDialog.close();
        conditions={query:'',category:'',tag:'',where:''};
        await refresh('保存しました。');
      } catch(error) { editStatus.textContent=error.message; }
      finally { busy=false; controls.forEach(control=>control.disabled=false); }
    };
  }
  status.textContent='読み込み中…';
  refresh();
}

const recordWorlds=[
  ['太陽',0,'sun'],['水星',0.39,'mercury'],['金星',0.72,'venus'],['地球',1,'earth'],
  ['火星',1.52,'mars'],['ケレス',2.8,'ceres','準惑星'],['木星',5.2,'jupiter'],['土星',9.54,'saturn'],
  ['天王星',19.2,'uranus'],['海王星',30.06,'neptune'],
  ['冥王星',39,'pluto','準惑星'],['ハウメア',43,'haumea','準惑星'],
  ['アロコス',44.2,'arrokoth','太陽系外縁天体'],['マケマケ',46,'makemake','準惑星'],
  ['外縁の目安',55,'kuiper-edge'],['エリス',68,'eris','準惑星']
];
function recordsAdminPanel(){
  return `<section class="ops-card">
    <div class="ops-toolbar"><h2>登録済みの記録</h2><button id="recordOpen" type="button" class="primary" aria-haspopup="dialog">記録を登録</button></div>
    <div class="feature-links"><a href="/HERCULES/records" class="admin-link">年表を見る</a></div>
    <p id="recordListStatus" role="status"></p><div id="recordEditList"></div>
  </section><dialog id="recordDialog" class="ops-card edit-dialog records-edit-dialog" aria-labelledby="recordFormTitle"><h2 id="recordFormTitle">記録を登録</h2>
    <form id="recordForm">
      ${field('recordDate','日付','date','required autofocus')}
      ${field('recordCategory','分類','text','required maxlength="30" placeholder="観測会、研究発表など"')}
      ${field('recordTitle','タイトル','text','required maxlength="100"')}
      <div class="field"><label for="recordDetails">内容（任意）</label><textarea id="recordDetails" maxlength="1500"></textarea></div>
      <div class="field"><label for="recordActivityType">イベント種別（任意）</label><select id="recordActivityType">
        <option value="">未選択</option><option value="課外活動">課外活動</option><option value="対外活動">対外活動</option>
      </select></div>
      <div class="feature-links"><button class="primary" type="submit">保存</button><button id="recordCancel" type="button" class="secondary">キャンセル</button></div>
    </form><p id="recordStatus" role="status"></p>
  </dialog>`;
}
function initRecordsAdmin(){
  const get=id=>document.getElementById(id);
  const form=get('recordForm'), status=get('recordStatus'), list=get('recordEditList'), cancel=get('recordCancel');
  const date=get('recordDate'), category=get('recordCategory'), title=get('recordTitle'), details=get('recordDetails');
  const submit=form.querySelector('[type="submit"]');
  const dialog=get('recordDialog'), listStatus=get('recordListStatus'), activityType=get('recordActivityType');
  let editing=null;
  function reset(){
    editing=null;
    form.reset();
    date.value=jstDay(new Date());
    get('recordFormTitle').textContent='記録を登録';
    status.textContent='';
  }
  async function refresh(){
    const records=await api('records');
    list.innerHTML=records.length?records.map(record=>`<p><button class="secondary" type="button" data-record-id="${record.id}">編集</button> <button class="secondary" type="button" data-delete-record="${record.id}">削除</button> ${esc(displayDate(record.record_date))}　${esc(record.title)}</p>`).join(''):'<p>登録された記録はありません。</p>';
    for(const button of list.querySelectorAll('[data-delete-record]')){
      button.onclick=async()=>{
        const record=records.find(item=>item.id===Number(button.dataset.deleteRecord));
        if (!record || button.disabled || !confirm('「'+record.title+'」を削除しますか？')) return;
        const row=button.closest('p');
        for(const control of row.querySelectorAll('button')) control.disabled=true;
        try {
          await api('records/'+record.id,'DELETE');
          row.remove();
          if (!list.querySelector('[data-record-id]')) list.textContent='登録された記録はありません。';
          showStatus(listStatus,'「'+record.title+'」を削除しました。');
        } catch(error) {
          listStatus.textContent=error.message;
          for(const control of row.querySelectorAll('button')) control.disabled=false;
        }
      };
    }
    for(const button of list.querySelectorAll('[data-record-id]')){
      button.onclick=()=>{
        const record=records.find(record=>record.id===Number(button.dataset.recordId));
        if (submit.disabled || !record) return;
        editing=record.id;
        date.value=record.record_date;
        category.value=record.category;
        title.value=record.title;
        details.value=record.details;
        activityType.value=record.activity_type || '';
        get('recordFormTitle').textContent='記録を編集';
        status.textContent='';
        dialog.showModal();
        title.focus();
      };
    }
  }
  get('recordOpen').onclick=()=>{reset();dialog.showModal();};
  cancel.onclick=()=>dialog.close();
  dialog.oncancel=event=>{if (submit.disabled) event.preventDefault();};
  form.onsubmit=async event=>{
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled=true;
    cancel.disabled=true;
    try {
      await api(editing?'records/'+editing:'records',editing?'PUT':'POST',{date:date.value,category:category.value,title:title.value,details:details.value,activityType:activityType.value});
      dialog.close();
      showStatus(listStatus,'保存しました。');
      try { await refresh(); }
      catch { listStatus.textContent='保存しました。一覧を更新するにはページを再読み込みしてください。'; }
    } catch(error) { status.textContent=error.message; }
    finally { submit.disabled=false;cancel.disabled=false; }
  };
  reset();
  refresh().catch(error=>{listStatus.textContent=error.message;});
}
function recordTimeline(records){
  const entries=records.map(record=>`<li class="record-row">
    <time datetime="${esc(record.record_date)}">${esc(displayDate(record.record_date))}</time>
    <span class="record-category">${esc(record.category)}</span>
    <div class="record-copy"><h3>${esc(record.title)}</h3>${record.activity_type?`<p class="record-activity-type">${esc(record.activity_type)}</p>`:''}${record.details?`<p>${esc(record.details)}</p>`:''}</div>
  </li>`).join('');
  const planetBands=recordWorlds.map(([name,distance,style,type],index)=>{
    const gap=index?distance-recordWorlds[index-1][1]:0;
    const isEdge=style==='kuiper-edge';
    return `<div class="record-band${isEdge?' record-kuiper-edge':''}" style="--orbit-gap:${Math.round(gap*26)}px">
      <div class="record-orbit">${isEdge?'':`<span class="record-planet record-${style}" aria-hidden="true"></span>`}<span>${name}</span><span class="record-au">${distance} au</span>${type?`<span class="record-object-type">${type}</span>`:''}</div>
    </div>`;
  });
  const beltStart=recordWorlds.findIndex(([, ,style])=>style==='pluto');
  const beltEnd=recordWorlds.findIndex(([, ,style])=>style==='kuiper-edge')+1;
  const planets=planetBands.slice(0,beltStart).join('')+
    `<section class="record-kuiper" aria-labelledby="recordKuiperTitle"><h2 class="record-kuiper-title" id="recordKuiperTitle">カイパーベルト<small>約30〜55 au</small></h2>${planetBands.slice(beltStart,beltEnd).join('')}</section>`+
    planetBands.slice(beltEnd).join('');
  return `<ol class="record-entries" aria-label="新しい順の記録">${entries}</ol><aside class="record-planets" aria-label="太陽系">${planets}</aside>`;
}
const externalServiceGroups=[
  ['天文研究部　公式ＳＮＳ',[
    ['天文研究部 X（@Cittenmon）','https://x.com/Cittenmon'],
    ['天文研究部 Instagram（@cit.tenmon207）','https://www.instagram.com/cit.tenmon207/']
  ]],
  ['大学・学生団体',[
    ['千葉工業大学','https://chibatech.ac.jp/'],
    ['千葉工業大学 惑星探査研究センター（PERC）','https://www.perc.it-chiba.ac.jp/'],
    ['千葉工業大学 天文学研究センター（ARC）','https://www.arc.chibatech.ac.jp/'],
    ['千葉工業大学 学友会執行委員会','https://cit-gakuyu.com/'],
    ['千葉工業大学 文化会','https://sites.google.com/view/citbunka/%E3%83%9B%E3%83%BC%E3%83%A0'],
    ['千葉工業大学 クラブ・大学祭','https://chibatech.ac.jp/about/support/extra_activities/']
  ]],
  ['宇宙・天文ニュース',[
    ['アストロアーツ','https://www.astroarts.jp/'],
    ['国立天文台ニュース','https://www.nao.ac.jp/news/']
  ]],
  ['宇宙・研究機関',[
    ['JAXA　宇宙航空研究開発機構','https://www.jaxa.jp/','日本'],
    ['JAXA（ISAS）　宇宙航空研究開発機構 宇宙科学研究所','https://www.isas.jaxa.jp/','日本'],
    ['NAOJ　国立天文台','https://www.nao.ac.jp/','日本'],
    ['NICT　情報通信研究機構','https://www.nict.go.jp/','日本'],
    ['産総研　産業技術総合研究所','https://www.aist.go.jp/','日本'],
    ['NASA　アメリカ航空宇宙局','https://www.nasa.gov/','アメリカ合衆国'],
    ['ESA　欧州宇宙機関','https://www.esa.int/','欧州（加盟国による国際機関）'],
    ['ISRO　インド宇宙研究機関','https://www.isro.gov.in/','インド'],
    ['Roscosmos　宇宙活動国営企業ロスコスモス','https://www.roscosmos.ru/','ロシア'],
    ['DLR　ドイツ航空宇宙センター','https://www.dlr.de/en','ドイツ'],
    ['CSA　カナダ宇宙庁','https://www.asc-csa.gc.ca/eng/','カナダ'],
    ['ispace　株式会社ispace','https://www.ispace-inc.com/ja/company-jp/','日本'],
    ['国土交通省 宇宙庁（2028年 予定）',null,'日本'],
    ['CNSA　中国国家航天局',null,'中国']
  ]],
  ['天文学の学会',[
    ['日本惑星科学会','https://www.wakusei.jp/'],
    ['日本天文学会','https://www.asj.or.jp/jp/'],
    ['日本地球惑星科学連合（JpGU）','https://www.jpgu.org/'],
    ['国際天文学連合（IAU）','https://www.iau.org/about'],
    ['アメリカ天文学会（AAS）','https://aas.org/about-aas'],
    ['英国王立天文学会（RAS）','https://ras.ac.uk/royal-astronomical-society'],
    ['ヨーロッパ天文学会（EAS）','https://eas.unige.ch/']
  ]],
  ['天文の資格・検定',[
    ['天文宇宙検定　公式サイト','https://www.astro-test.org/'],
    ['星のソムリエ®　星野村講座','https://www.hoshinofurusato.jp/sommelier/']
  ]],
  ['論文・研究資料',[
    ['arXiv　天体物理学','https://arxiv.org/archive/astro-ph'],
    ['NASA SciX　文献検索','https://scixplorer.org/'],
    ['J-STAGE','https://www.jstage.jst.go.jp/browse/-char/ja']
  ]]
];
function renderExternalServices(){
  document.title='外部リンク | ヘラクレス';
  document.getElementById('app').innerHTML=`<div class="shell">${siteHeader()}<section class="chat-wrap guide-layout"><h1>外部リンク</h1>
    <div class="feature-stack">${externalServiceGroups.map(([category,links])=>`<details class="guide-section external-service">
      <summary>${esc(category)}</summary>
      <ul class="external-service-links">${links.map(([title,url,region])=>{
        const text=esc(title)+(region?'（'+esc(region)+'）':'');
        return `<li>${url?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text}</a>`:`<span>${text}</span>`}</li>`;
      }).join('')}</ul>
    </details>`).join('')}</div></section></div>`;
}
async function renderRecords(){
  document.title='実績・記録 | ヘラクレス';
  document.getElementById('app').innerHTML=`<div class="shell">${siteHeader()}<main class="records-space">
    <header class="records-heading"><p>千葉工業大学 文化会 天文研究部</p><h1>実績・記録</h1></header>
    <p id="recordsStatus" role="status">記録を読み込み中…</p><div class="records-track" id="recordsTrack"></div>
  </main></div>`;
  const status=document.getElementById('recordsStatus');
  const track=document.getElementById('recordsTrack');
  const paint=records=>{
    status.textContent=records.length?'':'登録された記録はありません。';
    track.innerHTML=recordTimeline(records);
  };
  const previous=recentPageData('records');
  if(Array.isArray(previous))paint(previous);
  try {
    const records=await readPageData('records');
    if(status.isConnected&&JSON.stringify(previous)!==JSON.stringify(records))paint(records);
  } catch(error) {
    if(status.isConnected&&!Array.isArray(previous))status.textContent=error.message;
  }
}

async function sendFeedback(event){
  event.preventDefault();
  const submit=event.currentTarget.querySelector('button[type=submit]');
  if(submit.disabled)return;
  const status=document.getElementById('feedbackStatus');
  const input=document.getElementById('feedbackMessage');
  const original=input.value;
  const category=document.getElementById('feedbackCategory').value;
  submit.disabled=true;
  const finish=timeStatus(status,'送信中…');
  try{
    const response=await pagesFetch(sitesOrigin+'/api/feedback',{
      method:'POST',body:new URLSearchParams({category,message:original.trim()})
    });
    if(!response.ok){
      const result=await response.json().catch(()=>null);
      throw Error(result?.error||'送信できませんでした。');
    }
    if(input.value===original)input.value='';
    showStatus(status,'送信しました。ありがとうございます。（'+finish()+'）');
  }catch(error){status.textContent=error.message+'（'+finish()+'）';}
  finally{submit.disabled=false;}
}
async function renderFeedback(){document.title='意見箱 | ヘラクレス';document.getElementById('app').innerHTML=`<div class="shell">${siteHeader()}<main class="chat-wrap"><section class="feedback"><h1>意見箱</h1><p class="hint">ページへの要望や気づいた点を匿名で送れます。個人情報は入力しないでください。</p><form id="feedbackForm"><div class="field"><label for="feedbackCategory">カテゴリー</label><select id="feedbackCategory"><option>改善の提案</option><option>不具合の報告</option><option>掲載情報の修正</option><option>その他</option></select></div><div class="field"><span id="feedbackMessageHeading">意見内容（1,000字以内）</span><textarea id="feedbackMessage" aria-labelledby="feedbackMessageHeading" maxlength="1000" required></textarea></div><button class="primary" type="submit">意見を送る</button><span id="feedbackStatus" class="hint" aria-live="polite"></span></form></section></main></div>`;document.getElementById('feedbackForm').onsubmit=sendFeedback;
}
let nickname='';
document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-action]');
  if(!button)return;
  const action=button.dataset.action;
  if(action==='close-modal'){closeModal();return}
  if(action==='quiz-info'){openQuizInfo();return}
  if(action==='reload'){location.reload();return}
  const id=Number(button.dataset.record);
  if(!Number.isSafeInteger(id)||id<0)return;
  const handlers={editEvent,deleteCountdown,editProcedure,deleteProcedure,deleteFeedback,viewFeedback};
  if(Object.hasOwn(handlers,action))handlers[action](id,button);
});
document.addEventListener('change',event=>{
  const input=event.target.closest('input[data-pin-event]');
  if(input)pinCountdown(Number(input.dataset.pinEvent),input.checked);
});
function launchAtlas(){
  document.title='3D太陽系シミュレーター | ヘラクレス';
  const frame=document.createElement('iframe');
  frame.className='atlas-application';
  frame.title='3D太陽系シミュレーター ATLAS';
  frame.src=atlasLaunchUrl;
  frame.allowFullscreen=true;
  document.getElementById('app').replaceChildren(frame);
}
const publicRoutes=new Map([
  ['/',renderHome],['/calendar',renderCalendar],['/members',renderMembers],['/procedures',renderProcedures],
  ['/university',renderUniversity],['/inventory',renderInventory],['/space-quiz',renderQuiz],['/atlas',launchAtlas],['/records',renderRecords],['/guide',()=>renderGuide('/guide')],
  ['/photos',renderPhotos],['/faq',renderFaq],['/ikenbako',renderFeedback],['/external-services',renderExternalServices]
]);
function publicPath(path){
  const prefix='/HERCULES';
  if(path!==prefix&&!path.startsWith(prefix+'/'))return '';
  return path.slice(prefix.length).replace(/\/$/,'')||'/';
}
function openPublicRoute(path,focus=true){
  disposeCalendarViewer?.();
  closeModal();
  document.getElementById('editor')?.close();
  document.getElementById('siteMenu')?.close();
  void publicRoutes.get(path)();
  refreshAnnouncementBadge();
  if(!focus)return;
  if(!location.hash)window.scrollTo(0,0);
  const heading=document.querySelector('#app h1');
  heading?.setAttribute('tabindex','-1');
  heading?.focus({preventScroll:true});
}
async function renderHome(){
  document.title='ヘラクレス';
  const started=Date.now();
  const previous=recentPageData('home');
  if(!settingsUpdated&&previous?.settings)data={...data,...previous.settings};
  if(Array.isArray(previous?.countdowns))countdowns=previous.countdowns;
  render();
  initBusTimetable();
  const shell=document.getElementById('app').firstElementChild;
  updateAnnouncementBadge();
  const homeRequest=readPageData('home');
  const savedNews=recentPageData('news');
  if(Array.isArray(savedNews))news=savedNews;
  if(news.length)drawNews(false);
  requestAnimationFrame(()=>{
    if(!shell.isConnected)return;
    void loadNews();
    void weather();
  });
  const loaded=await (async()=>{
    try {
      const snapshot=await homeRequest;
      if(Array.isArray(snapshot.countdowns))countdowns=snapshot.countdowns;
      if(snapshot.settings){
        data={...data,...snapshot.settings};
        settingsUpdated=Date.now();
        if(!Array.isArray(snapshot.countdowns))void loadCountdowns().then(()=>{if(shell.isConnected)updateHomeDetails();});
        return true;
      }
    }catch{}
    const [settingsLoaded]=await Promise.all([loadSettings(),loadCountdowns()]);
    return settingsLoaded;
  })();
  if(!shell.isConnected||!document.getElementById('homeMeeting'))return;
  updateHomeDetails();
  updateAnnouncementBadge();
  if(new URLSearchParams(location.search).get('notice')==='announcement')void openAnnouncement('system');
  if(isWebApp()&&loaded)saveObservation();
  if(new URLSearchParams(location.search).get('notice')==='meeting'){
    if(loaded)void show('meeting',started);
    else if(isWebApp())renderOfflineMeeting();
  }
}
function initializePage(){
  if(document.documentElement.hasAttribute('data-meeting-offline')){renderOfflineMeeting();return;}
  const path=pagePath().replace(/\/$/,'')||'/';
  const section=path.slice(7);
  if(path==='/admin'||(path.startsWith('/admin/')&&Object.hasOwn(adminPages,section))){admin(path==='/admin'?'':section);return;}
  if(publicRoutes.has(path)){
    history.replaceState({herculesPublic:true},'');
    openPublicRoute(path,false);
    return;
  }
  if(path==='/planet-calendar')renderPlanetCalendar();
  else if(path==='/guide/home-screen'||(path.startsWith('/guide/home-screen/')&&
    [guideDevices,homeScreenGuides].some(guides=>Object.hasOwn(guides,path.slice('/guide/home-screen/'.length)))))renderGuide(path);
  else void renderHome();
}
initializePage();
refreshAnnouncementBadge();
setInterval(()=>{
  if(document.getElementById('countRows')){
    if(countdowns.some(event=>Boolean(event.expired)!==eventExpired(event)))loadCountdowns().then(drawCountdownAdmin);
  }else if(!document.getElementById('login')&&countdowns.some(eventExpired)){
    if(countdowns.some(event=>String(event.id)===document.getElementById('modal').dataset.eventId&&eventExpired(event)))closeModal();
    countdowns=countdowns.filter(event=>!eventExpired(event));
    if(document.getElementById('homeEvents'))updateHomeDetails();
  }
  const year=document.getElementById('herculesYear');
  if(year)year.textContent=currentJstYear();
  document.querySelectorAll('[data-meeting-date]').forEach(node=>{node.textContent=meetingDisplay()});
  document.querySelectorAll('[data-meeting-status]').forEach(node=>{node.innerHTML=meetingBadge()});
  const holiday=meetingSchedule().holiday;
  document.querySelectorAll('[data-meeting-published]').forEach(node=>{node.hidden=holiday});
  document.querySelectorAll('[data-meeting-location]').forEach(node=>{node.textContent=meetingLocation()||'—';if(node.hasAttribute('data-hide-when-paused'))node.hidden=holiday;});
  document.querySelectorAll('[data-meeting-notes]').forEach(node=>{
    const preview=node.hasAttribute('data-hide-when-paused');
    node.textContent=meetingNotes()||(preview?'':'—');
    if(preview)node.hidden=!meetingNotes();
  });
},30000);
if(!document.documentElement.hasAttribute('data-meeting-offline')){
  const registerShell=()=>void webAppWorker().catch(()=>{});
  if(isWebApp())registerShell();
  else window.addEventListener('load',registerShell,{once:true});
}
const menuPageApis={'/HERCULES/members':'members','/HERCULES/procedures':'procedures',
  '/HERCULES/inventory':'inventory','/HERCULES/space-quiz':'space-quiz','/HERCULES/records':'records',
  '/HERCULES/calendar':'calendar','/HERCULES':'home','/HERCULES/faq':'faq','/HERCULES/university':'university'};
function warmMenuLink(link){
  if(!link?.isConnected||isAdminPage())return;
  const pathname=new URL(link.href).pathname.replace(/\/$/,'');
  if(pathname==='/HERCULES/photos')void firstGalleryPage().result.catch(()=>{});
  if(pathname==='/HERCULES/space-quiz'&&!recentPageData('space-quiz'))void loadBaseQuiz().catch(()=>{});
  const path=menuPageApis[pathname];
  if(path==='calendar'){
    void readCalendar().then(({file})=>{if(file?.mimeType==='application/pdf')preloadCalendarPdf();}).catch(()=>{});
    return;
  }
  if(path&&!recentPageData(path))void readPageData(path).catch(()=>{});
}
function prefetchMenuPage(event){
  warmMenuLink(event.target.closest('.menu-drawer a[href]'));
}
let menuHoverTimer,menuHoverLink;
document.addEventListener('pointerover',event=>{
  if(event.pointerType!=='mouse'||navigator.connection?.saveData)return;
  const link=event.target.closest('.menu-drawer a[href]');
  if(!link||link===menuHoverLink)return;
  clearTimeout(menuHoverTimer);
  menuHoverLink=link;
  const path=menuPageApis[new URL(link.href).pathname.replace(/\/$/,'')];
  if(['home','members','procedures','inventory','space-quiz','calendar','faq','university'].includes(path)){
    menuHoverTimer=setTimeout(()=>warmMenuLink(link),100);
  }
},{passive:true});
document.addEventListener('pointerout',event=>{
  if(!menuHoverLink||!menuHoverLink.contains(event.target)||menuHoverLink.contains(event.relatedTarget))return;
  clearTimeout(menuHoverTimer);
  menuHoverLink=null;
},{passive:true});
document.addEventListener('pointerdown',event=>{
  prefetchMenuPage(event);
  const link=event.target.closest('.ops-nav a');
  const token=link&&currentAdminToken();
  if(token&&token===verifiedAdminToken)preloadAdmin(publicPath(new URL(link.href).pathname).slice(7),token);
},{passive:true});
document.addEventListener('focusin',prefetchMenuPage);
document.addEventListener('pointerdown',event=>{
  if(event.target.closest('[data-open-announcement]'))void loadAnnouncements();
},{passive:true});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return;
  refreshAnnouncementBadge();
  refreshHeaderClock();
  void refreshClubNotices();
  if(document.getElementById('unreadNoticeCount'))void noticeCount('count-notices');
});
standaloneMode.addEventListener('change',()=>{
  const path=pagePath().replace(/\/$/,'');
  if(path==='/guide'||path.startsWith('/guide/home-screen'))renderGuide(path);
  if(isWebApp())void webAppWorker().catch(()=>{});
});
