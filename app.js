/* ==========================================================================
   OPTIFAN IC 411 - ENGINEERING LOGIC & INTERACTIVE SUITE
   Reconstructed Version 4.0 - Carbon & Obsidian Edition
   ========================================================================== */

// 1. Matriz de Dimensionamiento Paramétrico de Carcasas IEC (3 Niveles: 2, 4 y 6 Polos)
const IEC_MATRIX = [
    // IEC 63
    { frame: "63", poles: 2, D_ext: 97,  D_eje: 11, N: 6,  h: 11, material: "PETG Industrial / ASA" },
    { frame: "63", poles: 4, D_ext: 115, D_eje: 11, N: 8,  h: 16, material: "PETG Industrial / ASA" },
    { frame: "63", poles: 6, D_ext: 115, D_eje: 11, N: 12, h: 18, material: "PETG Industrial / ASA" },
    
    // IEC 71
    { frame: "71", poles: 2, D_ext: 109, D_eje: 14, N: 6,  h: 12, material: "PETG Industrial / ASA" },
    { frame: "71", poles: 4, D_ext: 130, D_eje: 14, N: 8,  h: 18, material: "PETG Industrial / ASA" },
    { frame: "71", poles: 6, D_ext: 130, D_eje: 14, N: 12, h: 20, material: "PETG Industrial / ASA" },
    
    // IEC 80
    { frame: "80", poles: 2, D_ext: 126, D_eje: 19, N: 6,  h: 14, material: "PETG Industrial / ASA" },
    { frame: "80", poles: 4, D_ext: 150, D_eje: 19, N: 8,  h: 21, material: "PETG Industrial / ASA" },
    { frame: "80", poles: 6, D_ext: 150, D_eje: 19, N: 12, h: 24, material: "PETG Industrial / ASA" },
    
    // IEC 90
    { frame: "90", poles: 2, D_ext: 141, D_eje: 24, N: 6,  h: 16, material: "PETG Industrial / ASA" },
    { frame: "90", poles: 4, D_ext: 168, D_eje: 24, N: 8,  h: 24, material: "PETG Industrial / ASA" },
    { frame: "90", poles: 6, D_ext: 168, D_eje: 24, N: 12, h: 27, material: "PETG Industrial / ASA" },
    
    // IEC 100
    { frame: "100", poles: 2, D_ext: 158, D_eje: 28, N: 6,  h: 18, material: "ASA Industrial / ASA-CF" },
    { frame: "100", poles: 4, D_ext: 188, D_eje: 28, N: 8,  h: 26, material: "PETG Industrial / ASA" },
    { frame: "100", poles: 6, D_ext: 188, D_eje: 28, N: 12, h: 30, material: "PETG Industrial / ASA" },
    
    // IEC 112
    { frame: "112", poles: 2, D_ext: 176, D_eje: 28, N: 6,  h: 20, material: "ASA Industrial / ASA-CF" },
    { frame: "112", poles: 4, D_ext: 210, D_eje: 28, N: 8,  h: 29, material: "PETG Industrial / ASA" },
    { frame: "112", poles: 6, D_ext: 210, D_eje: 28, N: 12, h: 33, material: "PETG Industrial / ASA" },
    
    // IEC 132
    { frame: "132", poles: 2, D_ext: 210, D_eje: 38, N: 6,  h: 23, material: "ASA + Fibra de Carbono" },
    { frame: "132", poles: 4, D_ext: 250, D_eje: 38, N: 8,  h: 35, material: "ASA Industrial / PETG" },
    { frame: "132", poles: 6, D_ext: 250, D_eje: 38, N: 12, h: 40, material: "ASA Industrial / PETG" },
    
    // IEC 160
    { frame: "160", poles: 2, D_ext: 256, D_eje: 42, N: 6,  h: 28, material: "ASA + Fibra de Carbono" },
    { frame: "160", poles: 4, D_ext: 305, D_eje: 42, N: 8,  h: 43, material: "ASA Industrial / PETG" },
    { frame: "160", poles: 6, D_ext: 305, D_eje: 42, N: 12, h: 48, material: "ASA Industrial / PETG" },
 
    // IEC 180
    { frame: "180", poles: 2, D_ext: 290, D_eje: 48, N: 6,  h: 32, material: "ASA + Fibra de Carbono" },
    { frame: "180", poles: 4, D_ext: 345, D_eje: 48, N: 8,  h: 48, material: "ASA + Fibra de Carbono" },
    { frame: "180", poles: 6, D_ext: 345, D_eje: 48, N: 12, h: 54, material: "ASA Industrial" },
 
    // IEC 200
    { frame: "200", poles: 2, D_ext: 320, D_eje: 55, N: 6,  h: 35, material: "ASA + Fibra de Carbono" },
    { frame: "200", poles: 4, D_ext: 380, D_eje: 55, N: 8,  h: 53, material: "ASA + Fibra de Carbono" },
    { frame: "200", poles: 6, D_ext: 380, D_eje: 55, N: 12, h: 60, material: "ASA + Fibra de Carbono" },
 
    // IEC 225
    { frame: "225", poles: 2, D_ext: 360, D_eje: 55, N: 6,  h: 40, material: "ASA + Fibra de Carbono" },
    { frame: "225", poles: 4, D_ext: 430, D_eje: 60, N: 8,  h: 60, material: "ASA + Fibra de Carbono" },
    { frame: "225", poles: 6, D_ext: 430, D_eje: 60, N: 12, h: 68, material: "ASA + Fibra de Carbono" },
 
    // IEC 250
    { frame: "250", poles: 2, D_ext: 400, D_eje: 60, N: 6,  h: 45, material: "ASA-CF (Obligatorio)" },
    { frame: "250", poles: 4, D_ext: 475, D_eje: 65, N: 8,  h: 68, material: "ASA + Fibra de Carbono" },
    { frame: "250", poles: 6, D_ext: 475, D_eje: 65, N: 12, h: 76, material: "ASA + Fibra de Carbono" },
 
    // IEC 280
    { frame: "280", poles: 2, D_ext: 450, D_eje: 65, N: 6,  h: 50, material: "ASA-CF (Obligatorio)" },
    { frame: "280", poles: 4, D_ext: 535, D_eje: 75, N: 8,  h: 76, material: "ASA-CF (Obligatorio)" },
    { frame: "280", poles: 6, D_ext: 535, D_eje: 75, N: 12, h: 85, material: "ASA + Fibra de Carbono" },
 
    // IEC 315
    { frame: "315", poles: 2, D_ext: 500, D_eje: 65, N: 6,  h: 56, material: "ASA-CF (Obligatorio)" },
    { frame: "315", poles: 4, D_ext: 600, D_eje: 80, N: 8,  h: 85, material: "ASA-CF (Obligatorio)" },
    { frame: "315", poles: 6, D_ext: 600, D_eje: 80, N: 12, h: 95, material: "ASA-CF (Obligatorio)" }
];

// 2. Base de Datos de Parámetros de Impresión 3D
const MATERIALS_DB = {
    standard: {
        badge: "PETG INDUSTRIAL",
        title: "PETG de Grado Industrial",
        description: "Excelente tenacidad, ductilidad frente a impactos y sobresaliente resistencia química a lubricantes e hidrocarburos. Ideal para esfuerzos tangenciales moderados y diámetros menores.",
        extruder: "235 - 245 °C",
        bed: "75 - 85 °C",
        infill: "Giroide ≥ 50%",
        cooling: "30% - 50%",
        note: "<strong>Nota de Impresión:</strong> Utilizar relleno Giroide 3D para distribuir uniformemente los esfuerzos centrífugos en todas las direcciones tridimensionales."
    },
    advanced_asa: {
        badge: "ASA INDUSTRIAL",
        title: "Acrilonitrilo Estireno Acrilato (ASA)",
        description: "Termoplástico de alta rigidez estructural y excelente estabilidad dimensional ante temperaturas de hasta 95°C. Resistente a la intemperie y radiación UV, ideal para carcasas intermedias.",
        extruder: "250 - 260 °C",
        bed: "90 - 100 °C",
        infill: "Giroide ≥ 60%",
        cooling: "0% - 15% (Impresora cerrada)",
        note: "<strong>Nota de Impresión:</strong> Imprimir en cámara cerrada para evitar delaminación y realizar un recocido térmico post-impresión a 80°C por 3 horas."
    },
    high_perf: {
        badge: "ASA + FIBRA DE CARBONO",
        title: "ASA reforzado con Fibra de Carbono (ASA-CF)",
        description: "El material definitivo para altas RPM y grandes diámetros. Las micro-fibras de carbono aumentan drásticamente el módulo de tracción y la rigidez de flexión, previniendo la deformación por fuerzas centrífugas.",
        extruder: "260 - 275 °C",
        bed: "100 - 110 °C",
        infill: "Giroide ≥ 70%",
        cooling: "10% - 20% (Boquilla Endurecida)",
        note: "<strong>¡ATENCIÓN!</strong> Requiere boquilla de acero endurecido de ≥ 0.6mm debido a la abrasividad de la fibra. Imprimir a baja velocidad (40-50 mm/s) para maximizar adhesión."
    }
};

// 3. Variables de Estado Global
let currentSpec = null;
let showMaterialSpec = false; // Alternador de vista del plano (Cotas vs Especificación de Material)

// 4. Elementos del DOM
const iecFrameSelect = document.getElementById("iecFrame");
const motorPolesSelect = document.getElementById("motorPoles");
const syncSpeedText = document.getElementById("syncSpeed");
const rotorSpeedText = document.getElementById("rotorSpeed");
const tipSpeedText = document.getElementById("tipSpeed");
const tipSpeedStatus = document.getElementById("tipSpeedStatus");
const tipSpeedCard = document.getElementById("tipSpeedCard");
const bladeCountMetric = document.getElementById("bladeCountMetric");
const bladeCountReason = document.getElementById("bladeCountReason");
const shaftToleranceText = document.getElementById("shaftToleranceText");

const tempRiseSlider = document.getElementById("tempRise");
const tempRiseValLabel = document.getElementById("tempRiseVal");
const lifeFactorText = document.getElementById("lifeFactor");
const relBar = document.getElementById("relBar");
const relExplanation = document.getElementById("relExplanation");
const relBox = document.getElementById("reliabilityBox");

const matrixTableBody = document.querySelector("#matrixTable tbody");
const svgContainer = document.getElementById("svgContainer");

// Material Card DOM
const materialCard = document.getElementById("materialCard");
const matBadge = document.getElementById("matBadge");
const matTitle = document.getElementById("matTitle");
const matDescription = document.getElementById("matDescription");
const paramExtruder = document.getElementById("paramExtruder");
const paramBed = document.getElementById("paramBed");
const paramInfill = document.getElementById("paramInfill");
const paramCooling = document.getElementById("paramCooling");
const matAlert = document.getElementById("matAlert");

// Botones e Interactividad
const btnToggleMaterialView = document.getElementById("btnToggleMaterialView");
const btnDownloadSvg = document.getElementById("btnDownloadSvg");
const btnDownloadJson = document.getElementById("btnDownloadJson");
const btnDownloadCsv = document.getElementById("btnDownloadCsv");
const btnPrintReport = document.getElementById("btnPrintReport");

// 5. Inicialización de la Aplicación
document.addEventListener("DOMContentLoaded", () => {
    buildMatrixTable();
    updateState();
    setupEventListeners();
});

// Configuración de los Escuchadores de Eventos
function setupEventListeners() {
    iecFrameSelect.addEventListener("change", updateState);
    motorPolesSelect.addEventListener("change", updateState);
    
    // Alternancia de especificación de materiales en plano
    btnToggleMaterialView.addEventListener("click", () => {
        showMaterialSpec = !showMaterialSpec;
        if (showMaterialSpec) {
            btnToggleMaterialView.innerHTML = `<i class="fa-solid fa-drafting-compass"></i> Ver Cotas Técnicas`;
            btnToggleMaterialView.classList.add("active-toggle");
        } else {
            btnToggleMaterialView.innerHTML = `<i class="fa-solid fa-layer-group"></i> Ver Especificación de Material`;
            btnToggleMaterialView.classList.remove("active-toggle");
        }
        redrawTechnicalSVG();
    });

    // Escuchador de fiabilidad térmica Arrhenius
    tempRiseSlider.addEventListener("input", (e) => {
        const deltaT = parseInt(e.target.value);
        tempRiseValLabel.textContent = `+${deltaT} °C`;
        updateArrheniusReliability(deltaT);
    });

    // Descargas y Reportes
    btnDownloadSvg.addEventListener("click", downloadSVG);
    btnDownloadJson.addEventListener("click", downloadJSON);
    btnDownloadCsv.addEventListener("click", downloadCSV);
    btnPrintReport.addEventListener("click", () => window.print());
}

// 6. Actualización del Estado General de la Consola
function updateState() {
    const selectedFrame = iecFrameSelect.value;
    const selectedPoles = parseInt(motorPolesSelect.value);

    // Búsqueda directa en la base de datos de 3 niveles
    currentSpec = IEC_MATRIX.find(
        item => item.frame === selectedFrame && item.poles === selectedPoles
    );

    if (!currentSpec) return;

    // Ajuste de tolerancia según tamaño de eje (> 50mm es m6, de lo contrario j6)
    const tolerance = currentSpec.D_eje > 50 ? "m6" : "j6";
    shaftToleranceText.textContent = tolerance;

    // Resaltar la fila activa en la tabla visual de referencia
    highlightActiveTableRow(selectedFrame, selectedPoles);
    
    // Ejecutar cálculos físicos
    calculateDynamics();
    
    // Actualizar Asesor de Materiales 3D
    updateMaterialRecommendation();

    // Redibujar el plano técnico SVG
    redrawTechnicalSVG();
}

// 7. Renderizado de la Base de Datos de Referencia en el DOM
function buildMatrixTable() {
    matrixTableBody.innerHTML = "";
    IEC_MATRIX.forEach(spec => {
        const tr = document.createElement("tr");
        tr.dataset.frame = spec.frame;
        tr.dataset.poles = spec.poles;
        
        let rpmText = "";
        if (spec.poles === 2) rpmText = "3000 RPM (2P)";
        else if (spec.poles === 4) rpmText = "1500 RPM (4P)";
        else if (spec.poles === 6) rpmText = "1000 RPM (6P)";
        
        const shaftTolerance = spec.D_eje > 50 ? "m6" : "j6";
        
        tr.innerHTML = `
            <td><strong>IEC ${spec.frame}</strong></td>
            <td class="font-mono">${rpmText}</td>
            <td class="font-mono">${spec.D_ext} mm</td>
            <td class="font-mono">${spec.D_eje} mm</td>
            <td class="font-mono">${spec.N} álabes</td>
            <td class="font-mono">${spec.h} mm</td>
            <td class="font-mono">${shaftTolerance}</td>
            <td><span class="q-badge" style="border-color: var(--border-color); color: var(--text-secondary); font-size:0.7rem;">${spec.material.split(" / ")[0]}</span></td>
        `;
        
        // Cargar fila al hacer click
        tr.addEventListener("click", () => {
            iecFrameSelect.value = spec.frame;
            motorPolesSelect.value = spec.poles.toString();
            updateState();
        });

        matrixTableBody.appendChild(tr);
    });
}

// Resaltar fila seleccionada y auto-scroll suave
function highlightActiveTableRow(frame, poles) {
    document.querySelectorAll("#matrixTable tbody tr").forEach(tr => {
        tr.classList.remove("active-spec-row");
        if (tr.dataset.frame === frame && parseInt(tr.dataset.poles) === poles) {
            tr.classList.add("active-spec-row");
            tr.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    });
}

// 8. Núcleo de Cálculos Cinemáticos y Mecánicos (Dinámica)
function calculateDynamics() {
    if (!currentSpec) return;

    const poles = parseInt(motorPolesSelect.value);
    
    // 1. Velocidad síncrona nominal a 50Hz nominal
    const n_s = (120 * 50) / poles;
    
    // 2. Velocidad real considerando un deslizamiento estándar del 3%
    const n = n_s * 0.97;

    // 3. Velocidad tangencial en la punta del álabe (v_t = PI * D_ext * n / 60000)
    const v_t = (Math.PI * currentSpec.D_ext * n) / 60000;

    // Actualizar métricas del panel
    syncSpeedText.innerHTML = `${n_s.toFixed(0)} <span class="unit">RPM</span>`;
    rotorSpeedText.innerHTML = `${n.toFixed(0)} <span class="unit">RPM</span>`;
    tipSpeedText.innerHTML = `${v_t.toFixed(1)} <span class="unit">m/s</span>`;

    // Actualizar cantidad de álabes y su justificación ingenieril
    bladeCountMetric.innerHTML = `${currentSpec.N} <span class="unit">álabes</span>`;
    
    if (poles === 2) {
        bladeCountReason.textContent = "Modo 2 Polos (~3000 RPM): Álabe corto con N=6 para reducir el peso inercial frente a fuerzas centrífugas y mitigar el ruido de sirena acústica (IEC 60034-9).";
        bladeCountReason.className = "metric-status status-safe";
        bladeCountReason.style.backgroundColor = "rgba(56, 189, 248, 0.08)";
        bladeCountReason.style.borderColor = "rgba(56, 189, 248, 0.25)";
        bladeCountReason.style.color = "var(--accent-blue)";
    } else if (poles === 4) {
        bladeCountReason.textContent = "Modo 4 Polos (~1500 RPM): Balance aerodinámico estándar con N=8, maximizando el caudal continuo con pérdidas por fricción nulas.";
        bladeCountReason.className = "metric-status status-safe";
        bladeCountReason.style.backgroundColor = "rgba(16, 185, 129, 0.08)";
        bladeCountReason.style.borderColor = "rgba(16, 185, 129, 0.25)";
        bladeCountReason.style.color = "var(--accent-emerald)";
    } else if (poles === 6) {
        bladeCountReason.textContent = "Modo 6 Polos (~1000 RPM): Corona ensanchada con N=12 para compensar la menor velocidad tangencial y forzar una alta presión estática de enfriamiento.";
        bladeCountReason.className = "metric-status status-safe";
        bladeCountReason.style.backgroundColor = "rgba(245, 158, 11, 0.08)";
        bladeCountReason.style.borderColor = "rgba(245, 158, 11, 0.25)";
        bladeCountReason.style.color = "var(--accent-amber)";
    }

    // Evaluación estructural del termoplástico según velocidad de punta
    tipSpeedCard.className = "metric-card highlighted-metric";
    tipSpeedCard.classList.remove("status-critical-pulse");
    
    if (v_t < 18) {
        tipSpeedStatus.textContent = "Carga Estructural: Segura / Filamento Estándar";
        tipSpeedStatus.className = "metric-status status-safe";
        tipSpeedCard.style.borderColor = "rgba(16, 185, 129, 0.3)";
    } else if (v_t >= 18 && v_t < 30) {
        tipSpeedStatus.textContent = "Precaución: Esfuerzo Medio / Usar ASA Industrial";
        tipSpeedStatus.className = "metric-status status-warn";
        tipSpeedCard.style.borderColor = "rgba(245, 158, 11, 0.35)";
    } else {
        tipSpeedStatus.textContent = "CRÍTICA: Stress Centrífugo Alto / Requiere Fibra de Carbono";
        tipSpeedStatus.className = "metric-status status-critical";
        tipSpeedCard.style.borderColor = "rgba(244, 63, 94, 0.4)";
        tipSpeedCard.classList.add("status-critical-pulse");
    }

    // Actualizar fiabilidad de Arrhenius con la temperatura activa del slider
    updateArrheniusReliability(parseInt(tempRiseSlider.value));
}

// 9. Simulación de Envejecimiento por Temperatura (Ley de Arrhenius)
function updateArrheniusReliability(deltaT) {
    // Ley Arrhenius: por cada 10°C de sobretemperatura nominal, la vida del aislante Clase F/H cae a la mitad.
    const factor = Math.pow(2, -deltaT / 10);
    const percentage = Math.round(factor * 100);

    lifeFactorText.textContent = `${percentage}%`;
    relBar.style.width = `${percentage}%`;

    if (percentage > 70) {
        relBar.style.background = "linear-gradient(90deg, #10b981 0%, #34d399 100%)";
        relBar.style.boxShadow = "0 0 10px rgba(16, 185, 129, 0.5)";
        relBox.style.backgroundColor = "rgba(16, 185, 129, 0.02)";
        relBox.style.borderColor = "rgba(16, 185, 129, 0.15)";
        lifeFactorText.className = "rel-value text-emerald-400";
        lifeFactorText.style.color = "#34d399";
        relExplanation.innerHTML = `Ventilación en niveles de diseño óptimos. Los devanados del estator mantendrán su <strong>vida útil nominal de diseño (100%)</strong> bajo la norma IEEE.`;
    } else if (percentage <= 70 && percentage > 30) {
        relBar.style.background = "linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)";
        relBar.style.boxShadow = "0 0 10px rgba(245, 158, 11, 0.5)";
        relBox.style.backgroundColor = "rgba(245, 158, 11, 0.02)";
        relBox.style.borderColor = "rgba(245, 158, 11, 0.15)";
        lifeFactorText.className = "rel-value text-amber-400";
        lifeFactorText.style.color = "#fbbf24";
        relExplanation.innerHTML = `Incremento térmico moderado. El envejecimiento acelerado del barniz dieléctrico de los hilos de cobre reduce la vida del motor al <strong>${percentage}%</strong>. Programar mantenimiento.`;
    } else {
        relBar.style.background = "linear-gradient(90deg, #f43f5e 0%, #f87171 100%)";
        relBar.style.boxShadow = "0 0 10px rgba(244, 63, 94, 0.6)";
        relBox.style.backgroundColor = "rgba(244, 63, 94, 0.03)";
        relBox.style.borderColor = "rgba(244, 63, 94, 0.2)";
        lifeFactorText.className = "rel-value text-rose-400";
        lifeFactorText.style.color = "#f87171";
        relExplanation.innerHTML = `<strong>¡RIESGO DE DEGRADACIÓN EXTREMO!</strong> Temperatura estatórica crítica. Pérdida catastrófica del aislamiento térmico al <strong>${percentage}%</strong> de vida nominal. Falla inminente por cortocircuito de espiras.`;
    }
}

// 10. Asesor de Materiales 3D y Parámetros Recomendados
function updateMaterialRecommendation() {
    if (!currentSpec) return;

    const D_ext = currentSpec.D_ext;
    const poles = currentSpec.poles;
    
    let selectedMat = null;

    // Lógica dinámica de recomendación de filamento
    if (D_ext >= 250 || (poles === 2 && D_ext >= 150)) {
        selectedMat = MATERIALS_DB.high_perf; // ASA-CF para esfuerzos máximos y diámetros críticos
        materialCard.style.borderColor = "rgba(244, 63, 94, 0.25)";
    } else if (D_ext >= 130) {
        selectedMat = MATERIALS_DB.advanced_asa; // ASA para diámetros intermedios
        materialCard.style.borderColor = "rgba(245, 158, 11, 0.25)";
    } else {
        selectedMat = MATERIALS_DB.standard; // PETG para ventiladores pequeños
        materialCard.style.borderColor = "rgba(56, 189, 248, 0.2)";
    }

    // Llenar panel visual
    matBadge.textContent = selectedMat.badge;
    matTitle.textContent = selectedMat.title;
    matDescription.textContent = selectedMat.description;
    paramExtruder.textContent = selectedMat.extruder;
    paramBed.textContent = selectedMat.bed;
    paramInfill.textContent = selectedMat.infill;
    paramCooling.textContent = selectedMat.cooling;
    matAlert.innerHTML = `<i class="fa-solid fa-circle-info text-sky-400"></i> <span>${selectedMat.note}</span>`;

    // Aplicar colores correspondientes
    if (selectedMat.badge.includes("CARBONO")) {
        matBadge.style.backgroundColor = "rgba(244, 63, 94, 0.1)";
        matBadge.style.borderColor = "var(--accent-rose)";
        matBadge.style.color = "#f87171";
    } else if (selectedMat.badge.includes("ASA INDUSTRIAL")) {
        matBadge.style.backgroundColor = "rgba(245, 158, 11, 0.1)";
        matBadge.style.borderColor = "var(--accent-amber)";
        matBadge.style.color = "#fbbf24";
    } else {
        matBadge.style.backgroundColor = "rgba(56, 189, 248, 0.1)";
        matBadge.style.borderColor = "var(--accent-blue)";
        matBadge.style.color = "var(--accent-blue)";
    }
}

// Obtener dimensiones de chavetero (b x t2) según DIN 6885 para el diámetro del eje
function getKeywayDims(d) {
    if (d <= 12) return { b: 4, t2: 1.8 };
    if (d <= 17) return { b: 5, t2: 2.3 };
    if (d <= 22) return { b: 6, t2: 2.8 };
    if (d <= 30) return { b: 8, t2: 3.3 };
    if (d <= 38) return { b: 10, t2: 3.3 };
    if (d <= 44) return { b: 12, t2: 3.3 };
    if (d <= 50) return { b: 14, t2: 3.8 };
    if (d <= 58) return { b: 16, t2: 4.3 };
    if (d <= 65) return { b: 18, t2: 4.4 };
    if (d <= 75) return { b: 20, t2: 4.9 };
    if (d <= 85) return { b: 22, t2: 5.4 };
    return { b: 8, t2: 3.3 }; // Valor por defecto seguro
}

// 11. Plano Técnico SVG Dinámico (ISO E, Coordinado e Interactivo)
function redrawTechnicalSVG() {
    if (!currentSpec) return;

    const { frame, poles, D_ext, D_eje, N, h } = currentSpec;
    const keywayDims = getKeywayDims(D_eje);

    // Normalización visual del diámetro exterior a R_ext = 100px (viewBox seguro 760x320)
    // Esto asegura que carcasas desde 63 a 315 encajen perfectamente en su escala espacial
    const scaleFactor = 100 / D_ext;
    
    // Radios geométricos
    const R_ext_visual = 100;
    // Agregamos proporcionalidad y tope mínimo de tamaño de eje visual para legibilidad
    const R_eje_visual = Math.round(Math.max(12, D_eje * scaleFactor * (D_eje < 20 ? 1.4 : 1.15))); 
    const R_maza_visual = Math.round(R_eje_visual + 15);
    const keywayDepth = Math.round(R_eje_visual * 0.25);

    // Dimensiones en corte lateral
    const visualBladeWidth = Math.round(Math.max(18, h * scaleFactor * 1.5));
    const visualTotalWidth = Math.round(visualBladeWidth + 18);

    // Coordenadas fijas y seguras (CLEARANCE PERFECTO, SIN SUPERPOSICIONES)
    const frontViewCenter = { x: 220, y: 160 };
    const sideViewCenter = { x: 540, y: 160 };
    
    // Vista Lateral: Coordenadas de inicio de la maza central
    const x_start = -visualTotalWidth / 2;

    // A. Generación angular de los álabes (Vista Frontal)
    let bladesFrontSvg = "";
    const angleStep = 360 / N;
    
    for (let i = 0; i < N; i++) {
        const currentAngle = i * angleStep;
        // Grosor del álabe según polos/RPM
        const thickness = poles === 2 ? 10 : (poles === 4 ? 8 : 6);
        const height = R_ext_visual - R_maza_visual;
        
        bladesFrontSvg += `
            <g transform="rotate(${currentAngle})">
                <rect x="-${thickness / 2}" y="-${R_ext_visual}" width="${thickness}" height="${height}" fill="#38bdf8" stroke="#040c1a" stroke-width="0.8" />
            </g>
        `;
    }

    // B. Elementos del plano (Cotas vs Material Spec)
    const dimOpacity = showMaterialSpec ? "0.05" : "1.0";
    const matOpacity = showMaterialSpec ? "1.0" : "0.0";
    const matPointerEvents = showMaterialSpec ? "auto" : "none";

    // Tipo de material simplificado para notas directas
    let printMaterialShort = "PETG Industrial";
    if (D_ext >= 250 || (poles === 2 && D_ext >= 150)) {
        printMaterialShort = "ASA + Fibra de Carbono (CF)";
    } else if (D_ext >= 130) {
        printMaterialShort = "ASA Industrial";
    }

    // C. SVG Completo
    const newSvg = `
        <svg id="isoBlueprint" viewBox="0 0 760 320" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family: 'JetBrains Mono', -apple-system, sans-serif; background-color: #051124; border-radius: 8px;">
            <!-- Patrón de sombreado diagonal 45° CAD (Hatching para áreas de corte) -->
            <defs>
                <pattern id="cadHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#ffffff" stroke-width="0.8" opacity="0.3" />
                </pattern>
            </defs>

            <!-- Borde exterior de hoja estándar ISO -->
            <rect x="10" y="10" width="740" height="300" fill="none" stroke="#38bdf8" stroke-width="1.2" opacity="0.25" />
            
            <!-- Eje longitudinal general de simetría de corte -->
            <line x1="380" y1="15" x2="380" y2="305" stroke="#38bdf8" stroke-width="0.6" stroke-dasharray="12,6,3,6" opacity="0.3" />

            <!-- ====================================================================
                 TÍTULOS E IDENTIFICADORES CAD UNIFICADOS EN LA PARTE SUPERIOR
                 ==================================================================== -->
            <text x="380" y="32" font-size="11.5" fill="#38bdf8" text-anchor="middle" font-weight="800" letter-spacing="0.06em">VENTILADOR IC 411 - IEC ${frame} - NORMA IEC 60034-6</text>
            <text x="380" y="48" font-size="8.5" fill="#facc15" text-anchor="middle" font-weight="700" letter-spacing="0.03em">${poles} POLOS (${(120*50)/poles} RPM) | TOLERANCIA: HOLE H7 / SHAFT ${D_eje > 50 ? 'm6' : 'j6'}</text>

            <!-- ====================================================================
                 1. VISTA FRONTAL (Trasladada a ${frontViewCenter.x}, ${frontViewCenter.y})
                 ==================================================================== -->
            <g id="frontView" transform="translate(${frontViewCenter.x}, ${frontViewCenter.y})">
                <!-- Ejes de centro simétricos -->
                <line x1="-120" y1="0" x2="120" y2="0" stroke="#38bdf8" stroke-width="0.6" stroke-dasharray="8,4" opacity="0.4" />
                <line x1="0" y1="-120" x2="0" y2="120" stroke="#38bdf8" stroke-width="0.6" stroke-dasharray="8,4" opacity="0.4" />
                
                <!-- Círculo exterior (Backplate) -->
                <circle cx="0" cy="0" r="${R_ext_visual}" fill="#0a1d35" stroke="#f8fafc" stroke-width="1.2" />
                
                <!-- Render de álabes distribuidos -->
                <g id="frontBladesGroup">
                    ${bladesFrontSvg}
                </g>

                <!-- Maza central de montaje -->
                <circle cx="0" cy="0" r="${R_maza_visual}" fill="#172b49" stroke="#f8fafc" stroke-width="1" />
                
                <!-- Agujero de eje -->
                <circle cx="0" cy="0" r="${R_eje_visual}" fill="#051124" stroke="#0ea5e9" stroke-width="1.5" />
                
                <!-- Chavetero normalizado (Intercambiabilidad Altium) -->
                <rect x="-${Math.max(2.5, R_eje_visual * 0.22)}" y="-${R_eje_visual + Math.max(2.5, R_eje_visual * 0.25)}" width="${Math.max(5, R_eje_visual * 0.44)}" height="${Math.max(5, R_eje_visual * 0.45)}" fill="#0ea5e9" />



                <!-- Leyenda de álabes -->
                <text x="0" y="-${R_ext_visual + 8}" font-size="8.5" fill="#38bdf8" text-anchor="middle" font-weight="700">${N} ÁLABES</text>

                <!-- ==================== COTAS VISTA FRONTAL ==================== -->
                <g id="frontDimensions" opacity="${dimOpacity}" style="transition: opacity 0.25s ease;">
                    <!-- A. Diámetro Exterior (D_ext) -->
                    <line x1="-${R_ext_visual}" y1="117" x2="${R_ext_visual}" y2="117" stroke="#f43f5e" stroke-width="0.8" />
                    <!-- Flechas CAD -->
                    <polygon points="-${R_ext_visual},117 -${R_ext_visual - 5},114 -${R_ext_visual - 5},120" fill="#f43f5e" />
                    <polygon points="${R_ext_visual},117 ${R_ext_visual - 5},114 ${R_ext_visual - 5},120" fill="#f43f5e" />
                    <!-- Líneas auxiliares de cota -->
                    <line x1="-${R_ext_visual}" y1="${R_ext_visual}" x2="-${R_ext_visual}" y2="123" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <line x1="${R_ext_visual}" y1="${R_ext_visual}" x2="${R_ext_visual}" y2="123" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <!-- Texto de cota -->
                    <text x="0" y="112" font-size="9" fill="#facc15" text-anchor="middle" font-weight="700">Ø D_ext = ${D_ext}</text>

                    <!-- B. Diámetro de Eje (D_eje) -->
                    <line x1="-${R_eje_visual}" y1="-42" x2="${R_eje_visual}" y2="-42" stroke="#f43f5e" stroke-width="0.8" />
                    <polygon points="-${R_eje_visual},-42 -${R_eje_visual - 4},-39 -${R_eje_visual - 4},-45" fill="#f43f5e" />
                    <polygon points="${R_eje_visual},-42 ${R_eje_visual - 4},-39 ${R_eje_visual - 4},-45" fill="#f43f5e" />
                    <!-- Líneas auxiliares de cota -->
                    <line x1="-${R_eje_visual}" y1="0" x2="-${R_eje_visual}" y2="-47" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <line x1="${R_eje_visual}" y1="0" x2="${R_eje_visual}" y2="-47" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <text x="0" y="-47" font-size="8.5" fill="#facc15" text-anchor="middle" font-weight="700">Ø d_eje = ${D_eje} (${D_eje > 50 ? 'm6' : 'j6'})</text>

                    <!-- C. Diámetro de Maza (D_maza) -->
                    <line x1="-122" y1="-${R_maza_visual}" x2="-122" y2="${R_maza_visual}" stroke="#f43f5e" stroke-width="0.8" />
                    <polygon points="-122,-${R_maza_visual} -125,-${R_maza_visual - 4} -119,-${R_maza_visual - 4}" fill="#f43f5e" />
                    <polygon points="-122,${R_maza_visual} -125,${R_maza_visual - 4} -119,${R_maza_visual - 4}" fill="#f43f5e" />
                    <!-- Líneas auxiliares de cota -->
                    <line x1="-${R_maza_visual}" y1="-${R_maza_visual}" x2="-127" y2="-${R_maza_visual}" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <line x1="-${R_maza_visual}" y1="${R_maza_visual}" x2="-127" y2="${R_maza_visual}" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <!-- Texto de cota vertical -->
                    <text x="-128" y="4" font-size="8.5" fill="#facc15" text-anchor="end" font-weight="700" transform="rotate(-90 -128 4)">Ø d_hub = ${Math.round(D_eje * 1.5)}</text>
                </g>
            </g>

            <!-- ====================================================================
                 2. VISTA LATERAL EN CORTE A-A (Trasladada a ${sideViewCenter.x}, ${sideViewCenter.y})
                 ==================================================================== -->
            <g id="sideView" transform="translate(${sideViewCenter.x}, ${sideViewCenter.y})">
                <!-- Eje de simetría de corte -->
                <line x1="-70" y1="0" x2="90" y2="0" stroke="#38bdf8" stroke-width="0.6" stroke-dasharray="8,4" opacity="0.4" />

                <!-- Eje de motor (eje de acero de fondo) -->
                <rect x="-50" y="-${R_eje_visual}" width="125" height="${R_eje_visual * 2}" fill="#1b2e4b" opacity="0.25" stroke="#38bdf8" stroke-width="0.5" stroke-dasharray="4,2" />

                <!-- Disco Base Sólido en sección (Backplate, con rayado diagonal CAD) -->
                <rect x="${x_start}" y="-${R_ext_visual}" width="5" height="${R_ext_visual * 2}" fill="url(#cadHatch)" stroke="#f8fafc" stroke-width="1.2" />

                <!-- Maza Central en sección (con rayado diagonal CAD) -->
                <rect x="${x_start}" y="-${R_maza_visual}" width="${visualTotalWidth}" height="${R_maza_visual * 2}" fill="url(#cadHatch)" stroke="#f8fafc" stroke-width="1.2" />
                
                <!-- Canal de Chavetero en Maza (Sección Vacía de Sombreado en Corte) -->
                <rect x="${x_start}" y="-${R_eje_visual + keywayDepth}" width="${visualTotalWidth}" height="${keywayDepth}" fill="#051124" stroke="#f8fafc" stroke-width="1.1" />

                <!-- Canal de Chavetero en Eje (Línea de Fondo Oculta en el Eje de Acero) -->
                <line x1="${x_start}" y1="-${R_eje_visual - keywayDepth}" x2="${x_start + visualTotalWidth}" y2="-${R_eje_visual - keywayDepth}" stroke="#0ea5e9" stroke-width="1.1" stroke-dasharray="3,2" />

                <!-- Líneas ocultas del agujero interior para el acoplamiento j6/m6 -->
                <line x1="${x_start}" y1="-${R_eje_visual}" x2="${x_start + visualTotalWidth}" y2="-${R_eje_visual}" stroke="#0ea5e9" stroke-width="1.1" stroke-dasharray="3,2" />
                <line x1="${x_start}" y1="${R_eje_visual}" x2="${x_start + visualTotalWidth}" y2="${R_eje_visual}" stroke="#0ea5e9" stroke-width="1.1" stroke-dasharray="3,2" />

                <!-- Álabe Superior de perfil curvo (Turbina Francis con taper del 12% en la punta) -->
                <path d="M ${x_start},-${R_maza_visual} L ${x_start},-${R_ext_visual} L ${x_start + visualBladeWidth * 0.12},-${R_ext_visual} Q ${x_start + visualBladeWidth * 0.35},-${R_maza_visual + (R_ext_visual - R_maza_visual) * 0.25} ${x_start + visualBladeWidth},-${R_maza_visual} Z" fill="#38bdf8" stroke="#f8fafc" stroke-width="1.1" />
                
                <!-- Álabe Inferior de perfil curvo (Turbina Francis con taper del 12% en la punta) -->
                <path d="M ${x_start},${R_maza_visual} L ${x_start},${R_ext_visual} L ${x_start + visualBladeWidth * 0.12},${R_ext_visual} Q ${x_start + visualBladeWidth * 0.35},${R_maza_visual + (R_ext_visual - R_maza_visual) * 0.25} ${x_start + visualBladeWidth},${R_maza_visual} Z" fill="#38bdf8" stroke="#f8fafc" stroke-width="1.1" />

                <!-- ==================== COTAS VISTA LATERAL ==================== -->
                <g id="sideDimensions" opacity="${dimOpacity}" style="transition: opacity 0.25s ease;">
                    <!-- E. Dimensión del Chavetero (Llamada con Directriz CAD) -->
                    <path d="M ${x_start + 12},-${R_eje_visual + keywayDepth / 2} L ${x_start - 8},-${R_eje_visual + keywayDepth + 12} L ${x_start - 55},-${R_eje_visual + keywayDepth + 12}" fill="none" stroke="#f43f5e" stroke-width="0.8" />
                    <circle cx="${x_start + 12}" cy="-${R_eje_visual + keywayDepth / 2}" r="1.5" fill="#f43f5e" />
                    <text x="${x_start - 31.5}" y="-${R_eje_visual + keywayDepth + 15}" font-size="8" fill="#facc15" text-anchor="middle" font-weight="700">Chavetero ${keywayDims.b}x${keywayDims.t2}</text>

                    <!-- A. Ancho del Álabe h (Base) -->
                    <line x1="${x_start}" y1="-${R_ext_visual + 12}" x2="${x_start + visualBladeWidth}" y2="-${R_ext_visual + 12}" stroke="#f43f5e" stroke-width="0.8" />
                    <polygon points="${x_start},-${R_ext_visual + 12} ${x_start + 4},-${R_ext_visual + 14} ${x_start + 4},-${R_ext_visual + 10}" fill="#f43f5e" />
                    <polygon points="${x_start + visualBladeWidth},-${R_ext_visual + 12} ${x_start + visualBladeWidth - 4},-${R_ext_visual + 14} ${x_start + visualBladeWidth - 4},-${R_ext_visual + 10}" fill="#f43f5e" />
                    <!-- Auxiliares -->
                    <line x1="${x_start}" y1="-${R_ext_visual}" x2="${x_start}" y2="-${R_ext_visual + 15}" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <line x1="${x_start + visualBladeWidth}" y1="-${R_maza_visual}" x2="${x_start + visualBladeWidth}" y2="-${R_ext_visual + 15}" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <text x="${x_start + visualBladeWidth / 2}" y="-${R_ext_visual + 16}" font-size="8.5" fill="#facc15" text-anchor="middle" font-weight="700">h = ${h}</text>

                    <!-- B. Ancho Total (W_total) -->
                    <line x1="${x_start}" y1="117" x2="${x_start + visualTotalWidth}" y2="117" stroke="#f43f5e" stroke-width="0.8" />
                    <polygon points="${x_start},117 ${x_start + 4},114 ${x_start + 4},120" fill="#f43f5e" />
                    <polygon points="${x_start + visualTotalWidth},117 ${x_start + visualTotalWidth - 4},114 ${x_start + visualTotalWidth - 4},120" fill="#f43f5e" />
                    <!-- Auxiliares -->
                    <line x1="${x_start}" y1="${R_maza_visual}" x2="${x_start}" y2="122" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <line x1="${x_start + visualTotalWidth}" y1="${R_maza_visual}" x2="${x_start + visualTotalWidth}" y2="122" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <text x="${x_start + visualTotalWidth / 2}" y="112" font-size="8.5" fill="#facc15" text-anchor="middle" font-weight="700">Total = ${Math.round(h + 20)}</text>

                    <!-- C. Espesor del Disco Base (e_d) -->
                    <line x1="${x_start - 12}" y1="-${R_ext_visual - 20}" x2="${x_start}" y2="-${R_ext_visual - 20}" stroke="#f43f5e" stroke-width="0.8" />
                    <polygon points="${x_start},-${R_ext_visual - 20} ${x_start - 3},-${R_ext_visual - 22} ${x_start - 3},-${R_ext_visual - 18}" fill="#f43f5e" />
                    <text x="${x_start - 15}" y="-${R_ext_visual - 23}" font-size="8" fill="#facc15" text-anchor="end" font-weight="700">e_d = 6</text>

                    <!-- D. Largo de Maza de acoplamiento (L_hub) -->
                    <line x1="${x_start}" y1="-${R_maza_visual + 12}" x2="${x_start + visualTotalWidth}" y2="-${R_maza_visual + 12}" stroke="#f43f5e" stroke-width="0.8" />
                    <polygon points="${x_start},-${R_maza_visual + 12} ${x_start + 4},-${R_maza_visual + 14} ${x_start + 4},-${R_maza_visual + 10}" fill="#f43f5e" />
                    <polygon points="${x_start + visualTotalWidth},-${R_maza_visual + 12} ${x_start + visualTotalWidth - 4},-${R_maza_visual + 14} ${x_start + visualTotalWidth - 4},-${R_maza_visual + 10}" fill="#f43f5e" />
                    <!-- Auxiliares -->
                    <line x1="${x_start}" y1="-${R_maza_visual}" x2="${x_start}" y2="-${R_maza_visual + 15}" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <line x1="${x_start + visualTotalWidth}" y1="-${R_maza_visual}" x2="${x_start + visualTotalWidth}" y2="-${R_maza_visual + 15}" stroke="#38bdf8" stroke-width="0.5" opacity="0.3" />
                    <text x="${x_start + visualTotalWidth / 2}" y="-${R_maza_visual + 16}" font-size="8" fill="#facc15" text-anchor="middle" font-weight="700">L_hub = ${Math.round(h + 12)}</text>
                </g>
            </g>



            <!-- ====================================================================
                 3. INTERACTIVE 3D PRINTING MATERIAL SPEC SHEET OVERLAY (Vista de Manufactura)
                 ==================================================================== -->
            <g id="materialSpecsOverlay" opacity="${matOpacity}" pointer-events="${matPointerEvents}" style="transition: opacity 0.25s ease;">
                <!-- A. Directriz de álabes (Ajustada para centro 220, 160) -->
                <path d="M 170,110 L 120,70 L 30,70" fill="none" stroke="#fb923c" stroke-width="1.2" />
                <circle cx="170" cy="110" r="3" fill="#fb923c" />
                <!-- Nota de álabes -->
                <text x="30" y="57" font-size="8.5" fill="#fdba74" font-weight="800">ÁLABES CENTRÍFUGOS: IMPRESIÓN 3D</text>
                <text x="30" y="66" font-size="7.5" fill="#ffffff">Filamento: ${printMaterialShort}</text>
                <text x="30" y="75" font-size="7.5" fill="#ffffff">Relleno: Giroide &ge; ${poles === 2 ? '70%' : '50%'}</text>
                <text x="30" y="84" font-size="7.5" fill="#ffffff">Orientación: Plana (Evita cizalle centrífugo)</text>

                <!-- B. Directriz de la maza de acoplamiento -->
                <path d="M 220,160 L 270,225 L 360,225" fill="none" stroke="#fb923c" stroke-width="1.2" />
                <circle cx="220" cy="160" r="3" fill="#fb923c" />
                <!-- Nota de maza -->
                <text x="365" y="216" font-size="8.5" fill="#fdba74" font-weight="800">MAZA DE PRECISIÓN H7</text>
                <text x="365" y="224" font-size="7.5" fill="#ffffff">Ajuste de acoplamiento: ${D_eje > 50 ? 'm6' : 'j6'}</text>
                <text x="365" y="232" font-size="7.5" fill="#ffffff">Parámetros: &ge; 6 perímetros sólidos de pared</text>
                <text x="365" y="240" font-size="7.5" fill="#ffffff">Post-procesado: Recocido a 80°C por 3h</text>

                <!-- C. Recuadro Informativo General en Espacio Libre (X=300, Y=80) -->
                <g transform="translate(300, 80)">
                    <rect x="0" y="0" width="165" height="52" fill="#081424" stroke="#fb923c" stroke-width="0.8" opacity="0.9" />
                    <text x="6" y="12" font-size="7.8" fill="#fdba74" font-weight="800">PARÁMETROS DE MANUFACTURA</text>
                    <text x="6" y="24" font-size="7.2" fill="#ffffff">T. Extrusor: ${poles === 2 ? '265°C (Boquilla CF)' : '240°C'}</text>
                    <text x="6" y="34" font-size="7.2" fill="#ffffff">T. de Cama: ${poles === 2 ? '105°C' : '80°C'}</text>
                    <text x="6" y="44" font-size="7.2" fill="#ffffff">Cámara cerrada obligatoria: ASA</text>
                </g>
            </g>
        </svg>
    `;

    // Inyectar en el DOM
    svgContainer.innerHTML = newSvg;
}

// 12. Funciones de Exportación en Múltiples Formatos

// A. Descargar plano vectorial SVG
function downloadSVG() {
    if (!currentSpec) return;
    
    const svgEl = svgContainer.querySelector("svg");
    if (!svgEl) return;

    // Clonar para la descarga
    const clonedSvg = svgEl.cloneNode(true);
    
    const serializer = new XMLSerializer();
    let svgString = serializer.serializeToString(clonedSvg);
    svgString = '<?xml version="1.0" standalone="no"?>\r\n' + svgString;

    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement("a");
    downloadLink.href = svgUrl;
    downloadLink.download = `ventilador_IC411_IEC-${currentSpec.frame}_${currentSpec.poles}P_${showMaterialSpec ? 'materiales' : 'cotas'}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
}

// B. Descargar ficha de ingeniería en JSON
function downloadJSON() {
    if (!currentSpec) return;

    const dataReport = {
        plataforma: "OptiFan IC 411 — Consola de Fiabilidad Rotativa YPF S.A.",
        normas_de_referencia: ["IEC 60034-6", "IEC 60072-1", "NEMA MG-1"],
        fecha_de_generacion: new Date().toISOString(),
        especificaciones_dimensiones: {
            carcasa_iec: `IEC ${currentSpec.frame}`,
            numero_polos: currentSpec.poles,
            velocidad_nominal_rpm: (120 * 50) / currentSpec.poles,
            diametro_exterior_mm: currentSpec.D_ext,
            diametro_eje_mm: currentSpec.D_eje,
            tolerancia_eje: currentSpec.D_eje > 50 ? "m6" : "j6",
            cantidad_alabes: currentSpec.N,
            ancho_alabe_mm: currentSpec.h,
            ancho_total_estimado_mm: Math.round(currentSpec.h + 20),
            espesor_disco_base_mm: 6
        },
        analisis_manufactura_3d: {
            material_tecnico_sugerido: currentSpec.material,
            patron_relleno: "Giroide 3D",
            densidad_relleno: currentSpec.poles === 2 ? "Giroide ≥ 70%" : "Giroide ≥ 50%",
            temperatura_recocido: "80 °C (3-4 horas)"
        },
        cinematica_eje_50hz: {
            velocidad_sincrona_rpm: (120 * 50) / currentSpec.poles,
            velocidad_real_rotor_rpm_3pct_slip: ((120 * 50) / currentSpec.poles) * 0.97,
            velocidad_punta_alabe_m_s: (Math.PI * currentSpec.D_ext * (((120 * 50) / currentSpec.poles) * 0.97)) / 60000
        }
    };

    const jsonString = JSON.stringify(dataReport, null, 4);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ficha_tecnica_ventilador_IEC-${currentSpec.frame}_${currentSpec.poles}P.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// C. Descargar en CSV para hojas de cálculo Excel
function downloadCSV() {
    if (!currentSpec) return;

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Parametro,Valor,Unidad,Norma/Referencia\n";
    csvContent += `Carcasa IEC,IEC ${currentSpec.frame},-,IEC 60072-1\n`;
    csvContent += `Numero de Polos,${currentSpec.poles},P,-\n`;
    csvContent += `Velocidad Nominal,${(120 * 50) / currentSpec.poles},RPM,-\n`;
    csvContent += `Diametro Exterior (D_ext),${currentSpec.D_ext},mm,IEC 60072-1\n`;
    csvContent += `Diametro de Eje (D_eje),${currentSpec.D_eje},mm,Ajuste universal\n`;
    csvContent += `Cantidad de Alabes (N),${currentSpec.N},-,-\n`;
    csvContent += `Ancho de Alabe (h),${currentSpec.h},mm,-\n`;
    csvContent += `Termoplastico Recomendado,${currentSpec.material.replace(",", " o ")},-,Impresion 3D\n`;
    csvContent += `Velocidad Sincrona (50Hz),${(120 * 50) / currentSpec.poles},RPM,IEC 60034-6\n`;
    csvContent += `Velocidad Eje (3% Deslizamiento),${((120 * 50) / currentSpec.poles) * 0.97},RPM,-\n`;
    csvContent += `Velocidad en Punta (v_t),${((Math.PI * currentSpec.D_ext * (((120 * 50) / currentSpec.poles) * 0.97)) / 60000).toFixed(2)},m/s,-\n`;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.href = encodedUri;
    link.download = `especificacion_ventilador_IEC-${currentSpec.frame}_${currentSpec.poles}P.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
