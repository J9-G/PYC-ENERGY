/**
 * ============================================
 * I18N TRANSLATIONS
 * ============================================
 * This file contains all translatable strings.
 * Edit the "es" (Spanish) and "en" (English) values
 * to match your organization's content.
 *
 * CUSTOMIZE: Replace all [placeholder] values with your real content.
 */

const appBase = `${import.meta.env.BASE_URL.replace(/\/+$/, "")}/`;

export const translations = {
  // ========================================
  // NAVIGATION
  // ========================================
  "nav.history": { es: "Servicios", en: "Services" },
  "nav.structure": { es: "Nosotros", en: "About Us" },
  "nav.gallery": { es: "Proyectos", en: "Projects" },
  "nav.contact": { es: "Contacto", en: "Contact" },
  "nav.portal": { es: "Portal P&C", en: "P&C Portal" },
  "nav.menu": { es: "Menú de navegación", en: "Navigation menu" },
  "lang.toggle": { es: "Cambiar idioma", en: "Change language" },
  "theme.toggle": { es: "Cambiar tema", en: "Change theme" },
  "support.title": { es: "¿Necesitas ayuda?", en: "Need help?" },
  "support.close": { es: "Cerrar", en: "Close" },
  "support.whatsapp": { es: "Atención por WhatsApp", en: "WhatsApp support" },
  "support.quote": { es: "Cotización inmediata", en: "Quick quote" },
  "support.open": {
    es: "Abrir soporte de WhatsApp",
    en: "Open WhatsApp support",
  },
  "portal.title": {
    es: "Portal de Operaciones - P&C Energy",
    en: "Operations Portal - P&C Energy",
  },
  "portal.image-alt": { es: "Paneles solares", en: "Solar panels" },
  "portal.back": { es: "Volver al inicio", en: "Back to home" },
  "portal.heading": { es: "Portal P&C", en: "P&C Portal" },
  "portal.description": {
    es: "Acceso exclusivo para el personal administrativo y operativo de P&C Energy.",
    en: "Exclusive access for P&C Energy administrative and operations staff.",
  },
  "portal.welcome": { es: "Bienvenido", en: "Welcome" },
  "portal.login.description": {
    es: "Ingresa con tu cuenta corporativa para continuar",
    en: "Sign in with your corporate account to continue",
  },
  "portal.google": { es: "Acceder con Google", en: "Continue with Google" },
  "portal.google.pending": {
    es: "La conexión con Google Workspace / Firebase aún no está configurada.",
    en: "Google Workspace / Firebase sign-in has not been configured yet.",
  },
  "portal.restricted": { es: "Acceso restringido", en: "Restricted access" },
  "portal.support": {
    es: "Si tienes problemas para acceder a tu cuenta corporativa, contacta al administrador de sistemas de P&C Energy.",
    en: "If you have trouble accessing your corporate account, contact the P&C Energy system administrator.",
  },
  "nav.subtitle": { es: "Soluciones Tecnológicas e Ingeniería Sostenible", en: "Sustainable Technology and Engineering Solutions" },

  // ========================================
  // HERO
  // ========================================
  "hero.title": { es: "P&C Energy", en: "P&C Energy" },
  "hero.image-alt": { es: "Infraestructura energética", en: "Energy infrastructure" },
  "hero.subtitle": { es: "Soluciones Tecnológicas e Ingeniería Sostenible", en: "Sustainable Technology and Engineering Solutions" },
  "hero.desc": {
    es: "Somos una compañía líder en el mercado energético colombiano, comprometida con el desarrollo sostenible, la eficiencia operativa y la transición energética del país.",
    en: "We are a leading company in Colombia's energy market, committed to sustainable development, operational efficiency, and the country's energy transition.",
  },
  "hero.cta1": { es: "Nuestros Servicios", en: "Our Services" },
  "hero.cta2": { es: "Contacto", en: "Contact" },

  // ========================================
  // CONTACT
  // ========================================
  "contact.project.title": { es: "¿Tienes un proyecto?", en: "Have a project?" },
  "contact.project.subtitle": {
    es: "Escríbenos y nuestro equipo te asesorará.",
    en: "Write to us and our team will be glad to assist you.",
  },
  "contact.phone.label": { es: "Línea de atención", en: "Customer support" },
  "contact.location": { es: "Bogotá - Colombia", en: "Bogotá, Colombia" },
  "contact.map.open": { es: "Abrir en Maps ↗", en: "Open in Maps ↗" },
  "contact.form.title": { es: "Envíanos un mensaje", en: "Send us a message" },
  "contact.form.name": { es: "Nombre completo *", en: "Full name *" },
  "contact.form.name.placeholder": { es: "Ej. Juan Pérez", en: "e.g. John Smith" },
  "contact.form.phone": { es: "Teléfono", en: "Phone" },
  "contact.form.phone.placeholder": { es: "Ej. 300 123 4567", en: "e.g. 300 123 4567" },
  "contact.form.email": { es: "Correo electrónico *", en: "Email address *" },
  "contact.form.email.placeholder": {
    es: "tucorreo@empresa.com",
    en: "you@company.com",
  },
  "contact.form.message": { es: "Mensaje *", en: "Message *" },
  "contact.form.message.placeholder": {
    es: "¿En qué te podemos ayudar?",
    en: "How can we help you?",
  },
  "contact.form.privacy": {
    es: `Acepto el <a href="${appBase}politica-de-datos" target="_blank">tratamiento y política de datos</a>. *`,
    en: `I accept the <a href="${appBase}politica-de-datos" target="_blank">data processing and privacy policy</a>. *`,
  },
  "contact.form.submit": { es: "Enviar Mensaje →", en: "Send Message →" },

  // ========================================
  // HOMEPAGE
  // ========================================
  "home.history.label": { es: "Como lo hacemos", en: "How We Do It" },
  "home.history.title": {
    es: '¿Como se realizan <span class="text-primary">Nuestros Proyectos?</span>',
    en: 'How We Execute <span class="text-primary">Our Projects</span>',
  },
  "home.history.desc": {
    es: "Analizamos las necesidades energéticas y operativas de tu empresa, evaluando el estado actual para diseñar una solución a la medida con enfoque en sostenibilidad y eficiencia.",
    en: "We analyze your company's energy and operational needs, assessing the current state to design a tailored solution with a focus on sustainability and efficiency.",
  },
  "home.history.cta": { es: "Conocenos más", en: "Learn More" },

  "home.org.label": { es: "Organización", en: "Organization" },
  "home.org.title": {
    es: 'Divisiones <span class="text-primary">[Type]</span>',
    en: '<span class="text-primary">[Type]</span> Divisions',
  },
  "home.org.desc": {
    es: "[Unit Name] cuenta con tres divisiones distribuidas en diferentes regiones.",
    en: "[Unit Name] oversees three divisions spread across multiple regions.",
  },
  "home.org.link": { es: "Ver todo →", en: "View All →" },

  "home.gallery.label": { es: "Documentación", en: "Documentation" },
  "home.gallery.title": {
    es: 'Galería de <span class="text-primary">Proyectos</span>',
    en: 'Project <span class="text-primary">Gallery</span>',
  },
  "home.gallery.link": { es: "Ver todos los proyectos →", en: "View All Projects →" },

  // ========================================
  // DIVISION CARDS
  // ========================================
  "card.div1.desc": {
    es: "Supervisa unidades operativas en la región occidental, incluida la seguridad de zonas estratégicas.",
    en: "Commands operational units in the western region, including strategic area security.",
  },
  "card.div2.desc": {
    es: "División especializada en operaciones mecanizadas, conocida como [Division Nickname].",
    en: 'A specialized and mechanized division, known as "[Division Nickname]."',
  },
  "card.div3.desc": {
    es: "La división más reciente, responsable de la defensa de la región oriental.",
    en: "The newest division, responsible for the defense of the eastern territory.",
  },
  "card.detail": { es: "Detalles de la unidad", en: "Unit Details" },

  // Structure page specific cards
  "card.div1.desc.struktur": {
    es: "Supervisa unidades operativas en la región occidental, incluida la seguridad de zonas estratégicas.",
    en: "Commands operational units in the western region, including strategic area security.",
  },
  "card.div2.desc.struktur": {
    es: "Está especializada en operaciones mecanizadas y cuenta con capacidades específicas. Se conoce como [Division Nickname].",
    en: 'Specializes in airborne and mechanized operations. Known by the name "[Division Nickname]."',
  },
  "card.div3.desc.struktur": {
    es: "La división más reciente, responsable de la defensa de la región oriental.",
    en: "The newest division, responsible for the defense of the eastern territory.",
  },

  // ========================================
  // TIMELINE
  // ========================================
  "timeline.1.tag": { es: "INSPECCIÓN", en: "INSPECTION" },
  "timeline.1.title": { es: "Inspección visual y Reconocimiento del Terreno", en: "Visual Inspection and Terrain Recognition" },
  "timeline.1.desc": {
    es: "Se recopila toda la información técnica, física y estructural de un instalación existente o del terreno donde se realizará un proyecto.",
    en: "Established by official decree as the strategic reserve corps under the command of [Commander Name].",
  },
  "timeline.2.tag": { es: "DISEÑO", en: "DESIGN" },
  "timeline.2.title": { es: "Diseño del Sistema", en: "System Design" },
  "timeline.2.desc": {
    es: "Modelamos y calculamos la solucion en planos detallados, optimizando los recursos economicos y garantizando el cumplimiento estricto de las normastivas vigentes.",
    en: "We model and calculate the engineering solution in detailed drawings, optimizing economic resources and ensuring strict compliance with current regulations.",
  },
  "timeline.3.tag": { es: "EJECUCIÓN", en: "EXECUTION" },
  "timeline.3.title": { es: "Instalación, Montaje y Puesta en Servicio", en: "Installation, Assembly and Commissioning" },
  "timeline.3.desc": {
    es: "El nombre oficial cambió a [Full Official Name], lo que marcó una nueva etapa de reestructuración organizativa.",
    en: "The name was officially changed to [Full Official Name], marking a new era of organizational restructuring.",
  },
  "timeline.4.tag": { es: "OPERACIÓN", en: "OPERATION" },
  "timeline.4.title": { es: "Operación [Name]", en: "Operation [Name]" },
  "timeline.4.desc": {
    es: "Desempeñó un papel clave en operaciones de seguridad fronteriza e integración territorial.",
    en: "Played a key role in border security operations and territorial integration.",
  },
  "timeline.5.tag": { es: "INTERNACIONAL", en: "INTERNATIONAL" },
  "timeline.5.title": { es: "Misiones de paz", en: "Peacekeeping Missions" },
  "timeline.5.year": { es: "Actualmente", en: "Now" },
  "timeline.5.desc": {
    es: "El personal forma parte de contingentes en misiones internacionales de paz en distintos países.",
    en: "Soldiers serve as part of international peacekeeping contingents in missions worldwide.",
  },

  // ========================================
  // GALLERY
  // ========================================
  "gallery.img1": { es: "Trabajos en media y baja tensión", en: "Medium- and Low-Voltage Work" },
  "gallery.img2": { es: "Inspecciones con dron", en: "Drone Inspections" },
  "gallery.img3": { es: "Instalación de cargadores eléctricos", en: "Electric Vehicle Charger Installation" },
  "gallery.img5": { es: "Mantenimiento Eléctrico", en: "Electrical Maintenance" },
  "gallery.img4": { es: "Energía Solar", en: "Solar Energy" },
  "gallery.img6": { es: "Redes de Distribución", en: "Distribution Networks" },

  // ========================================
  // SERVICES PAGE
  // ========================================
  "services.label": { es: "Servicios", en: "Services" },
  "services.hero.title": {
    es: 'Energía que <span class="text-brand-gold">Impulsa</span>',
    en: 'Energy that <span class="text-brand-gold">powers</span>',
  },
  "services.hero.subtitle": {
    es: "Ingeniería, infraestructura eléctrica y soluciones sostenibles para cada proyecto.",
    en: "Engineering, electrical infrastructure, and sustainable solutions for every project.",
  },
  "services.hero.cta": {
    es: "Cotiza tu proyecto",
    en: "Request a quote for your project",
  },
  "services.lines.label": {
    es: "Nuestras capacidades",
    en: "Our capabilities",
  },
  "services.lines.title": {
    es: 'Soluciones para <span class="text-primary">desafíos energéticos</span>',
    en: 'Solutions for every <span class="text-primary">energy challenge</span>',
  },
  "services.lines.subtitle": {
    es: "Integramos experiencia técnica y ejecución para acompañar proyectos de principio a fin.",
    en: "We combine technical expertise and execution to support projects from start to finish.",
  },
  "services.network.category": {
    es: "Redes de distribución",
    en: "Distribution networks",
  },
  "services.network.title": {
    es: 'Redes de <span class="text-primary">distribución</span>',
    en: '<span class="text-primary">Power distribution</span> networks',
  },
  "services.network.image-alt": {
    es: "Técnicos trabajando en una línea eléctrica aérea",
    en: "Technicians working on an overhead power line",
  },
  "services.network.p1": {
    es: "Diseñamos, construimos y adecuamos redes de distribución de media y baja tensión para conectar infraestructura con una operación confiable.",
    en: "We design, build, and upgrade medium- and low-voltage distribution networks to connect infrastructure and support reliable operations.",
  },
  "services.network.p2": {
    es: "Integramos montaje, modernización y atención técnica de redes, priorizando la seguridad y las especificaciones de cada proyecto.",
    en: "We provide network installation, modernization, and technical services, with a focus on safety and each project's specifications.",
  },
  "services.solar.category": {
    es: "Energía solar fotovoltaica",
    en: "Solar photovoltaic energy",
  },
  "services.solar.title": {
    es: 'Energía <span class="text-primary">solar</span>',
    en: '<span class="text-primary">Solar</span> energy',
  },
  "services.solar.image-alt": {
    es: "Paneles de un sistema de energía solar",
    en: "Panels in a solar energy system",
  },
  "services.solar.p1": {
    es: "Desarrollamos soluciones fotovoltaicas para proyectos comerciales e industriales: análisis, ingeniería, instalación e integración de equipos.",
    en: "We develop photovoltaic solutions for commercial and industrial projects, including assessment, engineering, installation, and equipment integration.",
  },
  "services.solar.p2": {
    es: "Cada sistema se plantea de acuerdo con las condiciones del sitio, el consumo y los objetivos de eficiencia del cliente.",
    en: "Each system is planned around site conditions, energy use, and the client's efficiency goals.",
  },
  "services.maintenance.category": {
    es: "Mantenimiento eléctrico",
    en: "Electrical maintenance",
  },
  "services.maintenance.title": {
    es: 'Mantenimiento <span class="text-primary">eléctrico</span>',
    en: '<span class="text-primary">Electrical</span> maintenance',
  },
  "services.maintenance.image-alt": {
    es: "Técnico inspeccionando un tablero eléctrico",
    en: "Technician inspecting an electrical panel",
  },
  "services.maintenance.p1": {
    es: "Realizamos montaje y mantenimiento de instalaciones eléctricas, tableros y equipos con personal especializado.",
    en: "We install and maintain electrical systems, panels, and equipment with specialized personnel.",
  },
  "services.maintenance.p2": {
    es: "Las inspecciones y acciones preventivas ayudan a identificar riesgos y cuidar la seguridad y continuidad de las instalaciones.",
    en: "Inspections and preventive work help identify risks and support the safety and continuity of facilities.",
  },
  "services.process.label": { es: "Nuestro proceso", en: "Our process" },
  "services.process.title": {
    es: 'Del diseño a la <span class="text-primary">puesta en marcha</span>',
    en: 'From design to <span class="text-primary">commissioning</span>',
  },
  "services.process.subtitle": {
    es: "Un enfoque ordenado y colaborativo para responder a los objetivos de cada cliente.",
    en: "A structured, collaborative approach tailored to each client's goals.",
  },
  "services.process.step1.title": { es: "Diagnóstico", en: "Assessment" },
  "services.process.step1.desc": {
    es: "Analizamos el alcance, las condiciones del sitio y las necesidades técnicas.",
    en: "We assess the scope, site conditions, and technical requirements.",
  },
  "services.process.step2.title": { es: "Ingeniería", en: "Engineering" },
  "services.process.step2.desc": {
    es: "Definimos la solución, los recursos y los criterios de ejecución.",
    en: "We define the solution, resources, and execution criteria.",
  },
  "services.process.step3.title": { es: "Ejecución", en: "Implementation" },
  "services.process.step3.desc": {
    es: "Coordinamos la instalación o intervención con foco en seguridad y calidad.",
    en: "We coordinate installation or service work with a focus on safety and quality.",
  },
  "services.process.step4.title": { es: "Acompañamiento", en: "Ongoing support" },
  "services.process.step4.desc": {
    es: "Verificamos resultados y brindamos soporte técnico.",
    en: "We verify results and provide technical support.",
  },
  "services.commitment.label": {
    es: "Nuestro compromiso",
    en: "Our commitment",
  },
  "services.commitment.title": {
    es: 'Energía con <span class="text-brand-gold">responsabilidad</span>',
    en: 'Energy delivered with <span class="text-brand-gold">responsibility</span>',
  },
  "services.commitment.safety.title": {
    es: "Seguridad como prioridad",
    en: "Safety first",
  },
  "services.commitment.safety.desc": {
    es: "Planificación y ejecución atentas a los riesgos eléctricos.",
    en: "Planning and execution attentive to electrical risks.",
  },
  "services.commitment.quality.title": {
    es: "Calidad técnica",
    en: "Technical quality",
  },
  "services.commitment.quality.desc": {
    es: "Soluciones alineadas con los requisitos de cada proyecto.",
    en: "Solutions aligned with each project's requirements.",
  },
  "services.commitment.continuity.title": {
    es: "Continuidad operativa",
    en: "Operational continuity",
  },
  "services.commitment.continuity.desc": {
    es: "Trabajo orientado a mantener instalaciones confiables.",
    en: "Work focused on maintaining reliable facilities.",
  },
  "services.commitment.sustainability.title": {
    es: "Sostenibilidad",
    en: "Sustainability",
  },
  "services.commitment.sustainability.desc": {
    es: "Integramos alternativas que contribuyen a la transición energética.",
    en: "We integrate solutions that contribute to the energy transition.",
  },
  "services.commitment.cta-text": {
    es: "¿Tienes un proyecto energético en mente?",
    en: "Have an energy project in mind?",
  },
  "services.commitment.cta": {
    es: "Contacta a nuestro equipo",
    en: "Contact our team",
  },

  // ========================================
  // SEJARAH PAGE
  // ========================================
  "sejarah.label": { es: "Historia", en: "History" },
  "sejarah.title": {
    es: 'De [Original Name] <span class="text-brand-gold">a [Unit Name]</span>',
    en: 'From [Original Name] <span class="text-brand-gold">to [Unit Name]</span>',
  },
  "sejarah.subtitle": {
    es: "Más de seis décadas de trayectoria como fuerza de reserva estratégica.",
    en: "Over six decades as a strategic reserve force.",
  },

  "sejarah.ch1.year": { es: "1961", en: "1961" },
  "sejarah.ch1.title": {
    es: 'El inicio de la <span class="text-primary">formación</span>',
    en: 'The <span class="text-primary">Founding</span>',
  },
  "sejarah.ch1.p1": {
    es: "A comienzos de la década de 1960, los mandos reconocieron la necesidad de una unidad de reserva estratégica que pudiera desplegarse rápidamente en todo el territorio.",
    en: "In the early 1960s, leadership recognized the need for a strategic reserve unit that could be rapidly deployed across the nation.",
  },
  "sejarah.ch1.p2": {
    es: 'Mediante decreto oficial del <strong class="text-base-content">[Date]</strong>, se creó <strong class="text-base-content">[Original Unit Name]</strong>. Su primer comandante fue [Commander Name].',
    en: 'By official decree dated <strong class="text-base-content">[Date]</strong>, the <strong class="text-base-content">[Original Unit Name]</strong> was established. Its first commander was [Commander Name].',
  },
  "sejarah.ch1.caption": { es: "Contingente — [Location]", en: "Contingent — [Location]" },

  "sejarah.ch2.year": { es: "1963", en: "1963" },
  "sejarah.ch2.title": {
    es: 'Se convierte en <span class="text-primary">[UNIT NAME]</span>',
    en: 'Becoming <span class="text-primary">[UNIT NAME]</span>',
  },
  "sejarah.ch2.p1": {
    es: 'El <strong class="text-base-content">[Date]</strong>, el nombre oficial cambió a <strong class="text-base-content">[Full Official Name]</strong>. Este cambio coincidió con una reestructuración organizativa.',
    en: 'On <strong class="text-base-content">[Date]</strong>, the name was officially changed to <strong class="text-base-content">[Full Official Name]</strong>. This renaming coincided with an organizational restructuring.',
  },
  "sejarah.ch2.p2": {
    es: "Desde entonces, esta unidad es uno de los principales comandos responsables de ejecutar operaciones estratégicas.",
    en: "Since then, the unit has served as one of the primary commands, tasked with conducting strategic-level operations.",
  },
  "sejarah.ch2.caption": { es: "Ejercicio de tiro de artillería", en: "Artillery Live-Fire Exercise" },

  "sejarah.ch3.year": { es: "Actualidad", en: "Present" },
  "sejarah.ch3.title": {
    es: 'Equipamiento <span class="text-primary">moderno</span>',
    en: 'Modern <span class="text-primary">Equipment</span>',
  },
  "sejarah.ch3.p1": {
    es: 'Actualmente, la unidad opera diversos equipos modernos, como <strong class="text-base-content">[main battle tanks]</strong>, artillería autopropulsada y lanzacohetes múltiples.',
    en: 'Today, the unit operates modern equipment including <strong class="text-base-content">[main battle tanks]</strong>, self-propelled artillery, and multiple rocket launcher systems.',
  },
  "sejarah.ch3.p2": {
    es: 'Además de las labores de defensa nacional, el personal participa en <strong class="text-base-content">misiones internacionales de paz</strong> en distintos países.',
    en: 'Beyond domestic defense, soldiers serve in <strong class="text-base-content">international peacekeeping missions</strong> in various countries.',
  },
  "sejarah.ch3.caption": { es: "[Equipment Name]", en: "[Equipment Name]" },

  "sejarah.chrono.label": { es: "Cronología", en: "Chronology" },
  "sejarah.chrono.title": {
    es: 'Hitos de la <span class="text-primary">historia</span>',
    en: 'Key <span class="text-primary">Milestones</span>',
  },
  "sejarah.stat1.label": { es: "Años de actividad", en: "Years Active" },
  "sejarah.stat2.label": { es: "Divisiones", en: "Divisions" },
  "sejarah.stat3.label": { es: "Misiones", en: "Missions" },

  // ========================================
  // STRUKTUR PAGE
  // ========================================
  "struktur.label": { es: "Organización", en: "Organization" },
  "struktur.title": {
    es: 'Estructura de <span class="text-primary">mando</span>',
    en: 'Command <span class="text-primary">Structure</span>',
  },
  "struktur.desc": {
    es: "[Unit Name] está dirigida por un comandante que reporta directamente a [Superior].",
    en: "[Unit Name] is led by a Commander, reporting directly to [Superior].",
  },
  "struktur.div.title": {
    es: 'Divisiones <span class="text-accent">[Type]</span>',
    en: '<span class="text-accent">[Type]</span> Divisions',
  },
  "struktur.div.desc": {
    es: "[Unit Name] cuenta con tres divisiones, cada una ubicada en una región distinta.",
    en: "[Unit Name] oversees three divisions, each headquartered in different regions.",
  },
  "struktur.cmd.title": { es: "Comandante de [Unit Name]", en: "[Unit Name] Commander" },
  "struktur.cmd.desc": {
    es: "El comandante tiene el rango de [Rank] y reporta directamente a [Superior]. Bajo su mando están el subcomandante, el jefe de Estado Mayor y las secciones especializadas.",
    en: "The Commander holds the rank of [Rank] and reports directly to [Superior]. Under the Commander are the Deputy Commander, Chief of Staff, and specialized staff sections.",
  },
  "struktur.cmd.list1": { es: "— Inspectoría", en: "— Inspectorate" },
  "struktur.cmd.list2": { es: "— Estado Mayor (Inteligencia, Operaciones, Personal, Logística y Planificación)", en: "— General Staff (Intelligence, Operations, Personnel, Logistics, Planning)" },
  "struktur.cmd.list3": { es: "— Unidades de apoyo (Administración, Comunicaciones, etc.)", en: "— Support Units (Administration, Communications, etc.)" },
  "struktur.cmd.badge": { es: "Cadena de mando", en: "Chain of Command" },

  // ========================================
  // ABOUT PAGE HERO
  // ========================================
  "nosotros.hero.label": { es: "Quiénes somos", en: "About us" },
  "nosotros.hero.title": {
    es: 'Energía que impulsa <span class="text-brand-gold">P&C</span>',
    en: 'Powering Progress <span class="text-brand-gold">with P&C</span>',
  },
  "nosotros.hero.description": {
    es: "Conectamos la ingeniería avanzada con la seguridad, normativa y eficiencia que tu proyecto necesita para operar al máximo rendimiento.",
    en: "We combine advanced engineering, safety, regulatory compliance, and efficiency to help your project perform at its best.",
  },
  "nosotros.hero.cta": {
    es: "Conoce nuestros servicios",
    en: "Explore our services",
  },

  // ========================================
  // Project PAGE
  // ========================================
  "galeri.label": { es: "Proyectos", en: "Projects" },
  "galeri.title": {
    es: 'Galería de <span class="text-brand-gold">Proyectos</span>',
    en: 'Project <span class="text-brand-gold">Gallery</span>',
  },
  "galeri.desc": {
    es: "Gestión integral de operaciones: desde la proyección y planificación hasta la ejecución del proyecto.",
    en: "Comprehensive operations management: from forecasting and planning to project execution.",
  },
  "galeri.showing": { es: "Toda la documentación", en: "All Documentation" },
  "galeri.filter.all": { es: "Todos", en: "All" },
  "galeri.filter.training": { es: "Entrenamientos", en: "Training" },
  "galeri.filter.ops": { es: "Operaciones", en: "Operations" },
  "galeri.filter.un": { es: "Misiones internacionales", en: "International Missions" },
  "galeri.note.title": { es: "Nota", en: "Note" },
  "galeri.note.desc": {
    es: "Todas las fotografías de esta página proceden de fuentes públicas y se utilizan con fines educativos.",
    en: "All photos on this page are sourced from public documentation and used for educational purposes.",
  },

  // ========================================
  // FOOTER
  // ========================================
  "footer.copyright": { es: "© P&C Energy SAS — 2025", en: "© P&C Energy SAS — 2025" },
  "footer.disclaimer": {
    es: "Soluciones Tecnológicas e Ingeniería Sostenible",
    en: "Technological Solutions and Sustainable Engineering",
  },
};
