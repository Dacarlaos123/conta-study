'use strict';

(() => {
  const MODULE = {
    id: 'contabilidad-general',
    titulo: 'Contabilidad General',
    descripcion: 'Partida doble, balanza de comprobación, los 4 estados financieros básicos bajo NIF y el ciclo contable completo en México.',
    temas: [
      /* =======================================================
         TEMA 1: PARTIDA DOBLE
         ======================================================= */
      {
        id: 'cg-partida-doble',
        unidad: 'Unidad 1 · Fundamentos contables',
        titulo: 'Partida doble y reglas del cargo y abono',
        subtitulo: 'Equilibrio contable, naturaleza de las cuentas y registro simultáneo en Debe y Haber.',
        imagenOpcional: { ruta: 'img/cg-partida-doble.png', alt: 'Esquema de partida doble y cuenta T' },
        teoria: {
          introduccion: 'La partida doble es el método universal de registro contable: toda operación financiera afecta por lo menos a dos cuentas de manera equilibrada, de modo que la suma de los cargos siempre es igual a la suma de los abonos.',
          parrafos: [
            'Cada cuenta contable se representa mediante un esquema de mayor o "Cuenta T" con dos columnas: el lado izquierdo se llama Debe (donde se registran los cargos) y el lado derecho se llama Haber (donde se registran los abonos).',
            'Para saber si una cuenta aumenta con un cargo o con un abono debes identificar su naturaleza: las cuentas de Activo, Costos y Gastos son de naturaleza deudora; las cuentas de Pasivo, Capital Contable e Ingresos son de naturaleza acreedora.'
          ],
          puntosClave: [
            'Activo = Pasivo + Capital Contable (ecuación contable básica).',
            'Naturaleza deudora (Activo, Costos, Gastos): aumenta con Cargo (+) y disminuye con Abono (-).',
            'Naturaleza acreedora (Pasivo, Capital, Ingresos): aumenta con Abono (+) y disminuye con Cargo (-).',
            'Regla de oro de Fray Luca Pacioli: no hay cargo sin abono, ni abono sin cargo por importes equivalentes.'
          ],
          formulas: [
            'Activo = Pasivo + Capital Contable',
            '∑ Cargos (Debe) = ∑ Abonos (Haber)'
          ],
          notaMX: 'Enfoque México: la partida doble materializa el postulado de Dualidad Económica de la NIF A-1 (CINIF) y es obligatoria para la contabilidad electrónica ante el SAT.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Matriz de naturaleza y reglas de Cargo / Abono',
            descripcion: 'Identifica en segundos cómo aumentan o disminuyen los 6 grandes rubros contables.',
            contenido: `<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matriz de naturaleza de cuentas deudoras y acreedoras">
              <rect x="6" y="6" width="548" height="218" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="34" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#1F1F1F">NATURALEZA DE LAS CUENTAS (PARTIDA DOBLE)</text>

              <!-- Columna Deudora -->
              <rect x="24" y="50" width="244" height="156" rx="14" fill="#FFFFFF" stroke="#58CC02" stroke-width="2.5"/>
              <rect x="24" y="50" width="244" height="36" rx="12" fill="#D7FFB8"/>
              <text x="146" y="73" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="900" fill="#2B6500">NATURALEZA DEUDORA</text>
              <text x="146" y="106" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#1F1F1F">Activo · Costos · Gastos</text>
              <line x1="46" y1="120" x2="246" y2="120" stroke="#58CC02" stroke-width="3"/>
              <line x1="146" y1="120" x2="146" y2="194" stroke="#58CC02" stroke-width="3"/>
              <text x="96" y="142" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#46A302">DEBE (Cargo)</text>
              <text x="96" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#46A302">+ Aumenta</text>
              <text x="196" y="142" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#777777">HABER (Abono)</text>
              <text x="196" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="800" fill="#EA2B2B">- Disminuye</text>

              <!-- Columna Acreedora -->
              <rect x="292" y="50" width="244" height="156" rx="14" fill="#FFFFFF" stroke="#1CB0F6" stroke-width="2.5"/>
              <rect x="292" y="50" width="244" height="36" rx="12" fill="#DDF4FF"/>
              <text x="414" y="73" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="900" fill="#0D5E87">NATURALEZA ACREEDORA</text>
              <text x="414" y="106" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#1F1F1F">Pasivo · Capital · Ingresos</text>
              <line x1="314" y1="120" x2="514" y2="120" stroke="#1CB0F6" stroke-width="3"/>
              <line x1="414" y1="120" x2="414" y2="194" stroke="#1CB0F6" stroke-width="3"/>
              <text x="364" y="142" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#777777">DEBE (Cargo)</text>
              <text x="364" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="800" fill="#EA2B2B">- Disminuye</text>
              <text x="464" y="142" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#1899D6">HABER (Abono)</text>
              <text x="464" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#1899D6">+ Aumenta</text>
            </svg>`
          },
          {
            tipo: 'asiento',
            titulo: 'Asiento modelo con IVA acreditable (16% México)',
            encabezados: ['Cuenta contable', 'Debe (Cargo)', 'Haber (Abono)'],
            filas: [
              ['Almacén (Activo)', '$10,000.00', ''],
              ['IVA acreditable pagado (Activo)', '$1,600.00', ''],
              ['Bancos (Activo)', '', '$11,600.00'],
              ['Sumas iguales', '$11,600.00', '$11,600.00']
            ],
            descripcion: 'Al comprar mercancía de contado con CFDI en México, el IVA pagado no es costo: se registra en IVA acreditable.'
          }
        ],
        ejemploResuelto: {
          titulo: 'Compra mixta de mercancía con IVA 16%',
          enunciado: 'Comercializadora del Valle, S.A. de C.V. compra mercancía por $25,000 MXN más IVA (16%). Paga el 50% con transferencia bancaria y el resto queda a crédito con el proveedor a 30 días.',
          pasos: [
            {
              titulo: 'Calcular el IVA y el total de la factura (CFDI)',
              detalle: 'Se determina el 16% de IVA sobre el subtotal de $25,000 MXN y se divide el pago en contado (50%) y crédito (50%).',
              calculo: 'IVA total = $25,000 × 0.16 = $4,000 | Total CFDI = $29,000 | Contado = $14,500 | Crédito = $14,500'
            },
            {
              titulo: 'Separar IVA acreditable pagado e IVA pendiente de acreditar',
              detalle: 'En México el IVA es acreditable hasta que se paga efectivamente. Como se pagó el 50%, la mitad del IVA es pagado y la otra mitad queda pendiente.',
              calculo: 'IVA acreditable pagado = $2,000 | IVA por acreditar = $2,000'
            },
            {
              titulo: 'Registrar los cargos (Debe) y los abonos (Haber)',
              detalle: 'Aumentan Almacén y los dos IVAs (cargos en Activo). Disminuye Bancos (abono en Activo) y aumenta Proveedores (abono en Pasivo).',
              calculo: 'DEBE: Almacén $25,000 + IVA acred. $2,000 + IVA x acred. $2,000 = $29,000 | HABER: Bancos $14,500 + Proveedores $14,500 = $29,000'
            }
          ],
          resultado: 'El asiento cuadra exactamente en $29,000.00 MXN en el Debe y $29,000.00 MXN en el Haber, reflejando correctamente el flujo fiscal del IVA.'
        },
        ejercicios: [
          {
            id: 'cg-pd-q1',
            tipo: 'opcion_multiple',
            pregunta: 'Si una empresa paga $18,000 MXN a un proveedor mediante transferencia bancaria para liquidar una factura previa, ¿qué movimiento contable corresponde?',
            opciones: [
              'Cargo a Proveedores $18,000 y Abono a Bancos $18,000',
              'Cargo a Bancos $18,000 y Abono a Proveedores $18,000',
              'Cargo a Almacén $18,000 y Abono a Proveedores $18,000',
              'Cargo a Gastos de Venta $18,000 y Abono a Bancos $18,000'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Identifica si Proveedores (Pasivo) y Bancos (Activo) aumentan o disminuyen.',
              'Pista 2: Al pagar la deuda disminuye el Pasivo (se carga) y sale dinero de Bancos (se abona).'
            ],
            pista: 'Nivel 1: Identifica si Proveedores (Pasivo) y Bancos (Activo) aumentan o disminuyen. → Nivel 2: Al pagar disminuye el Pasivo (Cargo) y disminuye Bancos (Abono).',
            explicacion: 'Proveedores es de naturaleza acreedora, por lo que al disminuir la deuda se carga; Bancos es de naturaleza deudora y al salir efectivo se abona.'
          },
          {
            id: 'cg-pd-q2',
            tipo: 'verdadero_falso',
            pregunta: 'Las cuentas de Ingresos (como Ventas) son de naturaleza acreedora, por lo que aumentan cuando se registran en el Haber.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Los ingresos incrementan el Capital Contable.',
              'Pista 2: Todo lo que aumenta el Capital Contable se registra del mismo lado que el Capital (Haber).'
            ],
            pista: 'Nivel 1: Los ingresos incrementan el Capital Contable. → Nivel 2: El Capital aumenta en el Haber, igual que los Ingresos.',
            explicacion: 'Correcto. Las ventas e ingresos aumentan el patrimonio de la entidad y son de naturaleza acreedora (+ Haber / - Debe).'
          },
          {
            id: 'cg-pd-q3',
            tipo: 'numerico',
            pregunta: 'Una entidad cuenta con Activos por $420,000 MXN y Capital Contable por $275,000 MXN. ¿A cuánto asciende su Pasivo total en pesos?',
            respuestaCorrecta: 145000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Usa la ecuación contable básica Activo = Pasivo + Capital.',
              'Pista 2: Despeja Pasivo: 420,000 − 275,000.'
            ],
            pista: 'Nivel 1: Parte de Activo = Pasivo + Capital. → Nivel 2: Despeja Pasivo = 420,000 − 275,000.',
            explicacion: 'Pasivo = Activo ($420,000) − Capital Contable ($275,000) = $145,000 MXN.'
          },
          {
            id: 'cg-pd-q4',
            tipo: 'opcion_multiple',
            pregunta: 'Al recibir la aportación inicial de los socios por $100,000 MXN depositada en la cuenta bancaria de la empresa, ¿qué cuentas se afectan?',
            opciones: [
              'Cargo a Capital Social y Abono a Bancos',
              'Cargo a Bancos y Abono a Capital Social',
              'Cargo a Bancos y Abono a Ingresos por Ventas',
              'Cargo a Caja y Abono a Acreedores Diversos'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Entra dinero al banco de la sociedad (aumenta Activo).',
              'Pista 2: La fuente de ese recurso es Capital Social (aumenta Capital en el Haber).'
            ],
            pista: 'Nivel 1: Entra dinero al banco (aumenta Activo). → Nivel 2: La fuente es Capital Social, que aumenta con un abono en el Haber.',
            explicacion: 'Aumenta Bancos (Cargo en Activo) y aumenta Capital Social (Abono en Capital Contable). Nunca es ingreso por ventas.'
          },
          {
            id: 'cg-pd-q5',
            tipo: 'numerico',
            pregunta: 'Si la cuenta de Clientes (Activo) inicia en $0, recibe cargos por $64,000 y abonos por $21,500, ¿cuál es su saldo deudor final?',
            respuestaCorrecta: 42500,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: En una cuenta deudora, el saldo es Movimiento Deudor menos Movimiento Acreedor.',
              'Pista 2: Calcula 64,000 − 21,500.'
            ],
            pista: 'Nivel 1: Saldo deudor = Movimiento Deudor − Movimiento Acreedor. → Nivel 2: Resta 64,000 − 21,500.',
            explicacion: 'Saldo deudor = $64,000 (cargos) − $21,500 (abonos) = $42,500 MXN pendientes de cobro.'
          }
        ]
      },

      /* =======================================================
         TEMA 2: BALANZA DE COMPROBACIÓN
         ======================================================= */
      {
        id: 'cg-balanza-comprobacion',
        unidad: 'Unidad 2 · Verificación y control',
        titulo: 'Balanza de comprobación',
        subtitulo: 'Estructura de saldos y movimientos, cuadre aritmético y límites de detección de errores.',
        imagenOpcional: { ruta: 'img/cg-balanza-comprobacion.png', alt: 'Columnas de la balanza de comprobación' },
        teoria: {
          introduccion: 'La balanza de comprobación es un documento contable que enlista todas las cuentas del libro mayor con sus saldos iniciales, movimientos deudores y acreedores del periodo, y saldos finales para verificar que se respetó la partida doble.',
          parrafos: [
            'Aunque la balanza de comprobación es una herramienta indispensable previa a los estados financieros, NO es un estado financiero básico. Su función principal es confirmar la igualdad aritmética entre cargos y abonos.',
            'Que la balanza cuadre no garantiza al 100% la ausencia de errores: detecta errores de suma, pases incompletos o cargos distintos a abonos, pero NO detecta asientos totalmente omitidos, asientos duplicados ni cargos en una cuenta equivocada de la misma naturaleza.'
          ],
          puntosClave: [
            'Columnas estándar (SAT / práctica mexicana): Saldo inicial, Movimientos (Debe y Haber) y Saldo final (Deudor y Acreedor).',
            'Reglas de cuadre: ∑ Movimientos Deudores = ∑ Movimientos Acreedores y ∑ Saldos Deudores = ∑ Saldos Acreedores.',
            'Errores que SÍ detecta: traspasar solo un lado del asiento, transposición de dígitos en un solo lado o sumas mal calculadas.',
            'Errores que NO detecta: omisión total de una póliza, duplicidad exacta, compensación de errores o clasificación en cuenta errónea.'
          ],
          formulas: [
            'Saldo Final Deudor = Saldo Inicial Deudor + Mov. Debe − Mov. Haber',
            'Saldo Final Acreedor = Saldo Inicial Acreedor + Mov. Haber − Mov. Debe'
          ],
          notaMX: 'Enfoque México: el Art. 28 del CFF y la RMF obligan a contribuyentes con Contabilidad Electrónica a enviar mensualmente su Balanza de Comprobación en formato XML (Anexo 24) al SAT.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Arquitectura de la Balanza de Comprobación (4 bloques)',
            descripcion: 'Flujo horizontal desde el saldo inicial hasta la validación de saldos finales.',
            contenido: `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo de columnas de la balanza de comprobación">
              <rect x="6" y="6" width="548" height="178" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="34" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">ESTRUCTURA DE LA BALANZA DE COMPROBACIÓN</text>

              <rect x="20" y="54" width="112" height="84" rx="12" fill="#FFFFFF" stroke="#CECECE" stroke-width="2"/>
              <text x="76" y="80" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#3C3C3C">1. CUENTA</text>
              <text x="76" y="100" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#777777">Código agrupador</text>
              <text x="76" y="116" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#777777">y nombre</text>

              <text x="145" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#777777">→</text>

              <rect x="158" y="54" width="116" height="84" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2.5"/>
              <text x="216" y="80" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#7C5000">2. SALDO INICIAL</text>
              <text x="216" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#9E6800">Deudor / Acreedor</text>
              <text x="216" y="118" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#7C5000">del periodo previo</text>

              <text x="287" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#777777">→</text>

              <rect x="300" y="54" width="116" height="84" rx="12" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2.5"/>
              <text x="358" y="80" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#0D5E87">3. MOVIMIENTOS</text>
              <text x="358" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#1899D6">Debe = Haber</text>
              <text x="358" y="118" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#0D5E87">del mes actual</text>

              <text x="429" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="900" fill="#777777">→</text>

              <rect x="442" y="54" width="100" height="84" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2.5"/>
              <text x="492" y="80" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="900" fill="#2B6500">4. SALDO FINAL</text>
              <text x="492" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#46A302">Deudor =</text>
              <text x="492" y="118" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#46A302">Acreedor ✓</text>

              <text x="280" y="166" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="800" fill="#555555">Verifica igualdad aritmética · Base para emitir los 4 Estados Financieros</text>
            </svg>`
          },
          {
            tipo: 'tabla',
            titulo: 'Balanza de comprobación resumida (ejemplo cuadrado)',
            encabezados: ['Cuenta', 'Mov. Debe', 'Mov. Haber', 'Saldo Deudor', 'Saldo Acreedor'],
            filas: [
              ['Bancos', '$80,000', '$20,000', '$60,000', ''],
              ['Clientes', '$30,000', '$10,000', '$20,000', ''],
              ['Proveedores', '$10,000', '$35,000', '', '$25,000'],
              ['Capital Social', '$0', '$55,000', '', '$55,000'],
              ['SUMAS IGUALES', '$120,000', '$120,000', '$80,000', '$80,000']
            ],
            descripcion: 'Observa que tanto las columnas de movimientos ($120,000) como las de saldos finales ($80,000) cuadran.'
          }
        ],
        ejemploResuelto: {
          titulo: 'Diagnóstico de un descuadre en la balanza',
          enunciado: 'Al cierre de mes, la Balanza de Comprobación muestra Movimientos Deudores por $95,400 y Movimientos Acreedores por $94,500 (diferencia de $900). ¿Cómo se localiza el error paso a paso?',
          pasos: [
            {
              titulo: 'Calcular la diferencia exacta entre columnas',
              detalle: 'Se resta el total menor al mayor para medir el tamaño del descuadre.',
              calculo: '$95,400 − $94,500 = $900 de diferencia'
            },
            {
              titulo: 'Aplicar la regla de divisibilidad entre 9 (transposición)',
              detalle: 'Cuando la diferencia es divisible exactamente entre 9, suele tratarse de dos dígitos invertidos (transposición) o un corrimiento de punto decimal.',
              calculo: '$900 ÷ 9 = 100 (exacto) → probable inversión entre dígitos de centenas y millares (ej. $4,500 vs $5,400)'
            },
            {
              titulo: 'Cotejar los pases del Libro Diario al Mayor',
              detalle: 'Al revisar las pólizas se detecta que un abono a Proveedores por $5,400 se pasó erróneamente como $4,500 en el mayor. Al corregir el pase se suman $900 al Haber.',
              calculo: 'Mov. Acreedores corregidos = $94,500 + $900 = $95,400 = Mov. Deudores ✓'
            }
          ],
          resultado: 'La balanza queda cuadrada en $95,400.00 en movimientos tras corregir la transposición de dígitos ($4,500 → $5,400).'
        },
        ejercicios: [
          {
            id: 'cg-bc-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál de los siguientes errores NO sería detectado por una Balanza de Comprobación cuadrada?',
            opciones: [
              'Se registró un cargo a Bancos por $5,000 y se olvidó registrar el abono correspondiente',
              'Se cargó $8,000 a Gastos de Venta cuando debía cargarse a Gastos de Administración, abonando $8,000 a Bancos',
              'Se sumó mal la columna de Saldos Acreedores por $1,000',
              'Se traspasó un cargo de $3,200 al mayor como $2,300'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Piensa en qué caso las sumas del Debe y el Haber siguen siendo exactamente iguales.',
              'Pista 2: Cambiar una cuenta de gasto por otra mantiene el mismo importe en el Debe ($8,000) y en el Haber ($8,000).'
            ],
            pista: 'Nivel 1: Busca el error donde Debe y Haber sigan sumando lo mismo. → Nivel 2: Clasificar en otra cuenta de igual naturaleza ($8,000 vs $8,000) no descuadra la balanza.',
            explicacion: 'Un error de clasificación entre cuentas de la misma naturaleza mantiene intacta la igualdad Debe = Haber, por lo que la balanza cuadra aunque la clasificación sea incorrecta.'
          },
          {
            id: 'cg-bc-q2',
            tipo: 'verdadero_falso',
            pregunta: 'La Balanza de Comprobación forma parte de los 4 estados financieros básicos establecidos en la NIF A-1.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Recuerda cuáles son los 4 estados financieros básicos (Situación Financiera, Resultado Integral, Cambios en el Capital y Flujos de Efectivo).',
              'Pista 2: La balanza es un papel de trabajo / reporte de verificación previo.'
            ],
            pista: 'Nivel 1: Enumera los 4 estados financieros básicos de la NIF A-1. → Nivel 2: La balanza es un documento de verificación interna, no un estado financiero básico.',
            explicacion: 'Falso. La balanza de comprobación es un reporte de control contable previo (y obligación fiscal ante el SAT), no un estado financiero básico.'
          },
          {
            id: 'cg-bc-q3',
            tipo: 'numerico',
            pregunta: 'La cuenta de Proveedores (acreedora) tiene Saldo Inicial Acreedor de $15,000, Movimientos Deudores de $9,000 y Movimientos Acreedores de $22,000. ¿Cuál es su Saldo Final Acreedor?',
            respuestaCorrecta: 28000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: En cuenta acreedora: Saldo Inicial + Mov. Haber − Mov. Debe.',
              'Pista 2: Calcula 15,000 + 22,000 − 9,000.'
            ],
            pista: 'Nivel 1: Usa Saldo Inicial + Abonos − Cargos. → Nivel 2: 15,000 + 22,000 − 9,000.',
            explicacion: 'Saldo Final Acreedor = $15,000 + $22,000 − $9,000 = $28,000 MXN.'
          },
          {
            id: 'cg-bc-q4',
            tipo: 'opcion_multiple',
            pregunta: 'En México, ¿qué obligación fiscal se relaciona directamente con el envío mensual de la Balanza de Comprobación en formato XML?',
            opciones: [
              'Contabilidad Electrónica ante el SAT conforme al Art. 28 del CFF y Anexo 24',
              'Registro Público de Comercio ante la Secretaría de Economía',
              'Dictamen de seguridad social ante el INFONAVIT',
              'Declaración anual de precios de transferencia'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Recuerda el código fiscal que regula la contabilidad electrónica en México.',
              'Pista 2: Es el Artículo 28 del CFF y su Anexo 24 del SAT.'
            ],
            pista: 'Nivel 1: Se relaciona con el Código Fiscal de la Federación. → Nivel 2: Art. 28 del CFF y Anexo 24 del SAT.',
            explicacion: 'El Art. 28 del CFF y el Anexo 24 de la Resolución Miscelánea Fiscal regulan el envío mensual de la Balanza de Comprobación en XML al Buzón Tributario.'
          },
          {
            id: 'cg-bc-q5',
            tipo: 'numerico',
            pregunta: 'En una balanza cuadrada, los Saldos Deudores son: Bancos $40,000, Almacén $35,000 y Equipo $25,000. En Saldos Acreedores solo hay Proveedores ($30,000) y Capital Social. ¿Cuánto vale Capital Social?',
            respuestaCorrecta: 70000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Suma todos los Saldos Deudores para obtener el total de la columna.',
              'Pista 2: Total Deudor = $100,000; réstale Proveedores ($30,000).'
            ],
            pista: 'Nivel 1: Suma los Saldos Deudores (40,000 + 35,000 + 25,000). → Nivel 2: Resta Proveedores (30,000) al total de $100,000.',
            explicacion: 'Total Saldos Deudores = $100,000. Como debe igualar a los Saldos Acreedores, Capital Social = $100,000 − $30,000 = $70,000 MXN.'
          }
        ]
      },

      /* =======================================================
         TEMA 3: ESTADOS FINANCIEROS BÁSICOS
         ======================================================= */
      {
        id: 'cg-estados-financieros',
        unidad: 'Unidad 3 · Información financiera',
        titulo: 'Los 4 Estados Financieros Básicos',
        subtitulo: 'Estado de Situación Financiera, Resultado Integral, Flujos de Efectivo y Cambios en el Capital Contable.',
        imagenOpcional: { ruta: 'img/cg-estados-financieros.png', alt: 'Articulación de los 4 estados financieros básicos NIF' },
        teoria: {
          introduccion: 'Conforme a la NIF A-1 (y la Serie B del CINIF), toda entidad lucrativa en México debe emitir 4 estados financieros básicos articulados entre sí, acompañados de sus notas revelatorias.',
          parrafos: [
            '1) Estado de Situación Financiera (NIF B-6, antes Balance General): es un estado ESTÁTICO ("fotografía a una fecha determinada") que muestra Activos (corto y largo plazo), Pasivos (corto y largo plazo) y Capital Contable.',
            '2) Estado de Resultado Integral (NIF B-3): es DINÁMICO ("por un periodo determinado") y muestra ingresos, costos, gastos, Resultado Integral de Financiamiento (RIF), impuestos a la utilidad y la Utilidad o Pérdida Neta.',
            '3) Estado de Cambios en el Capital Contable (NIF B-4): es DINÁMICO y muestra los movimientos de los propietarios (aportaciones, reembolsos, dividendos), reservas y el resultado integral del periodo.',
            '4) Estado de Flujos de Efectivo (NIF B-2): es DINÁMICO y explica las entradas y salidas reales de efectivo clasificadas en actividades de Operación, Inversión y Financiamiento.'
          ],
          puntosClave: [
            'Único estado estático (a una fecha fija): Estado de Situación Financiera (NIF B-6).',
            'Tres estados dinámicos (por un periodo): Resultado Integral (B-3), Cambios en el Capital (B-4) y Flujos de Efectivo (B-2).',
            'Articulación clave: la Utilidad Neta del B-3 entra al B-4 (Capital ganado) y cierra en el B-6; el saldo final de efectivo del B-2 coincide exactamente con el Efectivo en el B-6.',
            'Las Notas a los Estados Financieros forman parte integrante e inseparable de los mismos.'
          ],
          formulas: [
            'Utilidad Bruta = Ventas Netas − Costo de Ventas',
            'Utilidad Neta = Utilidad antes de Impuestos − Impuestos a la Utilidad (ISR)',
            'Efectivo Final (B-2) = Efectivo Inicial + Flujo Operación + Flujo Inversión + Flujo Financiamiento'
          ],
          notaMX: 'Enfoque México: para entidades con fines no lucrativos (como A.C.), la NIF B-16 sustituye el Estado de Resultado Integral por el Estado de Actividades.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Mapa de articulación de los 4 Estados Financieros Básicos (NIF)',
            descripcion: 'Cómo se conectan las cifras finales de un estado financiero con el siguiente.',
            contenido: `<svg viewBox="0 0 560 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Articulación de los 4 estados financieros básicos NIF">
              <rect x="6" y="6" width="548" height="233" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">ARTICULACIÓN DE LOS 4 ESTADOS FINANCIEROS (NIF)</text>

              <!-- B-3 -->
              <rect x="20" y="48" width="246" height="74" rx="14" fill="#DDF4FF" stroke="#1CB0F6" stroke-width="2.5"/>
              <text x="143" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#0D5E87">1. RESULTADO INTEGRAL (NIF B-3)</text>
              <text x="143" y="89" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#1899D6">Dinámico · Ingresos − Costos − Gastos</text>
              <text x="143" y="108" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#0D5E87">Salida: Utilidad / Pérdida Neta →</text>

              <!-- B-4 -->
              <rect x="294" y="48" width="246" height="74" rx="14" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2.5"/>
              <text x="417" y="70" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#682B99">2. CAMBIOS EN CAPITAL (NIF B-4)</text>
              <text x="417" y="89" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#8C48BF">Dinámico · Aportaciones, Reservas, Dividendos</text>
              <text x="417" y="108" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#682B99">Salida: Capital Contable Final ↓</text>

              <!-- Arrow B-3 -> B-4 -->
              <line x1="266" y1="85" x2="290" y2="85" stroke="#3C3C3C" stroke-width="2.5"/>
              <polygon points="292,85 284,80 284,90" fill="#3C3C3C"/>

              <!-- B-2 -->
              <rect x="20" y="148" width="246" height="74" rx="14" fill="#FFF5CC" stroke="#FFC800" stroke-width="2.5"/>
              <text x="143" y="170" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#7C5000">3. FLUJOS DE EFECTIVO (NIF B-2)</text>
              <text x="143" y="189" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#9E6800">Dinámico · Operación · Inversión · Financ.</text>
              <text x="143" y="208" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#7C5000">Salida: Efectivo al Cierre →</text>

              <!-- B-6 -->
              <rect x="294" y="148" width="246" height="74" rx="14" fill="#D7FFB8" stroke="#58CC02" stroke-width="2.5"/>
              <text x="417" y="170" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="900" fill="#2B6500">4. SITUACIÓN FINANCIERA (NIF B-6)</text>
              <text x="417" y="189" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#46A302">Estático · Activo = Pasivo + Capital</text>
              <text x="417" y="208" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="900" fill="#2B6500">Integra Efectivo Final y Capital Final ✓</text>

              <!-- Arrows into B-6 -->
              <line x1="417" y1="122" x2="417" y2="144" stroke="#3C3C3C" stroke-width="2.5"/>
              <polygon points="417,146 412,138 422,138" fill="#3C3C3C"/>
              <line x1="266" y1="185" x2="290" y2="185" stroke="#3C3C3C" stroke-width="2.5"/>
              <polygon points="292,185 284,180 284,190" fill="#3C3C3C"/>
            </svg>`
          },
          {
            tipo: 'tabla',
            titulo: 'Resumen rápido para examen: NIF, tipo y contenido',
            encabezados: ['Estado Financiero', 'NIF', 'Naturaleza', 'Pregunta que responde'],
            filas: [
              ['Situación Financiera', 'NIF B-6', 'Estático (a una fecha)', '¿Qué tiene y qué debe la empresa hoy?'],
              ['Resultado Integral', 'NIF B-3', 'Dinámico (periodo)', '¿Ganó o perdió dinero en el ejercicio?'],
              ['Cambios en el Capital', 'NIF B-4', 'Dinámico (periodo)', '¿Cómo varió el patrimonio de los socios?'],
              ['Flujos de Efectivo', 'NIF B-2', 'Dinámico (periodo)', '¿De dónde vino y en qué se usó el efectivo?']
            ]
          }
        ],
        ejemploResuelto: {
          titulo: 'Del Estado de Resultados al Capital Contable Final',
          enunciado: 'Al cierre del año, Distribuidora Azteca, S.A. de C.V. reporta: Ventas Netas $500,000, Costo de Ventas $300,000, Gastos de Operación $100,000 e ISR del ejercicio (30%) de $30,000. Su Capital Contable inicial era de $250,000 y decretó dividendos en efectivo por $20,000.',
          pasos: [
            {
              titulo: 'Determinar la Utilidad Bruta y Utilidad de Operación (NIF B-3)',
              detalle: 'Se descuenta primero el costo de la mercancía vendida y luego los gastos generales de operación.',
              calculo: 'Utilidad Bruta = $500,000 − $300,000 = $200,000 | Utilidad de Operación = $200,000 − $100,000 = $100,000'
            },
            {
              titulo: 'Calcular la Utilidad Neta del ejercicio',
              detalle: 'A la utilidad antes de impuestos se le resta el ISR causado (30% personas morales en México).',
              calculo: 'Utilidad Neta = $100,000 − $30,000 = $70,000'
            },
            {
              titulo: 'Determinar el Capital Contable Final (NIF B-4 → NIF B-6)',
              detalle: 'Al capital inicial se le suma la utilidad neta ganada y se le restan los dividendos entregados a los accionistas.',
              calculo: 'Capital Final = $250,000 + $70,000 − $20,000 = $300,000 MXN'
            }
          ],
          resultado: 'La Utilidad Neta (NIF B-3) es de $70,000 MXN y el Capital Contable Final (NIF B-4 y NIF B-6) asciende a $300,000 MXN.'
        },
        ejercicios: [
          {
            id: 'cg-ef-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿Cuál es el único estado financiero básico de naturaleza ESTÁTICA (presenta saldos a una fecha específica)?',
            opciones: [
              'Estado de Resultado Integral (NIF B-3)',
              'Estado de Flujos de Efectivo (NIF B-2)',
              'Estado de Situación Financiera (NIF B-6)',
              'Estado de Cambios en el Capital Contable (NIF B-4)'
            ],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: Es el estado que tradicionalmente conocemos como Balance General.',
              'Pista 2: Se encabeza "Al 31 de diciembre de..." y corresponde a la NIF B-6.'
            ],
            pista: 'Nivel 1: Es el antiguo Balance General. → Nivel 2: Se presenta "a una fecha determinada" y lo regula la NIF B-6.',
            explicacion: 'El Estado de Situación Financiera (NIF B-6) muestra Activos, Pasivos y Capital a una fecha de corte específica; los otros tres abarcan un periodo.'
          },
          {
            id: 'cg-ef-q2',
            tipo: 'opcion_multiple',
            pregunta: 'En el Estado de Flujos de Efectivo (NIF B-2), la compra de maquinaria pesada al contado se clasifica como actividad de:',
            opciones: [
              'Operación',
              'Inversión',
              'Financiamiento',
              'Capital Contribuido'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Piensa si la maquinaria es mercancía del día a día o un activo fijo de largo plazo.',
              'Pista 2: Adquirir o vender propiedades, planta y equipo corresponde a actividades de Inversión.'
            ],
            pista: 'Nivel 1: La maquinaria es un activo no circulante de largo plazo. → Nivel 2: Compra/venta de propiedades, planta y equipo = Inversión.',
            explicacion: 'Las adquisiciones y disposiciones de propiedades, planta y equipo (activos de larga duración) pertenecen a Actividades de Inversión conforme a la NIF B-2.'
          },
          {
            id: 'cg-ef-q3',
            tipo: 'numerico',
            pregunta: 'Una tienda reporta Ventas Netas de $320,000 MXN y Costo de Ventas de $195,000 MXN. ¿Cuál es su Utilidad Bruta?',
            respuestaCorrecta: 125000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: La Utilidad Bruta solo resta el Costo de Ventas a las Ventas Netas.',
              'Pista 2: Calcula 320,000 − 195,000.'
            ],
            pista: 'Nivel 1: Utilidad Bruta = Ventas Netas − Costo de Ventas. → Nivel 2: 320,000 − 195,000.',
            explicacion: 'Utilidad Bruta = $320,000 − $195,000 = $125,000 MXN.'
          },
          {
            id: 'cg-ef-q4',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué estado financiero básico permite observar el decreto de dividendos y el incremento de la reserva legal durante el año?',
            opciones: [
              'Estado de Cambios en el Capital Contable (NIF B-4)',
              'Estado de Resultado Integral (NIF B-3)',
              'Balanza de Comprobación',
              'Estado de Costo de Producción'
            ],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Tanto los dividendos como las reservas modifican directamente el patrimonio de los socios.',
              'Pista 2: La norma aplicable a estos movimientos es la NIF B-4.'
            ],
            pista: 'Nivel 1: Dividendos y reservas modifican el Capital Contable. → Nivel 2: Estado de Cambios en el Capital Contable (NIF B-4).',
            explicacion: 'El Estado de Cambios en el Capital Contable (NIF B-4) concilia saldos iniciales y finales del capital contribuido y ganado, incluyendo reservas y dividendos.'
          },
          {
            id: 'cg-ef-q5',
            tipo: 'verdadero_falso',
            pregunta: 'El saldo final de efectivo mostrado en el Estado de Flujos de Efectivo (NIF B-2) debe coincidir exactamente con el rubro de Efectivo y equivalentes del Estado de Situación Financiera (NIF B-6).',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 0,
            pistas: [
              'Pista 1: Recuerda el principio de articulación entre los estados financieros.',
              'Pista 2: El B-2 explica precisamente cómo se llegó al saldo final de caja y bancos del B-6.'
            ],
            pista: 'Nivel 1: Los 4 estados están articulados entre sí. → Nivel 2: El B-2 termina en el saldo de efectivo reportado en el B-6.',
            explicacion: 'Verdadero. Esa conciliación confirma la correcta articulación entre el Estado de Flujos de Efectivo (B-2) y el Estado de Situación Financiera (B-6).'
          },
          {
            id: 'cg-ef-q6',
            tipo: 'numerico',
            pregunta: 'Si una empresa inicia el año con $50,000 de efectivo y registra flujos netos de: Operación +$85,000, Inversión -$40,000 y Financiamiento +$15,000, ¿cuál es su efectivo final?',
            respuestaCorrecta: 110000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Suma el efectivo inicial más la suma algebraica de los tres tipos de flujos.',
              'Pista 2: 50,000 + 85,000 − 40,000 + 15,000.'
            ],
            pista: 'Nivel 1: Efectivo final = Inicial + Operación + Inversión + Financiamiento. → Nivel 2: 50,000 + 85,000 − 40,000 + 15,000.',
            explicacion: 'Flujo neto del periodo = +$60,000 ($85,000 − $40,000 + $15,000). Sumado al saldo inicial de $50,000 da $110,000 MXN.'
          }
        ]
      },

      /* =======================================================
         TEMA 4: CICLO CONTABLE
         ======================================================= */
      {
        id: 'cg-ciclo-contable',
        unidad: 'Unidad 4 · Operación periódica',
        titulo: 'El ciclo contable completo',
        subtitulo: 'De la operación y el CFDI hasta los asientos de ajuste, estados financieros y póliza de cierre.',
        imagenOpcional: { ruta: 'img/cg-ciclo-contable.png', alt: 'Línea de tiempo del ciclo contable mexicano' },
        teoria: {
          introduccion: 'El ciclo contable es la secuencia ordenada y repetitiva de pasos que realiza el contador desde que ocurre una transacción económica hasta la emisión de los estados financieros y el cierre del ejercicio (en México, normalmente del 1 de enero al 31 de diciembre).',
          parrafos: [
            'Todo registro contable nace de documentación comprobatoria (CFDI 4.0, recibos de nómina, contratos, estados de cuenta bancarios) que se clasifica en pólizas de Ingresos (entradas de dinero), Egresos (salidas de dinero) o Diario (operaciones sin flujo de efectivo, ajustes y provisiones).',
            'Antes de emitir los estados financieros se formulan asientos de ajuste (depreciación, amortización, devengación de intereses o rentas pagadas por anticipado) para que las cifras reflejen la realidad económica. Al final del año se corre la póliza de cierre, que salda en cero las cuentas de resultados (ingresos, costos y gastos) trasladando la utilidad o pérdida neta al Capital Contable.'
          ],
          puntosClave: [
            'Tipos de póliza en México: Póliza de Ingresos, Póliza de Egresos y Póliza de Diario.',
            'Los asientos de ajuste se registran ANTES de emitir los estados financieros definitivos.',
            'Cuentas temporales (se saldan a $0 en el cierre): Ingresos, Costos y Gastos.',
            'Cuentas permanentes (arrastran su saldo al siguiente año): Activo, Pasivo y Capital Contable.'
          ],
          formulas: [
            'Depreciación mensual (línea recta) = (Costo original × Tasa anual) ÷ 12',
            'Póliza de cierre: Salda Ingresos y Gastos contra Pérdidas y Ganancias → Utilidad del Ejercicio'
          ],
          notaMX: 'Enfoque México: el ejercicio fiscal coincide con el año de calendario (Art. 11 CFF) y cada póliza debe vincular el folio fiscal (UUID) del CFDI relacionado.'
        },
        apoyosVisuales: [
          {
            tipo: 'svg',
            titulo: 'Línea de tiempo de las 8 etapas del Ciclo Contable',
            descripcion: 'Secuencia completa desde el documento fuente hasta la apertura del nuevo ejercicio.',
            contenido: `<svg viewBox="0 0 560 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Línea de tiempo de las 8 etapas del ciclo contable">
              <rect x="6" y="6" width="548" height="213" rx="18" fill="#F7F7F7" stroke="#E5E5E5" stroke-width="2"/>
              <text x="280" y="32" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="900" fill="#1F1F1F">LAS 8 ETAPAS DEL CICLO CONTABLE</text>

              <!-- Fila superior 1 a 4 -->
              <rect x="20" y="50" width="114" height="62" rx="12" fill="#FFFFFF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="77" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#1899D6">1. DOCUMENTO</text>
              <text x="77" y="90" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">CFDI 4.0, contratos,</text>
              <text x="77" y="103" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">estados de cuenta</text>

              <text x="146" y="86" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#777777">→</text>

              <rect x="158" y="50" width="114" height="62" rx="12" fill="#FFFFFF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="215" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#1899D6">2. PÓLIZAS/DIARIO</text>
              <text x="215" y="90" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Ingresos, Egresos</text>
              <text x="215" y="103" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">y Diario (UUID)</text>

              <text x="284" y="86" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#777777">→</text>

              <rect x="296" y="50" width="114" height="62" rx="12" fill="#FFFFFF" stroke="#1CB0F6" stroke-width="2"/>
              <text x="353" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#1899D6">3. LIBRO MAYOR</text>
              <text x="353" y="90" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Esquemas T y</text>
              <text x="353" y="103" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">saldos por cuenta</text>

              <text x="422" y="86" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#777777">→</text>

              <rect x="434" y="50" width="106" height="62" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="487" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#7C5000">4. BALANZA</text>
              <text x="487" y="90" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#7C5000">Comprobación</text>
              <text x="487" y="103" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#7C5000">previa a ajustes</text>

              <!-- Flecha bajada 4 -> 5 -->
              <text x="487" y="132" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#777777">↓</text>

              <!-- Fila inferior 8 <- 7 <- 6 <- 5 -->
              <rect x="434" y="140" width="106" height="62" rx="12" fill="#FFF1DB" stroke="#FF9600" stroke-width="2"/>
              <text x="487" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#B86B00">5. AJUSTES</text>
              <text x="487" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Depreciación y</text>
              <text x="487" y="193" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">devengaciones</text>

              <text x="422" y="176" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#777777">←</text>

              <rect x="296" y="140" width="114" height="62" rx="12" fill="#FFF5CC" stroke="#FFC800" stroke-width="2"/>
              <text x="353" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#7C5000">6. BAL. AJUSTADA</text>
              <text x="353" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Saldos reales</text>
              <text x="353" y="193" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">de cierre</text>

              <text x="284" y="176" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#777777">←</text>

              <rect x="158" y="140" width="114" height="62" rx="12" fill="#D7FFB8" stroke="#58CC02" stroke-width="2.5"/>
              <text x="215" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#2B6500">7. EDOS. FINANC.</text>
              <text x="215" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#2B6500">B-6, B-3, B-4,</text>
              <text x="215" y="193" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#2B6500">B-2 y Notas</text>

              <text x="146" y="176" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="900" fill="#777777">←</text>

              <rect x="20" y="140" width="114" height="62" rx="12" fill="#F3E5FF" stroke="#CE82FF" stroke-width="2"/>
              <text x="77" y="162" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="900" fill="#682B99">8. CIERRE ANUAL</text>
              <text x="77" y="180" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">Salda resultados</text>
              <text x="77" y="193" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" font-weight="700" fill="#3C3C3C">y abre nuevo año</text>
            </svg>`
          },
          {
            tipo: 'asiento',
            titulo: 'Ejemplo de póliza de diario: ajuste mensual de depreciación',
            encabezados: ['Cuenta', 'Debe', 'Haber'],
            filas: [
              ['Gastos de Administración (Depreciación)', '$5,000.00', ''],
              ['Depreciación Acumulada de Equipo de Transporte', '', '$5,000.00'],
              ['Sumas iguales', '$5,000.00', '$5,000.00']
            ],
            descripcion: 'Es un asiento de ajuste sin salida de efectivo; por ello siempre se captura en Póliza de Diario.'
          }
        ],
        ejemploResuelto: {
          titulo: 'Ajuste de depreciación y cierre de resultados',
          enunciado: 'Una empresa posee una camioneta de reparto con costo original de $240,000 MXN (tasa de depreciación anual de 25%, sin valor residual). Calcula el ajuste mensual de depreciación y explica qué ocurre en la póliza de cierre anual.',
          pasos: [
            {
              titulo: 'Calcular la depreciación anual y mensual',
              detalle: 'Se aplica el 25% anual al costo de adquisición y se divide entre 12 meses para obtener el ajuste de cada mes.',
              calculo: 'Anual = $240,000 × 0.25 = $60,000 | Mensual = $60,000 ÷ 12 = $5,000 MXN/mes'
            },
            {
              titulo: 'Registrar el asiento de ajuste en Póliza de Diario',
              detalle: 'Como no sale dinero del banco, se carga al gasto del mes y se abona a una cuenta complementaria de activo.',
              calculo: 'Cargo: Gastos de Venta (Depreciación) $5,000 | Abono: Depreciación Acumulada Eq. de Transporte $5,000'
            },
            {
              titulo: 'Aplicar la póliza de cierre al 31 de diciembre',
              detalle: 'El saldo anual de Gastos de Venta ($60,000) se abona contra Pérdidas y Ganancias para quedar en $0; mientras que Depreciación Acumulada (cuenta de balance) conserva su saldo para el año siguiente.',
              calculo: 'Cuentas de resultados → $0 | Depreciación Acumulada → permanece en el Estado de Situación Financiera'
            }
          ],
          resultado: 'El ajuste mensual es de $5,000 MXN en Póliza de Diario y al cierre solo se cancelan las cuentas de resultados.'
        },
        ejercicios: [
          {
            id: 'cg-cc-q1',
            tipo: 'opcion_multiple',
            pregunta: '¿En qué tipo de póliza se registra una compra de mercancía a crédito y el ajuste mensual por depreciación (operaciones sin flujo de efectivo)?',
            opciones: [
              'Póliza de Ingresos',
              'Póliza de Egresos',
              'Póliza de Diario',
              'Póliza de Cheque'
            ],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: Ingresos y Egresos se usan únicamente cuando entra o sale dinero de caja/bancos.',
              'Pista 2: Todo registro virtual, a crédito o de ajuste va en Póliza de Diario.'
            ],
            pista: 'Nivel 1: Ingresos/Egresos implican movimiento de efectivo. → Nivel 2: Operaciones sin flujo de efectivo van en Póliza de Diario.',
            explicacion: 'La Póliza de Diario concentra todas las operaciones que no involucran entrada ni salida inmediata de efectivo, incluyendo compras a crédito, provisiones y ajustes.'
          },
          {
            id: 'cg-cc-q2',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué grupo de cuentas se salda a CERO ($0) mediante la póliza de cierre al final del ejercicio contable?',
            opciones: [
              'Activo circulante y Pasivo a corto plazo',
              'Bancos, Clientes y Proveedores',
              'Ingresos, Costos y Gastos (cuentas de resultados)',
              'Capital Social y Depreciación Acumulada'
            ],
            indiceCorrecto: 2,
            pistas: [
              'Pista 1: Las cuentas de balance son acumulativas año tras año.',
              'Pista 2: Solo las cuentas temporales del Estado de Resultados se reinician cada ejercicio.'
            ],
            pista: 'Nivel 1: Las cuentas del Balance General conservan su saldo. → Nivel 2: Solo se cierran las cuentas temporales (Ingresos, Costos y Gastos).',
            explicacion: 'Al cierre del ejercicio se cancelan únicamente las cuentas de resultados (Ingresos, Costos y Gastos) para determinar la utilidad o pérdida neta y comenzar el nuevo año en ceros.'
          },
          {
            id: 'cg-cc-q3',
            tipo: 'numerico',
            pregunta: 'Una empresa compra mobiliario de oficina por $120,000 MXN con depreciación anual del 10% en línea recta. ¿De cuánto es el asiento de ajuste mensual?',
            respuestaCorrecta: 1000,
            tolerancia: 0.01,
            prefijo: '$',
            unidad: 'MXN',
            pistas: [
              'Pista 1: Primero obtén la depreciación anual multiplicando $120,000 por 10%.',
              'Pista 2: Divide $12,000 entre 12 meses.'
            ],
            pista: 'Nivel 1: Depreciación anual = 120,000 × 0.10 = 12,000. → Nivel 2: Divide 12,000 ÷ 12 meses.',
            explicacion: 'Depreciación anual = $12,000 MXN; dividida entre 12 meses corresponde a $1,000 MXN mensuales.'
          },
          {
            id: 'cg-cc-q4',
            tipo: 'verdadero_falso',
            pregunta: 'En el ciclo contable, los asientos de ajuste deben registrarse DESPUÉS de haber emitido los estados financieros definitivos del ejercicio.',
            opciones: ['Verdadero', 'Falso'],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Si no ajustas depreciaciones ni devengaciones antes, los estados financieros saldrían incompletos.',
              'Pista 2: Primero van los ajustes, luego la balanza ajustada y después los estados financieros.'
            ],
            pista: 'Nivel 1: Los ajustes corrigen saldos para reflejar la realidad devengada. → Nivel 2: Siempre se hacen ANTES de emitir estados financieros.',
            explicacion: 'Falso. Los asientos de ajuste se registran antes de formular la balanza ajustada y los estados financieros definitivos.'
          },
          {
            id: 'cg-cc-q5',
            tipo: 'opcion_multiple',
            pregunta: '¿Qué dato técnico del CFDI 4.0 debe vincularse en las pólizas electrónicas en México para cumplir con el SAT?',
            opciones: [
              'El número de empleado del cajero',
              'El Folio Fiscal (UUID) de 36 caracteres del comprobante',
              'La clave interbancaria del cliente únicamente',
              'El número de escritura del acta constitutiva'
            ],
            indiceCorrecto: 1,
            pistas: [
              'Pista 1: Es el identificador único que asigna el PAC al timbrar la factura.',
              'Pista 2: Se conoce como Folio Fiscal o UUID.'
            ],
            pista: 'Nivel 1: Es el código único asignado al timbrar el CFDI. → Nivel 2: Folio Fiscal (UUID).',
            explicacion: 'Cada póliza contable electrónica debe asociar el UUID (Folio Fiscal) de los CFDI que amparan la operación conforme al Anexo 24 del SAT.'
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
