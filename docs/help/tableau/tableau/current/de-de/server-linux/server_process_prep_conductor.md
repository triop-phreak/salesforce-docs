---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb951d30196455c6af093dfd0b6d658fc17a2c5327ac95e784a8293644caf1d4
title: Tableau Prep Conductor
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_prep_conductor.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_prep_conductor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da3a8e36f83e90f3508c1f9ab0e4f9568fab799567e347f07a33499781c482c2
description: Understand the Tableau Prep Conductor process that runs flows.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Prep Conductor

Der Tableau Prep Conductor-Prozess führt Schemas und Prozesse für die Aufnahme nach Datenkatalog aus. Er nutzt die Planungs- und Trackingfunktion von Tableau Server, damit Sie Schemata automatisieren können, um die Schema-Ausgabe zu aktualisieren. Ab 2020.4 wird Datenmanagement nur noch benötigt, um Datenflüsse für die Ausführung in Tableau Server zu planen. Weitere Informationen finden Sie unter [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/de-de/prep_publishserver_overview.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Conductor</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status desTableau Prep Conductor-Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den Tableau Prep Conductor-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>flowprocessor</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Tableau Prep Conductor verwendet zum Ausführen von Schemata die folgenden Komponenten:

- **Hintergrundprozesskomponente:** Tableau Prep Conductor verwendet die Hintergrundprozesskomponenten zum Ausführen von Schemata. "Hintergrundprozesskomponenten" ist ein einzelner Thread, sodass jede Instanz der Hintergrundprozesskomponenten auf einem Knoten jeweils ein Schema ausführen kann. Wenn Sie einem Knoten weitere Hintergrundprozesskomponenten hinzufügen, können Sie die Anzahl der Schemata erhöhen, die parallel auf diesem Knoten ausgeführt werden können. Die Hintergrundprozesskomponenten können bis zur Hälfte die physikalischen Kerne des Knotens sein.
- **Connectors:** Prep Conductor verwendet die unterstützten Tableau-Datenconnectors, um eine Verbindung mit Daten herzustellen. Eine Liste der unterstützten Connectors finden Sie unter [Unterstützte Connectors.](https://www.tableau.com/de-de/products/techspecs)
- **Daten-Engine**: Alle Änderungen von Daten oder Veränderungsschritten in Ihrem Schema, die nicht an die zugrunde liegende Datenquelle übertragen werden können, werden mit dem Daten-Engine-Prozess verarbeitet. Der SQL-Server unterstützt beispielsweise keine systemeigenen Ausdrücke. Beim Herstellen einer Verbindung mit dem SQL-Server können Sie mit Tableau Prep reguläre Ausdrucksberechnungen schreiben. Tableau Prep Conductor verwendet die Daten-Engine, um die Daten vorübergehend zu laden und dann den regulären Ausdruck durchzuführen.

## Leistung und Skalierung von Empfehlungen

- **Isolieren von Schemata in einem separaten Knoten:** Durch die Ausführung von Tableau Prep Conductor auf einem separaten Knoten werden Schema-Aufträge von anderen Tableau Prep-Arbeitsaufträgen isoliert. Dies wird dringend empfohlen, da Prep-Schemata CPU- und RAM-intensiv sind.
- **Schema-Zeitpläne** verwalten: Sie können die Ausführung der Schemata steuern, indem Sie Schema-Zeitpläne erstellen. Mit diesen Zeitplänen können Sie bestimmen, wann Schemata ausgeführt werden, wie oft sie ausgeführt werden, welche Priorität diese Planung hat und ob Elemente in diesem Zeitplan seriell oder parallel ausgeführt werden sollen.
- **Ressourcen** hinzufügen: Bei der Skalierung der Tableau Prep Conductor-Umgebung wird empfohlen, bis zu acht physische Kerne pro Knoten mit maximal jeweils vier Hintergrundprozesskomponenten zu skalieren. Wenn Sie mehr Ressourcen benötigen, empfehlen wir, Ihrer Serverumgebung weitere Knoten hinzuzufügen.

Sie können die Benutzeraktivität und die Leistung von Schemata mithilfe der Verwaltungsansichten überwachen. Weitere Informationen finden Sie unter [Überwachen des Schemazustands und der Schemaleistung](https://help.tableau.com/current/server-linux/de-de/prep_conductor_monitor_flow.htm).

## Topologie und Konfiguration

Standardmäßig wird Tableau Prep Conductor automatisch auf einem Knoten aktiviert, auf dem Hintergrundprozesskomponenten aktiviert sind. Wenn die Knotenrolle auf das Ausschließen von Schemata festgelegt ist, ist Tableau Prep Conductor nicht auf diesem Knoten installiert. Weitere Informationen finden Sie unter [Workload-Management durch Knotenrollen](https://help.tableau.com/current/server-linux/de-de/server_node_roles.htm).

Es wird empfohlen, Tableau Prep Conductor auf einem speziellen Knoten zu aktivieren, um Schemata auszuführen. Weitere Informationen erhalten Sie unter folgenden Themen:

- Für neue Tableau Server Installationen siehe [Schritt 1 (Neuinstallation): Installieren von Tableau Server mit Tableau Prep Conductor](https://help.tableau.com/current/server-linux/de-de/prep_conductor_new_install.htm).
- Um Tableau Prep Conductor auf einer bestehenden Installation von Tableau Server zu aktivieren, siehe [Schritt 1 (Vorhandene Installation): Aktivieren von Tableau Prep Conductor](https://help.tableau.com/current/server-linux/de-de/prep_conductor_add_to_existing_install.htm).