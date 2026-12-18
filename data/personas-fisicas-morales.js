'use strict';

(() => {
  const MODULE = {
    id: 'personas-fisicas-morales',
    titulo: 'Personas Físicas y Morales',
    descripcion: 'Atributos de la personalidad, diferencias jurídicas y fiscales, regímenes comunes ante el SAT, obligaciones y casos prácticos en México.',
    temas: [
      /* =======================================================
         TEMA 1: ATRIBUTOS DE LA PERSONALIDAD Y DIFERENCIAS CLAVE
         ======================================================= */
      {
        id: 'pfm-atributos-personalidad',
        unidad: 'Unidad 1 · Fundamentos jurídicos y fiscales',
        titulo: 'Atributos de la personalidad y diferencias PF vs PM',
        subtitulo: 'Los 6 atributos de la Persona Física frente a los 5 de la Persona Moral, estructura del RFC y responsabilidad patrimonial.',
        imagenOpcional: { ruta: 'img/pfm-atributos.png', alt: 'Comparativa de atributos de Persona Física y Persona Moral en México' },
        teoria: {
          introduccion: 'En el Derecho mexicano (Código Civil Federal y Código Fiscal de la Federación), los sujetos de derechos y obligaciones se dividen en Personas Físicas (seres humanos) y Personas Morales (entidades creadas por la ley, como S.A. de C.V., S. de R.L. o A.C.).',
          parrafos: [
            'La Persona Física posee 6 atributos de la personalidad: Nombre, Domicilio, Estado Civil, Capacidad (de goce y de ejercicio), Patrimonio y Nacionalidad. Nace jurídicamente con el nacimiento biológico y se identifica fiscalmente con un RFC de 13 caracteres (4 letras + 6 dígitos de fecha de nacimiento + 3 de homoclave).',
            'La Persona Moral posee solo 5 atributos: Denominación o Razón Social, Domicilio social, Capacidad (limitada a su objeto social), Patrimonio propio y Nacionalidad. NUNCA tiene Estado Civil. Nace mediante acta constitutiva ante fedatario público (o en línea para S.A.S.) y su RFC tiene 12 caracteres (3 letras + 6 dígitos de constitución + 3 de homoclave).'
          ],
          puntosClave: [
            'Diferencia clásica de examen: la Persona Moral NO tiene estado civil.',
            'RFC Persona Física = 13 caracteres (4 letras + AAMMDD + 3 homoclave).',
            'RFC Persona Moral = 12 caracteres (3 letras + AAMMDD + 3 homoclave).',
            'Responsabilidad: la PF responde con todo su patrimonio personal; en sociedades de capital (S.A., S. de R.L., S.A.S.), la responsabilidad de los socios se limita a sus aportaciones.'
          ],
          formulas: [
            'Persona Física: 6 atributos (incluye Estado Civil) · RFC = 13 caracteres',
            'Persona Moral: 5 atributos (SIN Estado Civil) · RFC = 12 caracteres'
          ],
          notaMX: 'Enfoque México: el Art. 25 del Código Civil Federal reconoce a las sociedades civiles y mercantiles, sindicatos y asociaciones como personas morales con patrimonio distinto al de sus integrantes.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Comparativa técnica: Persona Física vs Persona Moral (México)',
            descripcion: 'Atributos de la personalidad, longitud del RFC y alcance de responsabilidad patrimonial.',
            contenido: `<svg viewBox="0 0 560 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa de atributos y RFC entre Persona Física y Persona Moral">
              <rect x="6" y="6" width="548" height="213" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">PERSONA FÍSICA vs PERSONA MORAL (MÉXICO)</text>

              <!-- Persona Física -->
              <rect x="20" y="48" width="248" height="156" rx="14" fill="#FFFFFF" stroke="#FF9600" stroke-width="2.5"/>
              <rect x="20" y="48" width="248" height="34" rx="12" fill="#FFF1DB"/>
              <text x="144" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13.5" font-weight="900" fill="#B86B00">PERSONA FÍSICA (PF)</text>
              <text x="36" y="102" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#1F1F1F">• 6 atributos: Nombre, Domicilio,</text>
              <text x="44" y="118" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#B86B00">Estado Civil, Capacidad, Patrimonio,</text>
              <text x="44" y="134" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#1F1F1F">Nacionalidad.</text>
              <text x="36" y="156" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#3C3C3C">• RFC: 13 caracteres (Ej. GALS980514AB1)</text>
              <text x="36" y="176" font-family="Nunito,sans-serif" font-size="11.5" font-weight="700" fill="#3C3C3C">• Actúa por sí misma (1 individuo)</text>
              <text x="36" y="194" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#EA2B2B">• Responde con patrimonio personal</text>

              <!-- Persona Moral -->
              <rect x="292" y="48" width="248" height="156" rx="14" fill="#FFFFFF" stroke="#1CB0F6" stroke-width="2.5"/>
              <rect x="292" y="48" width="248" height="34" rx="12" fill="#DDF4FF"/>
              <text x="416" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13.5" font-weight="900" fill="#0D5E87">PERSONA MORAL (PM)</text>
              <text x="308" y="102" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#1F1F1F">• 5 atributos: Denominación/Razón,</text>
              <text x="316" y="118" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#1F1F1F">Domicilio, Capacidad (objeto social),</text>
              <text x="316" y="134" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#EA2B2B">Patrimonio, Nac. (SIN Estado Civil)</text>
              <text x="308" y="156" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#3C3C3C">• RFC: 12 caracteres (Ej. CSA240310XY9)</text>
              <text x="308" y="176" font-family="Nunito,sans-serif" font-size="11.5" font-weight="700" fill="#3C3C3C">• Actúa vía Representante Legal</text>
              <text x="308" y="194" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#46A302">• Patrimonio separado de los socios</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Identificación de atributos y RFC en un despacho contable',
          enunciado: 'Samantha García López (nacida el 14/05/1998) constituye junto con un socio la empresa "Contadores del Sur Asociados, S.A. de C.V." el 10/03/2024. Identifica los atributos, el tipo de nombre y la estructura del RFC de ambos contribuyentes.',
          pasos: [
            {
              titulo: 'Analizar a Samantha como Persona Física',
              detalle: 'Cuenta con los 6 atributos completos, incluyendo Estado Civil y nombre propio. Su RFC inicia con 4 letras (primera letra y vocal del apellido paterno, inicial del materno e inicial del nombre).',
              calculo: 'PF → 6 atributos | RFC (13 chars): GALS + 980514 + 3 homoclave = 13 caracteres'
            },
            {
              titulo: 'Analizar a la sociedad como Persona Moral',
              detalle: 'Tiene solo 5 atributos (carece de estado civil) y en lugar de nombre propio tiene una Denominación Social. Su capacidad jurídica se limita a lo estipulado en su objeto social.',
              calculo: 'PM → 5 atributos (sin estado civil) | RFC (12 chars): CSA + 240310 + 3 homoclave = 12 caracteres'
            },
            {
              titulo: 'Distinguir la representación y el patrimonio',
              detalle: 'La S.A. de C.V. necesita un Representante Legal con poder notarial para firmar contratos y tramitar su e.firma; sus deudas se cubren con el patrimonio social, no con la casa de Samantha.',
              calculo: 'PF: actúa por derecho propio | PM: actúa mediante Representante Legal y patrimonio autónomo'
            }
          ],
          resultado: 'Samantha (PF) tiene 6 atributos y RFC de 13 caracteres; su S.A. de C.V. (PM) tiene 5 atributos (sin estado civil), RFC de 12 caracteres y patrimonio separado.'
        },
        ejercicios: [
          {
            id: 'pfm-ap-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál de los siguientes atributos de la personalidad corresponde ÚNICAMENTE a la Persona Física y NO existe en la Persona Moral?',
            opciones: ['Domicilio', 'Patrimonio', 'Estado civil', 'Nacionalidad'],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: Piensa en un atributo que solo puede predicarse de un ser humano en relación con la familia.',
              'Pista 2: Una empresa no puede ser soltera ni casada → Estado civil.'
            ],
            pista: 'Nivel 1: Es un atributo exclusivamente humano y familiar. → Nivel 2: Estado civil.',
            explicacion: 'Las personas morales tienen denominación o razón social, domicilio, patrimonio, capacidad y nacionalidad, pero carecen de estado civil.'
          },
          {
            id: 'pfm-ap-q2',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuántos caracteres tiene el Registro Federal de Contribuyentes (RFC) con homoclave de una Persona Moral y cuántos el de una Persona Física?',
            opciones: [
              'Persona Moral: 13 caracteres · Persona Física: 12 caracteres',
              'Persona Moral: 12 caracteres · Persona Física: 13 caracteres',
              'Ambos tienen exactamente 18 caracteres (igual que la CURP)',
              'Persona Moral: 10 caracteres · Persona Física: 11 caracteres'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: El RFC de Persona Física comienza con 4 letras; el de Persona Moral solo con 3 letras.',
              'Pista 2: 3 + 6 + 3 = 12 (PM) y 4 + 6 + 3 = 13 (PF).'
            ],
            pista: 'Nivel 1: PM inicia con 3 letras y PF con 4 letras. → Nivel 2: PM = 12 caracteres; PF = 13 caracteres.',
            explicacion: 'El RFC de una Persona Moral se compone de 12 caracteres (3 letras + fecha de constitución AAMMDD + 3 de homoclave) y el de una Persona Física de 13 caracteres.'
          },
          {
            id: 'pfm-ap-q3',
            tipo: 'verdadero_falso',
            pregunta: 'La capacidad jurídica de una Persona Moral es ilimitada y le permite celebrar cualquier acto sin importar lo que diga su acta constitutiva.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Revisa el Art. 26 del Código Civil Federal sobre la capacidad de las personas morales.',
              'Pista 2: La capacidad de una Persona Moral está circunscrita a los fines de su objeto social.'
            ],
            pista: 'Nivel 1: La Persona Moral solo puede ejercitar derechos necesarios para cumplir su fin. → Nivel 2: Su capacidad está limitada a su objeto social.',
            explicacion: 'Falso. Conforme al Art. 26 del CCF, las personas morales ejercitan solo los derechos necesarios para realizar el objeto de su institución (objeto social).'
          },
          {
            id: 'pfm-ap-q4',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es la diferencia técnica entre "Denominación Social" y "Razón Social" en una Persona Moral?',
            opciones: [
              'La denominación social es un nombre libre/fantasía (ej. "Soluciones Maya"); la razón social se forma con el nombre de uno o más socios (ej. "Pérez y López")',
              'La razón social solo se usa en Personas Físicas',
              'Son exactamente sinónimos sin diferencia legal',
              'La denominación social no requiere autorización de la Secretaría de Economía'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Recuerda el ejemplo de una S.A. (denominación libre) frente a una S. en N.C. (apellidos de socios).',
              'Pista 2: Denominación = nombre libre; Razón social = apellidos de uno o más socios.'
            ],
            pista: 'Nivel 1: Compara un nombre comercial libre con apellidos de socios. → Nivel 2: Denominación = libre; Razón social = nombres de socios.',
            explicacion: 'La denominación social es de creación libre (clásica de la S.A.), mientras que la razón social se integra con los nombres/apellidos de uno o más socios.'
          },
          {
            id: 'pfm-ap-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Por conducto de quién ejerce sus derechos y firma contratos una Persona Moral?',
            opciones: [
              'De cualquier cliente que facture con ella',
              'De sus órganos de representación (Representante Legal, Administrador Único o Consejo de Administración)',
              'Directamente del notario público en cada venta',
              'Del SAT de manera automática'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Como ente jurídico abstracto, requiere personas físicas facultadas en su escritura constitutiva o poder.',
              'Pista 2: Actúa mediante sus órganos de administración o representante legal (Art. 27 CCF y Art. 10 LGSM).'
            ],
            pista: 'Nivel 1: Un ente jurídico necesita representantes facultados. → Nivel 2: Órganos de administración / Representante Legal.',
            explicacion: 'Conforme al Art. 27 del CCF y Art. 10 de la LGSM, las personas morales obran y se obligan por medio de los órganos que las representan.'
          }
        ]
      },

      /* =======================================================
         TEMA 2: REGÍMENES FISCALES COMUNES EN MÉXICO
         ======================================================= */
      {
        id: 'pfm-regimenes-fiscales',
        unidad: 'Unidad 2 · Regímenes fiscales SAT',
        titulo: 'Regímenes fiscales comunes (PF y PM)',
        subtitulo: 'Sueldos, Actividad Empresarial, RESICO PF, Arrendamiento, Régimen General PM (Título II) y RESICO PM.',
        imagenOpcional: { ruta: 'img/pfm-regimenes.png', alt: 'Mapa de regímenes fiscales para Personas Físicas y Morales ante el SAT' },
        teoria: {
          introduccion: 'Un régimen fiscal es el conjunto de derechos y obligaciones que el SAT asigna a cada contribuyente según su tipo de personalidad (PF o PM), actividad económica y nivel de ingresos conforme a la Ley del ISR (LISR).',
          parrafos: [
            'En Personas Físicas los regímenes más frecuentes son: (1) Sueldos y Salarios (trabajadores subordinados con retención patronal), (2) Actividades Empresariales y Profesionales (honorarios/comercio sin tope de ingresos; permite deducciones autorizadas y aplica tarifa progresiva de hasta 35%), (3) RESICO PF (Art. 113-E LISR: tope de $3,500,000 anuales, tasas simplificadas del 1.0% al 2.5% directo sobre ingresos efectivamente cobrados, sin deducciones para ISR pero sí acreditamiento de IVA), y (4) Arrendamiento de inmuebles (permite deducciones comprobadas o deducción opcional "ciega" del 35%).',
            'En Personas Morales destacan: (1) Régimen General de Ley (Título II LISR: acumula ingresos al devengarse, tasa fija del 30% de ISR y pagos provisionales con Coeficiente de Utilidad), (2) RESICO PM (Art. 206 LISR: obligatorio/aplicable a PM integradas únicamente por socios PF con ingresos hasta $35,000,000 anuales; tributa con flujo de efectivo a tasa 30% sobre utilidad real), y (3) Fines No Lucrativos (Título III, como donatarias autorizadas).'
          ],
          puntosClave: [
            'RESICO PF: tope $3.5 millones/año · tasa 1% a 2.5% sobre ingresos cobrados · NO admite deducciones para ISR · incompatible con ser socio o accionista de una PM (salvo excepciones del Art. 113-E).',
            'Actividad Empresarial y Profesional PF: sin tope de ingresos · deduce gastos autorizados · tarifa progresiva (1.92% a 35%).',
            'Régimen General PM (Título II): tasa fija 30% ISR · pagos provisionales basados en Coeficiente de Utilidad.',
            'RESICO PM: tope $35 millones/año · solo socios personas físicas · tributa sobre flujo de efectivo (cobrado menos pagado).'
          ],
          formulas: [
            'ISR mensual RESICO PF = Ingresos efectivamente cobrados (sin IVA) × Tasa aplicable (1.0% a 2.5%)',
            'ISR anual PM (Título II / RESICO PM) = Resultado Fiscal × 30%'
          ],
          notaMX: 'Enfoque México: los contribuyentes de RESICO PF sí deben pedir facturas de sus gastos para acreditar el IVA (16%), aunque esos gastos no se resten en el cálculo del ISR simplificado.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Mapa comparativo de los principales regímenes fiscales (LISR)',
            descripcion: 'Topes de ingresos, base de cálculo y tasas aplicables en México.',
            contenido: `<svg viewBox="0 0 560 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa de regímenes fiscales comunes en México">
              <rect x="6" y="6" width="548" height="213" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">REGÍMENES FISCALES COMUNES ANTE EL SAT (LISR)</text>

              <!-- Fila PF -->
              <rect x="18" y="44" width="168" height="78" rx="12" fill="#FFF1DB" stroke="#FF9600" stroke-width="2"/>
              <text x="102" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#B86B00">PF · RESICO</text>
              <text x="102" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#1F1F1F">Tope: $3.5M / año</text>
              <text x="102" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">1%–2.5% sobre cobrado</text>
              <text x="102" y="112" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#B86B00">Sin deducciones ISR</text>

              <rect x="196" y="44" width="168" height="78" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="280" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#7C5000">PF · ACT. EMPRESARIAL</text>
              <text x="280" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#1F1F1F">Sin tope de ingresos</text>
              <text x="280" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Tarifa 1.92% a 35%</text>
              <text x="280" y="112" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#7C5000">SÍ deduce gastos</text>

              <rect x="374" y="44" width="168" height="78" rx="12" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2"/>
              <text x="458" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#682B99">PF · SUELDOS / ARREND.</text>
              <text x="458" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#1F1F1F">Tarifa progresiva</text>
              <text x="458" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Sueldos: retiene patrón</text>
              <text x="458" y="112" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#682B99">Arrend.: deducción ciega 35%</text>

              <!-- Fila PM -->
              <rect x="18" y="134" width="256" height="72" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2.5"/>
              <text x="146" y="155" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#0D5E87">PM · RÉGIMEN GENERAL (TÍTULO II)</text>
              <text x="146" y="174" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Sin tope · Acumula al facturar/devengar</text>
              <text x="146" y="192" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#1899D6">Tasa fija 30% ISR · Coeficiente de Utilidad</text>

              <rect x="286" y="134" width="256" height="72" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2.5"/>
              <text x="414" y="155" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#2B6500">PM · RESICO PERSONAS MORALES</text>
              <text x="414" y="174" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Tope: $35M / año · Solo socios PF</text>
              <text x="414" y="192" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#46A302">Tasa 30% sobre Flujo de Efectivo real</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Pago provisional mensual en RESICO Persona Física',
          enunciado: 'Un arquitecto en RESICO Persona Física facturó y cobró en abril $80,000 MXN (sin IVA) a clientes particulares y facturó otros $20,000 que le pagarán hasta mayo. Conforme a la tabla mensual del Art. 113-E LISR, ingresos mensuales de hasta $83,333.33 pagan tasa del 1.50%. Calcula su ISR del mes.',
          pasos: [
            {
              titulo: 'Identificar la base gravable (flujo de efectivo)',
              detalle: 'En RESICO PF solo se acumulan los ingresos efectivamente cobrados en el mes, sin incluir el IVA. Los $20,000 que se cobrarán en mayo NO entran en abril.',
              calculo: 'Ingresos cobrados en abril (base ISR) = $80,000 MXN'
            },
            {
              titulo: 'Ubicar la tasa aplicable en la tabla del Art. 113-E LISR',
              detalle: 'Al ser $80,000 (mayor a $50,000 y menor o igual a $83,333.33), le corresponde la tasa directa del 1.50% sin restar deducciones de ISR.',
              calculo: 'Tasa aplicable = 1.50% (0.015)'
            },
            {
              titulo: 'Calcular el ISR mensual a pagar',
              detalle: 'Se multiplica directamente la base cobrada por el 1.50%.',
              calculo: 'ISR mensual = $80,000 × 0.015 = $1,200 MXN (a pagar a más tardar el 17 de mayo)'
            }
          ],
          resultado: 'El arquitecto paga $1,200 MXN de ISR por abril y acumulará los $20,000 restantes hasta mayo cuando efectivamente los cobre.'
        },
        ejercicios: [
          {
            id: 'pfm-rf-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es el límite máximo de ingresos anuales para tributar en RESICO Persona Física (Art. 113-E LISR) y cuál para RESICO Persona Moral (Art. 206 LISR)?',
            opciones: [
              '$2,000,000 PF y $10,000,000 PM',
              '$3,500,000 PF y $35,000,000 PM',
              '$5,000,000 PF y $50,000,000 PM',
              'Ninguno tiene límite de ingresos'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: El tope de RESICO PM es exactamente diez veces el de RESICO PF.',
              'Pista 2: $3.5 millones para PF y $35 millones para PM.'
            ],
            pista: 'Nivel 1: El límite de PM es 10 veces el de PF. → Nivel 2: $3.5 millones (PF) y $35 millones (PM).',
            explicacion: 'El Art. 113-E fija el tope de $3,500,000 MXN para RESICO PF y el Art. 206 fija $35,000,000 MXN para RESICO PM.'
          },
          {
            id: 'pfm-rf-q2',
            tipo: 'numerico',
            pregunta: 'Una diseñadora en RESICO PF cobra en el mes $40,000 MXN (sin IVA) a público en general. La tabla mensual del Art. 113-E establece una tasa de 1.10% para ingresos de hasta $50,000. ¿Cuánto ISR pagará ese mes?',
            respuestaCorrecta: 440,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: En RESICO PF se multiplica el ingreso cobrado directo por la tasa aplicable.',
              'Pista 2: Calcula 40,000 × 0.011.'
            ],
            pista: 'Nivel 1: Base cobrada × tasa del 1.10%. → Nivel 2: 40,000 × 0.011.',
            explicacion: 'ISR mensual = $40,000 × 1.10% = $440 MXN.'
          },
          {
            id: 'pfm-rf-q3',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué porcentaje de "deducción opcional" (conocida como deducción ciega, sin comprobar gastos) pueden aplicar las Personas Físicas en el Régimen de Arrendamiento de inmuebles?',
            opciones: ['15%', '25%', '35%', '50%'],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: Está prevista en el Art. 115 de la LISR como alternativa a las deducciones comprobadas.',
              'Pista 2: Equivale al 35% de los ingresos de renta (más el impuesto predial pagado).'
            ],
            pista: 'Nivel 1: Art. 115 LISR, alternativa a deducir gastos reales. → Nivel 2: 35% (más predial).',
            explicacion: 'El Art. 115 de la LISR permite a los arrendadores PF optar por deducir el 35% de sus ingresos sin comprobación (deducción ciega) más el impuesto predial.'
          },
          {
            id: 'pfm-rf-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Una Persona Física que es accionista de una S.A. de C.V. lucrativa puede tributar libremente en RESICO Persona Física sin ninguna restricción.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Revisa los impedimentos del Art. 113-E de la LISR.',
              'Pista 2: Por regla general, ser socio o accionista de una persona moral impide tributar en RESICO PF (salvo excepciones puntuales como cooperativas o sociedades no lucrativas).'
            ],
            pista: 'Nivel 1: El Art. 113-E establece prohibiciones expresas para entrar a RESICO PF. → Nivel 2: Ser socio/accionista de PM lucrativa impide tributar en RESICO PF.',
            explicacion: 'Falso. El Art. 113-E fracc. I de la LISR excluye de RESICO PF a quienes sean socios, accionistas o integrantes de personas morales lucrativas.'
          },
          {
            id: 'pfm-rf-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es la tasa fija del Impuesto sobre la Renta (ISR) aplicable al resultado fiscal de las Personas Morales en México (Régimen General y RESICO PM)?',
            opciones: ['16%', '25%', '30%', '35%'],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: No la confundas con el IVA (16%) ni con la tasa máxima de PF (35%).',
              'Pista 2: El Art. 9 de la LISR fija la tasa del 30% para Personas Morales.'
            ],
            pista: 'Nivel 1: 16% es IVA y 35% es el tope de PF. → Nivel 2: Art. 9 LISR establece 30% fijo para Personas Morales.',
            explicacion: 'Conforme al Art. 9 de la LISR, las personas morales calculan su ISR aplicando la tasa fija del 30% al resultado fiscal del ejercicio.'
          }
        ]
      },

      /* =======================================================
         TEMA 3: OBLIGACIONES CIVILES Y FISCALES
         ======================================================= */
      {
        id: 'pfm-obligaciones-civiles-fiscales',
        unidad: 'Unidad 3 · Cumplimiento integral',
        titulo: 'Obligaciones civiles y fiscales de PF y PM',
        subtitulo: 'RFC, e.firma, Buzón Tributario, CFDI 4.0, fechas de declaración anual y deberes societarios/civiles.',
        imagenOpcional: { ruta: 'img/pfm-obligaciones.png', alt: 'Calendario anual de obligaciones fiscales de PF y PM en México' },
        teoria: {
          introduccion: 'Operar formalmente en México exige cumplir dos frentes en paralelo: obligaciones civiles/corporativas (contratos, asambleas, poderes) y obligaciones fiscales periódicas ante el SAT.',
          parrafos: [
            'En el plano fiscal (Art. 27 CFF y LISR), tanto PF con actividad económica como PM deben: inscribirse en el RFC, mantener actualizada su e.firma y Certificado de Sello Digital (CSD), habilitar y vigilar su Buzón Tributario (Art. 17-K CFF), emitir CFDI 4.0 por sus ingresos y nóminas, presentar pagos provisionales/definitivos mensuales (a más tardar el día 17 del mes siguiente) y presentar su Declaración Anual.',
            'Fechas críticas que todo contador debe memorizar: la Declaración Anual de Personas Morales vence el 31 de marzo (dentro de los 3 meses siguientes al cierre del ejercicio) y la Declaración Anual de Personas Físicas vence el 30 de abril. Además, las Personas Morales deben celebrar Asamblea General Ordinaria dentro de los primeros 4 meses del año (Art. 181 LGSM) y presentar el aviso de socios/accionistas ante el SAT cada vez que cambie su estructura accionaria (Art. 27 B-VI CFF).'
          ],
          puntosClave: [
            'Pagos provisionales mensuales (ISR e IVA): a más tardar el día 17 del mes inmediato posterior.',
            'Declaración Anual Persona Moral: enero a 31 de marzo (Art. 9 LISR).',
            'Declaración Anual Persona Física: mes de abril, hasta el 30 de abril (Art. 150 LISR).',
            'Buzón Tributario (Art. 17-K CFF): medio oficial de notificación electrónica; omitir habilitarlo genera multas.'
          ],
          formulas: [
            'Anual PM: 31 de marzo → Reparto PTU PM: 30 de mayo (60 días después)',
            'Anual PF: 30 de abril → Reparto PTU PF: 29 de junio (60 días después)'
          ],
          notaMX: 'Enfoque México: la Carta de Porte, el Complemento de Recepción de Pagos (REP 2.0) y el aviso de socios/accionistas son obligaciones que el SAT audita de manera automatizada.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Calendario Maestro de Obligaciones Anuales en México (PF y PM)',
            descripcion: 'Hitos mensuales y anuales obligatorios que marcan la agenda del Contador Público.',
            contenido: `<svg viewBox="0 0 560 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Línea de tiempo anual de obligaciones fiscales en México">
              <rect x="6" y="6" width="548" height="183" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">CALENDARIO FISCAL ANUAL (SAT · MÉXICO)</text>

              <line x1="38" y1="106" x2="522" y2="106" stroke="#CECECE" stroke-width="5" stroke-linecap="round"/>

              <!-- Hito 1 -->
              <circle cx="80" cy="106" r="10" fill="#1CB0F6" stroke="#FFFFFF" stroke-width="3"/>
              <rect x="20" y="48" width="120" height="44" rx="10" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="80" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#0D5E87">DÍA 17 C/MES</text>
              <text x="80" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Provisionales ISR/IVA</text>

              <!-- Hito 2 -->
              <circle cx="212" cy="106" r="10" fill="#58CC02" stroke="#FFFFFF" stroke-width="3"/>
              <rect x="152" y="48" width="120" height="44" rx="10" fill="#D7FFB8" stroke="#58CC02" stroke-width="2"/>
              <text x="212" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">31 MARZO</text>
              <text x="212" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Anual Persona Moral</text>

              <!-- Hito 3 -->
              <circle cx="344" cy="106" r="10" fill="#FF9600" stroke="#FFFFFF" stroke-width="3"/>
              <rect x="284" y="48" width="120" height="44" rx="10" fill="#FFF1DB" stroke="#FF9600" stroke-width="2"/>
              <text x="344" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#B86B00">30 ABRIL</text>
              <text x="344" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">Anual Persona Física</text>

              <!-- Hito 4 -->
              <circle cx="476" cy="106" r="10" fill="#CE82FF" stroke="#FFFFFF" stroke-width="3"/>
              <rect x="416" y="48" width="120" height="44" rx="10" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2"/>
              <text x="476" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#682B99">MAY / JUN</text>
              <text x="476" y="82" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#3C3C3C">PTU (30 May / 29 Jun)</text>

              <rect x="20" y="132" width="520" height="42" rx="10" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="1.5"/>
              <text x="280" y="150" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#3C3C3C">Obligaciones permanentes: RFC activo · e.firma y CSD · Buzón Tributario (Art. 17-K CFF)</text>
              <text x="280" y="166" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#777777">PM adicional: Asamblea anual (Art. 181 LGSM) y aviso de socios/accionistas (Art. 27 CFF)</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Ruta de cumplimiento de una nueva S. de R.L. de C.V.',
          enunciado: 'Dos ingenieras constituyen una S. de R.L. de C.V. el 15 de agosto de 2026 y facturan su primer proyecto en septiembre. Ordena sus obligaciones civiles y fiscales inmediatas y sus fechas clave.',
          pasos: [
            {
              titulo: 'Cumplimiento inicial corporativo y ante el SAT (agosto)',
              detalle: 'Inscribir el acta constitutiva en el Registro Público de Comercio, tramitar RFC y e.firma de la PM (el representante legal debe tener su propia e.firma vigente), generar CSD para facturar y habilitar el Buzón Tributario.',
              calculo: 'RPC → RFC (12 chars) → e.firma + CSD → Buzón Tributario habilitado'
            },
            {
              titulo: 'Cumplimiento mensual por la factura de septiembre',
              detalle: 'Emitir el CFDI 4.0 correspondiente, registrar la póliza en contabilidad y presentar la declaración mensual de septiembre (ISR e IVA) a más tardar el 17 de octubre.',
              calculo: 'Operación septiembre → Declaración mensual límite: 17 de octubre'
            },
            {
              titulo: 'Cumplimiento anual del ejercicio irregular 2026',
              detalle: 'Al ser Persona Moral, presenta su Declaración Anual del ejercicio 2026 a más tardar el 31 de marzo de 2027 y celebra su Asamblea Ordinaria anual a más tardar en abril de 2027 (Art. 181 LGSM).',
              calculo: 'Anual PM: 31 marzo 2027 | Asamblea anual LGSM: enero–abril 2027'
            }
          ],
          resultado: 'Con esta secuencia la sociedad evita multas de Buzón Tributario, recargos en pagos mensuales y sanciones por omisión de declaración anual.'
        },
        ejercicios: [
          {
            id: 'pfm-ocf-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es la fecha límite legal para presentar la Declaración Anual de ISR de una Persona Moral y de una Persona Física en México?',
            opciones: [
              'PM: 31 de enero · PF: 28 de febrero',
              'PM: 31 de marzo · PF: 30 de abril',
              'PM: 30 de abril · PF: 31 de mayo',
              'Ambas vencen el 17 de diciembre'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Las Personas Morales presentan un mes antes que las Personas Físicas.',
              'Pista 2: Marzo (PM) y Abril (PF).'
            ],
            pista: 'Nivel 1: PM presenta un mes antes que PF. → Nivel 2: PM hasta el 31 de marzo; PF hasta el 30 de abril.',
            explicacion: 'Conforme a los Arts. 9 y 150 de la LISR, las Personas Morales presentan su Declaración Anual a más tardar el 31 de marzo y las Personas Físicas durante abril (hasta el 30 de abril).'
          },
          {
            id: 'pfm-ocf-q2',
            tipo: 'opcion_multiple',
            pregunta: '¿Para qué sirve específicamente el Certificado de Sello Digital (CSD) ante el SAT a diferencia de la e.firma?',
            opciones: [
              'Sirve exclusivamente para timbrar y emitir Comprobantes Fiscales Digitales por Internet (CFDI)',
              'Sustituye al acta constitutiva ante notario',
              'Es un seguro médico empresarial',
              'Sirve únicamente para entrar al IMSS'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: La e.firma firma declaraciones y trámites; el CSD tiene un uso específico diario.',
              'Pista 2: Sin CSD vigente una Persona Moral no puede expedir facturas (CFDI 4.0).'
            ],
            pista: 'Nivel 1: Se requiere diariamente para facturación electrónica. → Nivel 2: Sirve exclusivamente para emitir/timbrar CFDI.',
            explicacion: 'El Certificado de Sello Digital (CSD) es el archivo criptográfico expedido por el SAT cuyo fin exclusivo es sellar y emitir CFDI 4.0.'
          },
          {
            id: 'pfm-ocf-q3',
            tipo: 'verdadero_falso',
            pregunta: 'Cuando cambian los socios o accionistas de una Persona Moral en México, existe obligación fiscal de presentar un aviso de actualización ante el SAT conforme al Art. 27 del CFF.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: El SAT exige transparencia sobre los beneficiarios y accionistas actuales.',
              'Pista 2: El Art. 27 apartado B fracc. VI del CFF establece el aviso dentro de los 30 días hábiles siguientes a la modificación.'
            ],
            pista: 'Nivel 1: El SAT controla el padrón actualizado de socios y accionistas. → Nivel 2: Sí es obligatorio (Art. 27 B-VI CFF, 30 días hábiles).',
            explicacion: 'Verdadero. Las Personas Morales deben presentar aviso ante el RFC con el nombre y RFC de sus socios o accionistas cada vez que exista una modificación o incorporación.'
          },
          {
            id: 'pfm-ocf-q4',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué artículo del Código Fiscal de la Federación regula el Buzón Tributario como canal oficial de comunicación y notificaciones electrónicas del SAT?',
            opciones: ['Artículo 17-K CFF', 'Artículo 75 CCom', 'Artículo 123 Constitucional', 'Artículo 87 LFT'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Pertenece al Código Fiscal de la Federación (CFF), en la serie de medios electrónicos (Art. 17).',
              'Pista 2: Es el Artículo 17-K del CFF.'
            ],
            pista: 'Nivel 1: Está en el bloque de medios electrónicos del CFF (Art. 17). → Nivel 2: Artículo 17-K CFF.',
            explicacion: 'El Art. 17-K del CFF establece el Buzón Tributario y la obligación de habilitarlo y mantener actualizados los medios de contacto (correo y teléfono).'
          },
          {
            id: 'pfm-ocf-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué obligación corporativa anual establece el Art. 181 de la LGSM para la Asamblea General Ordinaria de una Sociedad Anónima?',
            opciones: [
              'Reunirse por lo menos una vez al año dentro de los cuatro meses siguientes a la clausura del ejercicio social para discutir y aprobar los estados financieros',
              'Cambiar de razón social cada enero',
              'Liquidar la empresa cada 5 años',
              'Repartir el 100% del capital social anualmente'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Se celebra entre enero y abril para aprobar el informe de los administradores y estados financieros.',
              'Pista 2: Art. 181 LGSM: mínimo 1 vez al año dentro de los 4 meses siguientes al cierre.'
            ],
            pista: 'Nivel 1: Sirve para aprobar el cierre financiero anual. → Nivel 2: Al menos una vez al año dentro de los 4 primeros meses (Art. 181 LGSM).',
            explicacion: 'El Art. 181 de la LGSM exige celebrar Asamblea Ordinaria al menos una vez al año dentro de los 4 meses posteriores al cierre del ejercicio para aprobar estados financieros y nombrar o ratificar administradores y comisarios.'
          }
        ]
      },

      /* =======================================================
         TEMA 4: CASOS PRÁCTICOS PF VS PM
         ======================================================= */
      {
        id: 'pfm-casos-practicos',
        unidad: 'Unidad 4 · Asesoría contable aplicada',
        titulo: 'Casos prácticos: ¿Persona Física o Persona Moral?',
        subtitulo: 'Criterios reales para asesorar emprendedores en México: margen de utilidad, socios, riesgo patrimonial y topes SAT.',
        imagenOpcional: { ruta: 'img/pfm-casos-practicos.png', alt: 'Árbol de decisión contable para elegir entre Persona Física y Persona Moral' },
        teoria: {
          introduccion: 'Una de las consultas más valiosas que recibirá Samantha como Contadora Pública es: "¿Me conviene darme de alta como Persona Física o constituir una empresa (Persona Moral)?". La respuesta correcta depende de cuatro variables concretas.',
          parrafos: [
            '1) Número de socios y financiamiento: si hay 2 o más socios o se buscará inversión/licitaciones corporativas, conviene constituir una Persona Moral (S.A. de C.V. o S. de R.L. de C.V.). Si es una sola persona y busca bajo costo inicial, puede operar como Persona Física (o S.A.S. si requiere figura societaria).',
            '2) Margen de utilidad vs gastos deducibles: si una Persona Física vende servicios con pocos gastos (ej. consultoría con 85% de margen) y factura menos de $3.5 millones al año, RESICO PF (1% a 2.5% sobre ingresos) suele ser imbatible. En cambio, si tiene un comercio con ingresos altos pero margen muy estrecho (ej. 5% de utilidad porque el 95% es costo de mercancía), pagar 2.5% sobre ventas brutas en RESICO PF puede resultar MÁS caro que deducir sus costos en Actividad Empresarial o RESICO PM.'
          ],
          puntosClave: [
            'RESICO PF conviene mucho en negocios con ALTO margen de utilidad (pocos gastos) e ingresos ≤ $3.5M.',
            'En negocios con BAJO margen (mucho costo de ventas, ej. abarrotes o distribuidoras), conviene deducir costos reales (Actividad Empresarial PF o RESICO PM).',
            'Cuando existen contratos de alto riesgo legal o patrimonial, la Persona Moral separa el patrimonio personal de los socios.',
            'Siempre compara la carga real de ISR en pesos antes de recomendar un régimen.'
          ],
          formulas: [
            'Carga RESICO PF = Ingresos cobrados × Tasa (1%–2.5%)',
            'Carga RESICO PM = (Ingresos cobrados − Deducciones pagadas) × 30%'
          ],
          notaMX: 'Enfoque México: al migrar de Persona Física a Persona Moral (S.A. de C.V.), recuerda que los socios deben retirar sus ganancias mediante sueldos asimilados/nómina o dividendos (sujetos a 10% ISR adicional sobre dividendos Art. 140 LISR).'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Árbol de decisión contable: PF vs PM en México',
            descripcion: 'Guía rápida para diagnosticar el régimen óptimo de un nuevo negocio.',
            contenido: `<svg viewBox="0 0 560 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Árbol de decisión entre Persona Física y Persona Moral">
              <rect x="6" y="6" width="548" height="203" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="30" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14.5" font-weight="900" fill="#1F1F1F">DIAGNÓSTICO CONTABLE: ¿PF O PM?</text>

              <!-- Nodo raíz -->
              <rect x="165" y="42" width="230" height="36" rx="10" fill="#FFFFFF" stroke="#3C3C3C" stroke-width="2"/>
              <text x="280" y="65" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#1F1F1F">¿Hay 2+ socios o alto riesgo?</text>

              <!-- Ramas -->
              <line x1="210" y1="78" x2="140" y2="108" stroke="#58CC02" stroke-width="2.5"/>
              <line x1="350" y1="78" x2="420" y2="108" stroke="#1CB0F6" stroke-width="2.5"/>
              <text x="152" y="96" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#46A302">NO (1 dueño)</text>
              <text x="394" y="96" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#1899D6">SÍ (Socios)</text>

              <!-- Izquierda PF -->
              <rect x="20" y="110" width="244" height="84" rx="12" fill="#FFF1DB" stroke="#FF9600" stroke-width="2"/>
              <text x="142" y="131" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#B86B00">PERSONA FÍSICA</text>
              <text x="142" y="151" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#2B6500">• Margen alto y ≤ $3.5M → RESICO PF</text>
              <text x="142" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">• Margen bajo o &gt; $3.5M → Act. Emp.</text>
              <text x="142" y="184" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#777777">(Si busca blindaje unipersonal → S.A.S.)</text>

              <!-- Derecha PM -->
              <rect x="296" y="110" width="244" height="84" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="418" y="131" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#0D5E87">PERSONA MORAL</text>
              <text x="418" y="151" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="800" fill="#0D5E87">• Socios PF y ≤ $35M → RESICO PM</text>
              <text x="418" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">• &gt; $35M o socios PM → Rég. General</text>
              <text x="418" y="184" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" font-weight="700" fill="#777777">(S.A. de C.V. o S. de R.L. de C.V.)</text>
            </svg>`
          }
        ],
        ejemploResuelto: {
          titulo: 'Comparativa numérica: comercio de bajo margen en RESICO PF vs RESICO PM',
          enunciado: 'Una distribuidora de abarrotes tiene ingresos cobrados anuales de $3,000,000 MXN y compras/gastos deducibles pagados de $2,850,000 MXN (utilidad real de $150,000, margen del 5%). Compara el ISR anual si opera como RESICO PF (tasa 2.5% sobre ingresos) frente a RESICO PM (tasa 30% sobre utilidad real).',
          pasos: [
            {
              titulo: 'Calcular el ISR anual bajo RESICO Persona Física',
              detalle: 'En RESICO PF no se restan los $2,850,000 de costo de mercancía; se aplica 2.5% directo sobre los $3,000,000 cobrados.',
              calculo: 'ISR RESICO PF = $3,000,000 × 2.5% = $75,000 MXN (se lleva el 50% de su utilidad real)'
            },
            {
              titulo: 'Calcular el ISR anual bajo RESICO Persona Moral',
              detalle: 'En RESICO PM se restan las deducciones efectivamente pagadas para tributar solo sobre la utilidad de flujo real ($150,000) al 30%.',
              calculo: 'Utilidad = $3,000,000 − $2,850,000 = $150,000 | ISR RESICO PM = $150,000 × 30% = $45,000 MXN'
            },
            {
              titulo: 'Emitir recomendación profesional',
              detalle: 'Aunque 2.5% suena mucho menor que 30%, al aplicarse sobre ventas brutas sin deducciones resulta $30,000 más caro que tributar sobre utilidad neta.',
              calculo: 'Ahorro en ISR = $75,000 − $45,000 = $30,000 MXN/año eligiendo deducir costos reales ✓'
            }
          ],
          resultado: 'En negocios de margen estrecho (5%), tributar sobre utilidad real ($45,000 ISR) es $30,000 más eficiente que RESICO PF ($75,000 ISR).'
        },
        ejercicios: [
          {
            id: 'pfm-cp-q1',
            tipo: 'opcion_multiple',
            pregunta: 'Una médica independiente (1 sola persona) factura $1,800,000 al año en consultas, tiene pocos gastos operativos (margen del 90%) y no es socia de ninguna empresa. ¿Qué régimen suele ofrecerle la menor carga de ISR?',
            opciones: [
              'Régimen General de Personas Morales (Título II)',
              'RESICO Persona Física (tasas de 1% a 2.5% sobre ingresos cobrados)',
              'Sociedad en Nombre Colectivo',
              'Título III No Lucrativas'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Tiene ingresos menores a $3.5M, trabaja sola y tiene muy pocos gastos que deducir.',
              'Pista 2: Con margen del 90%, pagar ~2% sobre ingresos en RESICO PF es muchísimo menor que la tarifa progresiva de hasta 30–35%.'
            ],
            pista: 'Nivel 1: Ingresos < $3.5M y margen muy alto (90%). → Nivel 2: RESICO Persona Física ofrece la tasa efectiva más baja.',
            explicacion: 'Cuando los ingresos no superan $3.5M y el margen es alto (pocas deducciones), RESICO PF reduce drásticamente el ISR comparado con la tarifa progresiva o el 30% de PM.'
          },
          {
            id: 'pfm-cp-q2',
            tipo: 'opcion_multiple',
            pregunta: 'Tres socias abrirán una clínica dental con ingresos estimados de $6,000,000 anuales, todas son personas físicas y desean proteger su patrimonio personal y tributar sobre flujo de efectivo. ¿Qué figura y régimen recomiendas?',
            opciones: [
              'Persona Física en RESICO',
              'Persona Moral (S.A. de C.V. o S. de R.L.) en RESICO Personas Morales',
              'Persona Física en Sueldos y Salarios',
              'S.A.S. unipersonal'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Son 3 socias (requieren PM) y sus ingresos de $6M están muy por debajo del tope de $35M de RESICO PM.',
              'Pista 2: Como todas son socias PF y no rebasan $35M, encajan perfecto en RESICO Personas Morales.'
            ],
            pista: 'Nivel 1: 3 socias = Persona Moral; $6M < $35M. → Nivel 2: S.A./S. de R.L. en RESICO Personas Morales.',
            explicacion: 'Una S.A. o S. de R.L. protege el patrimonio personal de las 3 socias y, al ser todas PF con ingresos menores a $35M, tributa con flujo de efectivo en RESICO PM.'
          },
          {
            id: 'pfm-cp-q3',
            tipo: 'numerico',
            pregunta: 'Una Persona Moral en RESICO PM cobra en el año $2,000,000 MXN y paga deducciones autorizadas por $1,600,000 MXN (sin PTU ni pérdidas). ¿Cuánto ISR anual (30%) le corresponde?',
            respuestaCorrecta: 120000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Primero obtén la utilidad fiscal restando los gastos pagados a los ingresos cobrados.',
              'Pista 2: Utilidad = $400,000; multiplica 400,000 × 0.30.'
            ],
            pista: 'Nivel 1: Utilidad = 2,000,000 − 1,600,000 = 400,000. → Nivel 2: Multiplica 400,000 × 0.30.',
            explicacion: 'Utilidad fiscal = $400,000 MXN; ISR anual al 30% = $120,000 MXN.'
          },
          {
            id: 'pfm-cp-q4',
            tipo: 'verdadero_falso',
            pregunta: 'Por su tasa baja (1% a 2.5%), RESICO Persona Física SIEMPRE resulta más barato que cualquier otro régimen sin importar qué tan altos sean los costos de mercancía del negocio.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Recuerda el ejemplo resuelto de la distribuidora de abarrotes con margen del 5%.',
              'Pista 2: Como RESICO PF grava ingresos brutos sin deducciones, en negocios de bajo margen puede resultar más caro.'
            ],
            pista: 'Nivel 1: RESICO PF no permite restar costos de mercancía para ISR. → Nivel 2: En negocios de bajo margen puede costar más que tributar sobre utilidad real.',
            explicacion: 'Falso. En negocios comerciales de bajo margen (donde el costo de ventas absorbe 90%+ del precio), pagar 2%–2.5% sobre ingresos brutos puede superar al ISR sobre utilidad neta.'
          },
          {
            id: 'pfm-cp-q5',
            tipo: 'opcion_multiple',
            pregunta: 'Un cliente Persona Moral ya constituido incorpora como nueva socia a otra empresa (Persona Moral extranjera) y factura $12,000,000 anuales. ¿Puede continuar en RESICO Personas Morales?',
            opciones: [
              'Sí, porque no rebasa los $35,000,000',
              'No, debe migrar al Régimen General (Título II) porque RESICO PM solo admite socios que sean Personas Físicas',
              'Sí, pero pagando el 50% de ISR',
              'Debe convertirse en Persona Física'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Revisa los requisitos del Art. 206 de la LISR para RESICO PM.',
              'Pista 2: Uno de los requisitos indispensables de RESICO PM es estar constituida ÚNICAMENTE por Personas Físicas.'
            ],
            pista: 'Nivel 1: Revisa quiénes pueden ser socios en RESICO PM (Art. 206 LISR). → Nivel 2: Solo Personas Físicas; al entrar una socia PM pasa al Título II.',
            explicacion: 'El Art. 206 de la LISR exige que las sociedades en RESICO PM estén constituidas únicamente por Personas Físicas; si entra una socia Persona Moral, tributa en el Régimen General (Título II).'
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
