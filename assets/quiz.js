(function(){
  var Q=window.QUIZ, levels=Object.keys(Q.levels), per=Q.levels[levels[0]].length;
  var level=levels[0], items=[], picked=[], submitted=false;
  var $=function(id){return document.getElementById(id)};
  var key="javaPractice:"+Q.title;

  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
  function bestScores(){try{return JSON.parse(localStorage.getItem(key))||{}}catch(e){return {}}}
  function saveBest(score){try{var b=bestScores();if(!(level in b)||score>b[level]){b[level]=score;localStorage.setItem(key,JSON.stringify(b))}}catch(e){}}

  function start(){
    submitted=false;
    items=shuffle(Q.levels[level].slice()).map(function(r){
      var opts=shuffle(r.slice(1).map(function(t,i){return {t:t,ok:i===0}}));
      return {q:r[0],opts:opts};
    });
    picked=items.map(function(){return -1});
    render();window.scrollTo(0,0);
  }

  function render(){
    $("title").textContent=Q.title+" Exams";
    $("sub").textContent=per+" multiple-choice questions per level. Answer all questions, then submit to see your score.";
    var tabs=$("tabs");tabs.innerHTML="";
    levels.forEach(function(l){
      var b=document.createElement("button");b.textContent=l;b.setAttribute("role","tab");
      b.setAttribute("aria-selected",l===level);
      b.onclick=function(){level=l;start()};tabs.appendChild(b);
    });
    var best=bestScores();
    $("best").textContent=level in best?"Best score on "+level+": "+best[level]+"/"+per:"";
    var list=$("list");list.innerHTML="";list.className=submitted?"done":"";
    items.forEach(function(it,qi){
      var box=document.createElement("section");box.className="q";
      var h=document.createElement("h2");
      var n=document.createElement("span");n.textContent="Q"+(qi+1)+".";
      h.appendChild(n);h.appendChild(document.createTextNode(it.q));box.appendChild(h);
      it.opts.forEach(function(o,oi){
        var b=document.createElement("button");b.className="opt";b.textContent=o.t;
        b.setAttribute("aria-pressed",picked[qi]===oi);
        if(submitted){
          b.disabled=false;b.setAttribute("aria-disabled","true");
          var tag=document.createElement("span");tag.className="tag";
          if(o.ok){b.classList.add("right");tag.textContent="Correct answer";b.appendChild(tag)}
          else if(picked[qi]===oi){b.classList.add("wrong");tag.textContent="Your answer";b.appendChild(tag)}
        }
        b.onclick=function(){if(submitted)return;picked[qi]=oi;render()};
        box.appendChild(b);
      });
      list.appendChild(box);
    });
    var answered=picked.filter(function(p){return p>=0}).length;
    var act=$("act");
    if(submitted){$("count").textContent="Quiz finished";act.textContent="Try again";act.disabled=false}
    else{$("count").textContent=answered+" / "+per+" answered";act.textContent="Submit";act.disabled=answered<per}
  }

  $("act").onclick=function(){
    if(submitted){start();return}
    var score=0;items.forEach(function(it,i){if(picked[i]>=0&&it.opts[picked[i]].ok)score++});
    submitted=true;saveBest(score);render();
    var wrong=per-score;
    $("result").innerHTML='<div class="result"><b>'+score+' / '+per+'</b> ('+Math.round(score/per*100)+'%)<br>'+
      score+' correct, '+wrong+' wrong. Review your answers below.</div>';
    window.scrollTo(0,0);
  };
  var origStart=start;start=function(){$("result").innerHTML="";origStart()};
  start();
})();
