/**
 * Triage Core Module - HEALTH TECH
 * Lógica de clasificación y estilos visuales para sistema de triage hospitalario
 * Basado en criterios estándar (ESI/Manchester) adaptados para uso educativo
 */

const TriageCore = (function() {
    'use strict';

    // ==========================
    // DEFINICIÓN DE NIVELES TRIAGE
    // ==========================
    const TRIAGE_LEVELS = {
        1: {
            id: 1,
            name: 'RESUCITACIÓN',
            label: 'NIVEL 1 - RESUCITACIÓN',
            time: 'INMEDIATO',
            cssClass: 'rojo',
            color: {
                primary: '#a30000',
                secondary: '#ff2d2d',
                gradient: 'linear-gradient(135deg, #a30000, #ff2d2d)',
                rgba: 'rgba(163, 0, 0, 0.1)',
                border: '#a30000'
            },
            icon: '🚨',
            action: 'ACUDA INMEDIATAMENTE A URGENCIAS / LLAME AL 112',
            detail: 'Riesgo vital. No espere. Active servicios de emergencia.',
            keywords: [
                'parada', 'inconsciente', 'no respira', 'sin pulso', 'ahogo', 'asfixia',
                'dolor toracico', 'dolor pecho', 'infarto', 'angina', 'opresion toracica',
                'dificultad respirar', 'falta aire', 'disnea', 'cianosis', 'azul',
                'convulsion', 'convulsiones', 'ataque', 'epilepsia', 'no despierta',
                'traumatismo craneal', 'golpe cabeza', 'sangrado abundante', 'hemorragia',
                'quemadura grave', 'quemadura extensa', 'electrocucion', 'ahogamiento',
                'alergia severa', 'anafilaxia', 'shock', 'frio extremo', 'calor extremo',
                'envenenamiento', 'intoxicacion', 'sobredosis', 'suicidio', 'autolesion'
            ]
        },
        2: {
            id: 2,
            name: 'EMERGENCIA',
            label: 'NIVEL 2 - EMERGENCIA',
            time: '10 - 15 min',
            cssClass: 'naranja',
            color: {
                primary: '#d35400',
                secondary: '#ff8c00',
                gradient: 'linear-gradient(135deg, #d35400, #ff8c00)',
                rgba: 'rgba(211, 84, 0, 0.1)',
                border: '#d35400'
            },
            icon: '🏥',
            action: 'ACUDA A URGENCIAS HOY MISMO (preferiblemente <15 min)',
            detail: 'Emergencia potencial. No demore la atención.',
            keywords: [
                'dolor intenso', 'dolor severo', 'dolor insoportable', 'dolor agudo',
                'fiebre alta', 'fiebre 39', 'fiebre 40', 'fiebre 41',
                'sangrado', 'hemorragia', 'sangre', 'corte profundo',
                'fractura', 'hueso roto', 'luxacion', 'no puede mover',
                'debilidad mitad cuerpo', 'paralisis facial', 'habla arrastrada',
                'vision borrosa', 'perdida vision', 'dolor abdominal intenso',
                'vomitando sangre', 'heces negras', 'diarrea sanguinolenta',
                'dolor testicular', 'torsion testicular', 'embarazo sangrado',
                'menor 3 meses fiebre', 'bebe no come', 'bebe letargico',
                'reaccion alergica', 'hinchazon cara', 'dificultad tragar'
            ]
        },
        3: {
            id: 3,
            name: 'URGENCIA',
            label: 'NIVEL 3 - URGENCIA',
            time: '60 min',
            cssClass: 'amarillo',
            color: {
                primary: '#c9a000',
                secondary: '#ffd500',
                gradient: 'linear-gradient(135deg, #c9a000, #ffd500)',
                rgba: 'rgba(201, 160, 0, 0.1)',
                border: '#c9a000',
                textColor: '#222'
            },
            icon: '⏱️',
            action: 'ACUDA A URGENCIAS EN LA PRÓXIMA HORA',
            detail: 'Necesita atención médica hoy. No espere días.',
            keywords: [
                'dolor moderado', 'dolor persistente', 'fiebre 38', 'fiebre persistente',
                'vómitos', 'vomitos', 'diarrea', 'deshidratacion', 'no orina',
                'dolor oido', 'otitis', 'conjuntivitis', 'dolor garganta fuerte',
                'tos persistente', 'tos con sangre', 'asma', 'bronquitis',
                'infeccion orina', 'ardor orinar', 'sangre orina',
                'dolor lumbar', 'lumbalgia', 'contractura', 'esguince',
                'herida', 'corte', 'quemadura leve', 'cuerpo extrano',
                'dolor dental', 'absceso', 'infeccion dental'
            ]
        },
        4: {
            id: 4,
            name: 'URGENCIA MENOR',
            label: 'NIVEL 4 - URGENCIA MENOR',
            time: '2 horas',
            cssClass: 'verde',
            color: {
                primary: '#0f6d2a',
                secondary: '#24b34c',
                gradient: 'linear-gradient(135deg, #0f6d2a, #24b34c)',
                rgba: 'rgba(15, 109, 42, 0.1)',
                border: '#0f6d2a'
            },
            icon: '🩺',
            action: 'CONSULTE A SU MÉDICO DE CABECERA / CENTRO DE SALUD (turno)',
            detail: 'Situación no urgente. Puede gestionar cita en atención primaria.',
            keywords: [
                'resfriado', 'gripe', 'catarro', 'moco', 'estornudos',
                'dolor leve', 'molestia', 'dolor cabeza leve', 'cefalea tensional',
                'erupcion', 'erupcion cutanea', 'picadura', 'alergia leve',
                'control', 'revision', 'receta', 'certificado', 'baja laboral',
                'vacuna', 'vacunacion', 'analisis', 'resultados', 'consulta',
                'dolor menstruacion', 'regla dolorosa', 'picazon', 'comezon'
            ]
        },
        5: {
            id: 5,
            name: 'SIN URGENCIA',
            label: 'NIVEL 5 - SIN URGENCIA',
            time: '4 horas',
            cssClass: 'azul',
            color: {
                primary: '#003d99',
                secondary: '#0066ff',
                gradient: 'linear-gradient(135deg, #003d99, #0066ff)',
                rgba: 'rgba(0, 61, 153, 0.1)',
                border: '#003d99'
            },
            icon: '📋',
            action: 'CONSULTE A SU MÉDICO DE CABECERA / CENTRO DE SALUD (turno programado)',
            detail: 'Consulta médica rutinaria. Gestione cita habitual.',
            keywords: [
                'control', 'revision', 'receta', 'certificado', 'baja laboral',
                'vacuna', 'vacunacion', 'analisis', 'resultados', 'consulta'
            ]
        },
        0: {
            id: 0,
            name: 'FALLECIDO',
            label: 'FALLECIDO',
            time: '—',
            cssClass: 'negro',
            color: {
                primary: '#000000',
                secondary: '#333333',
                gradient: 'linear-gradient(135deg, #000000, #333333)',
                rgba: 'rgba(0, 0, 0, 0.1)',
                border: '#000000'
            },
            icon: '⚫',
            action: 'CONTACTE SERVICIOS FUNERARIOS / AUTORIDADES COMPETENTES',
            detail: 'Sin signos vitales. No requiere atención médica de urgencia.',
            keywords: []
        }
    };

    // ==========================
    // FUNCIONES PÚBLICAS
    // ==========================

    /**
     * Obtiene la definición completa de un nivel de triage
     * @param {number} level - Nivel de triage (1-5, 0)
     * @returns {Object|null} Definición del nivel o null si no existe
     */
    function getLevel(level) {
        return TRIAGE_LEVELS[level] || null;
    }

    /**
     * Obtiene todos los niveles de triage
     * @returns {Object} Todos los niveles
     */
    function getAllLevels() {
        return { ...TRIAGE_LEVELS };
    }

    /**
     * Obtiene los colores CSS para un nivel
     * @param {number} level - Nivel de triage
     * @returns {Object} Objeto con propiedades de color
     */
    function getColors(level) {
        const levelDef = getLevel(level);
        return levelDef ? levelDef.color : TRIAGE_LEVELS[3].color; // fallback a amarillo
    }

    /**
     * Evalúa un texto y devuelve el nivel de triage correspondiente
     * @param {string} text - Texto a evaluar (síntomas, descripción)
     * @returns {Object} Resultado de evaluación { level, matchedKeywords, levelDef }
     */
    function evaluate(text) {
        if (!text || typeof text !== 'string') {
            return {
                level: 0,
                matchedKeywords: [],
                levelDef: TRIAGE_LEVELS[0],
                confidence: 0
            };
        }

        const lowerText = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        let bestMatch = { level: 0, matchedKeywords: [], priority: 0 };

        // Prioridad: nivel 1 > 2 > 3 > 4 > 5
        const priorityOrder = [1, 2, 3, 4, 5];

        for (const level of priorityOrder) {
            const levelDef = TRIAGE_LEVELS[level];
            const matched = [];

            for (const keyword of levelDef.keywords) {
                const normalizedKeyword = keyword.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                if (lowerText.includes(normalizedKeyword)) {
                    matched.push(keyword);
                }
            }

            if (matched.length > 0) {
                // Nivel 1 tiene prioridad absoluta
                if (level === 1) {
                    return {
                        level: 1,
                        matchedKeywords: matched,
                        levelDef: levelDef,
                        confidence: 1.0
                    };
                }

                // Para otros niveles, tomamos el de mayor prioridad (menor número)
                if (bestMatch.level === 0 || level < bestMatch.level) {
                    bestMatch = {
                        level,
                        matchedKeywords: matched,
                        priority: level
                    };
                }
            }
        }

        if (bestMatch.level > 0) {
            return {
                level: bestMatch.level,
                matchedKeywords: bestMatch.matchedKeywords,
                levelDef: TRIAGE_LEVELS[bestMatch.level],
                confidence: 0.7
            };
        }

        // Sin coincidencias
        return {
            level: 0,
            matchedKeywords: [],
            levelDef: null,
            confidence: 0
        };
    }

    /**
     * Genera CSS dinámico para un nivel de triage
     * @param {number} level - Nivel de triage
     * @param {string} selector - Selector CSS base (ej: '.mi-elemento')
     * @returns {string} CSS generado
     */
    function generateCSS(level, selector = '') {
        const colors = getColors(level);
        const prefix = selector ? `${selector} ` : '';
        
        return `
${prefix}.triage-${TRIAGE_LEVELS[level].cssClass} {
    background: ${colors.gradient};
    border-left-color: ${colors.border};
}

${prefix}.triage-result-card.${TRIAGE_LEVELS[level].cssClass} {
    border-left-color: ${colors.border};
    background-color: ${colors.rgba};
}

${prefix}.btn-triage-${TRIAGE_LEVELS[level].cssClass} {
    background: ${colors.gradient};
    border-color: ${colors.border};
}

${prefix}.badge-triage-${TRIAGE_LEVELS[level].cssClass} {
    background: ${colors.rgba};
    color: ${colors.primary};
    border: 1px solid ${colors.border};
}
        `.trim();
    }

    /**
     * Genera todo el CSS para todos los niveles
     * @returns {string} CSS completo
     */
    function generateAllCSS() {
        let css = '/* ===== TRIAGE COLORS - GENERATED ===== */\n';
        for (let i = 1; i <= 5; i++) {
            css += generateCSS(i) + '\n\n';
        }
        css += '/* ===== END TRIAGE COLORS ===== */';
        return css;
    }

    /**
     * Aplica estilos de triage a un elemento DOM
     * @param {HTMLElement} element - Elemento al que aplicar estilos
     * @param {number} level - Nivel de triage
     * @param {Object} options - Opciones adicionales
     */
    function applyStyles(element, level, options = {}) {
        if (!element || !TRIAGE_LEVELS[level]) return;

        const colors = getColors(level);
        const levelDef = TRIAGE_LEVELS[level];

        // Estilos base
        if (options.background !== false) {
            element.style.background = colors.gradient;
        }
        if (options.borderLeft !== false) {
            element.style.borderLeft = `6px solid ${colors.border}`;
        }
        if (options.textColor !== false && colors.textColor) {
            element.style.color = colors.textColor;
        }

        // Clases CSS para reutilización
        element.classList.add(`triage-${levelDef.cssClass}`);
        if (options.addResultClass) {
            element.classList.add(`triage-result-card`);
            element.classList.add(levelDef.cssClass);
        }

        // Data attributes para JS
        element.dataset.triageLevel = level;
        element.dataset.triageName = levelDef.name;
    }

    /**
     * Crea una tarjeta de resultado de triage
     * @param {Object} evaluation - Resultado de evaluate()
     * @returns {HTMLElement} Elemento DOM de la tarjeta
     */
    function createResultCard(evaluation) {
        const { level, matchedKeywords, levelDef, confidence } = evaluation;
        
        if (!levelDef) {
            return createUnknownCard();
        }

        const colors = getColors(level);
        const recommendation = getRecommendation(level);

        const card = document.createElement('div');
        card.className = `triage-result-card ${levelDef.cssClass}`;
        card.style.cssText = `
            padding: 1.5rem;
            border-radius: 1rem;
            box-shadow: 0 4px 12px rgba(0,0,0,.15);
            backdrop-filter: blur(4px);
            background-color: ${colors.rgba};
            border-left: 6px solid ${colors.border};
            animation: fadeIn 0.3s ease;
        `;

        card.innerHTML = `
            <h3 style="margin-bottom: 1rem; font-size: 1.25rem; color: #222d45;">
                ${levelDef.icon} Orientación educativa: ${levelDef.label}
            </h3>
            <p class="triage-action" style="font-size: 1.1rem; font-weight: bold; margin-bottom: 0.75rem; line-height: 1.4;">
                ${recommendation.action}
            </p>
            <p class="triage-detail" style="margin-bottom: 1rem; color: #444; line-height: 1.6;">
                ${recommendation.detail}
            </p>
            ${matchedKeywords.length > 0 ? `
                <p class="triage-matched" style="font-size: 0.9rem; color: #555; margin-bottom: 1rem; padding: 0.75rem; background: rgba(0,0,0,0.03); border-radius: 0.5rem; word-break: break-word;">
                    <strong>Palabras clave detectadas:</strong> ${matchedKeywords.join(', ')}
                </p>
            ` : ''}
            <p class="triage-disclaimer" style="font-size: 0.85rem; color: #666; line-height: 1.6; border-top: 1px solid rgba(0,0,0,0.1); padding-top: 1rem; margin-top: 0.5rem;">
                <strong style="color: #a30000;">⚠ DESCARGO:</strong> Esta orientación se basa en palabras clave y criterios educativos simplificados. <strong>No es un diagnóstico médico.</strong> La clasificación real de triage requiere evaluación presencial de signos vitales y juicio clínico por personal sanitario cualificado. Ante cualquier duda o empeoramiento, acuda a urgencias.
            </p>
        `;

        return card;
    }

    function createUnknownCard() {
        const card = document.createElement('div');
        card.className = 'triage-result-card azul';
        card.style.cssText = `
            padding: 1.5rem;
            border-radius: 1rem;
            box-shadow: 0 4px 12px rgba(0,0,0,.15);
            backdrop-filter: blur(4px);
            background-color: rgba(0, 61, 153, 0.1);
            border-left: 6px solid #003d99;
            animation: fadeIn 0.3s ease;
        `;
        card.innerHTML = `
            <h3 style="margin-bottom: 1rem; font-size: 1.25rem; color: #222d45;">
                ❓ No clasificado - Se requiere valoración profesional
            </h3>
            <p class="triage-action" style="font-size: 1.1rem; font-weight: bold; margin-bottom: 0.75rem; line-height: 1.4;">
                CONSULTE A UN PROFESIONAL SANITARIO
            </p>
            <p class="triage-detail" style="margin-bottom: 1rem; color: #444; line-height: 1.6;">
                Los síntomas descritos no permiten una orientación clara mediante este sistema educativo.
            </p>
            <p class="triage-disclaimer" style="font-size: 0.85rem; color: #666; line-height: 1.6; border-top: 1px solid rgba(0,0,0,0.1); padding-top: 1rem; margin-top: 0.5rem;">
                <strong style="color: #a30000;">⚠ DESCARGO:</strong> Esta herramienta es solo orientativa educativa. <strong>No sustituye valoración médica profesional.</strong>
            </p>
        `;
        return card;
    }

    function getRecommendation(level) {
        const levelDef = TRIAGE_LEVELS[level];
        return {
            action: levelDef.action,
            detail: levelDef.detail
        };
    }

    /**
     * Obtiene palabras clave planas para autocompletado/sugerencias
     * @returns {string[]} Array de todas las palabras clave
     */
    function getAllKeywords() {
        const keywords = new Set();
        for (const level of Object.values(TRIAGE_LEVELS)) {
            level.keywords.forEach(kw => keywords.add(kw));
        }
        return Array.from(keywords).sort();
    }

    /**
     * Exporta estilos CSS como string para inyección dinámica
     * @returns {string} CSS completo
     */
    function exportCSS() {
        return generateAllCSS();
    }

    // ==========================
    // API PÚBLICA
    // ==========================
    return {
        TRIAGE_LEVELS,
        getLevel,
        getAllLevels,
        getColors,
        evaluate,
        generateCSS,
        generateAllCSS,
        applyStyles,
        createResultCard,
        getAllKeywords,
        exportCSS
    };
})();

// Export para módulos ES6
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TriageCore;
}

// Global para uso directo en navegador
window.TriageCore = TriageCore;