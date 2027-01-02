---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 094d435bf1869627bf54bf5bc39fa2e75a0feabd74ae908e3220c8e13626e544
title: Ejecutar su flujo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f19aa49787c93ec15db8c36ff847c335fc3c8d30d0fe25928328c6b655507a3
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Ejecutar su flujo

> [!IMPORTANT]
> 
> **Importante**: A partir de la versión 2020.4.1, Data Management ya no es necesario para ejecutar flujos manualmente en la web. Solo es necesario (con Tableau Prep Conductor habilitado) si planea ejecutar sus flujos siguiendo un programa.

Para generar su salida de flujo, necesita ejecutar su flujo. Cuando ejecute el flujo, todos sus datos (no solo la muestra de datos con la que podría estar trabajando) se ejecutarán a través de sus pasos de flujo. Todas sus operaciones de limpieza se aplican a su conjunto de datos completo, lo que da como resultado un conjunto de datos limpio y ordenado que ahora puede usar para analizar sus datos.

**Nota**: A partir de la versión 2021.4.1, cuando ejecute flujos que incluyan parámetros, se le solicitará que especifique los valores de los parámetros. Debe indicar los valores de los parámetros requeridos. También puede indicar cualquier valor de parámetro opcional o aceptar el valor actual (predeterminado) para el parámetro. Para obtener más información sobre el uso de parámetros en flujos, consulte [Ejecutar flujos con parámetros](https://help.tableau.com/current/prep/es-es/prep_parameters.htm#run_flows).

## Opciones de ejecución de flujos

Ejecute sus flujos manualmente, desde la línea de comandos, usando los métodos de flujo de la API de REST de Tableau Server o usando un programa.

- **Manual**: Ejecute sus flujos manualmente en cualquier momento en Tableau Prep Builder y en la red. No se necesita Data Management. Los flujos en la web se deben publicar antes de que se puedan ejecutar. Para obtener más información, consulte **Publicar flujos** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_web_auth.htm#publishing-flows) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_web_auth.htm#publishing-flows).
- **Interfaz de línea de comandos**: si no tiene la Data Management, puede ejecutar flujos de uno en uno mediante la interfaz de línea de comandos. Para obtener más información, consulte [Actualizar los archivos de salida del flujo desde la línea de comandos](https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm).
- **API de REST**: use los métodos de la API de REST Flow y Flow Task en Tableau Server para ejecutar flujos. Se necesita Data Management. Para obtener más información, consulte [Métodos de flujos](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) en la documentación de la API de REST de Tableau Server.
- **Uso de un programa**: en Tableau Server y Tableau Cloud, puede programar flujos únicos para ejecutar o ejecutar varios flujos uno tras otro mediante tareas vinculadas. Su servidor debe incluir Data Management con Tableau Prep Conductor habilitado.
    
    Para obtener más información, consulte **Tableau Prep Conductor** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_publishserver_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_conductor_online_intro.htm). Para obtener información sobre cómo programar su flujo para que se ejecute automáticamente, consulte [Programar una tarea de flujo](https://help.tableau.com/current/server/es-es/prep_conductor_online_schedule_flow_task.htm) en la ayuda de Tableau Server.

## Ejecutar flujos manualmente

Cuando ejecuta flujos manualmente, puede ejecutar un flujo a la vez. Puede ejecutar todo el flujo o ejecutar el flujo para una salida seleccionada.

Si ejecuta flujos en la creación web (versión 2020.4 y posteriores), el flujo debe publicarse en el servidor para ejecutarlo y no puede ejecutar otro flujo hasta que finalice el primero, incluso desde una pestaña separada. Para obtener más información, consulte [Publicar un flujo en Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm).

En Tableau Cloud, el administrador del sitio también limita el número de ejecuciones de flujo que se pueden realizar en un día. Para obtener más información, consulte [Capacidad del sitio de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_site_capacity.htm) en la ayuda de Tableau Cloud.

1. En Tableau Prep Builder o en su servidor, abra su flujo.
2. Aplique una de las siguientes opciones:
    - En el menú superior, haga clic en Ejecutar ![El botón Ejecutar flujo se muestra como una flecha que apunta hacia la derecha.](/tableau/current/es-es/prep/es-es/Img/prep_run_flow.png) para ejecutar todo el flujo, o haga clic en la flecha desplegable para seleccionar una salida de flujo en la lista.
        
        ![Un menú con opciones para Crear 'Rendimiento Regional Anual...' y Crear 'Superstore Sales.hyper'..](/tableau/current/es-es/prep/es-es/Img/prep_run_flow2.png)
    - En el servidor, desde la página Explorar, haga clic con el botón derecho o Cmd-clic (MacOS)![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) Más acciones y seleccione Ejecutar ahora en el menú. Esto ejecutará todo su flujo.
        
        ![El menú desplegable de una miniatura de flujo que muestra la opción Ejecutar ahora para ejecutar el flujo.](/tableau/current/es-es/prep/es-es/Img/prep_pwa_explore_runflow.png)
    - Haga clic en un paso de Salida en su flujo, luego en el panel Salida, haga clic en Ejecutar flujo .
        
        Si el flujo no está abierto en la web, deberá hacer clic en Editar flujo para abrir su flujo en el modo de edición, luego hacer clic en Publicar para publicar el flujo o aceptar la indicación para publicar el flujo y luego hacer clic en Ejecutar flujo.
        
        ![Botón para ejecutar flujo.](/tableau/current/es-es/prep/es-es/Img/prep_run_flow3.png)