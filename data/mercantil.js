'use strict';

(() => {
  const MODULE = {
    id: 'mercantil',
    titulo: 'Derecho Mercantil',
    descripcion: 'Actos de comercio, sociedades mercantiles (LGSM), títulos y operaciones de crédito (LGTOC) y obligaciones mercantiles en México.',
    temas: [
      /* =======================================================
         TEMA 1: ACTOS DE COMERCIO
         ======================================================= */
      {
        id: 'merc-actos-comercio',
        unidad: 'Unidad 1 · Código de Comercio',
        titulo: 'Actos de comercio y el Comerciante',
        subtitulo: 'Artículo 75 del Código de Comercio, clasificación de actos mercantiles, actos mixtos y sujetos del comercio.',
        imagenOpcional: { ruta: 'img/merc-actos-comercio.png', alt: 'Clasificación de los actos de comercio en México' },
        teoria: {
          introduccion: 'En México, el Derecho Mercantil regula los actos de comercio y a quienes los ejecutan profesionalmente. El catálogo legal base se encuentra en el Artículo 75 del Código de Comercio (CCom).',
          parrafos: [
            'De acuerdo con el Art. 3 del CCom, se reputan en derecho comerciantes: (I) las personas físicas con capacidad legal que hacen del comercio su ocupación ordinaria, (II) las sociedades constituidas con arreglo a las leyes mercantiles, y (III) las sociedades extranjeras o sus agencias que ejerzan actos de comercio en territorio nacional.',
            'Un acto es de comercio cuando persigue propósito de especulación comercial (lucro en la reventa), cuando la ley lo declara mercantil por su sola naturaleza (como los cheques, pagarés y letras de cambio) o cuando lo realiza una empresa mercantil. Además, el Art. 76 aclara que NO son actos de comercio la compra de artículos para uso o consumo propio del comerciante o su familia.'
          ],
          puntosClave: [
            'Actos absolutamente mercantiles: lo son siempre sin importar quién los realice (títulos de crédito, contratos de sociedades mercantiles, fideicomisos).',
            'Actos por finalidad de especulación: compraventa de muebles o inmuebles con intención de revender y obtener lucro (Art. 75 fracc. I y II).',
            'Acto mixto (Art. 1050 CCom): cuando para una parte es acto de comercio y para la otra es civil (ej. supermercado vendiendo a un consumidor), la controversia se rige por las leyes mercantiles.',
            'Supletoriedad del CCom (Art. 2): a falta de disposición mercantil se aplica el Código Civil Federal.'
          ],
          formulas: [
            'Comerciante (Art. 3 CCom) = Capacidad legal + Ocupación ordinaria (o Sociedad Mercantil)',
            'Acto Mixto (Art. 1050 CCom) → Controversia resuelta bajo leyes mercantiles'
          ],
          notaMX: 'Enfoque México: el Derecho Mercantil es materia federal exclusiva del Congreso de la Unión (Art. 73 fracc. X Constitucional); por ello el Código de Comercio aplica en todo el país.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Clasificación práctica de los Actos de Comercio (Art. 75 CCom)',
            descripcion: 'Árbol rápido para distinguir actos civiles, mercantiles absolutos, por especulación y mixtos.',
            contenido: `<svg viewBox="0 0 560 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clasificación de los actos de comercio según el Código de Comercio mexicano">
              <rect x="6" y="6" width="548" height="203" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">CLASIFICACIÓN DE ACTOS DE COMERCIO (ART. 75 CCom)</text>

              <rect x="18" y="48" width="168" height="114" rx="14" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2.5"/>
              <text x="102" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#0D5E87">ABSOLUTAMENTE</text>
              <text x="102" y="85" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#0D5E87">MERCANTILES</text>
              <text x="102" y="108" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Siempre mercantiles:</text>
              <text x="102" y="124" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#1899D6">Pagaré, cheque, letra,</text>
              <text x="102" y="140" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#1899D6">sociedades, bancos</text>

              <rect x="196" y="48" width="168" height="114" rx="14" fill="#D7FFB8" stroke="#58CC02" stroke-width="2.5"/>
              <text x="280" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#2B6500">POR ESPECULACIÓN</text>
              <text x="280" y="85" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#2B6500">COMERCIAL</text>
              <text x="280" y="108" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Propósito de lucro:</text>
              <text x="280" y="124" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#46A302">Compra para revender</text>
              <text x="280" y="140" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#46A302">(muebles / inmuebles)</text>

              <rect x="374" y="48" width="168" height="114" rx="14" fill="#FFF5CC" stroke="#FFC800" stroke-width="2.5"/>
              <text x="458" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#7C5000">EXCLUSIÓN CIVIL</text>
              <text x="458" y="85" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#7C5000">(ART. 76 CCom)</text>
              <text x="458" y="108" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">NO es mercantil:</text>
              <text x="458" y="124" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#9E6800">Compras para uso o</text>
              <text x="458" y="140" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#9E6800">consumo familiar</text>

              <rect x="18" y="174" width="524" height="24" rx="8" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="1.5"/>
              <text x="280" y="190" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#3C3C3C">Acto Mixto (Art. 1050): Civil para uno + Mercantil para el otro → Se juzga en vía mercantil</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Clasificación jurídica de tres operaciones cotidianas',
          enunciado: 'Determina si son actos de comercio o civiles: (A) Sofía compra un automóvil seminuevo a su vecino para llevar a sus hijos a la escuela; (B) Un lote de autos compra 5 automóviles seminuevos para revenderlos con ganancia; (C) Sofía firma un pagaré por $50,000 a su vecino para garantizar el pago del auto.',
          pasos: [
            {
              titulo: 'Analizar el caso (A): compra para uso personal',
              detalle: 'No existe propósito de especulación comercial ni interviene un comerciante vendiendo; es para uso familiar (Art. 76 CCom).',
              calculo: '(A) Compraventa entre particulares para uso personal → Acto CIVIL'
            },
            {
              titulo: 'Analizar el caso (B): compra con ánimo de reventa',
              detalle: 'El lote de autos adquiere bienes muebles con el propósito directo de especulación comercial (Art. 75 fracc. I CCom).',
              calculo: '(B) Compra para revender con lucro → Acto de COMERCIO (por especulación)'
            },
            {
              titulo: 'Analizar el caso (C): suscripción de un pagaré',
              detalle: 'Aunque Sofía y su vecino sean particulares, los títulos de crédito son actos absolutamente mercantiles por disposición expresa (Art. 75 fracc. XIX y XX CCom y Art. 1 LGTOC).',
              calculo: '(C) Firma de pagaré → Acto de COMERCIO (absolutamente mercantil)'
            }
          ],
          resultado: '(A) es acto civil; (B) es acto de comercio por especulación; (C) es acto absolutamente mercantil por tratarse de un título de crédito.'
        },
        ejercicios: [
          {
            id: 'merc-ac-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué artículo del Código de Comercio mexicano enlista el catálogo principal de los actos de comercio?',
            opciones: ['Artículo 3', 'Artículo 16', 'Artículo 75', 'Artículo 362'],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: El Art. 3 define quiénes son comerciantes y el Art. 16 sus obligaciones.',
              'Pista 2: El famoso catálogo de 25 fracciones de actos de comercio está en el Art. 75.'
            ],
            pista: 'Nivel 1: Art. 3 define comerciantes; Art. 16 obligaciones. → Nivel 2: El catálogo de actos de comercio es el Art. 75 CCom.',
            explicacion: 'El Artículo 75 del Código de Comercio enumera los actos que la ley reputa como actos de comercio en México.'
          },
          {
            id: 'merc-ac-q2',
            tipo: 'opcion_multiple',
            pregunta: 'Dos estudiantes que no son comerciantes firman un pagaré por el préstamo de una laptop valuada en $15,000 MXN. ¿De qué naturaleza es el pagaré?',
            opciones: [
              'Acto estrictamente civil porque ninguno es comerciante',
              'Acto absolutamente mercantil porque todo título de crédito es acto de comercio por ley',
              'Acto laboral',
              'Acto nulo por falta de RFC'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Los títulos de crédito (pagaré, cheque, letra) son mercantiles sin importar quién los firme.',
              'Pista 2: Son "actos absolutamente mercantiles" conforme al Art. 75 CCom y la LGTOC.'
            ],
            pista: 'Nivel 1: No depende de la profesión de las partes. → Nivel 2: Los títulos de crédito son actos absolutamente mercantiles.',
            explicacion: 'La emisión, endoso o aval de un pagaré es un acto absolutamente mercantil (Art. 75 CCom y Art. 1 LGTOC), independientemente de que los firmantes sean particulares.'
          },
          {
            id: 'merc-ac-q3',
            tipo: 'opcion_multiple',
            pregunta: 'Según el Art. 1050 del Código de Comercio, si un consumidor compra una lavadora en una tienda departamental (acto civil para el cliente, mercantil para la tienda) y surge un litigio judicial sobre el contrato, ¿qué legislación rige la controversia?',
            opciones: [
              'Las leyes mercantiles',
              'Exclusivamente la legislación agraria',
              'Queda sin jurisdicción aplicable',
              'Solo el código municipal'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Es el clásico "acto mixto" previsto en el Art. 1050 CCom.',
              'Pista 2: Cuando para una de las partes es comercial y para la otra civil, la controversia se rige por las leyes mercantiles.'
            ],
            pista: 'Nivel 1: Se trata de un acto mixto (Art. 1050 CCom). → Nivel 2: La controversia se resuelve conforme a las leyes mercantiles.',
            explicacion: 'El Art. 1050 del Código de Comercio dispone que en actos mixtos la controversia judicial se rige por las leyes mercantiles.'
          },
          {
            id: 'merc-ac-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Según el Art. 76 del Código de Comercio, la compra de despensa para consumo familiar realizada por el dueño de una ferretería constituye un acto de comercio.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Aunque sea comerciante, está comprando para el consumo de su hogar, no para revender.',
              'Pista 2: El Art. 76 excluye expresamente las compras para uso o consumo propio del comerciante o su familia.'
            ],
            pista: 'Nivel 1: Revisa si existe ánimo de reventa o es consumo personal. → Nivel 2: Art. 76 CCom excluye compras de uso o consumo familiar.',
            explicacion: 'Falso. El Art. 76 del CCom señala expresamente que NO son actos de comercio las compras de artículos para uso o consumo directo del comerciante o su familia.'
          },
          {
            id: 'merc-ac-q5',
            tipo: 'opcion_multiple',
            pregunta: 'A falta de disposición expresa en el Código de Comercio y demás leyes mercantiles, ¿qué ordenamiento se aplica de manera supletoria según el Art. 2 del CCom?',
            opciones: [
              'La Ley Federal del Trabajo',
              'El Código Civil Federal',
              'La Ley del Impuesto sobre la Renta',
              'El Código Penal Estatal'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Recuerda que la materia mercantil es federal en México.',
              'Pista 2: El Art. 2 del CCom remite al derecho común contenido en el Código Civil Federal.'
            ],
            pista: 'Nivel 1: La materia mercantil es de competencia federal. → Nivel 2: Supletoriedad con el Código Civil Federal.',
            explicacion: 'El Art. 2 del Código de Comercio establece que a falta de disposiciones mercantiles se aplicarán las del derecho común contenidas en el Código Civil Federal.'
          }
        ]
      },

      /* =======================================================
         TEMA 2: SOCIEDADES MERCANTILES (LGSM)
         ======================================================= */
      {
        id: 'merc-sociedades-lgsm',
        unidad: 'Unidad 2 · Ley General de Sociedades Mercantiles',
        titulo: 'Sociedades mercantiles en México (LGSM)',
        subtitulo: 'Especies del Art. 1 LGSM, S.A. vs S. de R.L. vs S.A.S., órganos sociales y Reserva Legal del 5%.',
        imagenOpcional: { ruta: 'img/merc-sociedades-lgsm.png', alt: 'Comparativa de S.A., S. de R.L. y S.A.S. en México' },
        teoria: {
          introduccion: 'La Ley General de Sociedades Mercantiles (LGSM) reconoce en su Artículo 1 siete especies de sociedades mercantiles, todas con personalidad jurídica propia distinta a la de sus socios una vez inscritas en el Registro Público de Comercio.',
          parrafos: [
            'Las tres figuras más utilizadas en la práctica contable mexicana son: (1) Sociedad Anónima (S.A.), cuyo capital se divide en acciones libremente transmisibles y requiere mínimo 2 accionistas; (2) Sociedad de Responsabilidad Limitada (S. de R.L.), cuyo capital se divide en partes sociales (no negociables en bolsa) y admite de 2 a 50 socios; y (3) Sociedad por Acciones Simplificada (S.A.S.), la única que puede constituirse por 1 sola persona física en línea ante la Secretaría de Economía sin notario y con tope anual de ingresos.',
            'Casi todas las sociedades pueden adoptar la modalidad de Capital Variable (C.V.), que facilita aumentar o disminuir el capital sin reformar estatutos ante notario. Además, el Art. 20 de la LGSM obliga a separar anualmente como mínimo el 5% de las utilidades netas para formar el Fondo de Reserva Legal hasta que alcance la quinta parte (20%) del capital social.'
          ],
          puntosClave: [
            '7 especies del Art. 1 LGSM: S. en N.C., S. en C.S., S. de R.L., S.A., S. en C. por A., S. Coop. y S.A.S.',
            'Órganos de la S.A.: Asamblea General de Accionistas (órgano supremo), Administrador Único o Consejo de Administración, y Comisario (órgano de vigilancia).',
            'Responsabilidad limitada: en S.A., S. de R.L. y S.A.S., los socios responden únicamente hasta por el monto de sus aportaciones.',
            'Reserva Legal (Art. 20 LGSM): separar 5% anual de utilidades netas hasta juntar el 20% del Capital Social.'
          ],
          formulas: [
            'Reserva Legal anual mínima (Art. 20 LGSM) = Utilidad Neta × 5%',
            'Tope obligatorio de Reserva Legal = Capital Social × 20%'
          ],
          notaMX: 'Enfoque México: la S.A.S. solo admite accionistas personas físicas (Art. 260 LGSM) y si rebasa su tope anual de ingresos actualizado por la Secretaría de Economía debe transformarse en otra especie societaria.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Comparativa clave: S.A. vs S. de R.L. vs S.A.S. (LGSM)',
            descripcion: 'Diferencias esenciales que todo contador público mexicano debe dominar.',
            contenido: `<svg viewBox="0 0 560 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa de sociedades mercantiles SA, S de RL y SAS en México">
              <rect x="6" y="6" width="548" height="213" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">PRINCIPALES SOCIEDADES MERCANTILES EN MÉXICO (LGSM)</text>

              <!-- S.A. -->
              <rect x="18" y="48" width="168" height="156" rx="14" fill="#FFFFFF" stroke="#1CB0F6" stroke-width="2.5"/>
              <rect x="18" y="48" width="168" height="32" rx="12" fill="#DDF4FF"/>
              <text x="102" y="69" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#0D5E87">S.A. (de C.V.)</text>
              <text x="102" y="100" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#1F1F1F">Socios: Mínimo 2 (sin máx.)</text>
              <text x="102" y="122" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#3C3C3C">Capital: Acciones</text>
              <text x="102" y="144" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#3C3C3C">Vigilancia: Comisario</text>
              <text x="102" y="166" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#3C3C3C">Fedatario: Sí (Notario/Corr.)</text>
              <text x="102" y="190" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#1899D6">Ideal para atraer inversión</text>

              <!-- S. de R.L. -->
              <rect x="196" y="48" width="168" height="156" rx="14" fill="#FFFFFF" stroke="#58CC02" stroke-width="2.5"/>
              <rect x="196" y="48" width="168" height="32" rx="12" fill="#D7FFB8"/>
              <text x="280" y="69" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#2B6500">S. de R.L. (de C.V.)</text>
              <text x="280" y="100" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#1F1F1F">Socios: 2 a 50 máximo</text>
              <text x="280" y="122" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#3C3C3C">Capital: Partes sociales</text>
              <text x="280" y="144" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#3C3C3C">Vigilancia: Optativa</text>
              <text x="280" y="166" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#3C3C3C">Fedatario: Sí (Notario/Corr.)</text>
              <text x="280" y="190" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#46A302">Ideal para empresas familiares</text>

              <!-- S.A.S. -->
              <rect x="374" y="48" width="168" height="156" rx="14" fill="#FFFFFF" stroke="#FF9600" stroke-width="2.5"/>
              <rect x="374" y="48" width="168" height="32" rx="12" fill="#FFF1DB"/>
              <text x="458" y="69" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#B86B00">S.A.S.</text>
              <text x="458" y="100" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#1F1F1F">Socios: 1 o más (solo PF)</text>
              <text x="458" y="122" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#3C3C3C">Capital: Acciones</text>
              <text x="458" y="144" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#3C3C3C">Límite: Tope anual ingresos</text>
              <text x="458" y="166" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#3C3C3C">Fedatario: En línea (SE)</text>
              <text x="458" y="190" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#CC7800">Ideal para emprendedores</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Cálculo y registro contable de la Reserva Legal (Art. 20 LGSM)',
          enunciado: 'Innovaciones del Norte, S.A. de C.V. tiene un Capital Social de $500,000 MXN, un saldo acumulado en Reserva Legal de $85,000 MXN y obtuvo una Utilidad Neta en el ejercicio de $400,000 MXN. ¿Cuánto debe separar de Reserva Legal este año?',
          pasos: [
            {
              titulo: 'Calcular el 5% anual sobre la utilidad neta',
              detalle: 'El Art. 20 de la LGSM indica separar anualmente el 5% como mínimo de las utilidades netas.',
              calculo: '5% de $400,000 = $20,000 MXN'
            },
            {
              titulo: 'Calcular el tope legal del 20% del Capital Social',
              detalle: 'La reserva legal es obligatoria hasta que iguale la quinta parte (20%) del capital social.',
              calculo: 'Tope 20% = $500,000 × 0.20 = $100,000 MXN | Faltante para llegar al tope = $100,000 − $85,000 = $15,000 MXN'
            },
            {
              titulo: 'Determinar el importe a separar y su asiento contable',
              detalle: 'Como solo faltan $15,000 para alcanzar el tope obligatorio de $100,000 (y el 5% era $20,000), la sociedad cumple separando $15,000.',
              calculo: 'Cargo: Utilidades Acumuladas $15,000 | Abono: Reserva Legal $15,000 (nuevo saldo = $100,000 ✓)'
            }
          ],
          resultado: 'Solo es obligatorio separar $15,000 MXN este ejercicio porque con ello la Reserva Legal alcanza el tope del 20% ($100,000 MXN).'
        },
        ejercicios: [
          {
            id: 'merc-soc-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es la única sociedad mercantil en México que puede constituirse con un SOLO accionista (persona física) y en línea ante la Secretaría de Economía?',
            opciones: [
              'Sociedad Anónima (S.A.)',
              'Sociedad de Responsabilidad Limitada (S. de R.L.)',
              'Sociedad por Acciones Simplificada (S.A.S.)',
              'Sociedad en Nombre Colectivo (S. en N.C.)'
            ],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: Fue incorporada a la LGSM en 2016 para facilitar el emprendimiento.',
              'Pista 2: Sus siglas son S.A.S.'
            ],
            pista: 'Nivel 1: Permite constituirse de forma unipersonal en portal de la SE. → Nivel 2: Sociedad por Acciones Simplificada (S.A.S.).',
            explicacion: 'La S.A.S. (Art. 260 LGSM) es la única sociedad mercantil unipersonal en México; solo admite personas físicas y se constituye gratuitamente en línea ante la Secretaría de Economía.'
          },
          {
            id: 'merc-soc-q2',
            tipo: 'opcion_multiple',
            pregunta: '¿Cómo se denomina el órgano de vigilancia obligatorio en una Sociedad Anónima (S.A.) encargado de supervisar a los administradores?',
            opciones: [
              'El Corredor Público',
              'El Comisario (o Consejo de Vigilancia)',
              'El Oficial de Cumplimiento SAT',
              'El Síndico Municipal'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Está regulado en los Arts. 164 a 171 de la LGSM.',
              'Pista 2: Suele ser un Contador Público independiente llamado Comisario.'
            ],
            pista: 'Nivel 1: Órgano interno de vigilancia de la S.A. (Art. 164 LGSM). → Nivel 2: El Comisario.',
            explicacion: 'El Art. 164 de la LGSM establece que la vigilancia de la S.A. estará a cargo de uno o varios Comisarios, temporales y revocables.'
          },
          {
            id: 'merc-soc-q3',
            tipo: 'numerico',
            pregunta: 'Una S.A. de C.V. con Capital Social de $1,000,000 MXN y Reserva Legal previa de $0 obtiene Utilidad Neta de $300,000 MXN en su primer año. ¿Cuánto debe separar como mínimo para Reserva Legal (Art. 20 LGSM)?',
            respuestaCorrecta: 15000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: El Art. 20 LGSM exige separar el 5% de las utilidades netas anuales.',
              'Pista 2: Calcula 300,000 × 0.05 (está muy debajo del tope de $200,000).'
            ],
            pista: 'Nivel 1: Reserva Legal mínima anual = 5% de la utilidad neta. → Nivel 2: 300,000 × 0.05.',
            explicacion: '5% de $300,000 = $15,000 MXN. Como el tope del 20% del capital social es $200,000, se separa completo el 5%.'
          },
          {
            id: 'merc-soc-q4',
            tipo: 'opcion_multiple',
            pregunta: '¿En qué se divide el capital social de una Sociedad de Responsabilidad Limitada (S. de R.L.) y cuál es su límite máximo de socios?',
            opciones: [
              'Acciones negociables; máximo 100 socios',
              'Partes sociales (no negociables como títulos de crédito); máximo 50 socios',
              'Bonos gubernamentales; máximo 10 socios',
              'Certificados fiduciarios; sin límite de socios'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: A diferencia de la S.A., la S. de R.L. NO emite acciones.',
              'Pista 2: Emite partes sociales y el Art. 61 LGSM fija un tope de 50 socios.'
            ],
            pista: 'Nivel 1: La S. de R.L. no se divide en acciones sino en partes sociales. → Nivel 2: Límite máximo de 50 socios (Art. 61 LGSM).',
            explicacion: 'Conforme a los Arts. 58 y 61 de la LGSM, la S. de R.L. se integra por partes sociales (no representadas por títulos negociables) y no puede tener más de 50 socios.'
          },
          {
            id: 'merc-soc-q5',
            tipo: 'verdadero_falso',
            pregunta: 'En la Sociedad en Nombre Colectivo (S. en N.C.), los socios responden de modo subsidiario, ilimitado y solidario de las obligaciones sociales.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Recuerda el Art. 25 de la LGSM sobre la S. en N.C.',
              'Pista 2: A diferencia de la S.A. o S. de R.L., en la S. en N.C. sí existe responsabilidad ilimitada y solidaria.'
            ],
            pista: 'Nivel 1: Es la característica clásica de la sociedad de personas (Art. 25 LGSM). → Nivel 2: Sí, responden subsidiaria, ilimitada y solidariamente.',
            explicacion: 'Verdadero. El Art. 25 de la LGSM define que en la S. en N.C. todos los socios responden de modo subsidiario, ilimitado y solidariamente de las obligaciones sociales.'
          }
        ]
      },

      /* =======================================================
         TEMA 3: TÍTULOS Y OPERACIONES DE CRÉDITO (LGTOC)
         ======================================================= */
      {
        id: 'merc-titulos-credito',
        unidad: 'Unidad 3 · LGTOC',
        titulo: 'Títulos y operaciones de crédito',
        subtitulo: 'Principios rectores (Art. 5 LGTOC), Pagaré, Letra de Cambio, Cheque, Endoso, Aval y operaciones bancarias.',
        imagenOpcional: { ruta: 'img/merc-titulos-credito.png', alt: 'Principios y anatomía de los títulos de crédito LGTOC' },
        teoria: {
          introduccion: 'El Artículo 5 de la Ley General de Títulos y Operaciones de Crédito (LGTOC) define a los títulos de crédito como "los documentos necesarios para ejercitar el derecho literal que en ellos se consigna".',
          parrafos: [
            'Sus 4 principios esenciales son: Incorporación (el derecho está fundido al documento físico/electrónico: sin el título no se cobra), Literalidad (solo vale exactamente lo escrito en el título), Legitimación (solo el tenedor legítimo puede cobrarlo) y Autonomía (cada adquirente de buena fe tiene un derecho propio, independiente de los problemas entre los firmantes anteriores).',
            'Los títulos clásicos son: Pagaré (promesa incondicional de pago hecha por el suscriptor, Art. 170), Letra de Cambio (orden incondicional de pago que involucra girador, girado y beneficiario, Art. 76) y Cheque (orden incondicional expedida siempre a cargo de una institución bancaria, Art. 176). Además, la LGTOC regula operaciones de crédito como la apertura de crédito, cuenta corriente, reporto, factoraje financiero y fideicomiso.'
          ],
          puntosClave: [
            '3 tipos de endoso (Arts. 33–36 LGTOC): En propiedad (transmite la titularidad), En procuración (solo da poder para cobrarlo sin transferir propiedad) y En garantía (lo entrega en prenda).',
            'Aval (Art. 109 LGTOC): garantiza en todo o en parte el pago del título de crédito de manera solidaria.',
            'Diferencia clave: el Pagaré SÍ permite pactar intereses ordinarios y moratorios (Art. 174); la Letra de Cambio NO permite pactar intereses (Art. 78).',
            'Cheque sin fondos (Art. 193 LGTOC): genera una indemnización mínima legal del 20% del valor del cheque.'
          ],
          formulas: [
            'Indemnización mínima por cheque devuelto sin fondos (Art. 193 LGTOC) = Importe del cheque × 20%',
            'Endoso en procuración = Mandato de cobro (NO transfiere la propiedad del título)'
          ],
          notaMX: 'Enfoque México: desde la reforma de marzo de 2024 a la LGTOC, los títulos de crédito (como pagarés y certificados de depósito) también pueden emitirse en medios electrónicos con firma electrónica avanzada.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Los 4 Principios Rectores y la Anatomía de un Pagaré (LGTOC)',
            descripcion: 'Elementos obligatorios del Art. 170 LGTOC y las 4 características jurídicas del Art. 5.',
            contenido: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuatro principios rectores de los títulos de crédito y anatomía del pagaré">
              <rect x="6" y="6" width="548" height="208" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">TÍTULOS DE CRÉDITO (ART. 5 Y ART. 170 LGTOC)</text>

              <!-- 4 principios -->
              <rect x="18" y="44" width="124" height="58" rx="10" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="80" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#0D5E87">INCORPORACIÓN</text>
              <text x="80" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Derecho unido al título</text>

              <rect x="152" y="44" width="124" height="58" rx="10" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="214" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">LITERALIDAD</text>
              <text x="214" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Vale exacto lo escrito</text>

              <rect x="286" y="44" width="124" height="58" rx="10" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="348" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#7C5000">LEGITIMACIÓN</text>
              <text x="348" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Cobra el tenedor legal</text>

              <rect x="420" y="44" width="122" height="58" rx="10" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2"/>
              <text x="481" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#682B99">AUTONOMÍA</text>
              <text x="481" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Derecho independiente</text>

              <!-- Esquema de Pagaré -->
              <rect x="28" y="116" width="504" height="84" rx="12" fill="#FFFFFF" stroke="#3C3C3C" stroke-width="2"/>
              <text x="44" y="138" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#1899D6">PAGARÉ (Art. 170 LGTOC)</text>
              <text x="516" y="138" text-anchor="end" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#2B6500">BUENO POR: $80,000.00 MXN</text>
              <text x="44" y="158" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">"Debo y pagaré incondicionalmente a la orden de [Beneficiario] en [Lugar y Fecha de pago]..."</text>
              <text x="44" y="182" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#555555">Lugar y fecha de suscripción · Interés pactado (opcional)</text>
              <text x="516" y="182" text-anchor="end" font-family="Nunito,sans-serif" font-size="10.5" font-weight="900" fill="#A61717">Firma del Suscriptor (+ Aval)</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Cobro de un pagaré vencido con endoso en procuración y aval',
          enunciado: 'Ferretería Industrial, S.A. posee un pagaré por $80,000 MXN suscrito por un cliente (con su hermano como aval), con interés moratorio pactado del 2% mensual. Al cumplirse 3 meses de atraso, Ferretería Industrial endosa el pagaré "en procuración" a su abogada para demandar en juicio ejecutivo mercantil.',
          pasos: [
            {
              titulo: 'Verificar el efecto del endoso en procuración (Art. 35 LGTOC)',
              detalle: 'El endoso en procuración NO transfiere la propiedad del pagaré a la abogada; únicamente la faculta como mandataria para cobrarlo judicial o extrajudicialmente a nombre de la empresa.',
              calculo: 'Propietario del dinero: Ferretería Industrial, S.A. | Abogada: solo representante de cobro'
            },
            {
              titulo: 'Calcular el saldo total exigible con intereses moratorios',
              detalle: 'En el pagaré sí son válidos los intereses pactados (literalidad). Se suman los 3 meses vencidos al 2% mensual sobre $80,000.',
              calculo: 'Interés mensual = $80,000 × 0.02 = $1,600 | 3 meses = $4,800 | Total exigible = $84,800 MXN'
            },
            {
              titulo: 'Determinar contra quién puede ejercerse la acción cambiaria',
              detalle: 'El aval queda obligado solidariamente con el suscriptor (Art. 114 LGTOC); la empresa puede exigir el pago completo al deudor principal, al aval o a ambos simultáneamente.',
              calculo: 'Demanda ejecutiva mercantil por $84,800 MXN contra Suscriptor y/o Aval'
            }
          ],
          resultado: 'La abogada cobra $84,800 MXN sin hacerse dueña del título, pudiendo embargar bienes del suscriptor y/o del aval solidario.'
        },
        ejercicios: [
          {
            id: 'merc-tc-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué principio de los títulos de crédito establece que el derecho se mide exclusivamente por lo que está escrito textualmente en el documento?',
            opciones: [
              'Autonomía',
              'Literalidad',
              'Legitimación',
              'Consistencia'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Su nombre proviene de "letra" o texto escrito.',
              'Pista 2: Art. 5 LGTOC: "ejercitar el derecho literal que en ellos se consigna".'
            ],
            pista: 'Nivel 1: Se refiere a lo que consta por escrito en el documento. → Nivel 2: Literalidad.',
            explicacion: 'La Literalidad delimita el alcance, monto, plazo e intereses del derecho estrictamente a lo redactado en el título de crédito.'
          },
          {
            id: 'merc-tc-q2',
            tipo: 'opcion_multiple',
            pregunta: 'Si una empresa entrega un pagaré a su abogado mediante "endoso en procuración", ¿qué efecto jurídico produce?',
            opciones: [
              'Le regala la propiedad definitiva del pagaré al abogado',
              'Le otorga facultades para presentarlo al cobro judicial o extrajudicialmente sin transferirle la propiedad',
              'Cancela la deuda del suscriptor',
              'Convierte al abogado en aval solidario'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Revisa los 3 tipos de endoso: propiedad, procuración y garantía.',
              'Pista 2: "En procuración" equivale a un mandato de cobranza (Art. 35 LGTOC).'
            ],
            pista: 'Nivel 1: No es endoso en propiedad sino en procuración. → Nivel 2: Solo faculta al cobro sin transferir la titularidad.',
            explicacion: 'El Art. 35 de la LGTOC señala que el endoso en procuración no transfiere la propiedad, pero da facultad al endosatario para cobrar el título judicial o extrajudicialmente.'
          },
          {
            id: 'merc-tc-q3',
            tipo: 'numerico',
            pregunta: 'Un cliente libra un cheque por $50,000 MXN que el banco devuelve por falta de fondos. Según el Art. 193 de la LGTOC, ¿cuál es la indemnización mínima (20%) que debe pagar además del importe del cheque?',
            respuestaCorrecta: 10000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: El Art. 193 LGTOC fija una indemnización nunca inferior al 20% del valor del cheque.',
              'Pista 2: Calcula 50,000 × 0.20.'
            ],
            pista: 'Nivel 1: Indemnización mínima legal = 20% del cheque. → Nivel 2: 50,000 × 0.20.',
            explicacion: 'El Art. 193 de la LGTOC establece una indemnización mínima del 20% por cheque devuelto por causa imputable al librador: $50,000 × 20% = $10,000 MXN.'
          },
          {
            id: 'merc-tc-q4',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es la diferencia fundamental entre el Pagaré y la Letra de Cambio en la LGTOC?',
            opciones: [
              'El pagaré contiene una promesa incondicional de pago y SÍ admite intereses; la letra de cambio es una orden de pago y NO admite estipulación de intereses',
              'El pagaré solo lo expiden bancos; la letra solo particulares',
              'La letra de cambio no requiere firma',
              'El pagaré no es título de crédito'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Compara "promesa incondicional" (Art. 170) vs "orden incondicional" (Art. 76).',
              'Pista 2: En la letra de cambio la cláusula de intereses se tiene por no puesta (Art. 78 LGTOC).'
            ],
            pista: 'Nivel 1: Pagaré = promesa; Letra = orden. → Nivel 2: El pagaré sí permite pactar intereses, la letra de cambio no.',
            explicacion: 'El pagaré es una promesa incondicional de pago hecha por el suscriptor y permite pactar intereses; la letra de cambio es una orden triangular y el Art. 78 prohíbe estipular intereses.'
          },
          {
            id: 'merc-tc-q5',
            tipo: 'verdadero_falso',
            pregunta: 'El cheque únicamente puede ser expedido a cargo de una institución de crédito (banco) autorizada.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Revisa el Art. 175 de la LGTOC.',
              'Pista 2: A diferencia de la letra o pagaré, el librado en un cheque siempre debe ser un banco.'
            ],
            pista: 'Nivel 1: Piensa quién paga siempre un cheque. → Nivel 2: El Art. 175 LGTOC exige que el librado sea una institución de crédito.',
            explicacion: 'Verdadero. Conforme al Art. 175 de la LGTOC, el cheque solo puede ser expedido a cargo de una institución de crédito (banco).'
          }
        ]
      },

      /* =======================================================
         TEMA 4: OBLIGACIONES MERCANTILES
         ======================================================= */
      {
        id: 'merc-obligaciones-mercantiles',
        unidad: 'Unidad 4 · Deberes y contratación',
        titulo: 'Obligaciones mercantiles y deberes del comerciante',
        subtitulo: 'Art. 16 y Arts. 33–46 CCom (RPC, contabilidad y conservación 10 años), libertad de forma, mora e interés legal del 6%.',
        imagenOpcional: { ruta: 'img/merc-obligaciones.png', alt: 'Obligaciones legales del comerciante en México' },
        teoria: {
          introduccion: 'Toda persona física o moral que ejerce el comercio en México asume deberes legales específicos ante terceros y autoridades (Art. 16 CCom), además de reglas propias para el cumplimiento de contratos y deudas mercantiles.',
          parrafos: [
            'Deberes esenciales del comerciante (Art. 16 CCom): (1) inscribir en el Registro Público de Comercio (RPC) los documentos cuyo tenor y autenticidad deban hacerse notorios (como actas constitutivas y poderes); (2) mantener un sistema de contabilidad adecuado conforme al Art. 33 CCom (permitiendo identificar operaciones individuales, seguir la huella de cifras y preparar estados financieros); y (3) conservar la correspondencia, comprobantes y libros de contabilidad por un plazo mínimo de 10 años (Arts. 38 y 46 CCom).',
            'En materia de obligaciones contractuales mercantiles rige el principio de libertad de forma (Art. 78 CCom: cada uno se obliga en la manera y términos que aparezca que quiso obligarse), los términos vencen fatalmente sin días de gracia (Art. 84), la mora comienza al día siguiente del vencimiento (Art. 85) y, si en un préstamo mercantil hay retraso sin tasa pactada, aplica el interés moratorio legal del 6% anual (Art. 362 CCom).'
          ],
          puntosClave: [
            'Conservación mercantil obligatoria: mínimo 10 años para libros, registros y comprobantes (Arts. 38 y 46 CCom).',
            'Libros obligatorios de sociedades (Art. 34 y 36 CCom): Libro Mayor y Libro de Actas de Asambleas/Consejo.',
            'Principio de libertad de forma (Art. 78 CCom): las convenciones mercantiles obligan sin formalidades rígidas salvo cuando la ley exige escritura (ej. sociedades).',
            'Interés moratorio legal mercantil (Art. 362 CCom): 6% anual cuando las partes no pactaron una tasa distinta.'
          ],
          formulas: [
            'Interés moratorio legal mercantil (Art. 362 CCom) = Capital × 6% × (Meses de retraso ÷ 12)',
            'Plazo legal de conservación contable (Arts. 38 y 46 CCom) = Mínimo 10 años'
          ],
          notaMX: 'Enfoque México: no confundas el plazo fiscal general de conservación del Art. 30 CFF (5 años, con excepciones permanentes como actas constitutivas y pérdidas) con el plazo mercantil de los Arts. 38 y 46 CCom (10 años).'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Los 4 Deberes Legales del Comerciante (Art. 16 y Arts. 33–46 CCom)',
            descripcion: 'Resumen visual de obligaciones mercantiles, conservación documental e interés moratorio.',
            contenido: `<svg viewBox="0 0 560 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuatro deberes legales del comerciante en México">
              <rect x="6" y="6" width="548" height="203" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">OBLIGACIONES MERCANTILES CLAVE (CÓDIGO DE COMERCIO)</text>

              <rect x="20" y="48" width="122" height="106" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="81" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#0D5E87">1. REGISTRO RPC</text>
              <text x="81" y="92" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Inscribir actas,</text>
              <text x="81" y="108" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">poderes y</text>
              <text x="81" y="124" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">estatutos</text>
              <text x="81" y="144" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#1899D6">Art. 16 y 19</text>

              <rect x="152" y="48" width="122" height="106" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="213" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#2B6500">2. CONTABILIDAD</text>
              <text x="213" y="92" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Sistema adecuado,</text>
              <text x="213" y="108" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Libro Mayor y</text>
              <text x="213" y="124" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Libro de Actas</text>
              <text x="213" y="144" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#46A302">Arts. 33 a 37</text>

              <rect x="284" y="48" width="122" height="106" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="345" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#7C5000">3. CONSERVACIÓN</text>
              <text x="345" y="95" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#9E6800">10 AÑOS</text>
              <text x="345" y="116" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Libros, pólizas y</text>
              <text x="345" y="130" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">correspondencia</text>
              <text x="345" y="144" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#7C5000">Arts. 38 y 46</text>

              <rect x="416" y="48" width="124" height="106" rx="12" fill="#FFDFE0" stroke="#FF4B4B" stroke-width="2"/>
              <text x="478" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#A61717">4. MORA LEGAL</text>
              <text x="478" y="95" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#EA2B2B">6% ANUAL</text>
              <text x="478" y="116" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Sin días de gracia</text>
              <text x="478" y="130" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">(si no se pactó %)</text>
              <text x="478" y="144" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#A61717">Arts. 84, 85 y 362</text>

              <rect x="20" y="168" width="520" height="28" rx="8" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="1.5"/>
              <text x="280" y="186" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#3C3C3C">Art. 78 CCom: Libertad de forma contractual · Art. 37: Contabilidad en idioma español</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Interés moratorio legal (6% anual) y conservación contable',
          enunciado: 'Una distribuidora otorga un préstamo mercantil de $200,000 MXN a un proveedor sin pactar tasa de interés moratorio. El proveedor se retrasa 6 meses después de la fecha pactada de vencimiento. Además, el contador pregunta si puede destruir los libros de contabilidad de hace 6 años.',
          pasos: [
            {
              titulo: 'Determinar cuándo inicia la mora mercantil (Arts. 84 y 85 CCom)',
              detalle: 'En contratos mercantiles con fecha fija no se reconocen términos de gracia; la mora inicia automáticamente al día siguiente del vencimiento.',
              calculo: 'Inicio de mora: día siguiente al vencimiento (sin requerimiento previo)'
            },
            {
              titulo: 'Calcular el interés moratorio legal del 6% anual (Art. 362 CCom)',
              detalle: 'Al no haberse pactado tasa moratoria convencional, aplica el tipo legal mercantil del 6% anual proporcional a 6 meses (medio año).',
              calculo: 'Interés anual = $200,000 × 0.06 = $12,000 | Por 6 meses (6/12) = $6,000 MXN | Total = $206,000'
            },
            {
              titulo: 'Resolver sobre la destrucción de los libros de hace 6 años',
              detalle: 'Aunque el plazo fiscal general del Art. 30 CFF es de 5 años, los Arts. 38 y 46 del Código de Comercio obligan a conservar la contabilidad y comprobantes por mínimo 10 años.',
              calculo: 'Antigüedad 6 años < 10 años obligatorios → NO pueden destruirse aún (faltan 4 años)'
            }
          ],
          resultado: 'El interés moratorio legal por 6 meses es de $6,000 MXN (total $206,000) y los libros de hace 6 años deben seguir conservándose hasta cumplir 10 años.'
        },
        ejercicios: [
          {
            id: 'merc-om-q1',
            tipo: 'opcion_multiple',
            pregunta: 'De acuerdo con los Artículos 38 y 46 del Código de Comercio, ¿por cuánto tiempo mínimo debe conservar el comerciante los comprobantes originales, correspondencia y registros contables?',
            opciones: ['3 años', '5 años', '10 años', '20 años'],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: No lo confundas con el plazo general de 5 años del Código Fiscal de la Federación.',
              'Pista 2: El Código de Comercio exige el doble: mínimo 10 años.'
            ],
            pista: 'Nivel 1: Es mayor que el plazo fiscal general de 5 años. → Nivel 2: Mínimo 10 años (Arts. 38 y 46 CCom).',
            explicacion: 'Los Arts. 38 y 46 del Código de Comercio obligan al comerciante a conservar sus libros, registros y correspondencia por un plazo mínimo de 10 años.'
          },
          {
            id: 'merc-om-q2',
            tipo: 'numerico',
            pregunta: 'En un préstamo mercantil de $100,000 MXN sin tasa moratoria pactada, el deudor se atrasa exactamente 1 año completo. ¿Cuánto debe pagar de interés moratorio legal (6% anual, Art. 362 CCom)?',
            respuestaCorrecta: 6000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: El interés moratorio legal mercantil en México es del 6% anual (Art. 362 CCom).',
              'Pista 2: Calcula 100,000 × 0.06.'
            ],
            pista: 'Nivel 1: Tasa legal mercantil = 6% anual (Art. 362 CCom). → Nivel 2: 100,000 × 0.06.',
            explicacion: 'Conforme al Art. 362 del Código de Comercio, a falta de tasa pactada el deudor moroso paga el 6% anual: $100,000 × 6% = $6,000 MXN.'
          },
          {
            id: 'merc-om-q3',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué dispone el Artículo 37 del Código de Comercio respecto al idioma en que deben llevarse los registros contables en México?',
            opciones: [
              'Pueden llevarse únicamente en inglés si la empresa es extranjera',
              'Todos los registros deberán llevarse en castellano (español), aunque el comerciante sea extranjero',
              'Es opcional siempre que tengan traducción oral',
              'Solo aplica a sociedades cotizadas en bolsa'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Aplica obligatoriamente a todo comerciante que opere en territorio mexicano.',
              'Pista 2: El Art. 37 CCom exige idioma castellano (español), incluso para comerciantes extranjeros.'
            ],
            pista: 'Nivel 1: Es una regla uniforme para operar en México. → Nivel 2: Art. 37 CCom exige registros en castellano (español).',
            explicacion: 'El Art. 37 del Código de Comercio establece que todos los registros contables deben llevarse en castellano, aunque el comerciante sea extranjero, bajo sanción de multa.'
          },
          {
            id: 'merc-om-q4',
            tipo: 'verdadero_falso',
            pregunta: 'En los contratos mercantiles con fecha pactada de cumplimiento, el Art. 84 del Código de Comercio concede automáticamente 15 días de gracia antes de incurrir en mora.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: El tráfico mercantil exige puntualidad estricta en los pagos.',
              'Pista 2: El Art. 84 CCom establece expresamente que NO se reconocen términos de gracia o cortesía.'
            ],
            pista: 'Nivel 1: En derecho mercantil los plazos son estrictos. → Nivel 2: Art. 84 CCom prohíbe reconocer días de gracia o cortesía.',
            explicacion: 'Falso. El Art. 84 del Código de Comercio dispone que en los contratos mercantiles no se reconocerán términos de gracia o cortesía.'
          },
          {
            id: 'merc-om-q5',
            tipo: 'opcion_multiple',
            pregunta: 'Según el Art. 78 del Código de Comercio, ¿en qué consiste el principio de libertad de forma en las convenciones mercantiles?',
            opciones: [
              'Ningún contrato mercantil es obligatorio hasta que lo autorice un juez',
              'Cada parte se obliga en la manera y términos que aparezca que quiso obligarse, sin depender de formalidades determinadas salvo excepción de ley',
              'Solo son válidos los contratos redactados ante notario público',
              'Las partes pueden incumplir si el contrato fue electrónico'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Busca agilizar el comercio permitiendo acuerdos verbales, escritos o electrónicos.',
              'Pista 2: Art. 78 CCom: la validez no depende de formalidades salvo que la ley exija una forma específica (como escritura pública para constituir una S.A.).'
            ],
            pista: 'Nivel 1: El comercio busca agilidad sin solemnidades innecesarias. → Nivel 2: Cada uno se obliga como quiso obligarse (Art. 78 CCom).',
            explicacion: 'El Art. 78 del CCom consagra el consensualismo/libertad de forma: los acuerdos mercantiles obligan según la voluntad manifestada, salvo los casos que requieran formalidad legal expresa.'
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
