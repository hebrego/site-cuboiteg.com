(function () {
  'use strict';

  const logo = 'img/044.webp';

  const socialLinks = `
    <a href="https://www.facebook.com/Cubo.Iteg.Oficial" target="_blank" rel="noopener" aria-label="Facebook">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.09 0 2.24.2 2.24.2V8.6H15.2c-1.24 0-1.63.78-1.63 1.57v1.89h2.77l-.44 2.91h-2.33V22C18.34 21.24 22 17.08 22 12.06Z"/></svg>
    </a>
    <a href="https://www.instagram.com/cubo.iteg.oficial" target="_blank" rel="noopener" aria-label="Instagram">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm5.87 12.43c-.01.49-.1.97-.27 1.43a3.02 3.02 0 0 1-1.73 1.73c-.46.17-.94.26-1.43.27-.63.03-.83.04-2.44.04-1.6 0-1.82-.01-2.43-.04a4.34 4.34 0 0 1-1.43-.27 3.02 3.02 0 0 1-1.73-1.73 4.34 4.34 0 0 1-.27-1.43C6.01 13.8 6 13.6 6 12s.01-1.82.04-2.43c.01-.49.1-.97.27-1.43a3.02 3.02 0 0 1 1.73-1.73c.46-.17.94-.26 1.43-.27.63-.03.83-.04 2.43-.04 1.61 0 1.82.01 2.44.04.49.01.97.1 1.43.27.79.31 1.42.94 1.73 1.73.17.46.26.94.27 1.43.03.63.04.83.04 2.43s-.01 1.8-.04 2.43ZM12 8.97A3.03 3.03 0 1 0 12 15a3.03 3.03 0 0 0 0-6.06Zm0 5a1.97 1.97 0 1 1 0-3.94 1.97 1.97 0 0 1 0 3.94Zm3.86-5.12a.71.71 0 1 1-1.42 0 .71.71 0 0 1 1.42 0Z"/></svg>
    </a>
    <a href="https://www.linkedin.com/in/cubo-iteg-2537481b1" target="_blank" rel="noopener" aria-label="LinkedIn">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.93 4c.48 0 .87.38.87.85v10.1c0 .47-.39.85-.87.85H6.87A.86.86 0 0 1 6 16.95V6.85C6 6.38 6.39 6 6.87 6h10.06ZM8.63 7.62a1.02 1.02 0 1 0 0 2.03 1.02 1.02 0 0 0 0-2.03Zm-.88 2.8v5.63H9.5v-5.63H7.75Zm2.85 0v5.63h1.75v-2.79c0-.73.14-1.44 1.05-1.44.9 0 .91.84.91 1.49v2.74h1.75v-3.09c0-1.52-.33-2.68-2.1-2.68-.86 0-1.43.47-1.66.91h-.02v-.77H10.6Z"/></svg>
    </a>
    <a href="https://www.twitter.com/ItegCubo" target="_blank" rel="noopener" aria-label="X, antes Twitter">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm3.82 5.3h1.53l-3.34 3.82 3.93 5.58h-3.08l-2.41-3.15-2.76 3.15H8.16l3.57-4.08-3.77-5.32h3.16l2.18 2.88 2.52-2.88Zm-.54 8.42h.85L10.66 8.23h-.91l5.53 7.49Z"/></svg>
    </a>
    <a href="https://www.youtube.com/channel/UCb1n6LctXFuAdsCFWzzBTrg" target="_blank" rel="noopener" aria-label="YouTube">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm5.67 10.44s-.07.93-.07 1.86c-.03.42-.17.81-.41 1.15-.31.31-.72.49-1.15.49-1.62.12-4.03.12-4.03.12s-2.99-.03-3.91-.12a1.91 1.91 0 0 1-1.25-.49 2.27 2.27 0 0 1-.42-1.14s-.03-.94-.03-1.87v-.88c0-.94.03-1.88.03-1.88s.03-.8.36-1.15c.31-.31.72-.49 1.16-.51 1.62-.11 4.04-.14 4.04-.14s2.41.03 4.03.14c.44.02.85.21 1.16.52.24.34.39.73.43 1.15 0 0 .07.93.07 1.86v.88Zm-6.86 1.06 3.12-1.62-3.12-1.63v3.25Z"/></svg>
    </a>`;

  const whatsappButton = `
    <a class="whatsapp-float" href="https://wa.me/525541278528" target="_blank" rel="noopener" aria-label="Hablar con un asesor por WhatsApp" title="Hablar por WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16.03 3A12.9 12.9 0 0 0 5.1 22.75L3 29l6.46-2.03A12.97 12.97 0 1 0 16.03 3Zm0 2.17a10.79 10.79 0 1 1-5.5 20.06l-.4-.24-3.79 1.19 1.23-3.67-.27-.42A10.73 10.73 0 0 1 16.03 5.17Zm-5.28 4.88c-.25 0-.65.09-.99.46-.34.37-1.3 1.27-1.3 3.1 0 1.82 1.33 3.59 1.52 3.84.18.25 2.62 4 6.35 5.61.89.38 1.58.61 2.12.78.89.28 1.7.24 2.34.15.71-.11 2.2-.9 2.51-1.77.31-.87.31-1.61.22-1.77-.09-.15-.34-.25-.71-.43-.37-.19-2.2-1.08-2.54-1.21-.34-.12-.59-.18-.84.19-.25.37-.96 1.21-1.18 1.46-.22.25-.43.28-.8.09-.37-.18-1.57-.58-2.98-1.84a11.18 11.18 0 0 1-2.06-2.56c-.22-.37-.02-.57.16-.75.17-.17.37-.44.56-.65.18-.22.25-.37.37-.62.12-.25.06-.47-.03-.65-.09-.19-.81-2.01-1.15-2.75-.28-.69-.58-.71-.83-.72h-.71Z"/></svg>
      <span class="sr-only">WhatsApp</span>
    </a>`;

  const header = `
    <div class="site-shell-header">
      <div class="site-header-accent" aria-hidden="true"></div>
      <header class="site-header">
        <a class="site-brand" href="index.html" aria-label="CUBO ITEG, ir al inicio">
          <img src="${logo}" alt="CUBO ITEG" width="220" height="80">
        </a>
        <button class="site-nav-toggle" type="button" aria-expanded="false" aria-controls="site-navigation">
          <span></span><span></span><span></span><span class="sr-only">Abrir menú</span>
        </button>
        <nav class="site-navigation" id="site-navigation" aria-label="Navegación principal">
          <a data-nav-page="index.html" href="index.html">Inicio</a>
          <details class="site-nav-group">
            <summary>Productos</summary>
            <div class="site-dropdown">
              <a data-nav-page="terminales-moviles.html" href="terminales-moviles.html">Terminales móviles</a>
              <a data-nav-page="lectores-scanner.html" href="lectores-scanner.html">Lectores scanner</a>
              <a data-nav-page="impresoras.html" href="impresoras.html">Impresoras</a>
              <a data-nav-page="consumibles.html" href="consumibles.html">Consumibles</a>
              <a data-nav-page="tabletas.html" href="tabletas.html">Tabletas</a>
              <a data-nav-page="puntos-de-venta.html" href="puntos-de-venta.html">Puntos de venta</a>
            </div>
          </details>
          <details class="site-nav-group">
            <summary>Soluciones</summary>
            <div class="site-dropdown">
              <a data-nav-page="rfid.html" href="rfid.html">RFID</a>
              <a data-nav-page="sensores-1.html" href="sensores-1.html">Sensores</a>
              <a data-nav-page="cloud-services.html" href="cloud-services.html">Cloud services</a>
              <a data-nav-page="cobro-de-tarjeta-bancaria.html" href="cobro-de-tarjeta-bancaria.html">Cobro con tarjeta</a>
              <a data-nav-page="desarrollo-de-software.html" href="desarrollo-de-software.html">Desarrollo de software</a>
            </div>
          </details>
          <a data-nav-page="soporte-tecnico.html" href="soporte-tecnico.html">Soporte técnico</a>
          <a class="site-nav-contact" data-nav-page="contacto.html" href="contacto.html">Contacto</a>
        </nav>
      </header>
    </div>`;

  const footer = `
    <footer class="site-footer">
      <div class="site-footer-glow" aria-hidden="true"></div>
      <div class="site-footer-inner">
        <section class="site-footer-brand" aria-labelledby="footer-brand-title">
          <img src="${logo}" alt="CUBO ITEG" width="220" height="80">
          <h2 id="footer-brand-title">Tecnología que conecta y transforma</h2>
          <p>Integramos hardware, software, nube y soporte técnico para que cada operación de tu empresa avance con seguridad.</p>
          <a class="site-footer-cta" href="contacto.html">Hablemos de tu proyecto <span aria-hidden="true">→</span></a>
        </section>
        <section class="site-footer-panel" aria-labelledby="footer-solutions-title">
          <h2 id="footer-solutions-title">Soluciones</h2>
          <ul>
            <li><a href="rfid.html">RFID y trazabilidad</a></li>
            <li><a href="cloud-services.html">Servicios en la nube</a></li>
            <li><a href="desarrollo-de-software.html">Software a la medida</a></li>
            <li><a href="soporte-tecnico.html">Soporte técnico</a></li>
          </ul>
        </section>
        <section class="site-footer-panel" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Contacto directo</h2>
          <address>
            <a href="mailto:dir.comercial@cuboiteg.com">dir.comercial@cuboiteg.com</a>
            <a href="tel:+525555853942">+52 55 5585 3942</a>
            <span>Dr. José María Vértiz 583<br>Narvarte Oriente, CDMX</span>
          </address>
          <div class="site-footer-social" aria-label="Redes sociales">
            ${socialLinks}
          </div>
        </section>
      </div>
      <div class="site-footer-bottom">
        <p>© 2026 CUBO ITEG. Todos los derechos reservados.</p>
        <p>Inteligencia para la integración de tecnologías globales.</p>
      </div>
    </footer>`;

  document.querySelectorAll('[data-site-header]').forEach(function (mount) {
    mount.innerHTML = header;
  });
  document.querySelectorAll('[data-site-footer]').forEach(function (mount) {
    mount.innerHTML = footer;
  });
  document.querySelectorAll('[data-social-links]').forEach(function (mount) {
    mount.innerHTML = socialLinks;
  });
  if (!document.querySelector('.whatsapp-float')) {
    document.body.insertAdjacentHTML('beforeend', whatsappButton);
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav-page]').forEach(function (link) {
    if (link.getAttribute('data-nav-page') === currentPage) {
      link.classList.add('is-current');
      link.setAttribute('aria-current', 'page');
      const group = link.closest('details');
      if (group) group.classList.add('has-current');
    }
  });

  const toggle = document.querySelector('.site-nav-toggle');
  const navigation = document.querySelector('.site-navigation');
  if (toggle && navigation) {
    toggle.addEventListener('click', function () {
      const open = navigation.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    navigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navigation.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
        .then(function (registration) {
          return registration.update();
        })
        .catch(function () {
          // The already-installed worker keeps the site available if offline.
        });
    });
  }
})();
