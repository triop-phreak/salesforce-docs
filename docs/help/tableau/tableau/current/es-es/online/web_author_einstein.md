---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df5a89257fa1c9519a424ffd189879a035504a8082bfc7c2db6274de1f54e8dd
title: Explorar los datos con Tableau Agent
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/es-es/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6e5cbbd67244a39cd86819eb85316d946377c1c0f0b3a1a38f24413f58b258b
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
---
[Saltar al contenido principal](#main-content)

# Explorar los datos con Tableau Agent

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Tableau Agent es una funcionalidad de IA generativa que le ayuda a explorar sus datos, crear visualizaciones y descubrir conocimientos con la ayuda de un asistente conversacional.Conéctese a un libro de trabajo o fuente de datos y utilice lenguaje natural para realizar análisis visuales.Utilice Tableau Agent y la interfaz de usuario de Tableau juntos para obtener información más rápidamente.Con Tableau Agent, mirar un lienzo en blanco se convierte en cosa del pasado.

En la experiencia de creación de Tableau, puede abrir el panel de conversación de Tableau Agent en una hoja de trabajo.Tableau Agent puede ayudar con tareas como:

- **Iniciar su análisis**: Tableau Agent puede sugerir preguntas analíticas basadas en sus datos.
- **Crear una visualización**: "¿Cuántas películas de acción hizo cada director?"
- **Elegir el mejor tipo de gráfico para un análisis**: "Muéstrame la distribución de las calificaciones de los estudiantes"
- **Realizar análisis de series temporales**: "¿Qué mes tuvo el mayor crecimiento en número de donantes respecto al mes anterior?"
- **Crear campos calculados**: "Crea un campo que calcule la diferencia entre las fechas de apertura y cierre del caso y redondea a semanas"
- **Explicar los cálculos.**: "Explica el cálculo de los días reales para el envío"
- **Filtrar y ordenar datos**: "Solo ten en cuenta el agua salada y muéstrame los peces con las opciones de pecera más pequeñas"

Tableau Agent crea visualizaciones basadas en sus datos, tal como Mostrarme en Tableau.Los tipos de gráficos que Tableau Agent puede admitir actualmente incluyen:

- Texto
- Mapa de calor
- Barra
- Barras apiladas
- Línea
- Línea dual
- Área
- Diagrama de Gantt
- Caja y bigotes
- Diagrama de dispersión
- Histograma
- Mapa de símbolos
- Mapa completo
- Mapa de árboles
- Círculo
- Bala
- Burbujas

Para obtener más información sobre los tipos de gráficos de Tableau, consulte [Elegir el tipo de gráfico adecuado para sus datos](https://help.tableau.com/current/pro/desktop/es-es/what_chart_example.htm).

**Nota**: Para utilizar esta funcionalidad, debe haber iniciado sesión en un sitio de Tableau Cloud que tenga Tableau+ y activar IA en Tableau en la configuración de su sitio.Si no tiene Tableau, pero desea probar las funcionalidades de Tableau Agent, puede registrarse para una prueba gratuita de Tableau Cloud que ahora incluye las funciones de Tableau Agent.Para iniciar su prueba, complete este [formulario](https://www.tableau.com/es-es/products/trial) o póngase en contacto con su ejecutivo de cuentas.Para obtener más información sobre la prueba gratuita o para configurar IA en Tableau, consulte [Activar IA en Tableau para su sitio](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm).  
  
A partir de la versión 2025.3, también puede usar Tableau Agent si ha iniciado sesión en un sitio de Tableau Server con IA en Tableau activado.Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).  

## Tableau Agente y confianza

Tableau Agent en Tableau Cloud se basa en la [capa de confianza de Einstein](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust_layer.htm) y hereda todas sus capacidades de seguridad, gobernanza y confianza.A medida que interactúa con Tableau Agent, ni sus datos ni sus conversaciones que se envían al modelo de lenguaje grande (LLM) se guardan en el LLM y nunca se utilizan datos del cliente para entrenar el modelo.

Tableau Agent solo funciona con las fuentes de datos a las que está conectado su libro de trabajo.No conoce ninguna otra fuente de datos de Tableau, por lo que no puede sugerir contenido relevante, responder preguntas sobre linaje de datos ni responder preguntas de conocimiento general.Se respetan las directivas definidas por el usuario para la seguridad a nivel de filas y columnas.Los datos a los que un usuario tiene acceso mientras utiliza Tableau Agent se ajustan a cualquier directiva de seguridad a nivel de fila o columna que tenga implementada.

Cuando abra por primera vez Tableau Agent, indexará sus datos para comprender el contexto.Esto ayuda a Tableau Agent a devolver resultados relevantes según sus preguntas y su fuente de datos.La información que indexa incluye metadatos de campo, como títulos de campo, descripciones de campo de comentarios (primeros 150 caracteres) de Tableau Desktop o de Tableau Catalog, roles de datos y tipos de datos.También toma muestras de hasta 1000 valores de campo únicos si el tipo de datos es una cadena (texto).

Tableau Agent utiliza el título de campo o alias, no el nombre de campo original.Por ejemplo, si cambia el nombre de "Host" a "Propietario", Tableau Agent reconocerá a "Propietario" pero es posible que no reconozca a "Host".Del mismo modo, si [crea un alias](https://help.tableau.com/current/pro/desktop/es-es/datafields_fieldproperties_aliases_ex1editing.htm) como "Breakout" para "SessionType1", reconocerá "Breakout" pero no "SessionType".Tableau Agent puede indexar las descripciones de campos incluidas como comentarios.Para obtener más información sobre cómo añadir comentarios, consulte [Añadir comentarios predeterminados para campos específicos](https://help.tableau.com/current/pro/desktop/es-es/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields).

La Capa de confianza de Einstein se puede utilizar para enmascarar información de identificación personal (PII) antes de enviarla al LLM usando el enmascaramiento de datos basado en patrones.Mediante el uso de técnicas de aprendizaje automático y coincidencia de patrones, la información de identificación personal (PII) en los mensajes se reemplaza con tokens genéricos y luego se desenmascara con valores originales en la respuesta.Para obtener más información sobre cómo configurar el enmascaramiento de datos, consulte [Seleccionar qué datos desea enmascarar](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) o [Enmascaramiento de datos de modelos grandes de lenguaje](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) en la ayuda de Salesforce.

Para una capa adicional de protección, la Capa de confianza de Einstein garantiza que después de que el LLM procesa el mensaje y la respuesta, este olvida tanto el mensaje como la respuesta.

Si utiliza Tableau Agent en Tableau Server (versión 2025.3 y posteriores), no utiliza la Capa de confianza de Einstein.En su lugar, se conecta directamente a su proveedor de modelos grandes de lenguaje.Para obtener más información, consulte [IA en Tableau y confianza](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm).

## Consideraciones sobre la facturación de Tableau Agent

**Nota**: A partir de octubre de 2025, IA en Tableau ya no consume créditos de Einstein Request por el uso de la IA.Otros servicios, como los servicios de Data 360, aún pueden consumir otros tipos de créditos.Los créditos de Data 360 incluyen créditos de Data Service y créditos Flex.El tipo y la cantidad de créditos consumidos varían según el modelo de crédito que haya elegido para su organización de Salesforce.Para obtener más información, consulte [Preguntas frecuentes sobre actualizaciones de tarjetas de tasas de créditos de Einstein Request y Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) y [Consideraciones sobre las facturas de auditoría y comentarios](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) en el Centro de ayuda de Salesforce.

Cuando utiliza las funcionalidades de IA generativa al conectarse a Tableau Cloud, puede consumir créditos de Data 360 si utiliza la funcionalidad de recopilación y almacenamiento de datos de Einstein (también conocida como Pista de auditoría) como parte de la configuración de IA en Tableau.Para obtener más información, consulte [Uso de IA en Tableau](https://help.tableau.com/current/tableau/es-es/tableau_gai_usage.htm).

Puede ver el consumo de créditos en su organización de Salesforce mediante dashboards prediseñados y Digital Wallet, o conectarse a sus datos de Data 360 desde Tableau y crear visualizaciones utilizando los datos de las tablas de Digital Wallet. Para obtener más información, consulte [Ver consumo de créditos](https://help.tableau.com/current/tableau/es-es/tableau_gai_usage_view.htm).

## Introducción a Tableau Agent

**Nota**: Tableau Agent no es compatible si utiliza una organización de Salesforce Government Cloud.

Tableau Agent está disponible a través de un panel de conversación en el entorno de creación web cuando se ha habilitado IA en Tableau en su sitio.En Tableau Cloud, puede optar por activarlo para un único grupo de usuarios o para todos los usuarios de su sitio.Para obtener más información, consulte [Configurar IA en Tableau](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Utilice Tableau Agent en:

- Tableau Cloud (requiere Tableau+)
- Tableau Server (versión 2025.3 o posterior)
- Tableau Desktop (versión 2025.1 y posteriores) al iniciar sesión en un sitio de Tableau Cloud o Tableau Server con IA en Tableau activada para la creación web

En Tableau Cloud, también debe tener el rol en el sitio Creator o Explorer para utilizar esta funcionalidad.

Tableau Agent ahora también está disponible para dashboards.Esta funcionalidad permite a Tableau Agent:

- Examine sus dashboards y proporcione rápidamente un resumen para informar a los consumidores de dashboards de qué se trata el dashboard.
- Crear información basada en los gráficos del dashboard
- Le permiten profundizar en sus datos haciendo preguntas con lenguaje natural.
    
    Para obtener más información, consulte [Tableau Agent para dashboards](https://help.tableau.com/current/pro/es-es/dashboard_narratives_overview.htm).

A partir de la versión 2025.1, Tableau Agent admite inglés (en\_US) y un subconjunto de otros idiomas.Si su sitio de Tableau Cloud, Tableau Server o aplicación de Tableau Desktop están configurados en un idioma que no es compatible, las respuestas de Tableau Agent estarán en inglés (en\_US).Para obtener más información sobre los idiomas admitidos, consulte [Idiomas y configuraciones regionales compatibles con IA en Tableau](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm#supported_language).

Comience creando un nuevo libro de trabajo o abriendo uno existente.Para libros de trabajo nuevos, comience conectándose a sus datos.Para obtener resultados más rápidos, recomendamos utilizar Tableau Agent con extracciones.Sin embargo, también puede utilizar Tableau Agent con conexiones de bases de datos activas y archivos cargados con los siguientes tipos de archivos:

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent no admite fuentes de datos multidimensionales.Además, si utiliza la combinación de datos, Tableau Agent solo se puede utilizar con la fuente de datos principal.

### Iniciar Tableau Agent

Para abrir el panel de conversación de Tableau Agent, haga lo siguiente:

1. Seleccione el icono de Tableau Agent en la barra de herramientas junto a Mostrarme.
    
    ![Una hoja de trabajo de Tableau en blanco con el botón Tableau Agent resaltado](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_icon_webauth.png)
2. Cuando se abra el panel, seleccione Entendido para reconocer el descargo de responsabilidad para comenzar.
    
    ![Una hoja de trabajo en blanco con el panel de conversación de Tableau Agent abierto que muestra un texto de exención de responsabilidad y un botón Entendido](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_gotit.png)

### Crear y cambiar una visualización

Tableau Agent no es un chatbot‌ abierto.Solo puede funcionar dentro de su conjunto de datos y realizar un conjunto específico de acciones en torno al análisis y la creación de visualizaciones.Para comprender sus datos, Tableau Agent comienza indexando el conjunto de datos al que está conectado.Si está conectado a más de un conjunto de datos, funcionará con el conjunto de datos seleccionado que aparece en el panel Datos.Tableau Agent solo funciona con la fuente de datos principal en una combinación de datos.

**Nota**: Si cambia a una fuente de datos diferente mientras Tableau Agent está procesando su solicitud, se puede provocar un error.Espere hasta que Tableau Agent responda antes de cambiar las fuentes de datos; luego realice una nueva solicitud utilizando esa fuente de datos.

La indexación analiza los nombres de los campos, los tipos de datos (como fechas, texto o campos numéricos) y obtiene muestras de 1000 valores de campo únicos para tener una idea de qué tipo de datos hay en ese campo.La reindexación se produce periódicamente cuando se realiza un cambio, como cambiar el nombre de un campo o crear un nuevo campo calculado.

Una vez finalizada la indexación, Tableau Agent ofrece algunas preguntas sugeridas que puede hacer sobre sus datos para ayudarlo a comenzar, o puede escribir sus propias preguntas en el cuadro de texto usando lenguaje natural para describir lo que desea.

![Una hoja de trabajo que muestra una visualización creada por Tableau Agent.El panel de conversación está abierto y muestra preguntas resaltadas.](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_web_auth_questions.png)

Después de que Tableau Agent crea la visualización, puede interactuar con ella y modificarla, como si un analista creara y compartiera una visualización con usted.Haga más preguntas con Tableau Agent para iterar y explorar más sus datos, use Sugerencias para ver qué preguntas puede hacer o tome las riendas y continúe su análisis por su cuenta en su propia interfaz de Tableau.

Si la visualización que creó Tableau Agent no es la que espera, puede proporcionar información adicional escribiendo lo que desea en el cuadro de texto o intentar seleccionar el botón Volver a intentar con Tableau Agent![Botón con flecha curva para regenerar preguntas sugeridas](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_retry_button.png) y Tableau Agent consultará nuevamente al LLM y proporcionará una nueva respuesta a su solicitud.

### Utilizar sugerencias para iniciar su análisis

Ya sea que esté frente a un lienzo en blanco o esté más avanzado en su análisis, Tableau Agent puede ayudarlo sugiriendo preguntas que puede hacer para profundizar en sus datos.Antes de comenzar, seleccione el botón Sugerencias y Tableau Agent creará tres preguntas que usted podría hacer basándose en su fuente de datos.Para ver más preguntas, seleccione Reintentar con Tableau Agent![Botón con flecha curva para regenerar preguntas sugeridas](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_retry_button.png) .

Seleccione una pregunta y Tableau Agent creará la visualización correspondiente para usted.

![Un lienzo en blanco con el panel de Tableau Agent abierto que muestra el botón Sugerencias.](/tableau/current/es-es/online/es-es/Img/tab_gai_blank_slate.png)

Use sugerencias para profundizar en su análisis a medida que interactúa con las visualizaciones que Tableau Agent ha creado.

Además, a partir de la versión 2025.1, cuando usa Tableau Agent para crear o modificar un cálculo y acepta el cálculo, Tableau Agent ofrece sugerencias sobre cómo puede usar el cálculo en su análisis.

En la parte inferior de la respuesta de confirmación de Tableau Agent, seleccione el botón Sugerencias y Tableau Agent le sugerirá algunas acciones que puede realizar para descubrir más información sobre sus datos.Cuando hagas esto, el botón Sugerencias se convierte en el botón Recrear para que pueda volver atrás y recrear la visualización anterior si es necesario.

Simplemente seleccione una opción para aplicar la acción sugerida a su visualización. Si no le gustan esas sugerencias, simplemente seleccione Reintentar con Tableau Agent![Botón con flecha curva para regenerar preguntas sugeridas](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_retry_button.png) para ver más opciones.

![Una visualización con el panel Tableau Agent abierto, que muestra sugerencias para los próximos pasos para el análisis.](/tableau/current/es-es/online/es-es/Img/tab_gai_viz_suggestions.png)

### Crear cálculos

A veces, crear cálculos en Tableau puede resultar complicado.Si es nuevo en Tableau, es posible que no sepa cuál es la sintaxis correcta que debe usar o cómo formatear correctamente sus cálculos.Tableau Agent puede hacer el trabajo pesado por usted, para que pueda centrarse en su análisis.

Simplemente pídale a Tableau Agent que le ayude a crear un cálculo utilizando lenguaje natural para describir lo que desea hacer. Tableau Agent se encarga de lo siguiente:

- Abrir el editor de cálculos.
- Agregar la sintaxis sugerida.
- Asignar un nombre al cálculo.
- Proporciona una explicación del cálculo en el panel Tableau Agent para ayudarle a evaluar su precisión y desarrollar su competencia.

Revise el cálculo, edítelo si es necesario y acéptelo.Tableau Agent agrega el nuevo campo calculado al panel Datos y podrá usarlo en su análisis.

Hay dos formas de pedir ayuda con los cálculos:

1. **En el panel de conversación**: pídale a Tableau Agent que cree cálculos para usted como parte del flujo de su conversación.Simplemente describa su cálculo usando lenguaje natural y Tableau Agent hará el resto.
    
    ![Se abre una hoja de trabajo con un gráfico de barras y el cuadro de diálogo del editor de cálculos, que muestra un cálculo creado por Tableau Agent.](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_calc.png)
2. **En el editor de cálculos**: abra el Editor de cálculos y haga clic en el icono de Tableau Agent![Icono de Tableau Agent](/tableau/current/es-es/online/es-es/Img/tab_gai_desktop_agent_icon.png).Esto abre el panel de conversación si aún no está abierto.Si tiene abierto el panel de conversación, simplemente escriba la descripción de su cálculo en el cuadro de texto y Tableau Agent agregará la sintaxis sugerida directamente en el Editor de cálculos abierto.
    
    ![El cuadro de diálogo Editor de cálculos con el icono de Einstein resaltado](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_calc_editor.png)

#### Consejos para crear cálculos

Para obtener los mejores resultados cuando le pida a Tableau Agent que le ayude a crear un cálculo, sea específico.Cuando su objetivo sea que Tableau Agent le escriba un cálculo, utilice ese lenguaje específico.Por ejemplo, "Crear un cálculo…", "Escribir un cálculo…", "Crear un campo calculado…" o simplemente "Calcular…"

También es importante evitar ser demasiado genérico.Por ejemplo, en lugar de decir "Identificar mis productos más rentables", intente "Calcular el índice de ganancias por nombre de producto".

Esto ayuda a Tableau Agent a comprender tanto su intención (crear un cálculo) como lo que quiere decir con los campos que desea calcular.

#### Descripciones de cálculos

Comprender lo que hace un cálculo es tan importante como crear el cálculo en sí.Tableau Agent puede ayudar con eso.

Ya sea un cálculo que Tableau Agent creó para usted o uno que existe como parte de su conjunto de datos, puede pedirle a Tableau Agent que le explique el cálculo.Por ejemplo, "Explica el cálculo de los días hábiles entre el pedido y el envío".

Esto no solo puede ayudarlo a verificar que el cálculo hace lo que necesita, sino que esta funcionalidad también puede ayudarlo a desarrollar competencia en el uso de campos calculados en su análisis de Tableau.

![Panel de conversación de Tableau Agent que muestra la descripción del cálculo.](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_calc_description_extended.png)

#### Editar cálculos

Puede editar cualquier cálculo que Tableau Agent haya creado para usted en cualquier momento.Puede editar manualmente el cálculo o pedirle ayuda a Tableau Agent.

Para editar un cálculo, siga estos pasos:

1. En el panel de conversación, busque el cálculo que desea editar.
2. Haga clic en Editar.
3. Realice manualmente los cambios en el Editor de cálculos y haga clic en Aceptar o describa los cambios que desea realizar en el panel de conversación de Tableau Agent y deje que Tableau Agent realice los cambios por usted.
    
    ![Una visualización que muestra un gráfico de barras con el editor de cálculos y el panel de conversación de Tableau Agent abiertos.En el panel de conversación, el botón Editar está resaltado.](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_calc_edit.png)

Para pedirle a Tableau Agent que actualice un cálculo existente en el panel Datos, abra el cálculo en el Editor de cálculos primero.

1. Haga clic con el botón derecho o Cmd + Clic (MacOS) en el campo en el panel Datos.
2. Seleccione Editar...
3. Realice manualmente los cambios en el Editor de cálculos y haga clic en Aceptar o describa los cambios que desea realizar en el panel de conversación de Tableau Agent y deje que Tableau Agent realice los cambios por usted.

#### Limitaciones de cálculo

Al crear cálculos con Tableau Agent, aún no se admite la siguiente funcionalidad:

- Al crear un cálculo, Tableau Agent aún no puede hacer preguntas aclaratorias.Es posible que deba ser específico o iterar, como especificar "cambiar el campo NOMBRE a mayúsculas adecuadas" si hay más de un campo con la palabra "nombre" en su nombre.
- Los cálculos disponibles pueden variar según el tipo de conexión.Por ejemplo, ciertas funciones de fecha como [DATEPARSE](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_date.htm#dateparse) solo son compatibles con extractos de datos y un subconjunto de posibles conectores.
    
    Si su solicitud implica una función que no es compatible con su conexión de datos en tiempo real, Tableau Agent puede crear el cálculo por usted, pero estará en estado de error.Para utilizar el cálculo, primero deberá tomar un extracto de su fuente de datos.En algunos casos puede haber funciones alternativas que pueda solicitar, como utilizar DATE en lugar de DATEPARSE.Para obtener más información sobre estas alternativas, consulte la [documentación sobre funciones](https://help.tableau.com/current/pro/desktop/es-es/functions_all_categories.htm).
- Tableau Agent no puede crear un cálculo y luego usarlo automáticamente en la visualización. En su lugar, haga esto siguiendo un proceso de dos pasos.Solicite el cálculo y agréguelo al panel Datos, luego solicite la visualización y haga referencia al nuevo campo calculado por su nombre.

### Trabajar con filtros

Puede pedirle a Tableau Agent que filtre su visualización usando lenguaje natural.Si bien Tableau Agent hace todo lo posible para comprender su solicitud y ofrecerle una solución, a veces puede necesitar su ayuda para devolverle la respuesta que está buscando.Por ejemplo, si tiene campos de alta cardinalidad, campos con muchos valores, Tableau Agent podría pedirle que seleccione los valores que desee.

En casos como este, puede seleccionar Añadir filtro en el panel de Tableau Agent, y Tableau Agent abrirá el cuadro de diálogo Filtro para usted.Simplemente seleccione los valores que desee y seleccione Aceptar para agregar su filtro a la visualización.

![Un lienzo de visualización con el panel Tableau Agent que describe cómo agregar un filtro y un cuadro de diálogo de filtro abierto.](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_filter.png)

### Historial de conversaciones y recreación de visualizaciones

Interactúa con Tableau Agent en el panel de conversación.El panel es donde Tableau Agent ofrece sugerencias para análisis y mantiene su historial de conversaciones para esa sesión.Si hace una nueva pregunta, la visualización se actualiza, pero el panel de conversación mantiene un historial de todas sus solicitudes y las respuestas de Tableau Agent.

También tiene elementos interactivos, como Reintentar con Tableau Agent![Botón con flecha curva para regenerar preguntas sugeridas](/tableau/current/es-es/online/es-es/Img/tab_gai_einstein_retry_button.png) para pedir a Tableau Agent que vuelva a consultar el LLM con la misma solicitud y crear otra versión de la visualización o Recrear![Botón Volver a crear](/tableau/current/es-es/online/es-es/Img/tab_gai_recreate_button.png) para volver a una visualización anterior sin consultar el LLM, manteniendo los mismos resultados.

Si cierra y vuelve a abrir el panel de conversación mientras aún está en la misma sesión, su historial de conversación persiste.Si cierra su libro de trabajo, esto borra la conversación con Tableau Agent.El historial de conversaciones no se guarda y no aparece la próxima vez que abra el libro de trabajo publicado o guardado.

Tableau Agent es una experiencia por hoja.No se tienen en cuenta otras hojas de trabajo en su libro de trabajo y las conversaciones no se pueden compartir entre hojas de trabajo.Si cambia a una nueva hoja, esto inicia una nueva conversación.

Si desea que Tableau Agent olvide el contexto de lo que ha hecho hasta ahora, comience una hoja nueva para que no haya historial en el panel de conversación.

## Consejos para obtener los mejores resultados con Tableau Agent

Tableau Agent hace todo lo posible para comprender su intención y sus datos.Pero todavía está aprendiendo.Utilice los siguientes consejos para ayudar a Tableau Agent a hacer lo mejor que pueda y ofrecerle excelentes resultados.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Sugerencia:</th><th>Problema</th><th>Qué hacer</th></tr><tr><td><b>Usar datos limpios</b></td><td>Los datos desordenados son difíciles de analizar y Tableau Agent no sabrá cómo limpiarlos y prepararlos por usted.</td><td><ul><li><p>Usar <a href="https://help.tableau.com/current/pro/desktop/es-es/datasource_recommended.htm" target="_blank">fuentes de datos certificadas</a>.Cuanto mejor sea la calidad de los datos, mejores resultados podrá obtener Tableau Agent.</p></li><li><p>Limpie y prepare sus datos desordenados antes del análisis.</p></li><li><p>Asegúrese de que los nombres de los campos sean descriptivos y únicos.</p></li></ul></td></tr><tr><td><b>Ocultar campos irrelevantes</b></td><td>Los campos con nombres similares en su conjunto de datos pueden resultar confusos para Tableau Agent.</td><td>Oculte los campos que no necesita y Tableau Agent no utilizará estos campos ocultos.</td></tr><tr><td><b>Cuidado con los sinónimos</b></td><td>Tableau Agent hace un buen trabajo al comprender sinónimos comunes.Por ejemplo, sabría que “títulos” y “películas” podrían aplicarse a un campo llamado “películas”.Sin embargo, no conoce ninguna terminología o acrónimos específicos de su empresa que pueda utilizar.</td><td>Consulte los campos específicos que le interesan para ayudar a Tableau Agent a ser más preciso.</td></tr><tr><td><b>Sea explícito con su intención</b></td><td>Tableau Agent hace todo lo posible para inferir su intención, pero es posible que no siempre lo haga bien.</td><td>Si sabe que desea que Tableau Agent genere una visualización, utilice pistas en su solicitud como "muéstrame", "crea una visualización" o "construye un gráfico de barras".Alternativamente, si desea que Tableau Agent cree un cálculo, intente comenzar su solicitud con la frase "Crea un cálculo que..."</td></tr><tr><td><b>Especifique cómo evaluar "superior"</b></td><td>Solicitudes como "productos superiores", "mejores vendedores", "trimestre más alto" pueden ser ambiguas para Tableau Agent y es posible que no sepa cómo evaluar qué es "mejor", "superior" o "más alto".</td><td>Indique cómo se debe medir y mostrar el concepto "principales".Por ejemplo, intente pedirle a Tableau Agent que le muestre los "10 productos principales según las ganancias" o los "3 productos principales según el volumen de ventas".</td></tr><tr><td><b>Utilice terminología específica en sus solicitudes</b></td><td>Tableau Agent puede analizar su fuente de datos en busca de nombres de campos y datos en esos campos, pero realmente no comprende los datos de la misma manera que un humano.</td><td>Cuanto más descriptiva sea su solicitud, mejor podrá Tableau Agent proporcionar una visualización relevante.Si sabe que sus datos deben evaluarse con una agregación de MEDIANA en lugar de PROMEDIO, especifíquelo.</td></tr><tr><td><b>Divida tareas complejas</b></td><td>Tableau Agent no puede actualizar el modelo de datos y generar una visualización como parte de un solo paso.</td><td><p>Divida sus tareas en partes e itere.Por ejemplo:</p><ul><li><p>&lt;Tarea 1&gt; "Crea un cálculo llamado beneficio"</p></li><li><p>&lt;Tarea 2&gt; "Muéstrame cómo han variado las ganancias a lo largo del tiempo"</p></li></ul></td></tr><tr><td><b>Solo haga preguntas sobre sus datos</b></td><td>Tableau Agent no es un chatbot de uso general.No puede responder preguntas de consultoría como "¿cómo debo analizar mis datos?" o preguntas generales como "¿qué raza de gato es la mejor como mascota?"</td><td>Haga preguntas dirigidas a analizar sus datos e iterar y profundizar en los resultados de la visualización.</td></tr></tbody></table>

## Sea el ser humano en el proceso

Como ocurre con toda la IA, es importante revisar los resultados que obtiene al utilizar Tableau Agent.Tableau Agent hará todo lo posible por comprender sus datos y su intención al hacer preguntas, pero es posible que no siempre lo haga bien.

Por ejemplo, Tableau Agent intenta elegir un valor predeterminado para elementos como la granularidad de fechas (como año, mes o día) o agregación (como mediana o promedio).Si conoce la agregación que desea, es mejor especificarlo en su solicitud.

Si Tableau Agent se equivoca, puede reformular su solicitud y aclarar lo que desea, o puede interactuar directamente con la visualización. Después de todo, se encuentra en el entorno de creación estándar y tiene acceso a todas las funciones de Tableau.

También puede proporcionar comentarios en cualquier momento sobre los resultados con los botones de aprobación o desaprobación que aparecen con cada respuesta de Tableau Agent.

![Panel de conversación de Einstein Copilot que muestra los botones de comentarios resaltados](/tableau/current/es-es/online/es-es/Img/tab_gai_feedback1.png)

Si hace clic en la opción de desaprobación, proporcione comentarios adicionales para ayudar a mejorar las respuestas de Tableau Agent.

![Cuadro de diálogo que muestra las opciones de comentarios de Einstein Copilot](/tableau/current/es-es/online/es-es/Img/tab_gai_feedback2.png)

## Limitaciones de Tableau Agent

Tableau proporciona herramientas útiles para el analista humano y Tableau Agent no es diferente.IA en Tableau no está destinado a reemplazar a los analistas y exploradores de datos; está aquí para ayudar.Su participación en el proceso es crucial.

### Tipos de análisis

Tableau Agent aún no puede gestionar consultas como "¿cómo debo analizar mis datos?" o "¿existe estacionalidad en estos datos?".En su lugar, debe especificar lo que le gustaría ver, como "¿Cuáles son mis ventas a lo largo del tiempo?"

### Funcionalidades no compatibles

Tableau Agent no tiene acceso a todas las funcionalidades de creación de Tableau todavía.Actualmente está disponible en creación web y Tableau Desktop (a partir de la versión 2025.1) si está conectado a un sitio de Tableau Cloud con Tableau e IA en Tableau activados en la configuración del sitio o si está conectado a un sitio de Tableau Server (versión 2025.3 y posteriores) con IA en Tableau activada.

Algunas cosas que Tableau Agent actualmente no puede hacer incluyen:

- Elegir una fuente de datos para usted o realizar modelos de datos (como crear uniones o relaciones)
- Cambiar tipos de datos, roles de campo o nombres de títulos
- Aplique formato a una visualización, como agregar campos a las propiedades de la tarjeta Marcas.Por ejemplo, detalles o descripciones emergentes.
- Añadir líneas de referencia
- Organizar o personalizar campos utilizando grupos, conjuntos o parámetros
- Crear interactividad con elementos como controles de filtro, parámetros y acciones.
- Crear paneles
- Analizar grandes conjuntos de datos.Tableau Agent no funcionará tan bien si tiene cientos o miles de campos en su conjunto de datos, especialmente si tienen nombres similares.Si intenta filtrar por campos que tienen una cardinalidad alta (muchos valores distintos para un solo campo), es posible que Tableau Agent necesite que realice manualmente las operaciones de filtrado.
- Bloquear las actualizaciones de indexación después de realizar cambios en el modelo de datos
- Admite todos los idiomas.Tableau Agent admite inglés (en\_US) y un subconjunto de otros idiomas.Si los nombres y valores de los campos de su fuente de datos no están en el mismo idioma que la configuración de idioma de su usuario o no son los mismos que el idioma en el que está interactuando con Agent, use el nombre de campo y los valores exactos en sus solicitudes.Para obtener información sobre los idiomas que Tableau Agent admite actualmente, consulte [Idiomas y configuraciones regionales compatibles con IA en Tableau](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm#supported_language).

## Otros artículos de esta sección