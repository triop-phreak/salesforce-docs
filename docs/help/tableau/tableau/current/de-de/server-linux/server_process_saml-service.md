---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19e068ed1f7c08df4092eba4b28b2f602d3fafc62f2cf450456713685d4a9100
title: Tableau Server-SAML-Dienst
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd091d9635da5b8344e51eddf74bc0ed2969c6ef3573062e98b3a9d02e845e1a
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-SAML-Dienst

Bei Tableau Server-Installationen, für die standortspezifische SAML aktiviert ist, wird auf jedem mit Application Server konfigurierten Knoten eine SAML-Dienstinstanz ausgeführt. Dieser Dienst wird automatisch konfiguriert, wenn Site-spezifische SAML auf dem Server aktiviert wurde.

- Ab Version 2023.1.x wird der SAML-Dienst in Tableau Server erst angezeigt, wenn Site-SAML aktiviert ist.
- Bis Version 2022.3.x wird der SAML-Dienst in Tableau Server als gestoppt angezeigt, es sei denn, Site-SAML ist aktiviert.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des  SAML Service-Prozesses ist nicht auf der Seite "Status" sichtbar. Verwenden Sie CLI von TSM, um den Status anzuzeigen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  SAML Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Wenn dieser Vorgang in einen Fehlerstatus wechselt, können Benutzer sich nicht bei Tableau Server anmelden, wenn die Benutzeranforderung an einen Anwendungsserver auf diesem Knoten weitergeleitet wird. Wie andere Prozesse, sollte, wenn ein Knoten mit dem SAML-Service fehlschlägt, der fehlgeschlagene Prozess innerhalb von Sekunden automatisch neu gestartet werden.