# 📚 Sistema de Componentes - Documentación

## 🎯 Componentes Disponibles

Este sistema incluye **2 tipos de componentes** reutilizables para crear diapositivas de manera rápida y consistente:

1. **Diapositivas de 2 Columnas** - Para contenido técnico detallado
2. **Diapositivas de Estado/Status** - Para mostrar estado actual, próximos pasos, etc.

---

## 📋 COMPONENTE 1: Diapositivas de 2 Columnas

### Método 1: Usando Clases CSS (Recomendado)

### HTML Simplificado

```html
<!-- Agregar solo la clase 'two-column-layout' al slide -->
<div class="slide two-column-layout" id="slide-X">
    <h1>TÍTULO DE LA FASE</h1>
    <h2>Descripción de la fase...</h2>
    
    <!-- Banner de días (opcional) -->
    <div class="days-banner">
        📅 DÍAS ESTIMADOS: 15 DÍAS
    </div>
    
    <!-- Lista de contenido con 2 items -->
    <div class="content-list two-column-grid">
        <!-- Item 1 -->
        <div class="list-item">
            <div class="icon-container">
                <i data-lucide="database"></i>
            </div>
            <div>
                <span class="list-item-title">1.1 Título del Item</span>
                <p style="margin: 8px 0; font-size: 0.95rem;">Descripción breve.</p>
                <ul class="nested-doc-list">
                    <li><strong>Punto 1:</strong> Detalle</li>
                    <li><strong>Punto 2:</strong> Detalle</li>
                    <li><strong>Registro:</strong> PE-VA-002 R01</li>
                </ul>
            </div>
        </div>

        <!-- Item 2 -->
        <div class="list-item">
            <div class="icon-container">
                <i data-lucide="layers"></i>
            </div>
            <div>
                <span class="list-item-title">1.2 Título del Item</span>
                <p style="margin: 8px 0; font-size: 0.95rem;">Descripción breve.</p>
                <ul class="nested-doc-list">
                    <li><strong>Punto 1:</strong> Detalle</li>
                    <li><strong>Punto 2:</strong> Detalle</li>
                </ul>
            </div>
        </div>
    </div>
</div>
```

---

## ⚡ Método 2: Generación Dinámica con JavaScript

### Uso Básico

```javascript
// Definir la configuración de la diapositiva
const fase1Config = {
    title: "FASE 1: PLANIFICACIÓN Y ESPECIFICACIÓN (1/2)",
    subtitle: "Esta fase establece el marco, el alcance y la estrategia de validación...",
    daysText: "📅 DÍAS ESTIMADOS: 15 DÍAS",
    items: [
        {
            icon: "database",
            title: "1.1 Recopilación de Información (Días 1-2)",
            description: "Se clasifica el sistema y su riesgo GxP.",
            bulletPoints: [
                "<strong>Recopilación:</strong> Información clave del sistema",
                "<strong>Registro:</strong> PE-VA-002 R01",
                "<strong>Determinación:</strong> Clasificación de impacto GxP",
                "<strong>Registro:</strong> PE-VA-002 R02"
            ]
        },
        {
            icon: "layers",
            title: "1.2 Categorización GAMP 5 (Días 3-5)",
            description: "Clasificación del software según GAMP® 5.",
            bulletPoints: [
                "<strong>Categorización:</strong> Software Categoría 5",
                "<strong>Registro:</strong> PE-VA-002 R03",
                "<strong>Estrategia:</strong> Validación Exhaustiva",
                "<strong>Registro:</strong> PE-VA-002 R04"
            ]
        }
    ]
};

// Inicializar la diapositiva
initializeTwoColumnSlide("slide-1", fase1Config);
```

---

## 🎨 Clases CSS Disponibles

### Layouts
- `.two-column-layout` - Aplica el estilo de 2 columnas al slide completo
- `.two-column-grid` - Aplica grid de 2 columnas al content-list

### Componentes
- `.days-banner` - Banner con gradiente azul para mostrar días estimados
- `.list-item` - Tarjeta de contenido individual
- `.list-item-title` - Título en rojo para cada sección dentro del item
- `.nested-doc-list` - Lista con bullets para los puntos de detalle
- `.icon-container` - Contenedor para iconos Lucide

---

## 🔧 Iconos Disponibles (Lucide)

Lista de iconos recomendados:

- `database` - Base de datos / Recopilación de información
- `layers` - Capas / Categorización
- `file-check` - Archivo verificado / Especificaciones
- `shield-alert` - Escudo alerta / Análisis de riesgos
- `clipboard-check` - Clipboard / Calificación de diseño
- `settings` - Configuración / Operación
- `check-circle` - Círculo verificado / Desempeño
- `file-text` - Documento / Protocolos
- `package-search` - Búsqueda / Inventario
- `book-open-text` - Libro abierto / Documentación
- `video` - Video / Filmación
- `hard-drive` - Disco duro / Gestión de datos
- `list-checks` - Lista de verificación / Estado actual

Ver todos en: https://lucide.dev/icons/

---

## ✅ Ventajas del Sistema

1. **Consistencia**: Todas las diapositivas tienen el mismo diseño
2. **Mantenibilidad**: Cambios centralizados en CSS
3. **Flexibilidad**: Dos métodos de uso (HTML manual o JS dinámico)
4. **Responsive**: Automáticamente se adapta a móviles
5. **Reutilizable**: Fácil de usar en múltiples presentaciones

---

## 📱 Responsive

El sistema automáticamente convierte las 2 columnas en 1 columna en pantallas menores a 1024px.

---

## 🎯 Ejemplos Reales en el Proyecto

Consulta las diapositivas existentes:
- Slides 1-2: FASE 1 - Planificación y Especificación
- Slides 3-5: FASE 2 - Ejecución de la Validación
- Slides 6-7: FASE 3 - Elaboración del Informe y Cierre

---

## 📊 COMPONENTE 2: Diapositivas de Estado/Status

### Uso con JavaScript (Generación Dinámica)

```javascript
// Configuración de una slide de estado
initializeStatusSlide('slide-8', {
    icon: 'list-checks',        // Icono Lucide (ver lista abajo)
    title: 'ESTADO ACTUAL',     // Título principal
    subtitle: 'Estamos revisando la documentación enviada...',  // Descripción
    footerText: 'Se está trabajando en una carta gantt...'      // Texto opcional al final
});
```

### HTML Manual (Alternativo)

```html
<div class="slide" id="slide-X">
    <div class="current-status-icon">
        <i data-lucide="list-checks"></i>
    </div>
    <h1>ESTADO ACTUAL</h1>
    <h2>
        Descripción del estado actual del proyecto...
    </h2>
    <p style="font-size: 1.2rem; color: var(--light-text-color); margin-top: 30px;">
        Texto adicional opcional al final.
    </p>
</div>
```

### Parámetros del Componente Status

| Parámetro | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `icon` | string | Sí | Nombre del icono Lucide (ej: 'list-checks', 'clock', 'alert-circle') |
| `title` | string | Sí | Título principal en mayúsculas |
| `subtitle` | string | Sí | Descripción del estado o situación actual |
| `footerText` | string | No | Texto adicional al final (opcional) |

### Iconos Recomendados para Status

- `list-checks` - Estado actual / Lista de verificación
- `clock` - En progreso / Tiempo
- `alert-circle` - Alerta / Atención requerida
- `check-circle` - Completado / Éxito
- `info` - Información general
- `calendar` - Próximos pasos / Planificación
- `target` - Objetivos / Metas
- `flag` - Hito / Milestone

### Ejemplo: Diferentes Estados

```javascript
// Estado: En Progreso
initializeStatusSlide('slide-status-1', {
    icon: 'clock',
    title: 'EN PROGRESO',
    subtitle: 'El equipo está actualmente ejecutando las pruebas de calificación de operación (OQ).',
    footerText: 'Se espera completar esta fase en 5 días.'
});

// Estado: Completado
initializeStatusSlide('slide-status-2', {
    icon: 'check-circle',
    title: 'FASE COMPLETADA',
    subtitle: 'La Fase 1 ha sido completada exitosamente. Todos los documentos han sido aprobados.',
    footerText: 'Iniciando Fase 2 la próxima semana.'
});

// Estado: Alerta
initializeStatusSlide('slide-status-3', {
    icon: 'alert-circle',
    title: 'ACCIÓN REQUERIDA',
    subtitle: 'Se requiere la aprobación del Plan Maestro de Validación antes de continuar.',
});

// Estado: Próximos Pasos
initializeStatusSlide('slide-status-4', {
    icon: 'calendar',
    title: 'PRÓXIMOS PASOS',
    subtitle: 'Planeación de las actividades para el siguiente trimestre.',
    footerText: 'Reunión de revisión programada para el 15 de noviembre.'
});
```

---

## 🔄 Actualización

Después de agregar contenido dinámico, asegúrate de llamar:

```javascript
lucide.createIcons();
```

Para re-renderizar los iconos de Lucide después de agregar contenido dinámico.

---

## 📑 Estructura Actual de la Presentación

| Slide | Tipo | Título | Elementos |
|-------|------|--------|-----------|
| 0 | Portada | Plan de trabajo para validación de software KabiService | - |
| 1 | 2 Columnas | FASE 1: PLANIFICACIÓN Y ESPECIFICACIÓN (1/2) | 1.1, 1.2 |
| 2 | 2 Columnas | FASE 1: PLANIFICACIÓN Y ESPECIFICACIÓN (2/2) | 1.3, 1.4 |
| 3 | 2 Columnas | FASE 2: EJECUCIÓN DE LA VALIDACIÓN (1/3) | 2.1, 2.2 |
| 4 | 2 Columnas | FASE 2: EJECUCIÓN DE LA VALIDACIÓN (2/3) | 2.3, 2.4 |
| 5 | 2 Columnas | FASE 2: EJECUCIÓN DE LA VALIDACIÓN (3/3) | 2.5, 2.6 |
| 6 | 2 Columnas | FASE 3: ELABORACIÓN DEL INFORME Y CIERRE (1/2) | 3.1, 3.2 |
| 7 | 2 Columnas | FASE 3: ELABORACIÓN DEL INFORME Y CIERRE (2/2) | 3.3, 3.4 |
| 8 | Status | ESTADO ACTUAL | - |

**Total: 9 slides (0-8)**

---

## ✅ Ventajas del Sistema de Componentes

1. **Consistencia**: Todas las slides tienen el mismo diseño y estructura
2. **Mantenibilidad**: Cambios en el diseño se aplican a todas las slides
3. **Productividad**: Crear nuevas slides es rápido y sencillo
4. **Flexibilidad**: Dos métodos de creación (HTML o JavaScript)
5. **Documentación**: Sistema completo con ejemplos y guías
6. **Reutilizable**: Los componentes pueden usarse en otras presentaciones

---

## 🚀 Cómo Crear una Nueva Slide

### Para Slide de 2 Columnas:

1. **Agregar HTML**:
```html
<div class="slide two-column-layout" id="slide-9">
    <!-- Contenido generado dinámicamente por app.js -->
</div>
```

2. **Agregar Configuración en app.js**:
```javascript
initializeTwoColumnSlide('slide-9', {
    title: 'FASE 4: TÍTULO (1/2)',
    subtitle: 'Descripción de la fase...',
    days: 'X DÍAS',
    items: [
        { icon: 'icon-name', title: '4.1 Título', description: '...', bullets: [...] },
        { icon: 'icon-name', title: '4.2 Título', description: '...', bullets: [...] }
    ]
});
```

### Para Slide de Status:

1. **Agregar HTML**:
```html
<div class="slide" id="slide-10">
    <!-- Contenido generado dinámicamente por app.js -->
</div>
```

2. **Agregar Configuración en app.js**:
```javascript
initializeStatusSlide('slide-10', {
    icon: 'check-circle',
    title: 'COMPLETADO',
    subtitle: 'Descripción del estado...',
    footerText: 'Información adicional opcional.'
});
```

---

## 📝 Notas Importantes

- Siempre usar **exactamente 2 items** por slide de 2 columnas
- Los iconos deben ser nombres válidos de **Lucide Icons**
- Las bullets pueden ser strings simples o objetos `{title, text}`
- El parámetro `footerText` en slides de status es **opcional**
- Llamar `lucide.createIcons()` después de agregar contenido dinámico

---

**¡Sistema listo para usar! 🎉**

```

Esto re-renderiza todos los iconos Lucide en la página.
