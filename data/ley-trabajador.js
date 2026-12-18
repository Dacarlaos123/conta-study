'use strict';

(() => {
  const MODULE = {
    id: 'ley-trabajador',
    titulo: 'Ley Federal del Trabajo',
    descripcion: 'LFT en México: jornada laboral y tiempo extra, aguinaldo, vacaciones dignas, prima vacacional, PTU y cálculo de finiquito e indemnización.',
    temas: [
      /* =======================================================
         TEMA 1: LFT, JORNADA LABORAL Y TIEMPO EXTRA
         ======================================================= */
      {
        id: 'lft-jornada-salarios',
        unidad: 'Unidad 1 · Relación laboral y jornadas',
        titulo: 'LFT, jornada laboral, descansos y tiempo extra',
        subtitulo: 'Art. 20 LFT, jornadas diurna/nocturna/mixta, prima dominical (25%) y horas extra dobles y triples.',
        imagenOpcional: { ruta: 'img/lft-jornada.png', alt: 'Comparativa de jornadas laborales y horas extra según la LFT' },
        teoria: {
          introduccion: 'La Ley Federal del Trabajo (LFT), reglamentaria del Art. 123 Apartado A de la Constitución, regula las relaciones laborales subordinadas en el sector privado en México. Su base es la subordinación (Art. 20 LFT): trabajo personal bajo dirección de un patrón a cambio de un salario.',
          parrafos: [
            'Duración máxima legal de las jornadas (Arts. 60 y 61 LFT): (1) Jornada Diurna (entre 6:00 y 20:00 h): máximo 8 horas; (2) Jornada Nocturna (entre 20:00 y 6:00 h): máximo 7 horas; y (3) Jornada Mixta (abarca ambos periodos con menos de 3.5 horas nocturnas): máximo 7.5 horas —si incluye 3.5 horas o más del periodo nocturno se reputa jornada nocturna.',
            'Tiempo extraordinario (Arts. 66–68 LFT): las primeras 9 horas extra en una semana se pagan al 100% adicional (es decir, al DOBLE / 200% del salario por hora). Si el trabajador labora más de 9 horas extra en la semana, el excedente se paga al 200% adicional (al TRIPLE / 300%). Además, quien trabaja en domingo recibe Prima Dominical del 25% adicional sobre su salario diario (Art. 71 LFT), y laborar un día de descanso obligatorio (Art. 74 y 75 LFT) se paga al triple (salario normal + salario doble).'
          ],
          puntosClave: [
            'Jornada Diurna: máx. 8 h · Mixta: máx. 7.5 h (< 3.5 h nocturnas) · Nocturna: máx. 7 h.',
            'Descanso semanal (Art. 69 LFT): mínimo 1 día de descanso con goce íntegro de salario por cada 6 días de trabajo.',
            'Horas extra semanales: hasta 9 horas → pago DOBLE (×2); excedente de 9 horas → pago TRIPLE (×3).',
            'Prima dominical (Art. 71 LFT): mínimo 25% extra sobre el salario ordinario de los días domingo laborados.'
          ],
          formulas: [
            'Salario por hora = Salario diario ÷ Horas de jornada (8 diurna / 7.5 mixta / 7 nocturna)',
            'Horas extra (≤ 9 h/sem) = Horas × Salario por hora × 2  |  Excedente (> 9 h/sem) = Horas × Salario por hora × 3'
          ],
          notaMX: 'Enfoque México: en materia fiscal (Art. 93 fracc. I LISR), para trabajadores arriba del salario mínimo el tiempo extra doble está exento al 50% (con tope de 5 UMAs por semana), mientras que las horas triples siempre están 100% gravadas para ISR.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Jornadas Máximas (Arts. 60–61) y Regla de Horas Extra (Arts. 66–68 LFT)',
            descripcion: 'Referencia rápida para nómina y exámenes de Derecho Laboral mexicano.',
            contenido: `<svg viewBox="0 0 560 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jornadas laborales máximas y pago de horas extra según la LFT">
              <rect x="6" y="6" width="548" height="203" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">JORNADAS LABORALES Y HORAS EXTRA (LFT MÉXICO)</text>

              <rect x="20" y="44" width="166" height="80" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="103" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#7C5000">DIURNA</text>
              <text x="103" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#9E6800">Máx. 8 h</text>
              <text x="103" y="110" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">6:00 a 20:00 h</text>

              <rect x="197" y="44" width="166" height="80" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="280" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#0D5E87">MIXTA</text>
              <text x="280" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#1899D6">Máx. 7.5 h</text>
              <text x="280" y="110" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">&lt; 3.5 h en nocturno</text>

              <rect x="374" y="44" width="166" height="80" rx="12" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2"/>
              <text x="457" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#682B99">NOCTURNA</text>
              <text x="457" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#8C48BF">Máx. 7 h</text>
              <text x="457" y="110" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">20:00 a 6:00 h</text>

              <!-- Horas extra -->
              <rect x="20" y="138" width="254" height="56" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="147" y="160" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#2B6500">PRIMERAS 9 HORAS EXTRA / SEM</text>
              <text x="147" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#46A302">Pago al DOBLE (200% · ×2)</text>

              <rect x="286" y="138" width="254" height="56" rx="12" fill="#FFDFE0" stroke="#FF4B4B" stroke-width="2"/>
              <text x="413" y="160" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#A61717">EXCEDENTE DE 9 HORAS / SEM</text>
              <text x="413" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#EA2B2B">Pago al TRIPLE (300% · ×3)</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Cálculo de 11 horas extra en jornada diurna',
          enunciado: 'Un auxiliar de nómina con salario diario de $400 MXN en jornada diurna (8 horas) labora 11 horas extraordinarias durante una semana de cierre mensual. Calcula el monto total que debe pagársele por tiempo extraordinario.',
          pasos: [
            {
              titulo: 'Determinar la cuota por hora ordinaria',
              detalle: 'Se divide el salario diario entre las 8 horas de la jornada diurna.',
              calculo: 'Salario por hora = $400 ÷ 8 = $50.00 MXN/hora'
            },
            {
              titulo: 'Separar horas dobles (primeras 9) y horas triples (excedente)',
              detalle: 'De las 11 horas extra, las primeras 9 se pagan al doble ($100/h) y las 2 excedentes se pagan al triple ($150/h).',
              calculo: 'Dobles: 9 h × ($50 × 2) = $900 | Triples: 2 h × ($50 × 3) = $300'
            },
            {
              titulo: 'Sumar el total de percepciones por tiempo extra',
              detalle: 'Se suman ambos bloques para obtener el total a timbrar en el CFDI de nómina.',
              calculo: 'Total tiempo extra = $900 + $300 = $1,200 MXN'
            }
          ],
          resultado: 'El trabajador debe recibir $1,200 MXN por sus 11 horas extra ($900 de horas dobles y $300 de horas triples).'
        },
        ejercicios: [
          {
            id: 'lft-js-q1',
            tipo: 'opcion_multiple',
            pregunta: 'Si una jornada laboral comienza a las 17:00 horas y termina a las 24:00 horas (incluye 4 horas del periodo nocturno, de 20:00 a 24:00), ¿cómo la clasifica el Art. 60 de la LFT?',
            opciones: [
              'Jornada diurna (máximo 8 horas)',
              'Jornada mixta (máximo 7.5 horas)',
              'Jornada nocturna (máximo 7 horas), porque abarca 3.5 horas o más del periodo nocturno',
              'Jornada discontinua libre'
            ],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: El periodo nocturno inicia a las 20:00 h; de 20:00 a 24:00 hay 4 horas nocturnas.',
              'Pista 2: El Art. 60 LFT establece que si el periodo nocturno es de 3.5 horas o más, toda la jornada se reputa nocturna.'
            ],
            pista: 'Nivel 1: Cuenta cuántas horas caen después de las 20:00 h (4 horas). → Nivel 2: Al ser ≥ 3.5 h nocturnas, la ley la reputa jornada nocturna (máx. 7 h).',
            explicacion: 'Conforme al Art. 60 de la LFT, una jornada con 3 horas y media o más dentro del horario nocturno (20:00 a 6:00 h) se considera jornada nocturna (máximo 7 horas).'
          },
          {
            id: 'lft-js-q2',
            tipo: 'numerico',
            pregunta: 'Una trabajadora en jornada diurna (8 h) gana $480 MXN diarios ($60 por hora) y trabaja 10 horas extra en la semana. ¿Cuánto debe recibir en total por tiempo extra?',
            respuestaCorrecta: 1260,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Divide las 10 horas en 9 horas dobles ($120/h) y 1 hora triple ($180/h).',
              'Pista 2: (9 × 120) + (1 × 180) = 1,080 + 180.'
            ],
            pista: 'Nivel 1: 9 horas al doble ($60 × 2 = $120) + 1 hora al triple ($60 × 3 = $180). → Nivel 2: 1,080 + 180.',
            explicacion: '9 horas dobles × $120 = $1,080 + 1 hora triple × $180 = $180 → Total = $1,260 MXN.'
          },
          {
            id: 'lft-js-q3',
            tipo: 'numerico',
            pregunta: 'Un empleado con salario diario de $600 MXN tiene su descanso semanal el martes y trabaja normalmente el domingo. ¿Cuánto recibe de Prima Dominical mínima (25%, Art. 71 LFT) por ese domingo?',
            respuestaCorrecta: 150,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: La Prima Dominical mínima del Art. 71 LFT es del 25% sobre el salario ordinario del domingo.',
              'Pista 2: Calcula 600 × 0.25.'
            ],
            pista: 'Nivel 1: Prima Dominical = Salario diario × 25%. → Nivel 2: 600 × 0.25.',
            explicacion: 'Conforme al Art. 71 de la LFT, la prima dominical mínima es el 25% adicional sobre el salario de los días ordinarios: $600 × 25% = $150 MXN.'
          },
          {
            id: 'lft-js-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Si un trabajador presta servicios en un día de descanso obligatorio (como el 16 de septiembre o 1 de mayo), tiene derecho a recibir su salario normal más un salario doble adicional (pago triple en total).',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Revisa el Artículo 75 de la LFT.',
              'Pista 2: El Art. 75 ordena pagar independientemente del salario que corresponda por el descanso, un salario doble por el servicio prestado (1 + 2 = 3).'
            ],
            pista: 'Nivel 1: Art. 75 LFT suma el salario del descanso obligatorio más un salario doble adicional. → Nivel 2: En total equivale a pago triple.',
            explicacion: 'Verdadero. Por el Art. 75 de la LFT, laborar un festivo oficial genera el pago del día normal más un salario doble adicional (total 300%).'
          },
          {
            id: 'lft-js-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es el elemento jurídico indispensable que distingue una relación laboral (Art. 20 LFT) de una prestación de servicios profesionales por honorarios?',
            opciones: [
              'El monto del pago mensual',
              'La subordinación (facultad de mando del patrón y deber de obediencia del trabajador)',
              'Que exista una oficina física',
              'Que el trabajador tenga título universitario'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: La LFT define la relación de trabajo como prestación de un trabajo personal subordinado.',
              'Pista 2: La subordinación (horario impuesto, dirección y mando) es el elemento determinante.'
            ],
            pista: 'Nivel 1: Art. 20 LFT: "trabajo personal subordinado". → Nivel 2: La subordinación.',
            explicacion: 'La subordinación (poder jurídico de mando del patrón correlativo al deber de obediencia del trabajador) es el elemento esencial de toda relación laboral.'
          }
        ]
      },

      /* =======================================================
         TEMA 2: AGUINALDO, VACACIONES DIGNAS Y PRIMA VACACIONAL
         ======================================================= */
      {
        id: 'lft-aguinaldo-vacaciones-prima',
        unidad: 'Unidad 2 · Prestaciones mínimas de ley',
        titulo: 'Aguinaldo, Vacaciones Dignas y Prima Vacacional',
        subtitulo: 'Art. 87 (15 días), tabla vigente de Vacaciones Dignas (Art. 76: 12 días año 1), Prima Vacacional 25% y Factor de Integración.',
        imagenOpcional: { ruta: 'img/lft-prestaciones.png', alt: 'Tabla vigente de Vacaciones Dignas y prestaciones mínimas LFT' },
        teoria: {
          introduccion: 'Todo trabajador subordinado en México tiene derecho irrenunciable a tres prestaciones mínimas anuales que además se integran en el Salario Base de Cotización (SBC) ante el IMSS.',
          parrafos: [
            '1) Aguinaldo (Art. 87 LFT): mínimo 15 días de salario diario ordinario, pagadero ANTES del 20 de diciembre de cada año. Quien no haya cumplido el año completo tiene derecho a la parte proporcional conforme a los días trabajados.',
            '2) Vacaciones Dignas (Art. 76 LFT vigente): mínimo 12 días laborables pagados al cumplir el primer año de servicios; aumentan en 2 días por cada año subsecuente hasta llegar a 20 días en el quinto año (Año 1: 12 días, Año 2: 14, Año 3: 16, Año 4: 18, Año 5: 20). A partir del sexto año aumentan 2 días por cada 5 años de servicios (Años 6–10: 22 días; 11–15: 24 días; etc.).',
            '3) Prima Vacacional (Art. 80 LFT): mínimo el 25% sobre los salarios que correspondan al trabajador durante su periodo de vacaciones. Con estas prestaciones mínimas, el Factor de Integración del primer año para el IMSS es 1.0493.'
          ],
          puntosClave: [
            'Aguinaldo (Art. 87): mínimo 15 días · fecha límite: antes del 20 de diciembre (hasta el 19 de diciembre).',
            'Vacaciones Dignas (Art. 76): Año 1 = 12 días · Año 2 = 14 · Año 3 = 16 · Año 4 = 18 · Año 5 = 20 · Años 6–10 = 22.',
            'Prima Vacacional (Art. 80): mínimo 25% del salario de los días de vacaciones.',
            'Factor de Integración año 1 (prestaciones mínimas LFT): 1 + (15/365) + (12 × 0.25 / 365) = 1.0493.'
          ],
          formulas: [
            'Aguinaldo proporcional = (Días trabajados en el año ÷ 365) × 15 × Salario diario',
            'Prima Vacacional = Días de vacaciones × Salario diario × 25%',
            'Factor de Integración = 1 + (Días aguinaldo ÷ 365) + ((Días vacaciones × % Prima vac.) ÷ 365)'
          ],
          notaMX: 'Enfoque México: fiscalmente (Art. 93 LISR), el aguinaldo está exento de ISR hasta por 30 UMAs y la prima vacacional está exenta hasta por 15 UMAs.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Tabla de Vacaciones Dignas (Art. 76 LFT) y Prestaciones Mínimas',
            descripcion: 'Escala vigente en México tras la reforma de Vacaciones Dignas y cálculo del Factor de Integración.',
            contenido: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de Vacaciones Dignas, Aguinaldo y Prima Vacacional en México">
              <rect x="6" y="6" width="548" height="208" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">PRESTACIONES MÍNIMAS DE LEY (LFT VIGENTE)</text>

              <!-- 3 tarjetas superiores -->
              <rect x="20" y="44" width="166" height="68" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="103" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#2B6500">AGUINALDO (Art. 87)</text>
              <text x="103" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#46A302">15 días mín.</text>
              <text x="103" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Antes del 20 de dic.</text>

              <rect x="197" y="44" width="166" height="68" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="280" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#0D5E87">VACACIONES (Art. 76)</text>
              <text x="280" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1899D6">12 días (Año 1)</text>
              <text x="280" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">+2 días/año hasta año 5</text>

              <rect x="374" y="44" width="166" height="68" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="457" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#7C5000">PRIMA VAC. (Art. 80)</text>
              <text x="457" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#9E6800">25% mínimo</text>
              <text x="457" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Factor IMSS Año 1: 1.0493</text>

              <!-- Escala Vacaciones Dignas -->
              <rect x="20" y="126" width="520" height="74" rx="12" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="146" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#1F1F1F">ESCALA VIGENTE DE VACACIONES DIGNAS (DÍAS LABORABLES)</text>
              <text x="64" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#777777">Año 1</text>
              <text x="64" y="186" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#1899D6">12 d</text>
              <text x="148" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#777777">Año 2</text>
              <text x="148" y="186" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#1899D6">14 d</text>
              <text x="232" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#777777">Año 3</text>
              <text x="232" y="186" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#1899D6">16 d</text>
              <text x="316" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#777777">Año 4</text>
              <text x="316" y="186" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#1899D6">18 d</text>
              <text x="400" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#777777">Año 5</text>
              <text x="400" y="186" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#46A302">20 d</text>
              <text x="488" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#777777">Años 6–10</text>
              <text x="488" y="186" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#46A302">22 d</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Cálculo de aguinaldo, vacaciones y prima vacacional (Año 2)',
          enunciado: 'Un contador junior cumple exactamente 2 años de antigüedad con prestaciones mínimas de ley y un salario diario ordinario de $500 MXN. Calcula su aguinaldo anual, sus días y pago de vacaciones, su prima vacacional y su Factor de Integración del año 2.',
          pasos: [
            {
              titulo: 'Calcular el Aguinaldo (Art. 87 LFT)',
              detalle: 'Al haber trabajado el año completo le corresponden 15 días de salario diario.',
              calculo: 'Aguinaldo = 15 días × $500 = $7,500 MXN (antes del 20 de diciembre)'
            },
            {
              titulo: 'Determinar Vacaciones Dignas (Año 2) y Prima Vacacional (Art. 76 y 80)',
              detalle: 'Para el segundo año de antigüedad corresponden 14 días laborables de vacaciones y un 25% de prima vacacional sobre esos días.',
              calculo: 'Vacaciones = 14 días × $500 = $7,000 | Prima Vacacional = $7,000 × 25% = $1,750 MXN'
            },
            {
              titulo: 'Calcular el Factor de Integración para el SBC (Año 2)',
              detalle: 'Se integra 1 unidad más la proporción diaria de aguinaldo (15/365) y de prima vacacional ((14 × 0.25)/365).',
              calculo: 'Factor Año 2 = 1 + (15/365) + (3.5/365) = 1 + 0.0411 + 0.0096 = 1.0507'
            }
          ],
          resultado: 'Aguinaldo $7,500 MXN, Vacaciones 14 días ($7,000), Prima Vacacional $1,750 MXN y Factor de Integración de 1.0507.'
        },
        ejercicios: [
          {
            id: 'lft-avp-q1',
            tipo: 'opcion_multiple',
            pregunta: 'De acuerdo con el Artículo 76 vigente de la LFT (Vacaciones Dignas), ¿cuántos días de vacaciones corresponden a un trabajador al cumplir su PRIMER año y su TERCER año de servicios?',
            opciones: [
              'Año 1: 6 días · Año 3: 10 días',
              'Año 1: 12 días · Año 3: 16 días',
              'Año 1: 10 días · Año 3: 14 días',
              'Año 1: 15 días · Año 3: 20 días'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Con Vacaciones Dignas el primer año subió de 6 a 12 días, sumando 2 días por año hasta el año 5.',
              'Pista 2: Año 1 = 12, Año 2 = 14, Año 3 = 16.'
            ],
            pista: 'Nivel 1: Empieza en 12 días en Año 1 y suma +2 cada año. → Nivel 2: Año 1 = 12 días; Año 3 = 16 días.',
            explicacion: 'La escala vigente del Art. 76 LFT otorga 12 días en el primer año, 14 en el segundo y 16 en el tercer año.'
          },
          {
            id: 'lft-avp-q2',
            tipo: 'numerico',
            pregunta: 'Un empleado con salario diario de $400 MXN cumple su primer año de servicio (12 días de vacaciones). ¿Cuánto le corresponde de Prima Vacacional mínima (25%, Art. 80 LFT)?',
            respuestaCorrecta: 1200,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Calcula primero el salario de sus 12 días de vacaciones: 12 × 400 = $4,800.',
              'Pista 2: Aplica el 25% a $4,800 (4,800 × 0.25).'
            ],
            pista: 'Nivel 1: Vacaciones = 12 × $400 = $4,800. → Nivel 2: Prima Vacacional = 4,800 × 0.25.',
            explicacion: 'Salario de vacaciones = 12 × $400 = $4,800; Prima Vacacional (25%) = $1,200 MXN.'
          },
          {
            id: 'lft-avp-q3',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es la fecha límite legal establecida en el Artículo 87 de la LFT para pagar el aguinaldo en México?',
            opciones: [
              'Antes del 15 de diciembre',
              'Antes del 20 de diciembre',
              'El 31 de diciembre',
              'El 30 de noviembre'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: El Art. 87 LFT dice textualmente "deberá pagarse antes del día veinte de diciembre".',
              'Pista 2: Fecha límite: antes del 20 de diciembre (a más tardar el 19).'
            ],
            pista: 'Nivel 1: Revisa la redacción exacta del Art. 87 LFT. → Nivel 2: Antes del 20 de diciembre.',
            explicacion: 'El Art. 87 de la LFT ordena pagar el aguinaldo anual (mínimo 15 días de salario) antes del 20 de diciembre.'
          },
          {
            id: 'lft-avp-q4',
            tipo: 'numerico',
            pregunta: 'Una trabajadora con salario diario de $600 MXN laboró exactamente la mitad del año (182.5 días de 365) antes de diciembre. ¿Cuánto le corresponde de aguinaldo proporcional (base 15 días)?',
            respuestaCorrecta: 4500,
            tolerancia: 1,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: El aguinaldo anual completo sería 15 × $600 = $9,000.',
              'Pista 2: Como trabajó exactamente medio año (0.5), le corresponde la mitad de $9,000.'
            ],
            pista: 'Nivel 1: Aguinaldo completo = 15 × $600 = $9,000. → Nivel 2: Medio año trabajado = $9,000 × 0.5.',
            explicacion: 'Proporción = 182.5 ÷ 365 = 0.5; 0.5 × 15 días = 7.5 días × $600 = $4,500 MXN.'
          },
          {
            id: 'lft-avp-q5',
            tipo: 'opcion_multiple',
            pregunta: 'Con prestaciones mínimas vigentes de la LFT (15 días de aguinaldo, 12 días de vacaciones y 25% de prima vacacional), ¿cuál es el Factor de Integración del primer año para el IMSS?',
            opciones: ['1.0452', '1.0493', '1.0800', '1.1500'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: 1.0452 era el factor antiguo cuando había solo 6 días de vacaciones.',
              'Pista 2: Con 12 días de vacaciones: 1 + (15/365) + (12 × 0.25 / 365) = 1 + 0.0411 + 0.0082 = 1.0493.'
            ],
            pista: 'Nivel 1: 1.0452 quedó atrás con la reforma de 12 días de vacaciones. → Nivel 2: 1 + (15 + 3)/365 = 1.0493.',
            explicacion: 'Con Vacaciones Dignas (12 días en año 1), el factor mínimo de integración subió de 1.0452 a 1.0493.'
          }
        ]
      },

      /* =======================================================
         TEMA 3: PTU (PARTICIPACIÓN DE UTILIDADES)
         ======================================================= */
      {
        id: 'lft-ptu',
        unidad: 'Unidad 3 · Reparto de utilidades',
        titulo: 'Participación de los Trabajadores en las Utilidades (PTU)',
        subtitulo: '10% de la renta gravable, reparto 50% días / 50% salarios, tope Art. 127 fracc. VIII y plazos (30 mayo / 29 junio).',
        imagenOpcional: { ruta: 'img/lft-ptu.png', alt: 'Mecánica de reparto y tope legal de la PTU en México' },
        teoria: {
          introduccion: 'La PTU es un derecho constitucional (Art. 123 Apartado A fracc. IX) y laboral (Arts. 117–131 LFT) por el cual las empresas reparten el 10% de su renta gravable (utilidad fiscal base PTU) entre sus trabajadores.',
          parrafos: [
            'Plazos obligatorios (Art. 122 LFT): la PTU debe pagarse dentro de los 60 días siguientes a la fecha límite de la declaración anual → 30 de mayo para patrones Personas Morales y 29 de junio para patrones Personas Físicas.',
            'Mecánica de reparto (Art. 123 LFT): el monto total del 10% se divide en DOS PARTES IGUALES: el 50% se reparte en proporción a los días trabajados por cada empleado en el año (sin importar el sueldo), y el otro 50% en proporción a los salarios cuota diaria devengados. Por la reforma de 2021 (Art. 127 fracc. VIII LFT), la PTU individual tiene un tope máximo equivalente a 3 meses de salario del trabajador O el promedio de la PTU recibida en los últimos 3 años, aplicándose el monto que resulte MÁS FAVORABLE al trabajador.'
          ],
          puntosClave: [
            'Porcentaje nacional vigente: 10% sobre la renta gravable (Art. 9 LISR).',
            'Fechas límite: 30 de mayo (Personas Morales) y 29 de junio (Personas Físicas).',
            'Reparto Art. 123 LFT: 50% proporcional a días trabajados + 50% proporcional a salarios devengados.',
            'Excluidos (Art. 126 y 127 LFT): empresas de nueva creación en su 1.er año, directores/administradores generales, y trabajadores eventuales que laboraron menos de 60 días.'
          ],
          formulas: [
            'PTU a repartir = Renta gravable × 10%',
            'Tope individual (Art. 127-VIII) = Máximo entre (3 meses de salario) y (Promedio PTU últimos 3 años)'
          ],
          notaMX: 'Enfoque México: la PTU pagada está exenta de ISR para el trabajador hasta por 15 UMAs (Art. 93 fracc. XIV LISR) y para la empresa es disminuible de la Utilidad Fiscal del año en que se paga.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Mecánica de Reparto 50/50 y Tope Legal de la PTU (LFT)',
            descripcion: 'Desde el 10% de la utilidad fiscal hasta el pago individual topado al beneficio mayor.',
            contenido: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mecánica de reparto 50/50 y tope legal de la PTU en México">
              <rect x="6" y="6" width="548" height="208" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">REPARTO DE PTU EN MÉXICO (ARTS. 122, 123 Y 127 LFT)</text>

              <!-- Base 10% -->
              <rect x="135" y="42" width="290" height="36" rx="10" fill="#D7FFB8" stroke="#58CC02" stroke-width="2.5"/>
              <text x="280" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="900" fill="#2B6500">PTU TOTAL = 10% DE LA RENTA GRAVABLE</text>

              <!-- División 50 / 50 -->
              <line x1="210" y1="78" x2="145" y2="100" stroke="#1899D6" stroke-width="2.5"/>
              <line x1="350" y1="78" x2="415" y2="100" stroke="#CC7800" stroke-width="2.5"/>

              <rect x="20" y="102" width="248" height="54" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="144" y="123" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#0D5E87">50% POR DÍAS TRABAJADOS</text>
              <text x="144" y="142" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Factor = (50% PTU) ÷ Total días laborados</text>

              <rect x="292" y="102" width="248" height="54" rx="12" fill="#FFF1DB" stroke="#FF9600" stroke-width="2"/>
              <text x="416" y="123" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#B86B00">50% POR SALARIOS DEVENGADOS</text>
              <text x="416" y="142" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Factor = (50% PTU) ÷ Total salarios cuota diaria</text>

              <!-- Tope y fechas -->
              <rect x="20" y="168" width="520" height="34" rx="10" fill="#FFFFFF" stroke="#CE82FF" stroke-width="2"/>
              <text x="280" y="189" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#682B99">Tope Art. 127-VIII: Mayor entre 3 meses salario o promedio 3 años · Fechas: 30 May (PM) / 29 Jun (PF)</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Reparto 50/50 y aplicación del tope Art. 127 fracc. VIII',
          enunciado: 'Una empresa tiene Renta Gravable de $1,000,000 MXN (PTU a repartir = $100,000) y 2 trabajadores que laboraron 365 días cada uno: Ana (salario anual $120,000; $10,000/mes; promedio PTU 3 años $25,000) y Luis (salario anual $280,000). Calcula la PTU de Ana y verifica su tope legal.',
          pasos: [
            {
              titulo: 'Dividir la PTU en dos mitades iguales ($50,000 y $50,000)',
              detalle: 'Se asignan $50,000 para repartir por días trabajados (total 730 días) y $50,000 por salarios devengados (total $400,000).',
              calculo: '50% Días = $50,000 ÷ 730 = $68.4932/día | 50% Salarios = $50,000 ÷ $400,000 = 0.125 por peso'
            },
            {
              titulo: 'Calcular la PTU aritmética de Ana antes del tope',
              detalle: 'Ana suma su parte por 365 días (la mitad exacta: $25,000) más su parte por $120,000 de salarios.',
              calculo: 'PTU Ana = $25,000 (días) + ($120,000 × 0.125 = $15,000 salarios) = $40,000 MXN'
            },
            {
              titulo: 'Aplicar el tope más favorable del Art. 127 fracc. VIII LFT',
              detalle: 'Se comparan 3 meses de salario de Ana ($10,000 × 3 = $30,000) contra su promedio de PTU de los últimos 3 años ($25,000). El más favorable es $30,000; como $40,000 supera el tope, recibe $30,000.',
              calculo: 'Tope favorable = máx($30,000, $25,000) = $30,000 → Ana recibe $30,000 MXN'
            }
          ],
          resultado: 'Aunque el cálculo aritmético arrojó $40,000, por el tope del Art. 127 fracc. VIII Ana recibe $30,000 MXN (3 meses de salario, superior a su promedio de $25,000).'
        },
        ejercicios: [
          {
            id: 'lft-ptu-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuáles son las fechas límite legales en México para pagar la PTU cuando el patrón es Persona Moral y cuando es Persona Física?',
            opciones: [
              '31 de marzo (PM) y 30 de abril (PF)',
              '30 de mayo (PM) y 29 de junio (PF)',
              '15 de julio (PM) y 15 de agosto (PF)',
              '20 de diciembre para ambos'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: El Art. 122 LFT da 60 días naturales posteriores al vencimiento de la declaración anual.',
              'Pista 2: 31 marzo + 60 días = 30 mayo (PM); 30 abril + 60 días = 29 junio (PF).'
            ],
            pista: 'Nivel 1: Son 60 días después de la declaración anual (marzo PM / abril PF). → Nivel 2: 30 de mayo (PM) y 29 de junio (PF).',
            explicacion: 'Conforme al Art. 122 LFT, el reparto debe efectuarse dentro de los 60 días siguientes a la fecha límite del impuesto anual: 30 de mayo (PM) y 29 de junio (PF).'
          },
          {
            id: 'lft-ptu-q2',
            tipo: 'numerico',
            pregunta: 'Una S.A. de C.V. con 4 años operando determinó una Renta Gravable base PTU de $1,850,000 MXN. ¿Cuánto es el monto total de PTU (10%) a repartir entre sus trabajadores?',
            respuestaCorrecta: 185000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: El porcentaje vigente fijado por la Comisión Nacional para la PTU es del 10%.',
              'Pista 2: Calcula 1,850,000 × 0.10.'
            ],
            pista: 'Nivel 1: PTU total = 10% de la renta gravable. → Nivel 2: 1,850,000 × 0.10.',
            explicacion: '10% de $1,850,000 = $185,000 MXN a repartir (50% por días trabajados y 50% por salarios devengados).'
          },
          {
            id: 'lft-ptu-q3',
            tipo: 'opcion_multiple',
            pregunta: 'De acuerdo con el Art. 127 fracc. VIII de la LFT, el monto máximo individual de PTU equivale a:',
            opciones: [
              '15 días de salario mínimo únicamente',
              '3 meses de salario del trabajador o el promedio de la PTU recibida en los últimos 3 años, aplicando lo que resulte más favorable al trabajador',
              '1 mes de salario sin excepciones',
              'No existe ningún límite en la LFT'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Se comparan dos parámetros de 3 unidades (3 meses de salario vs promedio de 3 años).',
              'Pista 2: Siempre se elige el monto que más beneficie al trabajador.'
            ],
            pista: 'Nivel 1: Compara 3 meses de salario contra el promedio de los últimos 3 años. → Nivel 2: Aplica el que sea más favorable al trabajador.',
            explicacion: 'El Art. 127 fracc. VIII establece el tope de 3 meses de salario o el promedio de la PTU recibida en los últimos 3 años, eligiendo el más favorable al trabajador.'
          },
          {
            id: 'lft-ptu-q4',
            tipo: 'opcion_multiple',
            pregunta: '¿Quién de los siguientes NO tiene derecho a participar en el reparto de utilidades (PTU) según los Arts. 126 y 127 de la LFT?',
            opciones: [
              'Una empleada de planta que trabajó 8 meses del año',
              'Un trabajador en incapacidad por riesgo de trabajo',
              'El Director General / Administrador General de la empresa y trabajadores eventuales con menos de 60 días laborados',
              'Una trabajadora que estuvo en incapacidad por maternidad'
            ],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: Las madres trabajadoras en maternidad y los accidentados por riesgo laboral SÍ se consideran activos para PTU (Art. 127 fracc. IV).',
              'Pista 2: Están excluidos los directores/administradores generales (Art. 127-I) y eventuales con menos de 60 días (Art. 127-VII).'
            ],
            pista: 'Nivel 1: Maternidad y riesgos de trabajo sí cuentan para PTU. → Nivel 2: Quedan excluidos directores generales y eventuales < 60 días.',
            explicacion: 'El Art. 127 excluye a directores, administradores y gerentes generales (fracc. I) y a trabajadores eventuales que hayan trabajado menos de 60 días (fracc. VII).'
          },
          {
            id: 'lft-ptu-q5',
            tipo: 'verdadero_falso',
            pregunta: 'Las empresas de nueva creación están exceptuadas de repartir PTU durante su primer año de funcionamiento conforme al Art. 126 fracción I de la LFT.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Revisa las excepciones legales del Artículo 126 de la LFT.',
              'Pista 2: La fracción I exime a las empresas de nueva creación durante su primer año (y dos años si elaboran un producto nuevo).'
            ],
            pista: 'Nivel 1: Art. 126 LFT protege a empresas recién constituidas. → Nivel 2: Sí, están exceptuadas durante su primer año de funcionamiento.',
            explicacion: 'Verdadero. El Art. 126 fracc. I de la LFT exceptúa del reparto de utilidades a las empresas de nueva creación durante el primer año de funcionamiento.'
          }
        ]
      },

      /* =======================================================
         TEMA 4: FINIQUITO E INDEMNIZACIÓN (LIQUIDACIÓN)
         ======================================================= */
      {
        id: 'lft-finiquito-indemnizacion',
        unidad: 'Unidad 4 · Terminación laboral',
        titulo: 'Cálculo de Finiquito e Indemnización (Liquidación)',
        subtitulo: 'Renuncia voluntaria vs despido injustificado: partes proporcionales, 90 días constitucionales (Art. 48/89) y Prima de Antigüedad (Art. 162).',
        imagenOpcional: { ruta: 'img/lft-finiquito-liquidacion.png', alt: 'Comparativa entre Finiquito y Liquidación conforme a la LFT' },
        teoria: {
          introduccion: 'Al concluir una relación laboral en México es fundamental distinguir si procede únicamente un FINIQUITO o si además corresponde una LIQUIDACIÓN (indemnización), pues el costo contable y legal cambia drásticamente.',
          parrafos: [
            '1) Finiquito (aplica SIEMPRE: renuncia voluntaria, término de contrato temporal o despido justificado Art. 47 LFT): incluye los días trabajados pendientes de pago + aguinaldo proporcional + vacaciones pendientes y proporcionales + prima vacacional (25%) sobre dichas vacaciones. En renuncia voluntaria, la Prima de Antigüedad (12 días/año) SOLO se paga si el trabajador tiene 15 años o más de servicio (Art. 162 fracc. III LFT).',
            '2) Liquidación / Indemnización (aplica en DESPIDO INJUSTIFICADO o rescisión imputable al patrón Art. 51 LFT): incluye TODO el finiquito MÁS: (a) Indemnización constitucional de 3 meses (90 días) de Salario Diario Integrado (Arts. 48 y 89 LFT); (b) Prima de Antigüedad de 12 días por cada año trabajado (y parte proporcional), SIN importar si tiene menos de 15 años, calculada con el salario diario topado al DOBLE DEL SALARIO MÍNIMO general vigente (Arts. 162 y 486 LFT); y (c) en su caso, 20 días por año si procede exención de reinstalación (Art. 50 LFT).'
          ],
          puntosClave: [
            'Finiquito = Salarios devengados + Aguinaldo prop. + Vacaciones prop. + Prima vacacional 25% (+ Prima antigüedad solo si renuncia con ≥ 15 años).',
            'Liquidación (despido injustificado) = Finiquito + 90 días de SDI + Prima de antigüedad (12 días/año, sin requisito de 15 años).',
            'Tope de Prima de Antigüedad (Art. 162 y 486 LFT): si el salario diario del trabajador rebasa 2 salarios mínimos, se calcula con el tope de 2 veces el salario mínimo.',
            'Base de la indemnización de 90 días (Art. 89 LFT): Salario Diario Integrado (SDI), NO el salario cuota diaria simple.'
          ],
          formulas: [
            'Indemnización constitucional = 90 días × Salario Diario Integrado (SDI)',
            'Prima de Antigüedad = (Años trabajados × 12 días) × Mín(Salario Diario, 2 × Salario Mínimo)'
          ],
          notaMX: 'Enfoque México: fiscalmente (Art. 93 fracc. XIII LISR), los pagos por separación (indemnización y prima de antigüedad) gozan de una exención de ISR de hasta 90 UMAs por cada año de servicio (fracción mayor a 6 meses cuenta como año completo).'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Comparativa técnica: Finiquito vs Liquidación (LFT México)',
            descripcion: 'Qué conceptos se pagan en renuncia voluntaria frente a un despido injustificado.',
            contenido: `<svg viewBox="0 0 560 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa entre Finiquito y Liquidación según la LFT">
              <rect x="6" y="6" width="548" height="213" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">FINIQUITO vs LIQUIDACIÓN (INDEMNIZACIÓN LFT)</text>

              <!-- Finiquito -->
              <rect x="20" y="46" width="248" height="158" rx="14" fill="#FFFFFF" stroke="#1CB0F6" stroke-width="2.5"/>
              <rect x="20" y="46" width="248" height="32" rx="12" fill="#DDF4FF"/>
              <text x="144" y="67" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="900" fill="#0D5E87">FINIQUITO (Renuncia / Justif.)</text>
              <text x="34" y="98" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#1F1F1F">✓ Días trabajados no pagados</text>
              <text x="34" y="118" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#1F1F1F">✓ Aguinaldo proporcional (15 d)</text>
              <text x="34" y="138" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#1F1F1F">✓ Vacaciones + Prima vac. (25%)</text>
              <text x="34" y="158" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#777777">• Prima antigüedad: SOLO si</text>
              <text x="44" y="173" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#777777">renuncia con ≥ 15 años (Art. 162)</text>
              <text x="34" y="194" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#EA2B2B">✕ Sin indemnización de 90 días</text>

              <!-- Liquidación -->
              <rect x="292" y="46" width="248" height="158" rx="14" fill="#FFFFFF" stroke="#FF4B4B" stroke-width="2.5"/>
              <rect x="292" y="46" width="248" height="32" rx="12" fill="#FFDFE0"/>
              <text x="416" y="67" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="900" fill="#A61717">LIQUIDACIÓN (Despido Injust.)</text>
              <text x="306" y="98" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#0D5E87">+ TODO lo del Finiquito</text>
              <text x="306" y="120" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#A61717">✓ 90 días de SDI (Art. 48/89)</text>
              <text x="306" y="140" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#A61717">✓ Prima de Antigüedad (12 d/año)</text>
              <text x="316" y="156" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#555555">(Aun con &lt; 15 años; tope 2 SM)</text>
              <text x="306" y="176" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">• 20 días/año si no hay reinstal.</text>
              <text x="306" y="194" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#46A302">Exención ISR: 90 UMAs/año (93-XIII)</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Liquidación por despido injustificado (2 años exactos)',
          enunciado: 'Un trabajador es despedido injustificadamente al cumplir exactamente 2 años de servicio (supón que ya cobró su quincena, aguinaldo y vacaciones previas). Su salario diario es de $400 MXN, su SDI es de $420 MXN y el tope de 2 salarios mínimos es de $557.60 MXN. Calcula su Indemnización Constitucional y su Prima de Antigüedad.',
          pasos: [
            {
              titulo: 'Calcular la Indemnización Constitucional de 3 meses (90 días de SDI)',
              detalle: 'Por Art. 48 y 89 LFT, se multiplica 90 días por el Salario Diario Integrado ($420).',
              calculo: 'Indemnización (90 días) = 90 × $420 = $37,800 MXN'
            },
            {
              titulo: 'Verificar el tope salarial de la Prima de Antigüedad (Art. 162 y 486)',
              detalle: 'Comparamos su salario diario ($400) contra el doble del salario mínimo ($557.60). Como $400 NO excede el tope, se usa su salario diario real de $400.',
              calculo: 'Base Prima de Antigüedad = Mín($400, $557.60) = $400 MXN/día'
            },
            {
              titulo: 'Calcular 12 días por cada año trabajado (2 años = 24 días)',
              detalle: 'Al tratarse de despido injustificado SÍ procede la prima de antigüedad aunque tenga menos de 15 años.',
              calculo: 'Prima de Antigüedad = 2 años × 12 días × $400 = 24 × $400 = $9,600 | Total separación = $37,800 + $9,600 = $47,400 MXN'
            }
          ],
          resultado: 'Además de sus partes proporcionales de finiquito, recibe $37,800 de indemnización constitucional y $9,600 de prima de antigüedad ($47,400 MXN de separación).'
        },
        ejercicios: [
          {
            id: 'lft-fi-q1',
            tipo: 'opcion_multiple',
            pregunta: 'Una trabajadora renuncia voluntariamente tras 6 años de antigüedad en una empresa. ¿Tiene derecho a recibir Prima de Antigüedad (12 días por año) y 90 días de indemnización?',
            opciones: [
              'Sí a ambos conceptos',
              'No a ninguno de los dos: en renuncia voluntaria no hay 90 días y la prima de antigüedad solo procede al cumplir 15 años o más (Art. 162-III LFT)',
              'Sí a los 90 días, pero no a la prima de antigüedad',
              'Sí a la prima de antigüedad desde el primer año en renuncia voluntaria'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Recuerda que 90 días es por despido injustificado, no por renuncia voluntaria.',
              'Pista 2: En separación voluntaria, el Art. 162 fracc. III exige al menos 15 años de servicios para cobrar prima de antigüedad.'
            ],
            pista: 'Nivel 1: En renuncia voluntaria solo corresponde Finiquito. → Nivel 2: Sin 90 días, y la prima de antigüedad exige ≥ 15 años en renuncia.',
            explicacion: 'En renuncia voluntaria con menos de 15 años solo corresponde Finiquito (días trabajados + partes proporcionales de aguinaldo, vacaciones y prima vacacional).'
          },
          {
            id: 'lft-fi-q2',
            tipo: 'numerico',
            pregunta: 'Un empleado con Salario Diario Integrado (SDI) de $500 MXN es despedido injustificadamente. ¿Cuánto le corresponde únicamente por concepto de Indemnización Constitucional de 3 meses (90 días)?',
            respuestaCorrecta: 45000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: La indemnización constitucional equivale a 3 meses = 90 días de SDI (Arts. 48 y 89 LFT).',
              'Pista 2: Multiplica 90 × 500.'
            ],
            pista: 'Nivel 1: Indemnización constitucional = 90 días × SDI. → Nivel 2: 90 × 500.',
            explicacion: '90 días × $500 SDI = $45,000 MXN por concepto de indemnización constitucional.'
          },
          {
            id: 'lft-fi-q3',
            tipo: 'numerico',
            pregunta: 'Un gerente que gana $1,200 MXN diarios es despedido injustificadamente tras cumplir 5 años exactos. Si el doble del salario mínimo (tope legal Art. 486 LFT) es de $550 MXN diarios, ¿cuánto le corresponde de Prima de Antigüedad (12 días/año)?',
            respuestaCorrecta: 33000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Como $1,200 supera el tope de 2 SM ($550), la base diaria se topa obligatoriamente en $550.',
              'Pista 2: 5 años × 12 días = 60 días; multiplica 60 × $550.'
            ],
            pista: 'Nivel 1: Usa la cuota topada de $550 (no $1,200). → Nivel 2: (5 × 12 = 60 días) × $550.',
            explicacion: 'Total de días = 5 años × 12 = 60 días; al exceder el salario el tope de 2 SM, se usa $550 × 60 = $33,000 MXN.'
          },
          {
            id: 'lft-fi-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Si un trabajador es despedido JUSTIFICADAMENTE por incurrir en una causal del Art. 47 de la LFT, pierde su derecho a cobrar los días ya trabajados, su aguinaldo proporcional y sus vacaciones proporcionales.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Distingue entre indemnización (90 días) y prestaciones ya devengadas (finiquito).',
              'Pista 2: Incluso en despido justificado, el finiquito (días laborados, aguinaldo y vacaciones proporcionales) es irrenunciable y SIEMPRE se paga.'
            ],
            pista: 'Nivel 1: El despido justificado exime de los 90 días, NO de lo ya trabajado. → Nivel 2: El finiquito siempre se paga.',
            explicacion: 'Falso. El finiquito (salarios devengados, aguinaldo proporcional, vacaciones y prima vacacional) corresponde a derechos ya ganados y se paga siempre, incluso en despido justificado.'
          },
          {
            id: 'lft-fi-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué salario debe tomarse como base para calcular la indemnización constitucional de 90 días conforme al Artículo 89 de la LFT?',
            opciones: [
              'El salario mínimo general únicamente',
              'El Salario Diario Integrado (SDI), que incluye cuota diaria y prestaciones como aguinaldo y prima vacacional',
              'El salario neto después de restar ISR e IMSS',
              'Únicamente las comisiones sin sueldo base'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Revisa los Artículos 84 y 89 de la LFT.',
              'Pista 2: Las indemnizaciones se calculan con el Salario Diario Integrado (Art. 84 y 89 LFT).'
            ],
            pista: 'Nivel 1: Art. 89 LFT remite al salario integrado del Art. 84. → Nivel 2: Salario Diario Integrado (SDI).',
            explicacion: 'Conforme a los Arts. 84 y 89 de la LFT, el monto de las indemnizaciones se determina con el Salario Diario Integrado (cuota diaria + prestaciones).'
          },
          {
            id: 'lft-fi-q6',
            tipo: 'opcion_multiple',
            pregunta: 'En materia de ISR (Art. 93 fracción XIII LISR), ¿hasta cuántas UMAs por cada año de servicio están exentos los ingresos por indemnización y prima de antigüedad al término de la relación laboral?',
            opciones: ['15 UMAs', '30 UMAs', '90 UMAs por cada año de servicio', 'Están 100% gravados sin exención'],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: 15 UMAs es prima vacacional/PTU y 30 UMAs es aguinaldo.',
              'Pista 2: Para pagos por separación (indemnización y prima de antigüedad) la exención es de 90 UMAs por cada año de servicio.'
            ],
            pista: 'Nivel 1: 15 UMAs = prima vac./PTU; 30 UMAs = aguinaldo. → Nivel 2: Separación laboral = 90 UMAs por año de servicio.',
            explicacion: 'El Art. 93 fracc. XIII de la LISR exenta hasta 90 veces la UMA por cada año de servicio (considerando año completo toda fracción mayor a 6 meses).'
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
