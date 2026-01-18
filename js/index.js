// Variables de estado del curso
let completedModules = [];
const totalModules = 8;

// Cargar progreso guardado
function loadProgress() {
    const savedProgress = localStorage.getItem('courseProgress');
    if (savedProgress) {
        completedModules = JSON.parse(savedProgress);
        updateProgressDisplay();
    }
}

// Guardar progreso
function saveProgress() {
    localStorage.setItem('courseProgress', JSON.stringify(completedModules));
}

// Actualizar visualización del progreso
function updateProgressDisplay() {
    const percentage = (completedModules.length / totalModules) * 100;
    const progressBar = document.getElementById('courseProgress');
    const progressMessage = document.getElementById('progressMessage');
    
    progressBar.style.width = percentage + '%';
    progressBar.textContent = Math.round(percentage) + '%';
    
    if (percentage === 0) {
        progressMessage.textContent = '¡Comienza tu viaje de aprendizaje ahora!';
    } else if (percentage < 50) {
        progressMessage.textContent = `¡Buen comienzo! Llevas ${completedModules.length} de ${totalModules} módulos`;
    } else if (percentage < 100) {
        progressMessage.textContent = `¡Excelente progreso! Ya casi terminas el curso`;
    } else {
        progressMessage.textContent = '🎉 ¡Felicitaciones! Has completado todo el curso';
    }
}

// Marcar módulo como completado
function markModuleComplete(moduleNumber) {
    if (!completedModules.includes(moduleNumber)) {
        completedModules.push(moduleNumber);
        saveProgress();
        updateProgressDisplay();
    }
}

// Navegar a un módulo específico
function goToModule(moduleNumber) {
    // En producción, aquí navegarías a la página del módulo
    window.location.href = `mod${moduleNumber}.html`;
    
    // Para demostración:
    alert(`🎓 Iniciando Módulo ${moduleNumber}\n\nEn un entorno real, esto te llevaría a la página del módulo.`);
    
    // Simular completado para demostración
    if (confirm('¿Deseas marcar este módulo como visto?')) {
        markModuleComplete(moduleNumber);
    }
}

// Iniciar el curso
function startCourse() {
    const response = confirm('¿Estás listo para comenzar el Módulo 1: Fundamentos HTML?');
    if (response) {
        goToModule(1);
    }
}

// Animación de estadísticas al cargar
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target > 50 ? 1 : target / 20;
        const duration = 2000;
        const steps = duration / 16;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + (target > 10 ? '+' : '');
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// Observador para animaciones
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animaciones a las tarjetas
document.addEventListener('DOMContentLoaded', () => {
    // Cargar progreso
    loadProgress();
    
    // Animar estadísticas
    animateStats();
    
    // Observar tarjetas de módulos
    const moduleCards = document.querySelectorAll('.module-card');
    moduleCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observar tarjetas de características
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observar items del timeline
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = `all 0.6s ease ${index * 0.15}s`;
        observer.observe(item);
    });
});

// Atajos de teclado
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + número para ir a módulo
    if ((e.ctrlKey || e.metaKey) && e.key >= '1' && e.key <= '8') {
        e.preventDefault();
        goToModule(parseInt(e.key));
    }
    
    // Ctrl/Cmd + H para volver arriba
    if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// Mostrar tooltip con atajos
let tooltipTimeout;
document.addEventListener('mousemove', (e) => {
    clearTimeout(tooltipTimeout);
});

// Easter egg: Konami Code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Completar todos los módulos
    completedModules = [1, 2, 3, 4, 5, 6, 7, 8];
    saveProgress();
    updateProgressDisplay();
    
    // Efecto visual
    document.body.style.animation = 'rainbow 2s linear infinite';
    
    setTimeout(() => {
        alert('🎮 ¡Código Konami activado!\n\n🏆 Todos los módulos desbloqueados\n✨ ¡Eres un maestro del desarrollo web!\n\n(Refresca la página para volver a la normalidad)');
    }, 100);
}

// Agregar estilos para el easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Función para resetear progreso (útil para testing)
function resetProgress() {
    if (confirm('¿Estás seguro de que quieres resetear todo el progreso del curso?')) {
        localStorage.removeItem('courseProgress');
        completedModules = [];
        updateProgressDisplay();
        alert('✓ Progreso reseteado exitosamente');
    }
}

// Hacer disponible globalmente para consola
window.resetProgress = resetProgress;
window.completeModule = markModuleComplete;

// Mensaje de consola para desarrolladores
console.log('%c🎓 Curso de Desarrollo Web', 'font-size: 24px; font-weight: bold; color: #667eea;');
console.log('%c¡Bienvenido al código fuente!', 'font-size: 14px; color: #764ba2;');
console.log('%cComandos disponibles:', 'font-weight: bold; margin-top: 10px;');
console.log('  • resetProgress() - Resetear progreso del curso');
console.log('  • completeModule(número) - Marcar módulo como completado');
console.log('  • Ctrl/Cmd + [1-8] - Ir directamente a un módulo');
console.log('  • Código Konami - ??? 🎮');
console.log('%c\n¡Feliz aprendizaje! 🚀', 'color: #11998e; font-weight: bold;');