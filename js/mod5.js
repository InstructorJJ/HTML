// Sistema de navegación
function showSection(sectionId) {
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar sección seleccionada
    document.getElementById(sectionId).classList.add('active');

    // Actualizar botones activos
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Actualizar progreso
    actualizarProgreso();

    // Scroll al inicio
    window.scrollTo(0, 0);
}

// Sistema de progreso
function actualizarProgreso() {
    const totalSecciones = 7;
    const seccionesVistas = new Set();

    // Contar secciones visitadas
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => {
        if (btn.classList.contains('active') || visitedSections.has(btn.textContent)) {
            seccionesVistas.add(btn.textContent);
        }
    });

    // Agregar sección actual a visitadas
    const activeButton = document.querySelector('.nav-btn.active');
    if (activeButton) {
        visitedSections.add(activeButton.textContent);
    }

    const progreso = (visitedSections.size / totalSecciones) * 100;
    document.getElementById('progressBar').style.width = progreso + '%';
    document.getElementById('progressText').textContent = 
        `Progreso: ${Math.round(progreso)}% (${visitedSections.size}/${totalSecciones} secciones)`;
}

// Rastrear secciones visitadas
let visitedSections = new Set(['Introducción']);

// Actualizar progreso al hacer clic en navegación
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        visitedSections.add(this.textContent);
        actualizarProgreso();
    });
});

// Completar módulo
function completarModulo() {
    const completado = confirm('¿Has completado todos los ejercicios del Módulo 5?');
    if (completado) {
        // Marcar todas las secciones como visitadas
        visitedSections = new Set([
            'Introducción', 'SEO Básico', 'Meta Tags', 
            'Accesibilidad', 'ARIA', 'Mejores Prácticas', 'Ejercicios'
        ]);
        actualizarProgreso();

        alert('🎉 ¡Felicidades! Has completado el Módulo 5: SEO y Accesibilidad.\n\n' +
              '✅ Has aprendido:\n' +
              '• Fundamentos de SEO\n' +
              '• Meta tags esenciales\n' +
              '• Principios de accesibilidad WCAG\n' +
              '• Atributos ARIA\n' +
              '• Mejores prácticas\n\n' +
              '🚀 Estás listo para el Módulo 6: CSS y Maquetación Web');
    }
}

// Guardar progreso en checklist
document.querySelectorAll('.checklist input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        // Aquí podrías guardar el estado en localStorage si lo deseas
        const checklistId = this.id;
        localStorage.setItem(checklistId, this.checked);
    });

    // Cargar estado guardado
    const checklistId = checkbox.id;
    const savedState = localStorage.getItem(checklistId);
    if (savedState === 'true') {
        checkbox.checked = true;
    }
});

// Inicializar progreso
actualizarProgreso();

// Animación de entrada
document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.container').style.opacity = '0';
    setTimeout(() => {
        document.querySelector('.container').style.transition = 'opacity 0.5s';
        document.querySelector('.container').style.opacity = '1';
    }, 100);
});