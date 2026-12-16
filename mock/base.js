/* קובץ עזר למוקאפים בלבד. הדמויות נטענות מהפסנתר החי, תמיד שלמות. */
(function(){
  var PIANO = "https://hanibarsol.github.io/sol-virtualpiano/";
  function src(h){ return PIANO + encodeURIComponent(h) + ".png"; }
  Array.prototype.forEach.call(document.querySelectorAll("[data-who]"), function(box){
    box.innerHTML = box.getAttribute("data-who").split(",").map(function(h){
      return '<span class="badge"><img src="' + src(h.trim()) + '" alt="' + h.trim() + '"></span>';
    }).join("");
  });
  Array.prototype.forEach.call(document.querySelectorAll("img[data-ch]"), function(im){
    im.src = src(im.getAttribute("data-ch"));
  });

  var VIDEO = "https://www.youtube-nocookie.com/embed/vUjIHSO2kzI?rel=0&playsinline=1&modestbranding=1";
  var box = document.createElement("div");
  box.id = "vid";
  box.innerHTML = '<div id="vidBar"><button class="btn" type="button" id="vidBack">חזרה</button>' +
                  '<b style="color:#EDEDF2;font-size:14px">המשפחה של סול</b></div>' +
                  '<iframe id="vidFrame" allow="autoplay; encrypted-media" allowfullscreen src="about:blank"></iframe>';
  document.body.appendChild(box);
  var fr = box.querySelector("#vidFrame");
  Array.prototype.forEach.call(document.querySelectorAll("[data-video]"), function(b){
    b.addEventListener("click", function(e){
      e.preventDefault();
      if (fr.src !== VIDEO) fr.src = VIDEO;
      box.classList.add("on");
    });
  });
  box.querySelector("#vidBack").addEventListener("click", function(){
    box.classList.remove("on"); fr.src = "about:blank";
  });
})();
