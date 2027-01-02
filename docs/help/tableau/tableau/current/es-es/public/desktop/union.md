---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e62e0e8336961d13d1d891982b4293d1469dd5ff5a52c8aa8e03011f04980927
title: Unir los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/union.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/union.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13da77839811090b6affc8ae58e5a620a130bb7c5c11e0e29672f5a8904b5f8b
description: Union tables to append rows from one table to another in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Unir los datos

Puede unir los datos para combinar dos o más tablas adjuntando valores (filas) de una tabla a otra.Para poder unir los datos en una fuente de datos de Tableau, las tablas deben proceder de la misma conexión.

## Conectores compatibles

Si su fuente de datos admite las uniones, la opción Nueva unión aparecerá en el panel izquierdo de la página de la fuente de datos una vez que se haya conectado a los datos.Los conectores compatibles pueden variar entre Tableau Desktop, Tableau Server y Tableau Cloud.

![El panel Conexiones con el icono Nueva unión resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/union_new_union.png)

Para obtener los mejores resultados, las tablas que combine mediante una unión deben tener la misma estructura. Es decir, cada tabla debe tener el mismo número de campos y los campos relacionados deben tener los mismos nombres de campo y tipos de datos.

Por ejemplo, supongamos que tiene la siguiente información de compra de clientes almacenada en tres tablas, separadas por meses.Los nombres de las tablas son "Mayo2016", "Junio2016" y "Julio2016".

<table><tbody><tr><td><p><b>Mayo2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Día</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">6</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">Juan</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">1</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #ffdab9;">Crédito</td></tr></tbody></table></td><td><p><b>Junio2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Día</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Efectivo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">Sam</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">2</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b0e0e6;">Crédito</td></tr></tbody></table></td><td><p><b>Julio2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Día</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Efectivo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">21</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">Jim</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #dcdcdc;">Efectivo</td></tr></tbody></table></td></tr></tbody></table>

Una unión de estas tablas crea la siguiente tabla única que contiene todas las filas de todas las tablas.

**Unión**

| Día | Cliente | Compras | Tipo |
| --- | --- | --- | --- |
| 4 | Lane | 5 | Crédito |
| 10 | Chris | 6 | Crédito |
| 28 | Juan | 1 | Crédito |
| 1 | Lisa | 3 | Crédito |
| 28 | Isaac | 4 | Efectivo |
| 28 | Sam | 2 | Crédito |
| 2 | Mario | 2 | Crédito |
| 15 | Wei | 1 | Efectivo |
| 21 | Jim | 7 | Efectivo |

## Unir tablas de forma manual

Aplique este método para unir manualmente tablas distintas.Con este método puede arrastrar tablas individuales desde el panel izquierdo de la página Fuente de datos hasta el cuadro de diálogo Unión.

### Para unir tablas de forma manual

1. En la página de la fuente de datos, haga doble clic en Nueva unión para configurar la unión.
    
    ![Debajo de una lista de hojas, se resalta el icono Nueva unión (una tabla con un engranaje).](/tableau/current/es-es/public/desktop/es-es/Img/union_union_new.png)
2. Arrastre una tabla del panel izquierdo hasta el cuadro de diálogo Unión.
    
    ![Un cursor que arrastra una tabla hacia el panel Conexión en el cuadro de diálogo Unión.](/tableau/current/es-es/public/desktop/es-es/Img/union_union_firsttable.png)
3. Seleccione otra tabla en el panel izquierdo y arrástrela directamente debajo de la primera tabla.
    
    ![Un cursor arrastra una segunda tabla al panel Conexión en el cuadro de diálogo Unión.](/tableau/current/es-es/public/desktop/es-es/Img/union_union_multipletables.png)
    
    **Consejo:** Para añadir varias tablas a la vez a una unión, pulse **Mayús** o **Ctrl** (**Mayús** o **Comando** en un equipo Mac), seleccione las tablas del panel izquierdo que desee unir y arrástrelas directamente debajo de la primera tabla.
4. Haga clic en Aplicar o en Aceptar para unir.

## Unir tablas mediante búsqueda con comodines (Tableau Desktop)

Use este método para configurar criterios de búsqueda para incluir tablas en la unión automáticamente.Use el carácter comodín, que es un asterisco (\*), para hacer que coincidan una secuencia o patrón de caracteres en los nombres de los libros y las hojas de trabajo de Excel, los libros y las hojas de trabajo de Hojas de cálculo de Google, los nombres de los archivos de texto, los nombres de los archivos JSON y PDF, y los nombres de las tablas de base de datos.

Al trabajar con datos de Excel, archivos de texto, archivos JSON o PDF, también puede usar este método para unir archivos en carpetas y hojas de trabajo en libros de trabajo.La búsqueda se centra en la conexión seleccionada.La conexión y las tablas disponibles en una conexión se muestran en el panel izquierdo de la página Fuente de datos.

### Para unir tablas mediante búsqueda con comodines

1. En la página de la fuente de datos, haga doble clic en Nueva unión para configurar la unión.
    
    ![Debajo de una lista de hojas, se resalta el icono Nueva unión (una tabla con un engranaje).](/tableau/current/es-es/public/desktop/es-es/Img/union_union_new.png)
2. Haga clic en Comodín (automático) en el cuadro de diálogo Unión.
    
    ![El cuadro de diálogo Unión con Comodín (automático) resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/union_pattern_new.png)
3. Escriba los criterios de búsqueda que desee que use Tableau para buscar las tablas que se incluirán en la unión.
    
    ![El cuadro de diálogo Unión configurado para incluir hojas con coincidencias de comodines para 2016.](/tableau/current/es-es/public/desktop/es-es/Img/union_pattern_pattern.png)
    
    Por ejemplo, puede escribir **\*2016** en el cuadro de texto Incluir para unir tablas en hojas de trabajo de Excel que terminan en "2016" en los nombres.Estos criterios de búsqueda darán como resultado la unión de las tablas Mayo2016, Junio2016 y Julio2016 (hojas de trabajo de Excel), de la conexión seleccionada.En este caso, la conexión se llama Ventas y la conexión establecida con el libro de trabajo de Excel que contenía las hojas de trabajo deseadas estaba en la carpeta trimestre\_3 del directorio de ventas (por ejemplo, Z:\\ventas\\trimestre\_3).
4. Haga clic en Aplicar o en Aceptar para unir.

### Expandir la búsqueda para encontrar más datos de Excel, texto, JSON y .pdf

Las tablas disponibles inicialmente para la unión se corresponden a las de la conexión que haya seleccionado.Si quiere unir más tablas ubicadas fuera de la carpeta actual (para archivos de Excel, de texto y JSON o .pdf) o en otro libro de trabajo (para hojas de Excel), marque una o ambas casillas de verificación en el cuadro de diálogo Unión para expandir la búsqueda.

Por ejemplo, imagine que desea unirtodaslas hojas de trabajo de Excel que terminan en "2016" en el nombre fuera de la carpeta actal.La conexión inicial que se realice a un libro de trabajo de Excel ubicado en el mismo directorio que en el ejemplo anterior, Z:\\ventas\\cuatrimestre\_3.

![El cuadro de diálogo Unión que muestra las opciones de configuración para las coincidencias de comodines.](/tableau/current/es-es/public/desktop/es-es/Img/union_pattern_pattern_expand.png)

- **Incluir:** Si escribe **\*2016** en el cuadro de texto Incluir y deja el resto de los criterios de búsqueda del diálogo como están, Tableau buscará todas las hojas de trabajo de Excel que terminen en "2016"en el nombre dentro de la carpeta actual.
    
    En el siguiente diagrama, el elemento resaltado en amarillo representa la ubicación actual, es decir, el libro de trabajo de Excel para el que creó una conexión en la carpeta "cuatrimestre\_3".El cuadro verde representa las tablas que pertenecen a los libros de trabajo y las hojas que se han unido como resultado de los criterios de búsqueda.
    
    ![Una representación visual de la estructura de un archivo.Se resaltan dos archivos.](/tableau/current/es-es/public/desktop/es-es/Img/union_pattern_default.png)
- **Incluir + Ampliar búsqueda a subcarpetas:** Si escribe **\*2016** en el cuadro de diálogo Incluir y marca la casilla de verificación Ampliar búsqueda a subcarpetas, Tableau hace lo siguiente:
    
    - Busca todas las hojas de trabajo de Excel que terminan en "2016" en los nombres dentro de la carpeta actual.
    - Busca más hojas de trabajo de Excel que terminan en "2016" en los nombres que se encuentran en los libros de trabajo de Excel, en las subcarpetas de la carpeta "cuatrimestre\_3".
    
    En el siguiente diagrama, el elemento resaltado en amarillo representa la ubicación actual, es decir, el libro de trabajo de Excel para el que creó una conexión en la carpeta "cuatrimestre\_3".El cuadro verde representa las tablas que pertenecen a los libros de trabajo y las hojas de trabajo que se han unido como resultado de los criterios de búsqueda.
    
    ![Una representación visual de la estructura de un archivo.Todos los archivos del tercer trimestre están resaltados.](/tableau/current/es-es/public/desktop/es-es/Img/union_pattern_subfolders.png)
- **Incluir + Ampliar búsqueda a carpetas padre:** Si escribe **\*2016** en el cuadro de diálogo Incluir y marca la casilla de verificación Ampliar búsqueda a carpetas padre, Tableau hace lo siguiente:
    
    - Busca todas las hojas de trabajo de Excel que terminan en "2016" en los nombres dentro de la carpeta actual, "cuatrimestre\_3".
    - Busca más hojas de trabajo de Excel que terminan en "2016" en los nombres que se encuentran en carpetas paralelas a la carpeta "cuatrimestre\_3".En este ejemplo: "cuatrimestre\_4" es la carpeta paralela.
    
    En el siguiente diagrama, el elemento resaltado en amarillo representa la ubicación actual, es decir, el libro de trabajo de Excel para el que ha creado una conexión en la carpeta "cuatrimestre\_3".Los cuadros verdes representan las tablas del libro de trabajo y las hojas de trabajo unidos como resultado de estos criterios de búsqueda.
    
    ![Una representación visual de la estructura de un archivo.Se resaltan dos archivos en el trimestre 3 y se selecciona un archivo en el trimestre 4.](/tableau/current/es-es/public/desktop/es-es/Img/union_pattern_parent.png)

- **Incluir + Ampliar búsqueda a subcarpetas + Ampliar búsqueda a carpeta principal:** Si escribe **\*2016** en el cuadro de texto Incluir y marca las casillas Ampliar búsqueda a subcarpetas y Ampliar búsqueda a carpeta principal, Tableau hará lo siguiente:
    
    - Busca todas las hojas de trabajo de Excel que terminan en "2016" en los nombres dentro de la carpeta actual, "cuatrimestre\_3".
    - Buscará más libros de trabajo de Excel que estén ubicados en las subcarpetas de la carpeta actual, "cuatrimestre\_3".
    
    - Buscará más libros de trabajo de Excel que estén ubicados en las carpetas paralelas y en las subcarpetas de la carpeta "cuatrimestre\_3".En este ejemplo: "quarter\_4" es la carpeta paralela.
    
    En el siguiente diagrama, el elemento resaltado en amarillo representa la ubicación actual (es decir, el libro de trabajo de Excel en el que ha creado una conexión).El cuadro verde representa las tablas del libro de trabajo y las hojas de trabajo unidos como resultado de estos criterios de búsqueda.
    
    ![Una representación visual de la estructura de un archivo.Todos los archivos del tercer y cuarto trimestre están resaltados.](/tableau/current/es-es/public/desktop/es-es/Img/union_pattern_subfolders_parent.png)

**Nota:** Al trabajar con datos de Excel, la búsqueda del comodín incluye rangos con nombre, pero excluye las tablas encontradas por el intérprete de datos.

## Cambiar el nombre, modificar o quitar uniones

Lleve a cabo tareas de unión básicas directamente en el lienzo de la página Fuente de datos.

Para cambiar el nombre a una unión

1. Haga doble clic en la tabla lógica que contiene tablas físicas con uniones de filas.
2. Haga doble clic en la tabla de unión de filas del lienzo de la capa física.
3. Escriba un nombre nuevo para la unión.
    
    ![Un cursor ha resaltado el nombre de la tabla, por lo que se puede cambiar su nombre.](/tableau/current/es-es/public/desktop/es-es/Img/union_union_rename.png)

Para añadir o eliminar tablas de la unión

1. Haga doble clic en la tabla lógica que contiene tablas físicas con uniones de filas.
2. Haga clic en la flecha desplegable de la unión y, a continuación, seleccione **Editar unión**.
3. Puede arrastrar más tablas del panel izquierdo para crear la unión, o también puede eliminar tablas situando el puntero sobre una tabla hasta que se muestre el icono de eliminación y, después, haciendo clic en el icono.
    
    ![Se muestra una lista de tablas en una unión.Junto a mayo de 2016, el cursor apunta al icono Eliminar.](/tableau/current/es-es/public/desktop/es-es/Img/union_union_customize.png)
4. Haga clic en Aplicar o Aceptar para completar la tarea.

Para eliminar una unión

- Haga doble clic en la tabla lógica que contiene tablas físicas con uniones de filas y, a continuación, haga clic en la flecha desplegable de la unión y seleccione **Quitar**.
    
    ![El menú desplegable junto a Compras muestra una lista de opciones."Eliminar" está resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/union_union_remove.png)

## Emparejar nombres de campo u ordenación de campos

Las tablas de una unión se combinan haciendo coincidir los nombres de campo.Al trabajar con datos de Excel, Hojas de cálculo de Google, archivos de texto, archivos JSON o archivos PDF, si no hay nombres de campo que coincidan (o si las tablas no contienen encabezados de columna), puede pedir a Tableau que combine las tablas siguiendo el orden de los campos de los datos subyacentes. Para ello, debe crear la unión y, después, seleccionar la opción **Generar los nombres de campo automáticamente** en el menú desplegable de la unión.

![El menú desplegable junto a Compras muestra una lista de opciones."Generar nombres de campos automáticamente" está resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/union_union_generatefieldnames.png)

## Metadatos sobre uniones

Después de crear una unión, se generan campos adicionales sobre la unión y se añaden a la cuadrícula.Los nuevos campos proporcionan información sobre la procedencia de los valores originales de la unión, incluidos los nombres de hoja y de tabla.Estos campos son útiles cuando se incrusta información crítica para el análisis en el nombre de hoja o de tabla.

Por ejemplo, las tablas usadas en el ejemplo anterior tienen información única sobre el mes y el año almacenada en el nombre de la tabla, en lugar de en los datos mismos.En este caso, puede usar el campo Nombre de tabla generado por la unión para acceder a esta información y usarla en el análisis.

![Una tabla con una vista de primer plano de las columnas Hoja y Nombre de tabla.](/tableau/current/es-es/public/desktop/es-es/Img/union_metadata.png)

Si se usa un rango con nombre en una unión, los valores nulos se muestran en el campo **Hoja**.

**Nota:** Puede usar los campos generados por una combinación, como **Hoja** o **Nombre de tabla**, como claves de combinación.Puede usar una tabla combinada en una combinación con otra tabla u otra tabla combinada.

## Combinar campos sin coincidencia en la unión

Si los nombres de los campos de la unión no coinciden, los campos contienen valores nulos.Puede combinar los campos que no coincidan en un solo campo mediante la opción de combinar y eliminar así los valores nulos.Cuando se utiliza la opción de combinar, los campos originales se sustituyen por un campo nuevo, en el que se muestra el primer valor que no es nulo para cada fila en los campos no coincidentes.

También puede crear su propio cálculo o, si es posible, modificar los datos subyacentes para combinar los campos que no coincidan.

Por ejemplo, supongamos que añadimos una cuarta tabla, “Agosto2016”, a los datos subyacentes.Pero esta tabla, en lugar de contener el nombre de campo estándar “Cliente”, contiene una versión abreviada denominada “Clie.”.

<table><tbody><tr><td><b>Agosto2016</b><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Día</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Clie.</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Maria</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kathy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vijay</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Efectivo</td></tr></tbody></table></td></tr></tbody></table>

Una unión de estas tablas creará una sola tabla que contiene todas las filas de las tablas, con varios valores nulos.Puede usar la opción de combinar para combinar los campos de cliente relacionados en un solo campo.

<table><tbody><tr><td><p><b>Unión</b> (con valores nulos)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Día</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #b4c8b3;">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tipo</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Clie.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Efectivo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Efectivo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Efectivo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">nulo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">nulo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b4c8b3;">nulo</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Efectivo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vijay</td></tr></tbody></table></td><td><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/union_arrow.png" alt="Una flecha gruesa que apunta hacia la derecha."></p></td><td><p><b>Unión</b> (con columnas combinadas)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Día</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tipo</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Cliente, clie.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lane</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Chris</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Juan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lisa</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Efectivo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Isaac</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Sam</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Mario</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Efectivo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Wei</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Efectivo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Jim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Efectivo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b4c8b3;">Vijay</td></tr></tbody></table></td></tr></tbody></table>

Después de combinar campos, puede usar el campo generado por la combinación en un pivote o una división, o usar el campo como una clave de combinación.También puede cambiar el tipo de datos del campo generado a partir de una combinación.

Para combinar campos sin coincidencia

1. Seleccione dos o más columnas en la cuadrícula.
2. Haga clic en la flecha desplegable de la columna y seleccione **Combinar campos sin coincidencia**.

Para eliminar una combinación

- Haga clic en la flecha desplegable de la columna del campo combinado y seleccione **Eliminar Combinar**.

## De un vistazo: trabajar con uniones

### Tableau Desktop y creación web (Tableau Cloud y Tableau Server)

- Puede usar una tabla unida en una combinación.
- Puede usar una tabla combinada en una combinación con otra tabla combinada.
- Los campos generados por una combinación, Hoja y Nombre de tabla, se pueden utilizar como clave de combinación.
- Si se usa un rango con nombre en una unión, los valores nulos se muestran en el campo Hoja.
- El campo generado a partir de una fusión se puede utilizar en una tabla dinámica.
- El campo generado a partir de una combinación se puede utilizar como clave de combinación.
- El tipo de datos del campo generado a partir de una combinación se puede modificar.
- Una tablas desde la misma conexión.Es decir, no puede unir tablas de diferentes bases de datos.

### Tableau Desktop solamente

- Al trabajar con datos de Excel, la búsqueda del comodín incluye rangos con nombre, pero excluye las tablas encontradas por el intérprete de datos.
- El campo generado a partir de una combinación se puede utilizar en un pivote o división.
- Para unir un archivo JSON, este debe tener una extensión .json, .txt o .log.Para obtener más información sobre el trabajo con datos JSON, consulte [Archivo JSON](https://help.tableau.com/current/public/desktop/es-es/examples_json.htm).
- Al efectuar una búsqueda con comodines para unir tablas en un archivo PDF, el resultado de la unión se centra en las páginas escaneadas en el archivo PDF inicial al que se conectó.Para obtener más información sobre cómo trabajar con datos en archivos .pdf, consulte [Archivo PDF](https://help.tableau.com/current/public/desktop/es-es/examples_pdf.htm).
- Los procedimientos almacenados no pueden unirse.
- Al trabajar con datos de bases de datos, puede convertir la unión en un SQL personalizado.