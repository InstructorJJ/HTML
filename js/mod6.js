function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    const buttons = document.querySelectorAll('.module-btn');
    
    sections.forEach(section => section.classList.remove('active'));
    buttons.forEach(button => button.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    event.target.classList.add('active');
    
    window.scrollTo({top: 0, behavior: 'smooth'});
}

function verificarEjercicio1() {
    const code = document.getElementById('ejercicio1').value.toLowerCase();
    const resultado = document.getElementById('resultado1');
    
    const checks = {
        maxWidth: code.includes('max-width') && code.includes('300px'),
        padding: code.includes('padding') && code.includes('20px'),
        borderRadius: code.includes('border-radius') && code.includes('10px'),
        boxShadow: code.includes('box-shadow'),
        background: code.includes('background') && code.includes('#f8fafc')
    };
    
    const passed = Object.values(checks).filter(v => v).length;
    const total = Object.keys(checks).length;
    
    if (passed === total) {
        resultado.className = 'result show correct';
        resultado.innerHTML = '<strong>✅ ¡Excelente!</strong> Has creado la tarjeta correctamente con todas las propiedades necesarias.';
    } else {
        resultado.className = 'result show incorrect';
        resultado.innerHTML = '<strong>❌ Casi allí...</strong> Has incluido ' + passed + ' de ' + total + ' propiedades. Revisa: max-width, padding, border-radius, box-shadow y background.';
    }
}

function resetEjercicio1() {
    document.getElementById('ejercicio1').value = '.card-producto {\n    /* Tu código aquí */\n}';
    document.getElementById('resultado1').className = 'result';
}

function verificarEjercicio2() {
    const code = document.getElementById('ejercicio2').value.toLowerCase();
    const resultado = document.getElementById('resultado2');
    
    const checks = {
        display: code.includes('display') && code.includes('flex'),
        justify: code.includes('justify-content') && code.includes('space-between'),
        align: code.includes('align-items') && code.includes('center'),
        gap: code.includes('gap') && code.includes('20px'),
        padding: code.includes('padding') && code.includes('30px')
    };
    
    const passed = Object.values(checks).filter(v => v).length;
    const total = Object.keys(checks).length;
    
    if (passed === total) {
        resultado.className = 'result show correct';
        resultado.innerHTML = '<strong>✅ ¡Perfecto!</strong> Tu contenedor Flexbox está correctamente configurado con todas las propiedades.';
    } else {
        resultado.className = 'result show incorrect';
        resultado.innerHTML = '<strong>❌ Sigue intentando...</strong> Has incluido ' + passed + ' de ' + total + ' propiedades. Verifica display, justify-content, align-items, gap y padding.';
    }
}

function resetEjercicio2() {
    document.getElementById('ejercicio2').value = '.flex-container {\n    /* Tu código aquí */\n}';
    document.getElementById('resultado2').className = 'result';
}

function verificarEjercicio3() {
    const code = document.getElementById('ejercicio3').value.toLowerCase();
    const resultado = document.getElementById('resultado3');
    
    const checks = {
        display: code.includes('display') && code.includes('grid'),
        repeat: code.includes('repeat') && code.includes('auto-fit'),
        minmax: code.includes('minmax') && code.includes('200px'),
        gap: code.includes('gap') && code.includes('20px'),
        padding: code.includes('padding') && code.includes('20px')
    };
    
    const passed = Object.values(checks).filter(v => v).length;
    const total = Object.keys(checks).length;
    
    if (passed === total) {
        resultado.className = 'result show correct';
        resultado.innerHTML = '<strong>✅ ¡Increíble!</strong> Tu galería Grid responsive está perfectamente implementada y se adaptará a cualquier pantalla.';
    } else {
        resultado.className = 'result show incorrect';
        resultado.innerHTML = '<strong>❌ Continúa practicando...</strong> Has incluido ' + passed + ' de ' + total + ' elementos. Revisa: display grid, repeat, auto-fit, minmax, gap y padding.';
    }
}

function resetEjercicio3() {
    document.getElementById('ejercicio3').value = '.galeria {\n    /* Tu código aquí */\n}';
    document.getElementById('resultado3').className = 'result';
}

function verificarEjercicio4() {
    const code = document.getElementById('ejercicio4').value.toLowerCase();
    const resultado = document.getElementById('resultado4');
    
    const checks = {
        padding: code.includes('padding') && code.includes('15px') && code.includes('30px'),
        background: code.includes('background') && code.includes('#667eea'),
        color: code.includes('color') && code.includes('white'),
        borderRadius: code.includes('border-radius') && code.includes('8px'),
        hover: code.includes(':hover') && code.includes('#764ba2'),
        transition: code.includes('transition') && code.includes('0.3')
    };
    
    const passed = Object.values(checks).filter(v => v).length;
    const total = Object.keys(checks).length;
    
    if (passed >= 5) {
        resultado.className = 'result show correct';
        resultado.innerHTML = '<strong>✅ ¡Fantástico!</strong> Tu botón tiene un diseño profesional con efectos hover suaves y atractivos.';
    } else {
        resultado.className = 'result show incorrect';
        resultado.innerHTML = '<strong>❌ Casi lo tienes...</strong> Has incluido ' + passed + ' de ' + total + ' propiedades. Revisa padding, background, color, border-radius, hover y transition.';
    }
}

function resetEjercicio4() {
    document.getElementById('ejercicio4').value = '.boton {\n    /* Tu código aquí */\n}\n\n.boton:hover {\n    /* Tu código aquí */\n}';
    document.getElementById('resultado4').className = 'result';
}