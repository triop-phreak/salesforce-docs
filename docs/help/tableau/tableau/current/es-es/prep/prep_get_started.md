---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cd7fc53569d1b659c0697f6d3b64cf0d97c994136072aba70c31798e3e80a9c
title: Introducción a Tableau Prep
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_get_started.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 483f46b56146020fa8ace09a661744fbf70489e9cc1c0c1dac4a8e1f7608dd20
description: Get started with Tableau Prep by building a flow for Sample Superstore.
---
[Saltar al contenido principal](#main-content)

# Introducción a Tableau Prep Builder

**Nota:** a partir de la versión 2020.4.1, con una licencia de Creator, también puede crear y editar flujos en la web.Este tutorial se ha diseñado con Tableau Prep Builder, pero también se puede realizar en la web con algunas excepciones señaladas.

En este tutorial se presentan las operaciones habituales disponibles en Tableau Prep.Usando los conjuntos de datos de muestra incluidos en Tableau Prep, se le guiará a lo largo del proceso de creación de un flujo con la muestra Superstore.Este tutorial utiliza la versión más actual de Tableau Prep Builder.Si utiliza una versión anterior, sus resultados pueden ser distintos.

Preste atención a los consejos que irán apareciendo para obtener información sobre cómo Tableau Prep le ayuda a limpiar y dar forma a los datos para su análisis.

Para instalar Tableau Prep Builder antes de continuar con este tutorial, consulte [Instalar Tableau Desktop o Tableau Prep Builder desde la interfaz de usuario](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_download_and_install.htm) en la guía de implementación de Tableau Desktop y Tableau Prep Builder.También puede descargar la [prueba gratuita](https://www.tableau.com/es-es/products/prep/download).

#### Archivos de muestras

Para completar las tareas de este tutorial, debe instalar Tableau Prep Builder o, si la creación web está habilitada en la versión 2020.4 del servidor o posteriores, también puede probar los pasos en la web.

Después de instalar Tableau Prep Builder en su equipo, también puede encontrar los archivos de muestra en la siguiente ubicación:  

- (Windows) `C:\Program Files\Tableau\Tableau Prep Builder <version>\help\Samples\en_US\Superstore Files`
- (Mac) `/Applications/Tableau Prep Builder <version>.app/Contents/help/Samples/en_US/Superstore Files`

Como alternativa, descargue los archivos de muestra de estos enlaces y cree un directorio Samples y un subdirectorio South.Tendrá que hacerlo si completa este tutorial en la web.

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><thead><tr><th>Descargar en el directorio Samples</th><th>Descargar en el subdirectorio South</th></tr></thead><tbody><tr><td><ul><li><a href="https://mkt.tableau.com/PrepTutorials/Orders_Central.csv">Orders_Central</a></li><li><a href="https://mkt.tableau.com/PrepTutorials/Orders_East.xlsx">Orders_East</a></li><li><a href="https://mkt.tableau.com/PrepTutorials/Orders_West.csv">Orders_West</a></li><li><a href="https://mkt.tableau.com/PrepTutorials/return_reasons_new.xlsx">returns_reasons_new</a></li></ul></td><td><ul><li><a href="https://mkt.tableau.com/PrepTutorials/orders_south_2015.csv">Orders_South_2015</a></li><li><a href="https://mkt.tableau.com/PrepTutorials/orders_south_2016.csv">Orders_South_2016</a></li><li><a href="https://mkt.tableau.com/PrepTutorials/orders_south_2017.csv">Orders_South_2017</a></li><li><a href="https://mkt.tableau.com/PrepTutorials/orders_south_2018.csv">Orders_South_2018</a></li></ul></td></tr></tbody></table>

## Esta es la historia…

Usted trabaja en la sede principal de una cadena de grandes almacenes.Su jefe desea analizar las ventas de productos y los beneficios en los últimos cuatro años de la empresa.Usted le sugiere utilizar Tableau Desktop para esta tarea, ysu jefe opina que es una idea estupenda y le pide que se ponga a trabajar en ello inmediatamente.

Según va reuniendo los datos necesarios, se da cuenta de que se han seguido métodos distintos para la recopilación y el seguimiento de los datos en cada región.También observa muchas entradas de datos con contenido creativo en los diversos archivos y que en una región hay incluso un archivo independiente para cada año.

Antes de analizar los datos en Tableau, tendrá que limpiarlos a fondo. Va a ser una noche larga.

Mientras hojea menús de restaurante para pedir la cena, se acuerda de que Tableau tiene un producto llamado Tableau Prep que podría ayudarle con esta limpieza de datos de proporciones épicas.

Descarga el producto o se registra para obtener una [prueba gratuita](https://www.tableau.com/es-es/products/prep/download) y decide darle una oportunidad.

## 1.Conectarse a los datos

Lo primero que observa al abrir Tableau Prep Builder es una página de inicio con un panel Conexiones, al igual que en Tableau Desktop.

![Página de inicio de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_startpage2.png)

Para comenzar, el primer paso es conectarse a los datos y crear un paso de entrada.Después, empezará a crear un flujo de trabajo (o simplemente "flujo" según la denominación de Tableau Prep) y añadirá más pasos para definir las acciones que se deben aplicar a los datos.

> [!TIP]
> 
> **Consejo**: el paso de entrada es la operación en la que se introducen los datos y el punto de partida del flujo.Puede tener varios pasos de entrada y algunos podrían incluir varios archivos de datos.Para obtener más información sobre la conexión a los datos, consulte [Conectarse a los datos](https://help.tableau.com/current/prep/es-es/prep_connect.htm).

Los archivos de datos de ventas de las distintas regiones se almacenan en diversos formatos, y los pedidos provenientes del sur están recopilados en varios archivos.En el panel Conexiones hay muchas opciones para conectarse a los datos.¡Bien!

Dado que en el resto de las regiones hay un archivo para los cuatro años de datos, decide procesar los archivos del sur en primer lugar.

1. En el panel Conexiones, haga clic en el botón Añadir conexión![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png).
    
    En la creación web, en la página de inicio, haga clic en Crear > Flujo o en la página Explorar, haga clic en Nuevo > Flujo.Después, haga clic en Conectar a datos.
2. Como los archivos están en formato .csv, seleccione Archivo de texto en la lista de conexiones.
3. Navegue hasta el directorio de los archivos.En el subdirectorio Orders South, seleccione el primer archivo, **orders\_south\_2015.csv**, y haga clic en Abrir para añadirlo al flujo.(Para obtener información sobre la ubicación de los archivos, consulte [Finalización y recursos](#Wrap)).
    
    Después de conectarse al primer archivo, se abre el espacio de trabajo de Tableau Prep Builder dividido en dos secciones principales.El panel de **flujo** se encuentra la parte superior y el panel **Entrada**, en la parte inferior.
    
    ![Una interfaz de Tableau Prep que muestra la configuración de los pasos de entrada para los detalles del pedido.](/tableau/current/es-es/prep/es-es/Img/prep_get_started_step3.png)
    
    Al igual que en Tableau Desktop, el panel de **flujo** es su espacio de trabajo, donde puede interactuar visualmente con sus datos y desarrollar el flujo.El panel **Entrada** contiene opciones de configuración para definir cómo se introducen los datos.También muestra los campos, tipos de datos y ejemplos de los valores desde su conjunto de datos.
    
    En la sección siguiente se describe la interacción con estos datos.
    
    > [!TIP]
    > 
    > **Consejo:** en el caso de tablas individuales, Tableau Prep crea automáticamente un paso de entrada en el panel de **flujo** cuando añade datos al flujo.Como alternativa, puede arrastrar y soltar tablas en el panel de flujo.
4. Tiene otros tres archivos para sus pedidos en el sur (South), y cómo los combine depende de dónde esté trabajando.
    
    En Tableau Prep Builder:
    
    1. Puede añadir cada archivo individualmente o, preferiblemente en este caso, hacer clic en la pestaña Tablas del panel **Entrada** para combinar todos los archivos en un único paso de entrada.
    2. Hay una opción Unión de filas de varias tablas.Selecciónela.
        
        Observe que el directorio en el que seleccionó el archivo ya está rellenado y que el resto de los archivos que necesita se muestran en la sección Tablas incluidas del panel Entrada.
        
        > [!TIP]
        > 
        > **Consejo**: Usar una unión de filas de entrada es un buen método para conectar y combinar varios archivos desde una única fuente de datos con un nombre y una estructura similares.Para usar esta opción, los archivos deben estar en el mismo directorio principal o secundario.Si no ve los archivos que necesita inmediatamente, cambie los criterios de búsqueda.Para obtener más información, consulte [Unir filas y tablas de bases de datos en el paso de entrada](https://help.tableau.com/current/prep/es-es/prep_add_input_data.htm#Union).
        
        ![Una interfaz de Tableau Prep que muestra las fuentes de datos y los campos disponibles.](/tableau/current/es-es/prep/es-es/Img/prep_get_started_step4.png)
    3. Haga clic en Aplicar para añadir los datos que incluyen al paso de entrada orders\_south\_2015.
    4. Como los archivos del resto de las regiones son archivos de tablas individuales, puede seleccionar todos los archivos a la vez y añadirlos al flujo.
        
        **Nota:** en la web, los archivos solo se pueden cargar individualmente.
    
    En Tableau Server o Tableau Cloud:
    
    Esta opción de unión de filas de entrada no está disponible actualmente en Tableau Server o Tableau Cloud.No obstante, desea incluir todos los archivos del sur (South) y manejar los datos por igual, por lo que combinarlos tiene sentido.
    
    1. Repita los pasos 2 y 3 para agregar el resto de los archivos desde el subdirectorio Orders South.
    2. Combínelos con un paso de unión de filas.(Para obtener más información, consulte [Unir filas y tablas de bases de datos en el paso de entrada](https://help.tableau.com/current/prep/es-es/prep_add_input_data.htm#Union)).
        1. Arrastre Orders\_South\_2016 encima de Orders\_South\_2015 y suéltelo en la opción Unión de filas.
            
            ![En el lienzo de Tableau Prep, arrastrar un paso sobre otro para unirlos.](/tableau/current/es-es/prep/es-es/Img/prep_pwa_union.png)
        2. Arrastre Orders\_South\_2017 encima del nuevo paso de unión de filas y suéltelo en Añadir.Repita este paso con el archivo final.
            
            ![En el lienzo de Tableau Prep, arrastre un paso hasta el botón Agregar para agregarlo a una unión existente.](/tableau/current/es-es/prep/es-es/Img/prep_pwa_union2.png)
5. Añada los archivos restantes al flujo.
    
    **En Tableau Prep Builder:**
    
    - Abra el Explorador de archivos o Finder, y acceda al directorio de los archivos.Pulse Ctrl + clic o Cmd + clic (MacOS) para seleccionar los archivos siguientes y arrástrelos y suéltelos en el panel de **flujo** con el fin de añadirlos al mismo.(Para obtener información sobre la ubicación de los archivos, consulte [Finalización y recursos](#Wrap)).
        - Orders\_Central.csv
        - Orders\_East.xlsx
        - Orders\_West.csv
    
    **Nota**: Estos son tipos de archivo diferentes.Si no puede ver todos estos archivos, asegúrese de que el explorador de archivos o Finder están configurados para ver todos los tipos de archivo.
    
    ![Paso de entrada con la pestaña Tablas abierta mostrando la Unión de varias tablas seleccionadas y una tabla de datos de las tablas incluidas.](/tableau/current/es-es/prep/es-es/Img/prep_get_started_step5.png)
    
    En Tableau Server o Tableau Cloud:
    
    - Siga los pasos 2 y 3 para agregar Orders\_Central.csv y Orders\_West.csv.
    - En el panel Conexiones, haga clic en el botón Añadir conexión![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png).Haga clic en **Microsoft Excel** y seleccione **Orders\_East.xlsx**.

### Compruebe su trabajo: "Conectarse a los datos" en acción.

_Haga clic en la imagen para reproducirla_

![Conectarse a los datos en Tableau.](/tableau/current/es-es/prep/es-es/Img/getStarted_add_files.gif)

## 2.Explorar los datos

Después de cargar los archivos de datos en Tableau Prep, seguro que desea combinarlos.No obstante, antes de ello es una buena idea mirar los datos en busca de cualquier posible problema.

Cuando selecciona un paso de entrada en el panel de **flujo**, aparece la configuración utilizada para introducir los datos, los campos incluidos y una vista previa de los valores.

Este es un buen momento para decidir la cantidad de datos que desea incluir en el flujo, y eliminar o filtrar los campos no deseados.También puede cambiar los tipos de datos asignados incorrectamente.

> [!TIP]
> 
> **Consejo:** si trabaja con conjuntos de datos de gran tamaño, Tableau Prep enseña automáticamente una muestra de los datos para maximizar el rendimiento.Si no ve los datos que esperaba, ajuste la muestra.Esta operación puede realizarse desde la pestaña Muestra de datos.Para obtener más información sobre cómo configurar las opciones de los datos y el tamaño de la muestra, consulte [Definir el tamaño de la muestra](https://help.tableau.com/current/prep/es-es/prep_configure_dastaset.htm#sample).

En el panel de flujo, a medida que selecciona cada paso y comprueba cada conjunto de datos, se da cuenta de algunos problemas que desea corregir posteriormente y de uno que puede corregir inmediatamente en el paso de entrada.

- Seleccione el paso de entrada de **Orders\_West**.
    
    - El campo Estado usa abreviaturas para el nombre del estado.En otros archivos el estado aparece listado con su nombre completo, de modo que tendrá que corregirlo posteriormente.
    - Hay muchos campos que empiezan por **Right\_**.Estos campos parecen ser duplicados, yno desea incluir campos duplicados en el flujo.Este problema puede corregirse en el paso de entrada aquí mismo:
        
        **Para corregirlo ahora**, seleccione Lista de campos![El botón Lista de campos en el paso de entrada de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_get_started_field_list_button.png) para cambiar la vista a la lista de campos.A continuación, seleccione todos los campos de la lista que empiecen por **Right\_**.Sitúe el cursor sobre cualquiera de los campos seleccionados y haga clic en la opción ![Un icono “X” que, al hacer clic, elimina los campos seleccionados.](/tableau/current/es-es/prep/es-es/Img/prep_get_started_remove_fields.png)Eliminar.Esto le indica a Tableau Prep que debe omitir estos campos y no incluirlos en el flujo.
        
        ![Un lienzo de Tableau Prep que muestra campos del conjunto de datos Orders\_West.](/tableau/current/es-es/prep/es-es/Img/prep_get_started_Right.png)
        
        > [!TIP]
        > 
        > **Consejo**: cuando lleve a cabo operaciones de limpieza en un paso, como la eliminación de campos, Tableau Prep realiza un seguimiento de los cambios en el panel Cambios y añade una anotación (con forma de icono pequeño) en el panel de flujo para ayudarle a realizar un seguimiento de las acciones realizadas en los datos.Para los pasos de entrada, también se añade una anotación en cada campo.
- En el panel de flujo, haga clic en el paso de entrada de **Orders\_Central** para seleccionarlo.En el panel Entrada observa los problemas siguientes:
    
    - Las fechas de pedido y envío están separadas en campos de mes, día y año.
    - Algunos de los campos tienen tipos de datos distintos del resto de los archivos.
    - No hay ningún campo de Región.
    
    Debe limpiar esos campos antes de combinar este archivo con los demás.Como este problema no puede solucionarse en el paso de entrada, lo apunta para arreglarlo posteriormente.
- Seleccione el paso de entrada de **Orders\_East**.
    
    Los campos de este archivo parecen estar alineados adecuadamente con el resto de los archivos.Sin embargo, todos los valores de Ventas parecen incluir el código de divisa.Esto también tendrá que corregirlo más adelante.

Una vez identificados algunos problemas en los conjuntos de datos, el paso siguiente es examinar los datos más detenidamente, y limpiarlos para combinarlos y darles forma con el fin de generar un archivo de salida que pueda utilizarse en los análisis.

## 3.Limpiar los datos

En Tableau Prep, examinar y limpiar los datos es un proceso iterativo.Una vez definido el conjunto de datos con el que desea trabajar, el paso siguiente es examinar y tratar los datos mediante varias operaciones para limpiarlos, darles forma y combinarlos.Estas operaciones se llevan a cabo añadiendo pasos al flujo.Para obtener más información sobre las opciones de limpieza, consulte [Limpiar datos y darles forma](https://help.tableau.com/current/prep/es-es/prep_clean.htm)

Los pasos que se pueden dar son muy diferentes dependiendo de lo que quiera hacer. Por ejemplo, añada un paso de limpieza cada vez que quiera aplicar operaciones de limpieza a sus campos como filtrar, fusionar, dividir, renombrar, etc.Añada un paso de agregación para agrupar y agregar campos y cambiar el nivel de detalle de sus datos.Para obtener información sobre los distintos tipos de pasos y sus usos, consulte [Construya y organice su flujo](https://help.tableau.com/current/prep/es-es/prep_build_flow.htm).

> [!TIP]
> 
> **Consejo:** a medida que añade pasos al flujo, se añade una línea de flujo automáticamente para conectar los pasos entre sí.Puede mover estas líneas de flujo, eliminarlas o añadirlas según sea necesario.  
>   
> Cuando ejecute el flujo, se requieren estos puntos de conexión para que Tableau Prep sepa los pasos que están conectados y el orden de los pasos en el flujo.Si falta una línea de flujo, este se interrumpirá y se producirá un error.

### Limpiar Orders\_Central

Para solucionar los problemas encontrados anteriormente y ver si hay algún otro, añada un paso de limpieza al paso de entrada de **Orders\_Central**.

1. En el panel de flujo, seleccione Orders\_Central y siga una de estas opciones:
    
    - Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) y agregue un paso de limpieza.Dependiendo de su versión, esta opción del menú es Añadir paso, Añadir paso de limpieza o Paso de limpieza.
    - Haga clic en el paso de limpieza sugerido (versión 2020.3.3 de Tableau Prep Builder y posteriores, y en la web).
        
        ![Un flujo de Tableau Prep que muestra un paso de entrada y un paso de limpieza sugerido.](/tableau/current/es-es/prep/es-es/Img/prep_autoclean_step.png)
    
    Cuando se añade un paso de limpieza al flujo, el espacio de trabajo cambia y puede ver los detalles de los datos.
    
    ![Partes del flujo: A. Panel de flujo, B. Barra de herramientas, C. Panel de perfil, D. Cuadrícula de datos](/tableau/current/es-es/prep/es-es/Img/prep_cleaningstep2.png)
    
    A. Panel de flujo, B. Barra de herramientas, C. Panel de perfil, D. Cuadrícula de datos
    
    El espacio de trabajo ahora estará dividido en tres partes: el panel de flujo, el panel de perfil con una barra de herramientas y la cuadrícula Datos.
    
    El panel **de perfil** muestra la estructura de los datos, con los valores de los campos resumidos en agrupaciones para que pueda ver los valores relacionados, y detectar valores atípicos y nulos.La cuadrícula Datos muestra el nivel de detalle de las filas de los campos.
    
    > [!TIP]
    > 
    > **Consejo:** todos los campos del panel de perfil se muestran en una tarjeta de perfil.Use el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) (la flecha desplegable en versiones anteriores) de cada tarjeta para ver y seleccionar las diversas opciones de limpieza disponibles para ese tipo de campo.También puede ordenar los valores del campo, cambiar el tipo de datos, asignar una función de datos al campo o arrastrar y soltar las tarjetas y columnas del perfil en la cuadrícula de datos para reordenarlos.
    
    Limpiar datos con campos calculados
    
    En este conjunto de datos falta un campo de **Región**.Dado que los otros conjuntos de datos incluyen este campo, tendrá que añadirlo para poder combinar los datos más adelante.Deberá utilizar un campo calculado para esta operación.
2. En la barra de tareas, haga clic en Crear campo calculado.
3. En el editor de cálculos, nombre el campo calculado como **Región**.Escriba **"Central"** (comillas incluidas) y haga clic en **Guardar**.
    
    ![El Editor de cálculos que muestra la sintaxis de cálculo para crear un campo llamado "Región" con un valor llamado "Central".](/tableau/current/es-es/prep/es-es/Img/prep_calc1.png)
    
    A todo el mundo le encanta la flexibilidad de poder usar campos calculados para dar forma a los datos.También le agrada ver que Tableau Prep usa el mismo lenguaje para el editor de cálculo que Tableau Desktop.
    
    > [!TIP]
    > 
    > **Consejo**: cuando introduce cambios en los campos y en los valores, Tableau Prep realiza su seguimiento en el panel Cambios a la izquierda.También se añade un icono (anotación) que representa el cambio en el paso de limpieza del flujo y en el campo del panel de perfil.Analizaremos más detenidamente el panel Cambios después de introducir más cambios.
    
    A continuación, desea solucionar la separación de los campos de fecha de pedido y fecha de envío.Su objetivo es combinarlos en dos campos individuales, uno de **Fecha de pedido** y otro de **Fecha de envío** para que estén alineados con los mismos campos de otros conjuntos de datos.Si comprueba que las tablas tengan los mismos campos, podrá combinar las tablas usando una unión de filas.
    
    Puede usar un campo calculado de nuevo para realizar esta operación fácilmente en un único paso.
4. En la barra de herramientas, haga clic en Crear campo calculado para combinar los campos de año, mes y día del pedido (Order Year, Order Month y Order Day respectivamente) en un único campo con el formato "MM/DD/AAAA".
5. En el editor de Cálculo, nombre el campo calculado como **Fecha de pedido**.A continuación, introduzca el cálculo siguiente y haga clic en Guardar:
    
    `MAKEDATE([Order Year],[Order Month],[Order Day])`
    
    ![El Editor de cálculos que muestra la sintaxis de cálculo para crear un campo llamado "Fecha de pedido" utilizando la función MAKEDATE.](/tableau/current/es-es/prep/es-es/Img/prep_calc2.png)
    
    Después de crear este nuevo campo para la fecha del pedido, deberá eliminar los campos existentes, ya que no los necesita.
    
    Hay muchos campos en el panel de perfil.En la esquina superior derecha de la barra de herramientas, hay un cuadro Buscar.Puede usar este cuadro para buscar rápidamente los campos que desea eliminar.Veamos cómo.
6. En el cuadro de búsqueda del panel de perfil, escriba Order.
    
    ![Buscar el campo de orden en Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_searchprofile.png)
    
    Tableau Prep muestra todos los campos cuyo nombre incluya Order.¡Estupendo!
7. Pulse Ctrl + clic o Cmd + clic en (MacOS) para seleccionar los campos Order Year, Order Month y Order Day.A continuación, haga clic con el botón derecho en los campos seleccionados y seleccione Eliminar (Eliminar campo en versiones anteriores) en el menú para eliminarlos.
    
    ![Varios campos seleccionados en Tableau Prep con la opción de eliminarlos resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_multiselect_fields.png)
8. Ahora, repita los pasos 4-7 anteriores para crear un campo individual de Fecha de envío.Inténtelo por su cuenta o use los pasos siguientes como guía.
    
    - En la barra de herramientas, haga clic en Crear campo calculado para combinar los campos de año, mes y día de envío (Ship Year, Ship Month y Ship Day respectivamente) en un único campo con el formato "MM/DD/AAAA".
    - Asigne el nombre **Fecha de envío** al campo calculado e introduzca el cálculo `MAKEDATE([Ship Year],[Ship Month],[Ship Day])`.A continuación, haga clic en **Guardar**.
    - Elimine los campos Ship Year, Ship Month y Ship Day.Busque los campos, selecciónelos y elija Eliminar(Eliminar campo en versiones anteriores) del menú para eliminarlos.
    
    > [!TIP]
    > 
    > **Consejo**: Tableau Prep resume los datos en el panel de perfil en agrupaciones para que sea más fácil ver la forma de los datos, detectar valores atípicos, comprobar las relaciones entre los campos, etc.  
    >   
    > En esta situación, las fechas de envío y de pedido ahora pueden resumirse por año.Cada agrupación representa un año desde enero del año que comienza hasta enero del año siguiente y se etiqueta como corresponde.Dado que hay fechas de ventas y fechas de envío de finales de 2018 y 2019, se muestra una agrupación etiquetada con el año de finalización de 2019 y 2020, según corresponda.  
    >   
    > Para cambiar esta vista a las fechas reales, haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) (flecha desplegable en opciones anteriores) en la tarjeta de perfil y seleccione Detalle.  
    > ![Dos campos en un panel de perfil de flujo de Tableau que muestran datos agrupados en contenedores y representados como un gráfico de barras horizontales.](/tableau/current/es-es/prep/es-es/Img/prep_bins_example.png)
    
    Interactuar directamente con los campos para limpiar los datos
    
    Sus datos empiezan a tener buen aspecto.No obstante, según termina de eliminar los campos sobrantes, se da cuenta de un par de problemas en el campo de descuentos (Discounts).
    
    - Está asignado al tipo de datos Cadena en lugar de Número (decimal),
    - Para indicar que no se aplica descuento se utiliza un valor de campo None (Ninguno) en lugar de un valor numérico.
    
    Esto causará un problema al combinar los archivos, así que debe solucionarse antes.
9. Borre la búsqueda y escriba disc en el cuadro de búsqueda para encontrar el campo.
10. Seleccione el campo Discounts, haga doble clic en el valor de campo None y cámbielo al valor numérico 0.
11. Para cambiar el tipo de datos para el campo Descuento de Cadena a Número (decimal), haga clic en Abc y seleccione Número (decimal) en el menú desplegable.
    
    ![Un menú desplegable con opciones de tipo de datos resaltadas.](/tableau/current/es-es/prep/es-es/Img/prep_clean_change_type.png)
12. Por último, asigne un nombre al paso para que sea más fácil llevar un seguimiento de las acciones realizadas en él.En el panel de flujo, haga doble clic en el nombre del paso Limpiar 1 y escriba Arreglar fechas y nombres de campo.

#### Revisar los cambios

Después de hacer tantos cambios en este conjunto de datos, quizá se pregunte si será capaz de recordar todas las operaciones realizadas.Mientras revisa el trabajo, se fija en una columna a la izquierda del panel de perfil llamada Cambios.

Al hacer clic en la flecha para abrirla, encontrará una lista de todos los cambios realizados.A medida que recorre los cambios en la lista, se da cuenta de que puede eliminar o editar los cambios, o incluso moverlos para variar el orden con el que se realizaron.

De este modo, es fácil ver los cambios introducidos en cualquier paso a medida que crea su flujo y puede variar el orden de estos cambios para sacar el máximo partido a los datos.

![Un flujo de Tableau Prep con un paso de limpieza seleccionado y el panel Cambios abierto que muestra la lista de todas las acciones de limpieza.](/tableau/current/es-es/prep/es-es/Img/prep_clean_fix_dates.png)

### Compruebe su trabajo: "Limpiar Orders\_Central" en acción.

_Haga clic en la imagen para reproducirla._

Una vez limpiado un archivo, comprueba el resto de los archivos para detectar otros problemas que deban solucionarse.

Decide ver ahora el archivo de Excel **Orders\_East**.

### Limpiar Orders\_East

Al comprobar los campos del archivo **Orders\_East**, parece que la mayoría de los campos están alineados con el resto los archivos, excepto el de ventas (**Sales**).Para analizarlo más detenidamente y ver si hay otros problemas que solucionar, añada un paso de limpieza al paso de entrada de **Orders\_East**.

1. En el panel de flujo, seleccione **Orders\_East** y siga una de estas opciones:
    
    - Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) y agregue un paso de limpieza.Dependiendo de su versión, esta opción del menú es Añadir paso, Añadir paso de limpieza o Paso de limpieza.
    - Haga clic en el paso de limpieza sugerido (versión 2020.3.3 de Tableau Prep Builder y posteriores, y en la web).
    
    En el campo Sales, se da cuenta de que se ha incluido el código de divisa USD con las cifras de ventas, y Tableau Prep ha interpretado estos valores de campo como una cadena.
    
    Deberá eliminar el código de divisa de este campo y cambiar el tipo de datos si desea obtener datos de ventas precisos.
    
    Arreglar el tipo de datos es fácil; ya sabe cómo hacerlo.No obstante, hay más de 2000 filas únicas de datos de ventas y arreglar cada fila individual para eliminar el código de divisas parece algo laborioso.
    
    Como es habitual en Tableau Prep, quizá en el menú desplegable haya una opción para arreglarlo.
    
    Cuando haga clic en Más opciones ![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) (la flecha desplegable en versiones anteriores) en el campo **Ventas**, verá una opción del menú llamada Limpiar y otra opción debajo de esa para eliminar letras.Probemos esta función para ver cómo funciona.
2. Seleccione el campo Sales.Haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) (la flecha desplegable en versiones anteriores) y seleccione Limpiar > Eliminar letras.
    
    ![La función Eliminar letras elimina al instante el código de divisa de cada campo.](/tableau/current/es-es/prep/es-es/Img/prep_removeletters.png)
    
    ¡Qué bien!Esta opción de limpieza elimina instantáneamente el código de divisa de todos los campos.Ahora solo tiene que cambiar el tipo de datos de Cadena a Número (decimal) para que el archivo tenga mejor aspecto.
3. Haga clic en el tipo de datos para el campo Ventas y seleccione Número (decimal) de la lista desplegable para cambiar el tipo de datos.
    
    ![Un flujo de Tableau Prep que muestra los resultados de aplicar la opción de limpieza "Eliminar letras".](/tableau/current/es-es/prep/es-es/Img/prep_clean_east2.png)
4. El resto del archivo parece adecuado.Asigne un nombre al paso de limpieza para llevar un seguimiento del trabajo.Por ejemplo, **Cambiar tipo de datos**.

A continuación, compruebe el último archivo, **Orders\_West**, para ver si hay algún problema que deba solucionarse.

### Limpiar Orders\_West

Después de comprobar los campos del archivo **Orders\_West**, parece que la mayoría de los campos están alineados con el resto de los archivos, pero se acuerda de que en el campo **States** se han usado abreviaturas para los valores en lugar de escribir el nombre completo de cada estado.Para combinar este archivo con el resto de los archivos, deberá solucionarlo.Añada un paso de limpieza al paso de entrada de **Orders\_West**.

1. En el panel de flujo, seleccione **Orders\_West** y siga una de estas opciones:
    
    - Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) y agregue un paso de limpieza.
    - Haga clic en el paso de limpieza sugerido (versión 2020.3.3 de Tableau Prep Builder y posteriores, y en la web).
2. Desplácese o use el campo Buscar para encontrar el campo **State**.
    
    Podrá comprobar que en todos los valores del nombre del estado se usa su abreviatura.Solamente hay 11 valores únicos para este campo.Podría cambiarlos manualmente uno a uno, pero ya podrá imaginarse que Tableau Prep proporciona una manera más fácil.
    
    Cuando haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) (la flecha desplegable en versiones anteriores) del campo, verá una opción llamada **Agrupar valores** (Agrupar y reemplazar en versiones anteriores).Al seleccionarla, aparecen varias opciones:
    
    - Selección manual
    - Pronunciación
    - Caracteres habituales
    - Ortografía
    
    Los nombres de los estados no se parecen entre sí, no están escritos de forma incorrecta y no comparten los mismos caracteres, así que pruebe la opción Selección manual.
    
    > [!TIP]
    > 
    > **Consejo:** haga doble clic en un nombre o valor del campo para editar un único valor.Para editar varios valores, selecciónelos y haga clic con el botón derecho para abrir la opción de menú Editar valores.Sin embargo, para asignar uno o varios valores a valores específicos, use la opción Agrupar valores en el menú desplegable.  
    > Para obtener más información sobre la edición y agrupación de valores, consulte [Editar valores de campo](https://help.tableau.com/current/prep/es-es/prep_clean.htm#editvalues).
3. Seleccione el campo State.Haga clic en la flecha desplegable y seleccione Agrupar valores (Agrupar y reemplazar en versiones anteriores) > Selección manual.
    
    ![Una tabla de abreviaturas de estados del oeste de EE. UU. con un menú "Agrupar valor por" abierto y "Selección manual" seleccionado.](/tableau/current/es-es/prep/es-es/Img/prep_group.png)
    
    Se abre una tarjeta de dos columnas. Este es el editor de **Agrupar valores**La columna de la izquierda muestra los valores de campo actuales y la columna de la derecha muestra los campos que pueden asignarse a los campos de la izquierda.
    
    En este caso, desea asignar las abreviaturas de los estados a su forma desarrollada, pero estos valores no aparecen en el conjunto de datos Orders\_West.Quizá pueda modificar el nombre directamente y añadir los valores ahí mismo. Veamos cómo.
4. En el editor **de Agrupar valores**, en el panel izquierdo, haga doble clic en AZ para resaltar el valor y escriba Arizona.Pulse Intro para añadir el cambio.
    
    ![Menú Agrupar valores por selección manual con Estado y AZ seleccionados.](/tableau/current/es-es/prep/es-es/Img/prep_group2.png)
    
    Tableau Prep ha creado un valor asignado para el nuevo valor Arizona y le ha asignado automáticamente el valor antiguo AZ.Configurar una relación asignada entre estos valores le ahorrará tiempo si recibe más datos de esta región introducidos de este modo.
    
    > [!TIP]
    > 
    > **Consejo:** puede añadir valores de campo que no estén en la muestra para configurar relaciones de asignación con el fin de organizar los datos.Si actualiza la fuente de datos y se añaden nuevos datos, puede añadir los nuevos valores a la asignación en lugar de arreglar manualmente cada uno.  
    >   
    > Si añade manualmente un valor que no se encuentre en la muestra de datos, el valor se marca con un punto rojo para que pueda identificarlo fácilmente.
5. Repita estos pasos para asignar cada abreviatura de estado a su nombre desarrollado.
    
    <table class="table--stripes"><tbody><tr><td><strong>Abreviatura</strong></td><td><strong>Nombre del estado</strong></td></tr><tr><td>AZ</td><td>Arizona</td></tr><tr><td>CA</td><td>California</td></tr><tr><td>CO</td><td>Colorado</td></tr><tr><td>ID</td><td>Idaho</td></tr><tr><td>MT</td><td>Montana</td></tr><tr><td>NM</td><td>New Mexico</td></tr><tr><td>NV</td><td>Nevada</td></tr><tr><td>OR</td><td>Oregón</td></tr><tr><td>UT</td><td>Utah</td></tr><tr><td>WA</td><td>Washington</td></tr><tr><td>WY</td><td>Wyoming</td></tr></tbody></table>
    
    A continuación, haga clic en Listo para cerrar el editor de Agrupar valores.
    
    ![Un paso de flujo de Tableau Prep con el cuadro de diálogo Agrupar valores por selección manual abierto que muestra los estados de agrupación por sus abreviaturas.](/tableau/current/es-es/prep/es-es/Img/prep_clean_west2.png)
    
    Una vez asignados todos los estados, compruebe el panel Cambios para asegurarse de que solo haya una entrada en lugar de 11.
    
    Tableau Prep ha agrupado las acciones parecidas para un campo.Así será más fácil comprobar los cambios introducidos en el conjunto de datos más adelante.
    
    Arreglar los valores del campo **State** era el único cambio necesario en este archivo.
6. Asigne un nombre al paso de limpieza para llevar un seguimiento del trabajo.Por ejemplo, **Renombrar estados**.

Hasta ahora, se han limpiado mucho los archivos, y seguramente no imaginaba lo fácil y rápido que iba a ser.¡Quizá llegue a cenar a casa después de todo!Para no perder todo el trabajo realizado hasta el momento, guarde el flujo.

**Nota:** si se trabaja en la web, los cambios se guardan automáticamente a medida que avanza, lo que crea un flujo borrador.Haga clic en el título del borrador para asignarle un nombre.Para obtener más información acerca de la creación en la web, consulte **Tableau Prep en la web** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_web_auth.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_web_auth.htm).

Haga clic en Archivo > Guardar o **Archivo** > **Guardar como**.Guarde el archivo como un archivo de flujo (.tfl) y escriba un nombre.Por ejemplo, **Mi supertienda**.

> [!TIP]
> 
> **Consejo:** cuando guarde los archivos de flujo (.tfl), puede guardarlos como un archivo empaquetado (.tflx) para incluir los archivos de datos locales con el fin de compartir el flujo y los archivos con otra persona.Para tener más información sobre cómo guardar y compartir los flujos, consulte [Guardar y compartir el trabajo](https://help.tableau.com/current/prep/es-es/prep_save_share.htm).

## 4.Combinar los datos

Una vez limpiados los archivos, por fin puede combinarlos.

Debido a que todos los archivos tienen campos similares después de sus esfuerzos de limpieza, para juntar todas las filas en una sola tabla, necesita unir las filas de las tablas.

Recuerde que había una opción llamada Unión de filas, pero se preguntará si sirve con arrastrar y soltar los pasos para unirlos.Decide probar esta opción.

### Unir filas de datos

1. Siga estos pasos desde donde trabaje:
    
    **Tableau Prep Builder**
    
    - En el panel de flujo, arrastre el paso de limpieza **Renombrar estados** al paso de limpieza **Tipo de datos cambiado** y suéltelo en la opción Unión de filas.
        
        ![Arrastrar un paso de flujo para unirlo con otro paso en el panel Flujo.](/tableau/current/es-es/prep/es-es/Img/prep_drag_union.png)
        
        Tableau Prep Builder añade un nuevo paso de Unión de filas al flujo.¡Bien!Ahora también desea añadir el resto de los archivos a esta unión de filas.
    
    **Tableau Server o Tableau Cloud**
    
    - En el panel de flujo, arrastre el paso de limpieza **Renombrar estados** al paso de unión de filas que creó anteriormente para los archivos de South y colóquelo en la opción Añadir.
        
        ![En el lienzo de Tableau Prep, arrastrar un paso de limpieza sobre una unión existente.](/tableau/current/es-es/prep/es-es/Img/prep_pwa_union3.png)
        
        Verá que Tableau Prep ha agregado los nuevos archivos a la unión de filas anterior.¡Bien!Ahora también desea añadir el resto de los archivos a esta unión de filas.
2. Arrastre el siguiente paso de limpieza del flujo al nuevo paso Unión de filas, luego suéltelo en Añadir para agregarlo a la unión existente.
    
    ![Un paso de flujo que se arrastra sobre otro paso de flujo para unir o unir los pasos.](/tableau/current/es-es/prep/es-es/Img/prep_add_join.png)
3. Arrastre el paso restante (paso de entrada orders\_south\_2015 si trabaja en Tableau Prep Builder o en el paso de limpieza si trabaja en la web) al nuevo paso Unión de filas.Suéltelo en Añadir para añadirlo a la unión de filas actual.
    
    Ahora, todos los archivos están combinados en una tabla individual.En el panel de flujo, seleccione el nuevo paso de Unión de filas para ver los resultados.
    
    **En Tableau Prep Builder:**
    
    ![Tableau ha asociado automáticamente los campos del mismo nombre y tipo.](/tableau/current/es-es/prep/es-es/Img/prep_union_step.png)
    
    **En Tableau Server o Tableau Cloud:**
    
    ![Un diagrama de flujo de datos que ilustra una operación de unión en tablas múltiples.](/tableau/current/es-es/prep/es-es/Img/Online_union.png)  
    
    Como podrá observar, Tableau ha asociado automáticamente los campos del mismo nombre y tipo.
    
    También puede comprobar que los **colores** asignados a los pasos del flujo se usan en los perfiles de unión de filas para indicar la procedencia del campo y que también aparecen en la **banda de colores** en la parte superior de cada campo para indicar si el campo está presente en la tabla.
    
    Asimismo, se ha añadido un nuevo campo llamado Nombres de tablas que muestra las tablas de donde provienen todas las filas de la unión de filas.
    
    También aparece una lista de campos no coincidentes en el panel de resumen donde puede ver de forma inmediata que los campos Product y Discounts solo aparecen en el archivo Orders\_Central.
4. Para analizar más detenidamente estos campos, en el panel **Resultados de la unión de filas**, seleccione la casilla de verificación Mostrar únicamente campos no coincidentes.
    
    ![Los datos son los mismos, pero el nombre del campo no coincide.](/tableau/current/es-es/prep/es-es/Img/prep_union_step_mismatch.png)
    
    Si observa los datos de los campos, podrá ver rápidamente que los datos son los mismos, pero el nombre de campo es distinto.Puede cambiar el nombre de campo, pero también puede arrastrar y soltar estos campos para fusionarlos.Veamos cómo.
5. Seleccione el campo Product, y arrástrelo y suéltelo en el campo Product Name para fusionarlos.Una vez fusionados los campos, ya no aparecerán en el panel.
    
    ![Arrastrar y soltar para fusionar campos.](/tableau/current/es-es/prep/es-es/Img/prep_union_merge.png)
6. Repita este paso para fusionar el campo Discounts con el campo Discount.
    
    El único campo no coincidente que queda es File Paths.En Tableau Prep Builder, este campo muestra las rutas de archivo para la unión de carácter comodín realizada previamente para los pedidos de South.Como esta información es importante, decide mantener este campo.
    
    > [!TIP]
    > 
    > **Consejo**: dispone de varias opciones para arreglar los campos no coincidentes después de la unión de filas.Si Tableau Prep detecta una posible coincidencia, la resaltará en amarillo.Para fusionar los campos, sitúe el cursor sobre el campo resaltado y haga clic en el botón de añadir ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) que aparece.  
    >   
    > Para conocer más formas de fusionar los campos de la unión de filas, consulte [Arreglar campos no coincidentes](https://help.tableau.com/current/prep/es-es/prep_combine.htm#Fix_union).
7. Desactive la casilla de verificación Mostrar únicamente campos no coincidentes para ver todos los campos incluidos en la unión de filas.
8. Asigne un nombre al paso de unión de filas para describir la operación realizada por esta unión.Por ejemplo, **Todos los pedidos**.

### Compruebe su trabajo: "Unir filas de datos" en acción.

_Haga clic en la imagen para reproducirla._

Es usted un genio de la limpieza.Mientras admira los resultados, recibe una llamada de su jefe.Se le había olvidado mencionar que también hay que incluir las devoluciones de productos en el análisis.Su jefe espera que esto no le lleve mucho trabajo.Afortunadamente, gracias a Tableau Prep, no supondrá ningún problema.

### Limpiar los datos sobre devoluciones de productos

Su jefe le ha enviado un archivo de Excel con las devoluciones de productos, y parece que los datos son algo caóticos.Añade el nuevo archivo **return\_reasons new** al flujo para analizarlo más detenidamente.

1. En el panel Conexiones, haga clic en Añadir conexión.Seleccione Microsoft Excel y vaya a los archivos de datos de muestra que ha estado utilizando para este ejercicio.(Consulte [Archivos de muestras](#sample_files) para descargar el archivo).
2. Seleccione **return reasons\_new.xlsx** y, a continuación, haga clic en Abrir para añadir el archivo al panel de flujo.
    
    Desea incluir únicamente cuatro campos de este archivo en su flujo: Order ID, Product ID, Return Reason y Notes.
3. En el panel Entrada de **returns\_new**, desactive la casilla de verificación en la parte superior de la columna más a la izquierda para desactivar todas las casillas.A continuación, seleccione la casilla de verificación de los campos Order ID, Product ID, Return Reason y Notes.
    
    ![Agregar un paso de limpieza devuelve datos.](/tableau/current/es-es/prep/es-es/Img/prep_return_file.png)
4. Cambie el nombre del paso de entrada para que refleje mejor los datos incluidos en esta entrada.En el panel de flujo, haga doble clic en el nombre del paso de entrada Returns\_new y escriba Devoluciones (todo).
    
    Si observa los valores de los campos de muestra, verá que el campo Notes parece contener muchos datos distintos combinados.
    
    Dado que hay que limpiar este archivo antes de seguir trabajando con los datos, debe añadir un paso de limpieza.
5. En el panel de flujo, seleccione **Devuelve (todo)**, haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) y añada un paso de limpieza.
    
    En el panel **de perfil**, cambie el tamaño del campo Notes para ver mejor las entradas.Para ello, haga clic y arrastre el borde exterior derecho del campo hacia la derecha.
6. En el campo Notes, use la barra de desplazamiento visual a la derecha de los valores de campo para analizar los valores.
    
    Verá varios problemas:
    
    - Algunas de las entradas tienen un espacio adicional en la entrada.Esto puede causar que un campo se lea como un valor nulo.
    - Parece que se ha incluido el nombre del aprobador en la entrada de las notas de devolución.Para poder trabajar mejor con estos datos, desea que esa información aparezca en otro campo.
    
    Para solucionar el tema de los espacios adicionales, como hay una opción de limpieza para eliminar espacios finales, decide probarla para ver si puede solucionar ese problema.
7. Seleccione el campo Notes.Haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) (la flecha desplegable en versiones anteriores) y seleccione Limpiar > Quitar espacios.
    
    ![La función de Tableau Prep para recortar espacios.](/tableau/current/es-es/prep/es-es/Img/prep_trimspaces.png)
    
    ¡Bien!Ha funcionado exactamente como pensaba. Los espacios adicionales han desaparecido.
    
    A continuación, desea crear otro campo para el nombre del aprobador.Para ello, utilice la opción Dividir valores en el menú.
8. Seleccione el campo Notes.Haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) (la flecha desplegable en versiones anteriores) y seleccione Dividir valores > División automática.
    
    Esta opción ha funcionado exactamente como esperaba. Ha dividido automáticamente las notas sobre la devolución y el nombre del aprobador en campos independientes.
    
    ![Tableau Prep divide automáticamente las notas de devolución y el nombre del aprobador en campos separados.](/tableau/current/es-es/prep/es-es/Img/prep_split1.png)
    
    Al igual que Tableau Desktop, Tableau Prep ha asignado un nombre automáticamente a estos campos.Por tanto, deberá cambiar el nombre de los nuevos campos para que sean más descriptivos.
9. Seleccione el campo Notes-Split 1.Haga doble clic en el nombre de campo y escriba Notas de devolución.
10. Repita este paso para el segundo campo y cambie el nombre a Aprobador.
11. Por último, elimine el campo Notes original, ya que no lo necesitará más.Seleccione el campo Notas, haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) (la flecha desplegable en versiones anteriores) y seleccione Eliminar (Eliminar campo en versiones anteriores) en el menú.
    
    ![Tarjetas de perfil en un paso de flujo de Tableau Prep para el motivo de la devolución, notas del cliente, quién aprobó la devolución y los campos de identificación del pedido y del producto.](/tableau/current/es-es/prep/es-es/Img/prep_clean_returns.png)
    
    Si observa el nuevo campo Aprobador, fíjese en que los valores del campo contienen los mismos nombres, pero escritos de manera distinta.Desea agruparlos para eliminar las variaciones de un mismo valor.
    
    ¿Quizá la opción Agrupar valores (Agrupar y reemplazar en versiones anteriores) le podría ayudar?
    
    Recuerda haber visto anteriormente la opción Caracteres habituales.Dado que estos valores comparten las mismas letras, esta opción puede ayudar.
12. Seleccione el campo Aprobador.Haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) (la flecha desplegable en versión anteriores) y seleccione Agrupar valores (Agrupar y reemplazar en versiones anteriores) > Caracteres comunes.
    
    ![Una tabla de nombres de aprobadores con un menú desplegable Agrupar valores por abierto y Caracteres comunes seleccionados.](/tableau/current/es-es/prep/es-es/Img/prep_group_common.png)
    
    Esta acción agrupa automáticamente todas las variaciones de cada nombre.Es exactamente lo que quería.
    
    Después de comprobar los otros nombres para garantizar que se han agrupado correctamente, haga clic en Listo para cerrar el editor de Agrupar valores.
    
    ![Una lista que agrupa nombres con caracteres comunes.](/tableau/current/es-es/prep/es-es/Img/prep_group_common1.png)
    
    Este archivo ya tiene mejor aspecto.
13. Asigne un nombre al paso de limpieza para llevar un seguimiento del trabajo.Por ejemplo, **Notas limpiadas**.

Una vez limpiados los datos de devoluciones de productos, añada estos datos a los datos de los pedidos en los archivos en los que ha aplicado la unión de filas.Sin embargo, muchos de estos campos no existen en los archivos que tienen la unión de filas.Para añadir estos campos (columnas de datos) al conjunto de datos en los que se ha aplicado la unión de filas, debe usar una unión de columnas.

### Unir columnas de datos

Para unir columnas de datos, los archivos deben tener al menos un campo en común.Sus archivos comparten los campos Order ID y Product ID, de modo que puede aplicar la unión de columnas a partir de estos campos para ver todas las filas que tengan esos campos en común.Recuerda haber visto una opción para crear una unión de columnas al crear la unión de filas mediante la funcionalidad de arrastrar y soltar, y decide probarla.

1. En el panel de flujo, arrastre el paso Notas limpiadas al paso de unión de filas Todos los pedidos y suéltelo en Unir columnas.
    
    ![Tableau Prep ha agregado los nuevos archivos a la unión de filas anterior.](/tableau/current/es-es/prep/es-es/Img/prep_join_return.png)
    
    Al unir columnas de datos, Tableau Prep muestra los resultados de la unión en el Perfil de unión de columnas.
    
    Trabajar con uniones de columnas puede ser complicado.A menudo, querrá tener una visión clara de los factores incluidos en la unión de columnas (por ejemplo, los campos utilizados para unir los archivos, el número de filas incluido en los resultados, y todos los campos que no se han incluido o que tienen valores nulos).
    
    Cuando revise los resultados de una unión de columnas en Tableau Prep, comprobará que tiene toda la información e interacción que necesita al alcance de la mano.
    
    ![Puede comprobar la unión de columnas e interactuar con ella desde el último panel de la izquierda en el perfil de la unión de columnas.](/tableau/current/es-es/prep/es-es/Img/prep_join_details.png)
    
    > [!TIP]
    > 
    > **Consejo:** puede comprobar la unión de columnas e interactuar con ella desde el último panel de la izquierda en el perfil de la unión de columnas.También puede editar los valores directamente en los paneles Cláusulas de unión y realizar operaciones de limpieza en el panel Resultados de la unión de columnas.  
    >   
    > Haga clic en el diagrama Tipo de unión de columnas para probar diferentes configuraciones y ver el número de filas incluidas o excluidas para cada tabla de la sección Resumen de los resultados de la unión de columnas.  
    >   
    > Seleccione los campos que quiere unir en la sección Cláusulas de unión aplicadas o añada alguna de las cláusulas de unión sugeridas en la sección Recomendaciones de cláusulas de unión.  
    >   
    > Para obtener más información sobre las uniones de columnas, consulte [Agregación y unión de filas o columnas de datos](https://help.tableau.com/current/prep/es-es/prep_combine.htm).
    
    Verá que se han excluido más de 13 000 filas de los archivos **Todos los pedidos**.Cuando creó su unión, Tableau Prep se unió automáticamente en el campo Product ID, pero también quería que se uniera en el campo Order ID.
    
    Si analiza el panel izquierdo del perfil de unión de columnas, verá que Order ID se encuentra en la lista de cláusulas de unión de columnas recomendadas, de modo que puede añadir la unión rápidamente desde allí.
2. En el panel izquierdo del perfil Unión de columnas, en la sección Recomendaciones para cláusulas de unión de columnas, seleccione Order ID = Order ID y haga clic en el botón de añadir ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addvalueicon.png) para añadir la cláusula de unión de columnas.
    
    ![El tipo de unión de columnas se establece en una unión interna (la configuración predeterminada en Tableau Prep), la unión solo incluye valores que existan en ambos archivos.](/tableau/current/es-es/prep/es-es/Img/prep_join_rec.png)
    
    Dado que el Tipo de unión de columnas se establece en una unión interna (la configuración predeterminada en Tableau Prep), la unión solo incluye valores que existan en ambos archivos.Sin embargo, desea obtener todos los datos de sus archivos de Pedidos y los datos de devoluciones de esos archivos.Para ello, tendrá que cambiar el tipo de unión de columnas.
3. En la sección Tipo de unión de columnas, haga clic en el lado del diagrama para incluir todos los pedidos.En el siguiente ejemplo, haga clic en el lado izquierdo del diagrama para cambiar el tipo de unión a una unión izquierda e incluya todos los datos del paso de unión de filas Todos los pedidos y todos los datos correspondientes del paso de Notas limpiadas.
    
    ![Todos los datos de esos archivos de pedidos de venta y cualquier dato de devoluciones que se aplique a esos pedidos.](/tableau/current/es-es/prep/es-es/Img/prep_join_rec2.png)
    
    Ahora tiene todos los datos de esos archivos de pedidos de venta y cualquier dato de devoluciones que se aplique a esos pedidos.Revise el panel Cláusulas de unión de columnas para ver los valores únicos que no existen en el otro archivo.
    
    Por ejemplo, hay muchas filas de pedidos (mostradas en rojo) sin datos de devoluciones.Es estupendo poder analizar la unión de columnas con este nivel de detalle.
    
    Está deseando empezar a analizar estos datos en Tableau Desktop, pero se da cuenta de que antes desea limpiar algunos de los resultados de la unión de columnas.¡Ahora ya sabe cómo hacerlo!
    
    > [!TIP]
    > 
    > **Consejo:** en algún momento podría preguntarse si los datos están lo suficientemente limpios.Desde Tableau Prep Builder, puede obtener una vista previa de los datos en Tableau Desktop desde cualquier paso en el flujo para comprobarlo.  
    >   
    > Haga clic con el botón derecho en el paso del panel Flujo y seleccione Vista previa en Tableau Desktop en el menú.  
    >   
    > Puede experimentar con los datos libremente, ya que cualquier cambio realizado en Tableau Desktop no sobrescribirá la fuente de datos en Tableau Prep Builder.Para obtener más información, consulte [Ver la salida del flujo en Tableau Desktop](https://help.tableau.com/current/prep/es-es/prep_save_share.htm#View).
4. Antes de empezar la limpieza de los resultados de la unión de columnas, asigne el nombre Pedidos y devoluciones al paso de Unión de columnas y guarde el flujo.

### Limpiar los resultados de la unión de columnas

**Nota**: Para limpiar los campos en la unión de columnas, puede realizar operaciones de limpieza directamente en el paso de unión de columnas.En este tutorial, añadiremos un paso de limpieza para que pueda ver claramente sus operaciones de limpieza.Si quiere intentar realizar estos pasos directamente en el paso de unión de columnas, sáltese los pasos 1 y 3 que aparecen a continuación.

Al unir ambos pasos, se añadieron los campos comunes Order ID y Product ID de ambas tablas.

Ahora, desea mantener el campo Product ID de todos sus pedidos y el campo Order ID del archivo de devoluciones, y eliminar los campos duplicados de esos archivos.Tampoco necesita los campos Rutas de archivo y Nombres de tablas del archivo de salida, por lo que también desea eliminarlos.

> [!TIP]
> 
> **Consejo:** al unir columnas de tablas mediante campos que existan en ambos archivos, Tableau Prep introduce ambos campos y cambia el nombre del campo duplicado del segundo archivo añadiendo "-1" o "-2" al nombre de campo.Por ejemplo, Order ID y Order ID-1.

1. En el panel de flujo, seleccione **Pedidos+Devoluciones**, haga clic en el icono ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) "+" y añada un paso de limpieza.
2. En el panel de perfil, seleccione y elimine los campos siguientes:
    
    - Nombres de tablas
    - Order ID
    - Rutas de archivo (solo Tableau Prep Builder)
    - Product ID-1
    
    ![Un flujo de Tableau Prep que muestra varias tarjetas de perfil seleccionadas con el menú Más opciones abierto y la opción Eliminar resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_clean_orders_returns.png)
3. Cambie el nombre del campo Order ID-1 a Order ID.
    
    Hay varios valores nulos en aquellos casos en los que el producto se devolvió, pero no se incluyó ninguna nota de la devolución ni se indicó ningún aprobador.Para simplificar el análisis de estos datos, añada un campo con un valor de Sí o No para indicar si el producto se devolvió.
    
    Este campo no existe, pero puede añadirlo creando un campo calculado.
4. En la barra de tareas, haga clic en Crear campo calculado.
5. Asigne el nombre ¿Devuelto? al campo, escriba el siguiente cálculo y haga clic en Guardar.
    
    `If ISNULL([Return Reason])=FALSE THEN "Yes" ELSE "No" END`
    
    ![El Editor de cálculos que muestra la sintaxis de cálculo para crear un campo booleano denominado "¿Devuelto?" con valores "Sí" y "No".](/tableau/current/es-es/prep/es-es/Img/prep_calc_returned_bool.png)
    
    Para el análisis, también le gustaría saber el número de días que tarda un pedido en enviarse, pero tampoco tiene ese campo.
    
    Sin embargo, tiene toda la información que necesita para crearlo, así que puede añadir otro campo calculado para ello.
6. En la barra de tareas, haga clic en Crear campo calculado.
7. Asigne el nombre Días hasta el envío al campo, escriba el siguiente cálculo y haga clic en Guardar.
    
    `DATEDIFF('day',[Order Date],[Ship Date])`
    
    ![El editor de cálculos que muestra una fórmula para calcular la diferencia entre dos fechas.](/tableau/current/es-es/prep/es-es/Img/prep_calc_days2ship.png)
8. Asigne el nombre Pedidos y devoluciones limpios al paso.
9. Guarde el flujo.
    
    ![Un flujo de Tableau Prep con un paso de limpieza seleccionado y el panel Cambios abierto que muestra las acciones de limpieza realizadas después de un paso de unión.](/tableau/current/es-es/prep/es-es/Img/prep_clean_orders_return2.png)

## 5.Ejecutar el flujo y generar resultados

Los datos van adquiriendo un buen aspecto, y ya está preparado para generar el archivo de salida y analizarlo en Tableau Desktop.Lo único que necesita es ejecutar el flujo y generar el archivo de extracción.Para ello, añada un paso de Salida.

En función del entorno en el que trabaje, puede generar el flujo en un archivo (solo Tableau Prep Builder), en una fuente de datos publicada o en una base de datos.

1. En el panel de Flujo, seleccione **Limpiar pedidos+devoluciones**, haga clic en el icono ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) "+" y seleccione Salida (Añadir salida en versiones anteriores).
    
    Cuando añade un paso de salida, se abre el panel Salida y se muestra una instantánea de los datos.Desde aquí puede seleccionar el tipo de salida que desea generar, y especificar el nombre y la ubicación para guardar el archivo.
    
    La ubicación predeterminada es el repositorio de Tableau Prep Builder, en la carpeta de las fuentes de datos.
    
    ![Botón Tableau Prep para ejecutar flujo.](/tableau/current/es-es/prep/es-es/Img/prep_tutorial_run.png)
2. En el panel izquierdo del menú desplegable Guardar salida en, dependiendo de dónde esté trabajando, realice una de las siguientes acciones:
    
    **Tableau Prep Builder**
    
    1. Seleccione Archivo (seleccione Guardar en archivo en versiones anteriores).
    2. Haga clic en el botón Examinar y, en el cuadro de diálogo Guardar extracción como, escriba un nombre para el archivo (por ejemplo, Pedidos\_Devoluciones\_Superstore) y haga clic en Aceptar.
    3. En el campo Tipo de salida, seleccione un tipo de salida.Seleccione Extracción de datos de Tableau (.hyper) para Tableau Desktop o Valores separados por comas (.csv) si desea compartir la extracción con un tercero.
    
    **Tableau Server o Tableau Cloud**
    
    1. Seleccione **Fuente de datos publicada**.
    2. Seleccione un proyecto.
    3. Escriba un nombre para el archivo, por ejemplo, Orders\_Returns\_Superstore.
    
    > [!TIP]
    > 
    > **Consejo:** hay varias opciones para generar la salida de su flujo.Puede generar un archivo de extracción (solo Tableau Prep Builder), publicar los datos como una fuente de datos en Tableau Server o Tableau Cloud, o escribir los datos en una base de datos.Para obtener más información sobre cómo generar archivos de salida, consulte [Crear archivos de extracción de datos y fuentes de datos publicadas](https://help.tableau.com/current/prep/es-es/prep_save_share.htm#Extract).
3. En la sección Opciones de escritura, consulte las opciones para escribir los nuevos datos en los archivos.Desea utilizar el valor predeterminado (Crear tabla) y reemplazar la tabla con su salida flujo, por lo que no hay nada que cambiar aquí.
    
    > [!TIP]
    > 
    > **Consejo:** a partir de la versión 2020.2.1, puede elegir cómo desea escribir los datos de flujo en la tabla.Puede elegir entre dos opciones; Crear tabla o Anexar tabla.De forma predeterminada, Tableau Prep utiliza la opción Crear tabla y sobrescribe los datos de la tabla con los nuevos datos cuando ejecuta el flujo.Si elige Anexar tabla, Tableau Prep agrega los datos de flujo a la tabla existente para que pueda realizar un seguimiento de los datos nuevos e históricos en cada ejecución de flujo.Para obtener más información, consulte [Configurar opciones de escritura](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm#flow-writeoptions)
4. En el panel Salida, haga clic en Ejecutar flujo o seleccione el botón Ejecutar flujo![El botón Ejecutar flujo se muestra como una flecha que apunta hacia la derecha.](/tableau/current/es-es/prep/es-es/Img/prep_run_flow.png) en el panel del flujo para generar una salida.
    
    **Nota:** si está trabajando en la web, haga clic en **Publicar** para publicar el flujo borrador.Solo se pueden ejecutar los flujos publicados.
5. Cuando termine de ejecutarse el flujo, aparece un cuadro de diálogo de estado que indica si el flujo se ha ejecutado correctamente y el tiempo empleado para ello.Haga clic en Listo para cerrar el cuadro de diálogo.
    
    ![Mensaje que indica que se terminó de ejecutar el flujo.](/tableau/current/es-es/prep/es-es/Img/prep_run_flow_status.png)
    
    Si trabaja en la web, vaya a la página Explorar\>Todos los flujos y busque el flujo.Puede ver el estado de la ejecución del flujo en la página Descripción general del flujo.
    
    ![La página Descripción general del flujo que muestra un flujo de Tableau Prep en la web.](/tableau/current/es-es/prep/es-es/Img/prep_pwa_getstarted.png)
    
    Para mantener sus datos actualizados, puede ejecutar el flujo manualmente o utilizar la línea de comandos.Si tiene habilitado Data Management y tiene Tableau Prep Conductor habilitado, también puede ejecutar el flujo según un programa en Tableau Server o en Tableau Cloud.
    
    A partir de la versión 2020.2.1 de Tableau Prep Builder y en la web, también puede optar por actualizar todos los datos cada vez que se ejecute el flujo o ejecutar el flujo mediante la actualización incremental y procesar solo los datos nuevos cada vez.
    
    Para obtener más información sobre cómo mantener sus datos actualizados, consulte los siguientes temas:
    
    - [Actualizar los archivos de salida del flujo desde la línea de comandos](https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm)
    - [Publicar un flujo en Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm)
    - [Actualizar datos de flujo mediante la actualización incremental](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm)

## Finalización y recursos

¡Ya es un experto en la preparación de datos!Partió de datos sucios, pero los ha transformado fácilmente.En poco tiempo, ha limpiado y preparado los datos de diferentes conjuntos, y los ha transformado en un conjunto de datos limpio y elegante que puede utilizar en Tableau Desktop para todos sus análisis.

¿Desea obtener más experiencia?Intente replicar el resto del flujo de muestra de Superstore con los archivos de datos de esta ubicación:

- [Orders\_South\_2015](https://mkt.tableau.com/PrepTutorials/orders_south_2015.csv)
- [Orders\_South\_2016](https://mkt.tableau.com/PrepTutorials/orders_south_2016.csv)
- [Orders\_South\_2017](https://mkt.tableau.com/PrepTutorials/orders_south_2017.csv)
- [Orders\_South\_2018](https://mkt.tableau.com/PrepTutorials/orders_south_2018.csv)
- [Orders\_Central](https://mkt.tableau.com/PrepTutorials/Orders_Central.csv)
- [Orders\_East](https://mkt.tableau.com/PrepTutorials/Orders_East.xlsx)
- [Orders\_West](https://mkt.tableau.com/PrepTutorials/Orders_West.csv)
- [returns\_reasons\_new](https://mkt.tableau.com/PrepTutorials/return_reasons_new.xlsx)
- [Quota](https://mkt.tableau.com/PrepTutorials/Quota.xlsx)

También puede encontrar los archivos en la ubicación siguiente del equipo después de instalar Tableau Prep Builder:  

- (Windows) `C:\Program Files\Tableau\Tableau Prep Builder <version>\help\Samples\en_US\Superstore Files`
- (Mac) `/Applications/Tableau Prep Builder <version>.app/Contents/help/Samples/en_US/Superstore Files`

¿Desea obtener más capacitación?Consulte estos [recursos](https://www.tableau.com/es-es/about/blog/2018/7/master-tableau-prep-list-learning-resources-92064) o complete un curso de [formación presencial](https://www.tableau.com/es-es/learn/classroom/prep).

¿Desea obtener más información sobre los temas tratados aquí?Consulte el resto de los temas de la ayuda en línea de Tableau Prep.

## Otros artículos de esta sección