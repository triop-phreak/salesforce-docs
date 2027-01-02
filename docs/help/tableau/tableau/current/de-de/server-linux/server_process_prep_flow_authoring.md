---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 333b870545bfb00d43cca351e9902912df871e91d9855c70cf68534baac92da7
title: Tableau Prep Flow Authoring
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_prep_flow_authoring.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_prep_flow_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0a3f043a36ca37d36113d8a8c1206cf1a90e0bf43879301aa5648f7be60bc7b
description: Understand the Tableau Prep Flow Authoring process for web flow creation.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Prep Flow Authoring

Der Tableau Prep Flow Authoring-Prozess bietet die interaktive Prep Flow-Erfahrung im Browser, mit der Benutzer Schemata in Tableau Server erstellen und mit ihnen interagieren können, um Daten zu bereinigen und vorzubereiten. Weitere Informationen finden Sie unter [Erstellen von und Interagieren mit Schemata im Internet](https://help.tableau.com/current/server-linux/de-de/web_author_flows.htm). Er wurde in Version 2020.4 hinzugefügt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Flow Authoring </p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status desTableau Prep Flow Authoring-Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den Tableau Prep Flow Authoring-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>floweditor</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Tableau Prep Flow Authoring ist standardmäßig aktiviert. Der Prozess verwendet die folgenden Komponenten:

- **Tableau Prep Minerva Service**: Wird von Tableau Prep Flow Authoring zum Abfragen von Datenquellen verwendet. Standardmäßig wird er automatisch auf einem Knoten aktiviert, auf dem Tableau Prep Flow Authoring aktiviert ist.
- **Daten-Engine**: Die Daten-Engine erstellt Datenextrakte und verarbeitet Abfragen. Standardmäßig wird sie automatisch auf einem Knoten aktiviert, auf dem Tableau Prep Flow Authoring aktiviert ist.
- **Gateway**: Der Gateway-Prozess verarbeitet alle Anfragen an Tableau Server von Browsern, Tableau Desktop und anderen Clients. Standardmäßig wird sie automatisch auf einem Knoten aktiviert, auf dem Tableau Prep Flow Authoring aktiviert ist.

## Leistung und Skalierung von Empfehlungen

Tableau Prep Flow Authoring kann CPU- und RAM-intensiv sein. Es wird empfohlen, den Server zu überwachen und die Bereitstellung bei Bedarf anzupassen, indem Sie die Schemaerstellung auf einem separaten Knoten isolieren oder Serverressourcen hinzufügen.

### Isolieren der Schemaerstellung auf einem separaten Knoten

Durch die Ausführung von Tableau Prep Flow Authoring auf einem separaten Knoten werden Schemaerstellungs-Workflows von anderen Tableau-Workloads isoliert. Wenn Ihr Server durch viele Extraktaktualisierungen und Visualisierungsbearbeitungen und Anzeigen ausgelastet ist und diese Workloads nicht gestört werden sollen, wird empfohlen, Prep Flow Authoring auf einem eigenen Serverknoten zu isolieren. Dies bedeutet, dass die gesamte Schemabearbeitung an einen dedizierten Knoten geleitet wird. Weitere Informationen finden Sie unter [Konfigurieren von Knoten](https://help.tableau.com/current/server-linux/de-de/config_nodes.htm).

**Hinweis:** Prep-Webdokumenterstellung verwendet gemeinsam genutzte Dienste wie den Anwendungsserver (VizPortal), das PostgreSQL-Repository, den Cache-Server und Hyper. Wenn diese Dienste bereits ausgelastet sind, benötigen sie möglicherweise zusätzliche Ressourcen aufgrund der zusätzlichen Last von Prep-Webdokumenterstellung. Damit Prep Web Authoring funktioniert, muss der Cacheserver auf dem Knoten mit der niedrigsten Nummer ausgeführt werden, auf dem er eingerichtet ist. Wenn beispielsweise der Cacheserver auf den Knoten 2, 3 und 4 konfiguriert ist, auf Knoten 2 jedoch ausgefallen ist, funktioniert Prep Web Authoring nicht. Weitere Einzelheiten finden Sie unter [Cache-Server läuft nicht im Knoten mit der niedrigsten Nummer](https://help.salesforce.com/s/articleView?id=003962421&type=1) in der Wissensdatenbank.

Wenn Sie Tableau Server auf einem Cluster mit mehreren Knoten ausführen, können Sie einen oder mehrere Knoten für die Ausführung der Hintergrundprozesskomponente vorsehen. Mit der Hintergrundprozesskomponente können Sie Hintergrundworkloads wie Tableau Prep Conductor von all Ihren interaktiven Workloads wie Prep Flow Authoring und VizQL Server isolieren. Weitere Informationen finden Sie unter [Tableau Server- Hintergrunder-Prozess](https://help.tableau.com/current/server-linux/de-de/server_process_backgrounder.htm) und ​​[Workload-Management durch Knotenrollen](https://help.tableau.com/current/server-linux/de-de/server_node_roles.htm).

Für Kern- und benutzerbasierte Bereitstellungen wird dringend empfohlen, dass mindestens ein Knoten für Schemas reserviert wird, um die beste Leistung zu erzielen. Obwohl Sie Schemas auf jedem lizenzierten Serverkern ausführen können, sollten die zusätzlich erworbenen Ressourcenkerne nur Tableau Prep Conductor ausführen und keine Extraktaktualisierungen oder VizQL-Prozesse.

### Hinzufügen von Ressourcen

Wenn Sie mehr Ressourcen benötigen, können Sie Ihrer Serverumgebung weitere Knoten hinzuzufügen. Bei der Planung Ihrer Knoten können mehrere Faktoren Ihre Entscheidung darüber beeinflussen, wie viel zusätzliche Hardware Sie zuweisen müssen.

 Dies sind die wichtigsten Aspekte, die bei der Knotenplanung zu beachten sind:

- Die Anzahl gleichzeitiger Benutzer oder Sitzungen, die Sie während der Spitzenzeiten erwarten. Die Anzahl gleichzeitiger Sitzungen pro Benutzer kann mit der TSM-Option `maestro.sessionmanagement.maxConcurrentSessionPerUser` festgelegt werden. Weitere Informationen finden Sie unter [tsm configuration set-Optionen](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm).
- Die Anzahl Dateneingabeknoten, über die Ihre Schemata im Durchschnitt verfügen, und die enthaltene Datenmenge. Die maximale Zeilenstichprobengrenze kann mithilfe der TSM-Option `maestro.app_settings.sampling_max_row_limit` festgelegt werden. Weitere Informationen finden Sie unter [tsm configuration set-Optionen](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm).
- Die Komplexität der zu erstellenden Schemata und die Anzahl Knoten. Knotentypen wie Verknüpfungen, Vereinigungen, Aggregate und Pivotierungen erfordern im Allgemeinen mehr Ressourcen.

### Lizenzieren zusätzlicher Angebote

Zum Konfigurieren von Knoten sind zusätzliche Lizenzen für Datenmanagement und Advanced Management erforderlich.

<table style="width: 100%;"><colgroup><col style="width: 206px;"><col></colgroup><thead><tr><th>ANGEBOT</th><th>Ermöglicht Folgendes:</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.DM_sku variable">Datenmanagement</span></td><td><p>Konfigurieren Sie einen Knoten so, dass nur Schemas ausgeführt werden, oder konfigurieren Sie einen Knoten so, dass alle Aufträge außer Schemas ausgeführt werden. Tableau Prep Conductor muss auf dem Knoten ausgeführt werden.</p><p>Die <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>-Lizenz beinhaltet Tableau Prep Conductor, mit dem Sie Schemas planen und verfolgen können. Die Lizenz ist für eine einzelne Tableau Server-Bereitstellung vorgesehen, die rollenbasiert oder kernbasiert sein kann.</p><p>Als Creator ist <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span> nicht erforderlich, um Schemata direkt auf Ihrem Server zu erstellen und zu bearbeiten.</p></td></tr><tr><td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Konfigurieren Sie, wo die verschiedenen Arten von Workloads durch Knotenregeln verarbeitet werden. Sie können beispielsweise Schemas auf einem Knoten und Abonnements und Warnungen auf einem anderen Knoten ausführen.</td></tr></tbody></table>

## Topologie und Konfiguration

Um Tableau Prep Flow Authoring hochverfügbar zu machen, konfigurieren Sie beim Aktivieren zwei Instanzen von Tableau Prep Flow Authoring auf Knoten.

Es folgt ein Beispiel für eine Konfiguration mit zwei Knoten:

![Beispiel für eine Konfiguration mit zwei Knoten](/tableau/current/de-de/server-linux/de-de/Img/prep_flow_authoring_config2.png)

Hier ist ein Beispiel für die Statusseite für eine Konfiguration mit zwei Knoten:

![Beispiel für einen Status für eine Konfiguration mit zwei Knoten](/tableau/current/de-de/server-linux/de-de/Img/prep_flow_authoring_status2.png)

Es folgt ein Beispiel für eine Konfiguration mit vier Knoten:

![Beispiel für eine Konfiguration mit zwei Knoten](/tableau/current/de-de/server-linux/de-de/Img/prep_flow_authoring_config4.png)

Hier ist ein Beispiel für die Statusseite für eine Konfiguration mit vier Knoten:

![Beispiel für einen Status für eine Konfiguration mit zwei Knoten](/tableau/current/de-de/server-linux/de-de/Img/prep_flow_authoring_status4.png)