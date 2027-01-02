---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f340f9fe4cf0ce13f5ac91c0c26fffbf1326ee155aa8711c32da1a1243d2ee5
title: Suspender automáticamente las actualizaciones de extracción para libros de trabajo y fuentes de datos inactivos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8e4799c3a95eeb1809c734cfbee79833ab462662b56c9ff81452792f9de8534
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Saltar al contenido principal](#main-content)

# Suspender automáticamente las actualizaciones de extracción para libros de trabajo y fuentes de datos inactivos

Para ahorrar recursos, Tableau puede suspender automáticamente las tareas de actualización de extracción para libros de trabajo inactivos y fuentes de datos publicadas.Esta funcionalidad se aplica únicamente a las actualizaciones de extracciones completas y solo se aplica a las tareas de actualización que se ejecutan con más frecuencia que semanalmente.

No se aplica a:

- actualizaciones de extracciones incrementales
- tareas de actualización semanales o menos frecuentes
- Fuentes de datos publicadas que actualiza Bridge.

Los administradores de servidor pueden configurar el tiempo que un libro de trabajo permanece inactivo antes de que se suspendan las tareas de actualización de extracción.Para obtener más información, consulte [Configurar la funcionalidad de suspensión de actualización de extracciones](#Config_auto-suspend) más abajo.

**Nota:** El soporte para la suspensión automática de actualizaciones de extracciones para fuentes de datos está disponible a partir de la versión 2023.3 de Tableau Server.

Para un libro de trabajo, si se produce alguno de estos casos, se restablece el temporizador de cuenta atrás de inactividad del libro de trabajo:

- Visualizar las hojas del libro de trabajo
- Tener configurada una alerta o suscripción en el libro de trabajo
- Descargar el libro de trabajo
- Mover la ubicación del libro de trabajo o cambiar el propietario

Para una fuente de datos publicada, cualquier evento que obtenga los datos de la fuente de datos hará que se reinicie el temporizador de cuenta regresiva de inactividad.Estos incluyen:

- Cargar una vista de libro de trabajo que está conectada a la fuente de datos
- Visitar la página de Pregunte a los datos de la fuente de datos
- Tableau Desktop conectándose a la fuente de datos
- En la creación web, abrir un libro de trabajo que utiliza una fuente de datos publicada, incluso sin publicar el libro de trabajo
- Ejecuciones de flujo de Tableau Prep (incluidas las ejecuciones de Prep Conductor programadas) que utilizan una fuente de datos como entrada de flujo
- Un resumen de métricas de Tableau Pulse o una vista de usuario que utiliza una fuente de datos publicada
- Actualizaciones “Ejecutar ahora” activadas por el usuario de una fuente de datos

## Configurar la funcionalidad de suspensión de actualización de extracciones

1. Inicie sesión en Tableau Server como administrador del servidor.
2. Vaya a la pestaña General de la página Configuración del sitio:
    
    - Si tiene un solo sitio, en la parte superior de la ventana del navegador, haga clic en Configuración y General.
    - Si tiene varios sitios, seleccione el sitio que desea configurar y haga clic en Configuración y General.
3. En la página General, haga lo siguiente:
    
    - En Suspender automáticamente tareas de actualización de extracción, seleccione la casilla Suspender automáticamente las tareas de actualización de extracción para libros de trabajo y fuentes de datos inactivos.
    - Especifique el número de días, de 7 a 100, que un libro de trabajo debe estar inactivo antes de suspender las tareas de actualización de extracción.El valor predeterminado es de 32 días.
    - Haga clic en **Guardar**.

## Notificaciones

Las notificaciones por correo electrónico se envían al propietario del libro de trabajo o fuente de datos en los siguientes momentos:

- Tres días antes de que se suspenda el programa de actualización de extracción
- Cuando se suspende el programa de actualización de extracciones

## Reanudar actualizaciones de extracción suspendidas

Las actualizaciones de extracción suspendidas no se reanudarán automáticamente si alguien utiliza el libro de trabajo.Debe realizarse manualmente usando un servidor o con la ayuda de un administrador del sitio.

Para ver y reanudar las actualizaciones de extracción que se suspendieron:

1. Inicie sesión en un sitio como administrador y, luego, haga clic en **Tareas**.
2. Haga clic en la pestaña **Actualizaciones de extracción**.
3. Seleccione uno o más elementos.
4. En el menú **Acciones**, seleccione **Reanudar**.