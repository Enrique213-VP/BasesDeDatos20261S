/* ═══════ CONFIGURATION ═══════ */
const ATTENDANCE_CONFIG = {
    validCodes: ['MER', 'BD'],
    excelUrl: 'https://docs.google.com/spreadsheets/d/1MfT1iGoemO7f23oMoXzvLR3vUUGnpfieovnaqRxavx0/edit?usp=sharing'
};

/* ═══════ COURSE MODULES ═══════ */
const COURSE_MODULES = [
    {
        num: 1,
        title: 'Fundamentos y modelado conceptual',
        topics: [
            'Introducción: el problema, qué resuelve una BD, llaves PK/FK, CRUD, tipos de datos SQL',
            'Cardinalidad: 1:1, 1:N, N:M, casos mínimos, ubicación de FK, errores comunes',
            'Ciclo de vida y modelamiento de datos',
            'MER: entidades, atributos, relaciones, diagrama ER',
            'Calidad de datos: dimensiones, tipos problemáticos, aseguramiento, limpieza (depurar, corregir, estandarizar)'
        ]
    },
    {
        num: 2,
        title: 'Del mundo real a la tabla — Diseño y esquemas relacionales',
        topics: [
            'Modelo Relacional: dominio, tupla, esquema, instancia, claves formal, integridad referencial',
            'Mapeo MER → Modelo Relacional: entidades débiles, N:M, atributos multivaluados',
            'Álgebra Relacional: σ, π, ρ, unión, diferencia, producto cartesiano',
            'Joins: natural, interno, externo izquierdo/derecho/completo',
            'Normalización: 1FN, 2FN, 3FN, FNBC, 4FN',
            'Cuándo desnormalizar: trade-offs en sistemas analíticos'
        ]
    },
    {
        num: 3,
        title: 'Hablarle a la base de datos — SQL',
        topics: [
            'DDL: CREATE, ALTER, DROP, restricciones (NOT NULL, UNIQUE, CHECK, PK, FK)',
            'DML: INSERT, UPDATE, DELETE',
            'Consultas: SELECT, FROM, WHERE, JOINs múltiples',
            'GROUP BY, HAVING, subconsultas correlacionadas',
            'Funciones de ventana: OVER, PARTITION BY, RANK, LAG, LEAD'
        ]
    },
    {
        num: 4,
        title: 'Más allá del SELECT — SQL avanzado y administración',
        topics: [
            'Triggers: CREATE TRIGGER, BEFORE/AFTER, FOR EACH ROW, casos de uso',
            'Stored Procedures: lógica en el servidor, parámetros IN/OUT',
            'Funciones definidas por el usuario (UDF)',
            'Vistas: CREATE VIEW, vistas materializadas, cuándo usarlas',
            'Indexación: B-Tree, Hash, covering indexes, particionamiento',
            'Transacciones y ACID: dirty read, niveles de aislamiento, deadlocks, MVCC',
            'EXPLAIN / EXPLAIN ANALYZE: planes de ejecución'
        ]
    },
    {
        num: 5,
        title: 'La base de datos en el mundo real — Seguridad y arquitecturas modernas',
        topics: [
            'Seguridad: SQL Injection, roles, GRANT/REVOKE, cifrado, auditoría, OWASP',
            'NoSQL: teorema CAP, documento, clave-valor, columnar, grafos, SQL vs NoSQL',
            'Data Warehouse: OLTP vs OLAP, esquema estrella y copo de nieve',
            'Operaciones OLAP: roll-up, drill-down, slice, dice, pivot',
            'Data Lakehouse y arquitectura Medallion',
            'Bases de datos vectoriales: embeddings, búsqueda por similitud, uso en IA'
        ]
    }
];

/* ═══════ FUNNY ERROR MESSAGES ═══════ */
const FUNNY_MESSAGES = [
    "🤔 SELECT * FROM codigos WHERE valor = '???' — 0 rows returned.",
    "🔒 FOREIGN KEY violation: ese código no existe en nuestra tabla.",
    "⚠️ ERROR 1045: Acceso denegado. ¿Seguro que anotaste bien el código?",
    "🗃️ Dato no encontrado. Quizás necesitas normalizar tu memoria.",
    "💾 INSERT INTO intentos VALUES ('fallido') — prueba con el código correcto.",
    "🧩 JOIN fallido: tu código no coincide con ningún registro.",
    "📊 Query sin resultados. Hint: el código se da en clase, no se adivina.",
    "🔍 Full table scan completado... código no encontrado.",
    "⏱️ Timeout de paciencia alcanzado. Intenta con el código real.",
    "🎲 RANDOM() no es una estrategia válida para encontrar el código."
];

/* ═══════ RATE LIMITING ═══════ */
let attemptCount = 0;
let lastAttemptTime = 0;
const MAX_ATTEMPTS = 5;
const COOLDOWN_PERIOD = 30000;

/* ═══════ INITIALIZATION ═══════ */
document.addEventListener('DOMContentLoaded', function () {
    renderModules();
    initializeEventListeners();
    initializeAnimations();
});

/* ═══════ MODULE RENDERING ═══════ */
function renderModules() {
    const timeline = document.getElementById('moduleTimeline');
    if (!timeline) return;

    timeline.innerHTML = '';

    COURSE_MODULES.forEach((module, index) => {
        const node = document.createElement('div');
        node.className = 'module-node' + (index === 0 ? ' active' : '');

        const topicsHTML = module.topics
            .map(t => `<div class="topic-item"><div class="topic-bullet"></div>${t}</div>`)
            .join('');

        node.innerHTML = `
            <div class="module-dot"></div>
            <div class="module-card-inner">
                <div class="module-head">
                    <span class="module-num">M${module.num}</span>
                    <span class="module-name">${module.title}</span>
                    <span class="module-toggle">▸</span>
                </div>
                <div class="module-topics">
                    ${topicsHTML}
                </div>
            </div>
        `;

        node.addEventListener('click', () => toggleModule(node));
        timeline.appendChild(node);
    });
}

function toggleModule(node) {
    document.querySelectorAll('.module-node').forEach(n => n.classList.remove('active'));
    node.classList.add('active');
}

/* ═══════ EVENT LISTENERS ═══════ */
function initializeEventListeners() {
    const attendanceInput = document.getElementById('attendanceCode');
    if (attendanceInput) {
        attendanceInput.addEventListener('keypress', function (event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                checkAttendance();
            }
        });

        attendanceInput.addEventListener('input', function (event) {
            event.target.value = event.target.value.replace(/[^A-Za-z0-9]/g, '');
        });
    }

    const modal = document.getElementById('modal');
    if (modal) {
        modal.addEventListener('click', function (event) {
            if (event.target === event.currentTarget) closeModal();
        });
    }
}

/* ═══════ ATTENDANCE SYSTEM ═══════ */
function checkAttendance() {
    const input = document.getElementById('attendanceCode');
    const code = input.value.trim();

    if (!code) {
        showModal('⚠️ Campo vacío', 'Ingresa un código de acceso para continuar.');
        return;
    }

    if (!checkRateLimit()) {
        const remainingTime = Math.ceil((COOLDOWN_PERIOD - (Date.now() - lastAttemptTime)) / 1000);
        showModal('⏰ Demasiados intentos', `Espera ${remainingTime}s antes de intentar de nuevo.`);
        return;
    }

    if (isValidCode(code)) {
        handleValidCode(input);
    } else {
        handleInvalidCode(input);
    }
}

function isValidCode(code) {
    return ATTENDANCE_CONFIG.validCodes.some(
        validCode => validCode.toLowerCase() === code.toLowerCase()
    );
}

function handleValidCode(input) {
    input.value = '';
    showModal('✅ ¡Código correcto!', 'Redirigiendo al registro de asistencia...');
    setTimeout(() => {
        window.open(ATTENDANCE_CONFIG.excelUrl, '_blank');
        closeModal();
    }, 1500);
}

function handleInvalidCode(input) {
    attemptCount++;
    lastAttemptTime = Date.now();

    input.classList.add('error');
    const randomMessage = FUNNY_MESSAGES[Math.floor(Math.random() * FUNNY_MESSAGES.length)];
    showModal('🚫 Código incorrecto', randomMessage);

    setTimeout(() => {
        input.value = '';
        input.classList.remove('error');
        input.focus();
    }, 500);
}

function checkRateLimit() {
    if (Date.now() - lastAttemptTime > COOLDOWN_PERIOD) {
        attemptCount = 0;
    }
    return attemptCount < MAX_ATTEMPTS;
}

/* ═══════ MODAL ═══════ */
function showModal(title, message) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalMsg').textContent = message;
    document.getElementById('modal').classList.add('show');
}

function closeModal() {
    document.getElementById('modal').classList.remove('show');
}

/* ═══════ SCROLL ANIMATIONS ═══════ */
function initializeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ═══════ UTILITY FUNCTIONS ═══════ */
function updateValidCodes(newCodes) {
    if (Array.isArray(newCodes)) {
        ATTENDANCE_CONFIG.validCodes = newCodes;
        console.log('Códigos de asistencia actualizados:', newCodes);
    }
}

function updateExcelUrl(newUrl) {
    if (typeof newUrl === 'string' && newUrl.length > 0) {
        ATTENDANCE_CONFIG.excelUrl = newUrl;
        console.log('URL del Excel actualizada:', newUrl);
    }
}

function getAttendanceStats() {
    return {
        attempts: attemptCount,
        lastAttempt: lastAttemptTime ? new Date(lastAttemptTime).toLocaleString() : null,
        cooldownActive: attemptCount >= MAX_ATTEMPTS && (Date.now() - lastAttemptTime) < COOLDOWN_PERIOD,
        remainingCooldown: attemptCount >= MAX_ATTEMPTS
            ? Math.max(0, COOLDOWN_PERIOD - (Date.now() - lastAttemptTime)) / 1000
            : 0
    };
}

function resetAttempts() {
    attemptCount = 0;
    lastAttemptTime = 0;
    console.log('Intentos de asistencia reseteados');
}

/* ═══════ ERROR HANDLING ═══════ */
window.onerror = function (message, source, lineno, colno, error) {
    console.error('Error global capturado:', { message, source, line: lineno, column: colno, error });
    return false;
};
