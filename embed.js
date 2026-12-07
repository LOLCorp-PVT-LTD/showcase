/* LOLCorp showcase embed: renders the live list of showcase pieces on any page.
   Usage: <div id="lolcorp-showcase"></div><script src="https://showcase.lolcorp.co.uk/embed.js" defer></script>
   Options on the div: data-limit="6" (how many to show), data-theme="dark" or "light".
   Each card shows a screenshot of the demo page and links to the live demo.
   Restyle by overriding the --lcs-* CSS variables on #lolcorp-showcase. */
(function () {
  var BASE = 'https://showcase.lolcorp.co.uk/';
  var el = document.getElementById('lolcorp-showcase');
  if (!el) return;
  var limit = parseInt(el.getAttribute('data-limit') || '0', 10);
  var dark = (el.getAttribute('data-theme') || 'dark') !== 'light';
  var css = '#lolcorp-showcase{--lcs-bg:' + (dark ? '#0e4444' : '#ffffff') + ';--lcs-ink:' + (dark ? '#f4f7f6' : '#0a2a2a') + ';--lcs-mute:' + (dark ? '#9fbcb8' : '#5b6b6b') + ';--lcs-line:' + (dark ? '#ffffff1a' : '#00000014') + ';--lcs-accent:#2fd1b0;--lcs-radius:22px;--lcs-gap:22px}' +
    '#lolcorp-showcase .lcs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:var(--lcs-gap)}' +
    '#lolcorp-showcase .lcs-card{display:flex;flex-direction:column;background:var(--lcs-bg);color:var(--lcs-ink);border:1px solid var(--lcs-line);border-radius:var(--lcs-radius);overflow:hidden;text-decoration:none;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}' +
    '#lolcorp-showcase .lcs-card:hover{transform:translateY(-6px);box-shadow:0 30px 60px #0005}' +
    '#lolcorp-showcase .lcs-shot{position:relative;display:block;aspect-ratio:16/10;overflow:hidden;background:#0b2222}' +
    '#lolcorp-showcase .lcs-bar{position:absolute;left:0;right:0;top:0;height:22px;background:#0009;display:flex;align-items:center;gap:5px;padding:0 10px;z-index:1}' +
    '#lolcorp-showcase .lcs-bar i{width:7px;height:7px;border-radius:50%;background:#ffffff55}' +
    '#lolcorp-showcase .lcs-shot img{display:block;width:100%;height:100%;object-fit:cover;object-position:top;transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}' +
    '#lolcorp-showcase .lcs-card:hover .lcs-shot img{transform:scale(1.06)}' +
    '#lolcorp-showcase .lcs-try{position:absolute;left:50%;top:50%;transform:translate(-50%,-40%);opacity:0;background:var(--lcs-accent);color:#062b2b;font-weight:700;font-size:14px;padding:11px 18px;border-radius:99px;white-space:nowrap;box-shadow:0 10px 30px #0006;transition:opacity .3s,transform .3s}' +
    '#lolcorp-showcase .lcs-card:hover .lcs-try{opacity:1;transform:translate(-50%,-50%)}' +
    '#lolcorp-showcase .lcs-meta{padding:16px 18px 20px;display:flex;flex-direction:column;flex:1}#lolcorp-showcase small{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--lcs-mute)}' +
    '#lolcorp-showcase h3{margin:8px 0 6px;font-size:22px;line-height:1.1}#lolcorp-showcase p{margin:0;font-size:14px;line-height:1.5;color:var(--lcs-mute)}' +
    '#lolcorp-showcase .lcs-go{align-self:flex-start;margin-top:auto;padding-top:14px;font-size:14px;font-weight:700;color:var(--lcs-accent)}' +
    '#lolcorp-showcase .lcs-go span{display:inline-block;transition:transform .3s}#lolcorp-showcase .lcs-card:hover .lcs-go span{transform:translateX(5px)}' +
    '#lolcorp-showcase .lcs-new{display:inline-block;margin-left:8px;padding:2px 8px;border-radius:99px;background:var(--lcs-accent);color:#062b2b;font-size:10px;letter-spacing:.08em}' +
    '@media (hover:none){#lolcorp-showcase .lcs-try{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function esc(s) { var t = document.createElement('textarea'); t.innerHTML = s || ''; var d = document.createElement('div'); d.textContent = t.value; return d.innerHTML.replace(/"/g, '&quot;'); }
  function render(feed) {
    var items = feed.items || []; if (limit) items = items.slice(0, limit);
    el.innerHTML = '<div class="lcs-grid">' + items.map(function (it, i) {
      var img = it.shot || it.poster;
      return '<a class="lcs-card" href="' + esc(it.url) + '" target="_blank" rel="noopener" aria-label="Open the live ' + esc(it.title) + ' demo">' +
        '<span class="lcs-shot"><span class="lcs-bar"><i></i><i></i><i></i></span><img loading="lazy" src="' + esc(img) + '" alt="Screenshot of the ' + esc(it.title) + ' website"><span class="lcs-try">Try it yourself \u2197</span></span>' +
        '<span class="lcs-meta"><small>' + esc(it.kind) + (i === 0 ? '<span class="lcs-new">NEW</span>' : '') + '</small><h3>' + esc(it.title) + '</h3><p>' + esc(it.blurb) + '</p><span class="lcs-go">Visit the live demo <span>\u2192</span></span></span></a>';
    }).join('') + '</div>';
  }
  // always fetch the latest feed (no cache), so new pieces appear as soon as the showcase deploys
  fetch(BASE + 'feed.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(render).catch(function () { el.innerHTML = '<p><a href="' + BASE + '">See our latest work \u2192</a></p>'; });
})();
