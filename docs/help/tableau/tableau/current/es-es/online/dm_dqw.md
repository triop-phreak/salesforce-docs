---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf001d3e4d8555524edad66fd247d8bba50bb2c35285dad2b4d50146a3a84b29
title: Establecer una advertencia de calidad de los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/dm_dqw.md
canonical_url: https://help.tableau.com/current/online/es-es/dm_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ac845e31ab53103eb50aa4b202c4ee867a825cbbd20ceba9c1c3fefa9b65cd4
description: Set data quality warnings on data assets so users know about issues with the data.
products:
  - Tableau Data Management
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Establecer una advertencia de calidad de los datos

Las advertencias de calidad de los datos son una funcionalidad de Tableau Catalog, parte de la oferta de Data Management para Tableau Server y Tableau Cloud.Para obtener más información sobre Tableau Catalog, consulte "Acerca de Tableau Catalog" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).

Cuando Tableau Catalog está habilitado en su entorno, puede establecer advertencias de calidad de los datos en los recursos de datos para que los usuarios de esos datos estén al tanto de los problemas.Por ejemplo, puede avisar a los usuarios de que una fuente de datos está en desuso, que se ha producido un error al actualizar una fuente de datos de extracción.

Puede configurar advertencias de calidad de los datos en fuentes de datos, bases de datos, tablas, flujos, conexiones virtuales, tablas de conexiones virtuales y columnas.

Las advertencias de calidad de los datos de fuentes de datos, bases de datos, tablas y flujos se incluyeron en la versión 2019.3 de Tableau Cloud y Tableau Server.Se agregaron advertencias de calidad de los datos para conexiones virtuales y tablas de conexiones virtuales en Tableau Cloud de marzo de 2022 y Tableau Server 2022.1, y para columnas, en Tableau Cloud de octubre de 2022 y Tableau Server 2022.3.

## Sobre las advertencias de calidad de datos

Hay dos tipos de advertencias de calidad de los datos: advertencias de calidad que usted establece y advertencias de calidad que Tableau establece cuando falla una actualización de extracción o ejecución de flujo, también conocidas como advertencias de calidad de supervisión.

- **Advertencias de calidad que usted establece**: una advertencia de calidad que usted establezca es visible para los usuarios hasta que usted u otro usuario la elimine.
- **Advertencia de calidad de supervisión**: si habilita una advertencia de calidad de supervisión para un recurso de flujo o extracción, Tableau agrega automáticamente una advertencia de calidad al recurso cuando falla una ejecución de flujo o actualización de extracción.Más adelante, si la actualización de la extracción o la ejecución del flujo se realizan correctamente, Tableau elimina automáticamente la advertencia de calidad.

A partir de la versión de Tableau Cloud de octubre de 2023 y Tableau Server 2023.3, además de configurar advertencias de supervisión a nivel de activos, también puede habilitar o deshabilitar las actualizaciones de extracción y la supervisión de ejecuciones de flujo para todo el sitio a la vez.Para obtener información sobre la supervisión de todo el sitio, consulte [Supervisión de todo el sitio para errores en la ejecución de flujos y la actualización de extracciones](#sitewide_monitoring_dqw).

**Nota:** Puede habilitar y modificar ambos tipos de advertencias de calidad de los datos utilizando la API de REST.Para obtener más información, consulte [los métodos de metadatos](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_metadata.htm) de etiquetas y advertencias de calidad de los datos en la ayuda de la API de REST de Tableau.

## Dónde aparecen las advertencias de calidad de los datos

En Tableau Cloud y Tableau Server, cuando establece una advertencia en una fuente de datos, un flujo, una base de datos, una tabla, columna, una conexión virtual o una tabla de conexión virtual, la advertencia es visible para los usuarios del recurso y cualquier recurso posterior.Por ejemplo, un conjunto de advertencias en una tabla es visible para los usuarios que miran un dashboard que depende de dicha tabla.Los usuarios ven un icono de advertencia en la pestaña Detalles de datos del panel y pueden abrir el panel para ver más información.

![Advertencia de calidad de los datos en el panel Detalles de datos](/tableau/current/es-es/online/es-es/Img/dm_dqw_server_wkbk.png)

Las advertencias de calidad de los datos aparecen al explorar algunos tipos de contenido en la vista de lista:

![Columna de advertencia de calidad de los datos en la vista de lista](/tableau/current/es-es/online/es-es/Img/dm_dqw_list_view.png)

Nota: Si ve una columna de advertencia de calidad de los datos, pero su licencia no incluye la administración de datos, al seleccionar el encabezado de la columna se muestra una promoción para la administración de datos.La promoción se puede desactivar en la configuración de su cuenta.

Las advertencias de calidad de los datos también aparecen en la parte superior de las páginas de recursos:

![Advertencia de calidad de los datos en la página de recursos](/tableau/current/es-es/online/es-es/Img/dm_label_dqw_masthead.png)

En Tableau Desktop, los usuarios ven un icono junto a la fuente de datos del panelDatos cuando:

- hay una advertencia en la fuente de datos del libro de trabajo;
- hay una advertencia anterior en la fuente de datos utilizada en el libro de trabajo.

Nota: Las advertencias de calidad de los datos de las columnas y las conexiones virtuales no aparecen en Tableau Desktop.

Para ver los detalles de la advertencia, seleccione el icono de advertencia.

![Advertencia de calidad de los datos en el panel Datos](/tableau/current/es-es/online/es-es/Img/dm_dqw_label_in_data_pane.png)

La creación web de Tableau Cloud le permite ver todas las propiedades de etiqueta de un objeto en el panel Datos (conexión o campo de datos) seleccionando Detalles del catálogo en la conexión o campo de datos.

### Visibilidad

Las advertencias de calidad de los datos se pueden clasificar como de alta visibilidad.Las advertencias de calidad de alta visibilidad parecen más urgentes y aparecen en más lugares.Por ejemplo, una advertencia de alta visibilidad en una fuente de datos genera una notificación cuando alguien abre una vista que depende de ella.

![Vista publicada con información de la advertencia de calidad de los datos](/tableau/current/es-es/online/es-es/Img/dm_dqw_hv_alert.png)

El icono y la insignia de las advertencias de calidad de alta visibilidad son amarillos o naranjas, mientras que las advertencias de calidad de visibilidad estándar son azules.

Si se aplica más de una advertencia de calidad a un recurso (ya sea porque hay más de una advertencia de calidad en el recurso o porque ha heredado alguna advertencia anterior), la insignia incluye un número y el color lo determina la etiqueta de mayor visibilidad.Por ejemplo, si se aplican dos advertencias de calidad a un recurso, una de las cuales es de visibilidad estándar y otra de alta visibilidad, la insignia es amarilla o naranja.

![](/tableau/current/es-es/online/es-es/Img/dm_label_dqw_badge_2_labels.png)

## Advertencias de calidad de los datos en las suscripciones

Los administradores pueden activar advertencias de calidad de los datos en las suscripciones de correo electrónico.Si esta funcionalidad está activada, los correos electrónicos que reciban los usuarios incluirán advertencias de calidad de los datos de alta visibilidad para esa vista, con enlaces a los siguientes elementos:

- Enlaces a vistas o libros de trabajo relevantes con el panel Detalles de los datos abierto.
- Enlaces a activos ascendentes relevantes, como fuentes de datos, tablas o bases de datos.

Los administradores pueden activar las advertencias de calidad de los datos en las suscripciones por correo electrónico seleccionando la opción Etiquetas de datos de alta visibilidad en vistas y suscripciones a libros de trabajo (anteriormente llamada Advertencias de calidad de los datos en las suscripciones) en la página de configuración del sitio de Tableau Server o Tableau Cloud.Para obtener más información, consulte [Etiquetas de datos de alta visibilidad en vistas y suscripciones a libros de trabajo](https://help.tableau.com/current/online/es-es/sites_add.htm#data-quality-warnings-in-subscriptions) en la referencia de configuración del sitio.

## Cómo se establece una advertencia de calidad

Puede configurar varias advertencias de calidad de los datos diferentes en un recurso.A partir de la versión de junio de 2023 de Tableau Cloud y Tableau Server 2023.3, un administrador puede ampliar la lista de advertencias de calidad de los datos disponibles [personalizando las etiquetas de datos](https://help.tableau.com/current/online/es-es/dm_labels_manage.htm).

A partir de la versión de junio de 2023 de Tableau Cloud y Tableau Server 2023.3, las advertencias de “datos confidenciales” ya no se consideran una advertencia de calidad de los datos, sino una etiqueta de confidencialidad.Para obtener más información, consulte [Etiquetas de confidencialidad](https://help.tableau.com/current/online/es-es/dm_labels_sensitivity.htm).En las versiones 2023.1 y anteriores de Tableau Server, los "datos confidenciales" siguen siendo una advertencia de calidad de los datos.

Las siguientes advertencias de calidad de los datos están integradas:

- Advertencia
- Obsoleto
- Datos obsoletos
- En mantenimiento

Para adjuntar una advertencia de calidad de los datos a un recurso:

Nota: A partir de la versión de Tableau Cloud de febrero de 2024 y Tableau Server 2024.2, puede agregar y eliminar advertencias de calidad mediante el cuadro de diálogo consolidado Etiquetas de datos en lugar de cuadros de diálogo separados para cada tipo de etiqueta.Para obtener información sobre el cuadro de diálogo Etiquetas de datos, consulte [El cuadro de diálogo Etiqueta de datos](https://help.tableau.com/current/online/es-es/dm_labels.htm#data-labels-dialog).

1. Busque el recurso o navegue hasta él.Los pasos que se deben seguir dependen del tipo de recurso al que desea agregar la advertencia de calidad:

- Fuente de datos o conexión virtual: en la página Explorar, seleccione Todas las fuentes de datos o Todas las conexiones virtuales.
- Tabla de conexiones virtuales: en la página Explorar, seleccione Todas las conexiones virtuales y seleccione la conexión virtual que contiene la tabla de conexiones virtuales que desea certificar.Luego seleccione la tabla de conexión virtual.
- Base de datos o tabla: en la página Explorar, navegue hasta la base de datos o tabla.O en la página Recursos externos, seleccione Bases de datos y archivos o Tablas y objetos.
- Columna: en la página Explorar, navegue hasta la tabla.O en la página Recursos externos, seleccione Tablas y objetos y navegue hasta la tabla.Luego busque la columna en la lista.

3. Seleccione el menú de acciones (..) junto al activo y seleccione Etiquetas de datos > Advertencia de calidad de los datos.(Para las columnas de Tableau Server 2022.3 y versiones anteriores, seleccione la columna y luego haga clic en el menú desplegable de acciones y seleccione Advertencia de calidad de los datos).  
    ![Menú desplegable de Etiquetas de datos con el cursor seleccionando "Advertencia de calidad de los datos..."](/tableau/current/es-es/online/es-es/Img/dm_dqw_quality_warning_menu.png)
4. Seleccione la casilla de verificación junto a las advertencias de calidad que desea adjuntar al recurso.Opcionalmente, si conoce el nombre de una advertencia de calidad, puede buscarla en la parte superior del cuadro de diálogo y luego seleccionar la casilla de verificación junto a ella.(En Tableau Server 2023.3 y versiones anteriores, solo puede adjuntar una advertencia de calidad a cada recurso.Utilice el conmutador Mostrar advertencia o la casilla de verificación Habilitar advertencia para activar una advertencia de calidad para ese recurso y luego seleccione la advertencia deseada de la lista desplegable).
5. Establezca el nivel de visibilidad.
6. Si lo desea, introduzca un mensaje para mostrar a los usuarios.(En Tableau Server 2023.3 y anteriores, se necesita un mensaje). Puede dar formato al texto de un mensaje con negrita, subrayado y cursiva, e incluir un enlace o una imagen.Para ver sugerencias de formato de texto, haga clic en el icono de información (i) que se encuentra sobre el botón Guardar.  
    ![Cuadro de diálogo Etiquetas de datos con la pestaña Advertencia de calidad seleccionada](/tableau/current/es-es/online/es-es/Img/dm_label_data_labels_dialog_dqw.png)
7. Seleccione Guardar.

## Eliminar una advertencia de calidad de los datos

Cuando una advertencia ya no es aplicable, se puede eliminar yendo al activo de datos que la contiene.

Nota: A partir de la versión de Tableau Cloud de febrero de 2024 y Tableau Server 2024.2, puede agregar y eliminar advertencias de calidad mediante el cuadro de diálogo consolidado Etiquetas de datos en lugar de cuadros de diálogo separados para cada tipo de etiqueta.Para obtener información sobre el cuadro de diálogo Etiquetas de datos, consulte [El cuadro de diálogo Etiqueta de datos](https://help.tableau.com/current/online/es-es/dm_labels.htm#data-labels-dialog).

1. Seleccione el menú de acciones (...) junto al recurso y seleccione Advertencia de calidad.(Para las columnas de Tableau Server 2022.3 y versiones anteriores, seleccione la columna y luego haga clic en el menú desplegable de acciones y seleccione Advertencia de calidad de los datos).
2. Desmarque las casillas junto a las advertencias de calidad que desea eliminar del recurso.(En Tableau Server 2023.3 y versiones anteriores, use el controlador Mostrar advertencia o la casilla de verificación Habilitar advertencia para desactivar una advertencia de calidad para ese recurso).
3. Desactive la advertencia.
4. Seleccione Guardar.

## Activar una advertencia de calidad de supervisión

Puede configurar Tableau para que supervise dos eventos: errores de actualización de la fuente de datos de extracción y errores de ejecución de flujo.Cuando se produce el evento, Tableau genera una advertencia de calidad que aparece en los mismos lugares en los que aparece una advertencia de calidad manual.

Puede activar la supervisión explícitamente en la extracción o flujo o, a partir de la versión de Tableau Cloud de octubre de 2023 y Tableau Server 2023.3, habilitar la supervisión de todo el sitio para todos los errores que se produzcan durante las ejecuciones de flujo y las actualizaciones de extracción.Para obtener más información sobre la supervisión de todo el sitio, consulte [Supervisión de todo el sitio para errores en la ejecución de flujos y la actualización de extracciones](#sitewide_monitoring_dqw).

Para supervisar explícitamente una actualización de extracción o un error de ejecución de flujos:

1. Seleccione el menú de acciones (...) junto a la fuente de datos de extracción o el flujo para el que desea crear una advertencia y elija la opción adecuada:

- En Tableau Cloud y Tableau 2023.3 y posteriores:

- Etiquetas > Supervisión de la actualización de extracción
- Etiquetas > Supervisión de la ejecución de flujos

- En Tableau Server 2023.1 y versiones anteriores:

- Advertencia de calidad > supervisión de actualización de extracciones
- Advertencia de calidad > supervisión de ejecución de flujo

3. Habilite la advertencia.
4. Establezca el nivel de visibilidad.(Las versiones más antiguas de los cuadros de diálogo tienen una casilla de verificación para una visibilidad alta).
5. Si lo desea, escriba un mensaje para mostrárselo a los usuarios en los detalles de la advertencia si falla la actualización de la extracción o la ejecución del flujo.Puede dar formato al texto de un mensaje con negrita, subrayado y cursiva, e incluir un enlace o una imagen.Para ver sugerencias de formato de texto, haga clic en el icono de información (i) que se encuentra sobre el botón Guardar.
6. Haga clic en Guardar.

![Ventana de supervisión de ejecución de flujo con un mensaje de muestra que dice: "Esta ejecución de flujo falló.Póngase en contacto con Ashley García."](/tableau/current/es-es/online/es-es/Img/dm_dqw_flow_run_dialog.png)

## Desactivar una advertencia de calidad de supervisión

Para desactivar la supervisión de una actualización de extracción o un error de ejecución de flujos:

1. Seleccione el menú de acciones (...) junto a la fuente de datos de extracción o el flujo para el que desea crear una advertencia y elija la opción adecuada:
    - En Tableau Cloud y Tableau 2023.3 y posteriores:
        - Etiquetas > Supervisión de la actualización de extracción
        - Etiquetas > Supervisión de la ejecución de flujos
    - En Tableau Server 2023.1 y versiones anteriores:
        - Advertencia de calidad > supervisión de actualización de extracciones
        - Advertencia de calidad > supervisión de ejecución de flujo
2. Desactive la advertencia.
3. Haga clic en Guardar.

## Supervisión de todo el sitio para errores en la ejecución de flujos y la actualización de extracciones

A partir de la versión de Tableau Cloud de octubre de 2023 y Tableau Server 2023.3, un administrador puede activar la supervisión de todo el sitio para agregar o eliminar advertencias de calidad de los datos en caso de que se produzca un error durante las actualizaciones de extracción y las ejecuciones de flujo.Puede controlar esta funcionalidad a través de la página Configuración, en la sección Actualización de extracción y Supervisión de la ejecución de flujos:

![Configuración de la supervisión de la ejecución de flujos y la actualización de extracciones](/tableau/current/es-es/online/es-es/Img/monitoring_dqw_setting.png)

Estas configuraciones están activadas de forma predeterminada para todos los sitios nuevos.Los sitios que existían antes del cambio tendrán la configuración desactivada, pero un administrador puede activarla.

**Nota**: A partir de la versión de octubre de 2026 de Tableau Cloud, las notificaciones de advertencia de calidad de los datos también se aplican a las actualizaciones de extracción que utilizan Tableau Bridge.

### Interacción de la supervisión de todo el sitio y la supervisión explícita

La interacción de la supervisión explícita de los activos y la de todos los activos de todo el sitio es la siguiente:

- Si se ha activado la supervisión explícitamente para un activo _y_ la supervisión de todo el sitio está activada, la configuración explícita del activo tendrá prioridad sobre la configuración del sitio.Eso incluye propiedades como el nivel de visibilidad y el mensaje.
- Cuando desactiva la supervisión de todo el sitio:
    - Los activos _con_ la supervisión activada explícitamente no cambiarán.
    - Los activos _sin_ la supervisión activada explícitamente detendrán la supervisión de los errores que se produzcan durante las ejecuciones de flujo o las actualizaciones de extracción, y se eliminarán las advertencias derivadas de dichos errores en esos activos.
    - El rendimiento de la ingesta del catálogo puede reducirse temporalmente a medida que el catálogo vuelve a incorporar recursos que tal vez ya no tengan etiquetas de advertencia.

La supervisión de todo el sitio se lanzó en Tableau Cloud en octubre de 2023 y Tableau Server 2023.3.En versiones anteriores no hay interacción entre la supervisión explícita y la de todo el sitio.

## Quién puede configurar advertencias de calidad

Para establecer una advertencia de calidad de los datos debe:

- ser administrador del sitio o del servidor, o
- Tiene la capacidad de Sobrescribir en el recurso.

## Personalizar las advertencias de calidad de los datos

A partir de la versión de junio de 2023 de Tableau Cloud y Tableau Server 2023.3, un administrador puede cambiar las advertencias de calidad de los datos que ven los usuarios en el cuadro de diálogo de advertencias de calidad de los datos o crear otras completamente nuevas mediante el administrador de etiquetas de la página Etiquetas de datos o la API de REST.Para obtener más información, consulte [Administrar etiquetas](https://help.tableau.com/current/online/es-es/dm_labels_manage.htm).