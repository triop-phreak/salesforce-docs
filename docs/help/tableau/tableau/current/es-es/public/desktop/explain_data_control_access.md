---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c3028ba92061bb18f8a70759e289e1048447a3fac0f3b01cd99a7afd4a9233e
title: Controlar el acceso a Explique los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/explain_data_control_access.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/explain_data_control_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d29e23162a17c0cc8c0075d5f785c2b37ed9cf9d55760f9cfefff34af4e7942
description: Control who can access Explain Data and which explanation types and fields appear.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Controlar el acceso a Explique los datos

Su acceso a Explique los datos variará según su rol en el sitio y los permisos de contenido. Explique los datos siempre está disponible para los autores en Tableau Desktop. Los autores con los permisos adecuados pueden ejecutar Explique los datos en modo edición en Tableau Cloud y Tableau Server.

Los autores también pueden controlar si Explique los datos está disponible en el modo de visualización en los libros de trabajo publicados y qué tipos de explicación se muestran.

Tenga en cuenta que Explique los datos puede mostrar valores de dimensiones y medidas en la fuente de datos que no están representados en la vista. Como autor, debe ejecutar Explique los datos y probar las explicaciones resultantes para asegurarse de que los datos confidenciales no se expongan en sus libros de trabajo publicados.

## Quién puede acceder a Explique los datos

Explique los datos está habilitado de forma predeterminada a nivel de sitio. Los administradores del servidor (Tableau Server) y los administradores del sitio (Tableau Cloud) pueden controlar si Explique los datos está disponible para un sitio. Para obtener más información, consulte [Habilitar o deshabilitar Explique los datos para un sitio](https://help.tableau.com/current/public/desktop/es-es/explain_data_enable.htm)

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Modo</th><th class="table--plain" style="text-align: left;">Quién puede acceder</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Modo de visualización</b></p></td><td class="table--plain"><p>Los usuarios <b>Viewer</b>, <b>Explorer</b> y <b>Creator</b> de Tableau que tengan los permisos para ejecutar Explique los datos pueden ejecutar y explorar explicaciones de Explique los datos en modo de visualización.</p></td></tr><tr><td class="table--plain"><p><b>Modo de edición</b></p><p style="font-weight: bold;">&nbsp;</p></td><td class="table--plain"><p>Los usuarios <b>Creator </b>de Tableau pueden ejecutar Explique los datos al editar una vista en <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Cloud o Tableau Server. Los usuarios <b>Explorer</b> que tienen permisos para ejecutar Explique los datos pueden ejecutar Explique los datos al editar un libro de trabajo en Tableau Cloud o Tableau Server.</p><p>Los usuarios Creator y Explorer que tienen permisos de edición pueden abrir nuevas hojas de trabajo para un análisis más detallado.</p><p>También pueden usar Configuración de Explique los datos para controlar quién puede usar Explique los datos y qué pueden ver.</p></td></tr></tbody></table>

## Controlar quién puede usar Explique los datos y lo que puede ver

Se debe habilitar una combinación de configuraciones para que Explique los datos esté disponible en el modo de edición y el modo de visualización en Tableau Cloud y Tableau Server.

### Modo de edición

Requisitos para que los autores ejecuten Explique los datos o editen la configuración de Explique los datos en el modo de edición:

- Configuración del sitio: Disponibilidad de Explique los datos establecida en Habilitar. Opción habilitada de manera predeterminada.
- Rol en el sitio: Creator, Explorer (puede publicar)
- Permisos: Ejecutar Explique los datos establecida en Permitido. Sin especificar de forma predeterminada. Si abre un libro de trabajo (Tableau versión 2022.1 o anterior) que utilizó este permiso en Tableau versión 2022.2 o posterior, deberá restablecer la capacidad Ejecutar explicación de datos a Permitido.

**Nota:** La capacidad Descargar datos completos para un usuario Creator o Explorer (puede publicar) controla si ven la opción Ver datos completos en las explicaciones de Valores extremos. A los usuarios Viewer siempre se les niega la capacidad Descargar datos completos. Sin embargo, todos los usuarios pueden ver detalles a nivel de registro cuando el tipo de explicación de valores extremos está habilitado en la configuración de Explique los datos.

Los usuarios Creator y Explorer con permisos para editar y ejecutar Explique los datos pueden acceder a la **configuración de Explique los datos**, donde pueden controlar lo siguiente:

- Los [tipos de explicación que se muestran](#ControlExpTypes) en el panel Guía de datos.
- Los [campos incluidos o excluidos del](#ControlFields) análisis estadístico.

Estas opciones se establecen para todo el libro de trabajo y solo se pueden establecer en el cuadro de diálogo Configuración de Explique los datos.

### Modo de visualización

Requisitos para que todos los usuarios ejecuten Explique los datos en modo de visualización:

- Configuración del sitio: Disponibilidad de Explique los datos establecida en Habilitar. Opción habilitada de manera predeterminada.
- Rol en el sitio: Creator, Explorer o Viewer
- Permisos: Ejecutar Explique los datos establecida en Permitido. Sin especificar de forma predeterminada. Si abre un libro de trabajo (Tableau versión 2022.1 o anterior) que utilizó este permiso en Tableau versión 2022.2 o posterior, deberá restablecer la capacidad Ejecutar explicación de datos a Permitido.

**Nota**: Para ver las explicaciones de los valores atípicos detectados en la Guía de datos, los usuarios de una visualización deben tener el permiso de Explique los datos para el libro de trabajo o la vista. El propietario del libro de trabajo deberá abrir la configuración de permisos para este libro de trabajo en Tableau Server o Tableau Cloud y otorgar el permiso de Explique los datos a ese usuario.

### Abra el cuadro de diálogo Configuración de Explique los datos

1. Desde el menú Análisis, seleccione Configuración de Explique los datos. O, en el panel Guía de datos, haga clic en el icono de configuración (parte inferior derecha).  
      
    ![Icono de configuración de Explique los datos, representado como un engranaje.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_settingsbutton.png)

### Incluir o excluir los tipos de explicación mostrados por Explique los datos

Los usuarios Creator y Explorer que tienen permisos de edición pueden optar por excluir (o incluir) los tipos de explicación que se muestran para todos los usuarios del libro de trabajo.

1. En el **cuadro de diálogo [Configuración de Explique los datos](#OpenEXDsettings)**, haga clic en la pestaña Tipos de explicación.  
      
    ![Una lista de tipos de explicación de Explique los datos con casillas de verificación para seleccionar o deseleccionar cada tipo.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_explanationtypes.png)
2. En la lista de tipos de explicación, seleccione o borre un tipo de explicación.
3. Haga clic en Aceptar.

Pruebe la configuración guardando y cerrando el libro de trabajo publicado y luego abra una vista del libro de trabajo en modo de visualización. Seleccione una marca que normalmente tenga explicaciones de valores extremos y, a continuación, ejecute Explique los datos para comprobar los resultados de la explicación.

### Incluir o excluir campos utilizados para análisis estadístico

Los usuarios Creator o Explorer que tienen permisos de edición pueden optar por excluir (o incluir) los campos que son elegibles para el análisis.

1. En el panel Guía de datos (parte inferior derecha), seleccione el icono de configuración. O seleccione el botón Editar en la [vista Campos analizados](https://help.tableau.com/current/public/desktop/es-es/explain_data_lm_status.htm#ViewAnalyzed).  
      
    ![Botón Editar en el panel Campos analizados.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_editfields.png)
2. En el **cuadro de diálogo [Configuración de Explique los datos](#OpenEXDsettings)**, haga clic en la pestaña Campos.
3. En la lista de campos en Incluir, haga clic en la flecha del menú desplegable y seleccione Automático para incluir un campo elegible cada vez que Explique los datos se ejecute para ese libro de trabajo.  
      
    Tenga en cuenta que los campos deben tener menos de 500 valores únicos para incluirse en el análisis.  
      
    ![Ventana de Configuración de Explique los datos con una medida seleccionada y el menú desplegable expandido para revelar opciones para incluir o excluir el campo.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_excludefield.png)  
      
    Seleccione No incluir nunca para excluir explícitamente el campo.  
    Seleccione No incluir ninguno para ejecutar un análisis estadístico de los datos sin tener en cuenta los campos.  
    Seleccione Restablecer para volver a la configuración predeterminada.
4. Haga clic en Aceptar.

Pruebe la configuración guardando el libro de trabajo publicado. Seleccione una marca y, a continuación, ejecute Explique los datos para comprobar los resultados de la explicación.

## Configurar Tableau para permitir que los usuarios compartan explicaciones por correo electrónico y Slack

Los administradores de Tableau pueden controlar si las explicaciones se pueden compartir en modo de visualización por correo electrónico o Slack con otros usuarios de Tableau.

Siga estos pasos para permitir notificaciones y compartir por correo electrónico y Slack en Tableau Cloud o Tableau Server:

1. Haga clic en Configuración.
2. En la pestaña General, desplácese hasta Administrar notificaciones.
3. Para Colaboración, seleccione Compartir para En Tableau, Correo electrónico y Slack.

Para compartir explicaciones a través de Slack, la aplicación Tableau debe estar configurada para su espacio de trabajo de Slack. Compartir explicaciones con Slack está habilitado de manera predeterminada en Tableau Cloud.

En Tableau Server, un administrador deberá configurar la aplicación Tableau para Slack. Para obtener más información, consulte [Integrar Tableau con un espacio de trabajo de Slack](https://help.tableau.com/current/server/es-es/slack_admin.htm).