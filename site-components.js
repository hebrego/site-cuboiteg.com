(function () {
  'use strict';

  const logo = 'img1.wsimg.com/isteam/ip/a5031d39-e467-4821-8707-2384810ca2bc/logo/0690ce3a-60dc-482f-a0bb-a5221a60292b.png/%EF%B9%95/rs=h%EF%B9%95160,cg%EF%B9%95true,m/qt=q%EF%B9%9595.webp';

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
            <a href="https://www.facebook.com/Cubo.Iteg.Oficial" target="_blank" rel="noopener" aria-label="Facebook">f</a>
            <a href="https://www.instagram.com/cubo.iteg.oficial" target="_blank" rel="noopener" aria-label="Instagram">ig</a>
            <a href="https://www.linkedin.com/in/cubo-iteg-2537481b1" target="_blank" rel="noopener" aria-label="LinkedIn">in</a>
            <a href="https://www.youtube.com/channel/UCb1n6LctXFuAdsCFWzzBTrg" target="_blank" rel="noopener" aria-label="YouTube">▶</a>
          </div>
        </section>
      </div>
      <div class="site-footer-bottom">
        <p>© 2026 CUBO ITEG. Todos los derechos reservados.</p>
        <p>Inteligencia para la integración de tecnologías globales.</p>
      </div>
    </footer>`;

  const homeHero = `
    <section class="home-hero" aria-labelledby="home-hero-title">
      <div class="home-hero-overlay" aria-hidden="true"></div>
      <div class="home-hero-content">
        <p class="home-hero-kicker">Integración tecnológica empresarial</p>
        <h1 id="home-hero-title">Inteligencia para la integración de tecnologías globales</h1>
        <p>Soluciones de calidad mundial al servicio de tu empresa.</p>
        <div class="home-hero-actions">
          <a class="home-hero-primary" href="#706b1121-1480-4567-a10d-185ae85adcf6">Conoce nuestras soluciones</a>
          <a class="home-hero-secondary" href="contacto.html">Habla con un asesor</a>
        </div>
      </div>
    </section>`;

  document.querySelectorAll('[data-site-header]').forEach(function (mount) {
    mount.innerHTML = header;
  });
  document.querySelectorAll('[data-site-footer]').forEach(function (mount) {
    mount.innerHTML = footer;
  });

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  if (currentPage === 'index.html') {
    const headerMount = document.querySelector('[data-site-header]');
    if (headerMount) headerMount.insertAdjacentHTML('afterend', homeHero);
  }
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
})();
