---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a322ad987c46e327b2606f41a4c5cbd55d226920a09735a4155d709354f9c86
title: Crear extracciones en la web
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/datasource_extract.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/datasource_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfdc620647725207a34191e0c6dffdaf86447c5c0eb5f05b3ca0b5dc33a38991
description: Create data source extracts on the web to improve performance and enable more analytical functions.
---
[Saltar al contenido principal](#main-content)

# Crear extracciones en la web

Puede extraer sus fuentes de datos en la web (sin usar Tableau Desktop) para mejorar el rendimiento de la fuente de datos y admitir funciones analíticas adicionales.Cuando extraiga la fuente de datos, Tableau copiará los datos del almacén de datos remoto en Tableau Server o Tableau Cloud.Para obtener más información sobre las ventajas de extraer los datos, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm).En la web, puede extraer mientras está en la creación web o mientras está en el servidor de contenido.

## Crear extracciones en la creación web

Puede crear extracciones directamente en la creación web, con configuraciones predeterminadas.

### Extraer una fuente de datos insertada en la creación web

![Página de fuente de datos que muestra el tipo de conexión de extracción](/tableau/current/es-es/server-linux/es-es/Img/datasource_extract1w_border.png)

Complete los siguientes pasos para crear una extracción en la creación web.

> [!TIP]
> 
> **Consejo:** Se recomienda finalizar el modelo de datos antes de crear la extracción.La creación de extracciones puede tardar mucho tiempo y cualquier cambio en el modelo de datos, como agregar nuevas tablas lógicas, invalidará la extracción.

1. Seleccione la pestaña Fuente de datos de la esquina inferior izquierda del panel de creación web.Para los libros de trabajo nuevos, se iniciará en la pestaña Fuente de datos.
2. En la esquina superior derecha, cambie el tipo de conexión de En tiempo real a Extracción.
3. Seleccione Crear extracción.Verá el cuadro de diálogo Crear extracción.

La creación de extracciones puede tardar mucho tiempo y puede cerrar la sesión de creación mientras se crea la extracción.Para asegurarse de que no se pierde la creación de extracciones, seleccione Notificarme cuando se complete en el cuadro de diálogo para especificar una ubicación para el libro extraído que se va a guardar.Si la extracción se realiza correctamente, el libro de trabajo se guardará en la ubicación especificada y se le notificará que puede continuar con la sesión de creación web.

Si se produce un error en la creación de extracciones, se le notificará que no se ha podido crear la extracción y podrá restaurar los cambios no guardados volviendo a abrir el libro de trabajo original en la creación web.

### Establecer la configuración de la extracción

Puede configurar una o más de las opciones siguientes para indicar a Tableau cómo almacenar datos, definir filtros para datos y limitar la cantidad de datos de una extracción.

![Página de extracción de datos que muestra la selección de tablas lógicas o físicas](/tableau/current/es-es/server-linux/es-es/Img/incremental_refresh_extract_data.png)

**Decidir cómo se almacenan los datos de la extracción**

Puede configurar Tableau para que almacene los datos de la extracción con una de estas dos estructuras (esquemas): tablas lógicas (esquema no normalizado) o tablas físicas (esquema normalizado).Para obtener más información sobre las tablas lógicas y físicas, consulte [El modelo de datos de Tableau](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel.htm).La opción que elija depende de sus necesidades.

Tablas lógicas

Las tablas lógicas almacenan datos mediante una tabla de extracción para cada tabla lógica de la fuente de datos.Las tablas físicas que definen una tabla lógica se combinan y almacenan con esa tabla lógica.Por ejemplo, si una fuente de datos se creó con una sola tabla lógica, los datos se almacenarían en una sola tabla.

Si una fuente de datos se compone de tres tablas lógicas (cada una contiene varias tablas físicas), los datos de extracción se almacenarían en tres tablas, una para cada tabla lógica.

Seleccione Tablas lógicas cuando quiera limitar la cantidad de datos de la extracción con propiedades adicionales como filtros de extracción, agregaciones, números máximos u otras funcionalidades que requieran el uso de datos no normalizados.También se utiliza cuando los datos utilizan funciones de paso (RAWSQL).Esta es la estructura predeterminada que usa Tableau para almacenar datos de extracciones.

Si usa esta opción cuando la extracción contiene uniones, las uniones se aplicarán al crear la extracción.  

Tablas físicas

Las tablas físicas almacenan datos mediante una tabla de extracción para cada tabla física de la fuente de datos.

Seleccione Tablas físicas si la extracción está compuesta por tablas combinadas con una o más uniones de igualdad y cumple con las condiciones para usar la opción “Tablas físicas” que se indican a continuación.Si usa esta opción, las uniones se realizarán en el momento de ejecutar la consulta.

Esta opción puede mejorar el rendimiento y ayudar a reducir el tamaño del archivo de extracción.Para obtener más información sobre la recomendación de Tableau de utilizar la opción “Tablas físicas”, consulte [Consejos para usar la opción de tablas físicas](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm#noramlized_tips) en la ayuda de Tableau Desktop.

En algunos casos, también puede utilizar esta opción como solución alternativa para la seguridad de nivel de fila.Para obtener más información sobre la seguridad de nivel de fila con Tableau, consulte [Restringir el acceso en el nivel de fila de datos](https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters.htm) en la ayuda de Tableau Desktop.  

### Condiciones para usar la opción Tablas físicas

Para guardar la extracción con la opción Tablas físicas, los datos de la extracción deben cumplir con todas las condiciones que se indican a continuación.

- Todas las uniones entre las tablas físicas son uniones de igualdad (=).
- Los tipos de datos de las columnas utilizadas para las relaciones o uniones son idénticos.
- No se usan funciones de paso (RAWSQL).
- No se configuran actualizaciones incrementales.
- No se configuran filtros de extracción.
- No se configuran valores de N principales ni muestras.
- Cuando la extracción se guarda como tablas físicas, no se pueden anexar datos.
- Para las tablas lógicas, no puede anexar datos a extracciones que tienen más de una tabla lógica.

**Nota:** Las opciones Tablas lógicas y Tablas físicas afectan solo a la manera en que se almacenan los datos en la extracción.Las opciones no afectan a la forma en la que las tablas de la extracción se muestran en la página Fuente de datos.

**Determinar la cantidad de datos que se extraerán** 

Seleccione Añadir para definir uno o varios filtros para limitar la cantidad de datos que se van a extraer en función de los campos y de sus valores.

**Agregar los datos a la extracción** 

Seleccione Agregar datos para dimensiones visibles para agregar las medidas mediante la agregación predeterminada.Agregar los datos consolida las filas, y puede minimizar el tamaño del archivo de extracto y aumentar el rendimiento.

Cuando opte por agregar los datos, también puede seleccionar Organizar según un nivel de fecha especificado, como Año, Mes, etc. Los ejemplos siguientes muestran cómo se extraerán los datos para cada opción de agregación que puede elegir.

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Datos originales</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/aggregate1.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Cada registro aparece en una fila separada.Hay siete filas en los datos.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Agregar datos para dimensiones visibles</span><p><i>(sin organización)</i></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/aggregate2.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Se han agregado los registros con la misma fecha y región a una fila única.Hay cinco filas en el extracto.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Agregar datos para dimensiones visibles<br></span><i>(organizar fechas por Mes)</i></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/aggregate3.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-family: Merriweather;">Las fechas se han organizado según el nivel Mes y se han agregado los registros con la misma región a una fila única.Hay cincos filas en el extracto.</td></tr></tbody></table>

Seleccionar las filas que se extraerán

Seleccione el número de filas que desea extraer.

Puede extraer todas las filas o N principales.Tableau primero aplica algunos filtros y agregaciones y luego extrae el número de filas de los resultados filtrados y agregados.El número de opciones de filas depende del tipo de fuente de datos desde la que efectúa la extracción.

**Notas:**

- No todas las fuentes de datos admiten muestras.Por lo tanto, puede que no vea la opción Muestras en el cuadro de diálogo Extraer datos.
- Los campos que oculte en primer lugar en la página de fuente de datos o en la pestaña de hoja quedarán excluidos del extracto.

Definir la configuración de Actualización incremental

La mayoría de las fuentes de datos admiten las actualizaciones incrementales.En lugar de actualizar toda la extracción, puede configurar una actualización para que solo se añadan las filas que sean nuevas desde la última vez que extrajo los datos.

Por ejemplo, puede tener una fuente de datos que se actualice a diario con transacciones de ventas nuevas.En lugar de volver a crear toda la extracción cada día, simplemente puede agregar las nuevas transacciones que ocurrieron ese día.Para poder utilizar la actualización incremental como opción al programar una actualización, primero debe definir la configuración.

Si lo desea, puede realizar una actualización completa periódicamente solo para asegurarse de que dispone de los datos más recientes.

**Nota:** Si cambia la estructura de datos de los datos de origen (por ejemplo, se agrega una nueva columna), deberá realizar una actualización de extracción completa antes de volver a empezar a realizar actualizaciones incrementales.

### Configurar actualización incremental

Siga los pasos descritos a continuación para configurar una extracción para que se actualice de forma incremental.Asegúrese de haber seleccionado Todas las filas en la sección Número de filas.

Las actualizaciones incrementales solo pueden definirse cuando extrae todas las filas en la base de datos.No puede actualizar de forma incremental una extracción de muestra.

1. Amplíe la sección Actualización incremental.
2. Marque la casilla **Actualización incremental**.
3. Elija una tabla para actualizar.
4. Seleccione una columna para usar para identificar nuevas filas.
5. (Opcional) Indique una cantidad de tiempo y una unidad de tiempo en los campos Rango de fechas mínimo que se va a actualizar para extraer nuevos datos agregados desde la última actualización y también reemplazar un subrango de datos existentes en la extracción para capturar cambios que puedan haber ocurrido en la fuente de datos.Tiene la opción de definir el período de tiempo de múltiples maneras, desde segundos hasta años dentro de este campo.Por ejemplo, puede indicar "2" y "meses" para que la actualización de la extracción obtenga todas las filas nuevas y además actualice los datos de los dos meses anteriores.

**Nota**: Configurar las actualizaciones de extracciones junto con una fecha mínima para actualizar puede ser complejo de entender.Antes de usarlas, consulte la sección [Configurar una actualización incremental de extracción.](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm#configure-an-incremental-extract-refresh)

![](/tableau/current/es-es/server-linux/es-es/Img/subrange_incremental_refresh.png)

### Usar configuración avanzada

Puede ampliar **Configuración avanzada** para establecer cómo se recuperan las filas nuevas.

**Nota:** Si ha establecido un rango de fechas mínimo para la actualización, no se podrá acceder a la funcionalidad Configuración avanzada.

Configuración avanzada le permite reemplazar las últimas filas agregadas actualizando los valores iguales o mayores que el último valor registrado, o conservar las últimas filas agregadas actualizando solo el extracto con los valores superiores al último valor registrado.

En el primer enfoque, Tableau permite a los usuarios actualizar de forma incremental las extracciones con una columna de clave no única, como fecha, fecha y hora o ID.

Este método agrega un nuevo paso al realizar una actualización incremental.Tableau eliminará primero las filas del extracto que sean iguales que el valor más elevado registrado anteriormente.Luego, Tableau consulta todas las filas iguales o superiores al valor más elevado registrado anteriormente, lo que seleccionará todas las filas eliminadas y las nuevas.

Asimismo, aún puede optar por no reemplazar las últimas filas agregadas y añadir únicamente aquellas filas con valores superiores al último valor registrado.

Para finalizar, seleccione **Crear extracción**.

#### Consideraciones al actualizar extracciones

**Editar un extracto:**

Si va a editar una extracción existente, se muestra la última actualización para que pueda estar seguro de que está actualizando la extracción con los datos correctos.

**Actualización completa:**

Una actualización completa reemplaza todas las filas con los datos de la fuente de datos original cada vez que actualiza la extracción.Una actualización completa puede llevar más tiempo y resultar cara en la base de datos.

**Precisión de fecha/hora y extracciones:**

El motor de datos, que es el mecanismo subyacente que emplea Tableau para crear extracciones, almacena valores de tiempo con una precisión de hasta 3 decimales.

Si especifica una columna de fecha y hora o de marca de tiempo para identificar filas nuevas mediante una columna y la base de datos utiliza una precisión superior a Tableau, pueden generarse filas duplicadas tras una actualización incremental.

Por ejemplo, si la base de datos tiene dos filas, una con el valor de fecha y hora 2015-03-13 17:30:56.502352 y otra con el valor de fecha y hora 2015-03-13 17:30:56.502852, Tableau almacenará ambas filas con el valor de fecha y hora 2015-03-13 17:30:56.502, por lo que se crearán filas duplicadas.

### Limitaciones

- No se pueden crear extracciones de fuentes de datos insertadas que hagan referencia a fuentes de datos publicadas.Como solución alternativa, cree la extracción directamente en la fuente de datos publicada.Para obtener más información, consulte Extraer una fuente de datos publicada en el servidor de contenido.
- No puede crear extracciones para fuentes de datos basadas en archivos.Las fuentes de datos basadas en archivos ya tienen funcionalidades especiales de rendimiento y la adición de la extracción no tendrá ningún beneficio de rendimiento.
- Esta funcionalidad no se aplica a las fuentes de datos basadas en Bridge de Tableau Cloud.
- Limitación de SQL personalizado: las consultas SQL personalizadas no son compatibles con la configuración avanzada.Los usuarios que dependen de SQL personalizado deberán ajustar su enfoque si desean utilizar la configuración avanzada para una actualización incremental.

## Crear extracciones en el servidor de contenido

### Extraer una fuente de datos publicada en el servidor de contenido

![Página de fuentes de datos que muestra la opción de extracción en el menú](/tableau/current/es-es/server-linux/es-es/Img/datasource_extract2_wborder.png)

Complete los siguientes pasos para extraer una fuente de datos publicada.

1. Inicie sesión como administrador o como propietario de la fuente de datos.
2. En la pestaña Contenido, seleccione Explorar y luego elija Fuentes de datos.
3. Seleccione una fuente de datos haciendo clic en el nombre de la fuente de datos.
4. En la parte superior de la pantalla, bajo el nombre de la fuente de datos, seleccione el menú desplegable **En tiempo real**.
5. Cambie el tipo de conexión de **En tiempo real** a **Extracción**.Si la funcionalidad de cifrado de extracción en reposo está activada en el sitio, seleccione **Cifrada** o **Sin cifrar**.
6. Si aparece un mensaje de error sobre las credenciales insertadas, inserte sus credenciales en la fuente de datos.Para ello, seleccione **Editar conexión**.Seleccione "Contraseña insertada en conexión" y, a continuación, elija **Guardar**.

### Extraer una fuente de datos insertada en el servidor de contenido

![La opción de extracción en el menú de acciones en la página de fuentes de datos.](/tableau/current/es-es/server-linux/es-es/Img/datasource_extract3w_border.png)

Complete los siguientes pasos para extraer una o más fuentes de datos insertadas en un libro de trabajo publicado.

1. Inicie sesión como administrador o como propietario de la fuente de datos.
2. Vaya al libro de trabajo publicado.
3. Vaya a la pestaña Fuentes de datos.
4. Seleccione una o varias de las fuentes de datos.
5. Seleccione el botón **Acción**.
6. Seleccione **Extracción**.Si la funcionalidad de cifrado de extracción en reposo está activada en el sitio, seleccione **Cifrada** o **Sin cifrar**.

### Limitaciones

- Sus credenciales de conexión se deben insertar en la fuente de datos.
- No se pueden crear extracciones de fuentes de datos insertadas que hagan referencia a fuentes de datos publicadas.Como solución alternativa, [cree la extracción directamente en la fuente de datos publicada](#extract-published-data-source).
- No puede crear extracciones para fuentes de datos basadas en archivos.Las fuentes de datos basadas en archivos ya tienen funcionalidades especiales de rendimiento y la adición de la extracción no tendrá ningún beneficio de rendimiento.
- A partir de la versión 2023.1, al cambiar una conexión en tiempo real a una extracción en Content Server se eliminarán todos los filtros de extracción que se hayan creado previamente en Tableau Desktop o creación web.
- Esta funcionalidad no se aplica a las fuentes de datos basadas en Bridge de Tableau Cloud.

## Mantener los datos de flujo extraídos actualizados

Una vez extraídos los datos, puede configurar opcionalmente un programa de actualización de extracciones para mantener los datos actualizados.Para obtener más información, consulte [Actualizar los datos de un programa](https://help.tableau.com/current/server-linux/es-es/schedule_add.htm).

## Supervisar y administrar extracciones

Los administradores del servidor pueden supervisar la creación de extracciones en la vista administrativa **Tareas en segundo plano para extracciones**.Para obtener más información, consulte [Tareas de fondo para extracciones](https://help.tableau.com/current/server-linux/es-es/adminview_backgrnd.htm).

Los administradores del servidor pueden administrar extracciones en la página Trabajos.Para obtener más información, consulte [Gestionar trabajos del procesador en segundo plano en Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_backgrounder_job_management.htm).

Los trabajos de creación de extracciones, como los trabajos de actualización de extracciones, tienen un límite de consulta máximo antes de que se alcance el tiempo de espera límite.Esto es para evitar que los trabajos se ejecuten para siempre y que usen una cantidad ilimitada de recursos del servidor.Los administradores de servidor pueden configurar el tiempo de espera del límite de consultas de extracción mediante la configuración de la interfaz de línea de comandos de TSM `backgrounder.querylimit`. Para obtener más información, consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm).

Los administradores del servidor pueden administrar la creación web.Para obtener más información, consulte [Establecer el acceso y las funciones de creación web de un sitio](https://help.tableau.com/current/server-linux/es-es/web_author_enable.htm).