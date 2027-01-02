---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17a58f45575770cad69d53ed31aeb52295f1c598239cd0f7c809bdf9f2fa431f
title: Agregar tablas a la conexión
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b1c75f89a3a42f9baf83b3a439f946b5ec9c82d738aa8ca70f94998f9cdd11c
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Agregar tablas a la conexión

En la pestaña Tablas:

Agregar tablas a la conexión

**Agregar tablas**

Elija una opción:

- A la izquierda, en **Tablas**, haga doble clic en los nombres de las tablas o arrástrelas al panel **Tablas** de la derecha. Incluya una tabla de derechos, si está usando una.
- Seleccione ![Nuevo botón SQL personalizado](/tableau/current/es-es/server-linux/es-es/Img/ipa_New_Custom_SQL_btn.png) para crear un esquema de tabla personalizado, o seleccione Convertir a SQL personalizado en una tabla existente y utilícela como punto de partida para SQL personalizado.

Seleccione ![El icono de actualización de datos en la barra de herramientas del editor de conexión virtual](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconns_refresh_icon.png) para obtener los últimos datos de la base de datos para todas las conexiones.

**Ver y editar los detalles de la tabla**

1. Seleccione una tabla en la pestaña Tablas.
2. En la sección Detalles de la tabla, seleccione el valor de una columna para realizar ediciones como ocultar una columna o cambiarle el nombre, o cambiar el tipo de datos.

Seleccione el modo En tiempo real o de Extracción para las tablas

Establezca tablas individuales en modo En tiempo real o Extracción:

- Solo En tiempo real: se consultan directamente desde la base de datos. (En tiempo real es el valor predeterminado).
- Solo Extracción: se extraen y guardan en Tableau.

En Tablas, seleccione la tabla o tablas para las que desea cambiar el modo y seleccione Comportamiento, y Cambiar a En tiempo real o Cambiar a Extracción.

- Seleccione Crear extracciones pendientes para crear extracciones, o Actualizar todas las extracciones para actualizarlas después de la creación.
- Seleccione el menú Acciones (...) de una tabla > Configuración de extracción para configurar la extracción para la actualización incremental.
- Programe actualizaciones de extracción en la página de conexión virtual después de publicar la conexión.  
    [Leer tema de extracciones programadas](https://help.tableau.com/current/server-linux/es-es/dm_vconn_extract.htm)

Establecer el estado de visibilidad de la tabla

Utilice el botón de Visibilidad para mostrar u ocultar tablas a los usuarios.

![La marca de verificación significa mostrar](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconn_check_mark_show.png) Los usuarios pueden ver los datos de la tabla. Cree una directiva para regular qué datos pueden ver los usuarios. (Visible es el valor predeterminado).

![X significa ocultar](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconn_x_hide.png) Los usuarios no pueden ver los datos de la tabla. Puede utilizar tablas ocultas en una directiva de datos y como tabla de derechos.

Consultar los detalles de la tabla

Seleccione una tabla en la parte superior de la pestaña Tablas para ver sus detalles a continuación.

Cambie la información de la tabla que ve usando estos iconos:

![El icono de categoría representa el tipo de datos de la columna.](/tableau/current/es-es/server-linux/es-es/Img/ipa_Tag_16px_medium.png) Tipo de datos para cada columna.

![El icono de tabla representa datos de muestra de columna.](/tableau/current/es-es/server-linux/es-es/Img/ipa_Table_16px_medium.png) Datos de muestra para cada columna.

![El icono de perfil representa el rango de valores de la columna.](/tableau/current/es-es/server-linux/es-es/Img/ipa_Panes_show_16px_medium.png) Rango de valores en un histograma para cada columna seleccionada.

**Clip rápido**: vea los detalles de su tabla.

Your browser does not support the video tag.

Consulte las claves vinculadas seleccionando ![icono de tabla](/tableau/current/es-es/server-linux/es-es/Img/ipa_Table_16px_medium.png) para ver qué columnas enlazan con otras tablas. Las claves vinculadas se muestran solo cuando las bases de datos tienen información de clave primaria y externa.

Publicar la conexión y configurar permisos

### Guarde un borrador o publique una conexión

Su conexión se guarda automáticamente como borrador mientras trabaja. Guarde manualmente el borrador haciendo clic en![Icono Guardar](/tableau/current/es-es/server-linux/es-es/Img/ipa_Save_16px_medium.png) .

Para compartir una nueva conexión virtual con otros usuarios, debe publicarla.

1. Haga clic en la ![Botón publicar](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconn_publish_btn.png) de la esquina superior derecha del Editor.
2. Escriba un nombre para la conexión en el campo Nombre.
3. Seleccione un proyecto para guardar la conexión.
4. Clic ![Botón publicar](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconn_publish_btn.png)

Cuando edita una conexión existente, permanece disponible para los usuarios en su estado de publicación actual.

- Para guardar los cambios en un borrador, haga clic en ![Icono Guardar](/tableau/current/es-es/server-linux/es-es/Img/ipa_Save_16px_medium.png).
- Para que la conexión actualizada esté disponible para los usuarios, haga clic en el ![Botón publicar](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconn_publish_btn.png)

### Establezca permisos para que otros puedan usar la conexión

Ha publicado la conexión y está listo para permitir que otros la usen. Para hacer esto, configure la capacidad Conectar como Permitido .

1. Vaya hasta la conexión virtual.
2. Abra el menú Acciones (...) y haga clic en Permisos.
3. Seleccione la casilla debajo del icono Conectar para que todos los usuarios tengan la conexión permitida.
    
    ![Conectar la casilla de verificación de capacidad en Reglas de permisos](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconn_connect_capability.png)
4. Haga clic en Guardar.

[Leer tema de publicación y permisos](https://help.tableau.com/current/server-linux/es-es/dm_vconn_publish_save.htm)

[Leer tema de conexiones virtuales](https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_conn.htm)

## Tareas relacionadas

[Acerca del editor de conexiones virtuales](https://help.tableau.com/current/server-linux/es-es/ipa_vconn_about_editor.htm)

[Acerca de las directivas de datos](https://help.tableau.com/current/server-linux/es-es/ipa_vconn_about_data_policy.htm)

[Crear y probar directivas de datos](https://help.tableau.com/current/server-linux/es-es/ipa_vconn_create_data_policy.htm)

¿No encuentra lo que necesita?

Conéctese para ver [toda la ayuda de Tableau](https://www.tableau.com/es-es/support/help)