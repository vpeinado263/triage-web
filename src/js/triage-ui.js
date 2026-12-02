/**
 * Triage UI Module - HEALTH TECH
 * Interfaz de usuario para el sistema de triage educativo
 * Maneja formularios, validación, animaciones y retroalimentación visual
 */

const TriageUI = (function(TriageCore) {
    'use strict';

    // ==========================
    // ESTADO Y CONFIGURACIÓN
    // ==========================
    const state = {
        form: null,
        messageEl: null,
        resultContainer: null,
        textarea: null,
        isProcessing: false,
        lastEvaluation: null
    };

    const config = {
        selectors: {
            form: '#contact-form',
            message: '#form-message',
            result: '#triage-result',
            textarea: '#mensaje',
            submitBtn: '.card-button[type="submit"]'
        },
        animationDuration: 300,
        debounceMs: 300
    };

    // ==========================
    // UTILIDADES
    // ==========================
    function $(selector, context = document) {
        return context.querySelector(selector);
    }

    function $$(selector, context = document) {
        return Array.from(context.querySelectorAll(selector));
    }

    function debounce(fn, ms) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), ms);
        };
    }

    function animate(element, keyframes, options) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            options = { ...options, duration: 1 };
        }
        return element.animate(keyframes, options);
    }

    // ==========================
    // INICIALIZACIÓN
    // ==========================
    function init(customConfig = {}) {
        Object.assign(config, customConfig);
        cacheElements();
        bindEvents();
        injectDynamicStyles();
        console.log('[TriageUI] Inicializado - HEALTH TECH Mode');
    }

    function cacheElements() {
        state.form = $(config.selectors.form);
        state.messageEl = $(config.selectors.message);
        state.resultContainer = $(config.selectors.result);
        state.textarea = $(config.selectors.textarea);
        state.submitBtn = $(config.selectors.submitBtn);
    }

    function bindEvents() {
        if (!state.form) return;

        // Envío del formulario
        state.form.addEventListener('submit', handleSubmit);

        // Vista previa en tiempo real (debounced)
        if (state.textarea) {
            const debouncedPreview = debounce(handleLivePreview, config.debounceMs);
            state.textarea.addEventListener('input', debouncedPreview);
            state.textarea.addEventListener('blur', () => {
                if (state.textarea.value.trim().length > 10) {
                    handleLivePreview();
                }
            });
        }

        // Limpieza al resetear
        state.form.addEventListener('reset', handleReset);

        // Accesibilidad: Enter en textarea no envía (solo con Ctrl+Enter)
        if (state.textarea) {
            state.textarea.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
                    return; // Permite salto de línea normal
                }
                if ((e.key === 'Enter' && (e.ctrlKey || e.metaKey)) || (e.key === 's' && (e.ctrlKey || e.metaKey))) {
                    e.preventDefault();
                    state.form.requestSubmit();
                }
            });
        }
    }

    // ==========================
    // ESTILOS DINÁMICOS
    // ==========================
    function injectDynamicStyles() {
        // Evitar duplicados
        if ($('#triage-dynamic-styles')) return;

        const style = document.createElement('style');
        style.id = 'triage-dynamic-styles';
        style.textContent = `
            /* Animaciones keyframes */
            @keyframes fadeInUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes pulse {
                0%, 100% { box-shadow: 0 0 0 0 rgba(163, 0, 0, 0.4); }
                50% { box-shadow: 0 0 0 10px rgba(163, 0, 0, 0); }
            }
            @keyframes shimmer {
                0% { background-position: -200% 0; }
                100% { background-position: 200% 0; }
            }

            /* Clases de utilidad */
            .triage-loading {
                position: relative;
                overflow: hidden;
            }
            .triage-loading::after {
                content: '';
                position: absolute;
                top: 0; left: -200%;
                width: 200%; height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
                animation: shimmer 1.5s infinite;
            }

            .triage-pulse-1 { animation: pulse 2s infinite; }
            .triage-pulse-2 { animation: pulse 2s infinite; animation-delay: 0.5s; }
            .triage-pulse-3 { animation: pulse 2s infinite; animation-delay: 1s; }

            /* Estados de formulario */
            .form-group.has-error input,
            .form-group.has-error textarea {
                border-color: #a30000;
                box-shadow: 0 0 0 3px rgba(163, 0, 0, 0.1);
            }
            .form-group.has-success input,
            .form-group.has-success textarea {
                border-color: #0f6d2a;
                box-shadow: 0 0 0 3px rgba(15, 109, 42, 0.1);
            }

            /* Tooltip de palabras clave */
            .triage-keyword-hint {
                position: absolute;
                bottom: 100%; left: 0;
                background: #222d45; color: #fff;
                padding: 0.5rem 0.75rem;
                border-radius: 0.5rem;
                font-size: 0.8rem;
                white-space: nowrap;
                z-index: 100;
                opacity: 0; visibility: hidden;
                transform: translateY(4px);
                transition: opacity 0.2s, visibility 0.2s, transform 0.2s;
            }
            .triage-keyword-hint::after {
                content: '';
                position: absolute;
                top: 100%; left: 1rem;
                border: 5px solid transparent;
                border-top-color: #222d45;
            }
            .form-group:hover .triage-keyword-hint,
            .form-group:focus-within .triage-keyword-hint {
                opacity: 1; visibility: visible; transform: translateY(0);
            }

            /* Reduced motion */
            @media (prefers-reduced-motion: reduce) {
                .triage-result-card,
                .triage-loading::after,
                .triage-pulse-1,
                .triage-pulse-2,
                .triage-pulse-3 {
                    animation: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // ==========================
    // MANEJADORES DE EVENTOS
    // ==========================
    function handleSubmit(e) {
        e.preventDefault();
        
        if (state.isProcessing) return;

        if (!validateForm()) {
            showMessage('Por favor, complete todos los campos requeridos.', 'error');
            state.form.reportValidity();
            return;
        }

        const text = state.textarea.value.trim();
        if (text.length < 5) {
            showMessage('Describa su situación con más detalle (mín. 5 caracteres).', 'error');
            return;
        }

        processEvaluation(text);
    }

    function handleLivePreview() {
        const text = state.textarea.value.trim();
        if (text.length < 10) {
            clearPreview();
            return;
        }

        const evaluation = TriageCore.evaluate(text);
        if (evaluation.level > 0) {
            showPreview(evaluation);
        } else {
            clearPreview();
        }
    }

    function handleReset() {
        clearPreview();
        hideMessage();
        if (state.resultContainer) {
            state.resultContainer.innerHTML = '';
            state.resultContainer.style.display = 'none';
        }
        state.lastEvaluation = null;
        // Limpiar clases de validación
        $$('.form-group', state.form).forEach(g => {
            g.classList.remove('has-error', 'has-success');
        });
    }

    // ==========================
    // VALIDACIÓN
    // ==========================
    function validateForm() {
        let isValid = true;
        const requiredFields = state.form.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            const group = field.closest('.form-group');
            if (!field.value.trim()) {
                group.classList.add('has-error');
                group.classList.remove('has-success');
                isValid = false;
            } else {
                group.classList.remove('has-error');
                group.classList.add('has-success');
            }
        });

        return isValid;
    }

    // ==========================
    // PROCESAMIENTO PRINCIPAL
    // ==========================
    function processEvaluation(text) {
        state.isProcessing = true;
        setLoadingState(true);
        showMessage('Analizando síntomas...', 'info');

        // Simular procesamiento asíncrono para UX
        setTimeout(() => {
            const evaluation = TriageCore.evaluate(text);
            state.lastEvaluation = evaluation;
            renderResult(evaluation);
            setLoadingState(false);
            state.isProcessing = false;

            const levelName = evaluation.levelDef ? evaluation.levelDef.name : 'No clasificado';
            showMessage(`Evaluación completada: ${levelName}. Vea la orientación abajo.`, 'success');
            
            // Scroll suave al resultado
            if (state.resultContainer) {
                state.resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 600);
    }

    function renderResult(evaluation) {
        if (!state.resultContainer) return;

        const card = TriageCore.createResultCard(evaluation);
        
        // Limpiar y agregar
        state.resultContainer.innerHTML = '';
        state.resultContainer.appendChild(card);
        state.resultContainer.style.display = 'block';

        // Animación de entrada
        animate(card, [
            { opacity: 0, transform: 'translateY(20px)' },
            { opacity: 1, transform: 'translateY(0)' }
        ], { duration: config.animationDuration, easing: 'ease-out' });

        // Guardar referencia para posible exportación
        state.resultContainer.dataset.triageLevel = evaluation.level;
    }

    function showPreview(evaluation) {
        if (!state.textarea) return;
        
        const group = state.textarea.closest('.form-group');
        if (!group) return;

        // Remover hint anterior
        const oldHint = group.querySelector('.triage-keyword-hint');
        if (oldHint) oldHint.remove();

        const levelDef = evaluation.levelDef;
        if (!levelDef) return;

        const colors = TriageCore.getColors(evaluation.level);
        const hint = document.createElement('span');
        hint.className = 'triage-keyword-hint';
        hint.style.cssText = `border-left: 3px solid ${colors.primary};`;
        hint.textContent = `→ ${levelDef.icon} ${levelDef.label} (${levelDef.time})`;
        
        group.style.position = 'relative';
        group.appendChild(hint);
    }

    function clearPreview() {
        if (!state.textarea) return;
        const group = state.textarea.closest('.form-group');
        if (!group) return;
        const hint = group.querySelector('.triage-keyword-hint');
        if (hint) hint.remove();
    }

    // ==========================
    // ESTADOS DE CARGA Y MENSAJES
    // ==========================
    function setLoadingState(loading) {
        if (state.submitBtn) {
            state.submitBtn.disabled = loading;
            if (loading) {
                state.submitBtn.classList.add('triage-loading');
                state.submitBtn.innerHTML = '<span style="display:inline-block;animation:spin 1s linear infinite">⏳</span> Evaluando...';
            } else {
                state.submitBtn.classList.remove('triage-loading');
                state.submitBtn.innerHTML = 'Evaluar orientación';
            }
        }
        if (state.textarea) {
            state.textarea.disabled = loading;
        }
    }

    function showMessage(text, type = 'info') {
        if (!state.messageEl) return;

        const types = {
            success: { bg: '#d4edda', color: '#155724', border: '#c3e6cb', icon: '✅' },
            error: { bg: '#f8d7da', color: '#721c24', border: '#f5c6cb', icon: '❌' },
            info: { bg: '#d1ecf1', color: '#0c5460', border: '#bee5eb', icon: 'ℹ️' },
            warning: { bg: '#fff3cd', color: '#856404', border: '#ffecb5', icon: '⚠️' }
        };

        const t = types[type] || types.info;
        state.messageEl.style.cssText = `
            display: block;
            margin-top: 1rem;
            padding: 1rem;
            border-radius: 0.5rem;
            text-align: center;
            font-weight: bold;
            background-color: ${t.bg};
            color: ${t.color};
            border: 1px solid ${t.border};
            animation: fadeInUp 0.3s ease;
        `;
        state.messageEl.innerHTML = `${t.icon} ${text}`;
    }

    function hideMessage() {
        if (state.messageEl) {
            state.messageEl.style.display = 'none';
        }
    }

    // ==========================
    // API PÚBLICA
    // ==========================
    return {
        init,
        evaluate: (text) => TriageCore.evaluate(text),
        getLastEvaluation: () => state.lastEvaluation,
        renderResult,
        showMessage,
        hideMessage,
        setLoadingState,
        validateForm,
        reset: handleReset
    };
})(window.TriageCore);

// Auto-inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Esperar a que TriageCore esté disponible (por si hay race condition con módulos)
    const waitForCore = () => {
        if (window.TriageCore) {
            TriageUI.init();
        } else {
            setTimeout(waitForCore, 50);
        }
    };
    waitForCore();
});

// Export para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TriageUI;
}