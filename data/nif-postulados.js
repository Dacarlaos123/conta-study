'use strict';

(() => {
  const MODULE = {
    id: 'nif-postulados',
    titulo: 'NIF y Postulados Básicos',
    descripcion: 'Estructura de las Normas de Información Financiera (CINIF / NIF A-1) y los 8 postulados básicos aplicados con casos prácticos en México.',
    temas: [
      /* =======================================================
         TEMA 1: ESTRUCTURA DE LAS NIF
         ======================================================= */
      {
        id: 'nif-estructura',
        unidad: 'Unidad 1 · Marco normativo mexicano',
        titulo: 'Estructura de las NIF y Marco Conceptual',
        subtitulo: 'El CINIF, las 5 series normativas (A, B, C, D y E), INIF/ONIF y regla de supletoriedad.',
        imagenOpcional: { ruta: 'img/nif-estructura.png', alt: 'Pirámide de estructura de las NIF del CINIF' },
        teoria: {
          introduccion: 'Las Normas de Información Financiera (NIF) son emitidas en México por el CINIF (Consejo Mexicano de Normas de Información Financiera) y regulan cómo se elabora y presenta información financiera útil para la toma de decisiones.',
          parrafos: [
            'A partir de la convergencia vigente (NIF A-1, Marco Conceptual de las NIF), los antiguos ocho apartados de la Serie A (A-1 a A-8) se integraron en una sola NIF A-1 dividida en capítulos (del 10 al 90), abarcando desde los postulados básicos hasta la supletoriedad.',
            'Las NIF se organizan en cinco series: Serie A (Marco Conceptual), Serie B (Normas aplicables a los estados financieros en su conjunto), Serie C (Conceptos específicos de los estados financieros, como C-4 Inventarios o C-6 Propiedades), Serie D (Problemas de determinación de resultados, como D-3 Beneficios a empleados o D-5 Arrendamientos) y Serie E (Actividades especializadas, como agricultura y donatarias).'
          ],
          puntosClave: [
            'Emisor oficial en México: CINIF (organismo independiente creado en 2002; emite NIF desde 2006).',
            'Documentos complementarios: INIF (Interpretaciones obligatorias), ONIF (Orientaciones no obligatorias) y Mejoras a las NIF.',
            'Jerarquía de lectura: primero Marco Conceptual (NIF A-1) y luego las NIF particulares (Series B, C, D y E).',
            'Supletoriedad (Cap. 90 de NIF A-1): si no existe NIF mexicana para una operación, se aplican en primer lugar las NIIF/IFRS emitidas por el IASB.'
          ],
          formulas: [
            'NIF = Marco Conceptual (NIF A-1) + NIF Particulares (Series B, C, D, E) + INIF + ONIF',
            'Supletoriedad en México: 1.º NIIF (IFRS) → 2.º US GAAP u otro esquema reconocido'
          ],
          notaMX: 'Enfoque México: la NIF A-1 vigente sustituyó a las anteriores NIF A-1 a A-8 desde el 1 de enero de 2023 para alinear el Marco Conceptual mexicano con las IFRS.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Arquitectura de las 5 Series de las NIF (CINIF)',
            descripcion: 'Mapa jerárquico desde el Marco Conceptual hasta las normas por industria especializada.',
            contenido: `<svg viewBox="0 0 560 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitectura de las 5 series de las NIF en México">
              <rect x="6" y="6" width="548" height="233" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">ESTRUCTURA DE LAS NIF (CINIF · MÉXICO)</text>

              <!-- Serie A -->
              <rect x="70" y="46" width="420" height="44" rx="12" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2.5"/>
              <text x="280" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#682B99">SERIE A · NIF A-1 MARCO CONCEPTUAL</text>
              <text x="280" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#8C48BF">Postulados básicos · Necesidades · Características · Valuación · Supletoriedad</text>

              <!-- Series B, C, D, E -->
              <rect x="20" y="106" width="122" height="84" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="81" y="128" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#0D5E87">SERIE B</text>
              <text x="81" y="147" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Estados financieros</text>
              <text x="81" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">en su conjunto</text>
              <text x="81" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#1899D6">B-2, B-3, B-4, B-6</text>

              <rect x="152" y="106" width="122" height="84" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="213" y="128" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#2B6500">SERIE C</text>
              <text x="213" y="147" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Conceptos</text>
              <text x="213" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">específicos</text>
              <text x="213" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#46A302">C-1, C-3, C-4, C-6</text>

              <rect x="284" y="106" width="122" height="84" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="345" y="128" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#7C5000">SERIE D</text>
              <text x="345" y="147" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Determinación</text>
              <text x="345" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">de resultados</text>
              <text x="345" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#9E6800">D-1, D-3, D-4, D-5</text>

              <rect x="416" y="106" width="124" height="84" rx="12" fill="#FFF1DB" stroke="#FF9600" stroke-width="2"/>
              <text x="478" y="128" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#B86B00">SERIE E</text>
              <text x="478" y="147" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Actividades</text>
              <text x="478" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">especializadas</text>
              <text x="478" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#CC7800">E-1 Agro · E-2 Donat.</text>

              <!-- Base INIF / ONIF / Supletoriedad -->
              <rect x="20" y="202" width="520" height="26" rx="8" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="1.5"/>
              <text x="280" y="219" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#3C3C3C">Complemento: INIF (obligatorias) · ONIF (guías) · Supletoriedad → NIIF / IFRS</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Ruta de consulta normativa en un despacho mexicano',
          enunciado: 'Una empresa manufacturera mexicana necesita saber qué norma aplicar para: (a) presentar su Balance General, (b) valuar su inventario de materia prima, (c) reconocer un contrato de arrendamiento de bodega y (d) una operación financiera sin NIF mexicana específica.',
          pasos: [
            {
              titulo: 'Identificar la norma de presentación global (Serie B)',
              detalle: 'Para la estructura del Balance General (Estado de Situación Financiera) se acude a la Serie B.',
              calculo: '(a) Balance General → Serie B: NIF B-6'
            },
            {
              titulo: 'Ubicar la partida específica (Serie C) y el resultado complejo (Serie D)',
              detalle: 'Los inventarios son un rubro específico del balance (Serie C), mientras que el reconocimiento de contratos de arrendamiento impacta resultados y activos por derecho de uso (Serie D).',
              calculo: '(b) Inventarios → Serie C: NIF C-4  |  (c) Arrendamientos → Serie D: NIF D-5'
            },
            {
              titulo: 'Aplicar la regla de supletoriedad (NIF A-1 Cap. 90)',
              detalle: 'Ante la ausencia de norma mexicana particular, el contador aplica supletoriamente las Normas Internacionales de Información Financiera (NIIF / IFRS) revelándolo en notas.',
              calculo: '(d) Sin NIF particular → Supletoriedad obligatoria con IFRS (IASB) + revelación en notas'
            }
          ],
          resultado: 'Cada caso se ubica con precisión: NIF B-6, NIF C-4, NIF D-5 y supletoriedad con IFRS.'
        },
        ejercicios: [
          {
            id: 'nif-est-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué organismo independiente es el responsable de emitir las Normas de Información Financiera (NIF) en México?',
            opciones: [
              'El Servicio de Administración Tributaria (SAT)',
              'El Consejo Mexicano de Normas de Información Financiera (CINIF)',
              'La Secretaría de Economía',
              'El Banco de México (Banxico)'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: No es una autoridad fiscal ni monetaria del gobierno, sino un consejo técnico independiente.',
              'Pista 2: Sus siglas son CINIF.'
            ],
            pista: 'Nivel 1: Es un organismo técnico normativo independiente, no el SAT. → Nivel 2: CINIF.',
            explicacion: 'El CINIF es el organismo independiente encargado de investigar, desarrollar y emitir las NIF en México.'
          },
          {
            id: 'nif-est-q2',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué serie de las NIF contiene las normas aplicables a conceptos específicos de los estados financieros como Efectivo (C-1), Inventarios (C-4) y Propiedades, Planta y Equipo (C-6)?',
            opciones: [
              'Serie A',
              'Serie B',
              'Serie C',
              'Serie E'
            ],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: Recuerda el código de Inventarios (C-4) y Propiedades (C-6).',
              'Pista 2: La letra C corresponde a Conceptos específicos.'
            ],
            pista: 'Nivel 1: Observa la letra en C-1, C-4 y C-6. → Nivel 2: Serie C (Conceptos específicos).',
            explicacion: 'La Serie C regula el reconocimiento, valuación, presentación y revelación de rubros específicos de los estados financieros.'
          },
          {
            id: 'nif-est-q3',
            tipo: 'opcion_multiple',
            pregunta: 'Si en México surge una transacción para la cual no existe una NIF particular aplicable, ¿qué marco normativo debe aplicarse en primer lugar por supletoriedad?',
            opciones: [
              'Las reglas de la Miscelánea Fiscal del SAT',
              'Las Normas Internacionales de Información Financiera (NIIF / IFRS)',
              'Los Principios de Contabilidad de 1970',
              'El criterio libre del administrador sin revelarlo'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: México mantiene convergencia directa con el estándar emitido por el IASB.',
              'Pista 2: El Capítulo 90 de la NIF A-1 establece primero las NIIF (IFRS).'
            ],
            pista: 'Nivel 1: Busca el estándar internacional emitido por el IASB. → Nivel 2: NIIF / IFRS.',
            explicacion: 'Conforme a la NIF A-1 (Supletoriedad), las NIIF/IFRS son el primer esquema supletorio obligatorio cuando no existe NIF mexicana particular.'
          },
          {
            id: 'nif-est-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Las Orientaciones a las NIF (ONIF) tienen carácter estrictamente obligatorio, mientras que las Interpretaciones (INIF) son solo recomendaciones opcionales.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Revisa el enunciado con cuidado: las definiciones están invertidas.',
              'Pista 2: Las INIF (Interpretaciones) son obligatorias; las ONIF (Orientaciones) son guías no obligatorias.'
            ],
            pista: 'Nivel 1: Compara Interpretaciones (INIF) vs Orientaciones (ONIF). → Nivel 2: El enunciado está al revés: INIF sí son obligatorias, ONIF no.',
            explicacion: 'Falso. Es al contrario: las INIF (Interpretaciones a las NIF) son obligatorias; las ONIF son orientaciones aclaratorias no obligatorias.'
          },
          {
            id: 'nif-est-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué regula la Serie E de las NIF?',
            opciones: [
              'El Marco Conceptual y los 8 postulados básicos',
              'Actividades especializadas de distintos sectores (como agricultura E-1 y donativos E-2)',
              'La presentación del Estado de Flujos de Efectivo',
              'El cálculo del Impuesto sobre la Renta anual'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: La letra E se asocia con "Especializadas".',
              'Pista 2: Incluye Actividades Agropecuarias (E-1) y Donativos recibidos u otorgados por entidades no lucrativas (E-2).'
            ],
            pista: 'Nivel 1: Asocia la "E" con industrias Especializadas. → Nivel 2: NIF E-1 (Agropecuarias) y E-2 (Donativos).',
            explicacion: 'La Serie E atiende normas aplicables a actividades especializadas de distintos sectores económicos.'
          }
        ]
      },

      /* =======================================================
         TEMA 2: POSTULADOS 1, 2 Y 3
         ======================================================= */
      {
        id: 'nif-postulados-base',
        unidad: 'Unidad 2 · Postulados básicos (1 al 3)',
        titulo: 'Sustancia económica, Entidad económica y Negocio en marcha',
        subtitulo: 'Los 3 postulados que obligan a captar la realidad económica, delimitar la entidad y asumir su continuidad.',
        imagenOpcional: { ruta: 'img/nif-postulados-1-3.png', alt: 'Postulados de sustancia, entidad y negocio en marcha' },
        teoria: {
          introduccion: 'Los postulados básicos (NIF A-1, Capítulo 20) son los fundamentos que configuran el sistema de información contable. Los primeros tres responden: ¿qué esencia se registra?, ¿de quién es la información? y ¿sigue operando la empresa?',
          parrafos: [
            '1) Sustancia económica: debe prevalecer el fondo o realidad económica de la operación sobre su forma legal o el nombre del contrato. Ejemplo: si una empresa "vende" un edificio pero firma un pacto obligatorio de recomprarlo en 6 meses al mismo precio más intereses, en sustancia es un financiamiento con garantía, no una venta.',
            '2) Entidad económica: es la unidad identificable que realiza actividades económicas. Su patrimonio y operaciones deben registrarse totalmente separados de los bienes y gastos personales de sus socios o propietarios.',
            '3) Negocio en marcha: se presume que la entidad existirá de forma permanente e indefinida, salvo evidencia en contrario (como quiebra o liquidación formal). Si entra en liquidación, deja de valuarse a costo histórico y pasa a valores de realización (liquidación).'
          ],
          puntosClave: [
            'Sustancia económica: Fondo económico > Forma jurídica.',
            'Entidad económica: Patrimonio de la empresa ≠ Patrimonio personal del dueño.',
            'Negocio en marcha: Continuidad indefinida (si cierra o liquida, se revela y se valúa a valor de realización).',
            'Error típico de PyME mexicana: meter compras del súper familiar o colegiaturas del socio como gastos de la sociedad viola Entidad Económica.'
          ],
          formulas: [
            'Postulado 1 (Captura esencia) → Sustancia económica',
            'Postulado 2 (Delimita al ente) → Entidad económica',
            'Postulado 3 (Asume continuidad) → Negocio en marcha'
          ],
          notaMX: 'Enfoque México: en la NIF A-1 vigente, estos tres postulados encabezan el Capítulo 20 y guían cualquier juicio profesional del Contador Público Certificado.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Los 3 pilares de identidad y esencia (NIF A-1)',
            descripcion: 'Regla rápida para distinguir Sustancia Económica, Entidad Económica y Negocio en Marcha en casos prácticos.',
            contenido: `<svg viewBox="0 0 560 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tres postulados: sustancia económica, entidad económica y negocio en marcha">
              <rect x="6" y="6" width="548" height="193" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">POSTULADOS BÁSICOS 1 AL 3 · REGLA DE ORO</text>

              <rect x="20" y="48" width="166" height="134" rx="14" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2.5"/>
              <text x="103" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="900" fill="#682B99">1. SUSTANCIA</text>
              <text x="103" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="900" fill="#682B99">ECONÓMICA</text>
              <text x="103" y="114" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#1F1F1F">Fondo &gt; Forma</text>
              <text x="103" y="136" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Registra la realidad</text>
              <text x="103" y="151" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">económica, no solo</text>
              <text x="103" y="166" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">el título del contrato.</text>

              <rect x="197" y="48" width="166" height="134" rx="14" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2.5"/>
              <text x="280" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="900" fill="#0D5E87">2. ENTIDAD</text>
              <text x="280" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="900" fill="#0D5E87">ECONÓMICA</text>
              <text x="280" y="114" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#1F1F1F">Empresa ≠ Socio</text>
              <text x="280" y="136" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Separa estrictamente</text>
              <text x="280" y="151" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">bienes y gastos del</text>
              <text x="280" y="166" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">negocio vs dueño.</text>

              <rect x="374" y="48" width="166" height="134" rx="14" fill="#D7FFB8" stroke="#58CC02" stroke-width="2.5"/>
              <text x="457" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="900" fill="#2B6500">3. NEGOCIO</text>
              <text x="457" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="900" fill="#2B6500">EN MARCHA</text>
              <text x="457" y="114" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#1F1F1F">Continuidad ∞</text>
              <text x="457" y="136" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Se asume operación</text>
              <text x="457" y="151" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">permanente salvo</text>
              <text x="457" y="166" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">liquidación formal.</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Auditoría de tres incidentes en una S.A. de C.V.',
          enunciado: 'Al revisar la contabilidad de Cafetalera Sur, S.A. de C.V., encuentras: (1) el socio mayoritario pagó un viaje familiar a Cancún por $35,000 con la cuenta bancaria de la empresa y pidió registrarlo en "Gastos de Viaje"; (2) la empresa firmó un contrato llamado "renta" pero al mes 36 se queda con la tostadora por $1 simbólico.',
          pasos: [
            {
              titulo: 'Evaluar el viaje familiar del socio (Entidad económica)',
              detalle: 'El viaje es un gasto personal del accionista, no una erogación de la entidad económica. Registrarlo como gasto distorsionaría la utilidad y violaría el postulado de Entidad Económica.',
              calculo: 'Registro correcto: Cargo a Deudores Diversos (Socio) $35,000 | Abono a Bancos $35,000 (NO es gasto)'
            },
            {
              titulo: 'Evaluar el contrato de "renta" de la tostadora (Sustancia económica)',
              detalle: 'Aunque jurídicamente el documento diga "renta", la opción de compra simbólica demuestra que en realidad se transfiere el control y riesgos del activo (arrendamiento financiero / compra financiada).',
              calculo: 'Prevalece Sustancia Económica: se reconoce el Activo por derecho de uso / equipo y su Pasivo correspondiente'
            },
            {
              titulo: 'Verificar continuidad (Negocio en marcha)',
              detalle: 'Como Cafetalera Sur sigue operando normalmente sin plan de cierre, sus activos continúan depreciándose a lo largo de su vida útil estimada bajo el supuesto de Negocio en Marcha.',
              calculo: 'Negocio en marcha vigente ✓ → Valuación normal (no de liquidación)'
            }
          ],
          resultado: 'Se protege Entidad Económica reclasificando los $35,000 a Deudores Diversos y se aplica Sustancia Económica al reconocer el activo financiado.'
        },
        ejercicios: [
          {
            id: 'nif-pb-q1',
            tipo: 'opcion_multiple',
            pregunta: 'El dueño de una estética constituida como S. de R.L. compra una televisión para la sala de su casa con la tarjeta de la empresa y pide deducirla como gasto del negocio. ¿Qué postulado básico se violaría si se registra como gasto?',
            opciones: [
              'Consistencia',
              'Entidad económica',
              'Valuación',
              'Negocio en marcha'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Se están mezclando bienes personales del socio con los gastos de la sociedad.',
              'Pista 2: El postulado que exige separar el patrimonio de la empresa del de sus dueños es Entidad Económica.'
            ],
            pista: 'Nivel 1: Se mezclan finanzas personales y empresariales. → Nivel 2: Entidad económica.',
            explicacion: 'El postulado de Entidad Económica exige mantener completamente separadas las operaciones y el patrimonio de la empresa respecto de los propietarios.'
          },
          {
            id: 'nif-pb-q2',
            tipo: 'opcion_multiple',
            pregunta: 'Una sociedad firma una "venta" de flotilla de autos con cláusula obligatoria de recompra en 12 meses al mismo precio más 14% de rendimiento. Contablemente debe tratarse como préstamo garantizado y no como venta. ¿Qué postulado lo exige?',
            opciones: [
              'Sustancia económica',
              'Negocio en marcha',
              'Devengación contable',
              'Consistencia'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: El nombre legal dice "venta", pero la realidad financiera es un préstamo con garantía.',
              'Pista 2: El fondo económico prevalece sobre la forma jurídica → Sustancia económica.'
            ],
            pista: 'Nivel 1: Compara el nombre legal del contrato con su realidad financiera. → Nivel 2: Fondo sobre forma = Sustancia económica.',
            explicacion: 'Por Sustancia Económica debe reconocerse la esencia financiera (un financiamiento garantizado) por encima de la denominación jurídica del contrato.'
          },
          {
            id: 'nif-pb-q3',
            tipo: 'opcion_multiple',
            pregunta: 'La asamblea de accionistas aprueba disolver y liquidar definitivamente la empresa en los próximos 4 meses. ¿Qué ocurre con el postulado de Negocio en Marcha?',
            opciones: [
              'No cambia nada y los activos siguen a costo histórico por 10 años',
              'Se deja de asumir continuidad permanente y los activos/pasivos deben valuarse a valores estimados de realización o liquidación, revelándolo en notas',
              'Se prohíbe emitir estados financieros',
              'Se fusiona automáticamente con el patrimonio personal de los socios'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Existe evidencia formal de que la entidad dejará de operar pronto.',
              'Pista 2: Cuando no hay negocio en marcha, se revelan las circunstancias y se usan valores de realización/liquidación.'
            ],
            pista: 'Nivel 1: Hay evidencia formal de cierre inminente. → Nivel 2: Cambia la base de valuación a valores de realización y se revela en notas.',
            explicacion: 'Al cesar la presunción de Negocio en Marcha (liquidación inminente), la información financiera debe prepararse sobre bases de realización/liquidación y revelarlo claramente.'
          },
          {
            id: 'nif-pb-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Una persona física con actividad empresarial en México puede constituir una entidad económica contable separada de sus gastos personales del hogar.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: La NIF A-1 define entidad económica tanto para personas morales como para personas físicas con actividad empresarial.',
              'Pista 2: Contablemente, el negocio de una persona física es una unidad identificable distinta de su consumo familiar.'
            ],
            pista: 'Nivel 1: ¿Solo las S.A. son entidades económicas? → Nivel 2: No, las personas físicas con negocio también conforman una entidad económica separada.',
            explicacion: 'Verdadero. La NIF A-1 reconoce entidades económicas con personalidad jurídica propia (personas morales) y entidades económicas conformadas por negocios de personas físicas.'
          },
          {
            id: 'nif-pb-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué postulado básico justifica que una maquinaria se deprecie gradualmente durante 10 años de vida útil en lugar de mandarse toda a pérdida el día de la compra?',
            opciones: [
              'Negocio en marcha',
              'Sustancia económica',
              'Entidad económica',
              'Supletoriedad'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Solo tiene sentido distribuir el costo en 10 años si asumimos que la empresa seguirá operando durante esos 10 años.',
              'Pista 2: Esa presunción de existencia permanente es Negocio en Marcha.'
            ],
            pista: 'Nivel 1: Distribuir la depreciación en varios años presupone continuidad. → Nivel 2: Negocio en marcha.',
            explicacion: 'Gracias al postulado de Negocio en Marcha se asume que la entidad continuará operando en el futuro previsible para recuperar sus activos de larga duración mediante su uso.'
          }
        ]
      },

      /* =======================================================
         TEMA 3: POSTULADOS 4 Y 5
         ======================================================= */
      {
        id: 'nif-devengacion-asociacion',
        unidad: 'Unidad 3 · Postulados básicos (4 y 5)',
        titulo: 'Devengación contable y Asociación de costos y gastos con ingresos',
        subtitulo: 'Cuándo reconocer económicamente cada operación y cómo emparejar ingresos con sus costos y gastos.',
        imagenOpcional: { ruta: 'img/nif-postulados-4-5.png', alt: 'Línea de tiempo de devengación y asociación' },
        teoria: {
          introduccion: 'Estos dos postulados son el corazón del Estado de Resultado Integral: definen el momento exacto en que se reconocen ingresos, costos y gastos sin depender de cuándo entra o sale dinero del banco.',
          parrafos: [
            '4) Devengación contable: los efectos derivados de las transacciones, transformaciones internas y otros eventos que afectan económicamente a la entidad deben reconocerse contablemente EN SU TOTALIDAD en el momento en el que ocurren, independientemente de la fecha en que se consideren realizados para fines de flujo de efectivo (cobro o pago).',
            '5) Asociación de costos y gastos con ingresos: los costos y gastos de una entidad deben identificarse con el ingreso que generaron EN EL MISMO PERIODO, independientemente de la fecha en que se paguen. Por ejemplo, el costo de ventas se reconoce el mes en que se vende la mercancía, y la comisión del vendedor se registra en el mes de la venta aunque se le deposite en la quincena siguiente.'
          ],
          puntosClave: [
            'Devengado ≠ Cobrado o Pagado: una venta a crédito en diciembre es ingreso de diciembre aunque el cliente pague en enero.',
            'Pagos anticipados (ej. seguro anual): al pagar es Activo (Pagos Anticipados); cada mes que transcurre se devenga 1/12 como Gasto.',
            'Asociación (Matching): no puedes reconocer una venta en diciembre y mandar su costo de ventas o comisión hasta enero.',
            'Diferencia fiscal clave en México: contablemente aplica devengación (NIF), mientras que para IVA y ciertos regímenes (RESICO PF) aplica flujo de efectivo.'
          ],
          formulas: [
            'Devengación mensual de pago anticipado = Monto total ÷ Meses de cobertura',
            'Periodo del Ingreso = Periodo de sus Costos y Gastos asociados'
          ],
          notaMX: 'Enfoque México: la confusión entre devengación contable (NIF A-1) y flujo de efectivo fiscal (IVA / Art. 1-B LIVA) es uno de los errores más frecuentes en cierres anuales.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Línea de tiempo: Devengación Contable vs Flujo de Efectivo',
            descripcion: 'Ejemplo de una venta a crédito en diciembre cobrada en enero del siguiente año.',
            contenido: `<svg viewBox="0 0 560 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Línea de tiempo de devengación contable vs cobro en efectivo">
              <rect x="6" y="6" width="548" height="193" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">DEVENGACIÓN Y ASOCIACIÓN EN LA LÍNEA DE TIEMPO</text>

              <!-- Eje temporal -->
              <line x1="48" y1="108" x2="512" y2="108" stroke="#CECECE" stroke-width="5" stroke-linecap="round"/>

              <!-- Hito 1: 20 Dic -->
              <circle cx="155" cy="108" r="12" fill="#58CC02" stroke="#FFFFFF" stroke-width="3"/>
              <rect x="34" y="48" width="242" height="46" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="155" y="67" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#2B6500">20 DIC · ENTREGA DE MERCANCÍA</text>
              <text x="155" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#46A302">SE DEVENGA VENTA + COSTO + COMISIÓN</text>

              <text x="155" y="136" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#2B6500">Ejercicio 2026 (Estado de Resultados)</text>
              <text x="155" y="152" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#555555">Aunque aún no entre dinero al banco</text>

              <!-- Hito 2: 18 Ene -->
              <circle cx="410" cy="108" r="12" fill="#1CB0F6" stroke="#FFFFFF" stroke-width="3"/>
              <rect x="294" y="48" width="232" height="46" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="410" y="67" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#0D5E87">18 ENE · COBRO EN BANCOS</text>
              <text x="410" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#1899D6">SOLO FLUJO (Bancos ↑ / Clientes ↓)</text>

              <text x="410" y="136" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#0D5E87">Ejercicio 2027 (Flujo de Efectivo)</text>
              <text x="410" y="152" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#555555">NO se vuelve a registrar como venta</text>

              <text x="280" y="182" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#3C3C3C">Regla clave: El ingreso y sus costos asociados se reconocen al devengarse (dic), no al cobrarse (ene).</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Póliza de seguro anual pagada por anticipado',
          enunciado: 'El 1 de octubre de 2026, Logística del Bajío, S.A. de C.V. paga de contado $24,000 MXN (más IVA) por una póliza anual de seguro de bodega con vigencia de 12 meses (octubre 2026 a septiembre 2027). ¿Cuánto debe reconocerse como Gasto en 2026 y cuánto queda como Activo al 31 de diciembre de 2026?',
          pasos: [
            {
              titulo: 'Registrar el pago inicial el 1 de octubre como Activo',
              detalle: 'El 1 de octubre todavía no se ha consumido el seguro, así que los $24,000 NO se mandan a gasto inmediato; se registran en Pagos Anticipados (Activo circulante).',
              calculo: '1 oct: Cargo Seguros Pagados por Anticipado $24,000 (+ IVA) | Abono Bancos'
            },
            {
              titulo: 'Calcular el costo mensual y los meses devengados en 2026',
              detalle: 'De octubre a diciembre transcurren exactamente 3 meses de cobertura (octubre, noviembre y diciembre).',
              calculo: 'Costo mensual = $24,000 ÷ 12 = $2,000/mes | Devengado en 2026 (3 meses) = $2,000 × 3 = $6,000'
            },
            {
              titulo: 'Ajustar el gasto devengado y determinar el saldo de Activo para 2027',
              detalle: 'Se traspasan $6,000 al gasto del ejercicio 2026 y los 9 meses restantes ($18,000) permanecen en Pagos Anticipados para devengarse en 2027.',
              calculo: 'Gasto 2026 = $6,000 (3 meses) | Activo al 31-dic-2026 = $24,000 − $6,000 = $18,000 (9 meses)'
            }
          ],
          resultado: 'Por Devengación Contable, solo $6,000 son Gasto de 2026 y $18,000 quedan en Activo circulante para asociarse a los ingresos de 2027.'
        },
        ejercicios: [
          {
            id: 'nif-da-q1',
            tipo: 'opcion_multiple',
            pregunta: 'Una consultora presta servicios contables completos en diciembre de 2026 por $40,000 MXN, pero el cliente paga por transferencia hasta el 15 de enero de 2027. ¿En qué ejercicio debe reconocerse el ingreso contable?',
            opciones: [
              'En enero de 2027, porque es cuando entró el dinero al banco',
              'En diciembre de 2026, porque el servicio ya se prestó y el ingreso se devengó',
              'Mitad en 2026 y mitad en 2027',
              'Hasta que se presente la declaración anual'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Recuerda que Devengación Contable no depende del flujo de efectivo.',
              'Pista 2: El servicio se concluyó y ganó en diciembre de 2026.'
            ],
            pista: 'Nivel 1: Devengación ≠ cobro en bancos. → Nivel 2: El servicio ocurrió en diciembre de 2026.',
            explicacion: 'Por Devengación Contable, el ingreso se reconoce en diciembre de 2026 cuando se presta el servicio (Cargo Clientes / Abono Ingresos); el cobro en enero solo cancela Clientes contra Bancos.'
          },
          {
            id: 'nif-da-q2',
            tipo: 'opcion_multiple',
            pregunta: 'En noviembre se venden 100 refrigeradores a crédito y se acuerda pagar al vendedor 5% de comisión el 10 de diciembre. Registrar esa comisión como gasto en noviembre aplica principalmente el postulado de:',
            opciones: [
              'Negocio en marcha',
              'Asociación de costos y gastos con ingresos',
              'Entidad económica',
              'Dualidad económica'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: La comisión del vendedor es un gasto directamente necesario para generar esa venta de noviembre.',
              'Pista 2: Emparejar un gasto con el ingreso que generó en el mismo periodo es Asociación de costos y gastos con ingresos.'
            ],
            pista: 'Nivel 1: La comisión está ligada directamente a la venta de noviembre. → Nivel 2: Asociación de costos y gastos con ingresos.',
            explicacion: 'El postulado de Asociación exige reconocer la comisión del vendedor en noviembre (mismo periodo en que se reconoció el ingreso por la venta), provisionando el pasivo por pagar.'
          },
          {
            id: 'nif-da-q3',
            tipo: 'numerico',
            pregunta: 'El 1 de noviembre se pagan $36,000 MXN por 6 meses de renta anticipada de una oficina (noviembre a abril). ¿Cuánto debe reconocerse como Gasto por Renta al cierre del 31 de diciembre?',
            respuestaCorrecta: 12000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Primero calcula la renta mensual dividiendo $36,000 entre 6 meses.',
              'Pista 2: Multiplica $6,000 mensuales por los 2 meses transcurridos (noviembre y diciembre).'
            ],
            pista: 'Nivel 1: Renta mensual = 36,000 ÷ 6 = 6,000. → Nivel 2: Transcurrieron 2 meses (nov y dic) = 6,000 × 2.',
            explicacion: 'Renta mensual = $6,000 MXN. Al 31 de diciembre han transcurrido 2 meses (noviembre y diciembre), por lo que se devengan $12,000 MXN como gasto.'
          },
          {
            id: 'nif-da-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Cuando un cliente nos deposita un anticipo de $50,000 MXN por mercancía que le entregaremos hasta dentro de dos meses, ese anticipo debe reconocerse de inmediato como Ingreso por Ventas.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Todavía no hemos entregado el bien ni cumplido la obligación de desempeño.',
              'Pista 2: Mientras no se entregue la mercancía, el anticipo es un Pasivo (Anticipo de Clientes), no un ingreso devengado.'
            ],
            pista: 'Nivel 1: ¿Ya se entregó la mercancía? No. → Nivel 2: Un cobro anticipado sin entrega es Pasivo (Anticipo de Clientes), no ingreso.',
            explicacion: 'Falso. Por Devengación Contable, un anticipo recibido antes de entregar el bien o servicio se registra como Pasivo (Anticipo de Clientes) hasta que se entregue y devengue.'
          },
          {
            id: 'nif-da-q5',
            tipo: 'numerico',
            pregunta: 'Una empresa recibe el recibo de luz (CFE) del periodo diciembre por $8,400 MXN el 30 de diciembre, pero su fecha límite de pago es el 12 de enero. ¿Cuánto gasto por luz debe reconocerse en diciembre?',
            respuestaCorrecta: 8400,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: La electricidad se consumió totalmente en diciembre para operar ese mes.',
              'Pista 2: Debe provisionarse el 100% del recibo ($8,400) contra Acreedores Diversos en diciembre.'
            ],
            pista: 'Nivel 1: La energía ya se consumió en diciembre. → Nivel 2: Se reconoce el total de $8,400 en diciembre aunque se pague en enero.',
            explicacion: 'El 100% ($8,400 MXN) se devengó en diciembre al consumirse la electricidad; se carga a Gastos de Operación y se abona a Acreedores Diversos.'
          }
        ]
      },

      /* =======================================================
         TEMA 4: POSTULADOS 6, 7 Y 8
         ======================================================= */
      {
        id: 'nif-valuacion-dualidad-consistencia',
        unidad: 'Unidad 4 · Postulados básicos (6 al 8)',
        titulo: 'Valuación, Dualidad económica y Consistencia',
        subtitulo: 'Cuantificación monetaria, equilibrio entre recursos y fuentes, y comparabilidad a lo largo del tiempo.',
        imagenOpcional: { ruta: 'img/nif-postulados-6-8.png', alt: 'Mapa completo de los 8 postulados básicos NIF A-1' },
        teoria: {
          introduccion: 'Los últimos tres postulados básicos cierran el ciclo conceptual de la NIF A-1: aseguran que todo efecto económico tenga un valor monetario confiable, mantenga el equilibrio contable y sea comparable año tras año.',
          parrafos: [
            '6) Valuación: los efectos financieros derivados de las transacciones y eventos que afectan a la entidad deben cuantificarse en términos monetarios (pesos mexicanos, moneda funcional) atendiendo a los atributos del elemento a valuar (costo histórico, valor razonable, valor neto de realización, etc.).',
            '7) Dualidad económica: la estructura financiera de una entidad está constituida por los recursos de los que dispone para lograr sus fines (Activos) y por las fuentes para obtener dichos recursos, ya sean ajenas (Pasivos) o propias (Capital Contable). Es el sustento teórico de la partida doble.',
            '8) Consistencia: ante la existencia de operaciones similares en una entidad, debe corresponder un mismo tratamiento contable el cual debe permanecer a través del tiempo, en tanto no cambie la esencia económica de las operaciones. Si se cambia de método (por ejemplo, de PEPS a Costo Promedio), debe justificarse y revelarse conforme a la NIF B-1.'
          ],
          puntosClave: [
            'Valuación: traduce hechos económicos a pesos (MXN) usando la base adecuada (costo de adquisición, valor razonable, etc.).',
            'Dualidad económica: Recursos (Activo) = Fuentes externas (Pasivo) + Fuentes internas (Capital).',
            'Consistencia: mismo criterio en periodos consecutivos para poder comparar resultados reales sin manipulaciones.',
            'Los 8 postulados juntos forman el filtro obligatorio de cualquier registro contable en México.'
          ],
          formulas: [
            'Valuación en moneda extranjera (NIF B-15): Importe MXN = Importe USD × Tipo de cambio fecha de operación',
            'Dualidad Económica: Recursos (Activo) = Fuentes Ajenas (Pasivo) + Fuentes Propias (Capital)'
          ],
          notaMX: 'Enfoque México: los cambios en normas o criterios contables (excepción justificada a Consistencia) se revelan y aplican retrospectivamente según la NIF B-1.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Mapa integral de los 8 Postulados Básicos (NIF A-1)',
            descripcion: 'Visión completa de cómo los 8 postulados trabajan juntos en la contabilidad mexicana.',
            contenido: `<svg viewBox="0 0 560 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa integral de los 8 postulados básicos de la NIF A-1">
              <rect x="6" y="6" width="548" height="223" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">MAPA COMPLETO: LOS 8 POSTULADOS BÁSICOS (NIF A-1)</text>

              <!-- Fila 1 -->
              <rect x="18" y="44" width="124" height="78" rx="12" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2"/>
              <text x="80" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#682B99">1. SUSTANCIA</text>
              <text x="80" y="81" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#682B99">ECONÓMICA</text>
              <text x="80" y="103" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Fondo sobre forma</text>

              <rect x="152" y="44" width="124" height="78" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="214" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#0D5E87">2. ENTIDAD</text>
              <text x="214" y="81" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#0D5E87">ECONÓMICA</text>
              <text x="214" y="103" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Empresa ≠ Socios</text>

              <rect x="286" y="44" width="124" height="78" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="348" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">3. NEGOCIO</text>
              <text x="348" y="81" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">EN MARCHA</text>
              <text x="348" y="103" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Existencia continua</text>

              <rect x="420" y="44" width="122" height="78" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="481" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#7C5000">4. DEVENGACIÓN</text>
              <text x="481" y="81" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#7C5000">CONTABLE</text>
              <text x="481" y="103" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Cuando ocurre</text>

              <!-- Fila 2 -->
              <rect x="18" y="134" width="124" height="78" rx="12" fill="#FFF1DB" stroke="#FF9600" stroke-width="2"/>
              <text x="80" y="156" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#B86B00">5. ASOCIACIÓN</text>
              <text x="80" y="171" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#B86B00">COSTOS/INGRESOS</text>
              <text x="80" y="193" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Mismo periodo</text>

              <rect x="152" y="134" width="124" height="78" rx="12" fill="#D9FBF2" stroke="#00CD9C" stroke-width="2"/>
              <text x="214" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#007358">6. VALUACIÓN</text>
              <text x="214" y="185" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Cuantificación</text>
              <text x="214" y="198" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">monetaria (MXN)</text>

              <rect x="286" y="134" width="124" height="78" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="348" y="156" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">7. DUALIDAD</text>
              <text x="348" y="171" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">ECONÓMICA</text>
              <text x="348" y="193" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Activo = Pas + Cap</text>

              <rect x="420" y="134" width="122" height="78" rx="12" fill="#FFDFE0" stroke="#FF4B4B" stroke-width="2"/>
              <text x="481" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#A61717">8. CONSISTENCIA</text>
              <text x="481" y="185" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Mismo criterio</text>
              <text x="481" y="198" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">para comparar</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Compra de equipo en dólares y cambio de método de inventarios',
          enunciado: 'Una clínica mexicana importa un escáner dental con factura de $5,000 USD cuando el tipo de cambio publicado por Banxico es de $18.50 MXN/USD, pagando $12,500 MXN adicionales de aranceles e instalación. Además, la gerencia sugiere cambiar cada año entre PEPS y Costo Promedio según cuál dé menos utilidad.',
          pasos: [
            {
              titulo: 'Aplicar Valuación (NIF A-1 y NIF C-6)',
              detalle: 'Se convierte el precio en USD a pesos mexicanos al tipo de cambio de la fecha de operación y se suman los costos directos indispensables para dejar el activo listo para operar.',
              calculo: 'Equipo USD→MXN = 5,000 × $18.50 = $92,500 | Costo total valuado = $92,500 + $12,500 = $105,000 MXN'
            },
            {
              titulo: 'Aplicar Dualidad Económica',
              detalle: 'El recurso adquirido ($105,000 en Equipo Médico) debe equilibrarse exactamente con su fuente de financiamiento (Bancos o Acreedores).',
              calculo: 'Cargo: Equipo Médico $105,000 | Abono: Bancos / Proveedores $105,000'
            },
            {
              titulo: 'Rechazar la manipulación anual por Consistencia',
              detalle: 'Cambiar de PEPS a Costo Promedio cada año solo para conveniencia fiscal o cosmética viola el postulado de Consistencia y destruye la comparabilidad de los estados financieros.',
              calculo: 'Se mantiene el método vigente salvo justificación técnica formal y revelación (NIF B-1)'
            }
          ],
          resultado: 'El escáner se valúa en $105,000 MXN bajo Valuación y Dualidad Económica, y se protege la comparabilidad respetando Consistencia.'
        },
        ejercicios: [
          {
            id: 'nif-vdc-q1',
            tipo: 'opcion_multiple',
            pregunta: 'Una empresa usa el método de depreciación en línea recta durante 2025, pero en 2026 quiere cambiar a otro método sin justificación económica únicamente para mostrar mayor utilidad ante un banco. ¿Qué postulado se viola?',
            opciones: [
              'Consistencia',
              'Entidad económica',
              'Dualidad económica',
              'Negocio en marcha'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: El problema es cambiar criterios contables arbitrariamente entre ejercicios comparativos.',
              'Pista 2: Mantener el mismo tratamiento para operaciones similares en el tiempo es Consistencia.'
            ],
            pista: 'Nivel 1: Cambiar métodos a conveniencia destruye la comparabilidad. → Nivel 2: Consistencia.',
            explicacion: 'El postulado de Consistencia exige aplicar el mismo tratamiento contable a operaciones similares a lo largo del tiempo para garantizar la comparabilidad.'
          },
          {
            id: 'nif-vdc-q2',
            tipo: 'numerico',
            pregunta: 'Una empresa importa mercancía con valor de $3,000 USD cuando el tipo de cambio es de $19.00 MXN por dólar y paga $4,500 MXN de flete de importación. ¿Cuál es el costo de adquisición valuado en MXN?',
            respuestaCorrecta: 61500,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Convierte primero los dólares a pesos: 3,000 × 19.',
              'Pista 2: Suma el flete de importación ($4,500) a los $57,000.'
            ],
            pista: 'Nivel 1: 3,000 USD × $19 = $57,000 MXN. → Nivel 2: Suma el flete necesario ($57,000 + $4,500).',
            explicacion: 'Por Valuación (NIF A-1 y NIF C-4), el costo incluye el precio convertido a MXN ($57,000) más fletes necesarios ($4,500) = $61,500 MXN.'
          },
          {
            id: 'nif-vdc-q3',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué postulado básico establece que la estructura financiera se compone de los recursos disponibles (Activo) y las fuentes propias o ajenas para obtenerlos (Pasivo y Capital)?',
            opciones: [
              'Valuación',
              'Dualidad económica',
              'Sustancia económica',
              'Devengación contable'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Es el postulado que fundamenta la ecuación Activo = Pasivo + Capital y la partida doble.',
              'Pista 2: Su nombre alude a dos caras complementarias: recursos y fuentes.'
            ],
            pista: 'Nivel 1: Fundamenta Activo = Pasivo + Capital. → Nivel 2: Dualidad económica.',
            explicacion: 'La Dualidad Económica explica que todo recurso de la entidad tiene un origen (fuente externa o interna), dando sustento teórico a la partida doble.'
          },
          {
            id: 'nif-vdc-q4',
            tipo: 'verdadero_falso',
            pregunta: 'El postulado de Consistencia prohíbe de forma absoluta cambiar cualquier política contable, incluso si una nueva NIF obliga al cambio o mejora la presentación de la información financiera.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: ¿Qué pasa cuando el CINIF publica una nueva NIF o cambia la esencia económica?',
              'Pista 2: Sí se permite cambiar si está plenamente justificado y se revela en notas (NIF B-1).'
            ],
            pista: 'Nivel 1: Consistencia no significa rigidez absoluta ante cambios normativos. → Nivel 2: Se permite cambiar si se justifica y revela (NIF B-1).',
            explicacion: 'Falso. La Consistencia no impide la evolución: se puede cambiar un criterio si mejora la relevancia/representación fiel o lo exige una nueva NIF, revelándolo según la NIF B-1.'
          },
          {
            id: 'nif-vdc-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuántos postulados básicos establece la NIF A-1 en México?',
            opciones: ['5 postulados', '6 postulados', '8 postulados', '10 postulados'],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: Cuenta: Sustancia, Entidad, Negocio en marcha, Devengación, Asociación, Valuación, Dualidad y Consistencia.',
              'Pista 2: Son exactamente 8.'
            ],
            pista: 'Nivel 1: Enumera desde Sustancia Económica hasta Consistencia. → Nivel 2: Son 8 postulados básicos.',
            explicacion: 'La NIF A-1 establece 8 postulados básicos: Sustancia económica, Entidad económica, Negocio en marcha, Devengación contable, Asociación de costos y gastos con ingresos, Valuación, Dualidad económica y Consistencia.'
          },
          {
            id: 'nif-vdc-q6',
            tipo: 'opcion_multiple',
            pregunta: 'Una cafetería recibe como donación un molino industrial usado sin factura de compra, pero un perito determina su valor razonable de mercado en $28,000 MXN para poder reconocerlo en libros. ¿Qué postulado se está aplicando?',
            opciones: [
              'Valuación',
              'Asociación de costos y gastos con ingresos',
              'Negocio en marcha',
              'Consistencia'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Se está asignando una cuantificación monetaria confiable al bien recibido.',
              'Pista 2: Cuantificar en términos monetarios según sus atributos es Valuación.'
            ],
            pista: 'Nivel 1: El objetivo es asignarle un valor monetario confiable. → Nivel 2: Postulado de Valuación.',
            explicacion: 'El postulado de Valuación exige cuantificar en términos monetarios los activos recibidos (en donaciones, a su valor razonable) para incorporarlos a la contabilidad.'
          }
        ]
      }
    ]
  };

  if (typeof window.registerContaStudyModule === 'function') {
    window.registerContaStudyModule(MODULE);
  } else {
    window.CONTASTUDY_MODULES = window.CONTASTUDY_MODULES || {};
    window.CONTASTUDY_MODULES[MODULE.id] = MODULE;
  }
})();
