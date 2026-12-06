import {forum} from './forum.js';

const main = document.querySelector('main');
const site = 'https://syamprasad7798-droid.github.io/tgbf-website/';
const tabs = [
  ['home','Home','M3 11l9-8 9 8v10h-6v-7H9v7H3z'],
  ['committees','Committees','M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z'],
  ['events','Events','M3 6h18v15H3z M3 11h18 M7 3v6 M17 3v6'],
  ['membership','Membership','M2 5h20v15H2z M2 10h20 M6 15h5']
];
const slug = name => name.toLowerCase().replaceAll('&','and').replace(/[^a-z0-9]+/g,'-');
const committeeLink = item => '#committees/'+slug(item.name);
const committees = [...forum.committees].sort((a,b)=>a.name.localeCompare(b.name));
const list = items => '<ul>'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>';
const row = (href,title,detail='') => `<a class="row" href="${href}"><div><b>${title}</b><span>${detail}</span></div><i aria-hidden="true">›</i></a>`;
const rows = items => '<div class="rows">'+items.join('')+'</div>';

document.querySelector('nav').innerHTML = tabs.map(([id,label,path])=>
  `<a href="#${id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>${label}</a>`).join('');

function home() {
  return `<section class="hero"><h1>Telugu Global Business Forum</h1><p>Fostering entrepreneurship. Building businesses. Connecting entrepreneurs.</p><a class="button" href="#membership">Explore membership</a></section>
  <h2>Committee spotlight</h2><a class="feature" href="#committees/women-in-business"><div><h3>Women in Business</h3><p>Find support and connections to start or grow a business.</p></div><img src="./assets/women-entrepreneurs-discussion.webp" alt="Women discussing business around a table"></a>
  <h2>Explore the forum</h2>${rows([row('#committees','Committee directory',committees.length+' committees'),row('#committees/retail-and-local-services','Retail & Local Services','Shops, studios and local services'),row('#events','Annual Summit','Explore the proposed gathering')])}
  <h2>Our vision</h2><p>${forum.vision}</p><details><summary>Our mission</summary>${list(forum.mission)}</details>
  <details><summary>Install this app</summary><p>On iPhone, open this page in Safari, tap Share and choose Add to Home Screen. On Android, open the browser menu and choose Install app or Add to Home screen.</p></details>`;
}
function directory() {
  return '<h1>Committees</h1><label class="search">Search committees<input type="search" placeholder="Name or area of interest" id="search"></label><div id="results"></div>';
}
function filterDirectory(value) {
  const term=value.trim().toLowerCase();
  const matches=committees.filter(k=>[k.name,k.remit,k.profile.people].join(' ').toLowerCase().includes(term));
  document.querySelector('#results').innerHTML=matches.length?rows(matches.map(k=>row(committeeLink(k),k.name,k.remit))):'<p>No matching committees. Try a different name or interest.</p>';
}
function profile(k) {
  return `<a class="back" href="#committees">‹ All committees</a><h1>${k.name}</h1><p>${k.profile.purpose}</p><h2>Proposed activities</h2>${list(k.profile.activities)}<h2>Who can contribute</h2><p>${k.profile.people}</p><p>${k.profile.invitation}</p><a class="button" href="mailto:info@tgbf.com?subject=${encodeURIComponent('Committee enquiry — '+k.name)}">Contact the forum</a>`;
}
function events() {
  return `<h1>Events</h1><h2>Annual Summit</h2><section class="summit"><img src="./assets/event-1.jpg" alt=""><div><h3>Annual gathering</h3><p>Founders, students and investors would come together to discuss finding customers, entering markets and growing a business.</p><p>Date and location to be announced.</p><a href="#committees/annual-summit">Explore the summit committee</a></div></section><h2>Planned gatherings</h2><p>Dates to be announced.</p>${list(forum.events)}`;
}
function membership() {
  return `<h1>Founding membership</h1><p>Connect with founders, mentors and business owners across the diaspora.</p><div class="plans">${forum.plans.map(p=>`<article class="plan"><h3>${p.name}</h3><strong>${p.price}</strong>USD · ${p.term}</article>`).join('')}</div><h2>Membership enquiries</h2><p>Email the forum to ask about a plan or express your interest in joining.</p><a class="button" href="mailto:info@tgbf.com?subject=Founding%20membership%20enquiry">Email about membership</a><p><a href="${site}membership/">View full membership details</a></p>`;
}
function contact() {
  return '<h1>Contact TGBF</h1><p>Get in touch about founding membership, mentorship or committee participation.</p>'+rows([row('mailto:info@tgbf.com','Email','info@tgbf.com'),row('tel:+12147855046','Phone','+1 214 785-5046'),row(site,'Visit the forum website')]);
}
function render() {
  const [section='home',id] = location.hash.slice(1).split('/').filter(Boolean);
  const views={home,committees:directory,events,membership,contact};
  const item=section==='committees' && committees.find(k=>slug(k.name)===id);
  main.innerHTML=item?profile(item):(Object.hasOwn(views,section)?views[section]():home());
  if (section==='committees' && !item) {
    filterDirectory('');
    document.querySelector('#search').addEventListener('input',e=>filterDirectory(e.target.value));
  }
  for (const a of document.querySelectorAll('nav a')) {
    if(a.hash==='#'+section) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  }
  document.title=main.querySelector('h1').textContent+' | TGBF Mobile';
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{render();main.focus({preventScroll:true})});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus()});
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
