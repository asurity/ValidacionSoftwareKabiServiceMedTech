// ==========================================================================
// LÓGICA DE NAVEGACIÓN Y ANIMACIÓN DE SLIDES
// ==========================================================================

let currentSlide = 0;
const slides = Array.from(document.querySelectorAll('.slide'));
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const counter = document.getElementById('slideCounter');

/**
 * Inicializa la presentación mostrando la portada (slide-0)
 */
function initSlides() {
    currentSlide = 0;
    slides.forEach((s, i) => {
        s.classList.remove('in', 'out', 'showing', 'active');
        if (i === currentSlide) {
            s.classList.add('showing');
            requestAnimationFrame(() => s.classList.add('in'));
        }
    });
    updateButtons();
    updateCounter();
    updateDate();
}

/**
 * Navega a una diapositiva específica con animación
 * @param {number} nextIndex - Índice de la diapositiva destino
 */
function goToSlide(nextIndex) {
    if (nextIndex < 0 || nextIndex >= slides.length || nextIndex === currentSlide) return;

    const outgoing = slides[currentSlide];
    const incoming = slides[nextIndex];

    // 1. Prepara la siguiente slide para animación de entrada
    incoming.classList.add('showing');

    // 2. Inicia animación de salida en la slide actual
    outgoing.classList.remove('in');
    outgoing.classList.add('out');

    // 3. Cuando termina la animación de salida, oculta la actual y muestra la siguiente
    const onOutEnd = (e) => {
        if (e.target !== outgoing) return;
        outgoing.classList.remove('showing', 'out');
        outgoing.removeEventListener('transitionend', onOutEnd);

        // Start incoming animation
        requestAnimationFrame(() => {
            incoming.classList.add('in');
        });
    };

    // Fallback con setTimeout para asegurar la transición aunque no se dispare el evento
    setTimeout(() => {
        outgoing.classList.remove('showing', 'out');
        incoming.classList.add('in');
    }, 400);

    currentSlide = nextIndex;
    updateButtons();
    updateCounter();
}

/**
 * Cambia de diapositiva en la dirección especificada
 * @param {number} direction - Dirección del cambio (-1 para anterior, 1 para siguiente)
 */
function changeSlide(direction) {
    let next = currentSlide + direction;
    if (next < 0) next = 0; // No permite saltos circulares
    if (next >= slides.length) next = slides.length - 1;
    goToSlide(next);
}

/**
 * Actualiza el estado de los botones de navegación
 */
function updateButtons() {
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
}

/**
 * Actualiza el contador de diapositivas (ej: 2/7)
 */
function updateCounter() {
    if (!counter) return;
    counter.textContent = (currentSlide + 1) + '/' + slides.length;
}

/**
 * Actualiza las fechas en la portada y el footer
 */
function updateDate() {
    const d = new Date();
    const opt = { year: 'numeric', month: 'short', day: 'numeric' };
    const elDoc = document.getElementById('docDate');
    const elCover = document.getElementById('coverDate');
    if (elDoc) elDoc.textContent = d.toLocaleDateString('es-ES', opt);
    if (elCover) elCover.textContent = d.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}

// ==========================================================================
// FULLSCREEN TOGGLE
// ==========================================================================

/**
 * Lógica para alternar pantalla completa (fullscreen)
 */
(function() {
    const btn = document.getElementById('fsToggle');
    if (!btn) return;

    function isFullscreen() {
        return document.fullscreenElement || 
               document.webkitFullscreenElement || 
               document.mozFullScreenElement || 
               document.msFullscreenElement;
    }

    function updateLabel() {
        btn.textContent = isFullscreen() ? '⤡' : '⤢';
    }

    btn.addEventListener('click', () => {
        if (!isFullscreen()) {
            const el = document.documentElement;
            if (el.requestFullscreen) el.requestFullscreen();
            else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
            else if (el.mozRequestFullScreen) el.mozRequestFullScreen();
            else if (el.msRequestFullscreen) el.msRequestFullscreen();
        } else {
            if (document.exitFullscreen) document.exitFullscreen();
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
            else if (document.mozCancelFullScreen) document.mozCancelFullScreen();
            else if (document.msExitFullscreen) document.msExitFullscreen();
        }
    });

    document.addEventListener('fullscreenchange', updateLabel);
    document.addEventListener('webkitfullscreenchange', updateLabel);
    document.addEventListener('mozfullscreenchange', updateLabel);
    updateLabel();
})();

// ==========================================================================
// SISTEMA DE COMPONENTES PARA SLIDES DE 2 COLUMNAS
// ==========================================================================

/**
 * Genera el HTML completo para una slide con layout de 2 columnas
 * @param {Object} config - Configuración de la slide
 * @param {string} config.title - Título principal de la slide
 * @param {string} config.subtitle - Subtítulo descriptivo
 * @param {string} config.days - Días estimados (ej: "15 DÍAS")
 * @param {Array} config.items - Array de 2 items con su contenido
 * @param {string} config.items[].icon - Nombre del icono Lucide
 * @param {string} config.items[].title - Título del item
 * @param {string} config.items[].description - Descripción breve
 * @param {Array} config.items[].bullets - Array de bullets (strings o objetos {title, text})
 * @returns {string} HTML completo de la slide
 */
function generateTwoColumnSlide(config) {
    const itemsHTML = config.items.map(item => {
        const bulletsHTML = item.bullets.map(bullet => {
            if (typeof bullet === 'string') {
                return `<li>${bullet}</li>`;
            } else {
                return `<li><strong>${bullet.title}:</strong> ${bullet.text}</li>`;
            }
        }).join('');

        return `
            <div class="list-item">
                <div class="icon-container"><i data-lucide="${item.icon}"></i></div>
                <div>
                    <span class="list-item-title">${item.title}</span>
                    <p style="margin: 8px 0; font-size: 0.95rem;">${item.description}</p>
                    <ul class="nested-doc-list">
                        ${bulletsHTML}
                    </ul>
                </div>
            </div>
        `;
    }).join('');

    return `
        <h1>${config.title}</h1>
        <h2>${config.subtitle}</h2>
        <div class="days-banner">
            📅 DÍAS ESTIMADOS: ${config.days}
        </div>
        <div class="two-column-grid">
            ${itemsHTML}
        </div>
    `;
}

/**
 * Inicializa una slide con el sistema de componentes de 2 columnas
 * @param {string} slideId - ID del elemento slide (ej: 'slide-1')
 * @param {Object} config - Configuración (ver generateTwoColumnSlide)
 */
function initializeTwoColumnSlide(slideId, config) {
    const slideElement = document.getElementById(slideId);
    if (!slideElement) {
        console.error(`Slide ${slideId} no encontrada`);
        return;
    }
    
    // Agregar clase del componente
    slideElement.classList.add('two-column-layout');
    
    // Generar e insertar el HTML
    slideElement.innerHTML = generateTwoColumnSlide(config);
    
    // Re-renderizar iconos Lucide
    if (window.lucide) {
        lucide.createIcons();
    }
}

// ==========================================================================
// COMPONENTE DE SLIDE DE ESTADO/STATUS
// ==========================================================================

/**
 * Genera el HTML completo para una slide de estado/status
 * @param {Object} config - Configuración de la slide de estado
 * @param {string} config.icon - Nombre del icono Lucide para mostrar (ej: 'list-checks', 'clock', 'alert-circle')
 * @param {string} config.title - Título principal (ej: 'ESTADO ACTUAL', 'PRÓXIMOS PASOS')
 * @param {string} config.subtitle - Texto descriptivo principal
 * @param {string} [config.footerText] - Texto adicional opcional al final
 * @returns {string} HTML completo de la slide
 */
function generateStatusSlide(config) {
    const footerHTML = config.footerText ? `
        <p style="font-size: 1.2rem; color: var(--light-text-color); margin-top: 30px;">
            ${config.footerText}
        </p>
    ` : '';

    return `
        <div class="current-status-icon">
            <i data-lucide="${config.icon}"></i>
        </div>
        <h1>${config.title}</h1>
        <h2>${config.subtitle}</h2>
        ${footerHTML}
    `;
}

/**
 * Inicializa una slide con el componente de estado/status
 * @param {string} slideId - ID del elemento slide (ej: 'slide-6')
 * @param {Object} config - Configuración (ver generateStatusSlide)
 */
function initializeStatusSlide(slideId, config) {
    const slideElement = document.getElementById(slideId);
    if (!slideElement) {
        console.error(`Slide ${slideId} no encontrada`);
        return;
    }
    
    // Generar e insertar el HTML
    slideElement.innerHTML = generateStatusSlide(config);
    
    // Re-renderizar iconos Lucide
    if (window.lucide) {
        lucide.createIcons();
    }
}

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================

// Inicializa los slides cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    initSlides();
    
    // Configuración para Slide 1: FASE 1 (1/2)
    initializeTwoColumnSlide('slide-1', {
        title: 'FASE 1: PLANIFICACIÓN Y ESPECIFICACIÓN (1/2)',
        subtitle: 'Esta fase establece el marco, el alcance y la estrategia de validación, asegurando que se aplique un enfoque basado en riesgos. El objetivo es justificar por qué y definir qué se validará.',
        days: '15 DÍAS (Días 1-15 del cronograma total de 48 días)',
        items: [
            {
                icon: 'database',
                title: '1.1 Recopilación de Información y Determinación de Impacto (Días 1-2)',
                description: 'Se clasifica el sistema y su riesgo GxP antes de definir la estrategia.',
                bullets: [
                    { title: 'Recopilación de Información del Sistema', text: 'El Líder de Validación solicita información clave (URS, manuales, inventario).' },
                    { title: 'Determinación de Relevancia e Impacto GxP', text: 'Clasificación del sistema según nivel de impacto (Alto/Medio/Bajo).' },
                ]
            },
            {
                icon: 'layers',
                title: '1.2 Categorización y Estrategia de Esfuerzo (Día 3)',
                description: 'Se utiliza la guía GAMP® 5 para clasificar el software y determinar el nivel de esfuerzo de validación.',
                bullets: [
                    { title: 'Categorización GAMP 5', text: 'Software Categoría 5 (Producto Personalizado).' },
                    { title: 'Estrategia de Validación', text: 'Categoría 5 + Impacto Alto = Validación Exhaustiva (Riesgo CRÍTICO).' },
                ]
            }
        ]
    });
    
    // Configuración para Slide 2: FASE 1 (2/2)
    initializeTwoColumnSlide('slide-2', {
        title: 'FASE 1: PLANIFICACIÓN Y ESPECIFICACIÓN (2/2)',
        subtitle: 'Continuación: Definición de requerimientos, análisis de riesgos y documentos estratégicos de validación.',
        days: '15 DÍAS (Días 1-15 del cronograma total de 48 días)',
        items: [
            {
                icon: 'file-check',
                title: '1.3 Definición de Requerimientos y Diseño (Día 4)',
                description: 'Se establece la base documentada y clara para todas las actividades de prueba.',
                bullets: [
                    { title: 'Especificación de Requerimientos de Usuario (URS)', text: 'Define qué debe hacer el sistema desde la perspectiva del usuario y del proceso GxP.' },
                    { title: 'Especificaciones Técnicas (FS/DS/CS)', text: 'Describen cómo el sistema cumple los requerimientos a nivel funcional y técnico.' }
                ]
            },
            {
                icon: 'shield-alert',
                title: '1.4 Análisis de Riesgos y Documentos Estratégicos (Días 5 - 15)',
                description: 'Se identifican y controlan los riesgos, y se formaliza el plan de validación.',
                bullets: [
                    { title: 'Análisis de Riesgos Detallado', text: 'Evaluación y control del riesgo potencial para cada función GxP clave.' },
                    { title: 'Plan Maestro de Validación (PMV)', text: 'Documento estratégico con el enfoque, alcance y cronograma.' },
                    { title: 'Matriz de Trazabilidad', text: 'Vincula requisitos URS con pasos de prueba para asegurar cobertura total.' },
                    { title: 'Aprobaciones', text: 'Los documentos clave son revisados y aprobados formalmente antes de la Fase 2.' }
                ]
            }
        ]
    });
    
    // Configuración para Slide 3: FASE 2 (1/3)
    initializeTwoColumnSlide('slide-3', {
        title: 'FASE 2: EJECUCIÓN DE LA VALIDACIÓN (1/3)',
        subtitle: 'Esta fase consiste en la elaboración de los protocolos para la ejecución formal de las pruebas determinadas en el análisis de riesgo para así generar la evidencia de que el sistema cumple con todos los requerimientos y mitiga los riesgos identificados. Se requiere la aplicación de todas las calificaciones (DQ, IQ, OQ, PQ).',
        days: '33 DÍAS (Días 16-48 del cronograma total de 48 días)',
        items: [
            {
                icon: 'file-text',
                title: '2.1 Elaboración y Aprobación de Protocolos (Días 16-22)',
                description: 'Se crean y aprueban los documentos que contienen las instrucciones detalladas para la ejecución de las pruebas.',
                bullets: [
                    { title: 'Elaboración de 4 Protocolos', text: 'Documentos que actúan como índice y resumen de la estrategia de calificación (DQ, IQ, OQ, PQ).' },
                    { title: 'Elaboración de Tests de Validación (Detalle)', text: 'Documentos autocontenidos con casos de prueba, instrucciones paso a paso y criterios de aceptación.' },
                    { title: 'Aprobación Formal', text: 'El protocolo (R09) y todos los registros (R10) deben ser aprobados formalmente antes de iniciar la ejecución.' }
                ]
            },
            {
                icon: 'clipboard-check',
                title: '2.2 Calificación de Diseño (DQ) - Días 23-24 + Informe DQ (Días 25-27)',
                description: 'Verificar que el diseño del sistema contempla los requerimientos GxP críticos.',
                bullets: [
                    '<strong>Ejecución DQ: Revisión contra la URS (Requerimientos de Usuario)</strong>',
                    '<strong>Verificación de Requisitos GxP Críticos</strong>',
                    '<strong>Evaluación de la Documentación Técnica (Proveedor)</strong>',
                    '<strong>Informe DQ (3 días): Documentación y aprobación antes de continuar con IQ</strong>'
                ]
            }
        ]
    });
    
    // Configuración para Slide 4: FASE 2 (2/3)
    initializeTwoColumnSlide('slide-4', {
        title: 'FASE 2: EJECUCIÓN DE LA VALIDACIÓN (2/3)',
        subtitle: 'Continuación: Calificaciones de Instalación y Operación.',
        days: '33 DÍAS (Días 16-48 del cronograma total de 48 días)',
        items: [
            {
                icon: 'download',
                title: '2.3 Calificación de Instalación (IQ) - Días 28-29 + Informe IQ (Días 30-32)',
                description: 'Verificar que el sistema está instalado correctamente según las especificaciones del proveedor.',
                bullets: [
                    { title: 'Ejecución IQ: Verificación de instalación correcta', text: 'Hardware y software según especificaciones del proveedor.' },
                    '<strong>Documentación de configuración del sistema</strong>',
                    '<strong>Verificación de componentes instalados</strong>',
                    '<strong>Informe IQ (3 días): Documentación y aprobación antes de continuar con OQ</strong>'
                ]
            },
            {
                icon: 'settings',
                title: '2.4 Calificación de Operación (OQ) - Días 33-37 + Informe OQ (Días 38-40)',
                description: 'Verificar que el sistema opera de acuerdo con las especificaciones funcionales en todos sus rangos operativos.',
                bullets: [
                    { title: 'Ejecución OQ: Pruebas de Seguridad', text: 'Control de acceso, perfiles, gestión de contraseñas y sesiones.' },
                    { title: 'Verificación del Audit Trail', text: 'Evaluación detallada de qué se registra, cuándo, por quién, y si es editable.' },
                    { title: 'Verificación de Integridad de Datos', text: 'Validación del cumplimiento de los atributos ALCOA+.' },
                    '<strong>Informe OQ (3 días): Documentación y aprobación antes de continuar con PQ</strong>'
                ]
            }
        ]
    });
    
    // Configuración para Slide 5: FASE 2 (3/3)
    initializeTwoColumnSlide('slide-5', {
        title: 'FASE 2: EJECUCIÓN DE LA VALIDACIÓN (3/3)',
        subtitle: 'Finalización: Calificación de Desempeño y Trazabilidad.',
        days: '33 DÍAS (Días 16-48 del cronograma total de 48 días)',
        items: [
            {
                icon: 'check-circle',
                title: '2.5 Calificación de Desempeño (PQ) - Días 41-45 + Informe PQ (Días 46-48)',
                description: 'Verificar que el sistema realiza las actividades requeridas de manera consistente y reproducible dentro del contexto del proceso de negocio del cliente.',
                bullets: [
                    '<strong>Ejecución PQ: Pruebas de estrés y volumen de datos</strong> (si el riesgo lo requiere).',
                    '<strong>Verificación de flujos de trabajo</strong> de principio a fin.',
                    '<strong>Validación de procedimientos operativos estándar (POS)</strong> del cliente.',
                    '<strong>Informe PQ (3 días): Documentación y aprobación final de calificaciones</strong>'
                ]
            },
            {
                icon: 'git-branch',
                title: '2.6 Trazabilidad (Actividad continua durante Días 16-48)',
                description: 'Asegurar la cobertura total de todos los requerimientos mediante trazabilidad completa.',
                bullets: [
                    { title: 'Matriz de Trazabilidad (R08)', text: 'Se mantiene actualizada, vinculando los requerimientos de la URS con la evidencia de prueba generada en cada R10.' },
                    '<strong>Cobertura total</strong> exigida por la Validación Exhaustiva.',
                    '<strong>Actualización continua después de cada informe aprobado (DQ, IQ, OQ, PQ)</strong>'
                ]
            }
        ]
    });
    
    // Configuración para Slide 6: FASE 3 (1/2)
    initializeTwoColumnSlide('slide-6', {
        title: 'FASE 3: LIBERACIÓN Y CIERRE (1/2)',
        subtitle: 'Esta fase establece formalmente el estado del sistema validado para su uso en producción.',
        days: '0 DÍAS',
        items: [
            {
                icon: 'unlock',
                title: '3.1 Liberación del Sistema para Uso en Producción',
                description: 'Una vez aprobados todos los informes de calificación (DQ, IQ, OQ, PQ), el sistema se libera formalmente para su uso en entorno GxP.',
                bullets: [
                    '<strong>Entrega formal del sistema validado con su documentación</strong>',
                    '<strong>Notificación formal a todas las partes interesadas</strong>',
                    '<strong>Comunicación del estado validado al usuario final</strong>',
                ]
            },
            {
                icon: 'list-checks',
                title: '3.2 Actualización del Listado de Software Validado',
                description: 'Registro oficial del sistema en el inventario corporativo de sistemas validados.',
                bullets: [
                    '<strong>Incorporación al registro maestro de sistemas validados</strong>',
                    '<strong>Documentación de la versión validada del sistema</strong>',
                    '<strong>Fecha de validación y fecha de próxima revisión</strong>',
                    '<strong>Responsables asignados para el mantenimiento del estado validado</strong>'
                ]
            }
        ]
    });
    
    // Configuración para Slide 7: FASE 3 (2/2)
    initializeTwoColumnSlide('slide-7', {
        title: 'FASE 3: LIBERACIÓN Y CIERRE (2/2)',
        subtitle: 'Finalización: Transición al estado validado y mantenimiento continuo.',
        days: '0 DÍAS',
        items: [
            {
                icon: 'refresh-cw',
                title: '3.3 Gestión del Ciclo de Vida del Sistema Validado',
                description: 'El sistema entra en fase de mantenimiento continuo para preservar su estado validado.',
                bullets: [
                    { title: 'Gestión de Cambios', text: 'Todos los cambios futuros deben seguir el proceso de control de cambios (Change Control).' },
                    { title: 'Revisión Periódica', text: 'Revisiones programadas del estado de validación (ej. anual).' },
                    { title: 'Monitoreo Continuo', text: 'Monitoreo de desempeño, incidentes y cumplimiento normativo.' },
                    { title: 'Re-validación', text: 'Planificación de re-validaciones cuando sea necesario (cambios mayores, actualizaciones críticas).' }
                ]
            },
            {
                icon: 'check-circle',
                title: '3.4 Cierre Formal del Proyecto de Validación',
                description: 'Cierre administrativo del proyecto de validación con toda la documentación completa.',
                bullets: [
                    '<strong>Archivo de toda la documentación generada</strong>',
                    '<strong>Lecciones aprendidas y mejoras identificadas</strong>',
                    '<strong>Transferencia de conocimiento al equipo de operaciones</strong>',
                    '<strong>Firma de cierre del proyecto</strong>'
                ]
            }
        ]
    });
    
    // Configuración para Slide 8: Carta Gantt del Proyecto
    initializeGanttChart('slide-8', {
        title: 'CRONOGRAMA DEL PROYECTO DE VALIDACIÓN',
        subtitle: 'Validación de Sistema Computarizado KabiService - Medtech según PE-VA-002',
        totalDays: 48,
        phases: {
            1: { name: 'FASE 1: Planificación', days: 15, icon: '📋' },
            2: { name: 'FASE 2: Ejecución', days: 33, icon: '⚙️' },
            3: { name: 'FASE 3: Cierre', days: 0, icon: '✅' }
        },
        activities: [
            // --- FASE 1: PLANIFICACIÓN (15 Días) ---
            { name: '1.1 Recopilación de Información y Determinación de Impacto GxP', phase: 1, days: 2, start: 1, end: 2, register: 'R01, R02, R03, R04', description: 'Análisis inicial del sistema y clasificación' },
            { name: '1.2 Categorización GAMP 5 y Definición de Estrategia', phase: 1, days: 3, start: 3, end: 5, register: 'R03, R04', description: 'Clasificación según GAMP 5 y estrategia de validación' },
            { name: '1.3 Definición de Requerimientos (URS/FS/DS)', phase: 1, days: 5, start: 6, end: 10, register: 'R05', description: 'Especificación de requerimientos de usuario y funcionales' },
            { name: '1.4 Análisis de Riesgos Detallado', phase: 1, days: 4, start: 11, end: 14, register: 'R06', description: 'Evaluación de riesgos críticos del sistema' },
            { name: '1.5 Elaboración del PMV y Matriz de Trazabilidad', phase: 1, days: 1, start: 15, end: 15, register: 'R07, R08', description: 'Plan Maestro de Validación y matriz de trazabilidad' },

            // --- FASE 2: EJECUCIÓN DE LA VALIDACIÓN (33 Días) ---
            { name: '2.1 Elaboración y Aprobación de Protocolos', phase: 2, days: 7, start: 16, end: 22, register: 'R09, R10', description: 'Protocolos de DQ, IQ, OQ, PQ y casos de prueba' },
            { name: '2.2 Calificación de Diseño (DQ)', phase: 2, days: 2, start: 23, end: 24, register: 'R10 (DQ)', description: 'Verificación de requisitos GxP en diseño' },
            { name: '2.2.1 Informe de DQ', phase: 2, days: 3, start: 25, end: 27, register: 'Informe DQ', description: 'Documentación y aprobación de resultados DQ' },
            { name: '2.3 Calificación de Instalación (IQ)', phase: 2, days: 2, start: 28, end: 29, register: 'R10 (IQ)', description: 'Verificación de instalación correcta del sistema' },
            { name: '2.3.1 Informe de IQ', phase: 2, days: 3, start: 30, end: 32, register: 'Informe IQ', description: 'Documentación y aprobación de resultados IQ' },
            { name: '2.4 Calificación de Operación (OQ)', phase: 2, days: 5, start: 33, end: 37, register: 'R10 (OQ)', description: 'Pruebas funcionales, seguridad, audit trail, ALCOA+' },
            { name: '2.4.1 Informe de OQ', phase: 2, days: 3, start: 38, end: 40, register: 'Informe OQ', description: 'Documentación y aprobación de resultados OQ' },
            { name: '2.5 Calificación de Desempeño (PQ)', phase: 2, days: 5, start: 41, end: 45, register: 'R10 (PQ)', description: 'Pruebas de desempeño en contexto operacional' },
            { name: '2.5.1 Informe de PQ', phase: 2, days: 3, start: 46, end: 48, register: 'Informe PQ', description: 'Documentación y aprobación de resultados PQ' },

            // --- FASE 3: CIERRE (0 Días - Actividades administrativas sin duración en cronograma) ---
            { name: '3.1 Liberación del Sistema y Actualización de Inventario', phase: 3, days: 1, start: 49, end: 49, register: 'Listado Software Validado', description: 'Liberación formal para uso en producción GxP' },
            { name: '3.2 Gestión del Ciclo de Vida y Cierre del Proyecto', phase: 3, days: 1, start: 50, end: 50, register: 'Documentación de Cierre', description: 'Mantenimiento del estado validado y cierre administrativo' }
        ]
    });
});
