let challenges = [
    {q: 'Reto 1: Identifica 3 omisiones y 2 generalizaciones en el anuncio: "Este producto es perfecto para todos"', a: 'omision,generalizacion'},
    {q: 'Reto 2: ¿Cuál es el sistema dominante en la frase "Escucha la diferencia"?', a: 'auditivo'},
    {q: 'Reto 3: Reformula este mensaje racional en emocional: "Este coche consume 4 litros cada 100 km" (escribe "emocional")', a: 'emocional'},
    {q: 'Reto 4: ¿Qué respuesta genera mejor rapport con un cliente visual? (escribe "visual")', a: 'visual'},
    {q: 'Reto 5: Completa la frase aplicando PNL: "Imagina todo lo que puedes..."', a: 'lograr'},
    {q: 'Reto 6: ¿Qué patrón lingüístico aparece en la frase "Siempre obtendrás lo mejor"? (escribe "generalizacion")', a: 'generalizacion'},
    {q: 'Reto 7: Elige la mejor metáfora para un anuncio de café premium: (escribe "energia liquida")', a: 'energia liquida'},
    {q: 'Reto 8: Analiza el texto "Siente la suavidad mientras escuchas el crujido". ¿Qué sistemas sensoriales predominan? (escribe "kinestesico,auditivo")', a: 'kinestesico,auditivo'}
];

let current = 0;
let points = 0;
let startTime = Date.now();
let timerInterval = setInterval(updateTimer, 1000);

function updateTimer() {
    let elapsed = Math.floor((Date.now() - startTime) / 1000);
    let minutes = String(Math.floor(elapsed / 60)).padStart(2, '0');
    let seconds = String(elapsed % 60).padStart(2, '0');
    document.getElementById('time').textContent = `${minutes}:${seconds}`;
}

function loadChallenge() {
    if (current < challenges.length) {
        document.getElementById('challenge').textContent = challenges[current].q;
    } else {
        document.getElementById('challenge').textContent = '¡Has escapado!';
        document.getElementById('input-area').style.display = 'none';
        clearInterval(timerInterval);
    }
}

function submitAnswer() {
    let ans = document.getElementById('answer').value.toLowerCase().trim();
    if (ans === challenges[current].a) {
        points += 10;
        document.getElementById('feedback').textContent = '¡Correcto!';
        current++;
        loadChallenge();
    } else {
        document.getElementById('feedback').textContent = 'Respuesta incorrecta. Debe ser exacta.';
    }
    document.getElementById('points').textContent = points;
    document.getElementById('answer').value = '';
}

loadChallenge();