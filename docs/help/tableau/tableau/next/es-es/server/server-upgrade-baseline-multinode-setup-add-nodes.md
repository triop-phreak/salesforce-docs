---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 815209e6934859e907ee047b70f463b3432bb85e63a65cdbe56e8543ae68fb6c
title: "Actualización de varios nodos: Ejecutar la instalación en cada nodo"
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6f7cbd925fac8fa274384853c4db026dc283763cbb3d8da3febe1636b21ead5
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de varios nodos: Ejecutar la instalación en cada nodo

## Ejecutar la configuración

En cada nodo adicional, vaya a la carpeta donde copió el programa de instalación de Tableau Server y ejecute este programa del mismo modo en que lo hizo en el nodo inicial. Esta operación instalará la nueva versión de Tableau Server en cada nodo en paralelo con la versión actual en ejecución.

Una vez finalizada la instalación de cada nodo adicional, la última página del programa de instalación le informa de que la actualización aún no ha concluido. Asegúrese de que la opción Iniciar el script de actualización automáticamente _no_ esté activada y haga clic en Aceptar para cerrar la ventana de instalación. El script de actualización se ejecutará después de que la nueva versión esté instalada en todos los nodos.

Continuar con [Actualización de varios nodos: Ejecutar el script de actualización](https://help.tableau.com/v0.0/server/es-es/server-upgrade-baseline-multinode-run-script.htm).