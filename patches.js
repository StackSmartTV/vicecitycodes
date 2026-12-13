/* vch-patches v1: GTA 6 'Am I up to date?' (no storage, no network) */
(function(){
  document.querySelectorAll('.vpt').forEach(function(box){
    var sel=box.querySelector('.vpt-sel'),out=box.querySelector('.vpt-out'),items=box.querySelectorAll('.vpt-item'),
        latest=items.length?items[0].getAttribute('data-v'):'';
    box.querySelector('.vpt-tool').hidden=false;
    sel.addEventListener('change',function(){
      var v=sel.value,idx=-1;
      items.forEach(function(li,i){li.classList.remove('vpt-miss','vpt-mine');if(li.getAttribute('data-id')===v)idx=i;});
      if(!v){out.textContent='';out.className='vpt-out';return;}
      var behind=v==='none'?items.length:idx;
      items.forEach(function(li,i){if(i<behind)li.classList.add('vpt-miss');if(i===idx)li.classList.add('vpt-mine');});
      if(behind===0){out.innerHTML='<strong>You are up to date.</strong> '+latest+' is the latest GTA 6 update.';out.className='vpt-out is-ok';}
      else{out.innerHTML='<strong>You are '+behind+' update'+(behind>1?'s':'')+' behind.</strong> The ones marked "Missing" below are not on your console yet. PS5: highlight GTA VI, press Options, choose Check for Update. Xbox: My games &amp; apps &gt; Manage &gt; Updates.';out.className='vpt-out is-behind';}
      try{if(window.gtag)gtag('event','patch_check',{behind:behind});}catch(e){}
    });
  });
})();
