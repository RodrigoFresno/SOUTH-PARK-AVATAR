/* Resolver dos assets base64 (GitHub Pages texto). */
(function(){
  var MIME={webp:'image/webp',png:'image/png',otf:'font/otf',jpg:'image/jpeg'};
  window.spAsset=function(path){
    path=path.replace(/^about:blank#/,'');
    var A=window.__SP_ASSETS__||{}, b64=A[path];
    if(!b64 && A[path+'#0']){b64='';for(var n=0;A[path+'#'+n];n++)b64+=A[path+'#'+n];}
    if(!b64)return path;
    var ext=path.split('.').pop().toLowerCase();
    return 'data:'+(MIME[ext]||'application/octet-stream')+';base64,'+b64;
  };
  function fix(){
    document.querySelectorAll('img[data-src],img[src]').forEach(function(im){
      var s=im.getAttribute('data-src')||im.getAttribute('src');
      if(s&&s.indexOf('data:')!==0)im.src=window.spAsset(s);
    });
    document.querySelectorAll('[data-out],[data-over]').forEach(function(el){
      ['out','over'].forEach(function(k){
        if(el.dataset[k])el.dataset[k]=window.spAsset(el.dataset[k]);
      });
    });
    for(var i=0;i<document.styleSheets.length;i++){
      var rules;
      try{rules=document.styleSheets[i].cssRules;}catch(e){continue;}
      for(var j=0;j<rules.length;j++){
        var r=rules[j];
        if(!r.style)continue;
        ['backgroundImage','src'].forEach(function(prop){
          var v=r.style[prop];
          if(!v||v.indexOf('url(')<0)return;
          r.style[prop]=v.replace(/url\(['"]?([^'")]+)['"]?\)/g,function(m,p){
            return 'url("'+window.spAsset(p)+'")';
          });
        });
      }
    }
  }
  fix(); /* CSS/fonte ja no head, antes de renderizar */
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);
})();
