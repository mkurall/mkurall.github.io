(function () {
  'use strict';

  // Sayfa yüklendiğinde body'ye yüklendi sınıfı ekle (isteğe bağlı animasyon için)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    document.body.classList.add('loaded');
  }
})();
