/**
 * COMPONENTE DE CARTA GANTT
 * Sistema modular para generar diagramas Gantt con los estilos de la presentación
 * Uso: initializeGanttChart('slide-id', ganttConfig)
 */

/**
 * Genera el HTML de una Carta Gantt
 * @param {Object} config - Configuración del Gantt
 * @param {Array} config.activities - Array de actividades
 * @param {number} config.totalDays - Total de días del proyecto
 * @param {Object} config.phases - Información de las fases
 * @returns {string} HTML del Gantt
 */
function generateGanttChart(config) {
    const { activities, totalDays, phases } = config;

    let html = `
        <div class="gantt-chart-container">
            <div class="gantt-header">
                <h1>${config.title || 'Cronograma del Proyecto'}</h1>
                <p class="gantt-subtitle">${config.subtitle || ''}</p>
                <div class="gantt-phases-legend">
                    ${Object.entries(phases).map(([key, phase]) => `
                        <span class="phase-badge phase-${key}">
                            ${phase.icon} ${phase.name}: ${phase.days} días
                        </span>
                    `).join('')}
                    <span class="phase-badge phase-total">
                        📅 Total: ${totalDays} Días Laborables
                    </span>
                </div>
            </div>

            <div class="gantt-grid-wrapper">
                <div class="gantt-grid" style="grid-template-columns: 380px repeat(${totalDays}, 1fr);">
                    
                    <!-- Cabecera -->
                    <div class="gantt-cell gantt-header-cell">Actividad</div>
                    <div class="gantt-timeline-header">
                        ${generateTimelineHeader(totalDays, phases)}
                    </div>

                    <!-- Filas de actividades -->
                    ${activities.map((activity, index) => generateActivityRow(activity, totalDays, index)).join('')}
                    
                </div>
            </div>

            <div class="gantt-footer">
                <p><strong>Nota:</strong> El cronograma incluye informes de aprobación de 3 días después de cada calificación (DQ, IQ, OQ, PQ).</p>
            </div>
        </div>
    `;

    return html;
}

/**
 * Genera la cabecera de la línea de tiempo
 */
function generateTimelineHeader(totalDays, phases) {
    let html = '';
    
    for (let day = 1; day <= totalDays; day++) {
        let phaseClass = 'day-neutral';
        
        // Determinar la clase según la fase
        if (day <= 15) phaseClass = 'day-fase1';
        else if (day <= 48) phaseClass = 'day-fase2';
        else phaseClass = 'day-fase3';

        // Marcar días clave (inicio de fases)
        let isKeyDay = day === 1 || day === 16 || day === 49;
        let keyDayClass = isKeyDay ? 'key-day' : '';

        html += `<div class="gantt-cell gantt-day-cell ${phaseClass} ${keyDayClass}">
            <span class="day-number">D${day}</span>
        </div>`;
    }
    
    return html;
}

/**
 * Genera una fila de actividad
 */
function generateActivityRow(activity, totalDays, rowIndex) {
    const { name, phase, days, start, end, description, register } = activity;
    const phaseClass = `phase-${phase}`;
    
    // La fila en el grid es rowIndex + 2 (porque row 1 es header)
    const gridRow = rowIndex + 2;
    
    // Tooltip con información detallada
    const tooltipContent = `
        <div class="gantt-tooltip">
            <div class="tooltip-title">${name}</div>
            <div class="tooltip-info">
                <div><strong>Duración:</strong> ${days} días</div>
                <div><strong>Período:</strong> Días ${start}-${end}</div>
                ${register ? `<div><strong>Registros:</strong> ${register}</div>` : ''}
                ${description ? `<div class="tooltip-desc">${description}</div>` : ''}
            </div>
        </div>
    `;
    
    // Nombre de la actividad con grid-row explícito
    const activityNameHtml = `
        <div class="gantt-cell gantt-activity-name" style="grid-row: ${gridRow};">
            <div class="activity-icon phase-${phase}">
                ${getPhaseIcon(phase)}
            </div>
            <div class="activity-text">
                <div class="activity-title">${name}</div>
                ${register ? `<div class="activity-register">${register}</div>` : ''}
            </div>
        </div>
    `;

    // Barra de la actividad con grid-column Y grid-row explícitos
    const activityBarHtml = `
        <div class="gantt-bar ${phaseClass}" 
             style="grid-column: ${start + 1} / span ${days}; grid-row: ${gridRow};"
             data-days="${days}"
             data-start="${start}"
             data-end="${end}">
            <span class="gantt-bar-label">${days}d</span>
            ${tooltipContent}
        </div>
    `;

    return activityNameHtml + activityBarHtml;
}

/**
 * Obtiene el icono según la fase
 */
function getPhaseIcon(phase) {
    const icons = {
        1: '📋',
        2: '⚙️',
        3: '✅'
    };
    return icons[phase] || '📌';
}

/**
 * Inicializa el Gantt en una slide específica
 * @param {string} slideId - ID de la slide
 * @param {Object} config - Configuración del Gantt
 */
function initializeGanttChart(slideId, config) {
    const slide = document.getElementById(slideId);
    if (!slide) {
        console.error(`Slide ${slideId} no encontrada`);
        return;
    }

    const ganttHTML = generateGanttChart(config);
    slide.innerHTML = ganttHTML;

    // Agregar interactividad
    addGanttInteractivity(slideId);
}

/**
 * Agrega interactividad al Gantt
 */
function addGanttInteractivity(slideId) {
    const slide = document.getElementById(slideId);
    const bars = slide.querySelectorAll('.gantt-bar');
    const wrapper = slide.querySelector('.gantt-grid-wrapper');

    bars.forEach(bar => {
        bar.addEventListener('mouseenter', function(e) {
            this.classList.add('gantt-bar-hover');
            positionTooltip(this, wrapper);
        });

        bar.addEventListener('mouseleave', function() {
            this.classList.remove('gantt-bar-hover');
        });

        // Actualizar posición si hay scroll
        if (wrapper) {
            wrapper.addEventListener('scroll', function() {
                bars.forEach(b => {
                    if (b.classList.contains('gantt-bar-hover')) {
                        positionTooltip(b, wrapper);
                    }
                });
            });
        }
    });
}

/**
 * Posiciona el tooltip de forma inteligente para que siempre sea visible
 */
function positionTooltip(bar, wrapper) {
    const tooltip = bar.querySelector('.gantt-tooltip');
    if (!tooltip) return;

    const barRect = bar.getBoundingClientRect();
    const wrapperRect = wrapper.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    
    const tooltipArrow = tooltip.querySelector('::after') || tooltip;
    
    // Calcular espacio disponible
    const spaceAbove = barRect.top - wrapperRect.top;
    const spaceBelow = wrapperRect.bottom - barRect.bottom;
    const spaceLeft = barRect.left - wrapperRect.left;
    const spaceRight = wrapperRect.right - barRect.right;
    
    // Resetear estilos previos
    tooltip.style.bottom = '';
    tooltip.style.top = '';
    tooltip.style.left = '';
    tooltip.style.right = '';
    tooltip.style.transform = '';
    
    // Posición vertical: preferir arriba, si no hay espacio, abajo
    if (spaceAbove >= tooltipRect.height + 15) {
        // Mostrar arriba
        tooltip.style.bottom = '100%';
        tooltip.style.marginBottom = '8px';
        tooltipArrow.style.top = '100%';
        tooltipArrow.style.bottom = 'auto';
        tooltipArrow.style.borderColor = '#1e293b transparent transparent transparent';
    } else if (spaceBelow >= tooltipRect.height + 15) {
        // Mostrar abajo
        tooltip.style.top = '100%';
        tooltip.style.marginTop = '8px';
        tooltipArrow.style.bottom = '100%';
        tooltipArrow.style.top = 'auto';
        tooltipArrow.style.borderColor = 'transparent transparent #1e293b transparent';
    } else {
        // Si no hay espacio vertical, mostrar arriba de todas formas
        tooltip.style.bottom = '100%';
        tooltip.style.marginBottom = '8px';
    }
    
    // Posición horizontal: centrar, pero ajustar si se sale del contenedor
    const barCenter = barRect.left + (barRect.width / 2);
    const tooltipHalfWidth = tooltipRect.width / 2;
    
    if (barCenter - tooltipHalfWidth < wrapperRect.left + 10) {
        // Alinear a la izquierda
        tooltip.style.left = '0';
        tooltip.style.transform = 'none';
        tooltipArrow.style.left = Math.max(10, barRect.width / 2) + 'px';
    } else if (barCenter + tooltipHalfWidth > wrapperRect.right - 10) {
        // Alinear a la derecha
        tooltip.style.right = '0';
        tooltip.style.left = 'auto';
        tooltip.style.transform = 'none';
        tooltipArrow.style.right = Math.max(10, barRect.width / 2) + 'px';
        tooltipArrow.style.left = 'auto';
    } else {
        // Centrar normalmente
        tooltip.style.left = '50%';
        tooltip.style.transform = 'translateX(-50%)';
        tooltipArrow.style.left = '50%';
        tooltipArrow.style.marginLeft = '-6px';
    }
}

// Exportar funciones
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initializeGanttChart, generateGanttChart };
}
