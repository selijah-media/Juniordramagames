/* Which design the site uses: 1 = Opening Night, 2 = Comic Book, 3 = Game Show.
   LOOK_PICKER = true shows buttons for previewing the other designs. */
window.LOOK = 1;
window.LOOK_PICKER = false;
(function(){
 if (window.LOOK_PICKER) {
  var m = /[?&]look=([123])/.exec(location.search), s = null;
  try { s = localStorage.getItem("jd-look"); } catch (x) {}
  if (m) window.LOOK = +m[1]; else if (/^[123]$/.test(s)) window.LOOK = +s;
 }
 document.documentElement.setAttribute("data-look", window.LOOK);
})();
