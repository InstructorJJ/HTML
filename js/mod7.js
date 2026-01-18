let currentTab = 0;
let completedTabs = new Set();
let contadorClicks = 0;
let tareas = [];

function showTab(index) {
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    contents.forEach(content => content.classList.remove('active'));
    
    tabs[index].classList.add('active');
    contents[index].classList.add('active');
    
    currentTab = index;
    completedTabs.add(index);
    updateProgress();
}

function updateProgress() {
    const totalTabs = 8;
    const progress = (completedTabs.size / totalTabs) * 100;
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = progress + '%';
    progressBar.textContent = Math.round(progress) + '%';
}

function primerPrograma() {
    const output = document.getElementById('output1');
    const fecha = new Date();
    output.innerHTML = `
        <span class="string">¡Hola! Este es tu primer programa JavaScript</span><br>
        <span class="comment">// Fecha actual:</span> <span class="keyword">${fecha.toLocaleDateString()}</span><br>
        <span class="comment">// Hora:</span> <span class="number">${fecha.toLocaleTimeString()}</span><br>
        <span class="function">console.log</span>(<span class="string">"¡JavaScript funciona!"</span>);
    `;
}

function mostrarVariables() {
    const nombre = document.getElementById('varNombre').value || "Sin nombre";
    const edad = document.getElementById('varEdad').value || "Sin edad";
    const output = document.getElementById('outputVars');
    
    output.innerHTML = `
        <span class="keyword">const</span> nombre = <span class="string">"${nombre}"</span>;<br>
        <span class="keyword">const</span> edad = <span class="number">${edad}</span>;<br>
        <span class="keyword">const</span> mensaje = <span class="string">\`Hola \${nombre}, tienes \${edad} años\`</span>;<br><br>
        <span class="comment">// Resultado:</span><br>
        <span class="string">"Hola ${nombre}, tienes ${edad} años"</span>
    `;
}

function calcular() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operador = document.getElementById('operador').value;
    let resultado;

    switch(operador) {
        case '+':
            resultado = num1 + num2;
            break;
        case '-':
            resultado = num1 - num2;
            break;
        case '*':
            resultado = num1 * num2;
            break;
        case '/':
            resultado = num2 !== 0 ? num1 / num2 : "Error: División por cero";
            break;
        case '%':
            resultado = num1 % num2;
            break;
    }

    const output = document.getElementById('resultadoCalc');
    output.innerHTML = `
        <span class="number">${num1}</span> <span class="keyword">${operador}</span> <span class="number">${num2}</span> = <span class="string">${resultado}</span>
    `;
}

function evaluarNota() {
    const nota = parseFloat(document.getElementById('notaInput').value);
    let mensaje, emoji;

    if (isNaN(nota) || nota < 0 || nota > 100) {
        mensaje = "Por favor ingresa una nota válida entre 0 y 100";
        emoji = "⚠️";
    } else if (nota >= 90) {
        mensaje = "Excelente";
        emoji = "🌟";
    } else if (nota >= 80) {
        mensaje = "Muy bien";
        emoji = "😊";
    } else if (nota >= 70) {
        mensaje = "Bien";
        emoji = "👍";
    } else if (nota >= 60) {
        mensaje = "Suficiente";
        emoji = "✓";
    } else {
        mensaje = "Necesitas estudiar más";
        emoji = "📚";
    }

    const output = document.getElementById('resultadoNota');
    output.innerHTML = `${emoji} <span class="string">${mensaje}</span> <span class="comment">// Nota: ${nota}</span>`;
}

function mostrarDia() {
    const dia = parseInt(document.getElementById('diaSelect').value);
    const dias = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    const nombreDia = dias[dia] || "Día inválido";
    
    const output = document.getElementById('resultadoDia');
    output.innerHTML = `
        <span class="keyword">Día</span> <span class="number">${dia}</span> = <span class="string">"${nombreDia}"</span>
    `;
}

function generarTabla() {
    const num = parseInt(document.getElementById('tablaNum').value);
    let tabla = `<span class="comment">// Tabla del ${num}</span><br>`;
    
    for (let i = 1; i <= 10; i++) {
        tabla += `<span class="number">${num}</span> × <span class="number">${i}</span> = <span class="string">${num * i}</span><br>`;
    }
    
    document.getElementById('resultadoTabla').innerHTML = tabla;
}

function convertirTemp() {
    const temp = parseFloat(document.getElementById('tempInput').value);
    const tipo = document.getElementById('conversionType').value;
    let resultado;

    if (tipo === 'cToF') {
        resultado = (temp * 9/5) + 32;
        document.getElementById('resultadoTemp').innerHTML = `
            <span class="number">${temp}</span>°C = <span class="string">${resultado.toFixed(2)}</span>°F
        `;
    } else {
        resultado = (temp - 32) * 5/9;
        document.getElementById('resultadoTemp').innerHTML = `
            <span class="number">${temp}</span>°F = <span class="string">${resultado.toFixed(2)}</span>°C
        `;
    }
}

function cambiarColor(color) {
    document.getElementById('colorBox').style.background = color;
}

function incrementarContador() {
    contadorClicks++;
    document.getElementById('contadorSpan').textContent = contadorClicks;
}

function resetearContador() {
    contadorClicks = 0;
    document.getElementById('contadorSpan').textContent = contadorClicks;
}

function validarEdad() {
    const edad = parseInt(document.getElementById('edadVotar').value);
    const resultado = document.getElementById('resultadoEdad');
    resultado.style.display = 'block';

    if (isNaN(edad)) {
        resultado.className = 'result error';
        resultado.textContent = '⚠️ Por favor ingresa una edad válida';
    } else if (edad >= 18) {
        resultado.className = 'result success';
        resultado.textContent = `✓ Tienes ${edad} años. Puedes votar.`;
    } else {
        resultado.className = 'result error';
        resultado.textContent = `✗ Tienes ${edad} años. No puedes votar aún. Te faltan ${18 - edad} años.`;
    }
}

function calcularPromedio() {
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);
    const nota3 = parseFloat(document.getElementById('nota3').value);
    const resultado = document.getElementById('resultadoPromedio');
    resultado.style.display = 'block';

    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        resultado.className = 'result error';
        resultado.textContent = '⚠️ Por favor ingresa las 3 calificaciones';
        return;
    }

    const promedio = (nota1 + nota2 + nota3) / 3;
    
    if (promedio >= 60) {
        resultado.className = 'result success';
        resultado.textContent = `✓ Promedio: ${promedio.toFixed(2)} - ¡Aprobado!`;
    } else {
        resultado.className = 'result error';
        resultado.textContent = `✗ Promedio: ${promedio.toFixed(2)} - Reprobado`;
    }
}

function contarPalabras() {
    const texto = document.getElementById('textoInput').value.trim();
    const resultado = document.getElementById('resultadoPalabras');
    resultado.style.display = 'block';

    if (texto === '') {
        resultado.className = 'result error';
        resultado.textContent = '⚠️ Por favor escribe algo de texto';
        return;
    }

    const palabras = texto.split(/\s+/).filter(palabra => palabra.length > 0);
    const caracteres = texto.length;
    
    resultado.className = 'result success';
    resultado.innerHTML = `
        📝 <strong>Palabras:</strong> ${palabras.length}<br>
        🔤 <strong>Caracteres:</strong> ${caracteres}<br>
        📊 <strong>Promedio caracteres/palabra:</strong> ${(caracteres / palabras.length).toFixed(2)}
    `;
}

function agregarTarea() {
    const input = document.getElementById('tareaInput');
    const texto = input.value.trim();
    
    if (texto === '') {
        alert('Por favor escribe una tarea');
        return;
    }

    const id = Date.now();
    tareas.push({ id, texto, completada: false });
    
    input.value = '';
    renderizarTareas();
}

function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);
    renderizarTareas();
}

function toggleTarea(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        tarea.completada = !tarea.completada;
        renderizarTareas();
    }
}

function renderizarTareas() {
    const lista = document.getElementById('listaTareas');
    
    if (tareas.length === 0) {
        lista.innerHTML = '<p style="color: #666; text-align: center;">No hay tareas. ¡Agrega una!</p>';
        return;
    }

    lista.innerHTML = tareas.map(tarea => `
        <div class="task-item ${tarea.completada ? 'completed' : ''}">
            <span onclick="toggleTarea(${tarea.id})" style="cursor: pointer; flex: 1;">
                ${tarea.completada ? '✓' : '○'} ${tarea.texto}
            </span>
            <button class="delete-btn" onclick="eliminarTarea(${tarea.id})">Eliminar</button>
        </div>
    `).join('');
}

// Inicializar
updateProgress();