---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3df57b22a790df528790e5d857a886b545aa8a178afcbe199b21d9d9992d224
title: Servidor de caché de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server_process_cache-server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a46109208742c37f7f7f364d7deeb8b2f4258fc91a285e994a61d55f99f36b2e
description: Understand the Tableau Server Cache Server process for query caching.
---
[Saltar al contenido principal](#main-content)

# Servidor de caché de Tableau Server

El servidor de caché proporciona una caché de consulta externa compartida. Es una caché de pares clave-valor que contiene información de consultas anteriores para acelerar las solicitudes futuras. Para que el servidor de caché tenga alta disponibilidad, configure uno o más procesos del servidor de caché en varios nodos del clúster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  Cache Server  se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Cache Server  se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>cacheserver</code>. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

¿Qué sucede cuando el proceso del servidor de caché deja de funcionar? Las consecuencias son relativamente leves. Tableau Server seguirá funcionando pero las acciones pueden tardar más tiempo al no tener resultados en caché disponibles. A medida que las consultas se vuelven a ejecutar, el servidor de caché que se ha reiniciado se vuelve llenar, lo que finalmente acelera el proceso para los usuarios finales. De hecho, el servidor de caché no tiene ningún impacto sobre la disponibilidad; sin embargo, afecta a varias situaciones de rendimiento del usuario final.

Para reducir el impacto en el rendimiento del usuario, ejecute varios procesos de este tipo en el clúster. Le recomendamos que instale un máximo de seis instancias de servidor de caché, limitando cada nodo a no más de dos. Nuestras pruebas indican que instalar más de un total de seis instancias de servidor de caché en una instalación de Tableau Server no proporciona ninguna mejora y podría tener un impacto negativo en el rendimiento.

Un proceso del servidor de caché con errores se reinicia automáticamente; siempre y cuando el propio equipo esté en buen estado, se reiniciará el proceso del servidor de caché.