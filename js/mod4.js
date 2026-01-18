let currentSection = 0;
const sections = document.querySelectorAll('.section');
const tabBtns = document.querySelectorAll('.tab-btn');

function showSection(index) {
    sections.forEach(s => s.classList.remove('active'));
    tabBtns.forEach(btn => btn.classList.remove('active'));
    
    sections[index].classList.add('active');
    tabBtns[index].classList.add('active');
    currentSection = index;
    
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nextSection() {
    if (currentSection < sections.length - 1) {
        showSection(currentSection + 1);
    }
}

function previousSection() {
    if (currentSection > 0) {
        showSection(currentSection - 1);
    }
}

function updateProgress() {
    const progress = ((currentSection + 1) / sections.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

function copyCode(button) {
    const codeBlock = button.nextElementSibling;
    const code = codeBlock.textContent;
    
    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = '✓ Copiado';
        button.style.background = '#4CAF50';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '#667eea';
        }, 2000);
    }).catch(err => {
        console.error('Error al copiar:', err);
        alert('No se pudo copiar el código. Por favor, cópialo manualmente.');
    });
}

function runExercise(num) {
    const textarea = document.getElementById('exercise' + num);
    const resultBox = document.getElementById('result' + num);
    const code = textarea.value;
    
    if (!code.trim()) {
        alert('Por favor, escribe tu código antes de ejecutar.');
        return;
    }
    
    resultBox.innerHTML = `
        <h4 style="color: #4CAF50; margin-bottom: 15px;">✅ Resultado de tu código:</h4>
        <div style="background: white; padding: 20px; border-radius: 8px; border: 2px solid #4CAF50;">
            ${code}
        </div>
        <p style="margin-top: 15px; color: #666; font-size: 14px;">
            <strong>💡 Tip:</strong> Revisa que tu código incluya todos los elementos solicitados y sea responsive. 
            Prueba redimensionando la ventana del navegador.
        </p>
    `;
    resultBox.classList.add('show');
    
    setTimeout(() => {
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

function runFinalProject() {
    const textarea = document.getElementById('exerciseFinal');
    const resultBox = document.getElementById('resultFinal');
    const code = textarea.value;
    
    if (!code.trim() || code === textarea.getAttribute('placeholder')) {
        alert('Por favor, desarrolla tu proyecto antes de visualizarlo.');
        return;
    }
    
    resultBox.innerHTML = `
        <h4 style="color: #4CAF50; margin-bottom: 15px;">🎉 ¡Proyecto Final Renderizado!</h4>
        <div style="background: white; padding: 20px; border-radius: 8px; border: 2px solid #4CAF50; max-height: 600px; overflow: auto;">
            ${code}
        </div>
        <div style="margin-top: 20px; padding: 20px; background: #e3f2fd; border-radius: 8px; border-left: 4px solid #2196F3;">
            <strong style="color: #1976D2;">💡 Consejos finales de evaluación:</strong>
            <ul style="margin: 15px 0; padding-left: 20px; line-height: 1.8;">
                <li>Prueba tu página en Chrome, Firefox y Safari</li>
                <li>Verifica la accesibilidad con herramientas como WAVE o Lighthouse</li>
                <li>Optimiza todas las imágenes para web (usa TinyPNG o Squoosh)</li>
                <li>Valida tu HTML en validator.w3.org</li>
                <li>Asegúrate de que funcione bien en móviles</li>
                <li>Revisa los tiempos de carga con PageSpeed Insights</li>
            </ul>
        </div>
    `;
    resultBox.classList.add('show');
    
    setTimeout(() => {
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

function completeModule() {
    const checkboxes = document.querySelectorAll('.project-check');
    const checkedCount = document.querySelectorAll('.project-check:checked').length;
    
    if (checkedCount < 8) {
        const confirmation = confirm(
            `Has completado ${checkedCount} de 8 requisitos.\n\n` +
            '¿Estás seguro de que quieres marcar el módulo como completado?\n' +
            'Recomendamos completar todos los requisitos para un aprendizaje óptimo.'
        );
        
        if (!confirmation) return;
    }
    
    alert(
        '🎉 ¡FELICIDADES! Has completado el Módulo 4: Contenido Multimedia\n\n' +
        '✅ Dominas las imágenes responsive y adaptativas\n' +
        '✅ Sabes integrar audio HTML5 en tus proyectos\n' +
        '✅ Puedes trabajar con videos nativos e incrustados\n' +
        '✅ Conoces las mejores prácticas de multimedia web\n' +
        '✅ Entiendes la importancia de la accesibilidad\n\n' +
        '📚 Próximo módulo: Módulo 5 - SEO y Accesibilidad\n\n' +
        '¡Sigue así, estás haciendo un excelente trabajo! 🚀'
    );
    
    setTimeout(() => {
        const goToNextModule = confirm(
            '¿Quieres guardar tu progreso y continuar al Módulo 5?\n\n' +
            'Se recomienda descansar 10 minutos antes de continuar.'
        );
        
        if (goToNextModule) {
            console.log('Progreso guardado. Listo para Módulo 5.');
        }
    }, 500);
}

// Checklist del proyecto final
const projectChecks = document.querySelectorAll('.project-check');
projectChecks.forEach(checkbox => {
    checkbox.addEventListener('change', updateChecklist);
});

function updateChecklist() {
    const total = projectChecks.length;
    const checked = document.querySelectorAll('.project-check:checked').length;
    const percentage = (checked / total) * 100;
    
    document.getElementById('checklistProgress').textContent = checked;
    document.getElementById('checklistBar').style.width = percentage + '%';
    
    if (checked === total) {
        setTimeout(() => {
            if (!localStorage.getItem('module4_completed_alert')) {
                alert('🎉 ¡Excelente! Has cumplido con todos los requisitos del proyecto.\n\nAhora haz clic en "Completar Módulo 4" para finalizar.');
                localStorage.setItem('module4_completed_alert', 'true');
            }
        }, 300);
    }
}

// Atajos de teclado para navegación
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && !e.ctrlKey && !e.shiftKey) {
        nextSection();
    } else if (e.key === 'ArrowLeft' && !e.ctrlKey && !e.shiftKey) {
        previousSection();
    }
});

// Auto-save del proyecto final (opcional)
const finalTextarea = document.getElementById('exerciseFinal');
if (finalTextarea) {
    finalTextarea.addEventListener('input', () => {
        const saveKey = 'module4_final_project';
        try {
            localStorage.setItem(saveKey, finalTextarea.value);
        } catch (e) {
            console.log('No se pudo guardar automáticamente');
        }
    });

    // Cargar proyecto guardado
    const savedProject = localStorage.getItem('module4_final_project');
    if (savedProject && savedProject !== finalTextarea.getAttribute('placeholder')) {
        const loadSaved = confirm('Se encontró un proyecto guardado previamente. ¿Deseas cargarlo?');
        if (loadSaved) {
            finalTextarea.value = savedProject;
        }
    }
}

// Inicializar
updateProgress();
updateChecklist();