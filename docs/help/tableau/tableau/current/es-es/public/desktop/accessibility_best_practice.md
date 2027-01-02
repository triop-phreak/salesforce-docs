---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3ab8ebe87e20207993958a9daa4622faad5d5da7ad244de49c20e1632ff7fbe
title: Procedimientos recomendados para diseñar vistas accesibles
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/accessibility_best_practice.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/accessibility_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 020e68e041d0a52b6da29cca77bea00d8ff37c7d8668800170209aa2edd66df3
description: Design guidelines for building WCAG 2.2 AA-compliant Tableau views using color, titles, captions, and layout.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Procedimientos recomendados para diseñar vistas accesibles

Ha creado una vista fantástica y quiere que sea más accesible para que todos los usuarios puedan ver y comprender los datos.

Tableau admite varios controles para crear vistas accesibles. Estos controles se ajustan con los requisitos de la Sección 508 de EE. UU. y las directrices de accesibilidad de contenido web (WCAG 2.2 AA). Asegúrese de que el contenido compartido desde Tableau Cloud o Tableau Server sigue los pasos de [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm) y se ajusta a los siguientes principios WCAG 2.2 AA:

- **Perceptible**: la información y los componentes de la interfaz de usuario se deben presentar a los usuarios de una manera que puedan percibir. Considere la opción de incluir textos y métodos alternativos para presentar el contenido.
- **Operable**: la navegación y los componentes de la interfaz de usuario deben ser accesibles por parte de los usuarios desde los distintos dispositivos o métodos que empleen para interactuar con la vista.
- **Comprensible**: la información presentada en la vista debe ser comprensible para los usuarios. Por ejemplo, utilizando nombres que sean fáciles de distinguir y etiquetas para los distintos elementos que aparecen en la vista

Siga los procedimientos recomendados que se describen en este artículo y en [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm) para crear vistas a las que puedan acceder todos los usuarios una vez publicadas en Tableau Server o Tableau Cloud.

## Hágalo fácil

**Principio WCAG 2.1 AA:** comprensible

Es posible que tenga una gran cantidad de información que desee comunicar con la vista. Sin embargo, la comprensión de las vistas densas o su navegación mediante un lector de pantalla o un teclado puede ser difícil. Gracias a las siguientes directrices, puede seguir comunicando todo lo que quiera sin tener que agobiar a los usuarios con una vista saturada.

- Agregue los datos siempre que pueda con el objetivo de reducir el número de marcas mostradas. Si se muestran más de 1000 marcas en la vista, es posible que la vista se represente con el servidor, y no con el navegador. Además, las vistas representadas por el servidor todavía no cumplen las directrices WCAG.
    
    Los usuarios también pueden acceder a la página Ver datos (habilitada de forma predeterminada) para revisar los datos subyacentes de las marcas. También pueden descargar los datos desde esa página en una aplicación accesible para visualizarlos de ese modo.
    
    **Ejemplo**: en este ejemplo aparecen dos vistas de gráficos de barras diferentes para mostrar la diferencia entre una vista detallada y una vista agregada.
    
    <table><tbody><tr><th style="text-align: left;">Sin accesibilidad fácil: demasiadas marcas</th><th style="text-align: left;">Más accesible: vista agregada</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/notaccessible_5000marks.png" alt="Gráfico de columnas con 5000 marcas"></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/accessibilitycompliant_aggregated.png" alt="Gráfico de columnas con etiquetas de texto y menos marcas"></td></tr><tr><td><ul><li><p>Este nivel de detalle tan concreto hace que la vista sea difícil de comprender.</p></li><li><p>La vista muestra más de 5000 marcas y no incluye suficiente texto para indicar lo que representan las distintas marcas.</p></li><li><p>Es demasiado difícil de utilizar para los usuarios que emplean lectores de pantalla.</p></li></ul></td><td><ul><li><p>En este ejemplo se muestra la misma vista con los datos agregados a un nivel superior.</p></li><li><p>Los puntos de datos clave se siguen incluyendo, pero ahora resultan más fáciles de leer y comprender para los usuarios.</p></li><li><p>El número de marcas se reduce de más de 5000 a unas 20.</p></li><li><p>Los usuarios pueden seguir leyendo los datos subyacentes de las marcas situando el foco en la vista y pulsando <span class="uicontrol">Entrar</span> para abrir la página <span class="uicontrol">Ver datos</span>.</p></li></ul></td></tr></tbody></table>
- Plantéese elementos gráficos simples (gráficos de barras o gráficos de líneas, por ejemplo), que le permiten utilizar texto, colores y formas para añadir más contexto a la vista.
- Limite el número de marcas a solo las que destaquen los puntos de datos más importantes.

Para obtener información y ejemplos sobre cómo crear este tipo de vista, consulte [Hágalo fácil](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm#SimpleAggregated) en [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm).

## Títulos y subtítulos

**Principio WCAG 2.1 AA:** perceptible y comprensible

Si se introduce un texto descriptivo adecuado en los títulos y subtítulos, los usuarios que utilizan alguna de las tecnologías de asistencia tendrán más contexto y podrán comprender los datos que hay en la vista. Aplique las siguientes directrices para adaptar la naturaleza visual de Tableau a fin de satisfacer las necesidades de todos los usuarios.

- Considere sus vistas como un suplemento del texto empleado para describirlo.
- Utilice texto en los títulos y subtítulos para describir las visualizaciones y lo que está mostrando.
- Emplee un vocabulario que sea sencillo y fácil de entender. Procure no utilizar argot, siglas ni abreviaturas.
- No incluya palabras como "imagen de" o "fotografía de" en las descripciones de texto, ya que los lectores de pantalla a veces incluyen esta información.
- Procure no utilizar todas las letras en mayúscula (por ejemplo, en encabezados o títulos), ya que pueden resultar difíciles de leer.
    
    **Ejemplo:** en este ejemplo se muestran dos gráficos de barras diferentes. Uno con muy poco texto y el otro con títulos y subtítulos para añadir contexto.
    
    <table><tbody><tr><th style="text-align: left;">Sin accesibilidad fácil: texto demasiado pequeño</th><th style="text-align: left;">Más accesible: añadir texto descriptivo para proporcionar contexto</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/accessibility_NoTitlesandCaptions.png" alt="Gráfico de columnas con texto mínimo"></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/accessibility_MoreTitlesandCaptions.png" alt="Gráfico de columnas con títulos y subtítulos agregados"></td></tr><tr><td><ul><li><p>Un título de una sola palabra no es lo suficientemente descriptivo.</p></li><li><p>Las marcas se diferencian por el tamaño y el color. Pero si no hay ningún texto adicional, el contexto de estas marcas puede resultar difícil de comprender.</p></li><li><p>No hay ningún subtítulo o texto explicativo que describan esta vista.</p></li></ul></td><td><ul><li><p>En este ejemplo se muestra la misma vista, con la diferencia de que incluye otro texto explicativo en el título y en el subtítulo.</p></li><li><p>Se utilizan los mismos diferenciadores de tamaño y la misma escala de colores de contraste, pero se han añadido etiquetas a las marcas de la barra para proporcionar más contexto.</p></li></ul></td></tr></tbody></table>

Para obtener información y ejemplos sobre cómo crear una vista que incluya texto para el contexto, consulte [Mostrar más texto y hacer que sea útil](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm#UseText) en [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm).

## Texto adicional

**Principio WCAG 2.1 AA:** perceptible y comprensible

Si se usa texto en vez de solo título y un subtítulo, los usuarios podrán comprender el contexto de lo que se está mostrando; además, describe la relación existente entre los distintos controles (como las leyendas y los filtros) y los datos.

Aplique estas directrices a la hora de añadir algún texto adicional:

- Utilice algún texto en los encabezados de las leyendas o filtros para describir el control y su función. También puede utilizar zonas de texto en un dashboard para añadir contexto a las visualizaciones y así describir mejor lo que se está mostrando.
- Agregue texto alternativo (alt text) a las visualizaciones. Tableau comenzó a generar automáticamente texto alternativo para visualizaciones en Tableau 23.1. En Tableau 23.2 y versiones posteriores, puede editar el texto alternativo generado automáticamente para agregar contexto que sea importante para su audiencia.
- Haga referencia a los controles por etiqueta siempre que pueda. Por ejemplo, si cambia la etiqueta de una leyenda de **Subcategoría** a **Clave de color para tipo de producto**, los usuarios entenderán la relación existente entre los controles y los datos.
- Si incluye algún texto de vínculo en la vista, utilice texto que describa adónde dirigirá el vínculo al usuario. Por ejemplo, utilice un texto de vínculo como “Estadísticas sobre el calentamiento global 1990-2020”. Evite usar palabras como "Haga clic aquí, "Más" o "Más información". Estos ejemplos de textos de vínculo son demasiado genéricos y pueden confundir a los usuarios.
- **Ejemplo:** en este ejemplo se muestran dos gráficos de burbujas. Una vista usa solo el texto que se muestra de forma predeterminada al crear una vista y una vista tiene texto adicional que agrega contexto en toda la vista para ayudar a transmitir el significado.
    
    <table><tbody><tr><th style="text-align: left;">Sin accesibilidad fácil: texto demasiado pequeño</th><th style="text-align: left;">Más accesible: texto más descriptivo</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/accessibility_no_text1.png" alt="gráfico de burbujas con muy poco texto"></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/access_helptextbulbblechart1.png" alt="gráfico de burbujas con título, subtítulos y más texto"></td></tr><tr><td><ul><li><p>Esta vista utiliza el texto predeterminado únicamente para el título de la hoja y las etiquetas predeterminadas para los filtros y la leyenda.</p></li><li><p>Las marcas solo se diferencian por el tamaño y el color.</p></li><li><p>La vista no incluye ningún subtítulo o texto explicativo que proporcionen algo de contexto.</p></li></ul></td><td><ul><li><p>En este ejemplo se muestra la misma vista, con la diferencia de que incluye otro texto explicativo.</p></li><li><p>Se ha añadido texto adicional al título y al subtítulo para explicar la relación de las marcas y proporcionar más contexto sobre lo que muestra la vista.</p></li><li><p>Se han añadido etiquetas de marca para mostrar las cifras de las ganancias de manera que los usuarios no tengan que basarse solo en el color para comprender esta información.</p></li></ul></td></tr></tbody></table>

Para obtener información y ejemplos sobre cómo crear una vista que incluya texto adicional para el contexto, consulte [Mostrar más texto y hacer que sea útil](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm#UseText) y [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm#Edit) en [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm).

## Color y contraste

**Principio WCAG 2.1 AA:** perceptible y comprensible

Puede aplicar colores para distinguir las distintas marcas de la vista. Sin embargo, para los usuarios con discapacidad visual, el color por sí solo no siempre proporciona una distinción suficiente. Usar demasiados colores es muy complicado cuando hay muchas marcas en una vista. Use estas directrices a la hora de añadir color a las vistas:

- Tableau proporciona una paleta para daltónicos que se puede utilizar para seleccionar los colores adecuados para la vista. Para cualquier paleta de colores que utilice, intente proporcionar suficiente contraste y asignar unos colores que sean diferentes en el espectro claro-oscuro.
- En cuanto a las marcas de líneas, utilice otras opciones, como las formas, el tamaño y las etiquetas, para distinguirlas.
- Utilice herramientas de [análisis de contraste](https://www.paciellogroup.com/resources/contrastanalyser/) para seleccionar los mejores colores de texto y fondos con proporciones de contraste suficientes. Asegúrese de que el contraste de color del texto sea considerable y de que cumpla las normas de proporción de contraste de 4.5:1 (3:1 para los textos grandes).
    
    **Ejemplo:** En este ejemplo se muestran dos gráficos de líneas. Uno que utiliza los colores solo para diferenciar las líneas y otro que utiliza colores más adecuados y formas para diferenciar las marcas.
    
    <table><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Sin accesibilidad fácil: uso de solo colores para diferenciar las marcas</th><th style="text-align: left;">Más accesible: uso de colores y formas para diferenciar las marcas</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/accessibility_badcolor.png" alt="gráfico de líneas que muestra solo el color para diferenciar las marcas"></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/accessibility_colorshape.png" alt="gráfico de líneas que usa colores y formas para diferenciar las marcas"></td></tr><tr><td><ul><li><p>Esta vista utiliza solo color para distinguir las líneas.</p></li><li><p>Las marcas de la vista no utilizan una paleta de colores totalmente accesible para los usuarios que tienen alguna discapacidad visual.</p></li></ul></td><td><ul><li><p>En este ejemplo se muestra la misma vista, aunque se utilizan tanto el color como la forma para identificar las marcas.</p></li><li><p>Una leyenda de color y una leyenda de forma con títulos claros identifican lo que representan en la vista los colores y las formas.</p></li></ul></td></tr></tbody></table>

Para obtener información y ejemplos sobre cómo crear una vista que utilice colores para distinguir las marcas, consulte [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm#ColorContrast) en [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm).

## Publicar la vista

**Principio WCAG 2.1 AA:** perceptible, operable y comprensible

Para que los usuarios puedan utilizar una vista, publíquela en Tableau Server o Tableau Cloud. A continuación, en el menú de la barra de herramientas, haga clic en Compartir. Los usuarios pueden interactuar con la vista y los botones de la barra de herramientas utilizando un lector de pantalla o un teclado. Para obtener más información, consulte [Accesibilidad del teclado para Tableau en la Web](https://help.tableau.com/current/public/desktop/es-es/access_keyboard_navigation.htm).

Para obtener información sobre cómo publicar e incrustar libros de trabajo, buscar el código de inserción y desactivar la barra de herramientas, consulte [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm#Publish) en [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm).