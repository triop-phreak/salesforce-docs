---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d123072d615c422d5be8898ee694b85125c75714efdf319d8c7489a6d42ad43
title: Examinar datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_explore.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4605e105262a1eac729d6fd21bc6343edd7d22db62c494c8b3618de97985fca
description: Examine your data in Tableau Prep by reviewing data types, distributions, and values.
---
[Saltar al contenido principal](#main-content)

# Examinar datos

**Nota:** a partir de la versión 2020.4.1, puede crear y editar flujos en Tableau Server y Tableau Cloud.El contenido de este tema se aplica a todas las plataformas, a menos que se especifique lo contrario.Para obtener más información acerca de la creación de flujos en la web, consulte **Tableau Prep en la web** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_web_auth.htm) y [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_web_auth.htm).

Utilice las opciones de este tema para entender mejor la composición de sus datos, los cambios que debe hacer y el efecto de las operaciones incluidas en el flujo.

## Revisar los tipos de datos asignados a los datos

Al igual que Tableau Desktop, Tableau Prep interpreta los datos de los campos cuando arrastra una conexión al panel de flujo y le asigna un tipo de datos automáticamente.Dado que distintas bases de datos pueden manipular los datos de diferentes maneras, la interpretación de Tableau Prep podría no ser siempre la correcta.

Para cambiar un tipo de datos, haga clic en el icono del tipo de datos y seleccione el tipo de datos correcto en el menú contextual.También puede cambiar los tipos de datos de cadena o entero a fecha (o a fecha y hora). En ese caso, Tableau Prep activará el análisis automático de fechas (DateParse) para cambiar estos tipos de datos.Al igual que en Tableau Desktop, si los cambios no se han realizado correctamente, verá valores nulos en los campos y podrá crear un cálculo para realizar el cambio.

Para obtener más información sobre la funcionalidad DateParse, consulte [Convertir un campo en un campo de fecha](https://help.tableau.com/current/pro/desktop/es-es/data_dateparse.htm) en la ayuda de Tableau Desktop y de la creación web.

![Un menú Tipo de datos que muestra las funciones de datos disponibles.](/tableau/current/es-es/prep/es-es/Img/prep_profiledatatype.png)

Puede cambiar el tipo de datos en el paso de entrada después de conectarse a datos de las siguientes fuentes de datos:

- Microsoft Excel
- Archivos de texto
- Archivos PDF
- Box
- Dropbox
- Google Drive
- OneDrive

Para todas las demás fuentes de datos, añada un paso de limpieza u otro tipo de paso para realizar este cambio.Para ver una lista de las opciones de limpieza disponibles en los diferentes tipos de pasos, consulte [Sobre las operaciones de limpieza](https://help.tableau.com/current/prep/es-es/prep_clean.htm#Edit).

## Ver detalles del tamaño de sus datos

Tras conectar los datos, añada una tabla al flujo y, a continuación, añada un paso.Puede utilizar el panel Perfil para ver el estado actual y estructurar los datos y detectar nulos y valores atípicos.

- **Número de campos y columnas**: en la esquina superior izquierda del panel de perfil encontrará información que resume el número de campos y filas que hay en los datos en un punto concreto del flujo.Tableau Prep redondea al millar más cercano.En el ejemplo siguiente, hay 21 campos y 3000 filas en el conjunto de datos.
    
    ![La parte superior del panel Perfil que muestra el número resumido de campos y filas en los datos en un punto particular del flujo.](/tableau/current/es-es/prep/es-es/Img/prep_fields.png)
    
    Si sitúa cursor sobre el número de campos y filas, verá el número exacto de filas (en este ejemplo, 2848).
    
    ![El estado del cursor en la parte superior del panel de perfil para ver el número exacto de filas.](/tableau/current/es-es/prep/es-es/Img/prep_fields_exact.png)
- **Tamaño del conjunto de datos**: para trabajar con un subconjunto de los datos, especifique el número de filas que se deben incluir en la pestaña Muestra del panel Entrada.
- **Muestreado**: para que pueda interactuar directamente con los datos, Tableau Prep trabaja con un subconjunto de los datos sin procesar.El número de filas está determinado por los tipos de datos y el número de campos representados.Los campos de cadena ocupan más espacio de almacenamiento que los campos de enteros, de modo que, si tiene 10 campos de cadena en su conjunto de datos, podría obtener menos filas que si tuviera 10 campos de números enteros.
    
    Un indicador Muestreado![Un sello con la etiqueta "Muestreado", que indica que el conjunto de datos de flujo es solo una muestra del conjunto de datos completo.](/tableau/current/es-es/prep/es-es/Img/prep_sampledbadge.png) aparece junto a los detalles del tamaño en el panel de perfil para indicar que se trata de un subconjunto de los datos.Puede modificar la cantidad de datos que incluye en el flujo.Al crear o editar flujos en la web, se aplican límites de datos adicionales.Para obtener más información, consulte [Definir el tamaño de la muestra](https://help.tableau.com/current/prep/es-es/prep_configure_dastaset.htm#sample).
- **Número de valores únicos**: el número que aparece junto a cada encabezado de campo representa los valores únicos que hay en ese campo.Tableau Prep redondea al millar más cercano.En el ejemplo siguiente, hay 3000 valores únicos representados en el campo Descripción, pero, si sitúa el cursor sobre el número, verá el número exacto de valores únicos.
    
    ![El estado flotante en una tarjeta de perfil que muestra la cantidad exacta de valores para un campo en el flujo.](/tableau/current/es-es/prep/es-es/Img/prep_fields2.png)

## Ver la distribución de los valores o los valores únicos

De forma predeterminada, Tableau Prep agrupa valores numéricos, de fecha, y de fecha y hora de un campo en contenedores.Estos contenedores también se denominan agrupaciones.Estas agrupaciones garantizan que pueda ver la distribución de los valores en su conjunto, e identificar rápidamente valores atípicos y nulos.El tamaño de la agrupación se calcula en función de los valores mínimos y máximos del campo, y los valores nulos siempre aparecen en la parte superior de la distribución.

Por ejemplo, las fechas de pedido y de envío se resumen o "agrupan" por año.Cada agrupación representa un año desde enero del año que comienza hasta enero del año siguiente, y se etiqueta como corresponde.Dado que hay fechas de ventas y fechas de envío de finales de 2018 y 2019, se crea una agrupación para el siguiente año para esos valores.

![Tres gráficos de barras muestran la fecha del pedido, la fecha de envío y la región.Se muestra una descripción emergente que muestra las fechas y los detalles del campo.](/tableau/current/es-es/prep/es-es/Img/prep_profiletooltip.png)

Si un campo de datos discreto (o de categoría) contiene muchas filas o su distribución es tan grande que no puede mostrarse en el campo sin desplazarse, verá una distribución resumida a la derecha del campo.Haga clic y desplácese por la distribución para seleccionar valores específicos.

![Una lista de nombres de clientes, organizados alfabéticamente con un pequeño gráfico de barras horizontales.](/tableau/current/es-es/prep/es-es/Img/prep_minimap.png)

Si los datos contienen campos numéricos o de fecha, puede activar o desactivar la visualización de la versión detallada (discreta) o resumida (continua) de los valores.La vista resumida muestra el intervalo de valores en un campo y la frecuencia de aparición de determinados valores.

Activar y desactivar esta vista puede ayudarle a aislar valores únicos (por ejemplo, el número de registros con valor "3" en un campo) o la distribución de los valores (por ejemplo, la suma de todos los registros con valor "3" en un campo).

Para activar o desactivar la vista:

1. En el panel Perfil, en el panel Resultados o en la cuadrícula de datos, haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) de un campo de datos o numérico.
    
    ![En el panel Perfil, menú Más opciones, la opción para cambiar el estado de la vista de Detalle a Resumen.](/tableau/current/es-es/prep/es-es/Img/prep_fieldcontextmenu.png)
2. En el menú contextual, seleccione Detalle para ver una versión detallada de los valores, o Resumen para ver la versión distribuida.

## Buscar su flujo

Al trabajar con su flujo, puede utilizar varias opciones de búsqueda para encontrar rápidamente pasos, campos o cálculos específicos que desee revisar o sobre los que desee realizar acciones.

### Buscar en todo el flujo

_Compatible con Tableau Prep Builder, Tableau Cloud y Tableau Server versión 2026.3 y posteriores._

En el menú superior puede usar palabras clave para buscar en todo el flujo y encontrar pasos, nombres de campos calculados, descripciones y expresiones de fórmula.Las coincidencias se muestran con los términos de búsqueda en negrita y los detalles se muestran en una fila secundaria.

![En Tableau Prep, los resultados de búsqueda de palabras clave al buscar en un flujo.](/tableau/current/es-es/prep/es-es/Img/prep_search_flow.png)

1. Abra un flujo.
2. En el menú superior, haga clic en el icono Buscar ![Icono de lupa que representa “búsqueda”.](/tableau/current/es-es/prep/es-es/Img/prep_searchicon.png) o haga clic en Ctrl+K o Comando+K (MacOS).
3. En el campo de búsqueda, escriba una palabra clave para buscar en todo el flujo.
4. Haga clic en el resultado de la búsqueda y Tableau Prep le llevará a esa entrada en su flujo.

### Buscar campos y valores en un paso

En el panel Perfil o en el panel Resultados puede buscar campos o valores en los que tenga un interés particular y usar los resultados de búsqueda para filtrar los datos.

A partir de la versión 2021.1.1, cuando busque campos, se mostrará un nuevo indicador que contiene el número de campos encontrados para que pueda comprender mejor los resultados de búsqueda.Si no se encuentra ningún campo, se mostrará otro mensaje.

Para buscar campos, escriba un término de búsqueda completo o parcial en el cuadro de búsqueda de la barra de herramientas.

![Campos de búsqueda en Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_searchfields.png)

Para buscar un valor en un campo:

1. Haga clic en el icono de búsqueda ![Icono de búsqueda.](/tableau/current/es-es/prep/es-es/Img/prep_searchicon.png) de un campo y escriba un valor.
    
    ![Un filtro de Opciones de búsqueda con "Contiene" seleccionado.](/tableau/current/es-es/prep/es-es/Img/prep_highlighting2.png)
2. Para usar las opciones de búsqueda avanzada, haga clic en el botón Opciones de búsqueda....
    
    ![Una lista de opciones de búsqueda y botones para crear un filtro a partir de la búsqueda.](/tableau/current/es-es/prep/es-es/Img/prep_searchoptions.png)
3. Para usar los resultados de búsqueda con el fin de filtrar los datos, seleccione Mantener solamente o Excluir.
    
    En el panel Flujo aparece un icono de filtro sobre los pasos en cuestión.

## Copiar valores de campo en la cuadrícula de datos

_Compatible con Tableau Prep Builder y Tableau Server 2022.3 y posteriores y en Tableau Cloud 2022.2 (agosto) y posteriores._

Copie fácilmente un conjunto seleccionado de valores de la cuadrícula de datos y péguelos en cualquier documento como Microsoft Excel, archivos de texto (.csv), correo electrónico y más.Incluso puede copiarlos y pegarlos en el editor SQL para ejecutar rápidamente una consulta SQL.

1. En la cuadrícula de datos, seleccione uno o más valores de campo para copiar.
2. Haga clic con el botón derecho o Cmd + clic (MacOS) en los valores de campo seleccionados y seleccione Copiar en el menú.También puede utilizar los métodos abreviados de teclado Ctrl + C o cmd+C (MacOS) o seleccionar Copiar en el menú de la barra de herramientas ...
    
    ![El menú de clic derecho en la cuadrícula de datos que muestra la opción Copiar.](/tableau/current/es-es/prep/es-es/Img/prep_datagrid_copy.png)
3. Pegue los campos copiados en su documento o ubicación.
    
    **Nota**: Editar > Copiar actualmente no copia valores de campo de la cuadrícula de datos.

## Ordenar valores y campos

**Panel de perfil**

Las opciones de orden de una tarjeta de perfil le permiten ordenar las agrupaciones (el número de valores representados por las barras de distribución) en orden ascendente o descendente u ordenar los valores de campo individuales alfabéticamente.

![Un menú de ordenación con opciones para ordenar de forma descendente, ascendente, de A a Z o de Z a A.](/tableau/current/es-es/prep/es-es/Img/prep_sort.png)

**Cuadrícula de datos**

Ordene los detalles del nivel de fila de sus campos en orden ascendente o descendente.

![](/tableau/current/es-es/prep/es-es/Img/prep_grid_sort_asc.png)![](/tableau/current/es-es/prep/es-es/Img/prep_grid_sort_desc.png)

### Reordenar campos

_Se admite cambiar el orden de los campos mediante la vista de lista en la versión 2022.2.1 y posteriores._

Puede cambiar el orden de los campos desde el panel Perfil, la cuadrícula de datos o la vista de lista arrastrándolos y soltándolos en una nueva posición.

Para reorganizar el orden de sus campos:

1. En el panel Perfil, el panel Resultados, la cuadrícula Datos o la vista de **lista**, seleccione una o más tarjetas o campos de perfil.
2. Arrastre la tarjeta de perfil o el campo hasta que vea aparecer la línea de destino negra.
3. Coloque la tarjeta de perfil o el campo en su lugar.  
    El panel de perfil, la cuadrícula de datos y la vista de lista están sincronizados para que el campo aparezca en el mismo orden en todos los lugares.El nuevo orden de los campos es persistente en todos los productos de Tableau cuando se ejecutan y programan flujos.

**Cambiar el orden de la cuadrícula de datos**

<table><colgroup><col style="width: 814px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_reorder1.png" alt="Reordenar los campos con la reordenación de la cuadrícula de datos."></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_reorder2.png" alt="Los campos se han reordenado con la reordenación de la cuadrícula de datos."></td></tr></tbody></table>

**Reordenar vista de lista**

<table><tbody><tr><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_list_view_move.png" alt="El panel Perfil en la vista de Lista que muestra cómo arrastrar y soltar un campo para cambiar el orden."></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_list_view_move2.png" alt="El panel Perfil en la vista de lista que muestra los resultados de arrastrar un campo para reordenarlo."></td></tr></tbody></table>

## Resaltar campos y valores en un flujo

Tableau Prep hace que sea más fácil buscar campos y valores en los datos de su flujo.Localice el lugar donde se ha originado un campo y donde se usa en todo el flujo en el panel del flujo, o bien haga clic en valores concretos de una tarjeta de perfil o en la cuadrícula de datos para resaltar valores idénticos o relacionados.

### Localizar campos en un flujo

En Tableau Prep, puede resaltar todos los lugares en que se use un campo en un flujo, incluso el lugar en que se originó para ayudarle a localizar varios perdidos o a solucionar problemas relacionados con un flujo cuando no vea los resultados que espera.

Haga clic en un campo del panel Perfil en un paso de limpieza o en el panel Resultados en cualquier otro tipo de pasos y el panel de flujo destacará la ruta en la que se usa el campo.

**Nota:** Esta opción no está disponible para los tipos de pasos Entrada y Salida.

![Un diagrama de flujo de trabajo que muestra el proceso de unión de datos de pedidos y devoluciones.](/tableau/current/es-es/prep/es-es/Img/prep_lineage.png)

### Ver valores relacionados

Puede resaltar valores relacionados para encontrarlos en campos distintos.Si hace clic en un valor en la tarjeta Perfil del panel Perfil o del panel Resultados, todos los valores relacionados en los demás campos se resaltarán en azul.El color azul indica la distribución de la relación entre el valor seleccionado y los valores en otros campos.

Por ejemplo: para resaltar los valores relacionados, haga clic en el valor de un campo en el panel de perfil.Los valores relacionados en otros campos adquieren un color azul y la proporción de la barra resaltada en azul representa el grado de asociación.

![Tabla de datos con varias celdas resaltadas.](/tableau/current/es-es/prep/es-es/Img/prep_highlighting.png)

### Resaltar valores idénticos

Si selecciona un valor en la cuadrícula de datos, también se resaltan todos los valores idénticos.Este resaltado le ayudará a identificar patrones o irregularidades en los datos.

![Una tabla de datos que enumera las compras de los clientes, con celdas con el mismo valor resaltadas.](/tableau/current/es-es/prep/es-es/Img/prep_highlighting3.png)

## Otros artículos de esta sección