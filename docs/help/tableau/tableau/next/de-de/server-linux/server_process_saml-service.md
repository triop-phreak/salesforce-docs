---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5afee40e23101bb618258740623d05d9af0ae44e9f8f1e519b6578ea36e83b1
title: Tableau Server-SAML-Dienst
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d45159a155e1ffbc51d3fd3c42894999ee61b0c8c1cfa55c359936147ba370b
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-SAML-Dienst

Bei Tableau Server-Installationen, für die standortspezifische SAML aktiviert ist, wird auf jedem mit Application Server konfigurierten Knoten eine SAML-Dienstinstanz ausgeführt. Dieser Dienst wird automatisch konfiguriert, wenn Site-spezifische SAML auf dem Server aktiviert wurde.

- Ab Version 2023.1.x wird der SAML-Dienst in Tableau Server erst angezeigt, wenn Site-SAML aktiviert ist.
- Bis Version 2022.3.x wird der SAML-Dienst in Tableau Server als gestoppt angezeigt, es sei denn, Site-SAML ist aktiviert.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des  SAML Service-Prozesses ist nicht auf der Seite "Status" sichtbar. Verwenden Sie CLI von TSM, um den Status anzuzeigen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  SAML Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Wenn dieser Vorgang in einen Fehlerstatus wechselt, können Benutzer sich nicht bei Tableau Server anmelden, wenn die Benutzeranforderung an einen Anwendungsserver auf diesem Knoten weitergeleitet wird. Wie andere Prozesse, sollte, wenn ein Knoten mit dem SAML-Service fehlschlägt, der fehlgeschlagene Prozess innerhalb von Sekunden automatisch neu gestartet werden.