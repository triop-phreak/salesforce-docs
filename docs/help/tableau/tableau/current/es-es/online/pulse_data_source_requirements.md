---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc26cd3a85e103282a00afc174ce8d4f204296d1780883117eb54bc7838cee06
title: Configurar sus datos para Tableau Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/pulse_data_source_requirements.md
canonical_url: https://help.tableau.com/current/online/es-es/pulse_data_source_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98c1d16916bb03179069a5f25ed4c789d1900e2324538bbdda47f4ba2b90aafc
description: Data source requirements for creating metric definitions in Tableau Pulse.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Configurar sus datos para Tableau Pulse

Una definición de métrica se crea en Tableau Pulse conectándose a una fuente de datos publicada en Tableau Cloud. Esta fuente de datos debe tener datos de series temporales completos, bien estructurados y claramente etiquetados. Siga las directrices de este artículo para estructurar la fuente de datos. Para obtener información sobre cómo crear definiciones de métricas basadas en una fuente de datos, consulte [Crear métricas con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm).

## Requisitos generales de la fuente de datos

Asegúrese de que la fuente de datos con la que está trabajando cumpla con los siguientes criterios.

- Es una única fuente de datos publicada. No puede conectarse a una fuente de datos que esté insertada en un libro de trabajo y no puede conectarse a múltiples fuentes de datos ni utilizar la combinación de datos a menos que combine los datos antes de publicar la fuente. La fuente de datos puede ser una extracción o una conexión en tiempo real y puede utilizar una conexión virtual o conectarse directamente a los datos.
- Tiene las capacidades de permiso Conectar, Ver u Crear definiciones de métricas para la fuente de datos.
- La fuente de datos contiene:
    - Una medida que se agregará como suma, promedio, mediana, máximo o mínimo o una dimensión que se agregará como un recuento o recuento (distinto).
    - Una dimensión temporal para la serie temporal de la métrica. Tableau Pulse supervisa los datos a lo largo del tiempo, por lo que los valores de un solo momento no generarán una métrica válida. Las granularidades admitidas para las series temporales son día, semana, mes, trimestre y año. Los datos que requieren un nivel más bajo de granularidad (hora o minutos) no son una buena opción para Tableau Pulse.
    - Al menos una dimensión que se puede utilizar para filtrar los datos y la información.

Tableau Pulse muestra los nombres y valores de dimensión que agrega como filtros en las métricas y en el texto de información. Estos nombres y valores en su fuente de datos deben ser fáciles de entender para otros. Para crear la mejor experiencia para los espectadores, siga estas recomendaciones para que los nombres y valores se adapten al lenguaje conversacional de Tableau Pulse.

- Utilice mayúsculas al inicio en lugar de todo mayúsculas.
- Utilice espacios en lugar de guiones o guiones bajos para separar palabras.
- No utilice caracteres especiales
- No utilice campos booleanos que aparezcan como `true` o `false`.
- No utilice campos que consten de identificadores u otras cadenas indescifrables.

Los calendarios, objetivos y umbrales personalizados requieren que se agreguen datos adicionales a su fuente de datos. Para obtener información sobre cómo configurar su fuente de datos para esas funcionalidades, consulte [Requisitos para calendarios personalizados](#ds-requirement-calendar) y [Requisitos para los objetivos y umbrales de las fuentes de datos](#ds-requirement-goals).

## Requisitos para calendarios personalizados

Establezca un calendario personalizado en Tableau Pulse si su organización no utiliza un calendario gregoriano estándar. Por ejemplo, puede definir un calendario que coincida con el [calendario 4- 5- 4 de la Federación Nacional de Minoristas](https://nrf.com/resources/4-5-4-calendar).

Debe definir un calendario personalizado en la fuente de datos y todos los campos del calendario deben pertenecer a la misma tabla. No es necesario que el calendario personalizado pertenezca a la misma tabla que los datos de métricas. Si el calendario personalizado está en una tabla independiente, cree una relación entre esa tabla y la tabla de datos de métricas.

No agregue seguridad a nivel de fila ni filtros de fuente de datos que eliminen las fechas de la tabla de calendario. Si agrega un filtro a la tabla de transacciones en su fuente de datos, asegúrese de que el alcance del filtro esté configurado solo en esa tabla y no en esa tabla y tablas relacionadas. Para obtener información sobre cómo establecer el ámbito de los filtros de fuentes de datos, consulte [Crear un filtro de fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/filtering_datasource.htm#create-filter).

Cada fila del calendario personalizado representa una fecha y contiene estos campos.

- Fecha de referencia

- La fecha gregoriana estándar que está asignando al calendario personalizado
- Tipo de datos: fecha
- Ejemplo: 1 de enero de 2025

- Día del año

- Tipo de datos: número (dimensión continua)
- Ejemplo: 333

- Semana del año

- Tipo de datos: número (dimensión continua)
- Ejemplo: 48

- Mes del año

- Tipo de datos: número (dimensión continua)
- Ejemplo: 11

- Nombre del mes

- Tipo de datos: cadena
- Ejemplo: Diciembre

- Trimestre

- Tipo de datos: número (dimensión continua)
- Ejemplo: 4

- Año

- Tipo de datos: número (dimensión continua)
- Ejemplo: 2024

El formato de las fechas en Tableau varía en función de la configuración regional que haya establecido el usuario, y algunos campos no se utilizan en todas las configuraciones regionales. Por ejemplo, las configuraciones regionales establecidas en japonés o chino muestran el “mes del año” en lugar del “nombre del mes”.

Después de añadir el calendario personalizado a la fuente de datos, debe configurar el calendario como parte de la definición de métrica. Para obtener más información, consulte [Establecer un calendario personalizado](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#custom-calendar).

### Validación de calendario personalizado

Compruebe que el calendario personalizado esté completo, sea coherente y que no se salte ninguna fecha ni número. Siga estas pautas para asegurarse de que su calendario personalizado sea válido.

- Todos los campos están presentes para cada fecha de referencia.
- Los campos tienen el tipo de datos correcto.
- La primera entrada de la tabla es la primera fecha de referencia.
- Las fechas de referencia están en orden cronológico.
- La fecha de referencia incluye todos los días del año, incluso si no hay datos comerciales para ese día.
- El día del año, la semana del año, el mes del año y el trimestre del año comienzan con 1 y aumentan en 1 sin omitir números.
- Hay 7 días en una semana. Si un año termina con una semana parcial, el siguiente año debe comenzar con una semana parcial, de modo que las 2 semanas sumen 7 días. Por ejemplo: si la semana 53 de un año tiene solo 2 días, entonces la semana 1 del siguiente año debe contener 5 días para formar una semana de 7 días, y la semana 2 contendría los días 6-12.
- El nombre del mes es el mismo para cada número de mes a lo largo de todos los años del calendario.
- Hay 4 trimestres en un año.
- Cada trimestre comienza y termina con un mes completo. Los meses no se pueden dividir en trimestres.
- Los datos contienen los 2 años naturales anteriores. Las métricas con una comparación con el año anterior utilizan esas fechas para determinar la comparación correcta.
- Los datos están completos hasta el final de un año personalizado. Si los datos futuros se incluyen en un nuevo año personalizado, incluya el conjunto completo de fechas para ese año, pero no incluya más de 4 años después del final del año personalizado actual.

Tableau Pulse valida los campos en el calendario personalizado. Si hay un problema con su calendario personalizado, verá un error que le ayudará a solucionar problemas con el calendario.

| Problema | Ejemplo de mensaje de error |
| --- | --- |
| Fecha de referencia omitida | Hay una fecha de referencia omitida para la fecha anterior al 1 de febrero de 2026. El calendario personalizado debe incluir todas las fechas del año. |
| Fecha de referencia duplicada | Hay una entrada duplicada para el 1 de febrero de 2026. Cada fecha de referencia debe aparecer una sola vez. |
| Día del año omitido | Se omite un día del año el 1 de febrero de 2026. El día del año debe aumentar en 1 sin omitir números. |
| Se omitió la semana del año | Se omite una semana del año el 1 de febrero de 2026. La semana del año debe aumentar en 1 sin omitir números. |
| Semana del año incompleta | Hay una semana del año incompleta para la semana anterior al 1 de febrero de 2026. Una semana debe tener 7 días. |
| No hay suficientes días en el año para que la semana del año sea posible | La semana del año del 1 feb 2026 no es válida. Una semana debe tener 7 días. |
| Se omitió el mes del año | Se salta un mes del año el 1 de febrero de 2026. El mes del año debe aumentar en 1 sin omitir números. |
| Nombre de mes incoherente | Hay un nombre de mes incoherente el 1 de febrero de 2026. El nombre del mes debe ser el mismo para cada mes del año correspondiente. |
| Falta el nombre del mes | No hay nombre de mes el 1 de febrero de 2026. Todos los campos son obligatorios para cada fecha de referencia. |
| Nombre de mes duplicado | El nombre del mes el 1 de febrero de 2026 ya está en uso para otro número de mes. El nombre del mes debe corresponder a un solo número de mes. |
| Trimestre omitido | Se salta un trimestre el 1 de febrero de 2026. El trimestre debe aumentar en 1 sin omitir números. |
| No hay suficientes cuartos | Hay menos de 4 trimestres en el año que termina el 31 de enero de 2026. Un año debe tener 4 trimestres. |
| Trimestre extra | Hay más de 4 trimestres en un año a partir del 31 de enero de 2026. Un año debe tener 4 trimestres. |
| No hay suficientes meses en el año para que el trimestre sea posible | El trimestre que comienza el 1 de febrero de 2026 no es válido. El trimestre no puede ser superior al mes del año. |
| Año omitido | Se salta un año el 1 de febrero de 2026. El año debe aumentar en 1 sin omitir números. |
| El campo no comienza en 1 | El primer día del año, la primera semana del año, el mes del año o el trimestre tiene un valor distinto de 1 para el año que comienza el 1 de febrero de 2026. Estos campos deben comenzar con 1 al comienzo de un año. |
| El valor es inferior a 1 | El día del año, la semana del año, el mes del año o el trimestre es 0 o un valor negativo el 1 de febrero de 2026. Este campo debe comenzar por 1. |
| El calendario termina antes de la fecha actual | El calendario personalizado finaliza el 30 de noviembre de 2025 y no cubre el período actual. Incluya fechas de referencia hasta el final del año natural personalizado actual. |

### Ejemplo de calendario personalizado

Para comprender cómo estructurar su calendario personalizado, [descargue un ejemplo de calendario personalizado](http://help.tableau.com/samples/es-es/pulse/pulse_custom_calendar.csv). La siguiente tabla muestra diez filas del calendario personalizado de ejemplo.

| Fecha de referencia | Día del año | Semana del año | Mes del año | Nombre del mes | Trimestre | Año |
| --- | --- | --- | --- | --- | --- | --- |
| 01/01/2025 | 333 | 48 | 11 | Diciembre | 4 | 2024 |
| 02/01/2025 | 334 | 48 | 11 | Diciembre | 4 | 2024 |
| 03/01/2025 | 335 | 48 | 11 | Diciembre | 4 | 2024 |
| 04/01/2025 | 336 | 48 | 11 | Diciembre | 4 | 2024 |
| 05/01/2025 | 337 | 49 | 12 | Enero | 4 | 2024 |
| 06/01/2025 | 338 | 49 | 12 | Enero | 4 | 2024 |
| 07/01/2025 | 339 | 49 | 12 | Enero | 4 | 2024 |
| 08/01/2025 | 340 | 49 | 12 | Enero | 4 | 2024 |
| 09/01/2025 | 341 | 49 | 12 | Enero | 4 | 2024 |
| 10/01/2025 | 342 | 49 | 12 | Enero | 4 | 2024 |

## Requisitos para los objetivos y umbrales de las fuentes de datos

Hay dos maneras de establecer objetivos y umbrales: manualmente o como parte de la fuente de datos. Un objetivo o umbral manual es simplemente un número estático introducido para una métrica concreta, por lo que no hay requisitos de fuente de datos. Un objetivo o umbral de fuente de datos se establece en el nivel de definición. Estos objetivos o umbrales usan un campo de su fuente de datos para mostrar un valor dinámico en las métricas según esa definición. Para obtener más información, consulte [Configurar los objetivos y umbrales de las fuentes de datos](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#ds-goal) y [Establecer objetivos y umbrales manuales con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_goals.htm).

Si desea incluir un objetivo o umbral de fuente de datos como parte de una definición de métrica, hay consideraciones adicionales sobre la fuente de datos.

- Incluya el campo que especifica el valor del objetivo o umbral como parte de la fuente de datos a la que se conecta la definición. Las definiciones de métricas se conectan a una única fuente de datos, por lo que no es posible conectarse a una fuente de datos independiente para estos datos.
- Si los datos de objetivo o umbral están en una tabla separada de los datos de definición principal, cree una relación entre las dos tablas. Si une las tablas en lugar de relacionarlas, la fuente de datos podría terminar con valores de objetivo o umbrales duplicados. Para obtener más información sobre cómo relacionar datos, consulte [Usar relaciones para el análisis de datos de varias tablas](https://help.tableau.com/current/online/es-es/datasource_multitable_normalized.htm).
- Si desea que se muestre un objetivo o umbral más detallado cuando los usuarios apliquen filtros dimensionales en las métricas, incluya ese nivel de granularidad en los datos. De lo contrario, Tableau Pulse muestra el valor objetivo o umbral total para una dimensión, incluso cuando los datos se filtran a un subconjunto de valores.

En estas dos tablas se muestran ejemplos de fuentes de datos con objetivos de granularidad diferente. Si no hay datos de objetivo o umbral para cada fila, por ejemplo, en el caso de que solo haya un objetivo mensual, incluya ese valor solo una vez. No duplique el valor en cada fila.

Objetivos diarios para cada valor de una dimensión
| Fecha | Ejecutivo de Cuentas | Ventas | Objetivo de ventas (diario) |
| --- | --- | --- | --- |
| 01/06/2025 | Fred Suzuki | 658 | 600 |
| 01/06/2025 | Jane Johnson | 505 | 700 |
| 01/06/2025 | Laura Rodríguez | 623 | 650 |
| 02/06/2025 | Fred Suzuki | 678 | 600 |
| 02/06/2025 | Jane Johnson | 527 | 700 |
| 02/06/2025 | Laura Rodríguez | 656 | 650 |
| 03/06/2025 | Fred Suzuki | 607 | 600 |
| 03/06/2025 | Jane Johnson | 753 | 700 |
| 03/06/2025 | Laura Rodríguez | 558 | 650 |

 Objetivos mensuales para cada valor de una dimensión
| Fecha | Ejecutivo de Cuentas | Ventas | Objetivo de ventas (mensual) |
| --- | --- | --- | --- |
| 01/06/2025 | Fred Suzuki | 658 | 15000 |
| 01/06/2025 | Jane Johnson | 505 | 17000 |
| 01/06/2025 | Laura Rodríguez | 623 | 16000 |
| 02/06/2025 | Fred Suzuki | 678 |  |
| 02/06/2025 | Jane Johnson | 527 |  |
| 02/06/2025 | Laura Rodríguez | 656 |  |
| 03/06/2025 | Fred Suzuki | 607 |  |
| 03/06/2025 | Jane Johnson | 753 |  |
| 03/06/2025 | Laura Rodríguez | 558 |  |