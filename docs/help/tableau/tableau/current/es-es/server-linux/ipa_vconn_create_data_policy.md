---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ee9d8b7590ceda22792bfa3557480e64540056104645cc4999e255282961cc2
title: Crear y probar directivas de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ipa_vconn_create_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ipa_vconn_create_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee29cf105056e3e5e8f899528729e133274bd968c5fb0834c9f0f02d5b85be2a
description: Quick help on creating and testing data policies in a virtual connection.
products:
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Crear y probar directivas de datos

Utilice una directiva de datos para filtrar datos en cualquier vista, fuente de datos o flujo que use la conexión virtual. Utilice una columna en una tabla de directivas o una tabla de derechos para filtrar los datos solo a lo que un usuario debería ver.

- **Tabla de directivas**: las tablas que se filtran.
- **Columna de directiva**: columna utilizada para filtrar los datos.
- **Tabla de derechos**: una tabla que incluye una columna que puede usar para filtrar los datos. Úselo cuando las tablas de directivas no incluyan una columna de directiva.

Agregar tablas a la directiva

Para crear una directiva de datos:

1. Clic ![el botón Crear nueva directiva](/tableau/current/es-es/server-linux/es-es/Img/ipa_Create_New_Policy_btn.png)
2. Haga clic en el nombre predeterminado en la pestaña para cambiar el nombre de la directiva.
3. Haga doble clic en el nombre de la tabla en el panel izquierdo para agregar tablas a la directiva de datos.

[Leer tema completo](https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_conn.htm#select-tables-to-include-in-the-connection)

Asignar las columnas de la tabla

Para cada tabla de directivas, asigne una columna en la tabla de directivas a una columna de directiva o una tabla de derechos.

### Asignar a columna de directiva

1. Haga clic en ![El botón Agregar columna al mapa.](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconn_add_col_map_btn.png) para agregar una o más columnas que se utilizarán para filtrar datos.
2. Asigne un nombre a la columna de la directiva. Utilizará este nombre en la condición de la directiva.
3. Para cada tabla de directivas, use el menú desplegable para seleccionar la columna de la tabla que se asigna a la columna de la directiva.
4. Repita este proceso para tantas columnas de directiva como desee utilizar en la condición de la directiva.

**Clip rápido:** asigne una columna de tabla a una columna de directiva y escriba una condición de directiva para una directiva de datos que filtra facturas por vendedor.

Your browser does not support the video tag.

[Leer tema completo](https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_rlspolicy.htm#filter-with-a-policy-column-from-a-policy-table)

### Asignar a una tabla de derechos

1. Seleccione la tabla de derechos para arrastrarla hacia la derecha y soltarla en Agregar como tabla de derechos. Puede usar una tabla de cualquier conexión o base de datos como una tabla central de derechos que protege las tablas en muchas otras bases de datos.
2. Para cada tabla de directivas, haga clic en el menú desplegable y seleccione las columnas para asignar la tabla de directivas a la tabla de derechos.

**Clip rápido:** asigne una tabla de derechos (con las columnas EmployeeId y Full Name) a las columnas de la tabla de directivas y escriba una condición de directiva para la directiva de datos.

Your browser does not support the video tag.

[Leer tema completo](https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_rlspolicy.htm#filter-with-policy-column-from-an-entitlement-table)

Escribir una condición de la directiva

Una condición de directiva es un cálculo que a menudo utiliza una función de usuario para definir el acceso a nivel de fila. Más información sobre [Funciones de usuario](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm) en la ayuda en línea.

Las directivas:

- Se requiere en una directiva de datos.
- Deben evaluarse con los valores True o False.
- Muestran filas cuando se cumplen todas las condiciones de la directiva.

Ejemplo:

`FULLNAME() = [EmployeeName]`

[Leer tema completo](https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_rlspolicy.htm#write-a-policy-condition)

Pruebe su directiva de datos usando Previsualizar como usuario

Pruebe la directiva para ver los datos como los ve el usuario y asegúrese de que esté funcionando como se esperaba.

1. Seleccione una tabla.
2. En la sección Detalles de la tabla, seleccione ![Una casilla de verificación denominada "Con directiva aplicada".](/tableau/current/es-es/server-linux/es-es/Img/ipa_vconns_with_policy_applied.png)
3. Haga clic en Previsualizar como usuario y seleccione un grupo (opcional) y un usuario.
4. Compruebe que la directiva muestra los datos correctos para ese usuario en los detalles de la tabla.
5. Repita el proceso para otros usuarios según sea necesario.

[Leer tema completo](https://help.tableau.com/current/server-linux/es-es/dm_vconn_test_preview.htm)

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

## Tareas relacionadas

[Acerca del editor de conexiones virtuales](https://help.tableau.com/current/server-linux/es-es/ipa_vconn_about_editor.htm)

[Agregar tablas a la conexión](https://help.tableau.com/current/server-linux/es-es/ipa_vconn_add_tables.htm)

[Acerca de las directivas de datos](https://help.tableau.com/current/server-linux/es-es/ipa_vconn_about_data_policy.htm)

¿No encuentra lo que necesita?

Conéctese para ver [toda la ayuda de Tableau](https://www.tableau.com/es-es/support/help)