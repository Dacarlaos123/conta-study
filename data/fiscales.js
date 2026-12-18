'use strict';

(() => {
  const MODULE = {
    id: 'fiscales',
    titulo: 'Derecho Fiscal',
    descripcion: 'Código Fiscal de la Federación (CFF), ISR, IVA, deducciones autorizadas, retenciones, plazos, recargos y actualizaciones en México.',
    temas: [
      /* =======================================================
         TEMA 1: CÓDIGO FISCAL DE LA FEDERACIÓN (CFF)
         ======================================================= */
      {
        id: 'fisc-cff-contribuciones',
        unidad: 'Unidad 1 · Código Fiscal de la Federación',
        titulo: 'CFF: Contribuciones, accesorios y elementos del impuesto',
        subtitulo: 'Art. 2 CFF (4 contribuciones y accesorios), Art. 5 (aplicación estricta), CFDI (Art. 29) y facultades del SAT (Art. 42).',
        imagenOpcional: { ruta: 'img/fisc-cff.png', alt: 'Clasificación de contribuciones y accesorios según el Art. 2 CFF' },
        teoria: {
          introduccion: 'El Código Fiscal de la Federación (CFF) es la ley marco supletoria que regula la relación jurídica entre los contribuyentes y el fisco federal (SAT) en México, desde la clasificación de las contribuciones hasta las auditorías.',
          parrafos: [
            'El Art. 2 del CFF clasifica las contribuciones en 4 categorías: (I) Impuestos (como ISR, IVA, IEPS), (II) Aportaciones de Seguridad Social (cuotas al IMSS e INFONAVIT), (III) Contribuciones de Mejoras (obras públicas que benefician directamente inmuebles) y (IV) Derechos (pagos por usar bienes de la Nación o recibir servicios públicos como pasaporte o actas). Sus accesorios son: recargos, sanciones (multas), gastos de ejecución y la indemnización del 20% por cheque devuelto.',
            'El Art. 5 del CFF establece el principio de aplicación estricta para los 5 elementos esenciales de toda contribución: Sujeto, Objeto, Base, Tasa o Tarifa (y época de pago). Finalmente, el Art. 42 CFF otorga al SAT facultades de comprobación, destacando la Visita Domiciliaria, la Revisión de Gabinete y la Revisión Electrónica vía Buzón Tributario.'
          ],
          puntosClave: [
            '4 contribuciones (Art. 2 CFF): Impuestos, Aportaciones de Seguridad Social, Contribuciones de Mejoras y Derechos.',
            'Accesorios de las contribuciones: recargos, sanciones/multas, gastos de ejecución e indemnización del 20% por cheque no pagado.',
            'Aplicación estricta (Art. 5 CFF): Sujeto, Objeto, Base, Tasa/Tarifa.',
            'Principio de autodeterminación (Art. 6 CFF): corresponde al propio contribuyente calcular y enterar sus impuestos.'
          ],
          formulas: [
            'Elementos esenciales (Art. 5 CFF) = Sujeto + Objeto + Base + Tasa o Tarifa',
            'Crédito fiscal (Art. 4 CFF) = Contribución principal + Actualización + Accesorios'
          ],
          notaMX: 'Enfoque México: la obligación de contribuir al gasto público de manera proporcional y equitativa nace del Artículo 31 fracción IV de la Constitución Política de los Estados Unidos Mexicanos.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Estructura de Contribuciones y Accesorios (Art. 2 y Art. 5 CFF)',
            descripcion: 'Clasificación fiscal fundamental y los elementos de aplicación estricta.',
            contenido: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clasificación de contribuciones y accesorios en el CFF">
              <rect x="6" y="6" width="548" height="208" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">CONTRIBUCIONES Y ACCESORIOS (ART. 2 CFF)</text>

              <!-- 4 contribuciones -->
              <rect x="18" y="44" width="124" height="74" rx="12" fill="#D9FBF2" stroke="#00CD9C" stroke-width="2"/>
              <text x="80" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#007358">1. IMPUESTOS</text>
              <text x="80" y="85" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">ISR, IVA, IEPS</text>
              <text x="80" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="9.5" font-weight="700" fill="#555555">(Sin contraprestación)</text>

              <rect x="152" y="44" width="124" height="74" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="214" y="63" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#0D5E87">2. APORTACIONES</text>
              <text x="214" y="77" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#0D5E87">SEG. SOCIAL</text>
              <text x="214" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">IMSS · INFONAVIT</text>

              <rect x="286" y="44" width="124" height="74" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="348" y="63" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#7C5000">3. CONTRIB. DE</text>
              <text x="348" y="77" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#7C5000">MEJORAS</text>
              <text x="348" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Obra pública directa</text>

              <rect x="420" y="44" width="122" height="74" rx="12" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2"/>
              <text x="481" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#682B99">4. DERECHOS</text>
              <text x="481" y="85" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Pasaporte, actas,</text>
              <text x="481" y="100" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">bienes nacionales</text>

              <!-- Accesorios y Art. 5 -->
              <rect x="18" y="130" width="524" height="32" rx="10" fill="#FFDFE0" stroke="#FF4B4B" stroke-width="2"/>
              <text x="280" y="150" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#A61717">ACCESORIOS: Recargos · Multas (Sanciones) · Gastos de ejecución · Indem. 20% cheque</text>

              <rect x="18" y="172" width="524" height="30" rx="10" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="1.5"/>
              <text x="280" y="191" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#3C3C3C">Art. 5 CFF (Aplicación estricta): Sujeto · Objeto · Base · Tasa o Tarifa</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Clasificación de 4 pagos ante el Estado conforme al Art. 2 CFF',
          enunciado: 'Durante el mes, una empresa realiza cuatro pagos oficiales: (1) $14,500 de ISR provisional, (2) $9,200 de cuotas patronales al IMSS, (3) $2,350 por expedición de registro de marca/licencia federal, y (4) $1,810 por una multa del SAT por presentar fuera de plazo. Clasifica cada uno según el Art. 2 CFF.',
          pasos: [
            {
              titulo: 'Identificar Impuestos y Aportaciones de Seguridad Social',
              detalle: 'El ISR es un Impuesto (obligatorio sin contraprestación directa); las cuotas al IMSS son Aportaciones de Seguridad Social.',
              calculo: '(1) ISR → Impuesto (Art. 2-I) | (2) IMSS → Aportación de Seguridad Social (Art. 2-II)'
            },
            {
              titulo: 'Identificar Derechos por servicios públicos',
              detalle: 'Al pagarse a cambio de un servicio administrativo específico del Estado (registro/licencia), se trata de un Derecho.',
              calculo: '(3) Registro/licencia federal → Derecho (Art. 2-IV)'
            },
            {
              titulo: 'Identificar Accesorios de las contribuciones',
              detalle: 'La multa no es una contribución principal, sino un Accesorio (sanción) que participa de la naturaleza de la contribución.',
              calculo: '(4) Multa SAT → Accesorio de la contribución (Art. 2 último párrafo)'
            }
          ],
          resultado: 'Quedan clasificados con precisión: Impuesto (ISR), Aportación de Seguridad Social (IMSS), Derecho (licencia) y Accesorio (multa).'
        },
        ejercicios: [
          {
            id: 'fisc-cff-q1',
            tipo: 'opcion_multiple',
            pregunta: 'Conforme al Artículo 2 del Código Fiscal de la Federación, ¿en qué categoría se clasifican las cuotas obrero-patronales pagadas al IMSS y al INFONAVIT?',
            opciones: [
              'Derechos',
              'Aportaciones de Seguridad Social',
              'Contribuciones de Mejoras',
              'Aprovechamientos'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Son las cuotas destinadas específicamente a sustituir al Estado en materia de salud, pensiones y vivienda.',
              'Pista 2: Art. 2 fracción II CFF: Aportaciones de Seguridad Social.'
            ],
            pista: 'Nivel 1: Financian salud, pensiones y vivienda de trabajadores. → Nivel 2: Aportaciones de Seguridad Social (Art. 2-II CFF).',
            explicacion: 'El Art. 2 fracc. II del CFF clasifica expresamente las cuotas al IMSS y aportaciones al INFONAVIT como Aportaciones de Seguridad Social.'
          },
          {
            id: 'fisc-cff-q2',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué fundamento constitucional obliga a todos los mexicanos a contribuir al gasto público de manera proporcional y equitativa?',
            opciones: [
              'Artículo 123 apartado A',
              'Artículo 31 fracción IV',
              'Artículo 27 constitucional',
              'Artículo 14 constitucional'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Está dentro de las obligaciones de los mexicanos (Art. 31 CPEUM).',
              'Pista 2: Es el célebre Artículo 31 fracción IV de la Constitución.'
            ],
            pista: 'Nivel 1: Obligaciones de los mexicanos en la Constitución (Art. 31). → Nivel 2: Artículo 31 fracción IV.',
            explicacion: 'El Art. 31 fracc. IV de la Constitución establece los principios de destino al gasto público, legalidad, proporcionalidad y equidad tributaria.'
          },
          {
            id: 'fisc-cff-q3',
            tipo: 'opcion_multiple',
            pregunta: 'Según el Art. 5 del CFF, las disposiciones fiscales que establecen cargas a los particulares son de aplicación estricta. ¿Cuáles son los elementos esenciales de una contribución?',
            opciones: [
              'Sujeto, objeto, base, tasa o tarifa',
              'Nombre, CURP, correo y teléfono',
              'Activo, pasivo, capital e ingresos',
              'Póliza, balanza, mayor y diario'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Responden: ¿quién paga?, ¿qué grava?, ¿sobre qué monto? y ¿qué porcentaje se aplica?',
              'Pista 2: Sujeto, objeto, base y tasa o tarifa (Art. 5 CFF).'
            ],
            pista: 'Nivel 1: Quién paga, qué grava, sobre qué monto y qué porcentaje. → Nivel 2: Sujeto, objeto, base, tasa o tarifa.',
            explicacion: 'El Art. 5 del CFF establece que las normas referidas al sujeto, objeto, base, tasa o tarifa son de aplicación estricta.'
          },
          {
            id: 'fisc-cff-q4',
            tipo: 'verdadero_falso',
            pregunta: 'De acuerdo con el Art. 2 del CFF, los recargos, las sanciones (multas) y los gastos de ejecución se consideran accesorios de las contribuciones.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Revisa el último párrafo del Artículo 2 del CFF.',
              'Pista 2: Sí, junto con la indemnización del 20% por cheque devuelto, son accesorios de las contribuciones.'
            ],
            pista: 'Nivel 1: Son montos que se suman por incumplimiento o retraso. → Nivel 2: Art. 2 último párrafo CFF los define como accesorios.',
            explicacion: 'Verdadero. Recargos, sanciones, gastos de ejecución y la indemnización del Art. 21 son accesorios que siguen la naturaleza de la contribución.'
          },
          {
            id: 'fisc-cff-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué artículo del CFF faculta al SAT para practicar visitas domiciliarias, revisiones de gabinete y revisiones electrónicas?',
            opciones: ['Artículo 17-A CFF', 'Artículo 21 CFF', 'Artículo 42 CFF', 'Artículo 108 CFF'],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: 17-A es actualización, 21 es recargos y 108 es defraudación fiscal.',
              'Pista 2: Las facultades de comprobación están en el Artículo 42 del CFF.'
            ],
            pista: 'Nivel 1: Descarta 17-A (actualización) y 21 (recargos). → Nivel 2: Artículo 42 CFF (facultades de comprobación).',
            explicacion: 'El Art. 42 del CFF enlista las facultades de comprobación de las autoridades fiscales, incluyendo visitas domiciliarias, revisiones de gabinete y revisiones electrónicas.'
          }
        ]
      },

      /* =======================================================
         TEMA 2: ISR, DEDUCCIONES AUTORIZADAS Y RETENCIONES
         ======================================================= */
      {
        id: 'fisc-isr-deducciones',
        unidad: 'Unidad 2 · Impuesto sobre la Renta (LISR)',
        titulo: 'ISR, deducciones autorizadas y retenciones',
        subtitulo: 'Cálculo del Resultado Fiscal (Art. 9), requisitos de deducibilidad (Art. 27 LISR) y retenciones clave en México.',
        imagenOpcional: { ruta: 'img/fisc-isr-deducciones.png', alt: 'Embudo fiscal de ISR y requisitos de deducciones Art. 27 LISR' },
        teoria: {
          introduccion: 'El Impuesto sobre la Renta (ISR) es un impuesto directo que grava la ganancia o incremento patrimonial. Para Personas Morales (Título II LISR), se determina aplicando la tasa del 30% al Resultado Fiscal anual.',
          parrafos: [
            'Para poder restar un gasto como Deducción Autorizada (Art. 27 LISR), debe cumplir estrictamente: (1) ser estrictamente indispensable para la actividad, (2) contar con CFDI 4.0 válido, (3) pagarse mediante medio bancarizado (transferencia, cheque nominativo o tarjeta) cuando exceda de $2,000 MXN —y en el caso de COMBUSTIBLES siempre bancarizado desde $1 peso—, (4) estar debidamente registrado en contabilidad, y (5) cumplir obligaciones de retención cuando proceda.',
            'Las retenciones obligan al pagador (normalmente una Persona Moral) a descontar una parte del impuesto al proveedor o trabajador y enterarlo al SAT: en salarios aplica la tarifa del Art. 96 LISR; cuando una PF de Servicios Profesionales o Arrendamiento factura a una PM, la PM retiene el 10% de ISR (Arts. 106 y 116 LISR); y cuando una PF en RESICO factura a una PM, la PM retiene el 1.25% de ISR (Art. 113-J LISR).'
          ],
          puntosClave: [
            'Fórmula Art. 9 LISR: Utilidad Fiscal = Ingresos acumulables − Deducciones autorizadas − PTU pagada; Resultado Fiscal = Utilidad Fiscal − Pérdidas fiscales pendientes.',
            'Regla de oro Art. 27-III LISR: pagos > $2,000 MXN deben ser bancarizados (no efectivo); gasolina/diésel SIEMPRE bancarizados sin importar el monto.',
            'Retención ISR PF Honorarios / Arrendamiento → PM: 10% sobre el subtotal.',
            'Retención ISR PF RESICO → PM: 1.25% sobre el subtotal (Art. 113-J LISR).'
          ],
          formulas: [
            'Resultado Fiscal = Ingresos Acumulables − Deducciones Autorizadas − PTU Pagada − Pérdidas Fiscales',
            'ISR del Ejercicio (PM) = Resultado Fiscal × 30%'
          ],
          notaMX: 'Enfoque México: los gastos pagados en efectivo mayores a $2,000 MXN (o cualquier gasolina pagada en efectivo) se vuelven "No Deducibles" y tampoco permiten acreditar el IVA correspondiente (Art. 5-I LIVA).'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Mecánica del ISR Persona Moral (Art. 9) y Retenciones Clave',
            descripcion: 'Paso a paso desde ingresos acumulables hasta el ISR anual y tabla de retenciones.',
            contenido: `<svg viewBox="0 0 560 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mecánica de cálculo del ISR Persona Moral y retenciones clave">
              <rect x="6" y="6" width="548" height="213" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">MECÁNICA DEL ISR (ART. 9 LISR) Y RETENCIONES</text>

              <!-- Izquierda: Embudo ISR -->
              <rect x="20" y="44" width="280" height="162" rx="14" fill="#FFFFFF" stroke="#00CD9C" stroke-width="2.5"/>
              <text x="160" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#007358">CÁLCULO ANUAL PM (TÍTULO II)</text>
              <text x="34" y="88" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#1F1F1F">+ Ingresos Acumulables</text>
              <text x="34" y="106" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#EA2B2B">− Deducciones Autorizadas (Art. 27)</text>
              <text x="34" y="124" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#EA2B2B">− PTU pagada en el ejercicio</text>
              <line x1="34" y1="133" x2="284" y2="133" stroke="#E5E5E5" stroke-width="2"/>
              <text x="34" y="150" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#0D5E87">= Utilidad Fiscal (− Pérdidas ant.)</text>
              <text x="34" y="168" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#2B6500">= Resultado Fiscal × 30%</text>
              <text x="34" y="190" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#007358">→ ISR del Ejercicio (− Pagos Prov.)</text>

              <!-- Derecha: Retenciones y Bancarización -->
              <rect x="314" y="44" width="226" height="82" rx="14" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="427" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#0D5E87">RETENCIONES ISR (PM A PF)</text>
              <text x="328" y="86" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#1F1F1F">• Honorarios / Arrend.: 10% ISR</text>
              <text x="328" y="104" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#1899D6">• RESICO PF (113-J): 1.25% ISR</text>
              <text x="328" y="119" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#555555">• Nómina: Tarifa Art. 96 LISR</text>

              <rect x="314" y="136" width="226" height="70" rx="14" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="427" y="156" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#7C5000">REGLA ART. 27-III LISR</text>
              <text x="427" y="175" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#3C3C3C">Gastos &gt; $2,000 = Bancarizados</text>
              <text x="427" y="193" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#A61717">Combustibles = SIEMPRE banco ($1+)</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Cálculo de ISR anual PM y retención de recibo RESICO PF',
          enunciado: 'Parte A: Una S.A. de C.V. tuvo en el año Ingresos Acumulables por $1,500,000, Deducciones Autorizadas por $950,000, PTU pagada por $50,000 y Pérdidas Fiscales de años previos por $100,000. Parte B: Además, contrata a un consultor en RESICO PF que le factura $20,000 más IVA (16%). Calcula el ISR anual de la PM y el ISR a retener al consultor.',
          pasos: [
            {
              titulo: 'Determinar la Utilidad Fiscal y el Resultado Fiscal (Parte A)',
              detalle: 'Se restan las deducciones y la PTU pagada para obtener la Utilidad Fiscal, y después se amortizan las pérdidas fiscales pendientes.',
              calculo: 'Utilidad Fiscal = $1,500,000 − $950,000 − $50,000 = $500,000 | Resultado Fiscal = $500,000 − $100,000 = $400,000'
            },
            {
              titulo: 'Aplicar la tasa del 30% al Resultado Fiscal (Art. 9 LISR)',
              detalle: 'Se multiplica el Resultado Fiscal de $400,000 por el 30%.',
              calculo: 'ISR del Ejercicio = $400,000 × 0.30 = $120,000 MXN'
            },
            {
              titulo: 'Calcular la retención de ISR al consultor RESICO PF (Parte B)',
              detalle: 'Por Art. 113-J LISR, cuando una PM paga a una PF en RESICO debe retener el 1.25% sobre el subtotal sin IVA ($20,000).',
              calculo: 'Retención ISR (1.25%) = $20,000 × 0.0125 = $250 MXN'
            }
          ],
          resultado: 'El ISR anual de la S.A. de C.V. es de $120,000 MXN y la retención de ISR en el CFDI del consultor RESICO PF es de $250 MXN.'
        },
        ejercicios: [
          {
            id: 'fisc-isr-q1',
            tipo: 'opcion_multiple',
            pregunta: 'Una empresa paga $850 MXN de gasolina en efectivo (con CFDI 4.0) para una camioneta de reparto. Conforme al Art. 27 fracción III de la LISR, ¿es deducible ese gasto?',
            opciones: [
              'Sí, porque no rebasa los $2,000 MXN',
              'No, porque los pagos de combustibles deben realizarse por medios bancarizados sin importar que el monto sea menor a $2,000 MXN',
              'Sí, pero solo al 50%',
              'Sí, si lo autoriza el gerente'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: La regla general de $2,000 tiene una excepción famosísima para combustibles.',
              'Pista 2: Gasolina y diésel SIEMPRE deben pagarse con tarjeta, transferencia, monedero electrónico autorizado o cheque nominativo.'
            ],
            pista: 'Nivel 1: Recuerda la excepción estricta de combustibles en el Art. 27-III LISR. → Nivel 2: La gasolina nunca es deducible en efectivo aunque cueste menos de $2,000.',
            explicacion: 'El Art. 27 fracc. III LISR exige que el pago de combustibles para vehículos se realice por medios financieros/monederos autorizados aun cuando el importe no exceda de $2,000 MXN.'
          },
          {
            id: 'fisc-isr-q2',
            tipo: 'numerico',
            pregunta: 'Una Persona Moral recibe un CFDI de un diseñador en RESICO Persona Física por un subtotal de $40,000 MXN más IVA. ¿Cuánto ISR debe retenerle conforme al Art. 113-J LISR (1.25%)?',
            respuestaCorrecta: 500,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: La retención del Art. 113-J LISR es del 1.25% sobre el subtotal (sin IVA).',
              'Pista 2: Calcula 40,000 × 0.0125.'
            ],
            pista: 'Nivel 1: Retención RESICO PF a PM = 1.25% del subtotal. → Nivel 2: 40,000 × 0.0125.',
            explicacion: 'Retención ISR (1.25%) = $40,000 × 0.0125 = $500 MXN.'
          },
          {
            id: 'fisc-isr-q3',
            tipo: 'numerico',
            pregunta: 'Una S.A. de C.V. obtiene Ingresos Acumulables por $800,000, Deducciones Autorizadas por $500,000 y PTU pagada por $50,000 (sin pérdidas fiscales anteriores). ¿Cuál es su ISR anual al 30%?',
            respuestaCorrecta: 75000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Calcula primero el Resultado Fiscal: 800,000 − 500,000 − 50,000.',
              'Pista 2: Multiplica $250,000 × 0.30.'
            ],
            pista: 'Nivel 1: Resultado Fiscal = 800,000 − 500,000 − 50,000 = 250,000. → Nivel 2: Multiplica 250,000 × 0.30.',
            explicacion: 'Resultado Fiscal = $250,000 MXN; multiplicado por la tasa fija del 30% (Art. 9 LISR) = $75,000 MXN.'
          },
          {
            id: 'fisc-isr-q4',
            tipo: 'opcion_multiple',
            pregunta: 'Cuando una Persona Física en Régimen de Servicios Profesionales (honorarios) factura a una Persona Moral, ¿qué porcentaje de ISR debe retener la Persona Moral (Art. 106 LISR)?',
            opciones: ['1.25%', '4%', '10%', '16%'],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: 1.25% es RESICO PF; 4% es retención de IVA en fletes; 16% es la tasa general de IVA.',
              'Pista 2: Para honorarios profesionales y arrendamiento PF→PM, la retención de ISR es del 10%.'
            ],
            pista: 'Nivel 1: Descarta 1.25% (RESICO) y 4%/16% (IVA). → Nivel 2: 10% de ISR (Art. 106 LISR).',
            explicacion: 'El Art. 106 último párrafo de la LISR obliga a las Personas Morales que paguen servicios profesionales a una PF (no RESICO) a retener el 10% de ISR.'
          },
          {
            id: 'fisc-isr-q5',
            tipo: 'verdadero_falso',
            pregunta: 'Si una empresa realiza una compra de papelería por $3,500 MXN y la paga en efectivo, sigue siendo deducible siempre y cuando el proveedor le entregue un CFDI 4.0 válido.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Revisa el límite de pagos en efectivo del Art. 27 fracción III de la LISR.',
              'Pista 2: Cualquier gasto superior a $2,000 MXN pagado en efectivo incumple el requisito de forma de pago y es no deducible.'
            ],
            pista: 'Nivel 1: El monto ($3,500) rebasa el tope de $2,000 MXN. → Nivel 2: Aunque tenga CFDI, pagarlo en efectivo lo hace no deducible.',
            explicacion: 'Falso. Para gastos superiores a $2,000 MXN, el Art. 27 fracc. III LISR exige pago por transferencia, cheque nominativo, tarjeta o monedero electrónico autorizado.'
          }
        ]
      },

      /* =======================================================
         TEMA 3: IVA, FLUJO DE EFECTIVO Y ACREDITAMIENTO
         ======================================================= */
      {
        id: 'fisc-iva-flujo',
        unidad: 'Unidad 3 · Impuesto al Valor Agregado (LIVA)',
        titulo: 'IVA: flujo de efectivo, tasas y acreditamiento',
        subtitulo: 'Causación sobre cobro (Art. 1-B LIVA), tasas 16%, 0% y exentos, retenciones de IVA y cálculo mensual definitivo.',
        imagenOpcional: { ruta: 'img/fisc-iva.png', alt: 'Mecánica de flujo de efectivo del IVA en México' },
        teoria: {
          introduccion: 'El Impuesto al Valor Agregado (IVA) es un impuesto indirecto al consumo que se determina mediante pagos MENSUALES DEFINITIVOS (no hay declaración anual de IVA) bajo estricto flujo de efectivo.',
          parrafos: [
            'Por el Art. 1-B de la LIVA, el IVA se causa ÚNICAMENTE cuando las contraprestaciones son efectivamente cobradas (IVA Trasladado cobrado) y solo se puede acreditar cuando el gasto deducible ha sido efectivamente pagado (IVA Acreditable pagado). Las facturas emitidas o recibidas a crédito (PPD sin pago) NO entran al cálculo del mes hasta que exista flujo de efectivo.',
            'Diferencia vital entre Tasa 0% y Exento: ambos muestran $0 de IVA al cliente, pero los contribuyentes en Tasa 0% (alimentos básicos, medicinas de patente, libros, exportaciones) SÍ pueden acreditar el IVA que pagan en sus gastos y pedir devolución de saldos a favor; en cambio, los actos Exentos (servicios médicos profesionales, educación con RVOE, arrendamiento de casa habitación) NO permiten acreditar el IVA de sus gastos (se vuelve costo/gasto).'
          ],
          puntosClave: [
            'Actos gravados (Art. 1 LIVA): enajenación de bienes, prestación de servicios independientes, uso o goce temporal (arrendamiento) e importación.',
            'Tasas: 16% general · 0% (SÍ acredita IVA) · Exentos (NO acredita IVA) · Estímulo Región Fronteriza Norte/Sur (8%).',
            'Retenciones de IVA (Art. 1-A LIVA): 2/3 partes del IVA (10.6667%) en honorarios y arrendamiento de PF a PM; 4% en servicios de autotransporte terrestre de bienes (fletes).',
            'Requisito indispensable para acreditar IVA (Art. 5-I LIVA): el gasto debe ser estrictamente deducible para ISR y estar efectivamente pagado.'
          ],
          formulas: [
            'IVA Mensual = IVA Trasladado efectivamente cobrado − IVA Acreditable efectivamente pagado − Retenciones de IVA que nos hicieron',
            'Si resulta positivo → IVA a cargo (se paga al SAT) · Si resulta negativo → Saldo a favor'
          ],
          notaMX: 'Enfoque México: el Complemento para Recepción de Pagos (REP 2.0) es clave para comprobar ante el SAT el mes exacto en que se cobró o pagó el IVA de facturas emitidas en parcialidades o diferido (PPD).'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Flujo Mensual Definitivo de IVA y Diferencia 16% / 0% / Exento',
            descripcion: 'Cómo interactúan IVA Trasladado, IVA Acreditable y retenciones bajo flujo de efectivo.',
            contenido: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo mensual del IVA y comparación de tasas 16%, 0% y exento">
              <rect x="6" y="6" width="548" height="208" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">MECÁNICA DEL IVA EN MÉXICO (FLUJO DE EFECTIVO)</text>

              <!-- Fórmula flujo -->
              <rect x="20" y="44" width="152" height="62" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="96" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#0D5E87">IVA TRASLADADO</text>
              <text x="96" y="83" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#1899D6">Cobrado en el mes</text>
              <text x="96" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="9.5" font-weight="700" fill="#555555">(Ventas cobradas × 16%)</text>

              <text x="186" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="22" font-weight="900" fill="#3C3C3C">−</text>

              <rect x="200" y="44" width="152" height="62" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="276" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">IVA ACREDITABLE</text>
              <text x="276" y="83" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#46A302">Pagado en el mes</text>
              <text x="276" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="9.5" font-weight="700" fill="#555555">(Gastos deducibles pag.)</text>

              <text x="366" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="22" font-weight="900" fill="#3C3C3C">=</text>

              <rect x="380" y="44" width="160" height="62" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2.5"/>
              <text x="460" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#7C5000">IVA A CARGO / FAVOR</text>
              <text x="460" y="83" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#9E6800">(− Retenciones IVA)</text>
              <text x="460" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="9.5" font-weight="700" fill="#7C5000">Pago mensual definitivo</text>

              <!-- 3 cajas tasas -->
              <rect x="20" y="122" width="166" height="76" rx="12" fill="#FFFFFF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="103" y="143" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#0D5E87">TASA 16% (General)</text>
              <text x="103" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Cobra 16% al cliente</text>
              <text x="103" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#46A302">SÍ acredita IVA ✓</text>

              <rect x="197" y="122" width="166" height="76" rx="12" fill="#FFFFFF" stroke="#58CC02" stroke-width="2"/>
              <text x="280" y="143" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#2B6500">TASA 0% (Alimentos/Med.)</text>
              <text x="280" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Cobra 0% al cliente</text>
              <text x="280" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#46A302">SÍ acredita (Saldo favor) ✓</text>

              <rect x="374" y="122" width="166" height="76" rx="12" fill="#FFFFFF" stroke="#FF4B4B" stroke-width="2"/>
              <text x="457" y="143" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#A61717">EXENTO (Médicos/Esc.)</text>
              <text x="457" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">No traslada IVA</text>
              <text x="457" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#EA2B2B">NO acredita IVA ✕</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Determinación del pago definitivo mensual de IVA',
          enunciado: 'En junio, una ferretería factura ventas por $200,000 más IVA (16%), pero solo cobra en junio $150,000 más IVA (el resto se cobrará en julio). Además, paga de contado compras deducibles por $100,000 más IVA (16%) y recibe una factura a crédito por $30,000 más IVA que pagará en julio. Calcula el IVA a pagar por junio.',
          pasos: [
            {
              titulo: 'Calcular el IVA Trasladado efectivamente cobrado en junio',
              detalle: 'Por flujo de efectivo (Art. 1-B LIVA), solo cuentan los $150,000 efectivamente cobrados en junio.',
              calculo: 'IVA Trasladado cobrado = $150,000 × 0.16 = $24,000 MXN'
            },
            {
              titulo: 'Calcular el IVA Acreditable efectivamente pagado en junio',
              detalle: 'Solo se acredita el IVA de los $100,000 efectivamente pagados; la factura de $30,000 a crédito se acreditará hasta julio cuando se pague.',
              calculo: 'IVA Acreditable pagado = $100,000 × 0.16 = $16,000 MXN'
            },
            {
              titulo: 'Determinar el IVA definitivo a cargo del mes',
              detalle: 'Se resta el IVA acreditable pagado al IVA trasladado cobrado.',
              calculo: 'IVA a cargo junio = $24,000 − $16,000 = $8,000 MXN (vence el 17 de julio)'
            }
          ],
          resultado: 'El pago definitivo de IVA de junio es de $8,000 MXN; las operaciones a crédito no se incluyen hasta que se cobren o paguen.'
        },
        ejercicios: [
          {
            id: 'fisc-iva-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es la diferencia fiscal más importante entre realizar actividades gravadas a Tasa 0% (ej. venta de medicinas o exportación) y actividades Exentas de IVA (ej. consultas médicas)?',
            opciones: [
              'No existe ninguna diferencia práctica',
              'Quien tributa a Tasa 0% SÍ tiene derecho a acreditar el IVA de sus gastos (y solicitar saldo a favor), mientras que en actos Exentos el IVA pagado NO es acreditable',
              'Los actos Exentos pagan 8% y la Tasa 0% paga 4%',
              'La Tasa 0% presenta declaración anual de IVA'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Ambos cobran $0 de IVA en su factura de venta, pero la diferencia está en sus compras y gastos.',
              'Pista 2: Tasa 0% SÍ acredita IVA (genera saldos a favor); Exento NO acredita IVA.'
            ],
            pista: 'Nivel 1: La diferencia clave está en el acreditamiento del IVA de sus gastos. → Nivel 2: Tasa 0% SÍ acredita; Exento NO acredita.',
            explicacion: 'En Tasa 0% el contribuyente puede acreditar el 100% del IVA pagado en sus gastos (generando devolución o acreditamiento), mientras que en actos Exentos el IVA de compras no es acreditable.'
          },
          {
            id: 'fisc-iva-q2',
            tipo: 'numerico',
            pregunta: 'Una empresa cobró en el mes ventas gravadas por $100,000 (más 16% IVA) y pagó gastos deducibles gravados por $60,000 (más 16% IVA), sin retenciones. ¿Cuánto IVA definitivo tiene a cargo?',
            respuestaCorrecta: 6400,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Calcula IVA trasladado (100,000 × 0.16 = 16,000) e IVA acreditable (60,000 × 0.16 = 9,600).',
              'Pista 2: Resta 16,000 − 9,600.'
            ],
            pista: 'Nivel 1: IVA trasladado = $16,000; IVA acreditable = $9,600. → Nivel 2: Resta 16,000 − 9,600.',
            explicacion: 'IVA Trasladado ($16,000) − IVA Acreditable ($9,600) = $6,400 MXN de IVA a cargo.'
          },
          {
            id: 'fisc-iva-q3',
            tipo: 'opcion_multiple',
            pregunta: 'Cuando una Persona Moral contrata un servicio de flete terrestre de mercancías (autotransporte de bienes), ¿qué porcentaje de IVA debe retener conforme al Art. 1-A de la LIVA?',
            opciones: ['1.25%', '4%', '10%', '16%'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: No son las 2/3 partes (honorarios/arrendamiento); el autotransporte terrestre tiene una tasa específica reducida.',
              'Pista 2: La retención de IVA en fletes terrestres de bienes es del 4% sobre el valor del servicio.'
            ],
            pista: 'Nivel 1: Es una retención específica del Art. 1-A fracc. II inciso c) LIVA para fletes. → Nivel 2: 4% de IVA.',
            explicacion: 'Las Personas Morales que reciban servicios de autotransporte terrestre de bienes deben retener el 4% de IVA (Art. 1-A LIVA y Art. 3 RLIVA).'
          },
          {
            id: 'fisc-iva-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Al igual que el ISR, los contribuyentes en México deben presentar una Declaración Anual de IVA cada marzo o abril.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Revisa el Art. 5-D de la LIVA sobre cómo se calcula el IVA.',
              'Pista 2: El IVA se calcula por periodos mensuales DEFINITIVOS; no existe declaración anual de IVA.'
            ],
            pista: 'Nivel 1: Recuerda si los pagos mensuales de IVA son provisionales o definitivos. → Nivel 2: Son mensuales definitivos (no existe anual de IVA).',
            explicacion: 'Falso. Conforme al Art. 5-D de la LIVA, el IVA se determina y paga mediante declaraciones mensuales definitivas.'
          },
          {
            id: 'fisc-iva-q5',
            tipo: 'opcion_multiple',
            pregunta: 'En junio vendes mercancía a crédito por $50,000 más $8,000 de IVA (CFDI con método PPD) y el cliente te liquida la transferencia hasta el 5 de agosto. ¿En qué mes se causa ese IVA ante el SAT?',
            opciones: [
              'En junio, cuando se emitió la factura',
              'En agosto, cuando fue efectivamente cobrado el dinero',
              'En diciembre al cierre anual',
              'Mitad en junio y mitad en agosto'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: El IVA en México opera por flujo de efectivo (Art. 1-B LIVA).',
              'Pista 2: Se causa en el mes en que el dinero efectivamente entra a la cuenta (agosto).'
            ],
            pista: 'Nivel 1: Aplica el principio de flujo de efectivo (Art. 1-B LIVA). → Nivel 2: Se causa en agosto al cobrarse.',
            explicacion: 'Por el Art. 1-B de la LIVA, el impuesto se causa hasta el momento en que las contraprestaciones son efectivamente cobradas (agosto).'
          }
        ]
      },

      /* =======================================================
         TEMA 4: PLAZOS, ACTUALIZACIONES Y RECARGOS
         ======================================================= */
      {
        id: 'fisc-plazos-recargos-actualizaciones',
        unidad: 'Unidad 4 · Cumplimiento extemporáneo (Arts. 12, 17-A y 21 CFF)',
        titulo: 'Plazos fiscales, actualizaciones (INPC) y recargos',
        subtitulo: 'Cómputo de plazos (Art. 12 CFF), factor de actualización con INPC (Art. 17-A) y cálculo de recargos moratorios (Art. 21).',
        imagenOpcional: { ruta: 'img/fisc-actualizacion-recargos.png', alt: 'Diagrama de cálculo de actualización con INPC y recargos CFF' },
        teoria: {
          introduccion: 'Cuando un contribuyente paga una contribución federal fuera del plazo legal (pago extemporáneo), el CFF exige actualizar su valor por la inflación (Art. 17-A) y sumar recargos por mora (Art. 21).',
          parrafos: [
            '1) Actualización (Art. 17-A CFF): protege el poder adquisitivo del dinero ante la inflación. Se obtiene dividiendo el INPC del mes anterior al más reciente del periodo (mes previo al pago) entre el INPC del mes anterior al más antiguo (mes previo a cuando debió pagarse). El factor se calcula hasta el diezmilésimo (4 decimales truncados); si el cociente es menor a 1, el factor será 1.0000.',
            '2) Recargos (Art. 21 CFF): son la indemnización al fisco por la falta de pago oportuno. Se calculan multiplicando la CONTRIBUCIÓN YA ACTUALIZADA por la suma de las tasas mensuales de recargos de cada mes o fracción que transcurrió desde el vencimiento hasta el pago (sin que excedan de 5 años, salvo excepciones). Además, si el pago se realiza de manera espontánea (antes de requerimiento del SAT, Art. 73 CFF), NO se imponen multas.'
          ],
          puntosClave: [
            'Plazo general (Art. 12 CFF): si el último día de plazo es inhábil o viernes (para declaraciones), se prorroga al siguiente día hábil.',
            'Factor de Actualización (Art. 17-A) = INPC mes anterior al pago ÷ INPC mes anterior al que debió pagarse (4 decimales truncados).',
            'Recargos (Art. 21) se calculan SIEMPRE sobre la contribución YA ACTUALIZADA (nunca sobre el monto histórico).',
            'Cumplimiento espontáneo (Art. 73 CFF): pagar actualización + recargos antes de que el SAT requiera evita la multa.'
          ],
          formulas: [
            'Factor de Actualización = INPC (mes anterior al pago) ÷ INPC (mes anterior al vencimiento)',
            'Contribución Actualizada = Contribución Histórica × Factor de Actualización',
            'Recargos = Contribución Actualizada × (% Tasa mensual de recargos × Meses o fracción)'
          ],
          notaMX: 'Enfoque México: los índices del INPC los publica el INEGI en el Diario Oficial de la Federación dentro de los primeros 10 días de cada mes, y la tasa mensual de recargos por mora se fija en la Ley de Ingresos de la Federación (LIF).'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Flujo de cálculo para pagos extemporáneos (Arts. 17-A y 21 CFF)',
            descripcion: 'Orden estricto: primero se actualiza con INPC y sobre ese resultado se calculan los recargos.',
            contenido: `<svg viewBox="0 0 560 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo paso a paso de actualización con INPC y recargos CFF">
              <rect x="6" y="6" width="548" height="193" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">PAGO EXTEMPORÁNEO: ACTUALIZACIÓN + RECARGOS (CFF)</text>

              <rect x="18" y="48" width="114" height="84" rx="12" fill="#FFFFFF" stroke="#CECECE" stroke-width="2"/>
              <text x="75" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#3C3C3C">1. IMPUESTO</text>
              <text x="75" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#3C3C3C">HISTÓRICO</text>
              <text x="75" y="112" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#777777">Monto omitido</text>

              <text x="145" y="96" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#1899D6">→</text>

              <rect x="158" y="48" width="122" height="84" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2.5"/>
              <text x="219" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#0D5E87">2. ACTUALIZACIÓN</text>
              <text x="219" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#1899D6">× Factor INPC</text>
              <text x="219" y="104" text-anchor="middle" font-family="Nunito,sans-serif" font-size="9.5" font-weight="700" fill="#3C3C3C">(4 decimales trunc.)</text>
              <text x="219" y="120" text-anchor="middle" font-family="Nunito,sans-serif" font-size="9.5" font-weight="900" fill="#0D5E87">Art. 17-A CFF</text>

              <text x="293" y="96" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#FF9600">→</text>

              <rect x="306" y="48" width="118" height="84" rx="12" fill="#FFF1DB" stroke="#FF9600" stroke-width="2.5"/>
              <text x="365" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#B86B00">3. RECARGOS</text>
              <text x="365" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#CC7800">Sobre monto YA</text>
              <text x="365" y="104" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#CC7800">actualizado</text>
              <text x="365" y="120" text-anchor="middle" font-family="Nunito,sans-serif" font-size="9.5" font-weight="900" fill="#B86B00">Art. 21 CFF</text>

              <text x="437" y="96" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#46A302">=</text>

              <rect x="450" y="48" width="92" height="84" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2.5"/>
              <text x="496" y="74" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">TOTAL A</text>
              <text x="496" y="90" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">PAGAR</text>
              <text x="496" y="114" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#46A302">Sin multa*</text>

              <rect x="18" y="146" width="524" height="36" rx="10" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="1.5"/>
              <text x="280" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#3C3C3C">*Art. 73 CFF: Si pagas espontáneamente antes de requerimiento del SAT, no hay multa.</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Cálculo completo de un pago extemporáneo con 2 meses de retraso',
          enunciado: 'Una empresa omitió pagar $10,000 MXN de IVA en su fecha límite y decide regularizarse espontáneamente 2 meses después. El INPC del mes anterior al vencimiento fue 130.000 y el INPC del mes anterior al pago fue 132.600. Considera una tasa de recargos moratorios de 1.47% mensual.',
          pasos: [
            {
              titulo: 'Calcular el Factor de Actualización (Art. 17-A CFF)',
              detalle: 'Se divide el INPC del mes anterior al pago entre el INPC del mes anterior al vencimiento, truncado a 4 decimales.',
              calculo: 'Factor = 132.600 ÷ 130.000 = 1.0200'
            },
            {
              titulo: 'Determinar la Contribución Actualizada y la parte de Actualización',
              detalle: 'Se multiplica el IVA histórico por 1.0200.',
              calculo: 'IVA Actualizado = $10,000 × 1.0200 = $10,200 MXN (Actualización = $200)'
            },
            {
              titulo: 'Calcular los Recargos sobre la Contribución Actualizada (Art. 21 CFF)',
              detalle: 'Se acumulan 2 meses de recargos (1.47% × 2 = 2.94%) y se aplican sobre los $10,200 ya actualizados (nunca sobre $10,000).',
              calculo: 'Recargos = $10,200 × 2.94% = $299.88 → redondeado $300 | Total a pagar = $10,200 + $300 = $10,500 MXN'
            }
          ],
          resultado: 'Se pagan $10,000 de IVA histórico + $200 de actualización + $300 de recargos = $10,500 MXN (sin multa por pago espontáneo Art. 73 CFF).'
        },
        ejercicios: [
          {
            id: 'fisc-pra-q1',
            tipo: 'opcion_multiple',
            pregunta: 'De acuerdo con el Art. 21 del CFF, ¿sobre qué base deben calcularse los recargos moratorios de una contribución pagada fuera de plazo?',
            opciones: [
              'Sobre la contribución histórica sin actualizar',
              'Sobre la contribución YA ACTUALIZADA conforme al Art. 17-A CFF',
              'Únicamente sobre el monto de la multa',
              'Sobre los ingresos brutos anuales de la empresa'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Recuerda el orden estricto de pasos: primero actualización (17-A) y luego recargos (21).',
              'Pista 2: Los recargos siempre se aplican sobre la contribución ya actualizada.'
            ],
            pista: 'Nivel 1: Primero se actualiza por inflación y después se calculan recargos. → Nivel 2: Sobre la contribución ya actualizada.',
            explicacion: 'El Art. 21 del CFF ordena que los recargos se calculen aplicando la tasa correspondiente al monto de las contribuciones actualizadas.'
          },
          {
            id: 'fisc-pra-q2',
            tipo: 'numerico',
            pregunta: 'Un ISR histórico de $20,000 MXN se paga con retraso y el Factor de Actualización calculado con INPC resulta ser 1.0150. ¿Cuál es el importe de la Contribución Actualizada?',
            respuestaCorrecta: 20300,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Multiplica la contribución histórica por el Factor de Actualización.',
              'Pista 2: Calcula 20,000 × 1.0150.'
            ],
            pista: 'Nivel 1: Contribución Actualizada = Histórica × Factor INPC. → Nivel 2: 20,000 × 1.0150.',
            explicacion: '$20,000 × 1.0150 = $20,300 MXN ($20,000 de impuesto histórico + $300 de actualización).'
          },
          {
            id: 'fisc-pra-q3',
            tipo: 'opcion_multiple',
            pregunta: 'Si al dividir el INPC del mes anterior al pago entre el INPC del mes anterior al vencimiento el cociente da 0.9942 (deflación), ¿qué Factor de Actualización ordena aplicar el Art. 17-A del CFF?',
            opciones: ['0.9942 (reduce el impuesto)', '1.0000 (se mantiene sin disminución)', '1.1000', '0.0000'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: La actualización nunca disminuye el monto nominal del impuesto histórico.',
              'Pista 2: El Art. 17-A CFF dispone expresamente que cuando el resultado sea menor a 1, el factor de actualización será 1.'
            ],
            pista: 'Nivel 1: El fisco nunca reduce el impuesto histórico por deflación. → Nivel 2: Factor = 1.0000 (Art. 17-A CFF).',
            explicacion: 'El Art. 17-A del CFF establece que cuando el cociente del INPC sea inferior a 1, el factor de actualización aplicable será exactamente 1 (1.0000).'
          },
          {
            id: 'fisc-pra-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Conforme al Art. 73 del CFF, si un contribuyente paga de forma espontánea un impuesto vencido (con su actualización y recargos) ANTES de que el SAT le notifique un requerimiento o auditoría, NO se le impondrán multas.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Es el principio de "cumplimiento espontáneo" del Art. 73 del CFF.',
              'Pista 2: Pagar actualización y recargos espontáneamente evita la multa fiscal.'
            ],
            pista: 'Nivel 1: El Art. 73 CFF incentiva la autocorrección voluntaria. → Nivel 2: Sí, el cumplimiento espontáneo exime de multas.',
            explicacion: 'Verdadero. El Art. 73 del CFF dispone que no se impondrán multas cuando se cumplan en forma espontánea las obligaciones fiscales fuera de los plazos señalados.'
          },
          {
            id: 'fisc-pra-q5',
            tipo: 'numerico',
            pregunta: 'Una contribución ya actualizada vale $50,000 MXN y se acumulan 2 meses de recargos a una tasa mensual de 1.50% (3.00% total). ¿A cuánto ascienden los recargos en pesos?',
            respuestaCorrecta: 1500,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Multiplica la tasa acumulada (3.00% = 0.03) por el monto ya actualizado.',
              'Pista 2: Calcula 50,000 × 0.03.'
            ],
            pista: 'Nivel 1: Tasa acumulada = 1.50% × 2 = 3%. → Nivel 2: 50,000 × 0.03.',
            explicacion: 'Recargos = $50,000 (ya actualizados) × 3% = $1,500 MXN.'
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
