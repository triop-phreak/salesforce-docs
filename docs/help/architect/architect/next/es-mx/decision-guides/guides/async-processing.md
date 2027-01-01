---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 4f4dc32acf77009f8590549e30d8a97e620d8a88dd48f46d9bab57e8e2c3ab19
title: Procesamiento asíncrono en la Guía de decisiones de la plataforma Lightning
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/decision-guides/guides/async-processing.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/async-processing.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 2c56b8a53194c84818113bf8304e31bd096f0c5e172742abd3d3b08a7686ef8b
products:
  - Guías de decisiones
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# Procesamiento asíncrono

Utilice esta guía para elegir el enfoque de procesamiento asíncrono de Salesforce correcto para cada caso de uso.

## Descripción general de guía

Esta guía le ayudará a evaluar el enfoque correcto para sus requisitos de procesamiento asíncrono en Salesforce Platform. Explica cada enfoque, detallando los puntos fuertes y las limitaciones de cada uno. La mayoría de los enfoques están alineados con una función de producto, pero algunos enfoques utilizan múltiples funciones en coordinación. La guía incluye casos de uso para resaltar cuándo utilizar cada enfoque.

El procesamiento asíncrono proporciona dos beneficios principales para su arquitectura. En primer lugar, aumenta la capacidad de ampliación porque los procesos asíncronos tienen límites reguladores más altos. En segundo lugar, las solicitudes asíncronas se ejecutan en sus propios hilos de modo que los usuarios pueden realizar otro trabajo mientras las tareas asíncronas se ejecutan en segundo plano.

Tenga en cuenta que esta guía se centra exclusivamente en la selección de una tecnología de procesamiento asíncrono en Salesforce Platform. Otros recursos para ayudar a su proceso de decisión se enumeran en la [sección Recursos](#recursos).

## Productos en ámbito para esta guía

<table>
  <tbody>
    <tr>
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Plataforma Salesforce"></td>
      <td><a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Lightning Platform</a> es una plataforma integral dirigida por IA que unifica empleados, agentes de IA autónomos, datos de la compañía y aplicaciones en un único sistema de confianza para mejorar la productividad y la experiencia del cliente. Permite la creación de una "compañía agencia" conectando aplicaciones Customer 360, Data Cloud y Slack para la automatización de extremo a extremo.</td>
    </tr>
  </tbody>
</table>

Este documento no cubre tecnologías en otros ecosistemas como MuleSoft, Informatica, Commerce Cloud, Tableau y Marketing Cloud.

## Comida para llevar

- **Antes de utilizar el procesamiento asíncrono, asegúrese de que sus casos de uso se ajustan al patrón.** Los patrones asíncronos no tienen SLA, están sujetos a múltiples mecanismos reguladores, pueden tener límites de capacidad definidos basándose en licencias y pueden causar retrasos de procesamiento debido a la naturaleza finita de los recursos asignados a infraestructura asíncrona en Salesforce Platform. Tenga en cuenta estas limitaciones cuando utilice el procesamiento asíncrono en escenarios donde un usuario requiere una respuesta del sistema antes de poder continuar con su trabajo.
- **El procesamiento asíncrono con Salesforce no es una solución para necesidades de ampliación ilimitadas.** Salesforce Platform no se amplía infinitamente y los patrones asíncronos están sujetos a limitaciones. El procesamiento asíncrono utiliza hilos, que contienen la información contextual que una CPU necesita para ejecutar una transmisión de instrucciones. Las cadenas pueden ejecutarse en paralelo. El número de hilos disponibles en cualquier CPU es limitado, de modo que la plataforma tiene mecanismos establecidos para utilizar sus hilos disponibles de la forma más eficiente posible. El [mecanismo de control](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/async-fundamentals#control-de-flujo) de flujo de la plataforma evita que las organizaciones consuman demasiados hilos y afecten negativamente a otras organizaciones. El [algoritmo de uso](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/async-fundamentals#uso-justo) justo de la plataforma también controla el número de hilos que una organización tiene disponibles para cada tipo de mensaje concreto.
- **Tenga en cuenta eventos que pueden causar cargas extremas.** Cuando diseñe procesos asíncronos, asegúrese de que pueden gestionar de forma predecible picos y pausas de carga de trabajo. Considere cómo gestiona su implementación eventos inesperados, como cortes de energía, y diseñe salvaguardas que mitiguen la pérdida de datos o la pérdida de funciones.

## Comparación de productos

Esta tabla describe las herramientas disponibles para el procesamiento asíncrono con Salesforce. Consulte esta tabla para revisar las características principales de cada herramienta durante su proceso de toma de decisiones. Consulte [Utilizar casos](#casos-de-uso) y [puntos de decisión](#puntos-de-decisión) para obtener ayuda para elegir las herramientas correctas para su arquitectura.

<table style="border-color:white;overflow-x:scroll;">
  <thead>
    <tr>
      <th>Enfoque</th>
      <th>Descripción</th>
      <th>Habilidades requeridas</th>
      <th>Licencias y límites</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Apex colocable en cola</b></td>
      <td>Utilizar para procesos que implican operaciones de base de datos de larga ejecución o llamadas de servicio web externo. Apex colocable en cola ofrece funciones como Id. de trabajo, compatibilidad para tipos no primitivos y encadenamiento de trabajos.</td>
      <td>Código pro</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">El número de licencias puede aumentar los límites.</a></td>
    </tr>
    <tr>
      <td><b>Apex por lotes</b></td>
      <td>Cree procesos complejos y de larga ejecución que implican millones de registros dividiendo su conjunto de registros y procesándolo en partes gestionables.</td>
      <td>Código pro</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">El número de licencias puede aumentar los límites.</a></td>
    </tr>
    <tr>
      <td><b>Apex programado</b></td>
      <td>Ejecute Apex a una hora programada definida por una expresión cron. Aunque el acto de programar Apex mediante la expresión cron es un proceso asíncrono, el código subyacente se ejecuta de forma síncrona cuando se inicia el trabajo.</td>
      <td>Código pro</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">El número de licencias puede aumentar los límites.</a></td>
    </tr>
    <tr>
      <td><b>Llamadas de continuación Apex</b></td>
      <td>Ejecute llamadas desde métodos Apex ejecutándose en un contexto de transacción síncrono.</td>
      <td>Código pro</td>
      <td>No</td>
    </tr>
    <tr>
      <td><b>Ruta asíncrona (Flujos desencadenados por registro)</b></td>
      <td>Ejecute una operación que desea ejecutar en su propio tiempo. Evite errores DML mixtos que se producen cuando actualiza un valor en un registro relacionado que no forma parte del registro que desencadenó un flujo.</td>
      <td>Código bajo</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">El número y el tipo de licencias pueden aumentar los límites.</a></td>
    </tr>
    <tr>
      <td><b>Ruta programada (Flujos después de confirmar)</b></td>
      <td>Ejecute a una hora programada dinámicamente después de un evento desencadenante, como cuando se crea, se actualiza o se elimina un registro.</td>
      <td>Código bajo</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">El número y el tipo de licencias pueden aumentar los límites.</a></td>
    </tr>
    <tr>
      <td><b>Flujos programados</b></td>
      <td>Ejecute un flujo en segundo plano a una hora especificada y con una frecuencia repetida (diariamente, semanalmente o una vez) para realizar acciones en un lote de registros.</td>
      <td>Código bajo</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">El número y el tipo de licencias pueden aumentar los límites.</a></td>
    </tr>
    <tr>
      <td><b>Desencadenadores de eventos de plataforma</b></td>
      <td>Acople Salesforce libremente con sistemas externos y comuníquese entre componentes asíncronos en Salesforce Platform.</td>
      <td>Código bajo + código profesional</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm">Se requiere una licencia complementaria para casos de uso de eventos de plataforma de gran volumen</a></td>
    </tr>
    <tr>
      <td><b>Captura de datos</b></td>
      <td>Capture y procese eventos de cambio de forma asíncrona después de confirmar la transacción de la base de datos.</td>
      <td>Código pro</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm">Se requiere una licencia complementaria para ampliar por encima de la asignación de línea base.</a></td>
    </tr>
    <tr>
      <td><b>API masiva</b></td>
      <td>Inserte, actualice, altere, consulte o elimine muchos registros de forma asíncrona y procese los resultados más adelante.</td>
      <td>Código pro</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.260.0.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm">Hay límites.</a></td>
    </tr>
    <tr>
      <td><b>Acciones Lightning</b></td>
      <td>Permita a las páginas Lightning interactuar con el servidor sin forzar a los usuarios a actualizar completamente la página.</td>
      <td>Código bajo</td>
      <td>No</td>
    </tr>
  </tbody>
</table>

## Puntos de decisión

Esta tabla contiene una descripción general de puntos a tener en cuenta cuando decida qué herramienta asíncrona utilizar.

<table>
  <tbody>
    <tr>
      <td><b>Habilidades requeridas</b></td>
      <td>Algunas de las herramientas descritas en esta guía requieren código, mientras que otras se pueden configurar de forma declarativa. Cuando considere sus opciones, piense en los conjuntos de habilidades que tienen los miembros de su equipo. Recuerde que incluso si los desarrolladores están disponibles para su implementación inicial (a través de un socio de implementación, por ejemplo), es posible que tenga que modificar sus soluciones en el futuro. Si su equipo de mantenimiento carece de desarrolladores, una opción de código bajo puede ajustarse mejor.</td>
    </tr>
    <tr>
      <td><b>Tipo de límites de plataforma aplicados</b></td>
      <td>Determine el tipo de <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm">límites</a> que se aplican a la ejecución. Cuando diseñe sus soluciones, piense cuidadosamente en cómo el volumen y la frecuencia de las transacciones contarán en los límites reguladores para el enfoque elegido cada día. Calcule el número de ejecuciones que se producirán cada día. Asegúrese de que los valores calculados recaen dentro de los límites asociados con sus herramientas seleccionadas.</td>
    </tr>
    <tr>
      <td><b>Latencia</b></td>
      <td>Determine con qué rapidez estarán disponibles los resultados del procesamiento en la plataforma. Para algunos enfoques, los cambios serán casi inmediatos, mientras que para otros pueden ser minutos u horas.</td>
    </tr>
  </tbody>
</table>

## Casos de uso

Cuando selecciona una herramienta para el procesamiento asíncrono, primero evalúe los requisitos de su organización y los recursos disponibles. Su objetivo es seleccionar la herramienta o las herramientas que minimizan los costos de implementación y mantenimiento, pero aún garantizan la escalabilidad y minimizan su probabilidad de limitar las infracciones. Este objetivo depende de las consideraciones técnicas descritas anteriormente, así como de la composición de su equipo.

Considere un proceso de pedido asíncrono en Salesforce. Cuando se guarda un pedido, desencadena un mensaje a un sistema de gestión de almacén externo con instrucciones especiales sobre cómo empaquetar y enviar un artículo. El usuario que realiza el pedido no necesita una respuesta inmediata del sistema de gestión de almacenes, de modo que la solicitud se puede enviar de forma asíncrona. El procesamiento asíncrono permite al usuario continuar su trabajo sin esperar una respuesta.

Para este caso de uso, puede considerar implementar con Apex. Este enfoque solo funcionará si tiene desarrolladores Apex en su equipo que puedan mantener su solución de pro-código. De lo contrario, un enfoque declarativo tiene más sentido. Además, tenga en cuenta que diferentes conjuntos de [límites se](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) aplican a diferentes herramientas.

Esta tabla enumera casos de uso comunes en la columna más a la izquierda, seguidos de una descripción. La columna _Primera opción_ proporciona el enfoque más habitual utilizado para satisfacer dicho caso de uso, junto con la justificación del enfoque Primera opción. Utilice esto como un punto de inicio en su análisis: el enfoque Primera opción puede tener limitaciones que no funcionarán para su caso de uso.

<table>
  <thead>
    <tr>
      <th>Caso de uso</th>
      <th>Descripción</th>
      <th>Enfoque de primera opción</th>
      <th>Justificación</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Procesamiento por lotes de alto desempeño</b></td>
      <td>Cualquier automatización que debe procesar miles o millones de registros de forma eficiente</td>
      <td><b>Apex</b> por lotes</td>
      <td>Apex por lotes proporciona API enriquecidas para la interfaz con la plataforma y para la velocidad sin procesar.</td>
    </tr>
    <tr>
      <td><b>Trabajo de limpieza de datos</b></td>
      <td>Un trabajo que se ejecuta de forma rutinaria, o bajo demanda, que limpia datos. Los ejemplos incluyen la desduplicación, la verificación de direcciones o la consolidación de datos.</td>
      <td><b>Apex</b> por lotes</td>
      <td>Apex por lotes proporciona API enriquecidas para la interfaz con la plataforma y para la velocidad sin procesar.</td>
    </tr>
    <tr>
      <td><b>Trabajo de acumulación nocturno</b></td>
      <td>Trabajo que calcula datos de acumulación al final de un día hábil.</td>
      <td><b>Apex</b> por lotes</td>
      <td>Apex por lotes proporciona API enriquecidas para la interfaz con la plataforma y para la velocidad sin procesar.</td>
    </tr>
    <tr>
      <td><b>Lógica desencadenada por registro</b></td>
      <td>Ejecute lógica en respuesta a una actualización de registro.</td>
      <td><i>Varía</i></td>
      <td>Consulte nuestra guía de decisiones complementarias, <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/record-triggered">Automatización de registros</a> de eventos desencadenados. Incluye un árbol de decisiones para casos de uso asíncronos, incluyendo Apex colocable en cola, Apex por lotes, Apex programado, Flujo programado, Flujos de ruta asíncronos y Captura de datos de cambios.</td>
    </tr>
    <tr>
      <td><b>Actualizaciones en cascada a través de un gráfico de objeto</b></td>
      <td>Permite que la acción de guardado de un usuario se complete rápidamente, aplazando la ejecución de actualizaciones en cascada a otros objetos de forma asíncrona.</td>
      <td><b>Apex</b> colocable en cola</td>
      <td>Apex colocable en cola tiene potentes funciones de encadenamiento que permiten a la lógica dividir una cadena de actualizaciones en una serie de transacciones asíncronas.</td>
    </tr>
    <tr>
      <td><b>Procesamiento programado específico de registro</b></td>
      <td>Automatización en una fecha futura dinámica específica del registro (por ejemplo, 3 días antes de una fecha de cierre).</td>
      <td><b>Flujo</b> con una ruta programada</td>
      <td>Las rutas programadas proporcionan una solidez única a Flujo, ya que la plataforma gestiona automáticamente la programación, cancelación y reprogramación de estas rutas si cambian los datos del registro.</td>
    </tr>
    <tr>
      <td><b>Invocación de múltiples servicios externos lentos en paralelo</b></td>
      <td>Durante una ejecución síncrona, se invocan múltiples servicios externos en paralelo para optimizar el tiempo de ejecución general.</td>
      <td>Llamadas de continuación <b>de Apex</b></td>
      <td>Permitir que múltiples llamadas de ejecución lenta se ejecuten en paralelo minimiza el tiempo total para completar el trabajo.</td>
    </tr>
    <tr>
      <td><b>Migración de datos de registros desde un sistema externo</b></td>
      <td>Mueva grandes cantidades de registros a Salesforce Platform desde un sistema externo. Un proceso puntual o programado regularmente.</td>
      <td><b> <b>API</b> masiva</b> </td>
      <td>Este es el enfoque más eficiente y orientado a límites para la migración de datos.</td>
    </tr>
    <tr>
      <td><b>Ejecutar lógica adicional en un sistema externo</b></td>
      <td>Patrón de activación y olvido de notificar a un sistema externo de un evento en la plataforma, permitiendo luego a ese sistema procesar el evento de forma asíncrona.</td>
      <td><b>Eventos de plataforma</b> o <b>Captura de datos</b></td>
      <td>Un modelo pub-sub funciona mejor aquí y permite al sistema externo procesar el evento cuando está listo. Consulte <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/event-driven">Arquitectura dirigida por</a> eventos para obtener más detalles sobre este patrón.</td>
    </tr>
  </tbody>
</table>

La tabla Casos de uso es una guía hacia el enfoque más adecuado para cada caso de uso. Sin embargo, deberá validar cuán bien se ajusta la tecnología First Choice a las necesidades específicas de su caso de uso. En particular, determine si el enfoque elegido puede cumplir los límites reguladores para su organización.

Una vez que haya identificado un enfoque candidato para su caso de uso, la [Guía de fundamentos](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/async-fundamentals) de procesamiento asíncrono puede ayudarle a examinar completamente la solución.

## Recursos

Estos recursos adicionales pueden ayudarle con su proceso de decisión:

- Profundice en cada una de las tecnologías asíncronas de plataforma: [Fundamentos de procesamiento asíncrono](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/async-fundamentals)
- Selección entre Apex y Flow para desencadenadores de registros: [Automatización de eventos desencadenados por registros](https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/record-triggered)
- Información sobre patrones de integración asíncronos: [Arquitectura dirigida por eventos](https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/event-driven)
