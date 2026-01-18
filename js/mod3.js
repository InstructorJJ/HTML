const completed = {
    leccion1: false,
    leccion2: false,
    leccion3: false,
    leccion4: false
};

const quizAnswers = {
    1: 'b',
    2: 'b',
    3: 'c',
    4: 'b',
    5: 'b',
    6: 'c'
};

const userQuizAnswers = {};

function openTab(tabName) {
    const contents = document.querySelectorAll('.tab-content');
    const btns = document.querySelectorAll('.tab-btn');
    
    contents.forEach(content => content.classList.remove('active'));
    btns.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function markComplete(leccion) {
    completed[leccion] = true;
    const tabBtns = document.querySelectorAll('.tab-btn');
    const leccionIndex = {
        'leccion1': 0,
        'leccion2': 1,
        'leccion3': 2,
        'leccion4': 3
    };
    
    tabBtns[leccionIndex[leccion]].classList.add('completed');
    updateProgress();
    
    const alert = document.createElement('div');
    alert.className = 'alert alert-success';
    alert.textContent = '✓ ¡Lección completada exitosamente!';
    alert.style.display = 'block';
    event.target.parentElement.appendChild(alert);
    
    setTimeout(() => alert.remove(), 3000);
}

function updateProgress() {
    const total = Object.keys(completed).length;
    const completedCount = Object.values(completed).filter(v => v).length;
    const percentage = (completedCount / total) * 100;
    
    document.getElementById('progressBar').style.width = percentage + '%';
}

function validateForm(event) {
    event.preventDefault();
    const msg = document.getElementById('validacionMsg');
    msg.className = 'alert alert-success';
    msg.textContent = '✓ ¡Formulario válido! Todos los campos cumplen las validaciones.';
    msg.style.display = 'block';
    
    setTimeout(() => {
        msg.style.display = 'none';
    }, 3000);
    
    return false;
}

function checkExercise(num) {
    const code = document.getElementById('ejercicio' + num).value.trim();
    const result = document.getElementById('result' + num);
    
    if (code.length === 0) {
        result.className = 'alert alert-error';
        result.textContent = '❌ Por favor escribe tu código antes de verificar.';
        result.style.display = 'block';
        return;
    }
    
    const requirements = {
        1: ['<input', 'type="text"', 'type="email"', 'type="tel"', '<textarea', 'required'],
        2: ['<input', 'type="text"', 'type="email"', 'type="password"', 'type="date"', 'type="radio"', 'type="checkbox"', '<select', 'required'],
        3: ['<fieldset>', '<legend>', 'type="text"', 'type="email"', 'type="tel"', 'pattern', '<select', 'optgroup', 'type="date"', '<textarea', 'maxlength']
    };
    
    const needed = requirements[num];
    const missing = needed.filter(req => !code.toLowerCase().includes(req.toLowerCase()));
    
    if (missing.length === 0) {
        result.className = 'alert alert-success';
        result.textContent = '✓ ¡Excelente! Tu código incluye todos los elementos requeridos.';
    } else {
        result.className = 'alert alert-info';
        result.textContent = '⚠️ Te faltan algunos elementos: ' + missing.join(', ');
    }
    
    result.style.display = 'block';
}

function selectQuizOption(element, question, answer) {
    const options = element.parentElement.querySelectorAll('.quiz-option');
    options.forEach(opt => {
        opt.classList.remove('selected');
    });
    
    element.classList.add('selected');
    userQuizAnswers[question] = answer;
}

function submitQuiz() {
    const totalQuestions = Object.keys(quizAnswers).length;
    
    if (Object.keys(userQuizAnswers).length < totalQuestions) {
        const result = document.getElementById('quizResult');
        result.className = 'alert alert-error';
        result.textContent = '❌ Por favor responde todas las preguntas antes de enviar.';
        result.style.display = 'block';
        return;
    }
    
    let correct = 0;
    
    for (let q = 1; q <= totalQuestions; q++) {
        const options = document.querySelectorAll(`.quiz-question:nth-child(${q}) .quiz-option`);
        const correctAnswer = quizAnswers[q];
        const userAnswer = userQuizAnswers[q];
        
        options.forEach((opt, index) => {
            const optionLetter = String.fromCharCode(97 + index);
            
            if (optionLetter === correctAnswer) {
                opt.classList.add('correct');
                if (userAnswer === correctAnswer) {
                    correct++;
                }
            } else if (optionLetter === userAnswer && userAnswer !== correctAnswer) {
                opt.classList.add('incorrect');
            }
        });
    }
    
    const percentage = (correct / totalQuestions) * 100;
    const result = document.getElementById('quizResult');
    
    if (percentage >= 80) {
        result.className = 'alert alert-success';
        result.textContent = `🎉 ¡Excelente! Obtuviste ${correct}/${totalQuestions} respuestas correctas (${percentage.toFixed(0)}%)`;
    } else if (percentage >= 60) {
        result.className = 'alert alert-info';
        result.textContent = `✓ Bien hecho. Obtuviste ${correct}/${totalQuestions} respuestas correctas (${percentage.toFixed(0)}%). Repasa los temas donde fallaste.`;
    } else {
        result.className = 'alert alert-error';
        result.textContent = `📚 Obtuviste ${correct}/${totalQuestions} respuestas correctas (${percentage.toFixed(0)}%). Te recomendamos repasar las lecciones.`;
    }
    
    result.style.display = 'block';
    
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
}