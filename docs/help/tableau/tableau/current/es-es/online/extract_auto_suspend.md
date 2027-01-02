---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2dd14996cb50c7a9cc69b135abb658285b97c2092898f3dce8c82b57ac89453e
title: Suspender automáticamente las actualizaciones de extracción para libros de trabajo y fuentes de datos inactivos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/online/es-es/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0151b5e16c5044fe4dc030269a64254205a8f84b09be6500f5ee753fafafe4a5
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Saltar al contenido principal](#main-content)

# Suspender automáticamente las actualizaciones de extracción para libros de trabajo y fuentes de datos inactivos

Para ahorrar recursos, Tableau puede suspender automáticamente las tareas de actualización de extracción para libros de trabajo inactivos y fuentes de datos publicadas.Esta funcionalidad se aplica únicamente a las actualizaciones de extracciones completas y solo se aplica a las tareas de actualización que se ejecutan con más frecuencia que semanalmente.

No se aplica a:

- actualizaciones de extracciones incrementales
- tareas de actualización semanales o menos frecuentes
- Fuentes de datos publicadas que actualiza Bridge.

Las tareas de actualización de extracción de un libro de trabajo inactivo se suspenden después de que el libro de trabajo haya estado inactivo durante 32 días.

**Nota:** El soporte para la suspensión automática de actualizaciones de extracciones para fuentes de datos está disponible a partir de la versión de Tableau Cloud de julio de 2023.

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

## Notificaciones

Las notificaciones por correo electrónico se envían al propietario del libro de trabajo o fuente de datos en los siguientes momentos:

- Tres días antes de que se suspenda el programa de actualización de extracción
- Cuando se suspende el programa de actualización de extracciones

## Reanudar actualizaciones de extracción suspendidas

Las actualizaciones de extracción suspendidas no se reanudarán automáticamente si alguien utiliza el libro de trabajo.Debe realizarse manualmente con la ayuda de un administrador del sitio.

Para ver y reanudar las actualizaciones de extracción que se suspendieron:

1. Inicie sesión en un sitio como administrador y, luego, haga clic en **Tareas**.
2. Haga clic en la pestaña **Actualizaciones de extracción**.
3. Seleccione uno o más elementos.
4. En el menú **Acciones**, seleccione **Reanudar**.