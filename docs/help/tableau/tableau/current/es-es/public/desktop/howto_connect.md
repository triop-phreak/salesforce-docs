---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17467ff8231f92c834bf451fd393bb468b01dbb94074a97f21f4acf9d6c6c96f
title: Editar fuentes de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/howto_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/howto_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd7235d6635f0dd65e105672ade44b5f3e8ddd1d75f9d69e7b76c3dd456885c1
description: Edit data sources, including joining tables, creating calculations, and renaming fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Editar fuentes de datos

Para mejorar la funcionalidad de su libro de trabajo, puede modificar la fuente de datos en la que se basa.Al editar su fuente de datos, puede realizar varias tareas, como agregar tablas mediante una operación de unión.Para obtener una comprensión detallada de las tareas de edición comunes, consulte estos recursos:

- **Agregar tablas a sus datos**: aprenda a [combinar varias tablas](https://help.tableau.com/current/pro/desktop/es-es/relate_tables.htm) en su fuente de datos para obtener información completa y realizar análisis más informados.
- **Conectarse a una consulta de SQL personalizada (Tableau Desktop)**: descubra cómo [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/public/desktop/es-es/customsql.htm), lo que le permitirá aprovechar el poder de SQL para extraer y manipular datos según sus requisitos específicos.
- **Utilizar un procedimiento almacenado (Tableau Desktop)**: obtenga información cuando [Usar un procedimiento almacenado](https://help.tableau.com/current/public/desktop/es-es/connect_basic_stored_procedures.htm), lo que le permite ejecutar conjuntos predefinidos de acciones o cálculos en sus datos.

## Cómo editar la fuente de datos

1. Desde cualquier hoja de trabajo, en el menú Datos, elija la fuente de datos.
2. Seleccione Editar fuente de datos.
3. En la página de la fuente de datos, haga los cambios necesarios a la fuente de datos.La tabla de datos se actualiza con los datos de la nueva fuente de datos.

![Conectarse a una fuente de datos en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/howto_connect_img_1.01.png)

  

## Navegar por la cuadrícula de datos

Dentro de la página de fuente de datos, se le proporcionan opciones para analizar y visualizar sus datos.Una de estas opciones es ordenar, que le permite organizar sus datos de forma estructurada.Al ordenar columnas y filas, puede organizar y entender fácilmente la información disponible.

### Ordenar columnas

Ordenar columnas es una forma sencilla y eficaz de poner orden en sus datos.Tanto si prefiere ordenarlos según la tabla o la fuente de datos, el proceso es sencillo.En la cuadrícula, puede ordenar columnas al acceder a la lista desplegable Ordenar campos y seleccionar la opción de ordenación deseada.

![Un menú desplegable que muestra las opciones de orden de la fuente de datos.](/tableau/current/es-es/public/desktop/es-es/Img/grid_sort_columns.png)

**Nota:** Un estado de ordenación modificado se puede producir cuando algunas tareas provocan que se añadan columnas nuevas a la cuadrícula.

### Ordenar filas

Para organizar filas en un orden específico, simplemente utilice el botón Ordenar.Haga un solo clic para ordenar las filas en orden ascendente.Para el orden descendente, haga clic en el botón Ordenar una vez más.Para eliminar la selección, haga clic en el botón Ordenar nuevamente.

![Una lista desplegable de nombres de clientes, ordenados alfabéticamente en orden ascendente.](/tableau/current/es-es/public/desktop/es-es/Img/grid_sort_rows.png)

## Cambiar y restablecer los nombres de campo

En Tableau, es fundamental tener nombres de columnas (campo) claros y significativos para un análisis y visualización de datos eficaces.

### Cambiar el nombre de un campo

Para cambiar el nombre de un campo en Tableau:

1. Localice el campo cuyo nombre desea cambiar.
2. Haga doble clic en el nombre actual.
3. Escriba el nombre nuevo para el campo.
4. Pulse Intro o haga clic fuera del campo para guardar los cambios.

![Nombre del cliente ordenado por orden ascendente.](/tableau/current/es-es/public/desktop/es-es/Img/grid_rename_column.png)

### Restablecer nombres

Si realizó cambios en un nombre de campo y desea volver al nombre original, Tableau ofrece una opción de restablecimiento.

1. Haga clic en el menú desplegable del campo.
2. Seleccione **Restablecer nombre**.

El nombre se restablecerá a su nombre original como se especifica en los datos subyacentes.

![Un menú desplegable con Restablecer nombre seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/grid_reset_name.png)

### Revertir los cambios de nombre automáticos

El comando Revertir restablecerá los nombres de los campos que hayan sido modificados automáticamente por las mejoras en la asignación de nombres de Tableau.Para obtener más información, consulte [Información sobre la detección de tipos de campo y mejoras de nomenclatura](https://help.tableau.com/current/public/desktop/es-es/data_clean_adm.htm).

### Crear cálculos

Los cálculos le permiten realizar manipulaciones de datos complejas y obtener nueva información desde su conjunto de datos existente.Tableau ofrece tres tipos principales de cálculos:

- Expresiones básicas
- Expresiones de nivel de detalle (LOD)
- cálculos de tablas

Para obtener ayuda sobre cómo elegir qué cálculo utilizar, consulte [Elegir el tipo de cálculo adecuado](https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_understand_which.htm).

Puede crear cálculos, grupos o agrupaciones basándose en campos presentes en la fuente de datos.Para empezar, haga clic en la flecha desplegable de la columna y seleccione una de las opciones.

**Nota:** Si crea un cálculo agregado, los valores que se muestran en la cuadrícula no son relevantes hasta que se usa el cálculo en el contexto del nivel de detalle de la vista.

![Un menú desplegable muestra la opción seleccionada para crear un campo calculado.](/tableau/current/es-es/public/desktop/es-es/Img/grid_calcs_groups_bins.png)

### Ver datos de extracción

Al utilizar el conector de datos web, puede ver los datos extraídos en la cuadrícula.Esto incluye cálculos de solo extracción, como MEDIAN.Es importante tener en cuenta que en el modo Extraer, el orden de las filas en la fuente de datos puede diferir del orden de las filas en el modo En tiempo real.

![Vista que muestra cálculos de extracciones para ventas MEDIANAS.](/tableau/current/es-es/public/desktop/es-es/Img/grid_extract.png)

### Copiar valores

Para copiar valores en la cuadrícula, siga estos pasos.

1. Seleccione los valores deseados.
2. Haga clic con el botón derecho en los valores seleccionados.
3. Elija **Copiar** desde el menú.

## Examinar su semántica

Utilice la cuadrícula de metadatos dentro de Tableau para analizar y modificar la semántica de su fuente de datos.La cuadrícula ofrece una forma de evaluar las columnas de sus datos y sus respectivos tipos de datos.Puede llevar a cabo tareas de administración rutinarias, como cambiar el nombre de las columnas, ocultarlas, alterar los tipos de datos y modificar la función geográfica de una columna.

**Nota:** Cuando se trata de fuentes de datos de cubo, las tareas específicas de administración de semántica pueden diferir.

### Vista de semántica predeterminada

Una vez que haya configurado correctamente su fuente de datos, la información se mostrará en la cuadrícula.En el caso de conectarse a una fuente de datos multidimensional, los datos se presentarán automáticamente.La vista predeterminada puede ser diferente para tipos de fuentes de datos alternativos, como Salesforce o extracciones de datos de Tableau.

### Revisar la semántica

La cuadrícula de metadatos muestra las columnas de su fuente de datos como filas, proporcionando información esencial sobre cada columna.Esto incluye el tipo de datos de la columna, el nombre del campo en Tableau y el nombre del campo remoto.

### Administrar la semántica

En función del tipo de datos a los que esté conectado, puede realizar distintas tareas, como ocultar varias columnas al mismo tiempo o cambiar el nombre de las columnas rápidamente.

## Cambiar la ubicación de su fuente de datos en un libro de trabajo

A medida que trabaja con datos en su libro de trabajo, puede llegar un momento en el que necesite cambiar la ubicación de su fuente de datos.Tanto si el nombre o la ubicación de la fuente de datos ha cambiado como si desea aplicar su análisis a una fuente de datos similar, esta sección le guiará a través del proceso de redirigir su libro de trabajo a la ubicación correcta sin perder nada de su trabajo.

### Cambiar la ubicación de una fuente de datos

1. Haga clic con el botón derecho en la fuente de datos que desea editar en el panel Datos.
2. En el menú, seleccione **Editar conexión**.
3. En el cuadro de diálogo Editar conexión, tiene dos opciones:
    - Vaya hasta la nueva ubicación de la fuente de datos al explorar el sistema de archivos de su equipo.
    - Seleccionar una nueva fuente de datos al hacer clic en el botón **Examinar** y elegir un archivo diferente.
4. Después de haber seleccionado la nueva ubicación o fuente de datos, seleccione **Aceptar** para guardar los cambios.

![Una ventana de Tableau que muestra una conexión a un archivo de Microsoft Excel.](/tableau/current/es-es/public/desktop/es-es/Img/howto_connect_img_201.png)

## Reemplazar las referencias de campo

Cuando sustituye una fuente de datos, todas las hojas de trabajo del libro de trabajo que usaban la original ahora cambian a la nueva fuente de datos.Sin embargo, si la nueva fuente de datos no tiene los mismos nombres de campo que se usan en la original, los campos no válidos se marcarán con un signo de exclamación.Para resolver este problema, reemplace las referencias de estos campos.

Por ejemplo, supongamos que tiene un libro de trabajo conectado a una fuente de datos que incluye un campo llamado “Nombre del cliente”.Reemplaza la fuente de datos y uno de sus nombres de campo es “Nombre”.En este caso, el campo “Nombre del cliente” seguirá apareciendo en el panel Datos, pero se marcará como no válido.

Para que el campo vuelva a ser válido, reemplace sus referencias.Esto significa que puede asignar el campo no válido a un campo válido en la nueva fuente de datos.Aquí, asigne “Nombre del cliente” a “Nombre”.

![Campos de fuente de datos.](/tableau/current/es-es/public/desktop/es-es/Img/howto_connect_img_501.png)

### Reemplazar las referencias de campo

1. Haga clic con el botón derecho (o control clic en un Mac) en el campo no válido en el panel Datos.
2. Seleccione **Reemplazar referencias.**
3. En el cuadro de diálogo Reemplazar referencias, elija un campo desde la nueva fuente de datos que corresponda con el campo no válido.

![Menú contextual del campo con opción para reemplazar referencias.](/tableau/current/es-es/public/desktop/es-es/Img/howto_connect_img_502.png)

## Cambiar el nombre de la fuente de datos

Cuando establece una conexión a una fuente de datos en Tableau Desktop, se le pedirá que le dé un nombre.Este nombre se utiliza para identificar la fuente de datos dentro de Tableau y puede resultar útil cuando tiene varias fuentes de datos de un solo libro de trabajo.Le permite realizar un seguimiento de los detalles específicos de cada conexión.

### Cambiar el nombre de una fuente de a datos

1. Vaya al menú Datos.
2. Seleccione **Cambiar nombre.**

Al nombrar sus conexiones de forma adecuada, puede distinguir fácilmente entre diferentes fuentes de datos y administrarlas de manera eficiente.También puede revisar las propiedades de una conexión al seleccionar una fuente de datos en el menú Datos y luego seleccionar **Propiedades**.

![Editar las opciones de conexión en el panel de fuente de datos.](/tableau/current/es-es/public/desktop/es-es/Img/howto_connect_img_401.png)

## Duplicar la fuente de datos (Tableau Desktop)

Algunas veces, querrá hacer cambios a una fuente de datos como agregar más tablas, ocultar y mostrar campos o configurar valores predeterminados.Cuando realiza estos cambios, afecta a todas las hojas que usan la fuente de datos.Puede duplicar una fuente de datos para que realice los cambios sin afectar a las hojas existentes.Para duplicar una fuente de datos en Tableau Desktop, siga estos pasos:

1. Abra el libro de trabajo en Tableau Desktop.
2. Vaya al menú Datos en la parte superior de la pantalla.
3. Seleccione la fuente de datos que desea duplicar.
4. En el menú desplegable, elija **Duplicar.**

**Nota:** Después de duplicar una fuente de datos, al nombre del duplicado se le adjuntará “copia”.Esto garantiza que pueda diferenciar entre la fuente original y la duplicada.

![Duplicar una fuente de datos y arrastrarla a un lienzo.](/tableau/current/es-es/public/desktop/es-es/Img/howto_connect_img_301.png)