/* vch-missionfix v1: GTA 6 mission fix lookup (no storage, no network) */
(function(){
  function norm(t){return (t||'').toLowerCase().replace(/[\u2019']/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
  document.querySelectorAll('.vmf').forEach(function(box){
    var inp=box.querySelector('.vmf-q'),out=box.querySelector('.vmf-out'),items=[].slice.call(box.querySelectorAll('.vmf-item')),sent=false,t=null;
    box.querySelector('.vmf-tool').hidden=false;
    function run(){
      var q=norm(inp.value),words=q?q.split(' '):[],n=0;
      items.forEach(function(li){var hay=norm(li.textContent+' '+(li.getAttribute('data-k')||''));
        var ok=words.every(function(w){return hay.indexOf(w)>=0;});li.hidden=!ok;if(ok)n++;});
      if(!q){out.textContent='';return;}
      out.textContent=n?(n+' match'+(n>1?'es':'')+' for \u201c'+inp.value.trim()+'\u201d.'):'No fix listed for \u201c'+inp.value.trim()+'\u201d yet. See \u201cNot listed?\u201d below.';
      clearTimeout(t);t=setTimeout(function(){if(!sent){sent=true;try{if(window.gtag)gtag('event','mission_lookup',{matches:n});}catch(e){}}},1500);
    }
    inp.addEventListener('input',run);
    inp.addEventListener('search',run);
  });
})();
