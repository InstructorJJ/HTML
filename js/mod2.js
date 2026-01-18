let completedExercises = new Set();
let currentProgress = 0;

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    const tabs = document.querySelectorAll('.tab');
    
    sections.forEach(s => s.classList.remove('active'));
    tabs.forEach(t => t.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    event.target.classList.add('active');
    
    updateProgress();
}

function updateProgress() {
    const sections = ['teoria', 'ejemplos', 'ejercicios', 'proyecto'];
    const activeSection = document.querySelector('.section.active').id;
    const sectionIndex = sections.indexOf(activeSection);
    
    const baseProgress = (sectionIndex * 25);
    const exerciseProgress = (completedExercises.size / 5) * 25;
    
    currentProgress = baseProgress + (sectionIndex === 2 ? exerciseProgress : 0);
    
    document.getElementById('progressBar').style.width = currentProgress + '%';
    document.getElementById('progressText').textContent = 'Progreso: ' + Math.round(currentProgress) + '%';
}

function checkExercise(num) {
    const input = document.getElementById('ex' + num).value.toLowerCase().trim();
    const result = document.getElementById('result' + num);
    
    let isCorrect = false;
    let message = '';
    
    switch(num) {
        case 1:
            isCorrect = input.includes('<nav>') && input.includes('<ul>') && 
                        input.includes('<li>') && input.includes('<a') && 
                        input.includes('</nav>');
            message = isCorrect ? 
                '¡Excelente! Has creado correctamente un menú de navegación con nav, ul, li y enlaces.' :
                'Revisa tu código. Debe incluir: <nav>, <ul>, <li> y enlaces <a>.';
            break;
            
        case 2:
            isCorrect = input.includes('<ol') && input.includes('type=') && 
                        (input.includes('"i"') || input.includes("'i'")) &&
                        input.includes('<li>');
            message = isCorrect ?
                '¡Perfecto! Has creado una lista ordenada con numeración romana correctamente.' :
                'Verifica: debe ser <ol type="I"> o type="i" con al menos 3 elementos <li>.';
            break;
            
        case 3:
            isCorrect = input.includes('href=') && input.includes('target="_blank"') && 
                        input.includes('rel="noopener noreferrer"') && 
                        input.includes('mailto:');
            message = isCorrect ?
                '¡Genial! Has incluido enlace interno, externo con seguridad y email.' :
                'Deben estar: enlace interno, uno con target="_blank" y rel="noopener noreferrer", y uno mailto:.';
            break;
            
        case 4:
            isCorrect = input.includes('<dl>') && input.includes('<dt>') && 
                        input.includes('<dd>') && input.includes('</dl>');
            message = isCorrect ?
                '¡Muy bien! Has creado correctamente una lista de definiciones.' :
                'Recuerda usar <dl> con al menos 3 pares de <dt> (término) y <dd> (definición).';
            break;
            
        case 5:
            isCorrect = input.includes('<ul>') && 
                        (input.match(/<ul>/g) || []).length >= 3 &&
                        input.includes('<li>');
            message = isCorrect ?
                '¡Excelente trabajo! Has creado correctamente listas anidadas.' :
                'Debe tener una lista principal con al menos 2 sublistas anidadas dentro.';
            break;
    }
    
    result.className = 'result ' + (isCorrect ? 'success' : 'error');
    result.textContent = message;
    
    if (isCorrect) {
        completedExercises.add(num);
        updateProgress();
    }
}

function resetExercise(num) {
    document.getElementById('ex' + num).value = '';
    document.getElementById('result' + num).className = 'result';
    document.getElementById('result' + num).textContent = '';
}

function completeModule() {
    if (currentProgress === 100 || confirm('¿Estás seguro de que quieres marcar este módulo como completado?')) {
        alert('¡Felicidades! 🎉\n\nHas completado el Módulo 2: Listas y Enlaces.\n\nAhora dominas:\n✅ Listas ordenadas y no ordenadas\n✅ Listas de definición\n✅ Enlaces y navegación\n✅ Estructura semántica\n✅ Maquetación con listas\n\n¡Continúa con el Módulo 3: Formularios!');
        document.getElementById('progressBar').style.width = '100%';
        document.getElementById('progressText').textContent = 'Progreso: 100% ✅ COMPLETADO';
    }
}

updateProgress();