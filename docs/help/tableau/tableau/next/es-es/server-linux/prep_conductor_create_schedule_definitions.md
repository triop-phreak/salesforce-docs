---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13de4c39bf1588061d2d3f4a18912fc22ed1c329048d7fd0cc7953243cfc9204
title: "Paso 3: Crear programas para tareas de flujo"
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d49c7a296420a9fa37bd79092e6fab9c077f52c1fdbd5d46e68592c4ca4389a0
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Paso 3: Crear programas para tareas de flujo

## Crear un nuevo programa:

1. En la ficha **Programas**, haga clic en **Nuevo programa**.
    
    ![La pestaña Programas en Tableau Server o Tableau Cloud muestra el botón Nuevos programas.](/tableau/next/es-es/server-linux/es-es/Img/prep_conductor_schedules.png)
2. Introduzca la siguiente información en el cuadro de diálogo **Nuevo programa** y haga clic en **Crear**.
    
    - **Nombre:** introduzca un nombre descriptivo para el programa. Suele incluir la descripción de la frecuencia del programa.
    - **Tipo de tarea:** Seleccione Flujo como tipo de tarea.
    - **Prioridad:** Puede definir una prioridad predeterminada entre 1 y 100, siendo 1 la máxima prioridad. Este valor se asignará a las tareas de forma predeterminada. Si hay dos tareas pendientes en la cola, primero se ejecuta aquella con la prioridad más alta. Si no hay una prioridad de tarea asignada, el valor predeterminado es 0, que es la prioridad más alta. Solo los administradores pueden cambiar la prioridad de las tareas. Para obtener más información, consulte [Cómo se priorizan los trabajos de servidor programados](https://help.tableau.com/current/server/es-es/task_prioritization.htm).
    - **Ejecución:** elija si un programa se ejecuta en paralelo o en serie. Los programas que se ejecutan en paralelo lo hacen en todos los procesos disponibles de procesador en segundo plano, de modo que se completen más rápidamente.
    - Tareas vinculadas (versión 2021.3 y posteriores): Seleccione la casilla de verificación si el programa se puede utilizar para programar flujos para que se ejecuten uno tras otro. Las tareas vinculadas requieren un método de ejecución en paralelo.
        
        A partir de la versión 2022.1, esta opción está habilitada de forma predeterminada. En versiones anteriores, el administrador de servidor debe habilitar primero las tareas vinculadas para el servidor antes de que pueda configurar horarios para admitir tareas vinculadas. Para obtener más información, consulte [Paso 2: Configurar las opciones de flujo de Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/prep_conductor_configure_server_site_settings.htm)
    - **Frecuencia:** puede definir un programa horario, diario, semanal o mensual.
        
        ![El cuadro de diálogo Crear programa en Tableau Server.](/tableau/next/es-es/server-linux/es-es/Img/prep_conductor_new_schedule.png)

## Paso siguiente

[Paso 4: Lista de ubicaciones seguras de entrada y salida](https://help.tableau.com/v0.0/server-linux/es-es/prep_conductor_configure_network_shares.htm)

### ¿Quién puede hacer esto?

Los administradores de Tableau Server pueden crear y modificar programas. Los programas se crean en el nivel de servidor y se aplican a todos los sitios de un servidor.