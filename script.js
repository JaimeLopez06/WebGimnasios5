const navigation = [
  ["Inicio", "index.html", "inicio"],
  ["Entrenamiento", "entrenamiento.html", "entrenamiento"],
  ["Planes", "planes.html", "planes"],
  ["Entrenadores", "entrenadores.html", "entrenadores"],
  ["Progreso", "resultados.html", "resultados"],
  ["Ideas", "blog.html", "blog"],
  ["Contacto", "contacto.html", "contacto"]
];

const sampleGym = {
  area: "Chamberí · Madrid",
  address: "Calle de la Fuerza, 27 · Chamberí · 28010 Madrid",
  hours: "L–V 06:30–21:30 · Sáb 09:00–14:00 · Dom cerrado",
  phone: "Solicita una llamada mediante el formulario",
  email: "hola@jlfit.example",
  instagram: "@jlfit.madrid",
  tiktok: "@jlfit.entrena"
};

const header = document.querySelector("#site-header");
const footer = document.querySelector("#site-footer");
const main = document.querySelector("#contenido");
const currentPage = document.body.dataset.page || "inicio";

header.innerHTML = `
  <header class="site-header">
    <div class="container header-inner">
      <a class="wordmark" href="index.html" aria-label="JLFit, inicio">
        <span class="wordmark-mark" aria-hidden="true">J</span><span>JLFit</span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="main-nav"><span></span></button>
      <nav class="main-nav" id="main-nav" aria-label="Navegación principal">
        ${navigation.map(([label, href, key]) => `<a href="${href}"${currentPage === key ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
        <a class="nav-cta" href="reservar.html">Empieza aquí <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>`;

footer.innerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="wordmark" href="index.html" aria-label="JLFit, inicio"><span class="wordmark-mark" aria-hidden="true">J</span><span>JLFit</span></a>
          <p>Entrenamiento personal con intención. Un espacio para construir fuerza, confianza y hábitos que te acompañen.</p>
        </div>
        <div class="footer-col"><strong>Explora</strong><a href="entrenamiento.html">Entrenamiento</a><a href="planes.html">Planes y servicios</a><a href="entrenadores.html">Entrenadores</a><a href="resultados.html">Progreso</a></div>
        <div class="footer-col"><strong>JLFit</strong><a href="nosotros.html">Sobre nosotros</a><a href="blog.html">Ideas y consejos</a><a href="clientes.html">Área de clientes</a><a href="contacto.html">Contacto</a><a href="privacidad.html">Privacidad</a></div>
        <div class="footer-col"><strong>Ven a conocernos</strong><span>${sampleGym.area}</span><span>${sampleGym.hours}</span><a href="contacto.html">Contacto y ubicación ↗</a></div>
      </div>
      <div class="footer-bottom"><p>© <span id="current-year"></span> JLFit. Todos los derechos reservados.</p><p>Entrenamiento personal · Chamberí, Madrid</p></div>
    </div>
  </footer>`;

const pageHero = (eyebrow, title, description, cta = "") => `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">${eyebrow}</span>
      <h1>${title}</h1>
      <p>${description}</p>
      ${cta}
    </div>
  </section>`;

const serviceCards = [
  ["01", "Fuerza y musculación", "Entrena para ganar fuerza, mejorar tu técnica y sentirte capaz dentro y fuera del gimnasio."],
  ["02", "Pérdida de grasa", "Un enfoque sostenible que combina movimiento, progresión y hábitos realistas."],
  ["03", "Acondicionamiento", "Mejora tu resistencia, movilidad y energía con sesiones adaptadas a tu punto de partida."],
  ["04", "Rendimiento deportivo", "Preparación física complementaria para moverte mejor en tu deporte."],
  ["05", "Volver a entrenar", "Recupera la constancia poco a poco con una guía cercana y objetivos alcanzables."],
  ["06", "Entrenamiento online", "Planificación y seguimiento a distancia para que avances estés donde estés."]
];

const renderServiceCards = (items = serviceCards) => items.map(([number, title, text]) => `
  <article class="card service-card reveal">
    <span class="number">${number} / JLFit</span>
    <h3>${title}</h3>
    <p>${text}</p>
    <a href="reservar.html">Cuéntame tu objetivo</a>
  </article>`).join("");

const demoForm = (fields, buttonText = "Enviar solicitud") => `
  <form class="form-panel" data-demo-form>
    <div class="form-grid">${fields}</div>
    <button class="button button-primary" type="submit">${buttonText} <span aria-hidden="true">↗</span></button>
    <p class="form-note">Esta solicitud se valida en tu navegador. No se envía ni se guarda ningún dato.</p>
    <div class="form-result" role="status" aria-live="polite"></div>
  </form>`;

const nameField = `<div class="field"><label for="name">Nombre</label><input id="name" name="name" autocomplete="name" placeholder="Tu nombre" required></div>`;
const emailField = `<div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" placeholder="tu@email.com" required></div>`;
const phoneField = `<div class="field"><label for="phone">Teléfono / WhatsApp</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="Tu número de contacto" required></div>`;
const goalField = `<div class="field"><label for="goal">¿Qué te gustaría conseguir?</label><select id="goal" name="goal" required><option value="">Elige un objetivo</option><option>Ganar fuerza y músculo</option><option>Perder grasa y ganar energía</option><option>Mejorar mi condición física</option><option>Prepararme para un deporte</option><option>Crear una rutina constante</option><option>Otro objetivo</option></select></div>`;
const pages = {
  inicio: () => `
    <section class="hero">
      <div class="container hero-layout">
        <div class="hero-content">
          <div class="hero-overline"><span>PERSONAL TRAINING</span><span>${sampleGym.area} · EST. 2026</span></div>
          <h1>FUERZA<br><em>CON</em><br>NOMBRE<br>PROPIO<span class="hero-period">.</span></h1>
          <p class="hero-copy">No entrenas para parecerte a nadie. Entrenas para descubrir de qué eres capaz. Acompañamiento personal, sin fórmulas copiadas.</p>
          <div class="hero-actions"><a class="button button-primary" href="reservar.html">Hablemos de tu objetivo <span aria-hidden="true">↗</span></a><a class="text-link" href="entrenamiento.html">Así entrenamos</a></div>
          <div class="hero-footnote"><span>01 — 06</span><span>FUERZA · MOVIMIENTO · CONSTANCIA</span></div>
        </div>
        <figure class="hero-visual">
          <img src="Gemini_Generated_Image_m7v1wvm7v1wvm7v1.jpg" alt="Entrenador de JLFit junto a la zona de pesas" fetchpriority="high" decoding="async">
          <figcaption class="hero-image-caption"><span>JL / 001</span><span>ENTRENA A TU MANERA</span></figcaption>
          <div class="hero-stamp" aria-hidden="true"><span>JL</span><strong>FUERZA<br>PROPIA</strong><small>PERSONAL TRAINING</small></div>
          <span class="hero-vertical" aria-hidden="true">DISCIPLINA, SIN RUIDO.</span>
        </figure>
      </div>
      <div class="hero-bottom container"><span>DESLIZA PARA DESCUBRIR JLFit <b>↓</b></span><span>ENTRENAMIENTO PERSONAL · ${sampleGym.area}</span></div>
    </section>
    <div class="manifesto-strip"><span>ENTRENA CON INTENCIÓN</span><i>✳</i><span>PROGRESA A TU RITMO</span><i>✳</i><span>HAZLO TUYO</span></div>
    <section class="section choose-section"><div class="container choose-layout">
      <div class="choose-intro"><span class="section-kicker">NO HAY UNA SOLA FORMA</span><h2>¿Qué te<br>mueve<span>?</span></h2><p>La meta es tuya. El camino también debería serlo. Empezamos por lo que necesitas hoy.</p><a class="text-link" href="entrenamiento.html">Explora el entrenamiento</a><span class="choose-side-note">ENCUENTRA TU PROPIO RITMO / JLFit</span></div>
      <div class="home-service-list">${serviceCards.map(([number, title, text]) => `<a class="home-service-row" href="entrenamiento.html"><span class="home-service-number">${number}</span><span class="home-service-copy"><strong>${title}</strong><small>${text}</small></span><span class="home-service-arrow" aria-hidden="true">↗</span></a>`).join("")}</div>
    </div></section>
    <section class="section section-tight"><div class="container split">
      <div class="photo-panel" role="img" aria-label="Espacio de entrenamiento JLFit"></div>
      <div><span class="eyebrow">Tu proceso, bien acompañado</span><h2>No necesitas saberlo todo. Solo empezar.</h2><p>Te escuchamos, entendemos tu punto de partida y construimos un plan que encaje con tu realidad. Cada sesión tiene un porqué y cada avance cuenta.</p>
        <ul class="check-list"><li>Entrenador/a pendiente de tu técnica y evolución.</li><li>Plan adaptado a tu experiencia, tiempo y objetivos.</li><li>Seguimiento cercano y ajustes cuando los necesites.</li></ul>
        <a class="text-link" href="entrenamiento.html">Conoce nuestro método</a>
      </div>
    </div></section>
    <section class="section process-section"><div class="container">
      <div class="process-heading"><span class="section-kicker">EL MÉTODO JLFit</span><h2>Sin atajos.<br><em>Con dirección.</em></h2><p>Un proceso claro, construido contigo desde el primer día.</p></div>
      <div class="process-steps"><article class="process-step"><span>01</span><div><h3>Nos escuchamos</h3><p>Tu historia, tus objetivos y tu punto de partida.</p></div><small>PRIMERO, TÚ</small></article><article class="process-step"><span>02</span><div><h3>Diseñamos el plan</h3><p>Entrenamiento y frecuencia que encajan con tu vida.</p></div><small>HECHO A MEDIDA</small></article><article class="process-step"><span>03</span><div><h3>Avanzamos juntos</h3><p>Revisamos, ajustamos y celebramos cada progreso.</p></div><small>SESIÓN A SESIÓN</small></article></div>
    </div></section>
    <section class="section section-tight"><div class="container"><div class="final-cta"><div><span class="section-kicker">TU SIGUIENTE PASO</span><h2>El cambio no empieza el lunes.<br><em>Empieza contigo.</em></h2></div><div><p>Cuéntanos qué buscas. Te ayudamos a encontrar el mejor punto de partida, sin compromiso.</p><a class="button button-primary" href="reservar.html">Reserva una conversación <span aria-hidden="true">↗</span></a></div><span class="final-cta-mark" aria-hidden="true">JL</span></div></div></section>
    <section class="section section-tight"><div class="container"><div class="section-heading"><div><span class="section-kicker">Entrenamiento personal</span><h2>Progreso, a tu manera.</h2></div><a class="text-link" href="resultados.html">Ver nuestro método</a></div><div class="quote-card"><blockquote>“El mejor plan es el que puedes sostener. Cada paso cuenta, cada semana suma.”</blockquote><p>La filosofía JLFit</p></div></div></section>`,

  entrenamiento: () => `
    ${pageHero("Entrena con intención", "Un plan que se adapta a ti. No al revés.", "Entrenamiento personal, acompañado y progresivo. Cuéntanos qué buscas; encontraremos el punto de partida juntos.", '<a class="button button-primary" href="reservar.html">Reserva tu valoración ↗</a>')}
    <section class="section"><div class="container"><div class="page-intro"><div><span class="section-kicker">Encuentra tu enfoque</span><h2>Todo movimiento<br>tiene su propósito.</h2></div><p>Trabajamos fuerza, composición corporal, condición física, preparación deportiva, movilidad y vuelta al ejercicio. Cada sesión se ajusta a tu punto de partida.</p></div><div class="grid grid-3">${renderServiceCards()}</div></div></section>
    <section class="section section-tight"><div class="container"><div class="quiz">
      <span class="eyebrow">Recomendador JLFit</span><h2>¿No sabes por dónde empezar?</h2><p>Responde tres preguntas y te sugerimos un punto de partida. Es una orientación inicial, no una evaluación profesional.</p>
      <form id="quiz-form"><div class="quiz-fields">
        <div class="field"><label for="quiz-goal">¿Qué te importa más?</label><select id="quiz-goal" required><option value="">Elige una opción</option><option value="fuerza">Ganar fuerza</option><option value="energia">Tener más energía y condición</option><option value="habito">Crear el hábito de entrenar</option><option value="deporte">Rendir mejor en mi deporte</option></select></div>
        <div class="field"><label for="quiz-level">¿Cómo te sientes entrenando?</label><select id="quiz-level" required><option value="">Elige una opción</option><option value="nuevo">Estoy empezando / vuelvo</option><option value="medio">Ya tengo experiencia</option></select></div>
        <div class="field"><label for="quiz-time">¿Cuánto tiempo puedes dedicar?</label><select id="quiz-time" required><option value="">Elige una opción</option><option value="poco">1–2 días por semana</option><option value="medio">3 días por semana</option><option value="flexible">Tengo flexibilidad</option></select></div>
      </div><button class="button button-primary" type="submit">Ver mi orientación ↗</button><p class="quiz-result" id="quiz-result" role="status" aria-live="polite"></p></form>
    </div></div></section>
    <section class="section"><div class="container split"><div><span class="eyebrow">Nuestra forma de trabajar</span><h2>Primero te conocemos. Después, entrenamos.</h2><ul class="check-list"><li>Valoración inicial y conversación sobre tus objetivos.</li><li>Sesiones guiadas con opciones para adaptar cada ejercicio.</li><li>Revisión periódica para que el plan siga teniendo sentido.</li></ul><a class="button button-primary" href="reservar.html">Hablemos de tu objetivo ↗</a></div><div class="photo-panel training-photo-panel" role="img" aria-label="Entrenador personal de JLFit en el gimnasio"></div></div></section>`,

  planes: () => `
    ${pageHero("Servicios y planes", "Elige cómo quieres avanzar.", "Entrenamiento individual, en grupo reducido u online. Empezamos hablando de tus objetivos para recomendarte una opción realista.", '<a class="button button-primary" href="reservar.html">Encuentra tu plan ↗</a>')}
    <section class="section"><div class="container"><div class="page-intro"><div><span class="section-kicker">Opciones JLFit</span><h2>Un formato para cada momento.</h2></div><p>Elige el nivel de acompañamiento que encaje con tu objetivo, tu agenda y tu forma de entrenar.</p></div>
      <div class="grid grid-3">
        <article class="card plan-card"><figure class="plan-image"><img src="Gemini_Generated_Image_6mm73y6mm73y6mm7.jpg" alt="Entrenador corrige la técnica de una clienta durante una sesión personal" loading="lazy" decoding="async"></figure><span class="plan-tag">Atención individual</span><h3>Personal 1:1</h3><p>Una sesión de 55 minutos, diseñada alrededor de ti y guiada de principio a fin.</p><span class="plan-price">45 € / sesión</span><ul class="check-list"><li>Plan adaptado a tu objetivo</li><li>Corrección técnica en directo</li><li>Seguimiento personal</li></ul><a class="button button-secondary" href="reservar.html">Reservar valoración</a></article>
        <article class="card plan-card featured"><figure class="plan-image"><img src="Gemini_Generated_Image_h1fx6ih1fx6ih1fx.jpg" alt="Mujer entrenando fuerza en el gimnasio JLFit" loading="lazy" decoding="async"></figure><span class="plan-tag">Más elegido</span><h3>Grupo reducido</h3><p>Entrena con energía compartida sin perder una atención cercana.</p><span class="plan-price">89 € / mes</span><ul class="check-list"><li>2 sesiones por semana</li><li>Máximo 4 personas por grupo</li><li>Ejercicios adaptados por nivel</li></ul><a class="button button-primary" href="reservar.html">Probar una sesión</a></article>
        <article class="card plan-card"><figure class="plan-image"><img src="Gemini_Generated_Image_p5nlygp5nlygp5nl.jpg" alt="Entrenador personal de JLFit en el gimnasio" loading="lazy" decoding="async"></figure><span class="plan-tag">A tu ritmo</span><h3>Coaching online</h3><p>Planificación clara y acompañamiento para entrenar donde estés.</p><span class="plan-price">69 € / mes</span><ul class="check-list"><li>Programa individual</li><li>Revisión semanal por email</li><li>Ajustes mensuales del plan</li></ul><a class="button button-secondary" href="reservar.html">Empezar online</a></article>
      </div><p class="fine-print">Todos los planes incluyen una valoración inicial y ajustes según tu evolución.</p>
    </div></section>
    <section class="section section-tight"><div class="container"><div class="section-heading"><div><span class="section-kicker">Preguntas frecuentes</span><h2>Lo importante, claro.</h2></div></div><div class="faq">
      <details><summary>¿Tengo que estar en forma para empezar?</summary><p>No. Adaptamos el punto de partida a tu experiencia actual. No hace falta tener experiencia previa.</p></details>
      <details><summary>¿Puedo probar antes de elegir un plan?</summary><p>Sí. Puedes probar una sesión de grupo antes de elegir un plan. La conversación inicial dura unos 20 minutos y no tiene coste.</p></details>
      <details><summary>¿Cuánto cuestan las sesiones?</summary><p>El entrenamiento 1:1 cuesta 45 € por sesión, el grupo reducido 89 € al mes y el coaching online 69 € al mes.</p></details>
    </div></div></section>`,

  entrenadores: () => `
    ${pageHero("El equipo", "Personas que entrenan contigo.", "Tres estilos, una misma idea: ayudarte a entrenar con confianza y a tu propio ritmo.", '<a class="button button-primary" href="reservar.html">Conoce al equipo ↗</a>')}
    <section class="section"><div class="container"><div class="grid grid-3">
      <article class="card person-card"><div class="person-photo"><img src="Gemini_Generated_Image_m7v1wvm7v1wvm7v1.jpg" alt="Retrato de Marcos Rivas en el gimnasio"></div><div class="person-info"><span class="placeholder-label">FUERZA · TÉCNICA</span><h3>Marcos Rivas</h3><p>Le gusta convertir objetivos ambiciosos en hábitos sostenibles. En sus sesiones, la técnica y la progresión van primero.</p></div></article>
      <article class="card person-card"><div class="person-photo"><img src="Gemini_Generated_Image_wuixsrwuixsrwuix.jpg" alt="Retrato de Diego Navarro en el gimnasio"></div><div class="person-info"><span class="placeholder-label">ACONDICIONAMIENTO</span><h3>Diego Navarro</h3><p>Diseña sesiones dinámicas para trabajar resistencia, coordinación y control, siempre ajustadas a tu punto de partida.</p></div></article>
      <article class="card person-card"><div class="person-photo"><img src="Gemini_Generated_Image_k9r8zvk9r8zvk9r8.jpg" alt="Retrato de Laura Méndez en el gimnasio"></div><div class="person-info"><span class="placeholder-label">FUERZA · MOVILIDAD</span><h3>Laura Méndez</h3><p>Combina fuerza y movilidad con un enfoque cercano. Su prioridad es que cada persona entrene con seguridad y confianza.</p></div></article>
    </div></div></section>
    <section class="section section-tight"><div class="container"><div class="cta-band"><span class="section-kicker">Acompañamiento de verdad</span><h2>Tu entrenador también quiere conocerte.</h2><p>Cuéntanos qué necesitas y encontraremos juntos el formato adecuado.</p><a class="button" href="reservar.html">Reserva una valoración ↗</a></div></div></section>`,

  resultados: () => `
    ${pageHero("Progreso", "Entrena con intención. Mide lo que importa.", "El progreso no es igual para todo el mundo. En JLFit ponemos el foco en la constancia, la técnica y la confianza que construyes sesión a sesión.")}
    <section class="section"><div class="container"><div class="grid grid-3">
      <article class="card story-card"><figure class="story-image"><img src="Gemini_Generated_Image_yqy91pyqy91pyqy9.jpg" alt="Deportista revisando su progreso de entrenamiento" loading="lazy" decoding="async"></figure><div class="story-copy"><span class="quote-mark" aria-hidden="true">01</span><h3>Constancia</h3><p>Construye una rutina que encaje con tu agenda y puedas mantener en el tiempo.</p><span class="placeholder-label">HÁBITOS SOSTENIBLES</span></div></article>
      <article class="card story-card"><figure class="story-image"><img src="Gemini_Generated_Image_5uykmb5uykmb5uyk.jpg" alt="Atleta entrenando fuerza mientras sigue sus métricas" loading="lazy" decoding="async"></figure><div class="story-copy"><span class="quote-mark" aria-hidden="true">02</span><h3>Fuerza</h3><p>Aprende a moverte con control y progresa con un plan adaptado a tu nivel.</p><span class="placeholder-label">PROGRESIÓN PERSONAL</span></div></article>
      <article class="card story-card"><figure class="story-image"><img src="Gemini_Generated_Image_l6tvjgl6tvjgl6tv.jpg" alt="Deportista practicando peso muerto con seguimiento de entrenamiento" loading="lazy" decoding="async"></figure><div class="story-copy"><span class="quote-mark" aria-hidden="true">03</span><h3>Confianza</h3><p>Gana seguridad con cada sesión y descubre nuevas formas de sentirte capaz.</p><span class="placeholder-label">TU PROPIO RITMO</span></div></article>
    </div></div></section>
    <section class="section section-tight"><div class="container"><div class="quote-card"><blockquote>El mejor resultado es construir una rutina que puedas mantener.</blockquote><p>Cada plan debe adaptarse a la persona. Los resultados individuales varían.</p></div></div></section>`,

  nosotros: () => `
    ${pageHero("Sobre JLFit", "Un gimnasio cercano. Un plan hecho para ti.", "JLFit es un estudio de entrenamiento personal de barrio en Chamberí, Madrid, creado para ayudarte a entrenar mejor sin vivir en el gimnasio.", '<a class="button button-primary" href="reservar.html">Ven a conocernos ↗</a>')}
    <section class="section"><div class="container split"><div class="photo-panel about-photo-panel" role="img" aria-label="Entrenador de JLFit dando la bienvenida a una clienta"></div><div><span class="eyebrow">Nuestra filosofía</span><h2>Menos ruido. Más acompañamiento.</h2><p>La idea de JLFit parte de una pregunta sencilla: ¿y si el gimnasio se adaptara a la vida de las personas? Por eso priorizamos la constancia, la técnica y un trato cercano.</p><ul class="check-list"><li>Un ambiente acogedor para cualquier nivel.</li><li>Objetivos realistas acordados contigo.</li><li>Un equipo que escucha y adapta el entrenamiento.</li></ul></div></div></section>
    <section class="section section-tight"><div class="container"><div class="cta-band"><span class="section-kicker">JLFit · ${sampleGym.area}</span><h2>Queremos conocerte.</h2><p>Pásate por el estudio o pide una primera conversación.</p><a class="button" href="contacto.html">Cómo encontrarnos ↗</a></div></div></section>`,

  blog: () => `
    ${pageHero("Ideas para moverte", "Consejos útiles. Sin atajos mágicos.", "Pequeñas ideas para entrenar con más confianza, cuidarte y crear hábitos que duren.")}
    <section class="section"><div class="container"><div class="grid grid-3">
      <article class="card article-card"><div class="article-art"><img src="Gemini_Generated_Image_wsalrjwsalrjwsal.jpg" alt="Vista del gimnasio JLFit y su zona de entrenamiento" loading="lazy" decoding="async"></div><div class="article-body"><span class="placeholder-label">Hábitos · 4 min</span><h3>Cómo volver a entrenar sin querer hacerlo todo el primer día</h3><p>Empieza con una frecuencia realista y sube el ritmo poco a poco. La regularidad se construye con tiempo.</p><a href="entrenamiento.html">Descubre nuestro enfoque ↗</a></div></article>
      <article class="card article-card"><div class="article-art"><img src="Gemini_Generated_Image_z16xsxz16xsxz16x.jpg" alt="Material de fuerza y accesorios de entrenamiento JLFit" loading="lazy" decoding="async"></div><div class="article-body"><span class="placeholder-label">Fuerza · 5 min</span><h3>Por qué aprender la técnica importa más que levantar más peso</h3><p>Control, recorrido y progresión: tres elementos útiles para entrenar con intención.</p><a href="entrenamiento.html">Entrena con JLFit ↗</a></div></article>
      <article class="card article-card"><div class="article-art"><img src="Gemini_Generated_Image_nvgdzinvgdzinvgd.jpg" alt="Entrenadora guiando una sesión online de entrenamiento" loading="lazy" decoding="async"></div><div class="article-body"><span class="placeholder-label">Bienestar · 3 min</span><h3>¿Poco tiempo? Haz que cada sesión cuente</h3><p>Una rutina breve y sencilla puede ser más sostenible que un plan imposible de encajar.</p><a href="planes.html">Explora tus opciones ↗</a></div></article>
    </div></div></section>`,

  contacto: () => `
    ${pageHero("Contacto", "Cuéntanos qué tienes en mente.", "¿Tienes dudas sobre los entrenamientos, los horarios o qué plan te conviene? Escríbenos y te ayudamos.", '<a class="button button-primary" href="reservar.html">Reserva una valoración ↗</a>')}
    <section class="section"><div class="container grid grid-2">
      <div><span class="eyebrow">Estamos aquí</span><h2>Hablemos.</h2><ul class="contact-list"><li><strong>WhatsApp / Teléfono</strong><span>${sampleGym.phone}</span></li><li><strong>Email</strong><span>${sampleGym.email}</span></li><li><strong>Dirección</strong><span>${sampleGym.address}</span></li><li><strong>Horario</strong><span>${sampleGym.hours}</span></li><li><strong>Redes sociales</strong><span>Instagram ${sampleGym.instagram} · TikTok ${sampleGym.tiktok}</span></li></ul></div>
      ${demoForm(`${nameField}${emailField}${phoneField}<div class="field field-full"><label for="message">¿En qué podemos ayudarte?</label><textarea id="message" name="message" placeholder="Cuéntanos un poco..."></textarea></div>`, "Enviar consulta")}
    </div></section>
    <section class="section section-tight"><div class="container"><div class="map-placeholder"><div><strong>JLFit · ${sampleGym.area}</strong><p>${sampleGym.address}</p><p>Entrenamiento personal, fuerza y acondicionamiento.</p></div></div></div></section>`,

  reservar: () => `
    ${pageHero("Primera valoración", "El primer paso es una conversación.", "Cuéntanos un poco sobre ti y tus objetivos. La propuesta de JLFit incluye una conversación inicial de 20 minutos, gratuita y sin compromiso.")}
    <section class="section"><div class="container grid grid-2">
      <div><span class="eyebrow">¿Qué pasa después?</span><h2>Un comienzo sencillo.</h2><ul class="check-list"><li>Nos cuentas qué te gustaría conseguir.</li><li>Hablamos de tu experiencia y disponibilidad.</li><li>Te proponemos un formato y resolvemos tus dudas.</li></ul></div>
      ${demoForm(`${nameField}${emailField}${phoneField}${goalField}<div class="field"><label for="modality">Formato que te interesa</label><select id="modality" name="modality" required><option value="">Elige una opción</option><option>Presencial en ${sampleGym.area}</option><option>Online</option><option>Me gustaría recibir consejo</option></select></div><div class="field"><label for="availability">Disponibilidad orientativa</label><input id="availability" name="availability" placeholder="Por ejemplo, tardes entre semana"></div>`, "Solicitar valoración")}
    </div></section>`,

  clientes: () => `
    ${pageHero("Área de clientes", "Tu semana, en movimiento.", "Tu plan, tus próximas sesiones y los objetivos que te ayudan a avanzar.")}
    <section class="section"><div class="container">
      <div class="grid grid-3" style="margin-top:24px"><article class="card"><span class="section-kicker">TU PLAN</span><h2>Fuerza base</h2><p>Ciclo · Semana 2 de 4</p></article><article class="card"><span class="section-kicker">SIGUIENTE SESIÓN</span><h2>Full body A</h2><p>55 min · Fuerza y técnica · 19:00</p></article><article class="card"><span class="section-kicker">OBJETIVO DEL MES</span><h2>Crear constancia</h2><p>Completar dos sesiones semanales y revisar cómo te sientes.</p></article></div>
      <div class="section-heading" style="margin-top:65px"><div><span class="section-kicker">SEMANA DE EJEMPLO</span><h2>Tu entrenamiento.</h2></div></div>
      <div class="process-steps"><article class="process-step"><span>LUN</span><div><h3>Fuerza · cuerpo completo</h3><p>Sentadilla, empuje, tracción y trabajo de core.</p></div><small>55 MIN</small></article><article class="process-step"><span>MIÉ</span><div><h3>Movilidad y recuperación</h3><p>Sesión suave de movilidad, respiración y paseo opcional.</p></div><small>30 MIN</small></article><article class="process-step"><span>VIE</span><div><h3>Fuerza · cuerpo completo</h3><p>Bisagra de cadera, press, remo y acondicionamiento final.</p></div><small>55 MIN</small></article></div>
    </div></section>`,

  privacidad: () => `
    ${pageHero("Privacidad", "Tu información se queda en tu navegador.", "Los formularios de JLFit validan los campos localmente y muestran una confirmación visual. No se envían ni almacenan los datos.")}
    <section class="section"><div class="container">
      <div class="section" style="padding-bottom:0"><h2>Formularios</h2><p>Al enviar una consulta o una solicitud de valoración, la página comprueba los campos obligatorios y muestra un mensaje en pantalla. El formulario no realiza peticiones de red, no guarda información en cookies ni en el almacenamiento del navegador y se vacía después de mostrar la confirmación.</p><h2>Reservas, pagos y área privada</h2><p>La agenda, los pagos y el acceso de clientes no están conectados. No se crean cuentas ni se procesan transacciones.</p><h2>Contacto</h2><p>Para cualquier consulta general, utiliza la información de la página de <a href="contacto.html">Contacto</a>.</p></div>
    </div></section>`
};

const renderPage = pages[currentPage] || pages.inicio;
main.innerHTML = renderPage();
document.querySelector("#current-year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  mainNav.classList.toggle("is-open", !isExpanded);
});

document.querySelectorAll("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = form.querySelector(".form-result");
    result.textContent = "¡Listo! Tu solicitud se ha validado en esta página. No se ha enviado ni guardado ningún dato.";
    result.classList.add("is-visible");
    form.reset();
  });
});

const quizForm = document.querySelector("#quiz-form");
if (quizForm) {
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const goal = document.querySelector("#quiz-goal").value;
    const level = document.querySelector("#quiz-level").value;
    const time = document.querySelector("#quiz-time").value;
    const recommendation = goal === "deporte"
      ? "Podrías empezar con preparación física orientada a tu deporte y sesiones adaptadas a tu calendario."
      : goal === "fuerza"
        ? "Podrías empezar con un plan de fuerza progresivo, ajustado a tu experiencia y disponibilidad."
        : goal === "energia"
          ? "Podrías empezar con acondicionamiento general y objetivos de actividad que puedas sostener."
          : "Podrías empezar con sesiones guiadas para crear una rutina gradual y ganar confianza.";
    const experience = level === "nuevo" ? " Empezaremos desde tu nivel actual." : " Revisaremos tu experiencia para ajustar el plan.";
    const schedule = time === "poco" ? " Con 1–2 sesiones semanales podemos planificar un comienzo realista." : " Organizaremos las sesiones según tu disponibilidad.";
    document.querySelector("#quiz-result").textContent = `${recommendation}${experience}${schedule} Es una orientación inicial: reserva una valoración para hablarlo con el equipo.`;
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}