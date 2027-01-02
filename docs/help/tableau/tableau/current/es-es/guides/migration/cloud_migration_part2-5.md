---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03c929d4409afcbf6d20e4a1088932140669609dd1598710a82ef2978c54d47b
title: Migrar conexiones virtuales
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6946c4926cae1afe128d15718dbd6d0796e93f7a1a9c490dee8f87ea1bac5dd9
description: Está en la Guía de migración manual de Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Migrar conexiones virtuales

Está en la [Guía de migración manual de Tableau Cloud.](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm) Esta guía describe cómo migrar manualmente las implementaciones de Tableau Server con menos de 100 usuarios a Tableau Cloud.

Si su organización depende de conexiones virtuales en Tableau Server, debe migrarlas antes de continuar. Si no tiene conexiones virtuales configuradas para Tableau Server, omita este procedimiento.

Migrar conexiones virtuales de Tableau Server a Tableau Cloud es un proceso manual. Debe volver a crear la conexión virtual (o la fuente de datos publicada y la conexión virtual) en su sitio de Tableau Cloud, reemplazar la fuente de datos en cada libro de trabajo con la nueva conexión virtual y luego copiar/pegar cualquier fórmula de cálculo de la fuente de datos del libro de trabajo original en el actualizado.

**Paso 1: recrear y probar la conexión virtual en Tableau Cloud**

Consulte [Crear una conexión virtual.](https://help.tableau.com/current/online/es-es/dm_vconn_create_conn.htm)

**Paso 2: recrear fuentes de datos publicadas creadas con la conexión virtual**

Deberá volver a crear todas las fuentes de datos publicadas que utilizan las conexiones virtuales:

1. Siga el procedimiento en [Utilizar una conexión virtual](https://help.tableau.com/current/online/es-es/dm_vconn_use.htm).
2. [Cree una fuente de datos publicada](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources.htm) en Tableau Cloud para que refleje exactamente la fuente de datos de Server original. Los siguientes detalles deben coincidir:
    - Todos los campos de la fuente de datos original deben existir en la nueva fuente de datos.
    - Nombres de campo: las mayúsculas y minúsculas también deben coincidir
    - La medida y la dimensión deben asignarse desde los campos originales a los nuevos.
    - Configuración de campo predeterminada. Consulte [Editar la configuración predeterminada de los campos](https://help.tableau.com/current/pro/desktop/es-es/datafields_fieldproperties.htm).
3. Tome nota si se requiere Tableau Bridge para la fuente de datos.

**Paso 3: actualizar los libros para reemplazar las fuentes de datos anteriores**

Ejecute el siguiente procedimiento desde Tableau Desktop para cada libro de trabajo que desee migrar a Tableau Cloud:

1. Inicie sesión en Tableau Server, navegue hasta el libro de trabajo que quiera migrar y descárguelo.
2. Dentro del libro, seleccione **Archivo > Cerrar**. No cierre Tableau Desktop.
3. Cierre sesión en Tableau Server: **Server > Sesión iniviada en http://ejemplo > Cerrar sesión**. Recibirá una advertencia sobre el cierre de sesión mientras esté conectado a Tableau Server. Haga clic en **Aceptar**.
4. Inicie sesión en Tableau Cloud: **Server > Iniciar sesión > Tableau Cloud**.
5. Desde la pantalla de inicio de Desktop, seleccione el archivo del libro de trabajo para abrirlo nuevamente.
    
    Recibirá dos mensajes de error _No se puede completar la acción_. Cierre los mensajes de error. Cuando se abra la hoja de trabajo, aparecerá el mensaje _Hoja de trabajo no disponible_. No edite la conexión desde la ventana principal.
6. Si ya creó una nueva fuente de datos publicada, vaya al Paso 8. De lo contrario, actualice la fuente de datos desde **Datos > Nueva fuente de datos.**
    
    - Navegue hasta la nueva conexión virtual que creó para este libro de trabajo y luego haga clic en **Conectar**.
    - Abra el libro de trabajo original de Tableau Server y copie las fórmulas. Pegue las fórmulas en el libro de trabajo de Cloud actualizado.
7. Cree una nueva fuente de datos que coincida exactamente con la fuente de datos anterior. Los nombres de los campos deben coincidir exactamente.
8. Reemplace la fuente de datos: en la pestaña Datos, haga clic derecho en la fuente de datos que acaba de crear y luego haga clic en **Reemplazar fuente de datos**. En **Reemplazar fuente de datos**, especifique la fuente correcta en el selector **Reemplazo** y luego haga clic en **Aceptar**.
9. Haga clic con el botón derecho en la fuente de datos antigua y seleccione **Cerrar**.
10. Para publicar las fuentes de datos:
    - De manera independiente a Tableau Cloud, seleccione **Publicar > Fuente de datos > Nombre de la fuente de datos**.
    - Si están insertadas en el libro de trabajo, seleccione **Publicar > Libro de trabajo**.

## Flujo de trabajo de migración

Esta guía está organizada según un proceso detallado para migrar a Tableau Cloud:

1. [Planificar su migración](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part1.htm)
2. [Crear y configurar un sitio de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2.htm)
3. **Usted está aquí**: Migrar conexiones virtuales
4. [Migrar fuentes de datos, libros de trabajo y flujos de Prep a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part3.htm#clou)
5. [Volver a crear programas de actualización para Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part4.htm)
6. [Configurar permisos y acceso al contenido para usuarios migrados](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part5.htm)
7. [Añadir usuarios restantes a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part6.htm)
8. [Lista de verificación de migración de usuarios finales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part7.htm)