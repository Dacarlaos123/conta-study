'use strict';

(() => {
  /* =========================================================
     1. Isolated Storage Keys & Constants
     ========================================================= */
  const APP_ID = 'ContaStudy';
  const APP_VERSION = '3.0.0';
  const MAX_HEARTS = 5;
  const XP_PER_CORRECT = 10;
  const XP_LESSON_BONUS = 15;
  const ALLOWED_GOALS = [20, 50, 100];

  const STORAGE_KEYS = Object.freeze({
    PROGRESO: 'contastudy_progreso',
    ERRORES: 'contastudy_errores',
    CHECKPOINT: 'contastudy_checkpoint',
    RACHA: 'contastudy_racha',
    XP: 'contastudy_xp',
    META_DIARIA: 'contastudy_meta_diaria',
    VIDAS_ACTIVAS: 'contastudy_vidas_activas',
    MODO_LECTURA: 'contastudy_modo_lectura'
  });

  /* 6 Official Contaduría Pública (México) Modules in data/ */
  const MODULE_CATALOG = [
    {
      id: 'contabilidad-general',
      file: 'data/contabilidad-general.js',
      title: 'Contabilidad General',
      shortTitle: 'Contabilidad',
      description: 'Partida doble, cuentas T, pólizas, balanza de comprobación y estados financieros básicos.',
      color: '#58CC02',
      dark: '#46A302',
      soft: '#D7FFB8'
    },
    {
      id: 'nif-postulados',
      file: 'data/nif-postulados.js',
      title: 'NIF y Postulados Básicos',
      shortTitle: 'NIF',
      description: 'Marco conceptual CINIF, NIF A-1, postulados básicos, devengación contable y valuación.',
      color: '#CE82FF',
      dark: '#A568CC',
      soft: '#F3E5FF'
    },
    {
      id: 'mercantil',
      file: 'data/mercantil.js',
      title: 'Derecho Mercantil',
      shortTitle: 'Mercantil',
      description: 'Actos de comercio, sociedades mercantiles (LGSM) y títulos de crédito (LGTOC).',
      color: '#1CB0F6',
      dark: '#1899D6',
      soft: '#DDF4FF'
    },
    {
      id: 'personas-fisicas-morales',
      file: 'data/personas-fisicas-morales.js',
      title: 'Personas Físicas y Morales',
      shortTitle: 'PF y PM',
      description: 'Regímenes fiscales en México, RESICO, actividad empresarial, sueldos y Título II LISR.',
      color: '#FF9600',
      dark: '#CC7800',
      soft: '#FFF1DB'
    },
    {
      id: 'fiscales',
      file: 'data/fiscales.js',
      title: 'Derecho Fiscal',
      shortTitle: 'Fiscal',
      description: 'CFF, ISR, IVA, CFDI 4.0, deducciones autorizadas y obligaciones ante el SAT.',
      color: '#00CD9C',
      dark: '#00A67E',
      soft: '#D9FBF2'
    },
    {
      id: 'ley-trabajador',
      file: 'data/ley-trabajador.js',
      title: 'Ley Federal del Trabajo',
      shortTitle: 'LFT / Nómina',
      description: 'Relación laboral, prestaciones mínimas, aguinaldo, prima vacacional, IMSS y finiquito.',
      color: '#FF4B4B',
      dark: '#EA2B2B',
      soft: '#FFDFE0'
    }
  ];

  /* Built-in engine preview topic shown only as an optional test when data/*.js are not yet added */
  const ENGINE_PREVIEW_TOPIC = {
    id: 'demo-partida-doble',
    isPreview: true,
    subjectId: 'contabilidad-general',
    unidad: 'Vista previa del motor',
    titulo: 'Partida doble y Ecuación Contable',
    subtitulo: 'Demostración interactiva del flujo: teoría ligera, apoyo visual SVG, ejemplo paso a paso y mini-quiz.',
    teoria: {
      introduccion: 'En la Contabilidad Pública mexicana (NIF A-1), toda operación económica afecta al menos dos cuentas de forma equilibrada: a todo cargo corresponde uno o más abonos por el mismo importe.',
      puntosClave: [
        'Ecuación contable fundamental: Activo = Pasivo + Capital Contable.',
        'Cargo (Debe): anotación del lado izquierdo de una cuenta T. Aumenta el Activo y los Gastos.',
        'Abono (Haber): anotación del lado derecho de una cuenta T. Aumenta el Pasivo, el Capital y los Ingresos.'
      ],
      formulas: ['Activo = Pasivo + Capital Contable', 'Suma de Cargos (Debe) = Suma de Abonos (Haber)'],
      notaMX: 'Base normativa México: Postulado de Dualidad Económica (NIF A-1, CINIF).'
    },
    apoyosVisuales: [
      {
        tipo: 'svg',
        titulo: 'Balanza de la Ecuación Contable',
        descripcion: 'El total de recursos (Activo) siempre debe coincidir con sus fuentes de financiamiento (Pasivo + Capital).',
        contenido: `<svg viewBox="0 0 520 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ecuación Contable Activo igual a Pasivo más Capital">
          <rect x="8" y="8" width="504" height="159" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
          <rect x="28" y="34" width="142" height="96" rx="14" fill="#D7FFB8" stroke="#58CC02" stroke-width="3"/>
          <text x="99" y="74" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#2B6500">ACTIVO</text>
          <text x="99" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="700" fill="#46A302">Bienes y derechos</text>
          <text x="99" y="116" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="800" fill="#2B6500">(+ Cargo / - Abono)</text>

          <text x="195" y="90" text-anchor="middle" font-family="Nunito,sans-serif" font-size="28" font-weight="900" fill="#3C3C3C">=</text>

          <rect x="220" y="34" width="126" height="96" rx="14" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="3"/>
          <text x="283" y="74" text-anchor="middle" font-family="Nunito,sans-serif" font-size="17" font-weight="900" fill="#0D5E87">PASIVO</text>
          <text x="283" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="700" fill="#1899D6">Obligaciones</text>
          <text x="283" y="116" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="800" fill="#0D5E87">(- Cargo / + Abono)</text>

          <text x="364" y="90" text-anchor="middle" font-family="Nunito,sans-serif" font-size="26" font-weight="900" fill="#3C3C3C">+</text>

          <rect x="382" y="34" width="110" height="96" rx="14" fill="#FFF5CC" stroke="#FFC800" stroke-width="3"/>
          <text x="437" y="74" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#7C5000">CAPITAL</text>
          <text x="437" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="700" fill="#9E6800">Patrimonio</text>
          <text x="437" y="116" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#7C5000">(- Cargo / + Abono)</text>

          <text x="260" y="152" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="800" fill="#777777">Dualidad Económica — NIF A-1</text>
        </svg>`
      },
      {
        tipo: 'cuentaT',
        titulo: 'Cuenta T de ejemplo: Bancos (Activo)',
        nombre: '102 · Bancos',
        cargos: ['$50,000 (Aportación inicial)'],
        abonos: ['$12,000 (Compra de equipo)'],
        descripcion: 'El saldo deudor final es de $38,000 porque el Debe supera al Haber.'
      }
    ],
    ejemploResuelto: {
      titulo: 'Compra de equipo de cómputo a crédito',
      enunciado: 'Una empresa mexicana adquiere equipo de cómputo por $20,000 MXN (sin considerar IVA para fines didácticos) y firma un pagaré a 30 días.',
      pasos: [
        {
          titulo: 'Identificar las cuentas afectadas',
          detalle: 'Aumenta un recurso de la empresa (Equipo de Cómputo, Activo) y aumenta una obligación por pagar (Documentos por Pagar, Pasivo).'
        },
        {
          titulo: 'Aplicar la regla de cargo y abono',
          detalle: 'El Activo aumenta con un CARGO en el Debe; el Pasivo aumenta con un ABONO en el Haber.',
          calculo: 'Cargo: Equipo de Cómputo $20,000  |  Abono: Documentos por Pagar $20,000'
        },
        {
          titulo: 'Verificar la partida doble',
          detalle: 'Comprobamos que la suma de cargos sea exactamente igual a la suma de abonos.',
          calculo: 'Debe ($20,000) = Haber ($20,000)  →  Ecuación equilibrada ✓'
        }
      ],
      resultado: 'Activo aumenta en $20,000 y Pasivo aumenta en $20,000; el Capital Contable permanece sin cambios.'
    },
    ejercicios: [
      {
        id: 'demo-q1',
        tipo: 'opcion_multiple',
        pregunta: 'Si una empresa tiene Activos por $150,000 y Pasivos por $60,000, ¿cuál es su Capital Contable?',
        opciones: ['$90,000', '$210,000', '$60,000', '$150,000'],
        indiceCorrecto: 0,
        pista: 'Despeja Capital de la ecuación Activo = Pasivo + Capital.',
        explicacion: 'Capital Contable = Activo ($150,000) - Pasivo ($60,000) = $90,000.'
      },
      {
        id: 'demo-q2',
        tipo: 'verdadero_falso',
        pregunta: 'Las cuentas de Activo disminuyen cuando se registra un abono (en el lado del Haber).',
        opciones: ['Verdadero', 'Falso'],
        indiceCorrecto: 0,
        pista: 'Recuerda que el Activo es de naturaleza deudora.',
        explicacion: 'Correcto: las cuentas de Activo son de naturaleza deudora, por lo que aumentan cargando y disminuyen abonando.'
      },
      {
        id: 'demo-q3',
        tipo: 'numerico',
        pregunta: 'Si Bancos recibe un cargo de $45,000 y un abono de $15,000, ¿cuál es el saldo deudor final en pesos?',
        respuestaCorrecta: 30000,
        unidad: 'MXN',
        prefijo: '$',
        pista: 'Resta los abonos a los cargos: 45,000 - 15,000.',
        explicacion: 'Saldo deudor = $45,000 (Debe) - $15,000 (Haber) = $30,000 MXN.'
      }
    ]
  };

  /* =========================================================
     2. Global Registration Hooks for data/*.js Modules
     ========================================================= */
  window.CONTASTUDY_MODULES = window.CONTASTUDY_MODULES || {};
  window.CONTASTUDY_DATA = window.CONTASTUDY_DATA || [];

  window.registerContaStudyModule = function registerContaStudyModule(modulePayload) {
    if (!modulePayload || typeof modulePayload !== 'object') return;
    const id = modulePayload.id || modulePayload.slug || modulePayload.materiaId;
    if (id) {
      window.CONTASTUDY_MODULES[id] = modulePayload;
    } else {
      window.CONTASTUDY_DATA.push(modulePayload);
    }
  };

  /* =========================================================
     3. Utilities: Dates, Escaping, Safe SVG Sanitization
     ========================================================= */
  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getYesterdayISO() {
    const dt = new Date();
    dt.setDate(dt.getDate() - 1);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeSvg(rawSvg) {
    const str = String(rawSvg || '');
    return str
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
      .replace(/<foreignObject[\s\S]*?>[\s\S]*?<\/foreignObject>/gi, '')
      .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/javascript:/gi, '');
  }

  function sanitizeUrl(url) {
    const raw = String(url || '').trim();
    if (!raw) return '';
    if (/^(https?:\/\/|\.\/|\.\.\/|\/|data:image\/(png|jpeg|jpg|webp|svg\+xml);)/i.test(raw)) {
      return raw;
    }
    return '';
  }

  function parseNumericAnswer(value) {
    const cleaned = String(value == null ? '' : value)
      .replace(/[$,%\s]/g, '')
      .replace(/,/g, '');
    if (!cleaned) return NaN;
    return Number(cleaned);
  }

  /* =========================================================
     4. LocalStorage Persistence Layer (100% Isolated)
     ========================================================= */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors gracefully
    }
  }

  function loadInitialState() {
    const today = getTodayISO();
    const rawXp = readJSON(STORAGE_KEYS.XP, { total: 0, today: 0, todayDate: today });
    const xp = {
      total: Number(rawXp.total) || 0,
      today: rawXp.todayDate === today ? Number(rawXp.today) || 0 : 0,
      todayDate: today
    };

    const rawStreak = readJSON(STORAGE_KEYS.RACHA, { count: 0, lastDate: null });
    let streakCount = Number(rawStreak.count) || 0;
    const yesterday = getYesterdayISO();
    if (rawStreak.lastDate && rawStreak.lastDate !== today && rawStreak.lastDate !== yesterday) {
      streakCount = 0;
    }

    const rawGoal = Number(readJSON(STORAGE_KEYS.META_DIARIA, 50));
    const dailyGoal = ALLOWED_GOALS.includes(rawGoal) ? rawGoal : 50;

    const heartsEnabled = Boolean(readJSON(STORAGE_KEYS.VIDAS_ACTIVAS, false));
    const readingMode = Boolean(readJSON(STORAGE_KEYS.MODO_LECTURA, false));
    const progress = readJSON(STORAGE_KEYS.PROGRESO, {});
    const errors = readJSON(STORAGE_KEYS.ERRORES, []);
    const checkpoint = readJSON(STORAGE_KEYS.CHECKPOINT, null);

    return {
      xp,
      streak: { count: streakCount, lastDate: rawStreak.lastDate || null },
      dailyGoal,
      heartsEnabled,
      readingMode,
      progress: progress && typeof progress === 'object' ? progress : {},
      errors: Array.isArray(errors) ? errors : [],
      checkpoint: checkpoint && typeof checkpoint === 'object' ? checkpoint : null,
      activeNav: 'ruta',
      activeSubjectId: (checkpoint && checkpoint.subjectId) || MODULE_CATALOG[0].id,
      activeTopic: null,
      modules: {},
      moduleStatus: {},
      practice: null
    };
  }

  const state = loadInitialState();

  function persistProgress() { writeJSON(STORAGE_KEYS.PROGRESO, state.progress); }
  function persistErrors() { writeJSON(STORAGE_KEYS.ERRORES, state.errors); }
  function persistCheckpoint() { writeJSON(STORAGE_KEYS.CHECKPOINT, state.checkpoint); }
  function persistStreak() { writeJSON(STORAGE_KEYS.RACHA, state.streak); }
  function persistXp() { writeJSON(STORAGE_KEYS.XP, state.xp); }
  function persistGoal() { writeJSON(STORAGE_KEYS.META_DIARIA, state.dailyGoal); }
  function persistHearts() { writeJSON(STORAGE_KEYS.VIDAS_ACTIVAS, state.heartsEnabled); }
  function persistReadingMode() { writeJSON(STORAGE_KEYS.MODO_LECTURA, state.readingMode); }

  function awardXp(amount) {
    const today = getTodayISO();
    if (state.xp.todayDate !== today) {
      state.xp.today = 0;
      state.xp.todayDate = today;
    }
    state.xp.total += amount;
    state.xp.today += amount;
    persistXp();

    if (state.streak.lastDate !== today) {
      const yesterday = getYesterdayISO();
      state.streak.count = state.streak.lastDate === yesterday ? state.streak.count + 1 : 1;
      state.streak.lastDate = today;
      persistStreak();
    }
    updateHud();
  }

  function saveCheckpoint(subjectId, topicId, topicTitle) {
    state.checkpoint = {
      subjectId,
      topicId,
      topicTitle,
      updatedAt: new Date().toISOString()
    };
    persistCheckpoint();
  }

  function recordError(questionObj) {
    const key = questionObj.uid;
    const existing = state.errors.find((e) => e.uid === key);
    const now = new Date().toISOString();
    if (existing) {
      existing.fallos = (existing.fallos || 1) + 1;
      existing.ultimoFallo = now;
      existing.question = questionObj;
    } else {
      state.errors.unshift({
        uid: key,
        subjectId: questionObj.subjectId,
        topicId: questionObj.topicId,
        topicTitle: questionObj.topicTitle,
        fallos: 1,
        ultimoFallo: now,
        question: questionObj
      });
    }
    persistErrors();
    updateHud();
  }

  function resolveError(uid) {
    const before = state.errors.length;
    state.errors = state.errors.filter((e) => e.uid !== uid);
    if (state.errors.length !== before) {
      persistErrors();
      updateHud();
    }
  }

  /* =========================================================
     5. Dynamic Module Loader & Content Normalizer (data/*.js)
     ========================================================= */
  function loadScriptTag(src) {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = `./${src}`;
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => {
        script.remove();
        resolve(false);
      };
      document.head.appendChild(script);
    });
  }

  function normalizeTheory(raw) {
    if (!raw) return null;
    if (typeof raw === 'string') {
      return { introduccion: raw, parrafos: [], puntosClave: [], formulas: [], notaMX: '' };
    }
    if (Array.isArray(raw)) {
      return { introduccion: '', parrafos: raw.map(String), puntosClave: [], formulas: [], notaMX: '' };
    }
    return {
      introduccion: raw.introduccion || raw.resumen || raw.texto || '',
      parrafos: Array.isArray(raw.parrafos) ? raw.parrafos : [],
      puntosClave: Array.isArray(raw.puntosClave || raw.puntos || raw.bullets)
        ? (raw.puntosClave || raw.puntos || raw.bullets)
        : [],
      formulas: Array.isArray(raw.formulas)
        ? raw.formulas
        : raw.formula
          ? [raw.formula]
          : [],
      notaMX: raw.notaMX || raw.nota || raw.baseLegal || ''
    };
  }

  function normalizeVisuals(topic) {
    const list = [];
    const rawList = topic.apoyosVisuales || topic.visuales || topic.recursosVisuales || [];
    if (Array.isArray(rawList)) {
      rawList.forEach((item) => {
        if (typeof item === 'string') {
          if (item.trim().startsWith('<svg')) {
            list.push({ tipo: 'svg', titulo: 'Apoyo visual', contenido: item, descripcion: '' });
          } else {
            list.push({ tipo: 'img', titulo: 'Recurso visual', src: item, alt: topic.titulo || '', descripcion: '' });
          }
        } else if (item && typeof item === 'object') {
          list.push(item);
        }
      });
    }
    if (topic.svg && typeof topic.svg === 'string') {
      list.push({ tipo: 'svg', titulo: 'Esquema visual', contenido: topic.svg, descripcion: '' });
    }
    if (topic.imagen && typeof topic.imagen === 'string') {
      list.push({ tipo: 'img', titulo: 'Ilustración', src: topic.imagen, alt: topic.titulo || '', descripcion: '' });
    }
    return list;
  }

  function normalizeWorkedExample(raw) {
    if (!raw) return null;
    if (typeof raw === 'string') {
      return { titulo: 'Ejemplo resuelto', enunciado: raw, pasos: [], resultado: '' };
    }
    const rawSteps = Array.isArray(raw.pasos || raw.steps) ? (raw.pasos || raw.steps) : [];
    const pasos = rawSteps.map((step, idx) => {
      if (typeof step === 'string') {
        return { titulo: `Paso ${idx + 1}`, detalle: step, calculo: '' };
      }
      return {
        titulo: step.titulo || step.title || `Paso ${idx + 1}`,
        detalle: step.detalle || step.descripcion || step.texto || '',
        calculo: step.calculo || step.formula || step.asiento || ''
      };
    });
    return {
      titulo: raw.titulo || raw.title || 'Ejemplo resuelto paso a paso',
      enunciado: raw.enunciado || raw.problema || raw.caso || '',
      pasos,
      resultado: raw.resultado || raw.conclusion || raw.solucion || ''
    };
  }

  function normalizeExercises(topic, subjectId, topicId, topicTitle) {
    const raw = topic.ejercicios || topic.miniQuiz || topic.quiz || topic.preguntas || topic.questions || [];
    if (!Array.isArray(raw)) return [];
    return raw.map((q, idx) => {
      const opciones = Array.isArray(q.opciones || q.options) ? (q.opciones || q.options) : [];
      let tipo = q.tipo || q.type;
      if (!tipo) {
        if (opciones.length === 2 && /verdadero/i.test(String(opciones[0]))) {
          tipo = 'verdadero_falso';
        } else if (opciones.length >= 2) {
          tipo = 'opcion_multiple';
        } else {
          tipo = 'numerico';
        }
      }
      const id = q.id || `${topicId}-q${idx + 1}`;
      let indiceCorrecto = null;
      if (typeof q.indiceCorrecto === 'number') indiceCorrecto = q.indiceCorrecto;
      else if (typeof q.correctIndex === 'number') indiceCorrecto = q.correctIndex;
      else if (typeof q.correcta === 'number') indiceCorrecto = q.correcta;
      else if (typeof q.respuestaCorrecta === 'number' && tipo !== 'numerico') indiceCorrecto = q.respuestaCorrecta;
      else if (typeof q.respuestaCorrecta === 'boolean') indiceCorrecto = q.respuestaCorrecta ? 0 : 1;
      else if (typeof q.respuestaCorrecta === 'string' && opciones.length) {
        const found = opciones.findIndex((o) => String(o).trim().toLowerCase() === q.respuestaCorrecta.trim().toLowerCase());
        if (found >= 0) indiceCorrecto = found;
      }

      const finalOptions = tipo === 'verdadero_falso' && opciones.length === 0
        ? ['Verdadero', 'Falso']
        : opciones;

      return {
        uid: `${subjectId}::${topicId}::${id}`,
        id,
        subjectId,
        topicId,
        topicTitle,
        tipo,
        pregunta: q.pregunta || q.enunciado || q.question || '',
        opciones: finalOptions,
        indiceCorrecto: indiceCorrecto !== null ? indiceCorrecto : 0,
        respuestaCorrecta: q.respuestaCorrecta !== undefined ? q.respuestaCorrecta : q.correcta,
        tolerancia: typeof q.tolerancia === 'number' ? q.tolerancia : 0.01,
        prefijo: q.prefijo || '',
        unidad: q.unidad || '',
        pista: q.pista || q.hint || '',
        explicacion: q.explicacion || q.retroalimentacion || q.explanation || '',
        visual: q.visual || (q.svg ? { tipo: 'svg', contenido: q.svg } : null)
      };
    });
  }

  function normalizeTopic(raw, subjectId, idx) {
    const id = raw.id || `${subjectId}-tema-${idx + 1}`;
    const titulo = raw.titulo || raw.title || raw.nombre || `Tema ${idx + 1}`;
    return {
      id,
      subjectId,
      isPreview: Boolean(raw.isPreview),
      unidad: raw.unidad || raw.bloque || '',
      titulo,
      subtitulo: raw.subtitulo || raw.resumen || raw.descripcion || '',
      teoria: normalizeTheory(raw.teoria || raw.teoriaLigera || raw.theory),
      apoyosVisuales: normalizeVisuals(raw),
      ejemploResuelto: normalizeWorkedExample(raw.ejemploResuelto || raw.ejemplo || raw.workedExample),
      ejercicios: normalizeExercises(raw, subjectId, id, titulo)
    };
  }

  async function loadAllDataModules() {
    await Promise.all(
      MODULE_CATALOG.map(async (meta) => {
        const scriptLoaded = await loadScriptTag(meta.file);
        const modPayload =
          window.CONTASTUDY_MODULES[meta.id] ||
          window.CONTASTUDY_DATA.find((m) => m && (m.id === meta.id || m.slug === meta.id));

        if (modPayload) {
          const rawTopics = modPayload.temas || modPayload.topics || modPayload.lecciones || [];
          const normalizedTopics = Array.isArray(rawTopics)
            ? rawTopics.map((t, idx) => normalizeTopic(t, meta.id, idx))
            : [];

          state.modules[meta.id] = {
            ...meta,
            title: modPayload.titulo || modPayload.title || meta.title,
            description: modPayload.descripcion || modPayload.description || meta.description,
            topics: normalizedTopics
          };
          state.moduleStatus[meta.id] = { loaded: true, count: normalizedTopics.length };
        } else {
          state.modules[meta.id] = { ...meta, topics: [] };
          state.moduleStatus[meta.id] = { loaded: Boolean(scriptLoaded), count: 0 };
        }
      })
    );
  }

  function getLoadedTopicCount() {
    return Object.values(state.modules).reduce((sum, mod) => sum + (mod.topics ? mod.topics.length : 0), 0);
  }

  function getAllQuestions(subjectIdFilter = null) {
    const pool = [];
    MODULE_CATALOG.forEach((meta) => {
      if (subjectIdFilter && meta.id !== subjectIdFilter) return;
      const mod = state.modules[meta.id];
      if (!mod || !mod.topics) return;
      mod.topics.forEach((t) => {
        t.ejercicios.forEach((q) => pool.push(q));
      });
    });
    if (pool.length === 0 && (!subjectIdFilter || subjectIdFilter === ENGINE_PREVIEW_TOPIC.subjectId)) {
      const preview = normalizeTopic(ENGINE_PREVIEW_TOPIC, ENGINE_PREVIEW_TOPIC.subjectId, 0);
      preview.ejercicios.forEach((q) => pool.push(q));
    }
    return pool;
  }

  /* =========================================================
     6. Toast & HUD Sync
     ========================================================= */
  function showToast(message, variant = '') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${variant}`.trim();
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3000);
  }

  function applyReadingMode() {
    document.body.classList.toggle('reading-mode', state.readingMode);
    const btn = document.getElementById('btn-reading-mode');
    if (btn) {
      btn.setAttribute('aria-pressed', String(state.readingMode));
    }
  }

  function updateHud() {
    const streakVal = document.getElementById('hud-streak-val');
    const xpVal = document.getElementById('hud-xp-val');
    const heartsPill = document.getElementById('hud-hearts');
    const heartsVal = document.getElementById('hud-hearts-val');
    const errBadge = document.getElementById('nav-errors-badge');

    if (streakVal) streakVal.textContent = String(state.streak.count);
    if (xpVal) xpVal.textContent = `${state.xp.today}/${state.dailyGoal} XP`;

    if (heartsPill && heartsVal) {
      heartsPill.classList.toggle('hidden', !state.heartsEnabled);
      heartsVal.textContent = String(MAX_HEARTS);
    }

    if (errBadge) {
      const count = state.errors.length;
      errBadge.textContent = String(count);
      errBadge.classList.toggle('hidden', count === 0);
    }

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === state.activeNav);
    });

    applyReadingMode();
  }

  /* =========================================================
     7. Visual Aids & Accounting Renderers
     ========================================================= */
  function renderVisualCard(visual) {
    if (!visual) return '';
    const title = visual.titulo ? `<div class="visual-title">${escapeHtml(visual.titulo)}</div>` : '';
    const caption = visual.descripcion ? `<p class="visual-caption">${escapeHtml(visual.descripcion)}</p>` : '';
    let body = '';

    if (visual.tipo === 'svg' && visual.contenido) {
      body = `<div class="visual-frame">${sanitizeSvg(visual.contenido)}</div>`;
    } else if (visual.tipo === 'img' && visual.src) {
      const safeSrc = sanitizeUrl(visual.src);
      if (safeSrc) {
        body = `<div class="visual-frame"><img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(visual.alt || visual.titulo || 'Apoyo visual')}" loading="lazy"></div>`;
      }
    } else if (visual.tipo === 'cuentaT') {
      const cargos = Array.isArray(visual.cargos) ? visual.cargos : [];
      const abonos = Array.isArray(visual.abonos) ? visual.abonos : [];
      body = `
        <div class="visual-frame">
          <div class="cuenta-t">
            <div class="cuenta-t-head">${escapeHtml(visual.nombre || 'Cuenta T')}</div>
            <div class="cuenta-t-cols">
              <div class="cuenta-t-col">
                <div class="cuenta-t-sub">Debe (Cargos)</div>
                ${cargos.length ? cargos.map((c) => `<div>${escapeHtml(c)}</div>`).join('') : '<div style="color:var(--text-muted)">—</div>'}
              </div>
              <div class="cuenta-t-col">
                <div class="cuenta-t-sub">Haber (Abonos)</div>
                ${abonos.length ? abonos.map((a) => `<div>${escapeHtml(a)}</div>`).join('') : '<div style="color:var(--text-muted)">—</div>'}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (visual.tipo === 'asiento' || visual.tipo === 'tabla') {
      const headers = Array.isArray(visual.encabezados) ? visual.encabezados : ['Cuenta', 'Debe', 'Haber'];
      const rows = Array.isArray(visual.filas) ? visual.filas : [];
      body = `
        <div class="visual-frame">
          <table class="asiento-table">
            <thead>
              <tr>${headers.map((h, i) => `<th class="${i > 0 ? 'num' : ''}">${escapeHtml(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows.map((r) => `<tr>${(Array.isArray(r) ? r : []).map((cell, i) => `<td class="${i > 0 ? 'num' : ''}">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    if (!body) return '';
    return `<div class="visual-card">${title}${body}${caption}</div>`;
  }

  /* =========================================================
     8. View Renderers: Ruta, Lección, Práctica, Errores, Ajustes
     ========================================================= */
  function renderView() {
    updateHud();
    const root = document.getElementById('view-root');
    if (!root) return;

    if (state.activeTopic) {
      renderLessonView(root, state.activeTopic);
      return;
    }

    switch (state.activeNav) {
      case 'ruta':
        renderPathView(root);
        break;
      case 'practica':
        renderQuickPracticeHub(root);
        break;
      case 'errores':
        renderErrorsView(root);
        break;
      case 'ajustes':
        renderSettingsView(root);
        break;
      default:
        renderPathView(root);
    }
  }

  function renderPathView(root) {
    const subject = state.modules[state.activeSubjectId] || MODULE_CATALOG[0];
    const topics = subject.topics || [];
    const completedCount = topics.filter((t) => state.progress[t.id] && state.progress[t.id].completed).length;
    const goalPct = Math.min(100, Math.round((state.xp.today / state.dailyGoal) * 100));
    const hasCheckpoint = state.checkpoint && state.checkpoint.topicId;

    const offsets = [0, -44, -68, -44, 0, 44, 68, 44];

    const chipsHtml = MODULE_CATALOG.map((m) => {
      const mod = state.modules[m.id] || m;
      const count = mod.topics ? mod.topics.length : 0;
      const isActive = m.id === state.activeSubjectId;
      return `
        <button
          type="button"
          class="subject-chip ${isActive ? 'active' : ''}"
          data-subject-id="${escapeHtml(m.id)}"
          style="--chip-color:${m.color};--chip-dark:${m.dark};--chip-soft:${m.soft}"
        >
          <span class="subject-dot"></span>
          <span>${escapeHtml(m.shortTitle)}</span>
          <span class="subject-count">${count}</span>
        </button>
      `;
    }).join('');

    let pathContentHtml = '';
    if (topics.length > 0) {
      let foundCurrent = false;
      pathContentHtml = `
        <div class="path-track" aria-label="Ruta vertical de ${escapeHtml(subject.title)}">
          ${topics.map((topic, idx) => {
            const prog = state.progress[topic.id];
            const isCompleted = Boolean(prog && prog.completed);
            let statusClass = 'status-pending';
            if (isCompleted) {
              statusClass = 'status-completed';
            } else if (!foundCurrent) {
              statusClass = 'status-current';
              foundCurrent = true;
            }
            const offset = offsets[idx % offsets.length];
            const iconSvg = isCompleted
              ? '<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
              : '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';

            return `
              ${idx > 0 ? `<div class="path-connector ${isCompleted ? 'completed' : ''}"></div>` : ''}
              <div class="path-node-wrap" style="--node-offset:${offset}px">
                <button
                  type="button"
                  class="path-node-btn ${statusClass}"
                  data-open-topic="${escapeHtml(topic.id)}"
                  style="--node-color:${subject.color};--node-dark:${subject.dark}"
                  aria-label="Abrir tema ${idx + 1}: ${escapeHtml(topic.titulo)}"
                >
                  ${iconSvg}
                  <span class="path-node-badge">${idx + 1}</span>
                </button>
                <div class="path-node-label">
                  <div class="path-node-title">${escapeHtml(topic.titulo)}</div>
                  <div class="path-node-meta">
                    ${isCompleted ? `Completado · ${prog.bestScore || 100}%` : `${topic.ejercicios.length} ejercicios`}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      const previewDone = Boolean(state.progress[ENGINE_PREVIEW_TOPIC.id]?.completed);
      pathContentHtml = `
        <div class="path-track">
          <div class="module-placeholder-card">
            <span class="pill pill-blue">Motor listo · Módulo pendiente</span>
            <h2 style="margin:12px 0 6px;font-size:1.2rem;font-weight:900;color:var(--text-strong)">
              ${escapeHtml(subject.title)}
            </h2>
            <p style="margin:0;color:var(--text-muted);font-weight:600">
              Agrega el archivo de contenido para poblar automáticamente esta ruta vertical con teoría ligera, ejemplos resueltos paso a paso, apoyos visuales y mini-quizzes:
            </p>
            <div class="module-code-pill">${escapeHtml(subject.file)}</div>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:8px">
              <button type="button" class="btn-3d btn-primary" id="btn-open-engine-preview">
                ${previewDone ? 'Repetir vista previa del motor' : 'Probar vista previa del motor'}
              </button>
              <button type="button" class="btn-3d btn-outline" data-goto-nav="ajustes">
                Ver estado de módulos
              </button>
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="daily-goal-card">
        <div class="daily-goal-info">
          <div class="daily-goal-top">
            <span>Meta diaria: <strong>${state.xp.today} / ${state.dailyGoal} XP</strong></span>
            <span style="color:${goalPct >= 100 ? 'var(--green-dark)' : 'var(--text-muted)'}">
              ${goalPct >= 100 ? '¡Meta cumplida!' : `${goalPct}%`}
            </span>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill ${goalPct >= 100 ? 'gold' : ''}" style="width:${goalPct}%"></div>
          </div>
        </div>
        <button type="button" class="btn-3d btn-outline btn-sm" data-goto-nav="ajustes">
          Ajustar meta
        </button>
      </div>

      ${hasCheckpoint ? `
        <div class="checkpoint-banner">
          <div class="checkpoint-meta">
            <span class="checkpoint-label">Último punto guardado</span>
            <span class="checkpoint-title">${escapeHtml(state.checkpoint.topicTitle || 'Continuar estudio')}</span>
          </div>
          <button type="button" class="btn-3d btn-secondary btn-sm" id="btn-resume-checkpoint">
            Continuar
          </button>
        </div>
      ` : ''}

      <div class="subject-strip" role="tablist" aria-label="Materias de Contaduría Pública">
        ${chipsHtml}
      </div>

      <section class="subject-hero" style="--hero-color:${subject.color};--hero-dark:${subject.dark}">
        <div class="subject-hero-info">
          <div class="subject-hero-eyebrow">Contaduría Pública · México</div>
          <h1 class="subject-hero-title">${escapeHtml(subject.title)}</h1>
          <p class="subject-hero-desc">${escapeHtml(subject.description)}</p>
          <p style="margin:8px 0 0;font-size:0.84rem;font-weight:800;opacity:0.95">
            ${topics.length > 0 ? `${completedCount} de ${topics.length} temas completados` : 'Esperando archivo ' + escapeHtml(subject.file)}
          </p>
        </div>
        <div class="subject-hero-actions">
          <button type="button" class="btn-3d btn-hero-white" id="btn-subject-quick-practice">
            Práctica rápida
          </button>
        </div>
      </section>

      ${pathContentHtml}
    `;

    root.querySelectorAll('[data-subject-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSubjectId = btn.dataset.subjectId;
        renderView();
      });
    });

    root.querySelectorAll('[data-open-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const topic = topics.find((t) => t.id === btn.dataset.openTopic);
        if (topic) openTopic(topic);
      });
    });

    const previewBtn = root.querySelector('#btn-open-engine-preview');
    if (previewBtn) {
      previewBtn.addEventListener('click', () => {
        openTopic(normalizeTopic(ENGINE_PREVIEW_TOPIC, ENGINE_PREVIEW_TOPIC.subjectId, 0));
      });
    }

    const quickBtn = root.querySelector('#btn-subject-quick-practice');
    if (quickBtn) {
      quickBtn.addEventListener('click', () => {
        const questions = getAllQuestions(state.activeSubjectId);
        if (questions.length === 0) {
          const fallbackQuestions = getAllQuestions();
          startPracticeSession({
            title: 'Práctica rápida (Vista previa)',
            mode: 'quick',
            questions: fallbackQuestions
          });
        } else {
          startPracticeSession({
            title: `Práctica rápida · ${subject.shortTitle}`,
            mode: 'quick',
            questions: shuffleArray(questions).slice(0, 6)
          });
        }
      });
    }

    const resumeBtn = root.querySelector('#btn-resume-checkpoint');
    if (resumeBtn && state.checkpoint) {
      resumeBtn.addEventListener('click', () => {
        if (state.checkpoint.topicId === ENGINE_PREVIEW_TOPIC.id) {
          openTopic(normalizeTopic(ENGINE_PREVIEW_TOPIC, ENGINE_PREVIEW_TOPIC.subjectId, 0));
          return;
        }
        const mod = state.modules[state.checkpoint.subjectId];
        const topic = mod && mod.topics ? mod.topics.find((t) => t.id === state.checkpoint.topicId) : null;
        if (topic) {
          state.activeSubjectId = state.checkpoint.subjectId;
          openTopic(topic);
        } else {
          showToast('El tema guardado aún no está cargado en data/.', 'error');
        }
      });
    }

    bindGotoNavButtons(root);
  }

  function openTopic(topic) {
    state.activeTopic = topic;
    saveCheckpoint(topic.subjectId, topic.id, topic.titulo);
    renderView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderLessonView(root, topic) {
    const subjectMeta = MODULE_CATALOG.find((m) => m.id === topic.subjectId) || MODULE_CATALOG[0];
    const theory = topic.teoria;
    const visuals = topic.apoyosVisuales || [];
    const example = topic.ejemploResuelto;
    const exercises = topic.ejercicios || [];
    const prog = state.progress[topic.id];

    root.innerHTML = `
      <div class="lesson-back-row">
        <button type="button" class="btn-3d btn-outline btn-sm" id="btn-back-to-path">
          ← Volver a la ruta
        </button>
        <div style="display:flex;gap:8px;align-items:center">
          ${topic.isPreview ? '<span class="pill pill-gold">Vista previa del motor</span>' : ''}
          ${prog && prog.completed ? `<span class="pill pill-green">Completado · ${prog.bestScore || 100}%</span>` : ''}
        </div>
      </div>

      <header class="lesson-header-card">
        <div class="lesson-tag-row">
          <span class="pill pill-blue">${escapeHtml(subjectMeta.title)}</span>
          ${topic.unidad ? `<span class="pill">${escapeHtml(topic.unidad)}</span>` : ''}
        </div>
        <h1 class="section-title" style="font-size:1.65rem">${escapeHtml(topic.titulo)}</h1>
        ${topic.subtitulo ? `<p class="section-subtitle">${escapeHtml(topic.subtitulo)}</p>` : ''}
      </header>

      <!-- 1. Teoría ligera -->
      ${theory ? `
        <section class="lesson-section" aria-label="Teoría ligera">
          <div class="lesson-section-head">
            <span class="step-badge">1</span>
            <h2 class="lesson-section-title">Teoría ligera</h2>
          </div>
          ${theory.introduccion ? `<p>${escapeHtml(theory.introduccion)}</p>` : ''}
          ${theory.parrafos.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          ${theory.puntosClave.length ? `
            <ul class="theory-list">
              ${theory.puntosClave.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>
          ` : ''}
          ${theory.formulas.map((f) => `<div class="formula-box">${escapeHtml(f)}</div>`).join('')}
          ${theory.notaMX ? `<div class="mx-note">${escapeHtml(theory.notaMX)}</div>` : ''}
        </section>
      ` : ''}

      <!-- 2. Apoyos visuales (SVG / img / Cuentas T / Asientos) -->
      ${visuals.length ? `
        <section class="lesson-section" aria-label="Apoyos visuales">
          <div class="lesson-section-head">
            <span class="step-badge gold">2</span>
            <h2 class="lesson-section-title">Apoyos visuales</h2>
          </div>
          <div class="visuals-grid">
            ${visuals.map(renderVisualCard).join('')}
          </div>
        </section>
      ` : ''}

      <!-- 3. Ejemplo resuelto paso a paso (SIEMPRE ANTES de los ejercicios) -->
      ${example ? `
        <section class="lesson-section worked-example-section" aria-label="Ejemplo resuelto paso a paso">
          <div class="lesson-section-head">
            <span class="step-badge green">${visuals.length ? '3' : '2'}</span>
            <div>
              <h2 class="lesson-section-title">${escapeHtml(example.titulo)}</h2>
              <span style="font-size:0.82rem;font-weight:800;color:var(--green-dark)">Revísalo antes de pasar a los ejercicios</span>
            </div>
          </div>
          ${example.enunciado ? `<div class="worked-enunciado">${escapeHtml(example.enunciado)}</div>` : ''}
          ${example.pasos.length ? `
            <div class="worked-steps">
              ${example.pasos.map((step, idx) => `
                <div class="worked-step-card">
                  <span class="worked-step-num">${idx + 1}</span>
                  <div class="worked-step-body">
                    <div class="worked-step-title">${escapeHtml(step.titulo)}</div>
                    ${step.detalle ? `<p style="margin:0">${escapeHtml(step.detalle)}</p>` : ''}
                    ${step.calculo ? `<div class="worked-step-calc">${escapeHtml(step.calculo)}</div>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
          ${example.resultado ? `<div class="worked-result">Resultado: ${escapeHtml(example.resultado)}</div>` : ''}
        </section>
      ` : ''}

      <!-- 4. Mini-Quiz del tema -->
      <section class="quiz-cta-card" aria-label="Mini-quiz del tema">
        <div>
          <span class="pill pill-green" style="margin-bottom:8px">Mini-Quiz · 1 ejercicio a la vez</span>
          <h2 class="lesson-section-title" style="margin-bottom:4px">¿Listo para practicar este tema?</h2>
          <p style="margin:0;color:var(--text-muted);font-weight:600">
            ${exercises.length > 0
              ? `${exercises.length} ejercicios interactivos con retroalimentación inmediata y +${XP_LESSON_BONUS} XP de bono.`
              : 'Este tema aún no tiene ejercicios definidos.'}
          </p>
        </div>
        <button
          type="button"
          class="btn-3d btn-primary"
          id="btn-start-topic-quiz"
          ${exercises.length === 0 ? 'disabled' : ''}
        >
          Comenzar Mini-Quiz
        </button>
      </section>
    `;

    root.querySelector('#btn-back-to-path').addEventListener('click', () => {
      state.activeTopic = null;
      renderView();
    });

    const startQuizBtn = root.querySelector('#btn-start-topic-quiz');
    if (startQuizBtn && exercises.length > 0) {
      startQuizBtn.addEventListener('click', () => {
        startPracticeSession({
          title: topic.titulo,
          mode: 'topic',
          topicId: topic.id,
          questions: exercises
        });
      });
    }
  }

  function renderQuickPracticeHub(root) {
    const totalQuestions = getAllQuestions().length;
    const loadedTopics = getLoadedTopicCount();

    root.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Práctica rápida</h1>
          <p class="section-subtitle">Sesiones ágiles de 1 ejercicio a la vez con barra de progreso y retroalimentación instantánea.</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
          <div>
            <span class="pill pill-green" style="margin-bottom:8px">Mezcla general</span>
            <h2 style="margin:0 0 6px;font-size:1.25rem;font-weight:900;color:var(--text-strong)">Sesión relámpago</h2>
            <p style="margin:0;color:var(--text-muted);font-weight:600">
              ${loadedTopics > 0
                ? `${totalQuestions} preguntas disponibles entre los módulos cargados.`
                : 'Usando la batería de demostración mientras se conectan los archivos de data/.'}
            </p>
          </div>
          <button type="button" class="btn-3d btn-primary" id="btn-start-global-quick">
            Iniciar práctica
          </button>
        </div>
      </div>

      <div class="card">
        <h2 style="font-size:1.08rem;font-weight:900;margin-bottom:12px">Practicar por materia</h2>
        <div class="module-status-list">
          ${MODULE_CATALOG.map((m) => {
            const mod = state.modules[m.id] || { topics: [] };
            const qCount = mod.topics.reduce((acc, t) => acc + t.ejercicios.length, 0);
            return `
              <div class="module-status-row">
                <div>
                  <div style="font-weight:800;color:var(--text-strong)">${escapeHtml(m.title)}</div>
                  <div style="font-size:0.8rem;color:var(--text-muted);font-weight:700">
                    ${qCount > 0 ? `${qCount} ejercicios listos` : `Pendiente (${m.file})`}
                  </div>
                </div>
                <button
                  type="button"
                  class="btn-3d btn-outline btn-sm"
                  data-quick-subject="${escapeHtml(m.id)}"
                  ${qCount === 0 ? 'disabled' : ''}
                >
                  Practicar
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    root.querySelector('#btn-start-global-quick').addEventListener('click', () => {
      const qs = shuffleArray(getAllQuestions()).slice(0, 8);
      startPracticeSession({
        title: 'Sesión relámpago',
        mode: 'quick',
        questions: qs
      });
    });

    root.querySelectorAll('[data-quick-subject]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subjectId = btn.dataset.quickSubject;
        const meta = MODULE_CATALOG.find((m) => m.id === subjectId);
        const qs = shuffleArray(getAllQuestions(subjectId)).slice(0, 8);
        if (qs.length > 0) {
          startPracticeSession({
            title: `Práctica · ${meta ? meta.shortTitle : ''}`,
            mode: 'quick',
            questions: qs
          });
        }
      });
    });
  }

  function renderErrorsView(root) {
    const errors = state.errors;

    root.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Práctica focalizada de errores</h1>
          <p class="section-subtitle">Refuerza exactamente las preguntas que fallaste hasta dominarlas.</p>
        </div>
        ${errors.length > 0 ? `
          <button type="button" class="btn-3d btn-danger" id="btn-practice-errors">
            Practicar ${errors.length} ${errors.length === 1 ? 'error' : 'errores'}
          </button>
        ` : ''}
      </div>

      ${errors.length === 0 ? `
        <div class="card" style="text-align:center;padding:34px 22px">
          <div style="font-size:2.4rem;margin-bottom:8px" aria-hidden="true">✓</div>
          <h2 style="margin:0 0 6px;font-size:1.25rem;font-weight:900;color:var(--green-dark)">¡Sin errores pendientes!</h2>
          <p style="margin:0 0 18px;color:var(--text-muted);font-weight:600">
            Cada vez que falles un ejercicio en un mini-quiz o práctica rápida, aparecerá aquí automáticamente para repasarlo.
          </p>
          <button type="button" class="btn-3d btn-primary" data-goto-nav="ruta">
            Ir a la ruta de estudio
          </button>
        </div>
      ` : `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px;flex-wrap:wrap">
            <span class="pill pill-red">${errors.length} pendientes de dominar</span>
            <button type="button" class="btn-3d btn-outline btn-sm" id="btn-clear-all-errors">
              Limpiar lista
            </button>
          </div>
          <div class="error-list">
            ${errors.map((err) => {
              const meta = MODULE_CATALOG.find((m) => m.id === err.subjectId);
              return `
                <article class="error-item">
                  <div style="flex:1;min-width:220px">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
                      <span class="pill">${escapeHtml(meta ? meta.shortTitle : err.subjectId)}</span>
                      <span class="pill pill-red">${err.fallos || 1} ${(err.fallos || 1) === 1 ? 'fallo' : 'fallos'}</span>
                    </div>
                    <div style="font-weight:800;color:var(--text-strong);margin-bottom:4px">
                      ${escapeHtml(err.question ? err.question.pregunta : '')}
                    </div>
                    <div style="font-size:0.84rem;color:var(--text-muted);font-weight:700">
                      Tema: ${escapeHtml(err.topicTitle || err.topicId)}
                    </div>
                  </div>
                  <button type="button" class="btn-3d btn-outline btn-sm" data-dismiss-error="${escapeHtml(err.uid)}">
                    Quitar
                  </button>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      `}
    `;

    const practiceErrBtn = root.querySelector('#btn-practice-errors');
    if (practiceErrBtn) {
      practiceErrBtn.addEventListener('click', () => {
        const qs = state.errors.map((e) => e.question).filter(Boolean);
        startPracticeSession({
          title: 'Práctica focalizada de errores',
          mode: 'errors',
          questions: qs
        });
      });
    }

    const clearBtn = root.querySelector('#btn-clear-all-errors');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.errors = [];
        persistErrors();
        renderView();
        showToast('Lista de errores limpiada.', 'success');
      });
    }

    root.querySelectorAll('[data-dismiss-error]').forEach((btn) => {
      btn.addEventListener('click', () => {
        resolveError(btn.dataset.dismissError);
        renderView();
      });
    });

    bindGotoNavButtons(root);
  }

  function renderSettingsView(root) {
    const goalsMeta = [
      { xp: 20, label: 'Relajado', time: '5 min / día' },
      { xp: 50, label: 'Constante', time: '10 min / día' },
      { xp: 100, label: 'Intensivo', time: '20 min / día' }
    ];

    root.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Ajustes de ContaStudy</h1>
          <p class="section-subtitle">Personaliza tu meta diaria, vidas opcionales, modo lectura y respaldo local aislado.</p>
        </div>
      </div>

      <div class="settings-stack">
        <!-- Meta diaria -->
        <section class="card">
          <h2 style="font-size:1.12rem;font-weight:900;margin-bottom:4px">Meta diaria de XP</h2>
          <p style="margin:0;color:var(--text-muted);font-weight:600;font-size:0.92rem">
            Elige cuántos XP deseas acumular cada día para mantener tu racha.
          </p>
          <div class="goal-grid" role="radiogroup" aria-label="Meta diaria de XP">
            ${goalsMeta.map((g) => `
              <button
                type="button"
                class="goal-option ${state.dailyGoal === g.xp ? 'selected' : ''}"
                data-set-goal="${g.xp}"
                aria-pressed="${state.dailyGoal === g.xp}"
              >
                <span class="goal-xp">${g.xp} XP</span>
                <span class="goal-desc">${g.label} · ${g.time}</span>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- Corazones opcionales & Modo Lectura -->
        <section class="card" style="display:flex;flex-direction:column;gap:18px">
          <div class="setting-row">
            <div>
              <h2 style="font-size:1.06rem;font-weight:900;margin-bottom:3px">Corazones opcionales (5 vidas)</h2>
              <p style="margin:0;color:var(--text-muted);font-weight:600;font-size:0.9rem">
                Desactivados por defecto para estudiar sin presión. Actívalos si deseas limitar errores a 5 vidas por sesión.
              </p>
            </div>
            <label class="switch" aria-label="Activar corazones opcionales">
              <input type="checkbox" id="toggle-hearts" ${state.heartsEnabled ? 'checked' : ''}>
              <span class="switch-slider"></span>
            </label>
          </div>

          <hr style="border:0;border-top:2px solid var(--border);margin:0">

          <div class="setting-row">
            <div>
              <h2 style="font-size:1.06rem;font-weight:900;margin-bottom:3px">Modo lectura</h2>
              <p style="margin:0;color:var(--text-muted);font-weight:600;font-size:0.9rem">
                Aumenta la legibilidad y reduce distracciones visuales al estudiar teoría y ejemplos resueltos.
              </p>
            </div>
            <label class="switch" aria-label="Activar modo lectura">
              <input type="checkbox" id="toggle-reading-settings" ${state.readingMode ? 'checked' : ''}>
              <span class="switch-slider"></span>
            </label>
          </div>
        </section>

        <!-- Estado de los 6 módulos en data/ -->
        <section class="card">
          <h2 style="font-size:1.12rem;font-weight:900;margin-bottom:4px">Módulos de contenido (data/)</h2>
          <p style="margin:0;color:var(--text-muted);font-weight:600;font-size:0.9rem">
            El motor detecta automáticamente los 6 módulos de Contaduría Pública (México).
          </p>
          <div class="module-status-list">
            ${MODULE_CATALOG.map((m) => {
              const st = state.moduleStatus[m.id] || { loaded: false, count: 0 };
              const hasContent = st.count > 0;
              return `
                <div class="module-status-row">
                  <div>
                    <div style="font-weight:800;color:var(--text-strong)">${escapeHtml(m.title)}</div>
                    <div style="font-size:0.78rem;color:var(--text-muted);font-family:monospace">${escapeHtml(m.file)}</div>
                  </div>
                  <span class="pill ${hasContent ? 'pill-green' : ''}">
                    ${hasContent ? `${st.count} temas` : 'Pendiente'}
                  </span>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Respaldo y Restauración JSON -->
        <section class="card">
          <h2 style="font-size:1.12rem;font-weight:900;margin-bottom:4px">Respaldo y restauración JSON</h2>
          <p style="margin:0;color:var(--text-muted);font-weight:600;font-size:0.9rem">
            Exporta todo tu progreso de ContaStudy (XP, racha, temas, errores y preferencias) o restaura un archivo previo.
          </p>
          <div class="backup-actions">
            <button type="button" class="btn-3d btn-secondary" id="btn-export-json">
              Exportar respaldo JSON
            </button>
            <button type="button" class="btn-3d btn-outline" id="btn-import-json">
              Restaurar desde JSON
            </button>
            <button type="button" class="btn-3d btn-danger" id="btn-reset-progress">
              Reiniciar progreso
            </button>
          </div>
        </section>
      </div>
    `;

    root.querySelectorAll('[data-set-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.setGoal);
        if (ALLOWED_GOALS.includes(val)) {
          state.dailyGoal = val;
          persistGoal();
          renderView();
          showToast(`Meta diaria actualizada a ${val} XP.`, 'success');
        }
      });
    });

    root.querySelector('#toggle-hearts').addEventListener('change', (e) => {
      state.heartsEnabled = Boolean(e.target.checked);
      persistHearts();
      updateHud();
      showToast(state.heartsEnabled ? 'Corazones activados (5 vidas).' : 'Corazones desactivados.', 'success');
    });

    root.querySelector('#toggle-reading-settings').addEventListener('change', (e) => {
      state.readingMode = Boolean(e.target.checked);
      persistReadingMode();
      applyReadingMode();
      showToast(state.readingMode ? 'Modo lectura activado.' : 'Modo lectura desactivado.');
    });

    root.querySelector('#btn-export-json').addEventListener('click', exportBackupJSON);
    root.querySelector('#btn-import-json').addEventListener('click', () => {
      const input = document.getElementById('import-json-input');
      if (input) {
        input.value = '';
        input.click();
      }
    });

    const resetBtn = root.querySelector('#btn-reset-progress');
    let resetArmed = false;
    resetBtn.addEventListener('click', () => {
      if (!resetArmed) {
        resetArmed = true;
        resetBtn.textContent = 'Confirmar reinicio';
        showToast('Pulsa de nuevo para confirmar el reinicio de ContaStudy.');
        setTimeout(() => {
          resetArmed = false;
          if (document.body.contains(resetBtn)) resetBtn.textContent = 'Reiniciar progreso';
        }, 4500);
        return;
      }
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
      const fresh = loadInitialState();
      Object.assign(state, {
        xp: fresh.xp,
        streak: fresh.streak,
        dailyGoal: fresh.dailyGoal,
        heartsEnabled: fresh.heartsEnabled,
        readingMode: fresh.readingMode,
        progress: fresh.progress,
        errors: fresh.errors,
        checkpoint: fresh.checkpoint
      });
      renderView();
      showToast('Progreso de ContaStudy reiniciado.', 'success');
    });
  }

  function bindGotoNavButtons(container) {
    container.querySelectorAll('[data-goto-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTopic = null;
        state.activeNav = btn.dataset.gotoNav;
        renderView();
      });
    });
  }

  /* =========================================================
     9. Backup & Restore JSON (Strictly Scoped to ContaStudy)
     ========================================================= */
  function exportBackupJSON() {
    const payload = {
      app: APP_ID,
      version: APP_VERSION,
      exportedAt: new Date().toISOString(),
      data: {
        [STORAGE_KEYS.PROGRESO]: state.progress,
        [STORAGE_KEYS.ERRORES]: state.errors,
        [STORAGE_KEYS.CHECKPOINT]: state.checkpoint,
        [STORAGE_KEYS.RACHA]: state.streak,
        [STORAGE_KEYS.XP]: state.xp,
        [STORAGE_KEYS.META_DIARIA]: state.dailyGoal,
        [STORAGE_KEYS.VIDAS_ACTIVAS]: state.heartsEnabled,
        [STORAGE_KEYS.MODO_LECTURA]: state.readingMode
      }
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contastudy-respaldo-${getTodayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Respaldo JSON descargado.', 'success');
  }

  function handleImportJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || parsed.app !== APP_ID || !parsed.data || typeof parsed.data !== 'object') {
          showToast('Archivo inválido: debe ser un respaldo de ContaStudy.', 'error');
          return;
        }
        const allowedKeys = new Set(Object.values(STORAGE_KEYS));
        Object.entries(parsed.data).forEach(([key, val]) => {
          if (allowedKeys.has(key)) {
            writeJSON(key, val);
          }
        });
        const reloaded = loadInitialState();
        Object.assign(state, {
          xp: reloaded.xp,
          streak: reloaded.streak,
          dailyGoal: reloaded.dailyGoal,
          heartsEnabled: reloaded.heartsEnabled,
          readingMode: reloaded.readingMode,
          progress: reloaded.progress,
          errors: reloaded.errors,
          checkpoint: reloaded.checkpoint
        });
        renderView();
        showToast('Respaldo de ContaStudy restaurado correctamente.', 'success');
      } catch {
        showToast('No se pudo leer el archivo JSON.', 'error');
      }
    };
    reader.readAsText(file);
  }

  /* =========================================================
     10. Practice Session Engine (1 ejercicio a la vez)
     ========================================================= */
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startPracticeSession({ title, mode, topicId = null, questions }) {
    if (!Array.isArray(questions) || questions.length === 0) {
      showToast('No hay ejercicios disponibles todavía.', 'error');
      return;
    }

    state.practice = {
      title,
      mode,
      topicId,
      questions: questions.slice(),
      index: 0,
      selectedChoice: null,
      numericValue: '',
      checked: false,
      isCorrect: false,
      showHint: false,
      correctCount: 0,
      xpEarned: 0,
      hearts: MAX_HEARTS,
      finished: false,
      outOfHearts: false
    };

    const overlay = document.getElementById('practice-overlay');
    if (overlay) overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderPracticeStep();
  }

  function closePracticeSession() {
    state.practice = null;
    const overlay = document.getElementById('practice-overlay');
    if (overlay) overlay.classList.add('hidden');
    document.body.style.overflow = '';
    renderView();
  }

  function renderPracticeStep() {
    const session = state.practice;
    if (!session) return;

    const progressFill = document.getElementById('practice-progress-fill');
    const progressTrack = document.getElementById('practice-progress-track');
    const counter = document.getElementById('practice-counter');
    const heartsEl = document.getElementById('practice-hearts');
    const heartsVal = document.getElementById('practice-hearts-val');
    const stage = document.getElementById('practice-stage');
    const banner = document.getElementById('practice-banner');

    const total = session.questions.length;
    const completed = session.finished ? total : session.index + (session.checked ? 1 : 0);
    const pct = Math.round((completed / total) * 100);

    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(pct));
    if (counter) counter.textContent = session.finished ? `${total} / ${total}` : `${session.index + 1} / ${total}`;

    if (heartsEl && heartsVal) {
      heartsEl.classList.toggle('hidden', !state.heartsEnabled);
      heartsVal.textContent = String(session.hearts);
    }

    if (session.outOfHearts) {
      banner.className = 'practice-banner';
      banner.innerHTML = '';
      stage.innerHTML = `
        <div class="summary-card">
          <span class="pill pill-red" style="margin-bottom:10px">Sin corazones</span>
          <h2 style="font-size:1.55rem;font-weight:900;margin-bottom:8px">Te quedaste sin vidas en esta sesión</h2>
          <p style="color:var(--text-muted);font-weight:600;margin-bottom:20px">
            Puedes repasar tus errores, desactivar el modo corazones en Ajustes o volver a intentarlo.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
            <button type="button" class="btn-3d btn-primary" id="btn-retry-session">Reintentar</button>
            <button type="button" class="btn-3d btn-outline" id="btn-disable-hearts-now">Seguir sin corazones</button>
            <button type="button" class="btn-3d btn-outline" id="btn-exit-out-hearts">Salir</button>
          </div>
        </div>
      `;
      stage.querySelector('#btn-retry-session').addEventListener('click', () => {
        startPracticeSession({
          title: session.title,
          mode: session.mode,
          topicId: session.topicId,
          questions: session.questions
        });
      });
      stage.querySelector('#btn-disable-hearts-now').addEventListener('click', () => {
        state.heartsEnabled = false;
        persistHearts();
        session.outOfHearts = false;
        session.hearts = MAX_HEARTS;
        renderPracticeStep();
      });
      stage.querySelector('#btn-exit-out-hearts').addEventListener('click', closePracticeSession);
      return;
    }

    if (session.finished) {
      const accuracy = Math.round((session.correctCount / total) * 100);
      banner.className = 'practice-banner';
      banner.innerHTML = `
        <div class="practice-banner-inner" style="justify-content:flex-end">
          <button type="button" class="btn-3d btn-primary" id="btn-finish-session">Continuar</button>
        </div>
      `;
      stage.innerHTML = `
        <div class="summary-card">
          <span class="pill pill-gold" style="margin-bottom:10px">¡Sesión completada!</span>
          <h2 style="font-size:1.65rem;font-weight:900;margin-bottom:6px;color:var(--text-strong)">${escapeHtml(session.title)}</h2>
          <p style="margin:0;color:var(--text-muted);font-weight:600">
            ${accuracy >= 80 ? '¡Excelente dominio contable! Sigue así.' : 'Buen avance. Revisa tus errores para reforzar.'}
          </p>
          <div class="summary-stats-grid">
            <div class="summary-stat">
              <div class="summary-stat-val" style="color:var(--gold-text)">+${session.xpEarned}</div>
              <div class="summary-stat-label">XP Ganados</div>
            </div>
            <div class="summary-stat">
              <div class="summary-stat-val" style="color:var(--green-dark)">${accuracy}%</div>
              <div class="summary-stat-label">Precisión</div>
            </div>
            <div class="summary-stat">
              <div class="summary-stat-val" style="color:var(--orange)">${state.streak.count}</div>
              <div class="summary-stat-label">Días Racha</div>
            </div>
          </div>
          ${state.errors.length > 0 ? `
            <button type="button" class="btn-3d btn-outline" id="btn-summary-errors">
              Repasar ${state.errors.length} ${state.errors.length === 1 ? 'error' : 'errores'}
            </button>
          ` : ''}
        </div>
      `;
      banner.querySelector('#btn-finish-session').addEventListener('click', closePracticeSession);
      const errBtn = stage.querySelector('#btn-summary-errors');
      if (errBtn) {
        errBtn.addEventListener('click', () => {
          closePracticeSession();
          state.activeTopic = null;
          state.activeNav = 'errores';
          renderView();
        });
      }
      return;
    }

    const q = session.questions[session.index];
    const typeLabel =
      q.tipo === 'verdadero_falso'
        ? 'Verdadero o Falso'
        : q.tipo === 'numerico'
          ? 'Cálculo numérico'
          : 'Opción múltiple';

    let answerHtml = '';
    if (q.tipo === 'numerico') {
      answerHtml = `
        <div class="numeric-input-wrap">
          ${q.prefijo ? `<span style="font-size:1.25rem;font-weight:900;color:var(--text-muted)">${escapeHtml(q.prefijo)}</span>` : ''}
          <input
            type="text"
            inputmode="decimal"
            class="numeric-input"
            id="practice-numeric-input"
            placeholder="Escribe tu respuesta numérica..."
            value="${escapeHtml(session.numericValue)}"
            ${session.checked ? 'disabled' : ''}
            autocomplete="off"
          >
          ${q.unidad ? `<span style="font-size:0.95rem;font-weight:800;color:var(--text-muted)">${escapeHtml(q.unidad)}</span>` : ''}
        </div>
      `;
    } else {
      answerHtml = `
        <div class="options-list" role="radiogroup" aria-label="Opciones de respuesta">
          ${q.opciones.map((opt, idx) => {
            const isSelected = session.selectedChoice === idx;
            let stateCls = '';
            if (session.checked) {
              if (idx === q.indiceCorrecto) stateCls = 'correct';
              else if (isSelected && !session.isCorrect) stateCls = 'incorrect';
            } else if (isSelected) {
              stateCls = 'selected';
            }
            return `
              <button
                type="button"
                class="option-card ${stateCls}"
                data-option-idx="${idx}"
                ${session.checked ? 'disabled' : ''}
              >
                <span class="option-key">${idx + 1}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    stage.innerHTML = `
      <div class="question-meta">
        <span class="pill pill-blue">${escapeHtml(typeLabel)}</span>
        ${q.topicTitle ? `<span class="pill">${escapeHtml(q.topicTitle)}</span>` : ''}
      </div>
      <h2 class="question-prompt">${escapeHtml(q.pregunta)}</h2>
      ${q.visual ? `<div style="margin-bottom:16px">${renderVisualCard(q.visual)}</div>` : ''}
      ${answerHtml}
      ${q.pista && !session.checked ? `
        <div style="margin-top:14px">
          ${session.showHint
            ? `<div class="hint-box">Pista: ${escapeHtml(q.pista)}</div>`
            : `<button type="button" class="btn-3d btn-outline btn-sm" id="btn-show-hint">Ver pista</button>`}
        </div>
      ` : ''}
    `;

    // Bind choice or numeric handlers
    if (q.tipo === 'numerico') {
      const numInput = stage.querySelector('#practice-numeric-input');
      if (numInput && !session.checked) {
        numInput.focus();
        numInput.addEventListener('input', (e) => {
          session.numericValue = e.target.value;
          updatePracticeBanner();
        });
      }
    } else {
      stage.querySelectorAll('[data-option-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (session.checked) return;
          session.selectedChoice = Number(btn.dataset.optionIdx);
          renderPracticeStep();
        });
      });
    }

    const hintBtn = stage.querySelector('#btn-show-hint');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        session.showHint = true;
        renderPracticeStep();
      });
    }

    updatePracticeBanner();
  }

  function updatePracticeBanner() {
    const session = state.practice;
    const banner = document.getElementById('practice-banner');
    if (!session || !banner || session.finished || session.outOfHearts) return;

    const q = session.questions[session.index];
    const hasAnswer =
      q.tipo === 'numerico'
        ? session.numericValue.trim().length > 0
        : session.selectedChoice !== null;

    if (!session.checked) {
      banner.className = 'practice-banner';
      banner.innerHTML = `
        <div class="practice-banner-inner">
          <button type="button" class="btn-3d btn-outline" id="btn-skip-question">Saltar</button>
          <button type="button" class="btn-3d btn-primary" id="btn-check-answer" ${hasAnswer ? '' : 'disabled'}>
            Comprobar
          </button>
        </div>
      `;
      banner.querySelector('#btn-skip-question').addEventListener('click', () => checkCurrentAnswer(true));
      banner.querySelector('#btn-check-answer').addEventListener('click', () => checkCurrentAnswer(false));
      return;
    }

    const correctDisplay =
      q.tipo === 'numerico'
        ? `${q.prefijo || ''}${q.respuestaCorrecta}${q.unidad ? ' ' + q.unidad : ''}`
        : q.opciones[q.indiceCorrecto];

    banner.className = `practice-banner ${session.isCorrect ? 'state-correct' : 'state-incorrect'}`;
    banner.innerHTML = `
      <div class="practice-banner-inner">
        <div class="feedback-content">
          <div class="feedback-icon" aria-hidden="true">
            ${session.isCorrect
              ? '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
              : '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'}
          </div>
          <div>
            <div class="feedback-title">
              ${session.isCorrect ? `¡Correcto! +${XP_PER_CORRECT} XP` : `Respuesta correcta: ${escapeHtml(correctDisplay)}`}
            </div>
            ${q.explicacion ? `<p class="feedback-detail">${escapeHtml(q.explicacion)}</p>` : ''}
          </div>
        </div>
        <button type="button" class="btn-3d ${session.isCorrect ? 'btn-primary' : 'btn-danger'}" id="btn-next-question">
          ${session.index + 1 < session.questions.length ? 'Continuar' : 'Ver resumen'}
        </button>
      </div>
    `;
    banner.querySelector('#btn-next-question').addEventListener('click', advancePracticeQuestion);
  }

  function checkCurrentAnswer(skipped = false) {
    const session = state.practice;
    if (!session || session.checked) return;

    const q = session.questions[session.index];
    let isCorrect = false;

    if (!skipped) {
      if (q.tipo === 'numerico') {
        const userNum = parseNumericAnswer(session.numericValue);
        const expected = parseNumericAnswer(q.respuestaCorrecta);
        isCorrect = !Number.isNaN(userNum) && !Number.isNaN(expected) && Math.abs(userNum - expected) <= (q.tolerancia || 0.01);
      } else {
        isCorrect = session.selectedChoice === q.indiceCorrecto;
      }
    }

    session.checked = true;
    session.isCorrect = isCorrect;

    if (isCorrect) {
      session.correctCount += 1;
      session.xpEarned += XP_PER_CORRECT;
      awardXp(XP_PER_CORRECT);
      if (session.mode === 'errors') {
        resolveError(q.uid);
      }
    } else {
      recordError(q);
      if (state.heartsEnabled) {
        session.hearts = Math.max(0, session.hearts - 1);
      }
    }

    renderPracticeStep();
  }

  function advancePracticeQuestion() {
    const session = state.practice;
    if (!session) return;

    if (state.heartsEnabled && session.hearts <= 0) {
      session.outOfHearts = true;
      renderPracticeStep();
      return;
    }

    if (session.index + 1 < session.questions.length) {
      session.index += 1;
      session.selectedChoice = null;
      session.numericValue = '';
      session.checked = false;
      session.isCorrect = false;
      session.showHint = false;
      renderPracticeStep();
      return;
    }

    // Complete session
    session.finished = true;
    const accuracy = Math.round((session.correctCount / session.questions.length) * 100);
    if (session.mode === 'topic' && session.topicId) {
      const prev = state.progress[session.topicId] || {};
      state.progress[session.topicId] = {
        completed: true,
        bestScore: Math.max(prev.bestScore || 0, accuracy),
        attempts: (prev.attempts || 0) + 1,
        lastCompletedAt: new Date().toISOString()
      };
      persistProgress();
      session.xpEarned += XP_LESSON_BONUS;
      awardXp(XP_LESSON_BONUS);
    }
    renderPracticeStep();
  }

  /* =========================================================
     11. Global Event Listeners & Bootstrap
     ========================================================= */
  function bindShellEvents() {
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTopic = null;
        state.activeNav = btn.dataset.nav;
        renderView();
      });
    });

    const brandBtn = document.getElementById('btn-brand-home');
    if (brandBtn) {
      brandBtn.addEventListener('click', () => {
        state.activeTopic = null;
        state.activeNav = 'ruta';
        renderView();
      });
    }

    const readingBtn = document.getElementById('btn-reading-mode');
    if (readingBtn) {
      readingBtn.addEventListener('click', () => {
        state.readingMode = !state.readingMode;
        persistReadingMode();
        applyReadingMode();
        showToast(state.readingMode ? 'Modo lectura activado.' : 'Modo lectura desactivado.');
      });
    }

    const headerSettingsBtn = document.getElementById('btn-header-settings');
    if (headerSettingsBtn) {
      headerSettingsBtn.addEventListener('click', () => {
        state.activeTopic = null;
        state.activeNav = 'ajustes';
        renderView();
      });
    }

    const hudXpBtn = document.getElementById('hud-xp');
    if (hudXpBtn) {
      hudXpBtn.addEventListener('click', () => {
        state.activeTopic = null;
        state.activeNav = 'ajustes';
        renderView();
      });
    }

    const closePracticeBtn = document.getElementById('btn-practice-close');
    if (closePracticeBtn) {
      closePracticeBtn.addEventListener('click', closePracticeSession);
    }

    const importInput = document.getElementById('import-json-input');
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        handleImportJSON(file);
      });
    }

    // Keyboard support during practice sessions
    document.addEventListener('keydown', (e) => {
      const session = state.practice;
      if (!session) return;

      if (e.key === 'Escape') {
        closePracticeSession();
        return;
      }

      if (session.finished || session.outOfHearts) return;

      const q = session.questions[session.index];
      if (!session.checked && q.tipo !== 'numerico') {
        const num = Number(e.key);
        if (num >= 1 && num <= q.opciones.length) {
          session.selectedChoice = num - 1;
          renderPracticeStep();
          return;
        }
      }

      if (e.key === 'Enter') {
        if (!session.checked) {
          const canCheck = q.tipo === 'numerico'
            ? session.numericValue.trim().length > 0
            : session.selectedChoice !== null;
          if (canCheck) checkCurrentAnswer(false);
        } else {
          advancePracticeQuestion();
        }
      }
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent fallback if SW registration is unavailable
      });
    }
  }

  async function init() {
    bindShellEvents();
    applyReadingMode();
    await loadAllDataModules();
    renderView();
    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
