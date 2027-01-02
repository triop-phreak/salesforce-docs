---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbb0ead4e6d049800839ca12d89ed27a479e92ba3a3bb3f5bd89b97c06b8af20
title: Equilibrio de carga para las consultas de extracciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/load_balancing_eq.md
canonical_url: https://help.tableau.com/current/server/es-es/load_balancing_eq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d56f09631c7ffeabd478a028ecc53ab37b6921152b0e16c27b92f1dd3e8d9131
description: Understand extract query load balancing improvements in Tableau Server.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Equilibrio de carga para las consultas de extracciones

En Tableau Server 2020.2 y versiones posteriores, el equilibrio de carga para las consultas basadas en extracciones ha mejorado y puede dar lugar a tiempos de carga más rápidos para los paneles basados en extracciones. Las implementaciones grandes con extracciones pesadas y que tienen un gran volumen de cargas de panel probablemente verán una mayor mejora, especialmente si tienen Hyper ejecutándose en nodos independientes. Las implementaciones más pequeñas en las que Hyper se ejecuta en nodos que se comparten con otros procesos de servidor también pueden ver mejoras del rendimiento.

Hyper registra una métrica de estado del servidor sobre la cantidad de recursos que Hyper está consumiendo y también tiene en cuenta la carga de otros procesos de Tableau que pueden estar ejecutándose en el mismo nodo de servidor. En función de esta información, las consultas de extracción se enviarán a un nodo que tenga recursos disponibles para procesar la consulta. Además de evaluar los recursos del sistema, el equilibrador de carga mejora la posibilidad de que el nodo al que se enruta tenga la extracción ya almacenada en caché. Esto reduce el número de extracciones duplicadas en los nodos y mejora la memoria y el uso de E/S.

Para utilizar esta funcionalidad, el proceso del servidor de caché debe estar activo. Para obtener más información, consulte [Servidor de caché de Tableau Server](https://help.tableau.com/current/server/es-es/server_process_cache-server.htm). Si el proceso de servidor de caché no está habilitado, el equilibrio de carga volverá automáticamente a la funcionalidad anterior.

Esta funcionalidad está habilitada de forma predeterminada. Para deshabilitarla, utilice los siguientes comandos tsm:

`tsm configuration set -k hyper_standalone.consistent_hashing.enabled -v false`

`tsm configuration set -k hyper_standalone.health.enabled -v false`

Aplique los cambios utilizando el siguiente comando tsm: `tsm pending-changes apply`

Para obtener más información, consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server/es-es/cli_configuration-set_tsm.htm).