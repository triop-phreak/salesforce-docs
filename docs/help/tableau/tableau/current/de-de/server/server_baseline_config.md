---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3d930d1557beef5bba9f45698f680040af89727b6327385bf54ca13efc87108
title: Empfohlene Basiskonfigurationen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_baseline_config.md
canonical_url: https://help.tableau.com/current/server/de-de/server_baseline_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 626d78e445367b7e71dfb4c4174f46bf22b7e74c76066b0984495aa0950ac5d4
description: Understand recommended baseline configurations for Tableau Server deployments.
---
[Zum Hauptinhalt springen](#main-content)

# Empfohlene Basiskonfigurationen

Um die Topologie (Anzahl der Knoten, Anzahl der Tableau Server-Prozesse) Ihrer Tableau Server\-Bereitstellung zu bestimmen, müssen Sie diese Variablen berücksichtigen: Ihre Umgebung, die Datenquellen und das Management, um den Zugriff auf die Selfservice-Datenzugriff bereitzustellen, die Arbeitslast und die Nutzung. Möglicherweise haben Sie jedoch nicht genügend Informationen über diese Variablen, wenn Sie Tableau Server zum ersten Mal einsetzen. Auf dieser Themenseite werden die drei Basisarchitekturen beschrieben, die als Startpunkte für Ihre Tableau-Server-Installationen verwendet werden können.

## Validierung Ihres Serverbereitstellungsplans

Bevor Sie die Installation einer neuen Tableau Server-Bereitstellung in Ihrem Unternehmen angehen, müssen Sie sorgfältig abwägen, welche Optionen Sie haben. Für die meisten Unternehmen wird Tableau Cloud als Analytiklösung zuverlässiger, leistungsfähiger und kostengünstiger als eine lokal betriebene Bereitstellung von Tableau Server sein. Informationen über die Brauchbarkeit von Tableau Cloud für Ihr Unternehmen finden Sie in dem Blogbeitrag [Should I move my analytics to the cloud?](https://www.tableau.com/de-de/blog/should-i-move-my-analytics-cloud) (Sollten wir unsere Analytik in die Cloud verlegen?).

Sie nutzen bereits Tableau Server und möchten zu Tableau Cloud migrieren? Dann lesen Sie das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm).

## Hardwareempfehlungen für Produktionsinstallationen

Die folgenden Hardwareempfehlungen für produktive Tableau Server-Installationen basieren auf der Hardware, die das Tableau-Team zum Testen der Skalierbarkeit von Tableau Server verwendet. Wir empfehlen Ihnen, diese Empfehlungen als Startpunkte für Ihre Produktionsbereitstellungen zu verwenden. Für Proof-of-Concept-Bereitstellungen (PoC) empfehlen wir die Verwendung von Tableau Cloud. Weitere Informationen finden Sie unter [Hardware-Mindestanforderungen für die Installation](https://help.tableau.com/current/server/de-de/server_hardware_min.htm#MinReq).

<table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Installationstyp</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Prozessor</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Freier Festplattenspeicher</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Einzelknoten</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64-Bit (x86_64 Chipsets)</li><li>Muss SSE4.2- und POPCNT-Anweisungssätze unterstützen</li><li>ARM-basierte Prozessoren werden nicht unterstützt</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8&nbsp;Kerne (16&nbsp;vCPUs), 2,0&nbsp;GHz (oder besser)</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Version 2022.3 und höher:</p><ul><li>128 GB</li></ul><p>Version 2021.4.0 bis Version 2022.1.x:</p><ul><li>64 GB</li></ul><p>Version 2021.3.x und früher:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>500 GB – 1 TB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Wenn Sie Tableau Prep Conductor zu Ihrer Tableau Server-Installation hinzufügen, empfehlen wir Ihnen, einen zweiten Knoten hinzuzufügen und diesen der Ausführung von Tableau Server Prep Conductor zu widmen. Dieser Knoten sollte mindestens 4&nbsp;Kerne (8&nbsp;vCPUs) und 16&nbsp;GB RAM aufweisen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Empfohlener Auslagerungsspeicher: Standardmäßige Windows-Auslagerungsdatei-Einstellung. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Mehrknoten- und Unternehmensbereitstellungen</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Technische Hilfe erhalten Sie direkt bei Tableau.</p><p>Knoten müssen die minimalen Empfehlungen erfüllen oder übertreffen, außer:</p><ul><li><p>Dedizierte Hintergrundprozesskomponenten-Knoten, auf denen bis zu zwei Instanzen der Hintergrundprozesskomponente ausgeführt werden, wofür 4&nbsp;Kerne akzeptabel sein dürften.</p></li><li><p>Spezieller Knoten für Tableau Prep Conductor: Mindestens 4&nbsp;Kerne (8&nbsp;vCPUs) und 16&nbsp;GB RAM.</p></li><li><p>Dedizierter Knoten für Independent Gateway: Mindestens 2&nbsp;Kerne (4&nbsp;vCPUs), 8&nbsp;GB&nbsp;RAM und 100&nbsp;GB freier Festplattenspeicher.</p></li></ul></td></tr></tbody></table>

**Hinweis:** Für Bereitstellungen mit virtuellen Computern empfiehlt Tableau eine dedizierte CPU-Affinität. Wenn Sie Tableau Server in einer virtuellen Umgebung ausführen, nutzen Sie die bewährten Methoden des VM-Hosts für die vCPU-Zuordnung in Bezug auf die Anzahl an physischen CPU-Core-Prozessoren auf dem VM-Host. Typischerweise sind 2 vCPUs = 1 physischer Kern für Tableau Server. Für AWS-Installationen entspricht die 4-Kern-Mindestanforderung beispielsweise 8 AWS vCPUs. Befolgen Sie die Best Practices des Anbieters Ihrer virtuellen Infrastruktur, um sicherzustellen, dass Tableau Server Zugriff auf die entsprechenden Rechen-, Speicher- und Datenressourcen hat. Wenn Sie Tableau Server in einer virtuellen Umgebung oder einer cloudbasierten Bereitstellung installieren, lesen Sie den Abschnitt [Virtuelle Computer und öffentliche Cloud-Bereitstellungen](#virtual_and_cloud) weiter unten in diesem Thema.

### Schätzen des Festplattenplatzes

Es gibt mehrere Faktoren, die sich auf den Speicherbedarf auswirken, einschließlich der Frage, ob Sie Extrakte, Schemata und die Anzahl der Arbeitsmappen auf dem Tableau Server veröffentlichen werden oder nicht. Weitere Informationen finden Sie unter [Festplattenspeicheranforderungen](https://help.tableau.com/current/server/de-de/requ_diskspace.htm).

## Basiskonfigurationen

- [Einzelserverinstallationen](#single_server)
- [Zwei-Knoten-Installation - Spezialisiert auf extraktreiche Umgebungen](#two_node_extract_heavy)
- [Zwei-Knoten-Installation - Spezialisiert auf Schemaumgebungen](#two-node_flow_heavy)
- [Hochverfügbarkeitsinstallationen (HA)](#ha)

### Einzelserverinstallationen

#### Empfehlungen

Für eine erste Bereitstellungen mit begrenzter Nutzung, die nicht unternehmenskritisch sind, empfehlen wir die Installation von Tableau Server auf einem einzelnen Computer. Einzelserverinstallationen können auch auf Installationen mit mehreren Knoten erweitert werden, wenn Ihre Arbeitslasten wachsen.

Hier sind einige Fälle, in denen eine Einzelserverinstallation nicht das Richtige für Sie sein könnte:

- Wenn Ihr System als unternehmenskritisch gilt und hochverfügbar sein muss. Bei der Hochverfügbarkeit geht es darum, die Ausfallzeiten des Systems zu minimieren. Erreicht wird dies durch die Beseitigung von Single Points of Failure und einen zuverlässigen Failover-Mechanismus. Tableau Server erfordert mindestens eine Konfiguration mit drei Knoten, um Redundanz zu gewährleisten und die Single Points of Failure zu beseitigen. Dies ist einer der Hauptgründe für den Wechsel zu einer Konfiguration mit mehreren Knoten.
- Wenn Sie viele aktive Benutzer und viele Extraktaktualisierungen haben, kann es vorkommen, dass die beiden Arten von Lasten um die gleichen Ressourcen auf dem Computer konkurrieren. In einem solchen Szenario ist eine Einzelserverkonfiguration möglicherweise nicht die richtige Option, da Sie möglicherweise zusätzliche spezialisierte Knoten benötigen, um die unterschiedlichen Arbeitslasten zu isolieren.

**Hinweis:** Aktive Benutzer repräsentieren die interaktiven, gleichzeitigen Anfragen an Tableau Server. Dazu gehören die Nutzung von Dashboards auf einem Laptop oder mobilen Gerät, die Webdokumenterstellung sowie die Verbindung zu und die Abfrage von veröffentlichten Datenquellen.

#### Serverkonfiguration

![Topologiediagramm für einen einzelnen Knoten von Tableau Server](/tableau/current/de-de/server/de-de/Img/baseline_config_onenode1.png)

- Eigenständiger Einzelserverknoten, bei dem alle Prozesse auf einem Computer installiert sind.
- Das Tableau Server-Installationsprogramm konfiguriert standardmäßig die Anzahl der Prozessinstanzen, die auf der Hardware des Computers basieren. Wir empfehlen Ihnen, die Standardkonfiguration als Startpunkt beizubehalten. Nachfolgend ist die Anzahl der Prozesse für einen Computer mit 8 Kernen aufgeführt:
    
    - VizQL Server: Auf 2 Instanzen festgelegt (Standardberechnung: Anzahl der physischen Kerne geteilt durch 4, bis zu einem Maximum von 4).
    - Hintergrundprozesskomponente, Cache-Server und Datenserver: Auf 2 Instanzen festgelegt.
    - Bei allen anderen Prozessen wird nur eine Instanz des Prozesses installiert, unabhängig von der Hardware.

**Hinweis:** Eine Instanz von Tableau Prep Conductor wird automatisch mit Backgrounder konfiguriert, wenn Sie den Data Management Product Key (Datenverwaltungs-Produktschlüssel) auf Ihrem Server aktiviert haben. Es wird jedoch empfohlen, dass Sie einen eigenen Knoten für Tableau Prep Conductor haben. Wenn Sie planen, Schemata auf Ihrem Tableau-Server zu haben, wird empfohlen, dass Sie zwei oder mehr Knoten verwenden und einen dieser Knoten so einrichten, dass dort nur Schemata ausgeführt werden. Die oben beschriebene Beispielkonfiguration beinhaltet keinen Tableau Prep Conductor, da es sich um einen Einzelknoten-Server handelt.

## Installationen mit mehreren Knoten

Das Ausführen von Tableau Server auf mehr als einem Computer wird als Installation mit mehreren Knoten oder Cluster bezeichnet. Es gibt verschiedene Gründe, aus denen eine Installation mit mehreren Knoten für Sie sinnvoll sein kann. Zum Beispiel kann es sein, dass Sie über extraktlastige Umgebungen verfügen. Das kann dazu führen, dass Sie einige Hardware-Ressourcen dem Prozess der Hintergrundprozesskomponente zuordnen müssen. Für Systeme mit Hochverfügbarkeitsanforderungen benötigen Sie eine Umgebung mit mehreren Knoten, die mindestens drei Knoten enthält.

### Zwei-Knoten-Installation - Spezialisiert auf extraktreiche Umgebungen

#### Empfehlungen

Beginnen Sie mit einer Konfiguration mit zwei Knoten, wenn die folgenden Bedingungen für Sie zutreffen:

- **Extraktlastige Umgebung:** Die meisten Ihrer Datenquellen sind Extrakte. Ihre Bereitstellung kann aufgrund von nur wenigen, äußert großen Extrakten dieser Kategorie genauso wie aufgrund von sehr vielen kleinen Extrakten zugeordnet werden.
- **Häufige Extraktaktualisierungen:** Das Aktualisieren eines Extrakts ist eine CPU-intensive Aufgabe. Bei Bereitstellungen, deren Extrakte häufig aktualisiert werden (z. B. mehrmals täglich während der Geschäftszeiten), ist es oft hilfreich, den Hintergrundprozess, durch den die Aktualisierungsaufgaben gehandhabt werden, mehr herauszustellen.

**Wichtig:** Konfigurationen mit zwei Knoten erfüllen nicht die Mindestanforderungen für Hochverfügbarkeit. Wenn Sie ein hochverfügbares System benötigen, finden Sie weitere Informationen unter [Hochverfügbarkeitsinstallationen (HA)](#ha).

#### Serverkonfiguration

![Topologiediagramm von Tableau Server mit zwei Knoten und isoliertem Hintergrundprozesskomponenten-Prozess auf dem zweiten Knoten](/tableau/current/de-de/server/de-de/Img/baseline_config_twonode_backgrounder_tsm1.png)

- Installieren Sie auf dem Ausgangsknoten alle Prozesse außer der Hintergrundprozesskomponente. Nachfolgend ist die Anzahl der Instanzen der Prozesse für einen Computer mit 8 Kernen aufgeführt:
    
    - VizQL Server: Auf 2 Instanzen festgelegt. (Standardberechnung: Anzahl der physischen Kerne geteilt durch 4, bis zu einem Maximum von 4.)
    - Cache-Server und Datenserver: Auf 2 Instanzen festgelegt. Eine Instanz von "Frag die Daten" (Ask Data) wird automatisch auf dem Knoten mit dem Datenserver konfiguriert.
    
    - Indizierungs- und Suchserver: Der Speicher des Indizierungs- und Suchservers kann zur Leistungssteigerung mit der TSM-Konfigurationsoption `indexandsearchserver.vmopts` konfiguriert werden. Weitere Informationen finden Sie unter [tsm configuration set-Optionen](https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm).
    - Bei allen anderen Prozessen wird nur eine Instanz des Prozesses installiert, unabhängig von der Hardware. Eine Instanz des Interactive Microservice Containers wird auf einem Knoten installiert, auf dem der Anwendungsserver aktiviert ist, und eine Instanz des Non-Interactive Microservice Containers wird auf einem Knoten installiert, auf dem die Hintergrundprozesskomponente aktiviert ist.
- Isolieren Sie die Hintergrundprozesskomponente auf dem zusätzlichen Knoten. Um die minimale Anzahl von Backgrounder-Prozessen zu berechnen, die auf diesem Knoten auszuführen sind, teilen Sie die Gesamtzahl der physischen Kerne des Computers durch 4. Dividieren Sie die Gesamtanzahl der physischen Computerkerne durch 2, um die maximale Anzahl zu bestimmen. In dem oben gezeigten Beispiel befinden sich beide Knoten auf Maschinen mit 8 physischen Kernen. Wenn Sie die Hintergrundprozesskomponente installieren, installiert Tableau Server automatisch eine Instanz der Daten-Engine.

**Hinweis:** Diese Konfiguration geht davon aus, dass Sie Tableau Prep Conductor auf Ihrem Tableau Server nicht aktiviert haben. Wenn Sie Tableau Prep Conductor zum Planen und Verwalten von Schemata verwenden und eine extraktreiche Umgebung haben oder Schemata mit starken Arbeitslasten benötigen, empfehlen wir Ihnen, mindestens 3 Knoten zu verwenden und die später in diesem Thema beschriebene 3-Knoten-Konfiguration zu verwenden.

Wenn Sie Daten über die Leistung und Nutzung überwachen und sammeln, können Sie die Anzahl der Instanzen für diese Prozesse optimieren und konfigurieren. So können Sie z. B. auf dem Knoten, der für die Ausführung der Hintergrundprozesskomponente vorgesehen ist, die Anzahl der Hintergrundprozesskomponenten zunächst auf das empfohlene Minimum (Gesamtzahl der Kerne geteilt durch vier) einstellen und die Anzahl der Hintergrundprozesskomponenten-Prozesse später erhöhen, wenn Sie dies für sinnvoll halten:

- Extraktaktualisierungen dauern lange
- Abonnements und Benachrichtigungen werden nicht rechtzeitig ausgeführt

Bei dedizierten Hintergrundprozess- oder Tableau Prep Conductor-Knoten müssen Sie je nach Arbeitslast und Systemressourcen möglicherweise die Anzahl der Hintergrundprozess- oder Tableau Prep Conductor-Instanzen erhöhen oder verringern. Das Ändern der Anzahl dieser Instanzen kann die Leistung der Knoten auf positive und negative Weise beeinflussen. Sie sind dafür verantwortlich, RAM- und CPU-Ressourcen sowie andere Aspekte von Tableau Server sorgfältig zu überwachen, um die beste Konfiguration für Ihre Umgebung und Arbeitslasten zu ermitteln. Die hier aufgeführten Empfehlungen sind Ausgangspunkte für den durchschnittlichen Anwendungsfall und sind möglicherweise nicht für Ihre speziellen Anforderungen geeignet. Wenn Sie weitere Unterstützung benötigen, wenden Sie sich an den [technischen Dienst von Tableau](https://www.tableau.com/de-de/resources/teams-organizations/professional-services).

Weitere Informationen zur Leistungsoptimierung finden Sie auf der Themenseite [Leistungsanpassung](https://help.tableau.com/current/server/de-de/perf_tuning.htm).

### Zwei-Knoten-Installation - Spezialisiert auf Schemaumgebungen

Beginnen Sie mit einer Zwei-Knoten-Konfiguration, wenn Sie planen, Schemata auf Ihrem Tableau-Server zu veröffentlichen, zu planen und zu verwalten.

**Wichtig:** Konfigurationen mit zwei Knoten erfüllen nicht die Mindestanforderungen für Hochverfügbarkeit. Wenn Sie ein hochverfügbares System benötigen, finden Sie weitere Informationen unter [Hochverfügbarkeitsinstallationen (HA)](#ha).

#### Serverkonfiguration

![Topologiediagramm von Tableau Server mit zwei Knoten und einem zweiten dedizierten Prep Conductor-Knoten. ](/tableau/current/de-de/server/de-de/Img/baseline_config_twonode_prepconductor1.png)

- Installieren Sie auf dem Einstiegsknoten alle Prozesse. Nachfolgend ist die Anzahl der Instanzen der Prozesse für einen Computer mit 8 Kernen aufgeführt:
    
    - VizQL Server: Auf 2 Instanzen festgelegt. (Standardberechnung: Anzahl der physischen Kerne geteilt durch 4, bis zu einem Maximum von 4.)
    - Cache-Server und Datenserver: Auf 2 Instanzen festgelegt. Eine Instanz von "Frag die Daten" (Ask Data) wird automatisch auf dem Knoten mit dem Datenserver konfiguriert.
    - Hintergrundprozesskomponente: minimal 2, maximal 4. Das obige Diagramm zeigt das Maximum für einen Knoten mit 8 Kernen. Tableau Prep Conductor wird automatisch an dem Knoten konfiguriert, an dem Sie die Hintergrundprozesskomponente installiert haben. Setzen Sie auf dem Einstiegsknoten die Knotenrolle „Hintergrundprozesskomponente“ so, dass alle Jobtypen einschließlich Schemata über die tsm-Konfiguration `tsm topology set-node-role` ausgeführt werden. Weitere Informationen finden Sie unter [tsm topology set-node-role](https://help.tableau.com/current/server/de-de/cli_topology_tsm.htm#TSMSetNodeRole).
    - Indizierungs- und Suchserver: Der Speicher des Indizierungs- und Suchservers kann zur Leistungssteigerung mit der TSM-Konfigurationsoption `indexandsearchserver.vmopts` konfiguriert werden. Weitere Informationen finden Sie unter [tsm configuration set-Optionen](https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm).
    - Bei allen anderen Prozessen wird nur eine Instanz des Prozesses installiert, unabhängig von der Hardware. Eine Instanz des Interactive Microservice Containers wird auf einem Knoten installiert, auf dem der Anwendungsserver aktiviert ist, und eine Instanz des Non-Interactive Microservice Containers wird auf einem Knoten installiert, auf dem die Hintergrundprozesskomponente aktiviert ist.
- Konfigurieren Sie auf dem zweiten Knoten die Hintergrundprozesskomponente und den Tableau Prep Conductor, um Schemata zu unterstützen.
    
    - Isolieren Sie die Hintergrundprozesskomponente auf dem zusätzlichen Knoten und konfigurieren Sie sie so, dass sie nur Schemata ausführt. Verwenden Sie die tsm-Befehl `tsm topology set-node-role`, um diese Einstellung zu konfigurieren. Weitere Informationen finden Sie unter [tsm topology set-node-role](https://help.tableau.com/current/server/de-de/cli_topology_tsm.htm#TSMSetNodeRole).

**Hinweis:** Wenn Sie sowohl eine extraktreiche Umgebung haben als auch Schemata mit anspruchsreichen Workflows auf Ihrem Server planen und verwalten, empfehlen wir Ihnen, die unten beschriebene 3-Knoten-Konfiguration zu verwenden.

### Hochverfügbarkeitsinstallationen (HA)

#### Empfehlungen

Eine hochverfügbare Installation von Tableau Server ist eine verteilte Installation, die für eine maximale Verfügbarkeit von Tableau Server ausgelegt ist. Hochverfügbarkeit bedeutet, dass das System mit minimalen Ausfallzeiten verfügbar ist. Um die Erstellung von Redundanz für HA-bezogene Elemente wie Repository, Dateiredundanz und Failover vorzunehmen, benötigen Sie **mindestens drei Knoten**. Die Toleranz für Ausfallzeiten variiert für jedes Unternehmen und hängt von den SLAs ab, die Sie in Ihrem Unternehmen festgelegt haben.

Hochverfügbarkeit wird durch die Beseitigung von Single Points of Failure, die Erkennung von Ausfällen sowie die Einrichtung eines zuverlässigen Failover-Systems erreicht. HA wird in Tableau Server hauptsächlich erreicht durch:

- Datei-Redundanz mit mehreren Datenspeicher/Daten-Engine-Instanzen.
- Aktiv/Passiv-Repository über zwei Knoten hinweg.
- Indizierungs- und Suchserver auf allen drei Knoten.
- Hinzufügen eines externen Lastenausgleichsmoduls, um sicherzustellen, dass Ihre Installation bei Gateway-Ausfällen stabil ist und dass Anfragen nur an funktionierende Gateway-Prozesse weitergeleitet werden.

#### Serverkonfiguration

Konfiguration mit drei Knoten:

![Grundlegende Hochverfügbarkeitstopologie mit drei Knoten für Tableau Server](/tableau/current/de-de/server/de-de/Img/baseline_config_ha_tsm1.png)

- Zum Erzeugen von Redundanz müssen Sie zusätzliche Knoten zu den Hostinstanzen des Repositorys und den Dateispeicher/Daten-Engine-Prozessen hinzufügen. Sie können Instanzen anderer Prozesse, einschließlich mehrerer Instanzen eines Prozesses auf einem Knoten, hinzufügen.
- Um Redundanz für die Art der Backgrounder-Jobs zu schaffen, lassen Sie einen der Knoten (Einstiegsknoten in diesem Beispiel) alle Arten von Jobs ausführen. Backgrounders führen standardmäßig alle Arten von Aufträgen aus. Stellen Sie auf einem der zusätzlichen Knoten den Backgrounder so ein, dass nur Schemata ausgeführt werden, und auf dem anderen zusätzlichen Knoten so, dass alle Jobs mit Ausnahme von Schemata ausgeführt werden.
- Das erfolgreiche Funktionieren von Tableau Server hängt von einem ordnungsgemäß funktionierenden Koordinationsdienst ab. Für Serverinstallationen von drei oder mehr Knoten empfehlen wir, zusätzliche Instanzen des Koordinationsdienstes hinzuzufügen, indem Sie ein neues Koordinationsdienst-Ensemble einsetzen. Dadurch sorgen Sie für Redundanz und eine höhere Verfügbarkeit, wenn eine Instanz des Koordinationsdienstes Probleme hat. Weitere Informationen finden Sie unter [Bereitstellen eines Koordinationsdienstensembles](https://help.tableau.com/current/server/de-de/distrib_ha_zk.htm).
- Der Speicher des Indizierungs- und Suchservers wird zur Redundanz auf allen drei Knoten hinzugefügt und kann mit der TSM-Konfigurationsoption `indexandsearchserver.vmopts` zur Verbesserung der Leistung konfiguriert werden. Weitere Informationen finden Sie unter [indexandsearchserver.vmopts](https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm#indexandsearchserver).
- Sie können zum Reduzieren der Systemanfälligkeit mehrere Gateways und zusätzliche Instanzen von einigen der Serverprozesse ausführen. Für diese Konfiguration sind mindestens drei Computer erforderlich.
- Das Repository wurde ebenfalls vom Ausgangsknoten auf einen der zusätzlichen Knoten verschoben. Zudem wurde dem anderen neuen Knoten eine zweite, passive Instanz hinzugefügt.
- Eine Instanz des Interactive Microservice Containers wird auf einem Knoten installiert, auf dem der Anwendungsserver aktiviert ist, und eine Instanz des Non-Interactive Microservice Containers wird auf einem Knoten installiert, auf dem die Hintergrundprozesskomponente aktiviert ist.
    
    Bei dedizierten Hintergrundprozess- oder Tableau Prep Conductor-Knoten müssen Sie je nach Arbeitslast und Systemressourcen möglicherweise die Anzahl der Hintergrundprozess- oder Tableau Prep Conductor-Instanzen erhöhen oder verringern. Das Ändern der Anzahl dieser Instanzen auf dem Knoten kann die Leistung des Knotens auf positive und negative Weise beeinflussen. Sie sind dafür verantwortlich, RAM- und CPU-Ressourcen sowie andere Aspekte von Tableau Server sorgfältig zu überwachen, um die beste Konfiguration für Ihre Umgebung und Arbeitslasten zu ermitteln. Die hier aufgeführten Empfehlungen sind Ausgangspunkte für den durchschnittlichen Anwendungsfall und sind möglicherweise nicht für Ihre speziellen Anforderungen geeignet. Wenn Sie weitere Unterstützung benötigen, wenden Sie sich an den [technischen Dienst von Tableau](https://www.tableau.com/de-de/resources/teams-organizations/professional-services).

**Hinweis:** Unter bestimmten Umständen möchten Sie möglicherweise die Prozesse begrenzen, die auf Ihrem Ausgangsknoten ausgeführt werden. Ein Grund dafür ist beispielsweise, möglichst wenig Prozesse auf dem Knoten auszuführen, um die Verarbeitungsanforderungen auf dem Knoten zu begrenzen. Sie können auch lizenzierte Tableau-Server-Prozesse aus dem Knoten entfernen, wenn Sie über eine kernbasierte Lizenz verfügen und nicht möchten, dass die Kerne des Ausgangsknotens auf Ihre Kernnutzung angerechnet werden. Weitere Informationen zu lizenzierten Tableau Server\-Prozessen finden Sie unter [Tableau Server-Prozesse](https://help.tableau.com/current/server/de-de/processes.htm) vom Knoten.

### Virtuelle Computer und öffentliche Cloud-Bereitstellungen

Im Allgemeinen gelten die auf dieser Themenseite beschriebenen Überlegungen und Empfehlungen für virtuelle Umgebungen und Cloud-Bereitstellungen.

Wenn Sie Tableau Server in einer virtuellen Umgebung ausführen, nutzen Sie die bewährten Methoden des VM-Hosts für die vCPU-Zuordnung in Bezug auf die Anzahl an physischen CPU-Core-Prozessoren auf dem VM-Host. Typischerweise sind 2 vCPUs = 1 physischer Kern für Tableau Server. Für AWS-Installationen entspricht die 4-Kern-Mindestanforderung beispielsweise 8 AWS vCPUs.

Weitere Informationen zu cloudbasierten Bereitstellungen finden Sie unter:

- [Selfhosting von Tableau Server in einem Public-Cloud-Dienst](https://help.tableau.com/current/server/de-de/ts_tableau_server_cloud_overview.htm).

## Über Basiskonfigurationen hinaus

Wenn Sie ein System planen, dessen Konfiguration über die hier beschriebenen Grenzen hinausgeht, wenden Sie sich an [Tableau Professional Services](https://www.tableau.com/de-de/support/consulting).

#### Überlegungen zu hoher VizQL-Spitzenauslastung

Für eine optimale Leistung von Tableau Server empfehlen wir, das Repository auf einem dedizierten Knoten in Ihrer Bereitstellung zu isolieren. Wenn Sie über eine Advanced Management-Lizenz verfügen, sollten Sie erwägen, das Repository in Form einer externen Datenbank auszuführen.

Wenn in Ihrer Organisation Spitzenlasten von mehr als 1.000 VizQL-Sitzungen pro Stunde auftreten, empfehlen wir auch, Tableau Server unter Linux auszuführen. In diesem Szenario beziehen sich VizQL-Sitzungen auf alle Benutzeraktionen, die Visualisierungen aus Tableau Server anzeigen oder generieren.

Weitere Informationen finden Sie unter [Externes Repository von Tableau Server](https://help.tableau.com/current/server-linux/de-de/server_external_repo.htm).

#### Überlegungen zu Disaster Recovery

Obwohl HA-Konfigurationen die Ausfallzeiten reduzieren, kann es dennoch zu Ausfällen im Falle einer Katastrophe oder eines Hardware-Ausfalls kommen. Zusätzlich zu den oben genannten Überlegungen sollten Sie die Bedeutung von Disaster Recovery in Ihrem Unternehmen bewerten und eine Bereitstellung planen, die Sie dabei unterstützt, Ihre Disaster Recovery-Ziele zu erreichen.

Bei der Planung von Disaster Recovery (DR) in Ihrer Tableau-Umgebung sind zwei Hauptfaktoren zu berücksichtigen:

- Recovery Time Objective (RTO), ein Maß dafür, wie viel Ausfallzeit Ihr Unternehmen vor einer vollständigen Wiederherstellung in Kauf nehmen kann.
    
    - Hat Einfluss darauf, wie oft Sie Ihre Sicherungen in einem alternativen Cluster wiederherstellen und wie hoch die Investitionen in die Infrastruktur sind.
- Recovery Point Objective (RPO), ein Maß dafür, wie viel Datenverlust Ihr Unternehmen tolerieren kann.
    
    - Hat Einfluss darauf, wie oft Sie Sicherungen Ihres Systems durchführen müssen.
    - Für Tableau Server kann die RPO nicht kürzer sein als die Zeit, die für eine vollständige Sicherung Ihres Servers benötigt wird.

Das folgende Diagramm veranschaulicht die Planung für eine Reihe von RTO-Anforderungen:

![Ein Diagramm mit einer Anleitung zur Planung für Wiederherstellungsdauer-Anforderungen.](/tableau/current/de-de/server/de-de/Img/baseline_config_dr.png)

#### Tableau Server-Skalierbarkeit

Diese Basiskonfigurationen sind möglicherweise nicht ausreichend, wenn sich Ihre Anforderungen ändern und wachsen, und Sie müssen Ihren Tableau Server möglicherweise über diese Konfigurationen hinaus skalieren. Genauso wie andere Unternehmensplattformen lässt sich Tableau Server vertikal skalieren, indem Prozessor, Speicher und Festplatten zu bestehenden Knoten hinzugefügt werden. Eine horizontale Skalierung ist durch Hinzufügen weiterer Knoten zu einem Cluster möglich. Skalierbarkeit und Leistung hängen jedoch stark von externen Systemen und Benutzeraktivitäten ab. Die Konfiguration Ihres Tableau Servers kann je nach Ihren Anforderungen und Variablen unterschiedlich sein:

![Ein Diagramm veranschaulicht die Faktoren, die die Datenbankleistung beeinflussen, darunter auch die Umgebung, Daten, Arbeitslast und Nutzung.](/tableau/current/de-de/server/de-de/Img/baseline_config_variables.png)

Weitere Informationen zur Skalierbarkeit von Tableau Server und den Variablen, die die Skalierbarkeit beeinflussen, finden Sie im [Informationsblatt Tableau Server-Skalierbarkeit](https://www.tableau.com/de-de/learn/whitepapers/tableau-server-scalability-10-5).