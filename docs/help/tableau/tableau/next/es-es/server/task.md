---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 586d2c1ce8e71ab5bc39f9f1f24162423479c86cad3e9d9a135824cf32093e20
title: Administrar tareas
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/task.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b284b1a5bb2ec691f085eae4fd93ea8b573acdae91138b90d767cd8c285a2b5
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Saltar al contenido principal](#main-content)

# Administrar tareas

Los administradores pueden cambiar la prioridad de las actualizaciones de extracciones programadas con relación a otras tareas del servidor, actualizar extracciones manualmente o eliminar sus programas. También pueden cambiar la prioridad de los programas de flujo.

## Administrar tareas de actualización

1. Inicie sesión en el sitio donde estén los programas que desee administrar y, a continuación, haga clic en Tareas.
2. Seleccione una o varias actualizaciones de extracciones programadas.
3. En el menú Acciones, haga cualquiera de los siguientes:
    
    - Seleccione Cambiar programa y elija un nuevo programa de la lista.
    - Seleccione Ejecutar ahora para realizar la actualización manualmente.
        
        **Nota:** Si una extracción no tiene una actualización programada, puede actualizarlo cuando lo desee en la página Conexiones de datos.
    - Seleccione Cambiar prioridad y escriba un número entre el 1 y el 100 para mover la extracción hacia arriba o hacia abajo en la lista de prioridad.
        
        ![Un cuadro de diálogo para cambiar la prioridad de una actualización de extracción seleccionada.](/tableau/next/es-es/server/es-es/Img/sched5.png)
    - Seleccione Eliminar para eliminar completamente el programa para las fuentes de datos seleccionadas.

## Administrar tareas de flujo

Los administradores pueden cambiar la frecuencia de un programa de flujo, cambiar la prioridad, así como editar un programa para un flujo o ejecutar el flujo manualmente, todo desde la página Tareas.

1. Inicie sesión en el sitio donde estén los programas que desee administrar y, a continuación, haga clic en Tareas.
2. En la pestaña Flujo, seleccione uno o más flujos que desee administrar.
3. En el menú Acciones, haga cualquiera de los siguientes:
    
    - Seleccione Ejecutar ahora para ejecutar los flujos manualmente.
    - Seleccione Editar tarea para editar la tarea de flujo.
    - Seleccione Cambiar programa, elija un nuevo programa de la lista y, a continuación, seleccione Cambiar frecuencia.
    - Seleccione Cambiar prioridad y escriba un número entre el 1 y el 100 para mover la ejecución del flujo hacia arriba o hacia abajo en la lista de prioridad.
        
        ![Cuadro de diálogo Cambiar prioridad.](/tableau/next/es-es/server/es-es/Img/prep_schedule_tasks_change_priority.png)
    - Seleccione Eliminar para eliminar completamente el programa para los flujos seleccionados.

## Consulte también

[Habilitar la programación de la actualización de extracciones y la notificación de errores](https://help.tableau.com/v0.0/server/es-es/schedule_enable.htm)