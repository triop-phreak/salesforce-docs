---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cd9e4d5454aa084514d8c34c5f8e2c3ce15506cc651faeb4fa2547c7c11c63e
title: Planen Ihrer Data Connect-Bereitstellung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/de-de/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 190feea435b7378de3e82e38ea93ccf2f22d32401377f64cb434ffb4dc9e04a2
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Planen Ihrer Data Connect-Bereitstellung

Ab September 2025 ist Tableau Data Connect nicht mehr für neue Bereitstellungen verfügbar. Wir empfehlen Bestandskunden, ihre Data Connect-Bereitstellung zu [Private Connect](https://help.tableau.com/current/online/de-de/private_connect_migrate_from_bridge.htm) oder [Tableau Bridge](https://help.tableau.com/current/online/de-de/data_fresh_sync_section.htm) zu migrieren. Data Connect wird in Zukunft eingestellt.

Data Connect ist ein kostenpflichtiger Subscription-Dienst, der Tableau Cloud Enterprise- und Tableau+-Kunden zur Verfügung steht. Nachdem Sie Data Connect erworben haben, wird der Site-Administrator in der Lage sein, den Dienst auf der Einstellungsseite von Tableau Cloud zu konfigurieren.

### Infrastrukturspezifikationen

- **Berechnen**: Ein Standort zum Hosten von Data Connect. Dies kann eine Bare-Metal- oder VM-Instanz sein und sich in einem privaten Netzwerk oder in der Cloud befinden.
- **Betriebssystem (OS)**: Eine aktuelle und gepatchte Installation einer unterstützten Linux-Distribution.
- **Speicher**: Zugewiesener Speicherplatz zum Hosten des Betriebssystems, von Data Connect und den beim Aktualisieren erstellten Extrakten.
- **Netzwerk**: Der Computer muss eine Verbindung zu Ihrer Datenquelle und zwei Standorten im öffentlichen Internet herstellen können.

### Knotenspezifikationen

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>Anzahl der Knoten</td><td><p>Minimum für die Arbeitslast in einer Produktionsumgebung: 3&nbsp;Knoten pro Netzwerk</p><p>Minimum für die Arbeitslast in einer Entwicklungs-/Testumgebung: 1&nbsp;Knoten pro Netzwerk</p></td></tr><tr><td>vCPU</td><td>Minimum: 8 vCPU<br>Empfohlen: 16 vCPU oder mehr</td></tr><tr><td>Arbeitsspeicher</td><td>Minimum: 16 GB<br>Empfohlen: 64 GB oder mehr</td></tr><tr><td>Root-Volume</td><td><p>Minimum: 100&nbsp;GB</p><p>Empfohlen: 200&nbsp;GB</p></td></tr><tr><td>Variables Volumen</td><td><p>Minimum: 100&nbsp;GB</p><p>Empfohlen: 200&nbsp;GB</p></td></tr><tr><td><p>Speicher (zwei Festplatten)</p><p><b>Wichtig</b>: Die sekundäre Festplatte muss roh und unformatiert sein.</p></td><td><p>Root-Datenträger <br>Minimum: 200 GB Festplattenspeicher <br>Empfohlen: Mehr als 300 GB</p><p>Sekundäre Festplatte<br>Minimum: 200 GB<br>Empfohlen: Mehr als 500 GB</p></td></tr><tr><td>Berechtigung</td><td>Root-Zugriff auf den Host</td></tr></tbody></table>

### Linux-Betriebssystem

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Unterstützte Distributionen</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### Netzwerkspezifikationen

Weitere Informationen zu Data Connect-Komponentenbeziehungen finden Sie unter [Architektur](https://help.tableau.com/current/online/de-de/data_connect_about_overview.htm#Architec).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Proxy-Filterung</td><td>Siehe <a href="https://help.tableau.com/current/online/de-de/to_bridge_security.htm">Optionale Forward-Proxy-Filterung</a>.</td></tr><tr><td>Bidirektionale Kommunikation mit Tableau Cloud auf Port&nbsp;443 (Anwendungsebene)</td><td rowspan="2">Der IP-Adressbereich ist für jeden Tableau Cloud-Pod eindeutig. Wie Sie Ihren IP-Adressbereich ermitteln, erfahren Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/publish_tableau_online_ip_authorization.htm" target="_blank">Autorisieren des Zugriffs auf Cloud-Daten, die in Tableau Cloud veröffentlicht sind</a>.</td></tr><tr><td>Ausgehende Anfragen zur Zertifizierungsvalidierung auf Port&nbsp;80 (Anwendungsebene)</td></tr><tr><td>Ausgehende TLS-Clientauthentifizierung auf Port 443 mit gegenseitiger TLS-Authentifizierung <br>(Orchestrierungsebene)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>Ausgehende Auflistung vollqualifizierter Domänennamen (FQDN)<br>(Orchestrierungsebene)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>Steuerung.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>konsole.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>Internes Netzwerk</p></td><td><p>Die Clusterknoten benötigen denselben Netzwerkzugriff auf die Datenquelle, der auch für <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> erforderlich ist.</p></td></tr><tr><td><p>Netzwerkregeln für eingehenden Datenverkehr</p><p>Um zwischen den Knoten in Ihrer Umgebung eine Kommunikation zu ermöglichen, konfigurieren Sie Netzwerkregeln auf den Knoten für diese Ports.<br></p></td><td><p>Portbereiche:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379–2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000-32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>Tableau Cloud-Berechtigungen</td><td>Site-Admin-Rolle und die Anmeldeinformationen für den Zugriff auf die Datenquelle.</td></tr><tr><td>Datenquelle</td><td>Eine Authentifizierungsmethode für die Datenquelle, die derzeit von Data Connect unterstützt wird und auf die vom Cluster aus über das Netzwerk zugegriffen werden kann.</td></tr></tbody></table>

### Datenbankzugriff

Bridge verwendet Tableau-Connectoren zum Herstellen einer Verbindung mit verschiedenen Datenbanken, um die Aktualität der Daten zu gewährleisten. Einige dieser Connectoren benötigen Treiber für die Kommunikation mit den Datenbanken. Für Treiber für Connectoren, die von Data Connect unterstützt werden, wechseln Sie auf die Seite [Treiber herunterladen](http://www.tableau.com/de-de/support/drivers) und filtern Sie nach „Linux“. Data Connect unterstützt nur Linux-Treiber. Achten Sie darauf, dass Sie den für die einzelnen Datenbanken aufgeführten Anweisungen folgen.

### Datenbankauthentifizierung

Die zugrunde liegenden Daten, zu denen eine Datenquelle, ein Prep Conductor-Schema oder eine virtuelle Verbindung eine Verbindung herstellt, erfordern oftmals eine Authentifizierung. Wenn eine Authentifizierung erforderlich ist, kann der Veröffentlicher oder Eigentümer konfigurieren, wie die Datenbankanmeldeinformationen abgerufen werden.

#### Datenquellen

Die Konfigurationsoptionen für Authentifizierung für Datenquellen lauten wie folgt: _Benutzer auffordern_ oder _Eingebettetes Kennwort_.

- Wenn die Datenquelle so eingestellt ist, dass Benutzer zur Eingabe aufgefordert werden, werden die Datenbankanmeldeinformationen nicht mit der Verbindung gespeichert. Das bedeutet, dass Benutzer, die die Datenquelle (oder die Arbeitsmappe, die die Datenquelle verwendet) öffnet, ihre eigenen Datenbankanmeldeinformationen eingeben müssen, um auf die Daten zugreifen zu können.
- Wenn eine Datenquelle mit dem eingebetteten Kennwort eingerichtet ist, werden Datenbankanmeldeinformationen mit der Verbindung gespeichert und von jedem Benutzer verwendet, der auf die Datenquelle zugreift (oder der die Datenquelle aktualisiert).

Weitere Informationen finden Sie unter [Einrichten von Anmeldeinformationen für den Zugriff auf Ihre veröffentlichten Daten](https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm).

#### Tableau Prep Conductor und virtuelle Verbindungen

Datenbankanmeldeinformationen werden in einem Prep-Schema oder einer virtuellen Verbindung gespeichert. Bei Prep-Schemas werden die Anmeldeinformationen verwendet, wenn ein Prep Conductor-Schema ausgeführt wird. Bei virtuellen Verbindungen werden diese Anmeldeinformationen von jedem beliebigen Benutzer verwendet, der auf die virtuelle Verbindung zugreift.

Weitere Informationen zur Verwaltung von Anmeldeinformationen für Datenquellen finden Sie unter [Data Connect-Sicherheit](https://help.tableau.com/current/online/de-de/data_connect_security.htm).

## Kapazitätsplanung

Administratoren stehen verschiedene Tools zur Verfügung, um die Kapazität ihrer Arbeitslasten in Data Connect zu verwalten.

![Zu den Komponenten des Data Connect-Dienstes gehören private Netzwerke, Pools, Cluster und Knoten.](/tableau/current/de-de/online/de-de/Img/data_connect_object_relationship.png)

### Clusterverwaltung

Data Connect-Cluster sind ein Cluster von Knoten, die auf Daten innerhalb eines angegebenen privaten Netzwerks zugreifen. Diese Knoten können auf alle Datenbanken innerhalb ihres Netzwerks zugreifen, die für einen Zugriff konfiguriert wurden. Alle Bridge-Clients auf allen Knoten dieses Clusters können Arbeitslasten für alle Sites verarbeiten, die Zugriff auf den Cluster haben. Um die Kapazität eines Clusters zu erhöhen, können Sie dem Cluster Knoten hinzufügen, um den Durchsatz zu erhöhen, oder die Größe des Computers (CPU, Speicher usw.) erhöhen.

### Lastenausgleich mit Pools

Jeder Cluster verwendet einen Pool, um den Datenverkehr auf alle Bridge-Clients in dem Cluster zu verteilen. Durch das Vorhandensein mehrerer Knoten in jedem Cluster wird sichergestellt, dass Ihnen mehrere Bridge-Clients zur Verfügung stehen, um den mit dem Pool verbundenen Datenverkehr abzuwickeln. Für jede einem Pool hinzugefügte Domäne wird die Arbeitslast des gesamten Datenverkehrs zu dieser Domäne über den ganzen Cluster hinweg ausgeglichen. Domänen können maximal einem Pool auf einer Site hinzugefügt werden. Dieses Design stellt sicher, dass der Datenverkehr entsprechend weitergeleitet wird.

### Site-Limits

Um allen Kunden in Tableau Cloud eine gute Erfahrung zu gewährleisten, werden für Aufträge, die von Data Connect erbracht werden, Site-Beschränkungen durchgesetzt. Es gelten die gleichen Limits wie für Tableau Bridge, da Data Connect Tableau Bridge in Ihrem Namen bereitstellt, um Datenbankabfragen zu verarbeiten. Weitere Informationen zu diesen Limits finden Sie unter [Bridge und Site-Kapazität](https://help.tableau.com/current/online/de-de/to_bridge_site_capacity.htm).

Für weitere Informationen zur Kapazitätsplanung laden Sie das folgende Whitepaper herunter: [Accessing Your Private Network Data with Tableau Cloud](https://www.tableau.com/de-de/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) (Zugreifen auf Ihre privaten Netzwerkdaten mit Tableau Cloud).