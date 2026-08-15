// تأثير بسيط عند الضغط على أزرار الصفحة
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    document.body.classList.add('clicked');
    setTimeout(() => document.body.classList.remove('clicked'), 250);
  });
});
