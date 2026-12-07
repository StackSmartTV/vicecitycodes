/* vch-tgapicks v2: Game Awards 2026 fan ballot (device-only storage, no network) */
(function(){
  var KEY='vch-tga',saved={};
  try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){saved={};}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(saved));}catch(e){}}
  /* v2 (2026-12-07): show-night clock. Static text is the no-JS fallback. Show: Dec 10 2026 7:30 PM ET = 00:30 UTC Dec 11 */
  var SHOW=Date.UTC(2026,11,11,0,30,0),clocks=document.querySelectorAll('.vtga-clock');
  function tick(){
    var d=SHOW-Date.now(),txt;
    if(d>0){var m=Math.floor(d/60000),dd=Math.floor(m/1440),hh=Math.floor(m%1440/60),mm=m%60;
      txt='The Game Awards start in '+(dd?dd+' d ':'')+hh+' h '+mm+' min (Thu, Dec 10, 7:30 PM ET).';}
    else if(d>-4*3600000)txt='The Game Awards are on now or just ended. Check thegameawards.com for winners.';
    else txt='The Game Awards 2026 have aired. See who won at thegameawards.com.';
    clocks.forEach(function(c){c.textContent=txt;});
  }
  if(clocks.length){tick();setInterval(tick,30000);}
  document.querySelectorAll('.vtga').forEach(function(box){
    var cats=box.querySelectorAll('.vtga-q'),out=box.querySelector('.vtga-count'),
        copy=box.querySelector('.vtga-copy'),clear=box.querySelector('.vtga-clear'),fired=false,msg='';
    function picked(q){return q.querySelector('input[type=radio]:checked');}
    function render(){
      var n=0,g=0,dec=0,hit=0;
      cats.forEach(function(q){var r=picked(q),w=q.getAttribute('data-win');
        if(w!==null)dec++;
        if(r){n++;if(r.getAttribute('data-gta')==='1')g++;if(w!==null&&r.value===w)hit++;}
        q.classList.toggle('vtga-done',!!r);});
      var t=n+' of '+cats.length+' picked'+(n?' \u00b7 GTA 6 in '+g:'');
      if(dec)t+=' \u00b7 You called '+hit+' of '+dec;
      out.textContent=msg?t+' \u00b7 '+msg:t;msg='';
      copy.hidden=clear.hidden=n===0;
      if(n===cats.length&&!fired){fired=true;try{if(window.gtag)gtag('event','tga_picks_complete',{gta_picks:g});}catch(e){}}
    }
    cats.forEach(function(q){
      var id=q.getAttribute('data-cat');
      if(saved[id]!==undefined){var r=q.querySelector('input[value="'+saved[id]+'"]');if(r)r.checked=true;}
      q.querySelectorAll('input[type=radio]').forEach(function(r){
        r.addEventListener('change',function(){saved[id]=r.value;save();render();});
      });
    });
    copy.addEventListener('click',function(){
      var lines=['My Game Awards 2026 picks:'];
      cats.forEach(function(q){var r=picked(q);if(r)lines.push(q.querySelector('.vtga-cat').textContent+': '+r.parentNode.querySelector('.vtga-name').textContent);});
      lines.push('Make yours: '+location.origin+location.pathname+'#'+box.id);
      var txt=lines.join('\n');
      function done(ok){msg=ok?'Copied!':'Copy failed';render();}
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){done(true)},function(){done(false)});
      else done(false);
    });
    clear.addEventListener('click',function(){
      cats.forEach(function(q){var r=picked(q);if(r)r.checked=false;delete saved[q.getAttribute('data-cat')];});
      save();fired=false;render();cats[0].querySelector('input').focus();
    });
    box.querySelector('.vtga-bar').hidden=false;render();
  });
})();
