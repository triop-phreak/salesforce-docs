---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f60a80e31bf2cf8e2011a018148a9f9cfc1de61e38d74f8da0f841936cd769f9
title: Der Visualisierungsdatendienst von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 076ba171d374e18fbd7f860c8040c59d416195070f42e1ad2687db533354b2b1
description: Understand the Tableau Server VizData Service for published data sources.
---
[Zum Hauptinhalt springen](#main-content)

# Der Visualisierungsdatendienst von Tableau Server

Der Visualisierungsdatendienst (vizdataservice) ist der neue Dienst, der die Verbindungen zu veröffentlichten Datenquellen in Tableau Server verwaltet. Arbeitsmappen-Abfragen an die veröffentlichten Datenquellen auf dem Tableau Server werden vom Visualisierungsdatendienst verarbeitet. Prep-Schema- und Data Catalog-Abfragen werden vom Datenserver verarbeitet.

Um eine hohe Verfügbarkeit des Visualisierungsdatendienstes sicherzustellen, konfigurieren Sie einen oder mehrere Visualisierungsdatendienst-Prozesse auf mehreren Knoten im Tableau Server-Cluster.

**Hinweis:** Ab 2024.2.3 ist für eine Installation von Tableau Server mindestens eine Instanz des Visualisierungsdatendienstes erforderlich.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des VizData Service-Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  VizData Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein Visualisierungsdatendienst-Prozess ausfällt? Anfragen an die veröffentlichten Datenquellen, die von dieser Instanz verarbeitet werden, schlagen fehl (Arbeitsmappenansicht kann nicht gerendert werden), nachfolgende Anfragen werden jedoch an andere laufende Visualisierungsdatendienst-Instanzen weitergeleitet. Vorausgesetzt, dass der Knoten, auf dem sich der fehlgeschlagene Visualisierungsdatendienst befindet, noch läuft, sollte der fehlgeschlagene Prozess von Tableau Server automatisch neu gestartet werden.

Das Protokoll `control_vizdataservice_node*.log` enthält Informationen über die Dienste, die gestartet und aktiviert werden.

Das Protokoll `vizdataservice_node*.log` enthält die Fehler oder Probleme, die aufgetreten sind.

Der Visualisierungsdatendienst ersetzt einen Teil des Client-Datenverkehrs vom Datenserver zum Visualisierungsdatendienst, wenn Clients eine Verbindung zu den veröffentlichten Datenquellen auf dem Tableau Server herstellen und Abfragen vornehmen. Wenn der Visualisierungsdatendienst-Prozess fehlschlägt, schlagen auch die über den Visualisierungsdatendienst ausgeführten Abfragen fehl. Die Arbeitsmappen sind dann nicht mehr in der Lage, eine Verbindung zu den veröffentlichten Datenquellen herstellen und diese abzufragen.

### Empfehlungen

Es wird empfohlen, eine Instanz des Visualisierungsdatendienstes auf einem Knoten mit denselben Instanzen wie Datenserver zu konfigurieren und beide Dienste auf einem Knoten zu aktivieren, um Verbindungen zum Veröffentlichen von Datenquellen in Tableau Server für verschiedene Clients bereitzustellen und zu verwalten.

Es wird empfohlen, eine Instanz des Visualisierungsdatendienstes auf jedem der Knoten zu konfigurieren, auf denen Sie den Datenserver bereitstellen. Der Visualisierungsdatendienst wird Verbindungen zu veröffentlichten Datenquellen in Tableau Server bereitstellen und verwalten. Das Hinzufügen zusätzlicher Instanzen des Visualisierungsdatendienstes auf anderen Knoten ermöglicht eine Duplizierung von Prozessen und reduziert die Wahrscheinlichkeit, dass Arbeitsmappen aufgrund von Problemen mit Visualisierungsdatendienst-Knoten ausfallen.

Letztendlich wird der Visualisierungsdatendienst den Datenserver in Bezug auf die Verbindung zu der veröffentlichten Datenquelle auf dem Tableau Server ersetzen. In der Zwischenzeit wird der Dienst aus Gründen der Abwärtskompatibilität noch mit dem Datenserverdienst koexistieren.