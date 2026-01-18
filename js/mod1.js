let currentLesson = 1;
const totalLessons = 6;

// Cargar progreso guardado
window.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    updateNavButtons();
});

// Navegación entre lecciones con botones del módulo
document.querySelectorAll('.module-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lessonNum = parseInt(btn.dataset.lesson);
        showLesson(lessonNum);
    });
});

function showLesson(lessonNum) {
    // Ocultar todas las lecciones
    document.querySelectorAll('.lesson').forEach(lesson => {
        lesson.classList.remove('active');
    });
    
    // Mostrar lección seleccionada
    document.querySelector(`.lesson[data-lesson="${lessonNum}"]`).classList.add('active');
    
    // Actualizar botones de módulo
    document.querySelectorAll('.module-btn').forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.dataset.lesson) === lessonNum) {
            btn.classList.add('active');
        }
    });
    
    currentLesson = lessonNum;
    updateNavButtons();
    
    // Scroll al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateLesson(direction) {
    const newLesson = currentLesson + direction;
    if (newLesson >= 1 && newLesson <= totalLessons) {
        showLesson(newLesson);
    }
}

function updateNavButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentLesson === 1;
    nextBtn.disabled = currentLesson === totalLessons;
    
    if (currentLesson === totalLessons) {
        nextBtn.textContent = '✓ Módulo Completado';
    } else {
        nextBtn.textContent = 'Siguiente ➡';
    }
}

function updateProgress() {
    const checkboxes = document.querySelectorAll('.completion-check input[type="checkbox"]');
    const checked = document.querySelectorAll('.completion-check input[type="checkbox"]:checked').length;
    const total = checkboxes.length;
    const percentage = Math.round((checked / total) * 100);
    
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('progressText').textContent = `Progreso: ${percentage}% (${checked}/${total} lecciones completadas)`;
    
    // Guardar progreso
    saveProgress();
}

function saveProgress() {
    const progress = {};
    document.querySelectorAll('.completion-check input[type="checkbox"]').forEach((checkbox, index) => {
        progress[`check${index + 1}`] = checkbox.checked;
    });
    localStorage.setItem('modulo1Progress', JSON.stringify(progress));
}

function loadProgress() {
    const saved = localStorage.getItem('modulo1Progress');
    if (saved) {
        const progress = JSON.parse(saved);
        Object.keys(progress).forEach(key => {
            const checkbox = document.getElementById(key);
            if (checkbox) {
                checkbox.checked = progress[key];
            }
        });
        updateProgress();
    }
}

// Resetear progreso (útil para pruebas)
function resetProgress() {
    if (confirm('¿Estás seguro de que quieres resetear tu progreso?')) {
        localStorage.removeItem('modulo1Progress');
        document.querySelectorAll('.completion-check input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = false;
        });
        updateProgress();
    }
}