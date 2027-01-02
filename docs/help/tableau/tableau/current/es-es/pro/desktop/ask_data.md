---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a24bd6ab3aa075c3ee006f6ec6f1c1655209ef424fc1a8c000703df08b21e3e
title: Crear vistas automáticamente con Pregunte a los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/ask_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/ask_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9bc91952d8bea7d59bb72d3c062396d0dc6aea76ec31b77198736d7c6868d21
description: Cambios importantes para Pregunte a los datos y Métricas
products:
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Crear vistas automáticamente con Pregunte a los datos

**Cambios importantes para Pregunte a los datos y Métricas**

Las funcionalidades Pregunte a los datos y Métricas de Tableau se retiraron de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2. Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau AI y Tableau Pulse están reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-gpt)

Pregunte a los datos le permite escribir una pregunta en un lenguaje común y obtener una respuesta inmediata en Tableau. Las respuestas se presentan en forma de visualizaciones de datos automáticas, sin necesidad de arrastrar y soltar campos manualmente ni comprender las particularidades de la estructura de sus datos.

Pregunte a los datos le permite realizar preguntas sofisticadas con naturalidad y admite conceptos analíticos clave (como series de tiempo) y análisis espaciales, además de comprender expresiones de conversación, como “last year” (el año pasado), “earliest” (más reciente) y “most popular” (más popular.  
  
![Crear una visualización usando Pregunte a los datos](/tableau/current/es-es/pro/desktop/es-es/Img/askdata_1.gif)  

## Navegar por las lentes de Pregunte a los datos

Antes de poder consultar una fuente de datos con Pregunte a los datos, [un autor de Tableau debe crear primero una lente](https://help.tableau.com/current/pro/desktop/es-es/ask_data_lenses.htm) que especifique el subconjunto de campos de datos que usa la lente.

En Tableau, estos son todos los sitios donde puede acceder a una lente de Pregunte a los datos:

- En la página Todas las lentes en el nivel superior de su sitio de Tableau Cloud o Tableau Server.
    
    ![Las lentes de campañas publicitarias y análisis de envíos para Pregunte a los datos.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_all_lenses.png)
- En la pestaña Pregunte a los datos de una fuente de datos para las que se han creado las lentes.
    
    ![La página de fuente de datos de Supertienda se muestra con tres opciones de lentes conectadas resaltadas.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_connected_lenses.png)
- En un objeto de Pregunte a los datos en un dashboard.
    
    ![Un dashboard con un mapa, un diagrama de dispersión y una lista de clasificación de clientes.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_in_dashboard.png)

## Pregunte a los datos desde una página de lentes o un objeto de dashboard

### Navegue a una lente y obtenga más información acerca de sus datos

1. Navegue a una lente a través de la página Todas las lentes en su sitio de Tableau, la pestaña Pregunte a los datos en una fuente de datos o a un objeto de Pregunte a los datos en un dashboard.
2. (Opcional) En Visualizaciones recomendadas, haga clic en una entrada para ver rápidamente las visualizaciones que el autor de la lente ha creado para su organización.
    
    Si las recomendaciones no abordan sus necesidades actuales de análisis de datos, [cree una consulta](#Build) para plantear su propia pregunta.
3. En el panel Datos de la izquierda, sitúe el cursor sobre cada campo para obtener más información sobre los datos que contiene.
    
    ![Visualización con la cadena País resaltada en el panel lateral y Detalles del país mostrados, incluida la cantidad de valores de país únicos y una lista de nombres de países.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_tooltip.png)
    
    En un objeto más reducido de dashboard, el panel Datos puede estar oculto, pero puede ver la misma información haciendo clic en el menú desplegable Campos.
    
    ![Un dashboard con el menú de campos resaltado.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_dashboard_fields.png)

### Crear consultas al escribir texto

1. Escriba en el cuadro que dice "Buscar campos o valores para crear una visualización".
    
    ![Campo de búsqueda para agregar campos o valores a una visualización.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_ask_textbox.png)
2. A medida que escribe, Pregunte a los datos busca campos de datos, funciones y valores de cadena y muestra los resultados en una lista desplegable. Haga clic en los elementos de la lista para agregarlos a su entrada actual, que se muestra arriba del cuadro de búsqueda. Para crear automáticamente una visualización con la entrada actual, pulse Entrar en cualquier momento.
    
    ![La interfaz de usuario de Pregunte a los datos para búsqueda, con el menú desplegable de autocompletar visible](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_entity_search.png)
    
    Modificar una consulta mediante la búsqueda de campos y funciones analíticas
    
    A. Entrada actual B. Filtros actuales C. Cuadro de búsqueda D. Campos devueltos E. Funciones analíticas devueltas F. Valores de campo devueltos

### Crear consultas agregando frases sugeridas

Tableau sugerirá frases basadas en las consultas más comunes formuladas en su lente y por otros en su organización. Cuando abra su lente, verá sugerencias que lo ayudarán a obtener respuestas rápidas a preguntas comunes.

Puede agregar estas sugerencias a su consulta haciendo clic en ellas. A medida que agrega frases a su consulta, las sugerencias se actualizan dinámicamente con frases más relevantes. La vista se construye automáticamente con cada selección.  
  
![Crear una visualización usando Pregunte a los datos](/tableau/current/es-es/pro/desktop/es-es/Img/askdata_2.gif)  

### Crear consultas agregando campos y filtros

1. Haga clic en Agregar campo o Agregar filtro.
    
    ![El generador de frases de Pregunte a los datos con las opciones Agregar campo y Agregar filtro resaltadas.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_click_phrasebuilder.png)
2. Haga clic en el campo deseado. (Para reducir una larga lista, primero escriba en el cuadro Campos de búsqueda).
    
    ![El generador de frases de Pregunte a los datos con la medida de Ventas seleccionada para visualización.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_click_phrasebuilder_2.png)
3. Configure las subopciones, como el tipo de agregación para un campo numérico o la agrupación para campos de cadena y fecha.
4. Para agregar más campos o filtros, haga clic en el signo más.
    
    ![El generador de frases de Pregunte a los datos con el icono Más resaltado.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_click_phrasebuilder_3.png)

### Vea cómo se aplican los elementos de su consulta

Para ver cómo se aplican los elementos de su consulta, sitúe el cursor sobre ellos en el cuadro de texto o la interpretación que se encuentra encima. Las palabras que no se usan aparecen atenuadas, lo que lo ayuda a reformular su consulta de una manera más clara para Pregunte a los datos.

![Mapeo de Pregunte a los datos.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_mapping.gif)

## Reformular su pregunta

Puede reformular las preguntas al hacer clic en Opciones, Campos de datos y Filtros en la interfaz de usuario.

### Cambiar el tipo de visualización

Si la visualización predeterminada no revela por completo sus datos, haga clic en el menú de la parte superior derecha y elija entre estos tipos de visualización compatibles:

- Gráfico de barras
- Barras de Gantt
- Mapa de calor
- Histograma
- Gráfico de líneas
- Mapa
- Gráfico circular
- Dispersión
- Gráfico de barras apiladas
- Tabla de texto
- Diagrama de árbol

![Una visualización de un mapa de los Estados Unidos muestra la ganancia promedio por ciudad y se resalta un menú desplegable para mostrar las siguientes opciones para cambiar el tipo de visualización: mapa, gráfico de barras, tabla de texto, barras apiladas, mapa de calor y mapa de árbol.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_viz_change.png)

**Nota:** Para crear automáticamente determinados tipos de visualización, Pregunte a los datos a veces añade campos como “Número de registros” a las entradas.

### Cambiar campos, filtros y datos mostrados

Pregunte a los datos le ofrece diferentes formas de definir cómo se deben mostrar los valores de campo.

- Para cambiar los campos utilizados para los ejes verticales y horizontales, haga clic en el botón Cambiar ejes ![Botón Intercambiar ejes.](/tableau/current/es-es/pro/desktop/es-es/Img/environ_swap.png) a la izquierda del menú de selección de visualización:
    
    ![El icono de intercambio de ejes.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_swap_axes_context.png)
- Para cambiar un campo, primero haga clic en él en la entrada de su consulta y luego haga clic en el nombre de campo a continuación. (Para cambiar los campos que se utilizan en los cálculos de diferencias, consulte [Comparar las diferencias a lo largo del tiempo](#Compare) ).
    
    ![Se resalta la medida de las emisiones de CO2.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_change_field.png)
- Para cambiar el tipo de agregación o clasificación de un campo (por ejemplo, de promedio a suma), haga clic en el nombre de campo del cuadro de texto y luego elija una agregación o clasificación diferente.
    
    ![Opciones de selección del método de agregación que se muestran para suma, promedio o mediana con promedio seleccionado.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_aggtype_short.png)
- Para los filtros categóricos, haga clic en valores (como "exclude United States" en el ejemplo siguiente) para cambiar valores específicos o usar parámetros comodín.
    
    ![Se muestra el ajuste del filtro de Pregunte a los datos con un valor de país excluido.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_adjust_filter.png)
- Para ajustar un intervalo numérico, haga clic en palabras como “high” (alto) o “cheap” (precio bajo).
    
    ![Ajuste del filtro de datos de Pregunte a los datos que se muestra con las opciones de ajuste del rango de ganancias.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_adjust_range.png)
- Para eliminar un campo o un filtro, sitúe el cursor sobre él y haga clic en la X.

### Ajustar los filtros de fecha

Para ajustar un filtro de fecha, haga clic en palabras como “last”, (último) o “previous” (anterior). A continuación, haga clic en uno de los siguientes:

- Fechas específicas para introducir un periodo de tiempo o un valor de fecha específicos
- Fechas relativas para mostrar un intervalo de fechas relativo al día actual
- Rango de fechas para introducir puntos de inicio y fin específicos

Fechas específicas ofrece algunas opciones únicas en el menú Detalle de fecha:

- Las opciones de Periodo de tiempo muestran un único intervalo de fechas continuo
- Las opciones de Valor de fecha muestran rangos que se pueden repetir en varios periodos de tiempo. Por ejemplo, para ver el rendimiento de ventas combinado durante el primer trimestre a lo largo de varios años, en Valor de fecha, elija Trimestres.

![Un cuadro de diálogo de filtro de fecha para fechas específicas. ](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_specific_date.png)

## Comparar las diferencias a lo largo del tiempo

Pregunte a los datos le permite comparar períodos de tiempo con frases como "año tras año" o "trimestre tras trimestre". Los resultados aparecen como cálculos de tabla de diferencia o de porcentaje de diferencia en los libros de trabajo guardados desde Pregunte a los datos (Ask Data).

![Gráfico de líneas que muestra la diferencia interanual en la suma de ventas por fecha de pedido, con la diferencia interanual resaltada.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_yoy.png)

En el cuadro de texto, haga clic en un cálculo de diferencias para seleccionar otros campos, métodos de agregación y períodos de tiempo.

![Un cuadro de diálogo muestra opciones para calcular la diferencia en las ventas promedio durante la fecha de pedido o la fecha de envío.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_yoy_revise.png)

## Aplicar cálculos sencillos

Pregunte a los datos admite cálculos sencillos entre dos medidas. Puede aplicarlos utilizando estos símbolos:

+ suma las medidas

\- devuelve la diferencia entre ellas

\* multiplica

/ divide

En los libros de trabajo que guarda desde Pregunte a los datos, estos cálculos no se convierten en campos calculados, sino en cálculos ad hoc en los estantes Columnas, Filas o Marcas. Para obtener más información, consulte [Cálculos específicos](https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_adhoc.htm).

![Una visualización con la opción de cálculos de Pregunte a los datos resaltada que muestra una ecuación donde la suma de las ganancias se divide por la suma de las ventas.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_calculations.png)

## Agregar hojas con otras visualizaciones

Para crear rápidamente varias visualizaciones diferentes a partir de una lente, agregue hojas en Pregunte a los datos.

En la parte inferior de la página web, realice cualquiera de las siguientes acciones:

- Haga clic en el icono Agregar hoja a la derecha de las hojas con nombre.
    
    ![Pestañas de hoja etiquetadas como Hoja 1 y Hoja 2, con un botón para agregar una nueva hoja.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_sheets.png)
- Haga clic con el botón derecho en el nombre de una hoja y seleccione Duplicar o Eliminar.
    
    (Para cambiar el nombre de las hojas desde Pregunte a los datos, debe guardarlas en un nuevo libro de trabajo).

## Comparta visualizaciones de Pregunte a los datos por correo electrónico, Slack o un enlace

Puede compartir rápidamente visualizaciones de Pregunte a los datos con cualquier persona que tenga acceso a una lente.

1. En la esquina superior derecha del navegador, haga clic en Compartir.
    
    ![Icono Compartir](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_link.png)
2. Siga uno de estos pasos:

- Para compartir la visualización por correo electrónico o Slack, escriba los nombres de usuario en el cuadro de texto. (El administrador de Tableau debe configurar previamente la integración de correo electrónico y Slack).
- Para copiar una URL que pueda pegar en correos electrónicos personalizados y otros mensajes, haga clic en Copiar enlace.

**Sugerencia:** Para encontrar sus notificaciones de Slack, lea [Recibir notificaciones, buscar y compartir con la aplicación de Tableau para Slack](https://help.tableau.com/current/pro/desktop/es-es/slack_tableau.htm).

## Enviar comentarios al propietario de la lente

Si tiene preguntas sobre la estructura de una lente o la mejor manera de usarla con Pregunte a los datos, puede enviar comentarios directamente al autor. (Esta opción está habilitada de forma predeterminada, pero los autores de las lentes pueden deshabilitarla).

1. A la izquierda del cuadro de consulta de Pregunte a los datos, haga clic en el icono Consejos de Pregunte a los datos.
    
    ![Pasar el cursor sobre el icono de información que muestra la descripción emergente con sugerencias de Pregunte a los datos.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_tips_button.png)
2. En la parte inferior del cuadro de diálogo de consejos, haga clic en Contactar con el autor de la lente.

## Sugerencias para consultas adecuadas

Cuando estructure las preguntas de Pregunte a los datos, aplique estos consejos para conseguir mejores resultados.

- **Use palabras clave**: por ejemplo, en lugar de “Quiero ver todos los países donde están estos”, pruebe con “por aeropuerto y país”.
- **Use palabras exactas para los nombres de campos y valores**: por ejemplo, si la lente contiene los campos “Código de aeropuerto”, “Nombre de aeropuerto” y “Región de aeropuerto”, especifíquelos por nombre.
- **Vea una lista clasificada**: Pregunte a los datos asigna términos como “best” (mejor) y “worst” (peor) a “Primera posición” y “Última posición” respectivamente. Si quiere ver clasificaciones más amplias, use en su lugar “high” (alto) y “low” (bajo). Por ejemplo, escriba “houses with low sale prices” (casas con precios de venta bajos).
- **Consulte cálculos de tabla**: en las expresiones de consulta para campos de cálculo de tabla, tenga en cuenta que no puede filtrar, limitar o incluir “diferencia interanual”.
- **Enmarque valores demasiado largos entre comillas**: si quiere analizar valores de campo largos que contienen saltos de línea, tabuladores o más de 10 palabras, escríbalos entre comillas. Para mejorar el rendimiento, Pregunte a los datos no indexa campos de esa longitud, ni nada más allá de los primeros 200 000 valores de campo únicos.

## Otros artículos de esta sección