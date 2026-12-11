// Sahifa chizilishidan OLDIN ishlaydi (<head> ichida, defer'siz):
//  1) "js" klassini qo'shadi — animatsiyalar faqat JS ishlaganda yoqiladi;
//  2) saqlangan mavzuni (dark/light) darhol qo'llaydi, shunda sahifa miltillamaydi.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var theme = 'dark'; // standart mavzu
  try {
    if (localStorage.getItem('color-theme') === 'light') theme = 'light';
  } catch (_) {
    /* localStorage mavjud emas — standart mavzu qoladi */
  }

  if (theme === 'dark') root.classList.add('dark');
  else root.classList.remove('dark');

  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#020617' : '#f8fafc');
})();
