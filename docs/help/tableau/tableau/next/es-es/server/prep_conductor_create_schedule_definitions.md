---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d95dd3e4d85b23727cd752e56b8ef7d67a09f50db025333b933bf1b17e71cdbc
title: "Paso 3: Crear programas para tareas de flujo"
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f270117a44ac8122224d9af5218cda8651e47613b0085e12ebe4a3423d1fc3fa
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Paso 3: Crear programas para tareas de flujo

## Crear un nuevo programa:

1. En la ficha **Programas**, haga clic en **Nuevo programa**.
    
    ![La pestaña Programas en Tableau Server o Tableau Cloud muestra el botón Nuevos programas.](/tableau/next/es-es/server/es-es/Img/prep_conductor_schedules.png)
2. Introduzca la siguiente información en el cuadro de diálogo **Nuevo programa** y haga clic en **Crear**.
    
    - **Nombre:** introduzca un nombre descriptivo para el programa. Suele incluir la descripción de la frecuencia del programa.
    - **Tipo de tarea:** Seleccione Flujo como tipo de tarea.
    - **Prioridad:** Puede definir una prioridad predeterminada entre 1 y 100, siendo 1 la máxima prioridad. Este valor se asignará a las tareas de forma predeterminada. Si hay dos tareas pendientes en la cola, primero se ejecuta aquella con la prioridad más alta. Si no hay una prioridad de tarea asignada, el valor predeterminado es 0, que es la prioridad más alta. Solo los administradores pueden cambiar la prioridad de las tareas. Para obtener más información, consulte [Cómo se priorizan los trabajos de servidor programados](https://help.tableau.com/current/server/es-es/task_prioritization.htm).
    - **Ejecución:** elija si un programa se ejecuta en paralelo o en serie. Los programas que se ejecutan en paralelo lo hacen en todos los procesos disponibles de procesador en segundo plano, de modo que se completen más rápidamente.
    - Tareas vinculadas (versión 2021.3 y posteriores): Seleccione la casilla de verificación si el programa se puede utilizar para programar flujos para que se ejecuten uno tras otro. Las tareas vinculadas requieren un método de ejecución en paralelo.
        
        A partir de la versión 2022.1, esta opción está habilitada de forma predeterminada. En versiones anteriores, el administrador de servidor debe habilitar primero las tareas vinculadas para el servidor antes de que pueda configurar horarios para admitir tareas vinculadas. Para obtener más información, consulte [Paso 2: Configurar las opciones de flujo de Tableau Server](https://help.tableau.com/v0.0/server/es-es/prep_conductor_configure_server_site_settings.htm)
    - **Frecuencia:** puede definir un programa horario, diario, semanal o mensual.
        
        ![El cuadro de diálogo Crear programa en Tableau Server.](/tableau/next/es-es/server/es-es/Img/prep_conductor_new_schedule.png)

## Paso siguiente

[Paso 4: Lista de ubicaciones seguras de entrada y salida](https://help.tableau.com/v0.0/server/es-es/prep_conductor_configure_network_shares.htm)

### ¿Quién puede hacer esto?

Los administradores de Tableau Server pueden crear y modificar programas. Los programas se crean en el nivel de servidor y se aplican a todos los sitios de un servidor.