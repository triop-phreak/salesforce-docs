---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: d148cf2c299c6787d149ac2497b91350e99fe2f054869d73816f917b3cf70e1a
title: Integración de datos con Salesforce
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/decision-guides/guides/data-integration.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/data-integration.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 2769beb5b4bce6ca68098f04db94c1d5d41201b826be65fd8c635a79b411f893
products:
  - Guías de decisiones
  - Architect Site Content Repo
updated_at: 2025-10-01T00:00:00Z
---
# Integración de datos con Salesforce

Existen multitud de formas de acceder, sincronizar y compartir datos entre Salesforce y sistemas externos. Pero no todas las herramientas son adecuadas para su proyecto concreto. Esta guía le guiará por el panorama de las herramientas de integración de datos disponibles en Salesforce. También ofrece recomendaciones para las herramientas (o combinaciones de herramientas) más apropiadas en un caso de uso concreto, así como directrices sobre herramientas a evitar para escenarios específicos.

## Descripción general de guía

Esta guía de decisiones se centra en integraciones a nivel de datos que implican Salesforce. Específicamente, cubre los siguientes casos de uso de integración de datos:

- Salesforce en sistemas externos
- Sistemas externos en Salesforce
- Organización de Salesforce a organización de Salesforce

Estos son solo un subconjunto de los retos de integración a los que se enfrentan los arquitectos de Salesforce, por lo que planeamos agregar más guías de decisiones centradas en la integración dirigida por eventos, la creación de flujos de trabajo efectivos de cara al cliente o empleado utilizando la integración de procesos, etc. Finalmente, es importante tener en cuenta que muchas de las herramientas y enfoques descritos aquí se pueden utilizar para resolver retos de integración en la compañía en general, pero dichos usos están más allá del alcance de esta guía.

## Comida para llevar

- **Evite la replicación de datos innecesaria.** A menos que los datos necesiten residir en Salesforce, considere la virtualización de datos con Salesforce Connect en su lugar. Más datos en su organización llevan en última instancia a mayores volúmenes de datos, lo que puede afectar negativamente al [desempeño](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/reliability.html#scalability-and-capacity-planning) y agregar deuda técnica. Si sus datos ya residen en Salesforce y los necesita en un sistema externo, evite copiarlos en un sistema externo a menos que sea absolutamente necesario. En su lugar, haga que el sistema externo acceda a los datos a través de las API de Salesforce.
- **Utilice MuleSoft u otras soluciones de Enterprise Service Bus (ESB) o Extract-Transform-Load (ETL), si están disponibles y forman parte de su panorama existente.** Debido a que estas herramientas están creadas para ayudar a dar cobertura a la migración y transformación de datos, a menudo tienen potentes funciones que le permiten reutilizar integraciones en toda la compañía, mantener una gobernanza más sólida y centralizar la gestión de integraciones. En esta guía, siempre que se recomiende MuleSoft Anypoint, considere si su solución ESB/ETL existente será suficiente.
- **Armonice datos de diferentes orígenes con Data 360 y Data Cloud One.** A través del modelo de datos Customer 360, la resolución de identidad, la federación de datos y otras funciones, Data 360 consolida datos de Salesforce y otros sistemas externos en una vista unificada de su cliente. Además, con [Data Cloud One](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/data360_integration_patterns_and_practices.html#unified-multi-org-data-platform-with-data-cloud-one), los usuarios de otras organizaciones de Salesforce pueden acceder de forma segura a datos compartidos virtualmente desde Data 360 a través de espacios de datos.
- Mueva datos entre organizaciones utilizando activaciones y acciones de **Data 360.** Después de ingresar datos desde diferentes organizaciones en Data 360, las [acciones y activaciones](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/data360_integration_patterns_and_practices.html#data-activation-patterns--data-outbound) de datos pueden sincronizar los datos con otra organización. Este enfoque puede ser muy útil para integraciones con organizaciones de Marketing Cloud.
- Extraiga y mueva datos utilizando **MuleSoft Anypoint.** MuleSoft Anypoint se puede utilizar para extraer datos de Data 360 utilizando API de Connect y API de gráfico de datos y moverlos a otra organización de Salesforce. Sin Data 360, MuleSoft Anypoint también se puede utilizar cuando los datos necesitan moverse entre organizaciones sin replicarse en Data 360.
- **Tenga cuidado si elige construir con Mensajería saliente.** Salesforce seguirá admitiendo Mensajería saliente dentro de las capacidades funcionales actuales, pero no tiene intención de realizar más inversiones en esta tecnología.
- **Siempre se recomienda la licencia de usuario de integración con perfil "Solo API" para todas las integraciones.** Salesforce también recomienda utilizar Aplicaciones cliente externas (a favor de aplicaciones conectadas o inicio de sesión SOAP) como los patrones AuthN y AuthZ permitidos correctamente para todas las integraciones.

## Consideraciones comunes para la selección de herramientas de integración de datos

Antes de profundizar en las herramientas de integración de datos disponibles, es importante tener en cuenta algunas consideraciones comunes al elegir una herramienta. Como es típico con la arquitectura, no hay una respuesta prescriptiva a cada reto de negocio. Si pronunció las palabras “depende” al realizar opciones de integración, estará en el lugar correcto.

<table>
    <thead>
        <tr>
            <th>Área a tener en cuenta</th>
            <th>Preguntas comunes</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Herramientas y panorama existentes</td>
            <td>¿Existe una solución ESB o ETL existente? ¿Tienen los datos implicados requisitos normativos o de cumplimiento? ¿Dónde están ubicados los sistemas que está intentando integrar (en la nube o in situ)?</td>
        </tr>
        <tr>
            <td>Flujo de datos (Cronología, Experiencia de usuario prevista, Dirección)</td>
            <td>¿Necesitan los datos moverse de forma síncrona, asíncrona o pueden ser por lotes/programados? ¿Se requiere replicación de datos? ¿Qué sistema debe ser la fuente de la verdad? ¿Cuál es el origen de datos? ¿Cuál es el destino de destino? ¿Se requiere la interacción del usuario? ¿Necesita el usuario ver el resultado de la integración? ¿Cuáles son las necesidades sobre la gestión de excepciones (reintentar, notificar, fallar)? ¿Qué grado de acoplamiento deben tener los sistemas?</td>
        </tr>
        <tr>
            <td>Implementación</td>
            <td>¿Cuál es el nivel de esfuerzo para sistemas que no son de Salesforce? ¿Qué equipos son responsables de entregar integraciones? ¿Qué herramientas prefieren utilizar?</td>
        </tr>
        <tr>
            <td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization.html#code-organization">Mantenibilidad</a></td>
            <td>¿Qué equipos se espera que mantengan la integración? ¿Qué habilidades tienen actualmente? ¿Qué habilidades necesitarán en el futuro? ¿Cuál es el costo total de propiedad a lo largo del tiempo? ¿Qué importancia tiene la capacidad de probar, depurar y solucionar problemas con herramientas de código bajo o profesional?</td>
        </tr>
        <tr>
            <td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/reliability.html#scalability-and-capacity-planning">Volumen de datos</a></td>
            <td>¿Cuántos datos están implicados en la integración? ¿Trabajará con <a href="https://trailhead.salesforce.com/content/learn/modules/large-data-volumes">grandes volúmenes de</a> datos (LDV)? ¿Con qué frecuencia se producirán cambios de forma masiva? ¿Qué tipo de repercusión tendrán las actualizaciones singleton? ¿Con qué frecuencia se producirán?</td>
        </tr>
        <tr>
            <td>Límites</td>
            <td>¿Necesitarán los datos someterse a una transformación compleja? ¿Necesitan combinarse los datos desde varios sistemas de origen? ¿Con qué frecuencia se realizará una integración por usuario? ¿Cuántos usuarios en total? ¿Planificó con antelación cargas de datos masivas (ejemplo: carga de datos inicial para una nueva instancia)?</td>
        </tr>
    </tbody>
</table>

## Comparación de productos

Esta es una descripción general de alto nivel de las herramientas disponibles para la integración de datos y algunas consideraciones para empezar a evaluar cada opción. Las siguientes secciones incluyen casos de uso detallados y detalles sobre las funciones de estas herramientas.

<table>
    <thead>
        <tr>
            <th></th>
            <th>De Salesforce a Sistema externo</th>
            <th>Del sistema externo a Salesforce</th>
            <th>Ejecución</th>
            <th>Se requiere licencia adicional</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><strong>Acciones Apex</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>No</td>
        </tr>
        <tr>
            <td><strong>Captura de datos</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-no">No disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>No*</td>
        </tr>
        <tr>
            <td><strong>Apex personalizado (servicios web REST y SOAP)</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>No</td>
        </tr>
        <tr>
            <td><strong>Servicios externos</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-no">No disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>No</td>
        </tr>
        <tr>
            <td><strong>Heroku Connect</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>Sí</td>
        </tr>
        <tr>
            <td><strong>Data 360</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>Sí</td>
        </tr>
        <tr>
            <td><strong>MuleSoft Anypoint</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>Sí</td>
        </tr>
        <tr>
            <td><strong>API nativas de Salesforce</strong></td>
            <td class="guide-table-no">No disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>No</td>
        </tr>
        <tr>
            <td><strong>OmniScript</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-no">Del lado del cliente***</td>
            <td>Sí</td>
        </tr>
        <tr>
            <td><strong>Procedimiento de integración de OmniStudio</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>Sí</td>
        </tr>
        <tr>
            <td><strong>Mensajería saliente</strong></td>
            <td>No es ideal</td>
            <td class="guide-table-no">No disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>No</td>
        </tr>
        <tr>
            <td><strong>Eventos de plataforma</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>No**</td>
        </tr>
        <tr>
            <td><strong>Salesforce Connect / Objetos externos</strong></td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Disponible</td>
            <td class="guide-table-ok">Del lado del servidor</td>
            <td>Sí</td>
        </tr>
    </tbody>
</table>

[\*Complemento requerido para casos de uso de eventos de Captura de datos de cambios de gran volumen](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm)

[\*\*Complemento requerido para casos de uso de eventos de plataforma de gran volumen](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm)

\*\*\*Adecuado en situaciones donde está bien que la lógica de negocio se ejecute en el navegador web.

Leyenda de columna:

- **Disponible**: funciona bien para la mayoría de los casos de uso
- **No es ideal**: posible pero considere una herramienta alternativa
- **No disponible**: ningún plan de apoyo en los próximos doce meses

### Otras herramientas para mover datos dentro y fuera de Salesforce

Existen otras herramientas que pueden admitir algunos aspectos de la integración de una capa de datos, pero no deben considerarse un medio principal para resolver problemas de integración. Echemos un vistazo rápido a estas herramientas ahora.

Los **componentes web Lightning** se utilizan habitualmente para integraciones de procesos, pero pueden realizar llamadas utilizando funciones JavaScript, de modo que los datos podrían estar implicados en estas transacciones.

**Salesforce Flow** se puede utilizar para orquestar llamadas externas con Servicios externos o Acciones Apex. Salesforce Flow por sí mismo no se considera una herramienta de integración de datos independiente.

El Asistente de importación de **datos y el Cargador** de datos se pueden utilizar para sincronizar, importar y migrar datos. Aunque los comandos del Cargador de datos también se pueden crear secuencias de comandos para automatizar la importación y exportación de datos, la [interfaz de línea](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/command_line_intro.htm) de comandos es solo para Windows y ninguna de estas herramientas es una base recomendada para una estrategia de integración de datos. En su lugar, utilícelos para complementar su estrategia de mantenimiento y administración de datos.

Los comandos de datos [**Salesforce CLI**](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_data.htm) se pueden utilizar para manipular registros en su organización. Los comandos están disponibles para ayudarle a importar y exportar datos con la API masiva y la API de guardado de árboles de SObject, y realizar operaciones CRUD sencillas en registros individuales con la API de REST. Salesforce CLI por sí misma no se considera una herramienta de integración de datos independiente.

**OmniStudio Data Mapper** se puede utilizar como una herramienta ETL declarativa para mover datos entre objetos de Salesforce y estructuras de datos JSON. Aunque se crea automáticamente una interfaz de REST para cada interfaz de Asignador de datos, proporcionando una forma declarativa de mover datos desde sistemas externos a objetos de Salesforce, Asignador de datos independiente no es una base recomendada para una estrategia de integración de datos. Las acciones de Asignador de datos están disponibles en Procedimientos de integración de OmniStudio.

[**Dataloader.io**](http://dataloader.io/) es otra herramienta de carga de datos para Salesforce con tecnología Anypoint Platform de MuleSoft que le permite importar, exportar y eliminar cantidades ilimitadas de datos para su compañía de forma rápida y segura. Dataloader.io no es una base recomendada para una estrategia de integración de datos.

## Salesforce en sistemas externos (Integración saliente)

Para integraciones salientes desde Salesforce, puede considerar diferentes tipos de herramientas: código bajo, código pro o híbrido. Las siguientes secciones proporcionan orientación para cada uno de estos tipos de herramientas y ofrecen soluciones de muestra.

- [Herramientas de bajo código para integraciones salientes](#herramientas-de-código-bajo-para-integraciones-salientes-desde-salesforce)
- [Herramientas híbridas para integraciones salientes](#herramientas-híbridas-para-integraciones-salientes-desde-salesforce)
- [Herramientas de código profesional para integraciones salientes](#herramientas-de-procódigo-para-integraciones-salientes-desde-salesforce)

### Herramientas de código bajo para integraciones salientes desde Salesforce

<table>
    <thead>
        <tr>
            <th></th>
            <th>Directrices</th>
            <th>Licencia</th>
            <th>Cronología</th>
            <th>Volumen y escala</th>
            <th></th>
            <th>Entrega y mantenimiento</th>
            <th></th>
            <th></th>
            <th>Privacidad y seguridad</th>
            <th></th>
        </tr>
        <tr>
            <th></th>
            <th><strong>Cuándo utilizar</strong></th>
            <th><strong>Licencia adicional</strong></th>
            <th><strong>Sincronizar (Solicitud/Respuesta) o Asíncronizar (Fuego/Olvido)</strong></th>
            <th><strong>Compatibilidad con múltiples objetos</strong></th>
            <th><strong>LDV/masa</strong></th>
            <th><strong>Pruebas e implementación**</strong></th>
            <th><strong>Depuración</strong></th>
            <th><strong>Comportamiento de reintento/gestión de errores integrado</strong></th>
            <th><strong>Puede utilizar con datos cifrados en periodos de inactividad</strong></th>
            <th><strong>Protocolo de autenticación</strong></th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><strong>Captura de datos</strong></td>
            <td>Cuando necesita publicar cambios a nivel de registro realizados en Salesforce en un sistema externo y no necesita una carga personalizada.</td>
            <td>Requerido</td>
            <td>Async</td>
            <td>No</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>OAuth</td>
        </tr>
        <tr>
            <td><strong>Servicios externos</strong></td>
            <td>Cuando está orquestando un proceso utilizando Flow, Apex, Einstein Bots u OmniStudio y las API del sistema externo se describen utilizando especificaciones de OpenAPI.</td>
            <td>No se requiere</td>
            <td>Sync</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td>N/A</td>
            <td>Credenciales nombradas</td>
        </tr>
        <tr>
            <td><strong>Heroku Connect</strong></td>
            <td>Cuando desea ampliar sus datos con sincronización bidireccional para activar aplicaciones móviles y otras en Heroku, y desea que los datos también se repliquen en Salesforce.</td>
            <td>Requerido</td>
            <td>Async</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td>Con herramientas de código profesional</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí, a través de Shield Connect</td>
            <td>OAuth</td>
        </tr>
        <tr>
            <td><strong>Procedimiento de integración de OmniStudio</strong></td>
            <td>Cuando necesita transformar datos sin interacción del usuario y mejorar el desempeño procesando en el servidor en vez del navegador.</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Compatibilidad declarativa</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Credenciales nombradas</td>
        </tr>
        <tr>
            <td><strong>Salesforce Connect / Objetos externos</strong></td>
            <td>Cuando desea que los datos aparezcan en la interfaz de usuario de Salesforce, pero desea que los datos se almacenen en un sistema externo. Los datos no se replican en Salesforce.</td>
            <td>Requerido</td>
            <td>Sync</td>
            <td>No</td>
            <td class="guide-table-ok">Sí*</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo y un trazador declarativo</td>
            <td>No</td>
            <td>N/A</td>
            <td>Credenciales nombradas</td>
        </tr>
        <tr>
            <td colspan="11">*Los adaptadores Odata anteriores a la versión 4.01 están sujetos a límites de llamadas. Consulte <a href="https://help.salesforce.com/s/articleView?id=platform.odata_general_limits.htm&type=5">Consideraciones sobre límites</a> de frecuencia de llamadas Odata para obtener más detalles. ** Pruebas e implementación hace referencia a la capacidad de construir en un entorno inferior e implementar a través de la <a href="https://developer.salesforce.com/docs/metadata-coverage/">API de metadatos</a>, paquetes o conjuntos de cambios en producción.</td>
        </tr>
    </tbody>
</table>

### Caso de uso: Integración saliente utilizando herramientas de código bajo

> Cuando se ganan oportunidades, se debe crear un pedido para los productos asociados en el sistema ERP o el sistema de gestión de pedidos de la compañía.

**Captura de datos** Conforme se actualizan los registros de oportunidades, Captura de datos cambia publica eventos de cambio que contienen las actualizaciones de los objetos. Los eventos de cambio se consumen en el lado del cliente a través de una conexión CometD (o a través de un conector MuleSoft) y se utilizan para actualizar el sistema ERP o de gestión de pedidos del cliente. Los eventos de cambio pueden enriquecerse para incluir siempre Id. de registro externos u otros datos del objeto (como región) que se necesitan para la integración. Las transmisiones de eventos de cambio para múltiples objetos se pueden combinar en _canales_ para una suscripción simplificada y procesamiento de transmisiones (de modo que puede suscribirse y procesar una transmisión en vez de muchas).

**Servicios externos** Si tiene un servicio web que admite la especificación OpenAPI 2.0 o 3.0, puede exponer las operaciones y los servicios como un Servicio externo en Salesforce. Las operaciones de API (por ejemplo, crear orden) se pueden llamar como una Acción invocable en un flujo creado con Flow Builder cuando la etapa de la oportunidad cambia a "Ganada".

**Heroku Connect** Heroku Connect se utiliza habitualmente para mantener una base de datos Postgres de Heroku y Salesforce sincronizadas. Si el cliente utiliza Heroku Postgres como su establecimiento de transacciones de origen de verdad, puede sincronizar los registros y los cambios de Salesforce a Heroku Postgres utilizando Heroku Connect. Desde allí, puede utilizar Conectores de transmisión de Heroku para publicar esos cambios en Apache Kafka y enviarlos como eventos a aplicaciones descendentes, incluyendo el sistema ERP o de gestión de pedidos.

**Procedimiento de integración** de OmniStudio Cuando se envía un pedido, el OmniScript que orquesta el proceso puede publicar los detalles del pedido en un conector ERP o MuleSoft. La publicación puede ejecutarse directamente por OmniScript (lado del cliente) o indirectamente a través de un Procedimiento de integración (lado del servidor). Si el sistema ERP arroja un error de validación, la interfaz de usuario de OmniScript debe notificar al usuario y, si es necesario, traducir y contextualizar el error para el usuario.

**Salesforce Connect / Objetos externos** Puede crear un flujo desencadenado por registro en Salesforce que inserta un registro en los objetos externos relacionados cuando la etapa de la oportunidad cambia a "Ganada". Puesto que se trata de una [transacción mixta](https://help.salesforce.com/articleView?id=000328873&type=1&mode=1), para evitar errores, agregue un elemento de pausa durante cero segundos entre la actualización Oportunidad y los insertos de objetos externos relacionados de modo que cierre un contexto de transacción antes de iniciar uno nuevo.

### Herramientas híbridas para integraciones salientes desde Salesforce

<table>
    <thead>
        <tr>
            <th></th>
            <th>Directrices</th>
            <th>Licencia</th>
            <th>Cronología</th>
            <th>Volumen y escala</th>
            <th></th>
            <th>Entrega y mantenimiento</th>
            <th></th>
            <th></th>
            <th>Privacidad y seguridad</th>
            <th></th>
        </tr>
        <tr>
            <th></th>
            <th><strong>Cuándo utilizar</strong></th>
            <th><strong>Licencia adicional</strong></th>
            <th><strong>Sincronizar (Solicitud/Respuesta) o Asíncronizar (Fuego/Olvido)</strong></th>
            <th><strong>Compatibilidad con múltiples objetos</strong></th>
            <th><strong>LDV/masa</strong></th>
            <th><strong>Pruebas e implementación**</strong></th>
            <th><strong>Depuración</strong></th>
            <th><strong>Comportamiento de reintento/gestión de errores integrado</strong></th>
            <th><strong>Puede utilizar con datos cifrados en periodos de inactividad</strong></th>
            <th><strong>Protocolo de autenticación</strong></th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><strong>Acciones Apex</strong></td>
            <td>Cuando desea automatizar llamadas a otro sistema a través de Salesforce Flow. Un desarrollador puede redactar una clase Apex que un flujo puede invocar, o puede descargar una solución preconstruida desde AppExchange.</td>
            <td>No se requiere</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Múltiples</td>
        </tr>
        <tr>
            <td><strong>Retransmisiones de eventos</strong></td>
            <td>Cuando necesite enviar eventos de plataforma y eventos de Captura de datos de cambios a Amazon EventBridge desde Salesforce. Las retransmisiones de eventos solo se conectan a AWS Eventbridge</td>
            <td>No</td>
            <td>Async</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>HTTP/1.1 con TLS</td>
        </tr>
        <tr>
            <td><strong>Mensajería saliente</strong></td>
            <td>Cuando necesita enviar mensajes SOAP a través de HTTP(S) a un extremo designado con recepción garantizada cuando se desencadena por una regla de flujo de trabajo.</td>
            <td>No se requiere</td>
            <td>Async</td>
            <td>No</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Compatibilidad declarativa</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>TLS bidireccional</td>
        </tr>
        <tr>
            <td><strong>Eventos de plataforma</strong></td>
            <td>Cuando necesita una carga estructurada definida personalizada para cambios casi en tiempo real en Salesforce o un sistema externo.</td>
            <td>No requerido*</td>
            <td>Async</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>OAuth</td>
        </tr>
        <tr>
            <td><strong>Salesforce Connect / Objetos externos (con adaptadores Apex personalizados)</strong></td>
            <td>Cuando desea que los datos aparezcan en la interfaz de usuario de Salesforce, pero desea que los datos se almacenen en un sistema externo que no puede utilizar protocolos estándar como Odata o GraphQL.</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td>N/A</td>
            <td>Múltiples</td>
        </tr>
         <tr>
            <td><strong>Data 360</strong></td>
            <td>Cuando desea datos armonizados desde diferentes orígenes en un solo establecimiento de datos, o desea replicar sus datos en otras organizaciones de Salesforce o en otros sistemas externos.</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Múltiples</td>
        </tr>
    </tbody>
</table>

[\*Complemento](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm) requerido para casos de uso de gran volumen.

\*\*Pruebas e implementación hace referencia a la capacidad de construir en un entorno inferior e implementar a través de la [API de metadatos](https://developer.salesforce.com/docs/metadata-coverage/), paquetes o conjuntos de cambios en producción.

### Caso de uso: Integración saliente utilizando herramientas híbridas

> Cuando se ganan oportunidades, se debe crear un pedido para los productos asociados en el sistema ERP o de gestión de pedidos de la compañía.

**Acciones Apex** Un flujo desencadenado por registro basado en el estado de la oportunidad puede desencadenarse automáticamente cuando se gana una oportunidad. El flujo ejecuta una acción invocable que utiliza una llamada externa para enviar el pedido al sistema de gestión de pedidos o la solución ERP. Los envíos de gran volumen y los pedidos de múltiples sitios se gestionan mediante mecanismos de cola y lotes Apex.

**Mensajería saliente** Tras [configurar la mensajería](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging_setting_up.htm) saliente, puede definir una regla de flujo de trabajo desencadenada por la actualización de oportunidad para enviar un mensaje SOAP a través de HTTP(S) a una URL de extremo especificada que aloja al oyente. El mensaje contendrá los campos especificados cuando se creó el mensaje saliente. Si la información del objeto cambia después de poner la notificación en cola, pero antes de enviarse, solo se entregará la información actualizada y los mensajes permanecerán en la cola hasta que se envíen correctamente o hasta que tengan 24 horas de antigüedad. Transcurridas 24 horas, los mensajes se eliminan de la cola. Si el sistema ERP requiere datos adicionales, puede pasar el sessionId en mensajes salientes de modo que el sistema externo pueda realizar una solicitud de devolución de llamada.

**Eventos de plataforma** Puede definir un evento de plataforma que incluya la carga personalizada con los datos requeridos para crear los registros en el sistema externo. Como los eventos de plataforma no se publican automáticamente tras el cambio de registro, debe publicar el evento mediante Apex, Salesforce Flow o Process Builder cuando la etapa de la oportunidad cambia a "Ganada". Un servicio externo escucha el canal de eventos de plataforma utilizando CometD (o un conector MuleSoft) y crea los registros apropiados en el sistema externo.

**Salesforce Connect / Objetos externos (con adaptadores Apex personalizados)** Una solución basada en Salesforce Connect / Objetos externos no es perfecta para un caso de uso que requiere puramente sincronización de datos. Sin embargo, esta solución puede aplicarse en casos donde los usuarios de Salesforce necesitan ver y posiblemente interactuar con datos del sistema externo, y los datos no pueden replicarse en Salesforce. Si el sistema ERP o de gestión de pedidos no admite protocolos Odata o GraphQL, el equipo de desarrollo puede utilizar el [Marco de trabajo](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connector_start.htm) del conector Apex para redactar clases Apex que gestionan la comunicación con el sistema externo a través de un protocolo compatible.

**Data 360** Una solución basada en Data 360 es perfecta para casos de uso donde necesitamos datos armonizados de diferentes orígenes en un solo almacén de datos. También se puede utilizar cuando necesitamos replicar datos desde una organización de Salesforce en múltiples organizaciones de Salesforce u otros sistemas externos utilizando Data 360 como un núcleo de datos. Cuando se gana y se actualiza una oportunidad en la organización de origen, los datos de la oportunidad se sincronizarán con Data 360, donde se pueden replicar en otros sistemas incluyendo organizaciones de Salesforce utilizando diferentes mecanismos como acciones, activaciones y API. Del mismo modo, se puede hacer referencia a una oportunidad sin replicar los datos en otras organizaciones de Salesforce utilizando Data Cloud One. Sin embargo, Data Cloud One no admite plataformas que no sean de Salesforce.

### Herramientas de procódigo para integraciones salientes desde Salesforce

<table>
    <thead>
        <tr>
            <th></th>
            <th>Directrices</th>
            <th>Licencia</th>
            <th>Cronología</th>
            <th>Volumen y escala</th>
            <th></th>
            <th>Entrega y mantenimiento</th>
            <th></th>
            <th></th>
            <th>Privacidad y seguridad</th>
            <th></th>
        </tr>
        <tr>
            <th></th>
            <th><strong>Cuándo utilizar</strong></th>
            <th><strong>Licencia adicional</strong></th>
            <th><strong>Sincronizar (Solicitud/Respuesta) o Asíncronizar (Fuego/Olvido)</strong></th>
            <th><strong>Compatibilidad con múltiples objetos</strong></th>
            <th><strong>LDV/masa</strong></th>
            <th><strong>Pruebas e implementación**</strong></th>
            <th><strong>Depuración</strong></th>
            <th><strong>Comportamiento de reintento/gestión de errores integrado</strong></th>
            <th><strong>Puede utilizar con datos cifrados en periodos de inactividad</strong></th>
            <th><strong>Protocolo de autenticación</strong></th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><strong>Apex personalizado</strong></td>
            <td>Cuando necesita más funciones de las disponibles en herramientas de código bajo.</td>
            <td>No se requiere</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td class="guide-table-ok">Sí*</td>
            <td>Múltiples</td>
        </tr>
        <tr>
            <td><strong>Servicios externos</strong></td>
            <td>La integración desde código con API del sistema externas se describe utilizando especificaciones de OpenAPI.</td>
            <td>No se requiere</td>
            <td>Sync</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td>N/A</td>
            <td>Múltiples</td>
        </tr>
        <tr>
            <td><strong>MuleSoft Anypoint</strong></td>
            <td>Cuando necesita una única solución unificada de nivel de compañía para crear, orquestar y gestionar sus integraciones; cuando necesita sustituir una arquitectura de punto a punto heredada; o cuando necesita asistencia de gestión de API.</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td class="guide-table-ok">Sí*</td>
            <td>Múltiples</td>
        </tr>
    </tbody>
</table>

\*La activación Shield Platform Encryption cambia ciertos comportamientos, consulte [Consideraciones generales Shield Platform Encryption](https://help.salesforce.com/articleView?id=sf.security_pe_considerations_general.htm&type=5) para obtener más detalles.

\*\*Pruebas e implementación hace referencia a la capacidad de construir en un entorno inferior e implementar a través de la [API de metadatos](https://developer.salesforce.com/docs/metadata-coverage/), paquetes o conjuntos de cambios en producción.

### Caso de uso: Integración saliente utilizando herramientas de código profesional

> Cuando se ganan oportunidades, se debe crear un pedido para los productos asociados en el sistema ERP o de gestión de pedidos de la compañía.

**Apex personalizado** Puede crear un desencadenador Apex y un controlador o controladores de desencadenador en la Oportunidad que realizan una llamada al sistema ERP o de gestión de pedidos cuando la etapa de la oportunidad cambia a "Ganada". Tenga en cuenta que si realiza llamadas desde un desencadenador o después de realizar una operación DML, debe utilizar un método anotado como futuro o colocable en cola. Una llamada en un desencadenador mantiene la conexión de la base de datos abierta durante el tiempo de vida de la llamada. Todo el código Apex está vinculado por [Apex Governor y API Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_overview.htm), que se revisan de forma continua.

**Servicios externos** Si el sistema ERP externo de la compañía o el sistema de gestión de pedidos se definen a través de una especificación OpenAPI, las llamadas a esos servicios que se realizan en el método futuro o el trabajo colocable en cola podrían simplificarse. Los servicios externos registrados se pueden llamar directamente desde Apex sin necesidad de escribir código de placa de caldera. En el ejemplo, la llamada para crear el pedido puede gestionarse por el servicio externo.

**MuleSoft Anypoint** MuleSoft Anypoint proporciona gestión de API de nivel de compañía. MuleSoft Anypoint puede crear API para permitir el acceso de lectura (y/o escritura) a datos para Salesforce y muchos otros sistemas de negocio. Hay [muchos conectores preintegrados disponibles](https://www.mulesoft.com/platform/cloud-connectors) para simplificar la implementación, y las compañías pueden crear y publicar sus propios conectores también. Estas API se pueden implementar en Anypoint con políticas de seguridad flexibles, que admiten la gestión y la gobernanza centralizadas. No hay restricciones en el volumen de transacciones, siempre que la API tenga el tamaño adecuado para su utilización máxima (medida en vCores).

## Datos de sistemas externos en Salesforce (Integración entrante)

Para integraciones entrantes en Salesforce, puede considerar diferentes tipos de herramientas: código bajo, código pro o híbrido. Las siguientes secciones proporcionan orientación para cada uno de estos tipos de herramientas y ofrecen soluciones de muestra.

- [Herramientas de bajo código para integraciones entrantes](#herramientas-de-código-bajo-para-integraciones-entrantes-en-salesforce)
- [Herramientas híbridas para integraciones entrantes](#herramientas-híbridas-para-integraciones-entrantes-en-salesforce)
- [Herramientas de código profesional para integraciones entrantes](#herramientas-de-procódigo-para-integraciones-entrantes-en-salesforce)

### Herramientas de código bajo para integraciones entrantes en Salesforce

<table>
    <thead>
        <tr>
            <th></th>
            <th>Directrices</th>
            <th>Licencia</th>
            <th>Cronología</th>
            <th>Volumen y escala</th>
            <th></th>
            <th>Entrega y mantenimiento</th>
            <th></th>
            <th></th>
            <th>Privacidad y seguridad</th>
            <th></th>
        </tr>
        <tr>
            <th></th>
            <th>Cuándo utilizar</th>
            <th>Licencia adicional</th>
            <th>Sincronizar (Solicitud/Respuesta) o Asíncronizar (Fuego/Olvido)</th>
            <th>Compatibilidad con múltiples objetos</th>
            <th>LDV/masa</th>
            <th>Pruebas e implementación*</th>
            <th>Depuración</th>
            <th>Comportamiento de reintento/gestión de errores integrado</th>
            <th>Puede utilizar con datos cifrados en periodos de inactividad</th>
            <th>Protocolo de autenticación</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><strong>Heroku Connect</strong></td>
            <td>Cuando desea ampliar sus datos con sincronización bidireccional para activar aplicaciones móviles y otras en Heroku, y desea que los datos también se repliquen en Salesforce.</td>
            <td>Requerido</td>
            <td>Async</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td>Con herramientas de procódigo</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí, a través de Shield Connect</td>
            <td>OAuth</td>
        </tr>
        <tr>
            <td><strong>Procedimiento de integración de OmniStudio</strong></td>
            <td>Cuando necesita importar y transformar datos desde fuentes externas sin interacción del usuario.</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Compatibilidad declarativa</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Credenciales nombradas</td>
        </tr>
        <tr>
            <td><strong>Salesforce Connect / Objetos externos</strong></td>
            <td>Cuando desea que los datos aparezcan en la interfaz de usuario de Salesforce, pero desea que los datos se almacenen en un sistema externo que pueda utilizar protocolos estándar como Odata o GraphQL.</td>
            <td>Requerido</td>
            <td>Sync</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td>N/A</td>
            <td>Múltiples</td>
        </tr>
    </tbody>
</table>

\*Pruebas e implementación hace referencia a la capacidad de construir en un entorno inferior e implementar a través de la [API de metadatos](https://developer.salesforce.com/docs/metadata-coverage/), paquetes o conjuntos de cambios en producción.

### Caso de uso: Integración entrante utilizando herramientas de código bajo

> Un contacto se actualiza en el sistema ERP de la organización. Esta información de contacto debe actualizarse en Salesforce.

**Heroku Connect** Heroku Connect se utiliza habitualmente para mantener una base de datos Postgres de Heroku y Salesforce sincronizadas. A menos que el sistema ERP utilice Postgres de Heroku como su almacén de transacciones, este caso de uso no es posible. Si utiliza Postgres de Heroku, los cambios realizados en las tablas Postgres se pueden sincronizar con objetos en Salesforce utilizando Heroku Connect.

**Procedimiento de integración** de OmniStudio Después de que el sistema ERP actualice el registro de contacto, se puede llamar a un procedimiento de integración de OmniStudio con una acción de carga de asignador de datos y una acción de respuesta a través de la API de REST generada por el asignador de datos. En primer lugar, una acción Carga de asignador de datos envía una carga JSON o XML, que se utiliza para alterar los registros de contacto basándose en un campo Id. externo o a través de una [Clave de inserción](https://trailhead.salesforce.com/content/learn/modules/omnistudio-data-tools-and-internal-data/build-an-integration-procedure-with-conditional-dataraptor-loads?trail_id=build-guided-experiences-with-omnistudio). Si una respuesta sencilla en JSON es todo lo que se espera, una Acción de respuesta puede enviar cualquier información relevante desde las acciones anteriores para indicar éxito o fallo. Si el sistema ERP espera una respuesta específica, se puede utilizar una transformación de asignador de datos o una acción de extracción para generar una respuesta JSON o XML con funciones adicionales para incluir declarativamente datos que se generaron en desencadenadores por la actualización de registro de contacto. El principal reto con este escenario es la concurrencia: Múltiples llamadas para actualizar el mismo registro de contacto de forma simultánea provocarán problemas ya que la API existe directamente en Salesforce.

**Salesforce Connect / Objetos externos** Salesforce Connect y los objetos externos no se recomiendan para este caso de uso, porque el escenario requiere específicamente la replicación de datos en Salesforce. Si tiene una integración Salesforce Connect preexistente construida en el sistema ERP, puede configurar el conector Odata 4.0 para admitir Captura de datos de cambios externos si el sistema ERP puede admitir Captura de datos de cambios. Además, debe configurar en Salesforce para suscribirse a la transmisión de cambios desde el sistema ERP, utilizando la API Pub/Sub.

### Herramientas híbridas para integraciones entrantes en Salesforce

<table>
    <thead>
        <tr>
            <th></th>
            <th>Directrices</th>
            <th>Licencia</th>
            <th>Cronología</th>
            <th>Volumen y escala</th>
            <th></th>
            <th>Entrega y mantenimiento</th>
            <th></th>
            <th></th>
            <th>Privacidad y seguridad</th>
            <th></th>
        </tr>
        <tr>
            <th></th>
            <th>Cuándo utilizar</th>
            <th>Licencia adicional</th>
            <th>Sincronizar (Solicitud/Respuesta) o Asíncronizar (Fuego/Olvido)</th>
            <th>Compatibilidad con múltiples objetos</th>
            <th>LDV/masa</th>
            <th>Pruebas e implementación**</th>
            <th>Depuración</th>
            <th>Comportamiento de reintento/gestión de errores integrado</th>
            <th>Puede utilizar con datos cifrados en periodos de inactividad</th>
            <th>Protocolo de autenticación</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><strong>Eventos de plataforma</strong></td>
            <td>Cuando necesita una carga estructurada definida personalizada para cambios casi en tiempo real en Salesforce o un sistema externo.</td>
            <td>No requerido*</td>
            <td>Async</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>OAuth</td>
        </tr>
        <tr>
            <td><strong>Salesforce Connect / Objetos externos (con adaptadores Apex personalizados)</strong></td>
            <td>Cuando necesita que los datos aparezcan en la interfaz de usuario de Salesforce, pero desea que los datos se almacenen en un sistema externo que no puede utilizar protocolos Odata 2.0/4.0.</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td>N/A</td>
            <td>Múltiples</td>
        </tr>
        <tr>
            <td><strong>Data 360</strong></td>
            <td>Cuando desea datos armonizados desde diferentes orígenes en un solo establecimiento de datos, o desea replicar sus datos desde otras organizaciones de Salesforce o en otros sistemas externos. Data 360 también admite la virtualización para algunas plataformas.</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Múltiples</td>
        </tr>
    </tbody>
</table>

\*Se requiere [un complemento](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm) para casos de uso de gran volumen.

\*\*Pruebas e implementación hace referencia a la capacidad de construir en un entorno inferior e implementar a través de la [API de metadatos](https://developer.salesforce.com/docs/metadata-coverage/), paquetes o conjuntos de cambios en producción.

### Caso de uso: Integración entrante utilizando herramientas híbridas

> Un contacto se actualiza en el sistema ERP de la organización. Esta información de contacto debe actualizarse en Salesforce.

**Eventos de plataforma** El código personalizado en un sistema externo publica un Evento de plataforma cuando se actualiza el registro de contacto en el sistema ERP. Un desencadenador, Proceso o Flujo en Salesforce puede suscribirse al evento de plataforma y actualizar los objetos de Salesforce correspondientes cuando se procesa un evento. El Evento de plataforma puede funcionar simplemente como una señal de que se produjo un cambio en el sistema ERP del cliente sin incluir ningún dato, o puede contener los datos reales necesarios para actualizar el objeto de Salesforce.

**Salesforce Connect / Objetos externos (con adaptadores Apex personalizados)** Esta solución no es aplicable en un caso de uso que requiere replicación de datos. Esta solución es aplicable si necesita que los usuarios de Salesforce vean información de un sistema externo que no debe o no puede replicarse en Salesforce, y el sistema externo no puede admitir protocolos estándar como Odata o GraphQL. Consulte Caso de [uso: Integración saliente utilizando herramientas](#caso-de-uso-integración-saliente-utilizando-herramientas-híbridas) híbridas para un caso de uso de ejemplo para un adaptador personalizado Apex.

**Datos 360** Cuando se actualiza un contacto en sistemas externos como ERP, las actualizaciones de contacto se pueden sincronizar con Data 360 utilizando conectores listos para su uso o utilizando API y herramientas de procódigo como MuleSoft. También se puede hacer referencia al contacto en Data 360 utilizando un mecanismo de copia cero (disponible con algunas plataformas). Una vez que los datos están disponibles en Data 360, se pueden utilizar diferentes mecanismos de integración de uso inmediato para sincronizar los datos con otras organizaciones de Salesforce. Se puede acceder a los datos por referencia utilizando Data Cloud One. Los datos también se pueden replicar utilizando activaciones y otras API utilizando conectores listos para su uso o con la ayuda de herramientas de procódigo como MuleSoft Anypoint Platform.

### Herramientas de procódigo para integraciones entrantes en Salesforce

<table>
    <thead>
        <tr>
            <th></th>
            <th>Directrices</th>
            <th>Licencia</th>
            <th>Cronología</th>
            <th>Volumen y escala</th>
            <th></th>
            <th>Entrega y mantenimiento</th>
            <th></th>
            <th></th>
            <th>Privacidad y seguridad</th>
            <th></th>
        </tr>
        <tr>
            <th></th>
            <th>Cuándo utilizar</th>
            <th>Licencia adicional</th>
            <th>Sincronizar (Solicitud/Respuesta) o Asíncronizar (Fuego/Olvido)</th>
            <th>Compatibilidad con múltiples objetos</th>
            <th>LDV/masa</th>
            <th>Pruebas e implementación****</th>
            <th>Depuración</th>
            <th>Comportamiento de reintento/gestión de errores integrado</th>
            <th>Puede utilizar con datos cifrados en periodos de inactividad</th>
            <th>Protocolo de autenticación</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><strong>Servicios web REST y SOAP de Apex personalizados</strong></td>
            <td>Cuando necesita más funciones que las proporcionadas por los extremos de API nativos como procesamiento de objetos cruzados u otra lógica compleja.</td>
            <td>No se requiere</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td class="guide-table-ok">Sí***</td>
            <td>Múltiples</td>
        </tr>
        <tr>
            <td><strong>MuleSoft Anypoint</strong></td>
            <td>Cuando necesita una única solución unificada de nivel de compañía para crear, orquestar y gestionar sus integraciones; cuando necesita sustituir una arquitectura de punto a punto heredada; o cuando necesita asistencia de gestión de API.</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td class="guide-table-ok">Sí***</td>
            <td>Múltiples</td>
        </tr>
        <tr>
            <td><strong>API nativas de Salesforce</strong></td>
            <td>Cuando necesita más control o tiene un conjunto de habilidades de procódigo para crear integraciones a través de API de REST, API de SOAP, API masiva o API de GraphQL o gRPC.</td>
            <td>No requerido*</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí*****</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td class="guide-table-ok">Sí**</td>
            <td class="guide-table-ok">Sí***</td>
            <td>Múltiples</td>
        </tr>
    </tbody>
</table>

\*Se aplican [límites y asignaciones](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm) de solicitudes de API.

\*\*Las API masivas tienen aspectos de comportamiento de reintento y un número de API ofrecen protección _contra reversiones_ a través de la configuración allOrNone (por ejemplo, consulte [Parámetros allOrNone en solicitudes compuestas y de recopilaciones](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_allornone.htm))

\*\*\*Activar Shield Platform Encryption cambia ciertos comportamientos, consulte [Consideraciones generales Shield Platform Encryption](https://help.salesforce.com/articleView?id=sf.security_pe_considerations_general.htm&type=5) para obtener más detalles.

\*\*\*\*Pruebas e implementación hace referencia a la capacidad de construir en un entorno inferior e implementar a través de la [API de metadatos](https://developer.salesforce.com/docs/metadata-coverage/), paquetes o conjuntos de cambios en producción.

\*\*\*\*\*Las API compuestas tienen compatibilidad con múltiples objetos.

### Caso de uso: Integración entrante utilizando herramientas de código profesional

> Un contacto se actualiza en el sistema ERP de la organización. Esta información de contacto debe actualizarse en Salesforce.

**Servicios web Apex REST y SOAP** personalizados Puede crear un servicio web utilizando código Apex que podría realizar operaciones CRUD (crear, leer, actualizar, eliminar) en el objeto Contacto. Este servicio se invocará a través de SOAP o REST desde el sistema externo (el sistema ERP).

**MuleSoft Anypoint** La intención de MuleSoft Anypoint es proporcionar gestión de API de nivel de compañía. MuleSoft Anypoint ofrece un [gran conjunto de conectores preintegrados](https://www.mulesoft.com/platform/cloud-connectors) que puede utilizar para integrar con muchos sistemas ERP incluyendo SAP, Oracle EBS, Oracle ERP y NetSuite. Puede crear un flujo para escuchar eventos en estos sistemas ERP (en este caso, cuando se crea un nuevo contacto). Cuando se inicia el flujo, utiliza el conector de Salesforce para crear un nuevo registro Contacto (o actualizar uno si el contacto ya existe). Además, es posible integrar con otros sistemas si la transacción de replicación implica distribuir el contacto en otros sistemas. Si es necesario, puede utilizar el lenguaje de asignación y transformación (DataWeave) para realizar cálculos y lógica compleja como flujos de información entre múltiples sistemas dispares. La autenticación en estos sistemas se puede realizar a través de muchos mecanismos de autenticación diferentes como Autenticación básica y OAuth, entre otros. No hay restricciones en el volumen de transacciones siempre que el flujo tenga el tamaño adecuado para su utilización máxima (medida en vCores).

**API nativas de Salesforce** Cuando (o inmediatamente después) se completa la transacción de actualización en el sistema ERP, puede realizar una operación de alteración en el objeto Contacto a través de la API de SOAP o realizar un [PARCHE](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_update_fields.htm) en la API de REST de sObjects de Contacto en la organización de Salesforce.

## Integraciones de Salesforce a Salesforce

El producto Salesforce to Salesforce alcanzó su fin de vida útil. Salesforce to Salesforce facilitó a los socios que trabajan juntos la tarea de vender y dar asistencia a clientes conjuntos, pero Salesforce invertirá en aportar más innovación a otras herramientas. En adelante, se recomiendan los siguientes enfoques para compartir datos entre organizaciones de Salesforce.

### Herramientas para la integración de datos entre organizaciones de Salesforce

<table>
    <thead>
        <tr>
            <th></th>
            <th>Directrices</th>
            <th>Costo</th>
            <th>Cronología</th>
            <th>Volumen y escala</th>
            <th></th>
            <th></th>
            <th>Entrega y mantenimiento</th>
            <th></th>
            <th>Privacidad y seguridad</th>
            <th></th>
            <th>Herramientas para implementar</th>
        </tr>
        <tr>
            <th></th>
            <th><strong>Cuándo utilizar</strong></th>
            <th><strong>Licencia adicional</strong></th>
            <th><strong>Sincronizar (Solicitud/Respuesta) o Asíncronizar (Fuego/Olvido)</strong></th>
            <th><strong>Compatibilidad con múltiples objetos</strong></th>
            <th><strong>LDV/masa</strong></th>
            <th><strong>Pruebas e implementación*</strong></th>
            <th><strong>Depuración</strong></th>
            <th><strong>Comportamiento de reintento/gestión de errores integrado</strong></th>
            <th><strong>Puede utilizar con datos cifrados en periodos de inactividad</strong></th>
            <th><strong>Protocolo de autenticación</strong></th>
            <th><strong>Código bajo → Código profesional</strong></th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><strong>Heroku Connect</strong></td>
            <td>Cuando desea ampliar sus datos con sincronización bidireccional entre organizaciones de Salesforce y también activar el acceso a los datos desde aplicaciones móviles y otras que se ejecutan en Heroku</td>
            <td>Requerido</td>
            <td>Async</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>No</td>
            <td>Con herramientas de procódigo</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí, a través de Shield Connect</td>
            <td>OAuth</td>
            <td>Código bajo</td>
        </tr>
        <tr>
            <td><strong>MuleSoft Anypoint</strong></td>
            <td>Cuando necesita una única solución unificada de nivel de compañía para crear, orquestar y gestionar sus integraciones; cuando necesita sustituir una arquitectura de punto a punto heredada; o cuando necesita asistencia de gestión de API</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td class="guide-table-ok">Sí**</td>
            <td>Múltiples</td>
            <td>Código Pro</td>
        </tr>
        <tr>
            <td><strong>API nativas de Salesforce</strong></td>
            <td>Cuando Salesforce o Heroku Connect no son una opción o necesita un procesamiento más complejo</td>
            <td>No se requiere</td>
            <td>Ambos</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>No</td>
            <td class="guide-table-ok">Sí**</td>
            <td>Múltiples</td>
            <td>Código Pro</td>
        </tr>
        <tr>
            <td><strong>Captura de datos</strong></td>
            <td>Cuando necesita publicar cambios a nivel de registro realizados en Salesforce en un sistema externo y no necesita una carga personalizada.</td>
            <td>Requerido</td>
            <td>Async</td>
            <td>No</td>
            <td>No</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>OAuth</td>
            <td></td>
        </tr>
        <tr>
            <td><strong>Salesforce Connect con adaptador entre organizaciones</strong></td>
            <td>Cuando desea que los usuarios en una organización vean o modifiquen registros en una organización diferente sin replicación de datos</td>
            <td>Requerido</td>
            <td>Async</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td>N/A</td>
            <td>N/A</td>
            <td>Múltiples</td>
            <td>Código bajo</td>
        </tr>
        <tr>
            <td><strong>Data 360</strong></td>
            <td>Cuando desea que los usuarios de una organización vean o modifiquen registros en una organización diferente con datos replicados en Data 360.</td>
            <td>Requerido</td>
            <td>Ambos</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Con herramientas de procódigo</td>
            <td class="guide-table-ok">Sí</td>
            <td class="guide-table-ok">Sí</td>
            <td>Múltiples</td>
            <td>Híbrido</td>
        </tr>
    </tbody>
</table>

\*Pruebas e implementación hace referencia a la capacidad de construir en un entorno inferior e implementar a través de la [API de metadatos](https://developer.salesforce.com/docs/metadata-coverage/), paquetes o conjuntos de cambios en producción

\*\*La activación Shield Platform Encryption cambia ciertos comportamientos, consulte [Consideraciones generales Shield Platform Encryption](https://help.salesforce.com/articleView?id=sf.security_pe_considerations_general.htm&type=5) para obtener más detalles.

Los eventos de _plataforma no son óptimos para integrar datos desde una organización de Salesforce a otra, porque no pueden “escuchar” entre organizaciones para el mismo evento. Apex personalizado tampoco es un enfoque recomendado para este tipo de integración._

### Caso de uso: Conexión de múltiples organizaciones de Salesforce

> Una gran empresa opera entre múltiples unidades de negocio (BU). Cada BU tiene su propia organización de Salesforce. Un único cliente trata con múltiples unidades de negocio de la compañía y, por lo tanto, tiene datos de cuentas y oportunidades en múltiples organizaciones. La compañía necesita acceder a una vista agregada de todos los datos de Cuenta y Oportunidad entre todas las unidades de negocio en una sola organización.

_Nota: Todas las soluciones a continuación están diseñadas para la menor cantidad de replicación de datos, de acuerdo con la [Conclusión #1](#comida-para-llevar)._

Los datos de cuentas y oportunidades de **Data 360** de diferentes organizaciones de Salesforce se pueden ingresar en Data 360 utilizando conectores de Salesforce listos para su uso. También se pueden agregar y armonizar (si es necesario). Una vez agregados los datos en Data 360, se puede acceder a ellos en otras organizaciones de Salesforce utilizando Data Cloud One sin replicación de datos.

**Heroku Connect** Para la organización individual de cada unidad de negocio, puede utilizar Heroku Connect para sincronizar cambios desde Salesforce en una única base de datos Postgres de Heroku. En este escenario, la sincronización bidireccional no está activada, solo la sincronización desde Salesforce a Postgres. A continuación, en Heroku Connect, puede activar el proveedor de Odata y seleccionar las tablas que desea exponer como objetos externos en la organización de Salesforce donde desea una vista agregada. Desde Salesforce, define una fuente de datos externa que apunta al proveedor de Odata en Heroku.

**MuleSoft Anypoint** MuleSoft Anypoint proporciona gestión de API de nivel de compañía. Se puede configurar una API de MuleSoft Anypoint de modo que lea información de múltiples organizaciones de Salesforce relacionadas utilizando el conector de Salesforce con múltiples conexiones con las organizaciones. El flujo de MuleSoft puede consultar las diferentes organizaciones de Salesforce y devolver una estructura específica mejorada o enriquecida con otra información externa si es necesario. Cuando se invoca la API, realizará todas las llamadas de organización de Salesforce apropiadas (en este ejemplo consultando información de Cuenta y Oportunidad) de modo que los datos puedan procesarse por el consumidor (probablemente una interfaz de usuario). La autenticación en estos sistemas se puede realizar a través de una variedad de mecanismos de autenticación incluyendo autenticación básica y OAuth. No hay restricciones en el volumen de transacciones, siempre que el flujo se haya dimensionado correctamente para su utilización máxima (medida en vCores o Núcleos).

Las operaciones de consulta de las **API nativas de Salesforce** se pueden enviar a cada una de las organizaciones de interés, especialmente a través de la API masiva de Salesforce 2.0, que es adecuada para extraer miles de registros de forma eficiente. Puede recuperar los resultados de la consulta de cada organización individualmente y agregarlos con una aplicación personalizada o middleware por requisitos de cliente.

**Salesforce Connect con adaptador entre organizaciones** El adaptador entre organizaciones Salesforce Connect no encaja bien en este escenario, ya que las cuentas u oportunidades de organizaciones remotas aparecerán todas en la organización central como objetos _diferentes_. Por ejemplo, no hay forma de agregar un total general para los Importes de todas las Oportunidades entre todas las organizaciones.

**Escenario de actualizaciones selectivas entre organizaciones:** Un vendedor que utilice la organización A de Salesforce debe ver y actualizar los datos del caso desde la organización B de Salesforce y agregar comentarios de casos al caso principal en la organización B de Salesforce mientras trabaja en la organización A. Los datos no deben replicarse en la organización A.

**Heroku Connect** Puede utilizar el mismo enfoque descrito en el _Escenario de agregación_ de datos anterior. Sin embargo, debe activar CRUD en el objeto externo a través del conector Odata y redactar los cambios de vuelta en Postgres de Heroku.

**MuleSoft Anypoint** MuleSoft Anypoint proporciona gestión de API de nivel de compañía. Puede utilizar el mismo enfoque descrito en el _Escenario de agregación_ de datos anterior.

Las **API nativas de Salesforce** utilizan credenciales nombradas e invocan las API nativas de Salesforce para leer y actualizar datos en la organización de Salesforce relacionada. Un componente debe estar diseñado para mostrar los datos.

**Salesforce Connect con adaptador entre organizaciones** La capacidad de ver datos en un objeto externo (así como modificar los datos si tiene CRUD activado en el objeto externo) se admite a través del [adaptador entre organizaciones](https://help.salesforce.com/articleView?id=sf.xorg_adapter_about.htm&type=5) de Salesforce. Las relaciones también son compatibles entre objetos externos de modo que puede vincular al caso principal en el objeto externo. Sin embargo, la creación de relaciones es un proceso manual hoy en día en el que convierte un tipo de datos existente en un tipo de datos de relación. Además, las optimizaciones realizadas en Service Cloud para trabajar con Casos de forma más efectiva no se transmiten en cascada a la organización remota. Salesforce recomienda encarecidamente probar el adaptador entre organizaciones y evaluar las ventajas de trabajar con objetos externos frente a objetos estándar para su caso de uso.

**Sincronización de datos entre organizaciones**: Cuando se actualiza una cuenta para un cliente en una de las organizaciones de Salesforce de la unidad de negocio de la organización, los otros objetos Cuenta de la organización de Salesforce deben actualizarse para mantener la información de cuenta coherente.

**Data 360** Data 360 se puede utilizar para la replicación de datos desde una organización a otra organización de Salesforce. Los datos de cuentas de una organización de Salesforce se pueden ingresar en Data 360 utilizando conectores de Salesforce listos para su uso. Podemos utilizar mecanismos de activación de datos como activación por lotes, acciones de datos casi en tiempo real o activaciones basadas en API también para mover los datos de Data 360 a la organización de Salesforce.

**Heroku Connect** Puede utilizar el mismo enfoque descrito en el _Escenario de agregación_ de datos anterior. Sin embargo, debe activar la sincronización bidireccional y ya no necesita activar Salesforce Connect ya que la sincronización bidireccional mantendrá todas las organizaciones al día cuando se realicen cambios en la tabla Postgres.

**MuleSoft Anypoint** MuleSoft Anypoint proporciona gestión de API de nivel de compañía. Puede [configurar una aplicación](https://docs.mulesoft.com/design-center/about-designing-a-mule-application) Mule con Flow Designer en MuleSoft Anypoint para escuchar eventos de objetos estándar y personalizados para iniciar un flujo iniciado automáticamente en Salesforce. Cuando se desencadena la aplicación Mule, puede invocar el conector Anypoint para Salesforce para comunicarse con cualquier número de organizaciones de Salesforce. En este caso de uso, cuando se actualiza un registro Cuenta en una organización de Salesforce, la aplicación Mule puede actualizar registros Cuenta en las organizaciones de Salesforce relacionadas. Cada organización de Salesforce relacionada tendría un paso de actualización exclusivo integrado en el flujo de aplicación general en MuleSoft. La autenticación en estos sistemas se puede realizar a través de varios mecanismos de autenticación, incluyendo autenticación básica y OAuth. No hay restricciones en el volumen de transacciones siempre que el flujo se haya dimensionado correctamente para su utilización máxima (medida en vCores o Núcleos).

**API nativas de Salesforce** La [API de replicación](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_guidelines_datareplication.htm) (operaciones getUpdated, getDeleted) podría utilizarse para sincronizar datos entre organizaciones, pero no se recomienda este enfoque.

**Salesforce Connect con adaptador entre organizaciones** Puede utilizar flujos desencadenados por registros y objetos externos para mantener algunos datos sincronizados entre organizaciones de Salesforce. Por ejemplo, la actualización de un registro de cuenta en la Organización A desencadena un flujo que luego actualiza el registro coincidente en el objeto externo Cuenta, que escribe esas actualizaciones en el registro de cuenta en la Organización B. Esto requiere el uso adecuado de la semántica de flujos para evitar [transacciones DML mezcladas](https://help.salesforce.com/articleView?id=000328873&type=1&mode=1). Además, tenga en cuenta que las reglas de validación y los flujos en la organización B se desencadenarán del mismo modo que cuando se realicen cambios por nuestras API de REST/SOAP.

## Observaciones finales

Tenga en cuenta esta guía y remítase a ella cuando planifique una nueva integración de datos que implique Salesforce. Siempre es una buena idea comprender el alcance completo de las opciones disponibles para usted y cómo pueden ajustarse a su caso de uso específico.

### Dinos lo que piensas

Ayúdenos a asegurarse de que estamos publicando lo más relevante para usted. [Realice nuestra encuesta](https://sfdc.co/J0cWb) para proporcionar comentarios sobre este contenido e indicarnos qué le gustaría ver a continuación.
