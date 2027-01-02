---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab7236ad2ffb0949329ac89cc3af9d15542232d3a1ab15ddaa81353d47e4c8f1
title: Crear flujos de Tableau Prep con Tableau Agent
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_einstein.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 665d345f670c079391aabc5bbef91473d24ee9739441468d2146493885a7437f
description: Build Tableau Prep flows using Tableau Agent generative AI.
---
[Saltar al contenido principal](#main-content)

# Crear flujos de Tableau Prep con Tableau Agent

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

_Compatible con Tableau Prep Builder y Creación web de Tableau Prep en Tableau Cloud 2025.2 y posteriores, y Tableau Server 2025.3 y versiones posteriores._

Tableau Agent en Tableau Prep es una funcionalidad de IA generativa que puede ayudarle a limpiar y transformar sus datos.En versiones anteriores, podía usar Tableau Agent para crear campos calculados a medida que construía su flujo.A partir de la versión 2025.2, puede usar Tableau Agent para limpiar sus datos y construir su flujo, así como obtener ayuda para crear campos calculados.Esta funcionalidad está disponible en Tableau Prep Builder y Creación web de Tableau Prep en Tableau Cloud y Tableau Server (versión 2025.3 o posteriores).

Para usar Tableau Agent, simplemente describa lo que desea hacer usando un lenguaje natural como “Divida el campo Detalles del vuelo en campos separados para vuelo, fecha, clase y precio” o “Cambie los valores del campo de fecha de pedido a mes”.Tableau Agent devuelve un resumen sobre cómo realizar su tarea y un conjunto sugerido de pasos que puede aplicar a su flujo, incluso crear cálculos si es necesario.

![Tableau Agent en Tableau Prep mostrando un plan para limpiar datos en un flujo.](/tableau/current/es-es/prep/es-es/Img/prep_en_plan_superstore.png)

Como la persona al mando, puede revisar los pasos sugeridos y aplicar cada uno individualmente o aplicar todos los pasos del plan.Tableau Agent realiza los pasos por usted, creando su flujo y agregando los cambios al panel Cambios.Puede interactuar manualmente con cualquier cambio que realice Tableau Agent, como editar un cálculo o usar Deshacer o Rehacer, para que siempre tenga el control de su flujo.

![Tableau Agent en Tableau Prep que muestra los pasos aplicados y los cambios.](/tableau/current/es-es/prep/es-es/Img/prep_en_plan_superstore_applied.png)

Tableau Agent puede realizar una sola acción, por ejemplo, crear un campo calculado, o acciones más complejas que requieren varios pasos.Dependiendo de las acciones que se necesiten para completar la tarea, Tableau Agent le mostrará la acción única que puede revisar y aplicar, o devolverá un plan cuando se requieran acciones más complejas y varios pasos.Tableau Agent tiene un máximo de 10 pasos.Si la acción requiere más de 10 pasos para completarse, divida su solicitud en varias preguntas.

Tableau Agent admite inglés (en\_US) y un subconjunto de otros idiomas.Al utilizar Tableau Agent en Tableau Cloud o Tableau Server (versión 2025.3 o posterior), el lenguaje utilizado en la respuesta de IA generativa se basa en el Idioma establecido en Configuración de mi cuenta.Si la Configuración de mi cuenta aparece como No especificado, se utilizará la configuración de idioma del navegador.

Al utilizar Tableau Agent en Tableau Desktop y Tableau Prep Builder, el idioma utilizado en la respuesta de IA generativa se basa en el idioma seleccionado en el menú Ayuda > Seleccionar idioma.Para obtener más información sobre los idiomas admitidos, consulte [Idiomas y configuraciones regionales compatibles con IA en Tableau](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm#supported_language).

## Tableau Agente y confianza

Tableau Agent en Tableau Cloud se basa en la [capa de confianza de Einstein](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust_layer.htm) y hereda todas sus capacidades de seguridad, gobernanza y confianza.A medida que interactúa con Tableau Agent, ni sus datos ni sus conversaciones que se envían al modelo de lenguaje grande (LLM) se guardan en el LLM y nunca se utilizan datos del cliente para entrenar el modelo.Cuando realiza una solicitud en Tableau Prep, la solicitud se envía a una plantilla de solicitud creada por Tableau.La plantilla de solicitud solicita al LLM que cree un plan o conjunto de pasos para realizar su tarea, de modo que pueda revisar los pasos sugeridos que Tableau Agent devuelve antes de aplicarlos a su flujo.

Tableau Agent solo funciona con las fuentes de datos a las que está conectado su flujo y, en el caso de Tableau Prep, solo se envían al símbolo del sistema y al LLM los datos de la tabla para el paso seleccionado, no todos los datos del flujo.

Tableau Agent no conoce ninguna otra fuente de datos de Tableau, por lo que no puede sugerir contenido relevante, responder preguntas sobre linaje de datos ni responder preguntas de conocimiento general.Se respetan las directivas definidas por el usuario para la seguridad a nivel de filas y columnas.Los datos a los que un usuario tiene acceso mientras utiliza Tableau Agent se ajustan a cualquier directiva de seguridad a nivel de fila o columna que tenga implementada.

Cuando abra por primera vez Tableau Agent, indexará sus datos para comprender el contexto.Esto ayuda a Tableau Agent a devolver resultados relevantes según sus preguntas y su fuente de datos.La información que indexa incluye nombres de columnas y tipos de datos, y 5 filas de muestra de la tabla a la que se hace referencia en el paso de flujo.

La Capa de confianza de Einstein se puede utilizar para enmascarar información de identificación personal (PII) antes de enviarla al LLM usando el enmascaramiento de datos basado en patrones.Mediante el uso de técnicas de aprendizaje automático y coincidencia de patrones, la información de identificación personal (PII) en las solicitudes se reemplaza con tokens genéricos y luego se desenmascara con valores originales en la respuesta.Para obtener más información sobre cómo configurar el enmascaramiento de datos, consulte [Seleccionar qué datos desea enmascarar](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) en la ayuda de Salesforce.Para una capa adicional de protección, la Capa de confianza de Einstein garantiza que después de que el LLM procesa la solicitud y la respuesta, este olvida tanto la solicitud como la respuesta.

Si utiliza Tableau Agent en Tableau Server (versión 2025.3 y posteriores), no utiliza la Capa de confianza de Einstein.En su lugar, se conecta directamente a su proveedor de modelos grandes de lenguaje.Para obtener más información, consulte [IA en Tableau y confianza](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm).

## Consideraciones sobre la facturación de Tableau Agent

**Nota**: A partir de octubre de 2025, IA en Tableau ya no consume créditos de Einstein Request por el uso de la IA.Otros servicios, como los servicios de Data 360, aún pueden consumir otros tipos de créditos.Los créditos de Data 360 incluyen créditos de Data Service y créditos Flex.El tipo y la cantidad de créditos consumidos varían según el modelo de crédito que haya elegido para su organización de Salesforce.Para obtener más información, consulte [Preguntas frecuentes sobre actualizaciones de tarjetas de tasas de créditos de Einstein Request y Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) y [Consideraciones sobre las facturas de auditoría y comentarios](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) en el Centro de ayuda de Salesforce.

Cuando utiliza las funcionalidades de IA generativa al conectarse a Tableau Cloud, puede consumir créditos de Data 360 si utiliza la funcionalidad de recopilación y almacenamiento de datos de Einstein (también conocida como Pista de auditoría) como parte de la configuración de IA en Tableau.Para obtener más información, consulte [Uso de IA en Tableau](https://help.tableau.com/current/tableau/es-es/tableau_gai_usage.htm).

Puede ver el consumo de créditos en su organización de Salesforce mediante dashboards prediseñados y Digital Wallet, o conectarse a sus datos de Data 360 desde Tableau y crear visualizaciones utilizando los datos de las tablas de Digital Wallet. Para obtener más información, consulte [Ver consumo de créditos](https://help.tableau.com/current/tableau/es-es/tableau_gai_usage_view.htm).

## Acciones admitidas de Tableau Agent para Tableau Prep

Tableau Agent aún no tiene acceso a todas las funcionalidades de Tableau Prep, pero aún puede interactuar con su flujo para realizar estas acciones manualmente.Por ejemplo, Tableau Agent actualmente solo puede crear un flujo de forma lineal.Si necesita ramificar el flujo, deberá hacerlo manualmente.

A continuación se muestra la lista de acciones de transformación que Tableau Agent puede admitir actualmente.Para obtener información sobre las limitaciones de Tableau Agent, consulte [Limitaciones de Tableau Agent para Tableau Prep](#Tableau), más adelante en este tema.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><th>Acción de transformación</th><th>Compatible con Tableau Agent</th></tr><tr><td><p><a href="https://help.tableau.com/current/prep/es-es/prep_explore.htm" class="xref">Examinar datos</a></p></td><td><ul><li><p>Filtrar datos</p><ul><li><p>Crear cálculos de filtros (como parte de un plan de flujo)</p></li><li><p>Filtrar valores NULL</p></li><li><p>Filtrar valores por rango de fecha y hora</p></li><li><p>Filtrar valores por filtro de fecha relativa</p></li></ul></li><li><p>Eliminar campos</p></li><li><p>Cambiar tipos de datos</p></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/es-es/prep_clean.htm" class="xref">Limpiar datos y darles forma</a></td><td><ul><li><p>Operaciones de limpieza rápidas</p><ul><li><p>Convertir a mayúsculas</p></li><li><p>Convertir a minúsculas</p></li><li><p>Convertir en título</p></li><li><p>Eliminar todos los espacios</p></li><li><p>Eliminar los espacios adicionales</p></li><li><p>Eliminar letras</p></li><li><p>Eliminar números</p></li><li><p>Eliminar todos los signos de puntuación</p></li><li><p>Quitar espacios</p></li></ul></li><li><p>Crear cálculos (individualmente o como parte de un plan de flujo)</p></li><li><p>Cambiar el nombre de campos</p></li><li><p>Convertir formato de fecha</p></li><li><p>Dividir valores</p></li><li><p>Identificar filas duplicadas</p></li><li><p>Rellenar huecos en datos secuenciales</p><ul><li><p>Crear el paso <span class="uicontrol">Nuevas filas</span> para generar las filas que faltan y establecer opciones de configuración</p></li></ul></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/es-es/prep_pivot.htm" class="xref">Tablas dinámicas de datos</a></td><td><ul><li><p>Crear tablas dinámicas para convertir columnas en filas</p></li><li><p>Crear tablas dinámicas para convertir filas en columnas</p></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/es-es/prep_combine.htm" class="xref">Agregación y unión de filas o columnas de datos</a></td><td><ul><li><p>Crear pasos de agregación</p></li><li><p>Agregar y agrupar valores como parte del paso de agregación</p></li></ul></td></tr></tbody></table>

## Introducción a Tableau Agent

Tableau Agent está disponible a través de un panel de conversación en el entorno de creación web de un sitio de Tableau Cloud o Tableau Server (a partir de la versión 2025.3) o en Tableau Prep Builder cuando inicia sesión en un sitio de Tableau Cloud o Server configurado para habilitar Tableau Agent.

Para acceder a Tableau Agent:

- **Tableau Cloud**: Inicie sesión en un sitio de Tableau Cloud con Tableau+ y una conexión a una organización de Salesforce con IA generativa de Einstein configurada para utilizar las Tableau Agent en Tableau Prep.También debe tener permisos para acceder a Tableau Agent.Para obtener más información, consulte [Activar IA en Tableau para su sitio](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm).
    
    - Si no tiene Tableau pero desea probar Tableau Agent, puede [inscribirse](https://www.tableau.com/es-es/products/trial) para una prueba gratuita de Tableau Cloud que ahora incluye las funcionalidades de Tableau Agent.
- **Tableau Server** (versión 2025.3 y posteriores): inicie sesión en un sitio de Tableau Server con IA en Tableau configurado y activado para Tableau Prep.Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).
    
    **Nota**: A partir de la versión 2026.3, si Tableau Server se conecta a un proveedor de LLM a través de una puerta de enlace personalizada y utiliza autenticación OAuth, primero deberá abrir un libro de trabajo de Tableau en la web donde Tableau Agent esté activado, iniciar Tableau Agent y seguir las indicaciones para iniciar sesión en su puerta de enlace de LLM.A continuación, puede volver a Tableau Prep para usar Tableau Agent.
- **Tableau Prep Builder**: inicie sesión en un sitio de Tableau Cloud con Tableau+ o en un sitio de Tableau Server.IA en Tableau también debe estar activado para Tableau Prep.

Tableau Agent no puede conectarse a sus fuentes de datos, incorporar más datos por usted, optimizar el muestreo ni crear pasos de entrada.Así que comience conectándose a sus datos y llevando las tablas con las que desea trabajar al lienzo de flujo.

### Probar Tableau Agent en Tableau Prep gratis

_Compatible con Tableau Prep Builder y Creación web de Tableau Prep en Tableau Cloud 2026.3.1 y posteriores._

Si no tiene Tableau+, pero cuenta con un sitio de Tableau Cloud existente, puede probar Tableau Agent en Tableau Prep gratis.Probar IA es una prueba gratuita de 60 días que le permite explorar la creación de flujos y la transformación de sus datos en Tableau Cloud utilizando las mismas funcionalidades disponibles para los usuarios que no están en periodo de prueba descritas en este tema.

De forma predeterminada, Tableau Agent en Tableau Prep está disponible para todos los usuarios de su sitio.Si desea que solo un subconjunto de los usuarios pueda probar Tableau Agent en Tableau Prep, puede limitar el acceso a grupos de usuarios específicos.

Fuera de la prueba, Tableau Agent en Tableau Prep requiere una edición de licencia de Tableau+.Una vez finalizada la prueba, póngase en contacto con su representante de ventas para adquirir una edición de licencia de Tableau+ y mantener el acceso.

Probar IA es la única forma de probar Tableau Agent en Tableau Prep en un sitio de Tableau existente.Probar IA no proporciona acceso a otras funcionalidades de IA en Tableau, como Tableau Agent en la creación web o Tableau Agent en dashboards de Tableau.La única forma de probar esas funcionalidades de IA en Tableau es con una prueba de un nuevo sitio de Tableau Cloud.Para obtener más información, consulte [Activar la IA en Tableau con una prueba del sitio nuevo de Tableau Cloud](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#GenAI_trial).

Para obtener más información sobre cómo activar Probar IA para Tableau Prep, consulte [Probar Tableau Agent en un sitio existente](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#try-tableau-agent--on-an-existing-site).

![Flujo de Tableau Prep que muestra Tableau Agent con el banner de prueba gratuita que indica el tiempo restante de la prueba.](/tableau/current/es-es/prep/es-es/Img/prep_en_tab_agent_try_AI.png)

### Iniciar Tableau Agent

Puede iniciar Tableau Agent desde la barra de herramientas en Tableau Prep Builder, desde la creación web de Tableau Prep en Tableau Cloud o Server (versión 2025.3 y posteriores), o desde el cuadro de diálogo de cálculo.Para obtener más información sobre cómo iniciar Tableau Agent desde el cuadro de diálogo de cálculo, consulte [Crear campos calculados con Tableau Agent](#Create) en este tema.

1. En el panel de flujo, seleccione el icono de Tableau Agent de la barra de herramientas junto a Alertas.
    
    **Nota**: Si no ve el icono, asegúrese de haber iniciado sesión en un sitio de Tableau Cloud (Servidor > Iniciar sesión en Tableau Prep Builder) o en un sitio de Tableau Server con IA en Tableau para Prep activada.Tableau Cloud requiere Tableau+ y usted también debe tener permisos para usar Tableau Agent.
    
    ![El panel Flujo de Tableau Prep que muestra el icono de Tableau Agent](/tableau/current/es-es/prep/es-es/Img/prep_en_tab_agent_icon.png)
2. Cuando se abra el panel, seleccione Entendido para reconocer el descargo de responsabilidad para comenzar.Es posible que deba desplazarse hacia abajo para ver el botón.
    
    ![La página de flujo de Tableau Prep que muestra el panel Tableau Agent.](/tableau/current/es-es/prep/es-es/Img/prep_en_tab_agent_launch.png)

### Limpiar y preparar datos con Tableau Agent

_El ejemplo de esta sección utiliza datos de un desafío de [Preppin Data](https://www.preppindata.com/challenges)._

Tableau Agent no es un chatbot‌ abierto.Solo funciona dentro de su conjunto de datos y realiza un conjunto específico de acciones en torno a la limpieza y transformación de su flujo.Por ejemplo, Tableau Agent puede ayudarle a dividir campos, crear tablas dinámicas o agregar sus datos, pero no puede responder preguntas abiertas como “Cuéntame sobre este flujo” o “Cuéntame más sobre la tabla Pedidos”.

**Nota**: Actualmente, Tableau Agent no puede ejecutar el flujo ni programarlo para que se ejecute, crear pasos de salida o ayudar con ciertos tipos de pasos, como pasos de unión de columnas, unión de filas, scripts o predicción.Para obtener más información, consulte [Limitaciones de Tableau Agent para Tableau Prep](#Tableau).

1. En el panel Flujo, seleccione el paso en el que desea que Tableau Agent aplique la acción de limpieza.Seleccione un tipo de paso de entrada, limpieza u otro tipo de paso admitido.
    
    Actualmente, Tableau Agent funciona con un paso específico, por lo que primero deberá seleccionar el paso en el que desea realizar una acción.Si desea realizar operaciones de limpieza en tablas que existen en pasos separados, deberá hacerlo paso a paso.
2. En el panel Tableau Agent, describa la acción con la que desea que Tableau Agent le ayude.
    
    ![Un flujo de Tableau Prep con el panel de Tableau Agent abierto que muestra una acción solicitada.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_request.png)
    
    > [!TIP]
    > 
    > **Consejo**: Para obtener los mejores resultados de Tableau Agent, sea específico en su solicitud y proporcione tantos detalles como sea posible para ayudar a Tableau Agent a comprender el contexto.En este ejemplo, nuestro valor de campo utiliza dos delimitadores diferentes.Al incluir esta información en la solicitud “¿**Puede dividir el campo Detalles del vuelo para que tenga campos separados para Fecha, Número de vuelo, Origen, Destino, Clase y Precio?**”**En el campo Detalles de vuelo, los datos “Origen” y “Destino” se muestran con un guión.Por ejemplo, “Tokio-Nueva York”.**Tableau Agent puede comprender mejor la solicitud y sugerir las acciones correctas.
3. Cuando su solicitud esté lista, haga clic en la flecha en el cuadro de texto para pasársela a Tableau Agent.Tableau Agent indexa los datos en el paso seleccionado para evaluar su solicitud con respecto a los datos.Luego, la solicitud se pasa a una plantilla de solicitud, que luego se pasa al LLM para procesar y devolver un plan.
4. Revise los pasos del plan expandiendo cada paso.
    
    ![Flujo de Tableau Prep que muestra el panel Tableau Agent que devuelve un plan para dividir un campo.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_plan.png)
5. Haga clic en Aplicar para aplicar cada paso individualmente, o haga clic en Aplicar todo y Tableau Agent aplicará todos los pasos del plan.
    
    ![Un flujo de Tableau Prep con el panel Tableau Agent abierto que muestra todos los pasos del plan aplicados.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_plan_apply_all.png)
6. Evalúe el resultado para asegurarse de que Tableau Agent sea lo que desea.Aparece una marca de verificación verde junto a cada paso completado correctamente.Puede evaluar y modificar los cambios enumerados en el panel Cambios, así como actualizar la descripción agregada al paso en el panel de flujo.
7. Continúe pidiéndole a Tableau Agent que le ayude a limpiar sus datos y luego agregue un paso de salida para completar el flujo.
    
    ![Un flujo de Tableau Prep con Tableau Agent abierto que muestra la próxima solicitud y respuesta a acción.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_plan_next_request.png)

## Crear campos calculados con Tableau Agent

_Compatible con Creación web de Tableau Prep en Taleau Cloud, Tableau Server (versión 2025.3 o posterior) y Tableau Prep Builder (versión 2025.2 y posteriores)._

Crear campos calculados es más fácil que nunca con Tableau Agent.Inicie Tableau Agent desde el cuadro de diálogo de cálculo y, después, describa un cálculo y Tableau Agent creará la fórmula, lo que le permitirá agregar campos calculados potentes a sus flujos de Prep con un solo clic.Anteriormente, crear fórmulas para campos calculados requería comprender los objetos y campos, las funciones disponibles y diversas limitaciones basadas en tipos de datos, tipos de fórmulas y más.

Tableau Agent simplifica enormemente la tarea de crear funciones personalizadas.Ahora los dos permiten a los usuarios técnicos y no técnicos crear cálculos fácilmente utilizando un lenguaje sencillo.Con la capacidad de crear rápida y eficientemente campos de fórmula de resumen y de nivel de fila a partir de descripciones en lenguaje natural, puede realizar la preparación de datos, lo que hace que sea más fácil y rápido combinar, dar forma y limpiar datos para el análisis.

## Crear campos calculados

**Nota**: A partir de la versión 2025.2, cuando le pida ayuda a Tableau Agent con un cálculo, se abrirá un panel de conversación para que haga preguntas en lugar de permitirle hacer preguntas directamente en el cuadro de diálogo Cálculo.

1. Haga clic en un paso de limpieza en el panel Flujo.
2. En la barra de herramientas del panel de perfiles, haga clic en Crear campo calculado. En una tarjeta de perfil o en una cuadrícula de datos, haga clic en el menú Más opciones![](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Crear campo calculado > Cálculo personalizado.
    
    ![El cuadro de diálogo de cálculo de Tableau Prep que muestra el botón Crear con Tableau Agent.](/tableau/current/es-es/prep/es-es/Img/prep_en_calc_agent_256.png)
3. Haga clic en Crear con Tableau Agent.El cuadro de diálogo de cálculo se cerrará y se abrirá el panel Tableau Agent.
4. En el panel Conversación, seleccione Entendido para reconocer el descargo de responsabilidad para comenzar.
    
    ![Página de flujo de Tableau Prep con el panel de Tableau Agent y el mensaje de bienvenida mostrados.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_calc_pane_welcome.png)
5. Dado que abrió Tableau Agent desde el cuadro de diálogo de cálculo, ya está rellenado con su intención.En el cuadro de texto de Tableau Agent, describa el cálculo que desea.Proporcione tantos detalles como sea posible para obtener mejores resultados.
    
    ![Flujo de Tableau Prep que muestra Tableau Agent con una solicitud de cálculo.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_calc_dialog_request.png)
6. Cuando su solicitud esté lista, haga clic en la flecha en el cuadro de texto para pasársela a Tableau Agent.
    
    ![Flujo de Tableau Prep que muestra Tableau Agent con una respuesta a una solicitud de cálculo.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_calc_dialog_response.png)
    
    **Nota**: Si Tableau Agent no puede proporcionar un cálculo válido, puede proporcionar comentarios.
7. Evalúe el resultado para asegurarse de que sea lo que desea.Haga clic en Editar para abrir el cuadro de diálogo de cálculo y personalizar el cálculo manualmente y aplicarlo, o haga clic en Aplicar y Tableau Agent agregará el cálculo a su flujo.
    
    ![Flujo de Tableau Prep con Tableau Agent aplicando un nuevo campo calculado.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_calc_dialog_applied.png)

### Ejemplos de cálculo

**Nota**: A veces, Tableau Agent le mostrará el cálculo sugerido en el panel Tableau Agent para que lo revise y aplique y, a veces, solo mostrará una descripción resumida que puede aplicar y luego revisar y editar en el panel Cambios.

#### Ejemplo de cálculo 1:

Solicitud: _Escribe un cálculo para encontrar el nombre del mes para los pedidos en el campo Fecha del pedido._

![Panel de Tableau Agent que muestra un cálculo sugerido para extraer el nombre del mes del campo de fecha de pedido.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_calc_ex1.png)

![El cuadro de diálogo de cálculo que muestra el cálculo resultante de Tableau Agent.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_calc_dialog_result_ex1.png)

![](/tableau/current/es-es/prep/es-es/Img/prep_en_calc_month.png)

#### Ejemplo de cálculo 2:

Solicitud: _Escribe un cálculo para limitar los valores en el campo Cantidad por un valor máximo de 10._

![Tableau Agent muestra un cálculo sugerido para limitar los valores en el campo Cantidad a un máximo de 10.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_calc_ex2.png)

En este ejemplo, se agrega un mensaje adicional para refinar los cálculos y mantener los valores que están por encima del umbral.

Solicitud: _Si la cantidad es superior a 10, reemplázala con el texto "Por encima del umbral" y mantén los valores originales._

![Tableau Agent que muestra una iteración del mensaje para refinar los resultados del cálculo.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_calc_ex3.png)

![El resultado de Tableau Agent aplicando el cálculo refinado para Cantidad limitada.](/tableau/current/es-es/prep/es-es/Img/prep_en_agent_calc_result_ex3.png)

## Consejos para obtener los mejores resultados

Tableau Agent hace todo lo posible para comprender su intención y sus datos.Pero todavía está aprendiendo.Utilice los siguientes consejos para ayudar a Tableau Agent a hacer lo mejor que pueda y ofrecerle excelentes resultados.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Sugerencia:</th><th>Problema</th><th>Qué hacer</th></tr><tr><td><b>Sea explícito con su intención</b></td><td>Tableau Agent hace todo lo posible para inferir su intención, pero es posible que no siempre lo haga bien.</td><td>Si sabe que desea que Tableau Agent divida un campo, dígale qué campos quiere que cree.Alternativamente, si desea que Tableau Agent cree un cálculo, intente comenzar su solicitud con la frase “Crea un cálculo que...”</td></tr><tr><td><b>Ocultar campos irrelevantes</b></td><td>Los campos con nombres similares en su conjunto de datos pueden resultar confusos para Tableau Agent.</td><td>Oculte los campos que no necesita y Tableau Agent no utilizará estos campos ocultos.</td></tr><tr><td><b>Cuidado con los sinónimos</b></td><td>Tableau Agent hace un buen trabajo al comprender sinónimos comunes.Por ejemplo, sabría que “títulos” y “películas” podrían aplicarse a un campo llamado “películas”.Sin embargo, no conoce ninguna terminología o acrónimos específicos de su empresa que pueda utilizar.</td><td>Consulte los campos específicos que le interesan para ayudar a Tableau Agent a ser más preciso.</td></tr><tr><td><b>Utilice terminología específica en sus solicitudes</b></td><td>Tableau Agent puede analizar su fuente de datos en busca de nombres de campos y datos en esos campos, pero realmente no comprende los datos de la misma manera que un humano.</td><td>Cuanto más descriptiva sea su solicitud, mejor podrá Tableau Agent proporcionar la respuesta correcta.</td></tr><tr><td><b>Divida tareas complejas</b></td><td>Tableau Agent puede crear un plan escalonado, pero puede tener dificultades para completar varias tareas complejas en un gran plan.</td><td><p>Divida sus tareas en partes e itere.Por ejemplo:</p><ul><li><p>&lt;Tarea 1&gt; Dividir mi campo de vuelo en “Vuelo”, “Fecha”, “Precio” y “Destino”.</p></li><li><p>&lt;Tarea 2&gt; Cambiar el tipo de datos de “Precio” a decimal y el campo “Fecha” a Fecha y hora”</p></li></ul></td></tr><tr><td><b>Solo haga preguntas sobre sus datos</b></td><td>Tableau Agent no es un chatbot de uso general.No puede responder preguntas de consultoría como “¿cómo debo limpiar mis datos?” o preguntas generales como “¿qué raza de gato es la mejor como mascota?”</td><td>Haga preguntas dirigidas a realizar acciones de limpieza específicas en los datos e iterar los resultados.</td></tr></tbody></table>

## Ayudar a Tableau Agent a mejorar

Tableau Agent todavía está aprendiendo.Por ejemplo, algunos cálculos creados por Tableau Agent no se escribirán como esperaba.Cuando esto sucede, sus comentarios sobre los errores ayuda a Tableau Agent a seguir mejorando sus operaciones de limpieza y a crear cálculos cada vez más precisos.

![](/tableau/current/es-es/prep/es-es/Img/prep_en_calc_feedback.png)

## Limitaciones de Tableau Agent para Tableau Prep

Tableau proporciona herramientas útiles para el analista humano y Tableau Agent no es diferente.IA en Tableau no está destinado a reemplazar a los analistas y exploradores de datos; está aquí para ayudar.Su participación en el proceso es crucial.

### Tipos de análisis

Tableau Agent aún no puede gestionar preguntas de tipo consultivo, como “¿Qué hace este flujo?”, “¿Puede explicar este cálculo?” ni ayudarlo a solucionar problemas de su flujo, como “¿Cómo soluciono este error?”En su lugar, pídele que te ayude a realizar tareas de limpieza específicas, como “Extrae el código bancario del código de transacción” o “Suma las transacciones por banco al mes”.

### Funcionalidades no compatibles

Actualmente, Tableau Agent puede admitir muchas de las operaciones de limpieza comunes que necesita.Pero esto no ha hecho más que empezar.Estas son algunas de las operaciones que aún no admite.Sin embargo, siempre puede interactuar con el flujo y realizar cualquiera de estas tareas manualmente.

- Elija una fuente de datos para usted o agregue datos al flujo como uniones de filas de entrada
- Realizar modelos de datos como uniones de filas o columnas
- Admite algunos tipos de pasos como predicciones, scripts y pasos de salida
- Proporcione una respuesta que requiera analizar más de 1 paso en el flujo
- Ramificar el flujo.Actualmente, Tableau Agent solo puede crear pasos lineales.
- Optimice su flujo (ayuda con el muestreo de datos o el rendimiento)
- Admite algunas funcionalidades (parámetros, recomendaciones, crear tablas dinámicas usando la búsqueda de caracteres comodín, etc.)
- Ejecute o programe su flujo
- Admite todos los idiomas.Tableau Agent admite inglés (en\_US) y un subconjunto de otros idiomas.Si los nombres y valores de los campos de su fuente de datos no están en el mismo idioma que la configuración de idioma de su usuario o no son los mismos que el idioma en el que está interactuando con Agent, use el nombre de campo y los valores exactos en sus solicitudes.Para obtener información sobre los idiomas que Tableau Agent admite actualmente, consulte [Idiomas y configuraciones regionales compatibles con IA en Tableau](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm#supported_language).