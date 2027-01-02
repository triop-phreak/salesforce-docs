---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95a0be83ad8b60084118c4038e06ed6ec0522cbcd25139acec28ba2f384c7a37
title: Crear paletas de colores personalizadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a75e9155465a24e2c71151e29cdf20accabb3ce163f6db1fb697f7c245fdccf0
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear paletas de colores personalizadas

Tableau Desktop viene instalado con muchas paletas de colores prediseñadas que son efectivas para visualizar datos.También tiene la opción de crear y usar sus propias paletas de colores personalizadas, que pueden ser útiles para fines de marca.

En Tableau versión 2025.3 o posteriores, puede crear una paleta de colores personalizada directamente en el flujo de su trabajo en Tableau Desktop.En versiones anteriores de Tableau Desktop, puede crear una paleta de colores personalizada modificando el archivo preferences.tps que viene instalado con su versión de Tableau.

En la versión 2026.1 o posterior de Tableau, los usuarios de los sitios habilitados para Tableau Agent pueden generar paletas de colores personalizadas utilizando descripciones en lenguaje natural.Por ejemplo, puede pedirle a Tableau Agent que cree una paleta basada en un tema específico, como “amanecer”.

Tableau ofrece tres tipos de paletas de colores:

Categórica: Para campos discretos sin un orden inherente (por ejemplo, nombres de productos y categorías), asignando un color único a cada elemento.

Divergente: Para campos continuos, utiliza dos colores contrastantes que irradian desde un punto medio neutro (por ejemplo, blanco o gris claro) para mostrar datos cuantitativos con valores positivos y negativos, o desviaciones de una línea base.La intensidad del color significa magnitud.

Secuencial: Para campos continuos, utiliza un solo color con intensidad variable para representar un rango de valores cuantitativos, ideal para datos con una progresión natural (por ejemplo, de baja a alta, todos positivos o todos negativos).

## Crear una paleta de colores personalizada directamente en un libro de trabajo de Tableau (Tableau versión 2025.3 y posteriores)

En Tableau Desktop, las paletas de colores personalizadas se pueden crear de varias formas.Los métodos más utilizados son a través del cuadro Codificación por color en la tarjeta Marcas o a través del menú Formato de libro de trabajo, al que se accede a través de la barra de herramientas.

### Acceder a paletas de colores personalizadas a través de Color en la tarjeta Marcas

En una hoja de trabajo de Tableau, arrastre y suelte un campo en Color en la tarjeta Marcas.

Seleccione Color en la tarjeta Marcas.

Seleccione Editar colores...  
![Opción Editar colores de la tarjeta Marcas.](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_EditColors.png)  

En el cuadro de diálogo Editar colores, expanda el menú desplegable de la paleta de colores, desplácese hasta el final y seleccione Crear paleta personalizada.

#### Generar una paleta de colores personalizada con Tableau Agent (Tableau versión 2026.1 y posteriores)

Si su sitio está habilitado para Tableau Agent, puede generar paletas de colores personalizadas utilizando solicitudes de lenguaje natural.

Para obtener más información sobre cómo conectar su sitio con Tableau Agent, consulte [Crear vistas y explorar datos con Tableau Agent.](https://help.tableau.com/current/pro/desktop/es-es/desktop_einstein.htm#get-started-with-tableau-agent)

1. Siga los pasos para crear una paleta personalizada.

1. En el cuadro de diálogo Crear paleta personalizada, seleccione Generar automáticamente.
2. Describa la paleta que le gustaría agregar usando lenguaje natural.Por ejemplo, “Amanecer sobre la montaña”.
3. Seleccione Generar paleta.

Tableau genera automáticamente muestras de color basadas en la descripción de la paleta.Puede reordenar las muestras arrastrándolas y soltándolas, o eliminar una muestra de la paleta situando el cursor sobre ella y haciendo clic en el icono “X” que aparece.Repita el proceso descrito en los pasos 2 a 4 para añadir nuevas muestras al conjunto existente.

1. Cuando haya terminado de generar muestras, seleccione Añadir muestras.  
      
    ![El cuadro de diálogo Generar muestras automáticamente en el flujo de trabajo Crear paleta personalizada.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_colorpalette_AI.png)
2. Asigne un nombre a la paleta de colores personalizada.
3. Pulse Guardar.

##### Consejos para generar paletas de colores con Tableau Agent

Para obtener los mejores resultados al redactar solicitudes de paletas de colores personalizadas a Tableau Agent, siga estas directrices:

- **Sea específico y descriptivo:** En lugar de una sola palabra, utilice un tema detallado o una combinación de colores en su mensaje para proporcionar al agente más contexto.
- **Concéntrese en el lenguaje visual**: Asegúrese de que su solicitud utilice un lenguaje directamente relevante para el color y evite descripciones vagas.
- **Vigile el límite de caracteres:** Las solicitudes están limitadas a un máximo de 1024 caracteres.
- **Verifique el acceso**: La funcionalidad de Tableau Agent solo está disponible en sitios habilitados para agentes cuando haya iniciado sesión. Si se produce un error de acceso, póngase en contacto con su administrador para confirmar que la funcionalidad está activa en su sitio y que ha iniciado sesión correctamente.

**Nota importante sobre la revisión:** Revise siempre las paletas generadas por IA antes de agregarlas.Es posible que estas paletas no se adhieran automáticamente a los estándares de accesibilidad, los requisitos de contraste de color o las pautas específicas de marcas comerciales.Asegúrese de que las muestras satisfagan sus necesidades de marca y visibilidad.

#### Crear una paleta de color personalizada categórica

Las paletas de colores categóricas ofrecen varios colores diferenciados que se pueden asignar a dimensiones discretas.Por ejemplo, cuando se coloca una dimensión discreta (por ejemplo, Región) en la tarjeta Color, Tableau aplica una leyenda de color categórica.  
![Crear un cuadro de diálogo de paleta personalizada para una paleta de colores categórica.](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_CreateCategorical.png)  

1. Asigne un nombre a la paleta de colores personalizada.
2. Elija si desea crear una paleta basada en una paleta precargada o en ninguna.
3. Seleccione Pegar muestras para introducir varios códigos hexadecimales o valores RGB, o seleccione Añadir muestra para añadir colores individualmente.

En el cuadro de diálogo Añadir muestra, puede:

- Seleccione colores de las paletas Oscuro o Claro
- Introduzca un código hexadecimal
- Seleccione el signo más para agregar colores desde el selector de colores del sistema  
      
    ![Añadir un cuadro de diálogo de color que se abre al seleccionar Añadir muestra.](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_AddColorSwatch.png)

En el cuadro de diálogo del selector de color, puede:

- Introduzca un código hexadecimal
- Introduzca los valores Rojo/Verde/Azul (RBG) y Tono/Saturación/Valor (HSV)
- Seleccione un color del espectro del selector de color  
    ![](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_ColorPicker.png)

1. Seleccione Aceptar.
2. Siga añadiendo muestras hasta que haya creado su paleta de colores personalizada y guarde su trabajo.

Al ir al cuadro de codificación por color de la tarjeta Marcas, puede asignar colores de la paleta de colores personalizada a los campos de la visualización.

#### Crear una paleta de color personalizada secuencial

Una paleta secuencial muestra un solo color, que varía en intensidad.Debe especificar al menos los dos colores finales en el rango de colores secuencial.Tableau extrapolará los tonos intermedios.  
  
![Cuadro de diálogo Crear paleta personalizada para una paleta secuencial.](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_CreateSequential.png)

1. Asigne un nombre a la paleta de colores personalizada.
2. Elija si desea crear una paleta basada en una paleta precargada o en ninguna.
3. Escriba un código hexadecimal (sin el signo #) en el campo Código hexadecimal, seleccione una muestra vacía para usar el selector de color o seleccione Pegar muestras para introducir varios códigos hexadecimales o valores RGB.

#### Crear una paleta de color personalizada divergente

Una paleta divergente combina dos paletas secuenciales, que comparten un color central pero que varían en sus extremos.Este tipo de paleta emplea la intensidad de color (claridad u oscuridad) para indicar la magnitud numérica, mientras que la tonalidad específica (como el naranja o el azul) denota el rango del valor.Las paletas divergentes suelen usarse para mostrar las diferencias entre valores positivos y negativos.  
  
![Cuadro de diálogo Crear paleta personalizada para una paleta de colores divergente.](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_CreateDiverging.png)

1. Asigne un nombre a la paleta de colores personalizada.
2. Elija si desea crear una paleta personalizada basada en una paleta precargada o ninguna.
3. Escriba un código hexadecimal (sin el signo #) en el campo Código hexadecimal, seleccione una muestra vacía para usar el selector de color o seleccione Pegar muestras para introducir varios códigos hexadecimales o valores RGB.

#### Pegar muestras

Pegue varios códigos hexadecimales o valores RGB, separados por comas, para agregar varias muestras a la vez.  
  
![](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_ImportSwatches.png)

### Acceder a paletas de colores personalizadas a través del menú Formato

1. En el menú Formato, seleccione Libro de trabajo.
2. El panel Aplicar formato a libro de trabajo reemplaza el panel Datos de la izquierda y proporciona una serie de listas desplegables en las que puede cambiar la fuentes, el estilo de línea y las paletas de colores de un libro de trabajo.
3. Desplácese hasta Paletas de colores y expanda el menú junto al tipo de paleta de colores que desea agregar: Categórica, Divergente o Secuencial.  
      
    ![](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_ColorPalettes.png)
4. Desplácese por todas las paletas de colores disponibles hasta la parte inferior y seleccione Crear paleta personalizada.

### Eliminar o modificar una paleta de colores personalizada

1. En una hoja de trabajo de Tableau, seleccione Color en la tarjeta Marcas.
2. Seleccione Editar colores...
3. En el cuadro de diálogo Editar colores, expanda el menú desplegable de la paleta de colores y seleccione la paleta que desea eliminar o modificar.
4. En una paleta categórica, seleccione el icono del lápiz para modificar la paleta o seleccione el icono de la papelera para eliminar la paleta.  
    Para una paleta divergente o secuencial, expanda el menú a la derecha de la paleta seleccionada y luego seleccione Editar paleta personalizada o Eliminar paleta.  
      
    ![Cuadro de diálogo Editar colores ampliado para mostrar las funciones de edición y eliminación de una paleta de colores categórica.](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_Categorical.png)  
      
    ![Cuadro de diálogo Editar colores para una paleta cualitativa con opciones para modificar o eliminar una paleta personalizada.](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **Precaución**: No puede restaurar una paleta de colores personalizada eliminada.Se almacenan en el archivo de preferencias de Tableau.Si elimina una paleta de colores personalizada de Tableau Desktop, también se eliminará del archivo de preferencias.

1. En el cuadro de diálogo Editar paleta personalizada, puede cambiar un color seleccionando una muestra.Para eliminar un color de la paleta, seleccione la X que aparece al situar el cursor sobre él.  
      
    ![Capacidad para eliminar una muestra de una paleta de colores personalizada.](/tableau/current/es-es/public/desktop/es-es/Img/CustomColor_AddSwatch.png)

## Crear una paleta de colores personalizada modificando el archivo de preferencias (Tableau Desktop 2025.2 y anteriores)

En Tableau Desktop 2025.2 y versiones anteriores, puede crear y usar paletas de colores personalizados modificando el archivo Preferences.tps que se incluye con Tableau.

Cuando modifique Preferences.tps para añadir colores, use el formato HTML estándar para los colores nuevos (el código hexadecimal #RRGGBB o el formato Red Green Blue).Al guardar el libro de trabajo y reiniciar Tableau Desktop, los nombres de las paletas de colores que haya añadido a Preferences.tps aparecerán en la lista desplegable Seleccionar paleta de colores (cuadro de diálogo Editar color).Puede utilizar una paleta personalizada como con cualquier otra paleta.

### Acerca del archivo de preferencias

Puede añadir todas las paletas personalizadas que quiera al archivo Preferences.tps, cada una con todos los colores que quiera.Aunque no hay un límite para la cantidad de colores que se pueden agregar a cada paleta personalizada, el cuadro de diálogo Editar colores solo muestra 20 colores.Si necesita asignar manualmente más de 20 colores a los elementos de datos, puede crear varias paletas personalizadas con 20 colores o menos en cada paleta.

Cuando modifique Preferences.tps para añadir colores, use el formato HTML estándar para los colores nuevos (el código hexadecimal #RRGGBB o el formato Red Green Blue).Al guardar el libro de trabajo y reiniciar Tableau Desktop, los nombres de las paletas de colores que haya añadido a Preferences.tps aparecerán en la lista desplegable Seleccionar paleta de colores (cuadro de diálogo Editar color).Puede utilizar una paleta personalizada como con cualquier otra paleta.

**Nota**: Al editar el archivo Preferences.tps, asegúrese de utilizar comillas rectas (`' '` o `" "`) para delimitar el nombre y el tipo de paleta, en vez de usar las comillas inglesas (“ ” o ‘ ’).

### Editar el archivo de preferencias

El archivo Preferences.tps se encuentra en la carpeta Mi repositorio de Tableau que se crea cuando instala Tableau Desktop, probablemente ubicada en Documentos.El archivo de preferencias es un archivo XML básico que puede abrir en un editor de texto para modificarlo.Este es el aspecto de un archivo de preferencias sin editar:

![Menú de preferencias en el Bloc de notas con opciones básicas de navegación.](/tableau/current/es-es/public/desktop/es-es/Img/custom_color4.png)

**Para editar el archivo de preferencias:**

1. Vaya a la carpeta Mi repositorio de Tableau del directorio Documentos y abra el archivo **Preferences.tps** con un editor de texto.
2. Entre las categorías `workbook` de apertura y cierre, inserte las categorías `preferences` de apertura y cierre para que tenga este aspecto:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **Nota**: Si el archivo **Preferences.tps** ya tiene etiquetas de preferencias, no es necesario agregarlas nuevamente.

1. Siga uno de estos procedimientos para crear una paleta de colores personalizada insertando etiquetas `color-palette` entre las etiquetas `preferences` .Por ejemplo:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    Las paletas de colores pueden ser categóricas (`type="regular"`), secuenciales (`type="ordered-sequential"`), o divergentes (`type="ordered-diverging"`).
2. Para agregar más paletas, inserte otro conjunto de etiquetas `color-palette`.
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. Debe reiniciar Tableau Desktop para ver las nuevas paletas de colores.

### Crear una paleta categórica

Las paletas de colores categóricas contienen varios colores diferenciados que se pueden asignar a miembros de dimensiones discretas.Por ejemplo, cuando coloca una dimensión discreta (por ejemplo, Región) en la tarjeta Color, se usa la leyenda de color categórica.

![La leyenda con cuatro regiones codificadas por colores.](/tableau/current/es-es/public/desktop/es-es/Img/custom_color12.png)

En el archivo de preferencias, se encuentra una paleta categórica que es `type="regular"`.

Crear una paleta de colores categórica personalizada

A continuación se muestra un ejemplo de lo que se debe añadir entre las categorías `preferences` para añadir una paleta de colores categórica.Tenga en cuenta que el atributo `type` está especificado como normal, de forma que identifica esta paleta como categórica.

**Para crear una paleta de colores categórica personalizada:**

1. En el archivo **Preferences.tps**, localice las categorías "preferences" y pegue lo siguiente.Asegúrese de utilizar comillas rectas, no curvas, para delimitar el nombre y el tipo de paleta.
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>  
    <color>#1d437d</color>  
    <color>#e8762b</color>  
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. Guarde el archivo **Preferences.tps** y, a continuación, reinicie Tableau Desktop.
3. Abra una fuente de datos como, por ejemplo, Superstore - Sample.
4. En el panel Datos, arrastre una dimensión discreta (por ejemplo, **Región**) hasta **Color**.
5. Haga clic en la flecha del menú de leyenda de color y seleccione **Editar colores**.
    
    ![Menú contextual con opciones para editar colores, formatear leyendas, mostrar y editar títulos, resaltar elementos seleccionados, ordenar y ocultar una tarjeta.](/tableau/current/es-es/public/desktop/es-es/Img/custom_color9.png)
6. En el cuadro de diálogo Editar colores, vaya a la lista desplegable de paletas y seleccione la nueva paleta personalizada.
    
    ![Cuadro de diálogo Editar colores con opciones para seleccionar elementos de datos y asignar paletas de colores.](/tableau/current/es-es/public/desktop/es-es/Img/custom_color13.png)
7. Haga clic en el botón **Asignar paleta** para asignar los colores personalizados a su respectivo campo.
8. Haga clic en **Aceptar**.
    
    ![El cuadro de diálogo Editar colores para datos regionales con opciones para asignar y restablecer paletas.](/tableau/current/es-es/public/desktop/es-es/Img/custom_color5.png)

### Crear una paleta secuencial

Otro tipo de paleta es la de colores secuencial.Este tipo de paleta de colores se utiliza para campos continuos, normalmente para medidas.Normalmente, una paleta secuencial muestra un solo color, que varía en intensidad.

Debe especificar al menos los dos colores finales en el rango de colores secuencial.Tableau extrapolará los tonos intermedios.

![Un cuadro de diálogo para elegir una paleta de colores para los datos de ventas.](/tableau/current/es-es/public/desktop/es-es/Img/custom_color2.png)

Crear una paleta de colores secuencial personalizada

A continuación se muestra un ejemplo de lo que se debe añadir entre las categorías `preferences` para añadir una paleta de colores secuencial.Tenga en cuenta que el atributo `type` está especificado como `ordered-sequential`, de forma que identifica esta paleta como secuencial.

**Para crear una paleta de colores secuencial personalizada:**

1. En el archivo Preferences.tps, entre las categorías `preferences`, copie lo siguiente.Asegúrese de utilizar comillas rectas, no curvas, para delimitar el nombre y el tipo de paleta.
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
    <color>#eb912b</color>  
    <color>#eb9c42</color>  
    <color>#ebad67</color>  
    <color>#eabb86</color>  
    <color>#eacba8</color>  
    <color>#ebd8c2</color>  
    </color-palette>
2. Guarde el archivo Preferences.tps y, a continuación, reinicie Tableau Desktop.
3. Abra una fuente de datos (por ejemplo, la fuente de datos Superstore - Sample).
4. En el panel Datos, arrastre una medida (por ejemplo, **Ventas**) hasta **Color**.
5. Haga clic en la flecha del menú de leyenda de color y seleccione **Editar colores**.
6. En el cuadro de diálogo Editar colores, vaya a la lista desplegable de paletas y seleccione la paleta personalizada.
7. Si quiere que cada gradación de color esté definida dentro de un cuadro, seleccione la casilla de verificación **Color escalonado** y, en el cuadro de texto Pasos, escriba el número de pasos de color que quiera mostrar en la barra.
8. Haga clic en el botón **Avanzado**.
9. Seleccione la casilla de verificación **Inicio** y, en el cuadro de texto, escriba el número del extremo inferior que quiera para el continuo.
10. Haga clic en el botón **Aplicar** para ver el resultado y haga los ajustes necesarios.El color oscilará entre una intensidad elevada a una intensidad baja (o a la inversa) en función del orden especificado en el archivo Preferences.tps.El comportamiento predeterminado de las paletas de colores secuenciales en Tableau consiste en definir el extremo superior del continuo como intenso y el extremo inferior como pálido; si se selecciona la casilla de verificación Inverso, se invertirán estos valores.
    
    ![Un cuadro de diálogo de edición de color, completo con una paleta de colores, un control deslizante y configuraciones de control de rango y el editor de texto con configuraciones de paleta personalizadas.](/tableau/current/es-es/public/desktop/es-es/Img/custom_color6_0.png)

### Crear una paleta de colores divergentes

El tercer tipo de paleta es la de colores divergentes.En lugar de un gradiente de un extremo al otro, una paleta divergente es como dos paletas secuenciales que comparten un color en el medio pero tienen extremos diferentes.Este tipo de paleta muestra dos rangos de valores donde se usa la intensidad de color (oscuridad o claridad) para mostrar la magnitud del número y el color real (naranja o azul) e indicar de qué rango proviene el número.El uso más común de las paletas divergentes es mostrar la diferencia entre números positivos y negativos.

![Una escala de degradado de color indica una ganancia total de 523 589 USD](/tableau/current/es-es/public/desktop/es-es/Img/divergent_standard.png)

Crear una paleta de colores divergentes

A continuación se muestra un ejemplo de lo que se debe añadir entre las categorías `preferences` para añadir una paleta de colores divergentes.Tenga en cuenta que el atributo `type` está especificado como ordenado y divergente, de forma que identifica esta paleta como divergente.

**Para crear una paleta de colores divergentes:**

1. En el archivo **Preferences.tps**, entre las categorías `preferences`, copie lo siguiente.Asegúrese de utilizar comillas rectas, no curvas, para delimitar el nombre y el tipo de paleta.
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. Guarde el archivo **Preferences.tps** y, a continuación, reinicie Tableau Desktop.
3. Abra una fuente de datos como, por ejemplo, Superstore - Sample.
4. Haga clic en el botón **Asignar paleta**.Los colores de la paleta se usan en el orden en el que aparecen en el archivo de preferencias.

![El cuadro de diálogo de edición de colores que muestra una paleta de colores divergente con rangos monetarios específicos y el editor de texto con las configuraciones de paleta personalizadas.](/tableau/current/es-es/public/desktop/es-es/Img/custom_color7_0.png)

### Usar paletas de colores descontinuadas (clásicas)  

En la versión 10.0 de Tableau se crearon nuevas paletas de colores, se actualizaron otras paletas existentes (como Tableau 10 y Tableau 20) y se dejaron de utilizar otras.Si desea seguir utilizando una paleta de colores que ya no está disponible, edite el archivo Preferences.tps para añadir los valores hexadecimales de la paleta.Puede añadir todas las paletas de colores que desee.

Valores hexadecimales para paletas de colores discontinuadas

En la siguiente tabla se recogen las paletas de colores que ya no están disponibles, junto con el código XML y los valores hexadecimales, que puede añadir al archivo Preferences.tps para restaurarlas.Si utiliza el código tal cual, los nombres de las paletas empezarán por Clásico para indicar que proceden de versiones anteriores a la 10.0.En muchos casos hay versiones actualizadas de paletas de colores que se han dejado de utilizar.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nombre de la paleta en la versión 9.x</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores hexadecimales de la versión 9.x</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">Ahora llamado <b>Tableau Classic 10</b>.</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-10.png" alt="Una paleta de colores de diez colores."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>Ahora llamado <b>Tableau Classic Medium</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-10-medium.png" alt="Una paleta de colores de diez colores."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Light</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-10-light.png" alt="Una paleta de colores de diez colores pastel."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>Ahora llamado <b>Tableau Classic 20</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-20.png" alt="Una paleta de colores de veinte colores."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gris 5</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-gray5.png" alt="Una paleta de colores de tonos de gris."></p><p>Reemplazadas con <span class="uicontrol">Grises piedra</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Daltónico 10</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-color-blind.png" alt="Una paleta de colores accesible para daltónicos"></p><p>Cambiado a <span class="uicontrol">Daltónico</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Semáforo</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-traffic-light.png" alt="Paleta de colores del cuadro de semáforo."></p><p>Cambiado a <span class="uicontrol">Semáforo.</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 6</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-purple_pink_gray_6.png" alt="Una paleta de colores de 6 tonos de púrpura, rosa y gris."></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 12</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-purple_pink_gray_12.png" alt="Una paleta de colores de 12 tonos de púrpura, rosa y gris."></p><p>Cambiado a <span class="uicontrol">Morado-Rosa-Gris</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 6</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-green-orange-cyan-yellow-6.png" alt="Una paleta de colores de 6 tonos de verde, naranja y amarillo."></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 12</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-green-orange-cyan-yellow-12.png" alt="Una paleta de colores de 12 tonos de verde, naranja y amarillo."></p><p>Cambiado a <span class="uicontrol">Verde-naranja-verde azulado</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 6</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-blue-red-brown-6.png" alt="Una paleta de colores de 5 tonos de azul, rojo y marrón."></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 12</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-blue-red-brown-12.png" alt="Una paleta de colores de 12 tonos de rojo, marrón y azul."></p><p>Cambiado a <span class="uicontrol">Azul-Rojo-Marrón</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Cíclico</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-cyclic.png" alt="Una paleta de colores degradados"></p><p>Cambiado a <span class="uicontrol">Círculo de tonalidades</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Verde</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-green.png" alt="Un degradado verde"></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gris</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-gray.png" alt="Un degradado gris"></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Azul</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-blue.png" alt="Un degradado azul"></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rojo</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-red.png" alt="Un degradado rojo"></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Naranja</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-orange.png" alt="Un degradado naranja"></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Área roja</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-area-red.png" alt="Un degradado rojo"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Área verde</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-area-green.png" alt="Un degradado verde"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Área café</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-area-brown.png" alt="Un degradado marrón cálido"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rojo-verde divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-red-green.png" alt="Un degradado de rojo a verde."></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rojo-azul divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-red-blue.png" alt="Un degradado de rojo a azul"></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rojo-negro divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-red-black.png" alt="Un degradado de rojo a negro."></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Área rojo-verde divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-area-red-green.png" alt="Un degradado de rojo a verde."></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Naranja-azul divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-orange-blue.png" alt="Un degradado de naranja a azul."></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Verde-azul divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-green-blue.png" alt="Un degradado de verde a azul."></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rojo-blanco-verde divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-red-white-green.png" alt="Un degradado de rojo a blanco a verde."></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rojo-blanco-negro divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-red-white-black.png" alt="Un degradado de rojo a blanco a negro."></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Naranja-azul-blanco divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-orange-white-blue.png" alt="Un degradado de naranja a blanco y azul."></p><p>Actualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rojo-blanco-negro claro</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-red-white-black-light.png" alt="Un degradado pálido de rojo a blanco y negro."></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Naranja-blanco-azul claro divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-orange-white-blue-light.png" alt="Un degradado pálido de naranja a blanco y azul."></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rojo-blanco-verde claro divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-red-white-green-light.png" alt="Un degradado pálido de rojo a blanco y verde."></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Rojo-verde claro divergente</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/tableau-red-green-light.png" alt="Un degradado pálido de rojo a verde."></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>