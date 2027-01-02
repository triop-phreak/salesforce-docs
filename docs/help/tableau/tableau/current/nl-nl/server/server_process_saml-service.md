---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f664efb92f83e20a5e7e737de65f3f8f0d450926c9fec4b26cc576525e91460
title: Tableau Server - SAML-service
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_process_saml-service.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b5d320f8f8ae2aeea43a94807469d2cfaef3d910e0d5f62189a9ae8721541ad
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - SAML-service

Voor Tableau Server-installaties waarvoor sitespecifieke SAML is ingeschakeld, wordt ook een SAML Service-instantie uitgevoerd op elk knooppunt dat met de toepassingsserver is geconfigureerd. Deze service wordt automatisch geconfigureerd wanneer de sitespecifieke SAML op de server is ingeschakeld.

- In versie 2023.1.x en hoger wordt de SAML-service op Tableau Server pas weergegeven als de SAML van de site is ingeschakeld.
- In versie 2022.3.x en lager wordt de SAML-service op Tableau Server als gestopt weergegeven, tenzij de SAML van de site is ingeschakeld.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het proces  SAML Service is niet zichtbaar op de statuspagina. Gebruik de TSM&nbsp;CLI om de status te bekijken. Zie <a href="https://help.tableau.com/current/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  SAML Service bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>samlservice</code>. Zie <a href="https://help.tableau.com/current/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Als dit proces mislukt, kunnen gebruikers zich niet meer aanmelden bij Tableau Server als het gebruikersverzoek naar een toepassingsserver op dit knooppunt wordt gerouteerd. Net als bij andere processen zou een knooppunt met de SAML-service automatisch binnen enkele seconden opnieuw worden opgestart.