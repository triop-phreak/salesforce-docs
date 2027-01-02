---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9f015e116a8e75fff1360b7a407b975420f2dd258ba142013fe775821d73f66
title: Servicio de mensajería de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server/es-es/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 348777967337ac1394e537ff0023e5e9774c21742edb600a5fac2f012d571dd1
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[Saltar al contenido principal](#main-content)

# Servicio de mensajería de Tableau Server

El servicio de mensajería de Tableau Server utiliza Apache ActiveMQ desde la versión 2019.4. Es una plataforma de publicación/suscripción que permite una comunicación segura, escalable, eficiente y altamente disponible orientada a mensajes para microservicios. El servicio de mensajería se utiliza para asistir la comunicación entre microservicios en Tableau Server.

El servidor ejecuta una única instancia del servicio de mensajería de forma predeterminada. En la versión 2020.1 y posteriores, si tiene una instancia de varios nodos de Tableau Server, puede configurar una segunda instancia del servicio de mensajería.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Servicio de mensajería</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del servicio de mensajería es visible en la página de estado y desde la línea de comandos mediante el comando <code>tsm status -v</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de puerta de enlace se encuentran en <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>activemqserver</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## Impacto si el servicio de mensajería no funciona correctamente

Si el servicio de mensajería se detiene o no se puede iniciar, las consecuencias dependerán de si tiene una o dos instancias del servicio configuradas.

### Varias instancias del Servicio de mensajería (multinodo, versión 2020.1 y posteriores)

Puede configurar dos instancias del Servicio de mensajería configuradas si tiene la versión 2020.1 o una posterior _y_ tiene una instalación multinodo de Tableau Server. En este caso, si una instancia falla, la otra instancia se encarga de todo el tráfico, y se puede eliminar y reinstalar la instancia fallida.

### Una sola instancia del Servicio de mensajería

Si tiene una instalación de un solo nodo de Tableau Server, está limitado a una sola instancia del servicio de mensajería. En este caso, si la instancia configurada falla, Tableau Server seguirá funcionando, pero el estado se mostrará como "Degradado" y cualquier mensaje de evento que se haya enviado al servicio de mensajería mientras estaba inactivo se puede perder, incluso si el servicio se reinicia. Los mensajes de eventos incluyen cambios de permisos en proyectos.

Si el servicio de mensajería se detiene, se reinicia automáticamente siempre y cuando el propio equipo esté en buen estado.

## Servicio de mensajería en un clúster multinodo

La forma en que se configura el Servicio de mensajería en un clúster de múltiples nodos depende de la versión de Tableau Server que se esté ejecutando. En todos los casos, debe ejecutar una instancia del Servicio de mensajería.

A partir de la versión 2020.1, se pueden ejecutar dos instancias del servicio en un entorno multinodo. Le recomendamos que ejecute dos instancias ya que esto proporciona redundancia. Puede añadir una segunda instancia a cualquier nodo que no tenga ya configurado el Servicio de mensajería. No puede añadir más de un total combinado de dos instancias en un grupo multinodo.