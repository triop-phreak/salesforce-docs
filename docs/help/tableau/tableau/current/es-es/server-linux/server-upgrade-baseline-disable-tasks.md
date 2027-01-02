---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4febffba2a308bfadf84efb08f48209b147c639f38fe6b912b4d8b9edd320535
title: "Actualización de Server: Deshabilitar las tareas programadas"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5077be4101c62d56dbfad03fa23cc828cba80bfc22dece8f1fb5db135d0b6ff
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Actualización de Server: Deshabilitar las tareas programadas

**Importante:** Le recomendamos que deshabilite las tareas programadas antes de realizar una actualización. Eso incluye todas las actualizaciones del contenido de los datos, y debe llevarse a cabo antes de crear la copia de seguridad previa a la actualización. Este proceso puede implicar deshabilitar trabajos que se desencadenan fuera de Tableau Server, como aquellos iniciados mediante actualizaciones de extracciones basadas en la API de REST o tabcmd.

Ejecute el siguiente procedimiento para deshabilitar todas las actualizaciones de extracción, flujos y suscripciones programados.

1. [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/current/server-linux/es-es/sign_in_server_admin.htm) como administrador de Tableau Server.
2. Vaya a la página Programas de todo el servidor:
    
    - En un Tableau Server donde solo existe un único sitio (predeterminado), haga clic en Programas en el panel izquierdo.
    - En un Tableau Server con más de un sitio, haga clic en Administrar todos los sitios en el menú desplegable de la parte superior del panel izquierdo y, a continuación, haga clic en Programas.
3. En la página Programas, haga clic en Seleccionar todo.
4. En el menú Acciones, seleccione Deshabilitar y, a continuación, haga clic en Deshabilitar en el símbolo del sistema resultante.

Continuar con [Actualización de un solo servidor: Ejecutar instalación](https://help.tableau.com/current/server-linux/es-es/server-upgrade-baseline-singlenode-setup.htm) o [Actualización de varios nodos: Ejecutar instalación](https://help.tableau.com/current/server-linux/es-es/server-upgrade-baseline-multinode-setup.htm)