let completedObjectives = 0;
const totalObjectives = 8;

function toggleCheck(item) {
    const checkbox = item.querySelector('input[type="checkbox"]');
    checkbox.checked = !checkbox.checked;
    
    if (checkbox.checked) {
        item.classList.add('completed');
        completedObjectives++;
    } else {
        item.classList.remove('completed');
        completedObjectives--;
    }
    
    updateProgress();
}

function updateProgress() {
    const percentage = (completedObjectives / totalObjectives) * 100;
    const progressText = document.getElementById('progressText');
    const progressCircle = document.getElementById('progressCircle');
    
    progressText.textContent = Math.round(percentage) + '%';
    
    const circumference = 2 * Math.PI * 85;
    const offset = circumference - (percentage / 100) * circumference;
    progressCircle.style.strokeDashoffset = offset;
}

function showProjectTab(index) {
    const tabs = document.querySelectorAll('.project-tab');
    const contents = document.querySelectorAll('.project-content');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    contents.forEach(content => content.classList.remove('active'));
    
    tabs[index].classList.add('active');
    contents[index].classList.add('active');
}

function showPortfolioSection(section) {
    const sections = ['inicio', 'sobre', 'skills', 'projects', 'contact'];
    
    sections.forEach(s => {
        const elem = document.getElementById('section-' + s);
        if (elem) {
            elem.style.display = s === section ? 'block' : 'none';
        }
    });
}

function handleDemoSubmit(e) {
    e.preventDefault();
    alert('¡Mensaje enviado! 📧\n\nEsta es una demostración. En tu proyecto real, aquí enviarías el formulario a un servidor.');
    e.target.reset();
}

function celebrar() {
    const emojis = ['🎉', '🎊', '🥳', '🎈', '🎆', '✨', '🌟', '⭐'];
    let mensaje = '\n\n';
    
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 10; j++) {
            mensaje += emojis[Math.floor(Math.random() * emojis.length)] + ' ';
        }
        mensaje += '\n';
    }
    
    alert('¡FELICITACIONES!' + mensaje + '\n¡Has completado el curso de HTML, CSS y JavaScript!\n\nAhora eres capaz de crear sitios web profesionales. 🚀');
}

// Inicializar
updateProgress();