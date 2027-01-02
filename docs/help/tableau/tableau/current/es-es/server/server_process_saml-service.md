---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a831101a3fb74c5e5e6bd4619de86674cf9f84e23c032c155a4d512c42795f0
title: Servicio de SAML de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_process_saml-service.md
canonical_url: https://help.tableau.com/current/server/es-es/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15205116eb2d0ced3a3c01678d090016a7cc1e4e999b7211d87fa2d6073e8ce4
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[Saltar al contenido principal](#main-content)

# Servicio de SAML de Tableau Server

En el caso de las instalaciones que tengan un SAML específico de sitio habilitado, también habrá una instancia de servicio de SAML ejecutándose en cada nodo que se haya configurado con el servidor de aplicaciones. Este servicio se configurará automáticamente cuando se haya habilitado el SAML específico de sitio en el servidor.

- En la versión 2023.1.x y posteriores, el servicio SAML en Tableau Server no se muestra hasta que el sitio SAML está habilitado.
- En la versión 2022.3 y anteriores, el servicio de SAML en Tableau Server se mostrará como detenido a menos que se habilite el SAML de sitio.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  SAML Service no se ve en la página Estado. Use la interfaz de línea de comandos de TSM para ver el estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  SAML Service se encuentran en <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>samlservice</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

Si este proceso pasa a un estado de error, los usuarios no podrán iniciar sesión en Tableau Server si la solicitud de usuario se dirige a un servidor de aplicaciones de este nodo. Como en otros procesos, cuando se produce un error en un nodo que contiene el servicio de SAML, el proceso con el error debe reiniciarse automáticamente en cuestión de segundos.