---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 281a9646d9ff87022f55e5c3798f8a22170363e59619cb3ad7bf7b48e2f3d7c4
title: Lizenzieren von Datenmanagement
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6522d664af11f91a76ed1202b6d49f77f1e958d1f7a4aaacbe510f2d55a6c4d
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Lizenzieren von Datenmanagement

**Wichtig:** Ab dem 16. September 2024 ist das Datenmanagement nicht mehr als unabhängige Add-on-Option verfügbar. Datenmanagement-Funktionen sind nur verfügbar, wenn Sie Datenmanagement zuvor erworben haben oder wenn Sie bestimmte Lizenzeditionen erwerben: Tableau Enterprise, Tableau Cloud+, Tableau+ Bundle (für Tableau Cloud verfügbar), oder Tableau Enterprise oder Tableau Server+ (für Tableau Server verfügbar).

Datenmanagement beinhaltet Tableau Catalog, Tableau Prep Conductor, virtuelle Verbindungen und Datenrichtlinien.Es ist in den folgenden Editionen enthalten.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Für weitere Informationen wenden Sie sich an Ihren Account Manager (oder rufen Sie die Seite mit den Tableau-[Preisen](https://www.tableau.com/de-de/pricing/teams-orgs) auf).

Datenmanagement kann nur in einer lizenzierten Tableau Server-Bereitstellung aktiviert werden.Eine Bereitstellung umfasst eine lizenzierte Tableau Server-Produktionsinstallation und lizenzierte Nicht-Produktionsinstallationen von Tableau Server, die die Produktionsinstallation unterstützen.Weitere Informationen zur Bereitstellung finden Sie in der [EULA-Dokumentation](http://www.tableau.com/legal/Documentation).

## Tableau Prep Conductor

Wenn Sie Enterprise- oder Server+-Lizenzen erwerben, müssen Sie Prep Conductor in Tableau Server aktivieren.Weitere Informationen finden Sie unter [Aktivieren und Konfigurieren von Tableau Prep Conductor für Tableau Server](https://help.tableau.com/current/server-linux/de-de/prep_conductor_config_server_overview.htm).

- Wenn Datenmanagement aktiv und aktiviert ist, können Sie Schemas in Tableau Server oder Tableau Cloud planen und überwachen.
- Wenn Datenmanagement entfernt oder deaktiviert wird oder wenn die Datenmanagement\-Lizenz abläuft, wird die Fähigkeit zum Planen von Schemas deaktiviert.
- Wenn Ihre Tableau Server- oder Tableau Cloud-Lizenz noch aktiv und gültig ist, können Sie die Schemas über die Tableau Server-REST API herunterladen.Für weitere Informationen, siehe [Ablaufmethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_flow.htm).

## Tableau Catalog

Nachdem Sie Enterprise- oder Server+-Lizenzen erworben haben, müssen Sie Catalog in Tableau Server aktivieren.Weitere Informationen finden Sie unter [Tableau Catalog aktivieren](https://help.tableau.com/current/server-linux/de-de/dm_catalog_enable.htm).

Wenn Datenmanagement aktiv und aktiviert ist, können Sie Tableau Catalog verwenden, um Daten aufzufinden, Datenbestände zu kuratieren, Folgeanalysen durchzuführen und die Verzweigung der in Tableau-Inhalten verwendeten Daten zu verfolgen.

Wenn Datenmanagement entfernt oder deaktiviert wird oder wenn die Lizenz abläuft, bleiben die Informationen auf dem Server erhalten.Die Tableau Catalog-spezifischen Informationen sind dann nur noch über die Tableau Metadaten-API zugänglich und erscheinen nicht mehr im Produkt.Die Schreib-APIs für alle neuen Tableau Catalog-Informationen (z. B. Tabellenbeschreibungen, Datenqualitätswarnungen, Spaltenbeschreibungen) sind deaktiviert.Sie können weiterhin Informationen über die Metadaten-API lesen, aber Berechtigungen für Tabellen und Datenbanken können jedoch nicht explizit im Produkt verwaltet werden.Weitere Informationen finden Sie unter [Metadaten-API](https://help.tableau.com/current/api/metadata_api/de-de/index.html).

## Virtuelle Verbindungen und Datenrichtlinien

Wenn Sie Enterprise- oder Server+-Lizenzen erwerben, werden virtuelle Verbindungen und Datenrichtlinien automatisch in Tableau Server aktiviert.

- Wenn Datenmanagement aktiv und aktiviert ist, können Sie virtuelle Verbindungen verwenden, um gemeinsam nutzbare Ressourcen zu erstellen, die einen zentralen Zugriffspunkt auf Daten bieten.Sie können auch Datenrichtlinien erstellen, mit denen Sie Daten für Benutzer mit zentraler Sicherheit auf Zeilenebene filtern können.
- Wenn Datenmanagement entfernt oder deaktiviert wird oder wenn die Lizenz abläuft, bleiben die Informationen auf dem Server erhalten, sind aber nicht mehr zugreifbar.
- Wenn Datenmanagement reaktiviert wird, werden die Informationen auf dem Server wiederhergestellt und sind wieder zugreifbar.

## So funktioniert die Datenmanagement\-Lizenzierung

Eine Tableau Server-Bereitstellung kann je nach der von Ihnen erworbenen Lizenz benutzer- oder Core-basiert sein.

### Benutzerbasiert

Mit einer benutzerdefinierten Lizenzmetrik können Sie Tableau Server auf einem oder mehreren Computern in einem Cluster bereitstellen.Jeder Benutzer, der auf Tableau Server zugreift, musst lizenziert sein.Administratoren fügen Benutzer hinzu und lizenzieren sie.Der erste Creator- oder Explorer-Lizenzschlüssel, den Sie dem Tableau Server hinzufügen, aktiviert diesen und wird von einem Serveradministrator verwendet.

Der Datenmanagement\-Lizenzschlüssel aktiviert die inkludierten Funktionen auf der Bereitstellungsebene, und diese Funktionen werden für alle Benutzer lizenziert, die bereits für Tableau Server lizenziert sind.

### Kernbasiert

Bei einer Core-basierten Lizenzmetrik ist die Anzahl der Benutzerkonten in Tableau Server nicht beschränkt.Stattdessen gibt die Lizenz die maximale Anzahl an Computerkernen an, auf denen Sie Tableau Server ausführen können.

**Hinweis**: Wenn Sie kernbasierte Lizenzierung erwerben und verwenden, müssen Sie sowohl den Datenmanagement\-Produktschlüssel als auch den Ressourcenkern-Produktschlüssel auf Ihre Tableau-Bereitstellung anwenden.Der erste Schlüssel ermöglicht die Ausführung von Schemas auf Tableau Server, obwohl der Tableau Prep Conductor und der zweite Schlüssel die zusätzlichen Kerne für die Tableau Prep Conductor-Knoten hinzugefügt haben.Alle Product Keys sind über das [Kundenportal](http://customer.tableau.com/) verfügbar.

Normalerweise sollte die Gesamtzahl der Kerne in allen Computern die Gesamtzahl, die die Tableau Server-Lizenz zulässt, nicht überschreiten.Wenn Sie den Datenmanagement\-Produktschlüssel in Ihrer Tableau Server-Bereitstellung aktivieren, beinhaltet dieser eine bestimmte Anzahl von Tableau Prep Conductor-Kernen.In diesem Szenario sollte die Gesamtanzahl der Kerne in allen Computern die von der Tableau Server-Lizenz und der Datenmanagement\-Lizenz zusammen zugelassene Gesamtanzahl nicht überschreiten.

In diesem Thema werden wir die Kerne, die über die Tableau Server-Lizenz lizenziert werden, als Tableau Server-Kerne bezeichnen und die Kerne, die über Datenmanagement lizenziert werden, als Tableau Prep Conductor-Kerne bezeichnen.

Nachfolgend sind einige Konzepte dazu aufgeführt, wie die Lizenzierung in einer Core-basierten Metrik angewendet wird:

- Ein Knoten kann nur von einem der folgenden Typen lizenziert werden: Tableau Server-Cores oder Tableau Prep Conductor-Cores.
- Die Tableau Prep Conductor-Cores werden auf jeden Knoten angewendet, der für die Ausführung von Tableau Prep Conductor vorgesehen ist, und wenn die Hintergrundprozesskomponente auf diesem Knoten so eingestellt ist, dass er nur Ablauf-Hintergrundaufträge ausführt.In diesem Fall darf die Gesamtzahl der Cores auf diesem Knoten die Anzahl der Cores, die die Datenmanagement\-Lizenz erlaubt, nicht überschreiten.Wenn dieser Knoten einen anderen lizenzierten Prozess als Tableau Prep Conductor, Hintergrundprozesskomponente und Data Engine aktiviert hat, dann benötigt und verwendet dieser Knoten eine Tableau Server-Core-Lizenz.
- Wie bereits erwähnt, beeinflusst die Hintergrundprozesskomponenten-Knotenrolle auch, welche Lizenz von einem Knoten verwendet wird.Wenn beispielsweise die Knotenrolle für die Hintergrundkomponente so eingestellt ist, dass sie Aufträge aller Art ausführt (dies ist der Standard), wird dieser Knoten über die Tableau Server-Cores lizenziert.Für weitere Informationen zu Knotenrollen, siehe [Knotenrollen in Tableau Server](https://help.tableau.com/current/server/de-de/server_node_roles.htm).
    
    In der folgenden Tabelle und dem Entscheidungsschema erfahren Sie, wie ein Knoten lizenziert wird:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Wenn ein Knoten ...</b></td><td><b>den Core auf dem Knoten hat, der zu ... gezählt wird</b></td><td><b>der Knoten ist lizenziert mit ...</b></td></tr><tr><td><p>einer der folgenden Prozesse aktiviert :</p><ul><li>Anwendungsserver</li><li>Hintergrundprozesskomponente (Knotenrolle ist so eingestellt, dass alle Aufträge ausgeführt werden)</li><li>Dateispeicher</li><li>Datenserver</li><li>VizQL Server</li></ul></td><td>Gesamtzahl der Tableau Server-Cores.</td><td>Tableau Server-Cores.</td></tr><tr><td><p>nur die folgenden Prozesse aktiviert:</p><ul><li>Tableau&nbsp;Prep&nbsp;Conductor</li><li>Hintergrundprozesskomponente (Knotenrolle ist so eingestellt, dass nur Abläufe ausgeführt werden)</li><li>Daten-Engine</li></ul></td><td><p>Gesamtzahl der Tableau Prep-Cores, die über <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span> erworben werden.</p><p class="note"><b>Hinweis:</b> Wenn keine Tableau Prep Conductor-Cores, aber Tableau Server-Cores verfügbar sind, dann werden Tableau Server-Cores verwendet.</p></td><td><p>Tableau Prep-Cores, die in <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span> enthalten sind.</p><p class="note"><b>Hinweis:</b> Wenn keine Tableau Prep Conductor-Cores, aber Tableau Server-Cores verfügbar sind, dann werden Tableau Server-Cores verwendet.</p></td></tr></tbody></table>

![Lizenzentscheidungsschema](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_licensing_flow_chart.png)

Für weitere Informationen zu lizenzierten Prozessen, siehe [Tableau Server-Prozesse](https://help.tableau.com/current/server/de-de/processes.htm).

Für weitere Informationen zur Tableau Server-Lizenzierung, siehe [Tableau Server-Lizenzierung](https://help.tableau.com/current/server/de-de/license_server_overview.htm).