---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ec91c8ec1abfd177cbc60bc2333f0dbe01b3960915347484104084bf9169eea
title: "Ejemplo: una historia que examina una tendencia"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/story_example.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/story_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93a0174f74d3d18ffc6277959051a337dbf38aec8794ec122909ed4ed686f8bb
description: Walk through building a story that examines an earthquake trend.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Ejemplo: historia de tendencias de terremotos

El ejemplo de este artículo le guía a lo largo de la creación de una historia sobre las tendencias de los terremotos con el tiempo.

La característica de historia de Tableau es una excelente forma de mostrar este tipo de análisis, ya que tiene un formato paso a paso que permite llevar a la audiencia a lo largo del tiempo.

En lugar de mostrar cómo crear todas las vistas y dashboards desde cero, se empieza a partir de un libro de trabajo existente.Lo que va a hacer es unir la historia.Para seguir la historia y acceder a las vistas y dashboards ya creados, descargue el siguiente libro de trabajo de Tableau Public: [Historia de tendencias de terremotos](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/EarthquakeTrendStory2/Finished-Earthquakestory).

## Enmarcar la historia

Una historia exitosa está bien enmarcada, es decir, su propósito está claro.En este ejemplo, el propósito de la historia es responder a la siguiente pregunta: ¿se están volviendo más habituales los grandes terremotos?

Se pueden adoptar varios enfoques (consulte [Procedimientos recomendados para contar las mejores historias](https://help.tableau.com/current/public/desktop/es-es/story_best_practices.htm) para obtener una lista), pero el empleado aquí como enfoque general es Cambio a lo largo del tiempo, porque funciona muy bien para responder a preguntas sobre tendencias.A medida que cree la historia observará que se mezclan otros tipos de historias de datos, como Desglose y Datos inusuales, para respaldar el enfoque general.

## Crear la historia

### Crear una hoja de trabajo de la historia

1. Use Tableau Desktop para abrir el libro de trabajo que ha descargado, llamado Historia de tendencias de terremotos.
    
    Si también tiene Tableau Server o Tableau Cloud, y quiere realizar el trabajo de creación en la Web en lugar de hacerlo en Tableau Desktop, publique el libro de trabajo en su servidor de Tableau, haga clic en Libros de trabajo, seleccione el libro de trabajo y, en Acciones, haga clic en Editar libro de trabajo.
    
    Una vez abierto el libro de trabajo, verá que tiene tres dashboards.Usará estos dashboards para crear su historia.El libro de trabajo también tiene una versión de la historia.
    
    **Consejo**: para ver las vistas individuales de un dashboard, haga clic con el botón derecho en la pestaña del dashboard y seleccione Mostrar todas las hojas.
2. Haga clic en la pestaña Historia nueva.
    
    ![Icono de nueva historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_new_story.png)
    
    Tableau abre una nueva hoja de trabajo como punto de partida.
    
    ![Un lienzo en blanco para un punto de la historia en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/story_example_new_sheet.png)
3. Haga clic con el botón derecho en la pestaña Historia 2, elija Cambiar nombre de la hoja y escriba Historia de terremotos como nombre de la hoja de trabajo.

### Indicar la pregunta

Los títulos de la historia están a la vista en todo momento, lo que resulta útil para mantener el propósito de la historia en un lugar central.De forma predeterminada, Tableau usa el título de la historia como nombre para la hoja de trabajo.En Tableau Desktop puede cambiarlo del siguiente modo:

1. Haga doble clic en el título.
2. En el cuadro de diálogo Editar, sustituya <Nombre de la hoja> por lo siguiente:
    
    **¿Están aumentando los grandes terremotos?**
3. Haga clic en Aceptar.
    
    Si está realizando trabajo de creación en Tableau Server o Tableau Cloud, la pestaña de la historia es el único lugar donde puede cambiar el título.

### Comenzar por lo general

Para ayudar a orientar a la audiencia, el primer punto de la historia que cree mostrará el punto de vista más amplio posible: todos los terremotos, en todo el planeta.

1. En el panel Historia, haga doble clic en el dashboard Mapa para colocarlo en la hoja de la historia.Si está usando Tableau Desktop, también puede añadir vistas y dashboards a una hoja de la historia mediante arrastrar y colocar.
    
    ![Un mapa con filtros configurados para mostrar los terremotos del 27 de noviembre de 1981 con una magnitud de 4000.](/tableau/current/es-es/public/desktop/es-es/Img/story_example_point1.png)
    
    Observe que hay una barra de desplazamiento horizontal y que la leyenda no se muestra totalmente.
    
    ![Una barra de desplazamiento horizontal en la que la leyenda no se muestra totalmente.](/tableau/current/es-es/public/desktop/es-es/Img/story_example_not_fitting.png)
    
    Hay una opción especial que se puede usar en los dashboards para que evitar esto suceda.
2. Seleccione el dashboard Mapa y en Tamaño, en el panel Dashboard, seleccione Ajustar a Historia de terremotos.Esta opción está diseñada para ajustar el tamaño de los dashboards al tamaño perfecto para una historia.
    
    ![Un menú desplegable que ofrece opciones de tamaño preestablecidas y personalizadas.](/tableau/current/es-es/public/desktop/es-es/Img/story_example_fittostory.png)
    
    Vuelva a mirar la Historia de terremotos.Verá que su tamaño se ha ajustado y que la barra de desplazamiento ya no está.
3. Si utiliza Tableau Desktop, añada una descripción para este punto de la historia, como _Desde 1973 se han registrado exactamente 131 834 terremotos de magnitud 4,0 o superior_.
4. Añada un texto de subtítulo al hacer clic en el área que indica Escriba el texto de descripción del punto de la historia aquí.
5. Haga clic en Actualizar en el subtítulo para guardar los cambios realizados en el punto de la historia.
    
    ![Un mapa global que señala la ubicación de eventos sísmicos que registran una magnitud de 4,0 o superior.](/tableau/current/es-es/public/desktop/es-es/Img/story_example_story_update.png)

### Desglosar

Al igual que el argumento de una buena novela tiene que avanzar en la acción, una historia de datos también.A partir del siguiente punto de la historia, usará la técnica del desglose para reducir el ámbito de la historia y seguir avanzando en la narrativa.

1. Para usar el primer punto de la historia como línea de base del siguiente, haga clic en Duplicar en Nuevo punto de la historia a la izquierda.
    
    ![Un menú "Historia" te permite crear un nuevo Storypoint o seleccionar uno de los dashboards existentes.](/tableau/current/es-es/public/desktop/es-es/Img/story_example_duplicate.png)
2. Cambie el filtro Magnitud a 7,000 – 9,100 de modo que el mapa filtre los terremotos más pequeños.El mapa hace una panorámica para mostrar el "[Anillo de fuego](https://earthquake.usgs.gov/learn/gloss)", donde se han producido la mayoría de los terremotos más importantes.
3. Añada un subtítulo, como _Unos dos terremotos al año se consideran "graves"_
4. Si utiliza Tableau Desktop, edite la descripción para explicar lo que ha hecho en este punto de la historia.Por ejemplo: _de los más de 130 000 terremotos registrados desde 2004, solo 174 fueron de magnitud 7,0 o superior, unos dos terremotos graves al año.Sin embargo muchas personas se preguntan si los terremotos se están produciendo con más frecuencia._
5. Haga clic en Actualizar en la barra de herramientas de la historia que se encuentra sobre el subtítulo para guardar los cambios.
    
    ![Proceso para agregar un punto de historia a la hoja de historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_earthquake2.png)

En el siguiente punto de la historia se va a profundizar aún más, limitando el enfoque de modo que se centre en un tipo concreto de terremoto, el "megaterremoto".

1. Haga clic en Duplicar en el segundo punto de la historia para usarlo como línea de base para el tercero.
2. Cambie el filtro Magnitud a 8,000 – 9,100 de modo que el mapa filtre todo excepto los megaterremotos.
3. Añada el subtítulo y el texto de descripción.
    
    - Subtítulo: _estos megaterremotos han conseguido mucha atención_.
    - Descripción (solo Tableau Desktop): _los recientes megaterremotos de magnitud 8,0 y superior han ocasionado daños considerables y pérdida de vidas.__Los maremotos junto a Indonesia y Japón, además, han ocasionado tsunamis que han matado a varios miles de personas._
4. Haga clic en Actualizar para guardar los cambios.
    
    ![Un mapa del mundo que muestra dieciséis terremotos de magnitud 8,0 o mayor.](/tableau/current/es-es/public/desktop/es-es/Img/story_earthquake3.png)

### Resaltar los datos inusuales

En los dos puntos de la historia siguientes se va a hacer partícipe aún más a los usuarios al examinar puntos de datos del extremo de la escala: los dos terremotos más mortíferos de la historia reciente.

1. Como ha hecho antes, use Duplicar para crear un nuevo punto de la historia como punto de partida.
2. Ajuste Magnitud a 9,000–9,100 y solo verá dos puntos de datos.
3. Seleccione una de las marcas, como el terremoto y tsunami del Océano Índico de 2004 que tuvo una magnitud de 9,1.
4. Use la herramienta Panorámica del menú Mapas para centrarlo en el punto de la historia.
    
    ![Un mapa del mundo con la función panorámica resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/story_earthquake4.png)
5. Añada el subtítulo y el texto de descripción.Por ejemplo:
    
    - Subtítulo: _terremoto y tsunami del Océano Índico de 2004_.
    - Descripción (solo Tableau Desktop): _el terremoto de 2004 del Océano Índico fue un megaseísmo submarino que tuvo lugar el 26 de diciembre de 2004.__Es el tercer mayor terremoto registrado y tuvo la duración de falla más larga observada jamás, entre 8,3 y 10 minutos._
6. Haga clic en Actualizar para guardar los cambios.
7. Repita los pasos anteriores para el terremoto y tsunami japonés de 2011 con lo siguiente como subtítulo y texto de descripción.
    
    - Subtítulo: _terremoto y tsunami de Japón de 2011_
    - Descripción (solo Tableau Desktop): _el terremoto de 2011 frente a la costa de Tõhoku fue un megaseísmo submarino de magnitud 9,0.__Fue el terremoto conocido más potente ocurrido en Japón y el quinto jamás registrado._
    
    Observe que ya ha creado una historia visual atrayente con un solo dashboard, simplemente filtrando los datos y acercando el mapa y realizando panorámicas.
    
    ![Una representación visual del terremoto de Tōhoku de 2011, que sacudió la costa oriental de Honshu, Japón, con una magnitud de 9,0.](/tableau/current/es-es/public/desktop/es-es/Img/story_earthquake5.png)
    
    No obstante, aún no se ha respondido a la pregunta clave: ¿Están aumentando los grandes terremotos?Los siguientes puntos de la historia profundizarán en ese ángulo.

### Mostrar una tendencia

En el siguiente punto de la historia se pasará a un gráfico de líneas (el dashboard Línea de tiempo) para mostrar a la audiencia una tendencia detectada al crear inicialmente las vistas y los dashboards.

1. Pase de la historia que está creando al dashboard Línea de tiempo.
    
    ![Historia con el dashboard de línea de tiempo resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/story_example_switch.png)
2. En el dashboard Línea de tiempo, establezca el tamaño en Ajustar a Historia de terremotos.
3. Vuelva a la historia y haga clic en En blanco para crear un punto de la historia desde cero.
4. Haga doble clic en el dashboard Línea de tiempo para añadirlo a la hoja de la historia.
    
    Desde 1973 se están notificando cada vez más terremotos.De hecho, la cifra ha aumentado considerablemente.
5. Añada un subtítulo, como: _cada vez se detectan más terremotos_
6. Use Arrastrar para añadir texto para añadir una descripción de la tendencia (solo Tableau Desktop): _Desde 1973 se ha producido un aumento continuo en el número de terremotos registrados.__A partir de 2003 la tendencia se ha acelerado._
    
    ![Un gráfico de líneas que representa el aumento constante en el recuento de terremotos documentados desde 1973.](/tableau/current/es-es/public/desktop/es-es/Img/story_earthquake6.png)

### Ofrecer el análisis

Gracias a su trabajo anterior en esta historia con el **dashboard Mapa**, sabe que hay diferencias regionales en la frecuencia de los terremotos.En el siguiente punto de la historia, usará el dashboard Línea de tiempo por región, que desglosa los terremotos por región y añade líneas de tendencia, lo que ayuda a reducir la variabilidad de los datos.

1. Haga clic en En blanco para crear una nueva hoja de la historia.
2. Haga doble clic en el dashboard Línea de tiempo por región en la hoja de la historia.La región Asia-Pacífico destaca claramente.
3. Añada un subtítulo y luego use Arrastrar para añadir texto para añadir un comentario que señale el elevado número de terremotos en la región Asia-Pacífico.
    
    - Subtítulo: _especialmente en la zona oriental de la costa del Pacífico_.
    - Descripción (solo Tableau Desktop): _una clasificación aproximada de los terremotos en regiones geográficas (por longitud) muestra que el aumento más significativo en el número de terremotos registrados se ha producido en torno a la costa del Pacífico._
    
    ![Un gráfico de líneas que representa la frecuencia de los terremotos en varias regiones del mundo desde 1974 hasta 2012.](/tableau/current/es-es/public/desktop/es-es/Img/story_earthquake7.png)

### Responder a la pregunta

Hasta ahora, la historia de datos ha determinado que la frecuencia de los terremotos en la costa del Pacífico ha aumentado desde 1973, pero la pregunta original era si los grandes terremotos son más frecuentes.

Para responder a esta pregunta, en el último punto de la historia se filtrarán los terremotos más débiles y se verá cuál es la línea de tendencia resultante.

1. Haga clic en Duplicar para crear una nueva hoja de la historia.
2. Establezca el filtro Magnitud en 5,000–9,100.Observe que las líneas de tendencia se aplanan, aunque siga habiendo un ligero aumento.
3. Añada un subtítulo y luego use Arrastrar para añadir texto para añadir la respuesta al punto de la historia.
    
    Subtítulo: _pero la tendencia en lo que respecta a los grandes terremotos no está tan clara_.
    
    Descripción (solo Tableau Desktop): _parece que los grandes terremotos aumentan ligeramente.__No obstante, debería investigarse más para determinar si esta tendencia es real o se debe a un pequeño número de terremotos excepcionalmente potentes._
    
    ![Un gráfico de líneas de los terremotos ocurridos entre 1974 y 2012.](/tableau/current/es-es/public/desktop/es-es/Img/story_earthquake8.png)
    
    Como suele suceder con las historias de datos, esta historia termina con más preguntas.
    
    Sí, hay una tendencia, pero es leve.Se han registrado más grandes terremotos (magnitud 5,000 - 9,100) en los últimos años, especialmente en la región Asia-Pacífico, pero ¿podría ser una variación natural?Ese podría ser un buen tema para otra historia.