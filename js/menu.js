(function () {
  // Phone menu: the two-bar button opens a full-screen list of the nav links
  // and languages; it closes on a link, Escape, or once the screen is wide
  // enough for the regular nav
  var btn = document.querySelector('.tl_menu_btn');
  if (!btn) return;
  var menu = document.getElementById(btn.getAttribute('aria-controls'));
  var root = document.documentElement;

  function setOpen(open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.hidden = !open;
    root.classList.toggle('tl-menu-open', open);
  }

  btn.addEventListener('click', function () {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      btn.focus();
    }
  });

  var wide = window.matchMedia && matchMedia('(min-width: 600px)');
  if (wide) {
    var onWide = function (e) { if (e.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }
})();
