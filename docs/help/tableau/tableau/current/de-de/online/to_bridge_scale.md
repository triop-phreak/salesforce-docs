---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15ca46d3c6dc2194b4cc20ca3f5f99162e1f2846abd10fa7aa0307574ed2b2b0
title: Planen der Bridge-Bereitstellung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e085ca730433b7c66019410089f5ab0c5d96de07c43755dbf7e0e537d7a70ce8
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Planen der Bridge-Bereitstellung

Wenn Sie als Site-Administrator Tableau Bridge zum ersten Mal einrichten oder aktualisieren, gibt es eine Reihe von Empfehlungen, Best Practices und Planungsaufgaben, mit denen Sie Bridge für Ihre Organisation optimieren können.

Eine allgemeine Übersicht über Bridge finden Sie unter [Verwenden von Bridge, um Daten auf dem neuesten Stand zu halten](https://help.tableau.com/current/online/de-de/qs_refresh_local_data.htm).

Bevor Sie Bridge bereitstellen, lesen Sie die folgenden Informationen, um als Site-Administrator die verschiedenen Komponenten von Bridge, die Zusammenarbeit dieser Komponenten und ihre Auswirkungen auf die Bridge-Bereitstellung zu verstehen.

### Bridge-Software

Bridge ist eine eigenständige Software, die ohne zusätzliche Kosten zur Verwendung mit Tableau Cloud bereitgestellt wird.Bridge ist ein Thin Client, den Sie hinter einer Firewall installieren, um Konnektivität zwischen Daten im privaten Netzwerk und Tableau Cloud zu ermöglichen.

Um die neuesten Sicherheits- und Feature-Updates nutzen zu können, installieren Sie immer die neueste Version des Bridge-Clients, den Sie auf der [Downloads](https://www.tableau.com/de-de/support/releases/bridge)\-Seite finden.Weitere Informationen finden Sie im Thema [Installieren von Bridge](https://help.tableau.com/current/online/de-de/to_bridge_install.htm).

In den meisten Fällen sind Sie für die Einrichtung und Verwaltung diverser Clients – oder Pools von Clients – in Ihrer Organisation selbst verantwortlich.

- Clients können jeweils nur für eine Site registriert werden.
- Es gibt keine Begrenzung für die Anzahl Clients, die für eine Site registriert werden können.

### Datenbanktreiber

Um Konnektivität zwischen Daten im privaten Netzwerk und Tableau Cloud zu ermöglichen, benötigt Bridge Treiber für die Kommunikation mit einigen Datenbanken.Einige Treibersoftware wird mit dem Client installiert.Andere Treibersoftware muss separat heruntergeladen und installiert werden.Weitere Informationen finden Sie im Abschnitt [Installieren von Bridge](https://help.tableau.com/current/online/de-de/to_bridge_install.htm#database-drivers) im Thema "Installieren von Bridge".

### Pooling der Kapazität

Standardmäßig werden Datenaktualitätsaufgaben, Live-Abfragen und Datenquellen oder virtuelle Verbindungen, die Extraktverbindungen verwenden, welche mit Bridge-Aktualisierungszeitplänen aktualisiert werden, zwecks Lastenausgleich auf im Pool verfügbare Clients verteilt.Tableau Cloud sendet jeden Auftrag an einen der verbundenen Clients in dem Pool.Sie können nicht auswählen, welcher Client einen Auftrag ausführt.Clients, die als **Getrennt** angezeigt werden, erhalten keine Aufträge.

| Datenaktualitätsaufgabe | Pooling-Unterstützung | Parallelitätskapazität |
| --- | --- | --- |
| Live-Abfrage | Ja | 16 Live-Abfragen pro Client |
| Verbindung extrahieren – Bridge-Aktualisierungszeitplan (veröffentlichte Datenquellen) | Ja | 10 Aktualisierungen pro Client ([kann konfiguriert werden](https://help.tableau.com/current/online/de-de/to_sync_change_computer_site.htm#poolcapacity)) |
| Extraktverbindung – Bridge-Legacy-Zeitplan | Nein |  1 Aktualisierung pro Client |

Hinweis zur Gleichzeitigkeit von Live-Abfragen:

- Die Kapazität von 16 Live-Abfragen pro Client ist eine Standardeinstellung und keine konfigurierbare Kundeneinstellung.
- Wenn ein Client dieses Limit erreicht, warten alle weiteren eingehenden Anforderungen in einer Warteschlange auf diesem bestimmten Client; sie werden nicht abgelehnt und nicht neu zugewiesen oder zu einem anderen Client verschoben.
- Tableau Cloud wählt einen der verbundenen Clients im Pool ohne Berücksichtigung der aktuellen Client-Auslastung aus.
- Ein separates Limit pro Site gilt auch gleichzeitig für Ihre Bereitstellung.

Bridge ist auf horizontale und vertikale Skalierung ausgelegt.Berücksichtigen Sie bei der Konfiguration der Bridge-Bereitstellung Folgendes:

- Bei einem kleineren Pool von Clients, die auf Computern mit höheren Spezifikationen ausgeführt werden, kann jeder Client skaliert werden, um mehr geplante Aktualisierungsaufträge parallel auszuführen.
- Bei einem größeren Pool von Clients, die auf Computern mit niedrigeren Spezifikationen ausgeführt werden, kann zwar jeder Client weniger Aktualisierungsaufträge parallel verarbeiten, jedoch bietet jeder Client weiterhin einen hohen Durchsatz und eine hohe Kapazität für den Pool als Ganzes.

Informationen zur Tableau-Site-Kapazität finden Sie unter [Kapazität für gleichzeitige Jobs](https://help.tableau.com/current/online/de-de/to_site_capacity.htm#concurrent-jobs-capacity).

### Datenzugriff und Authentifizierung

Die zugrunde liegenden Daten, mit denen eine Datenquelle oder virtuelle Verbindung verbunden wird, erfordern oftmals eine Authentifizierung.Wenn eine Authentifizierung erforderlich ist, kann der Veröffentlicher oder Eigentümer konfigurieren, wie die Datenbankanmeldeinformationen abgerufen werden.

Für Datenquellen

Die Konfigurationsoptionen für Authentifizierung lauten wie folgt: Benutzer auffordern oder Eingebettetes Kennwort.

Wenn die Datenquelle so eingestellt ist, dass Benutzer zur Eingabe aufgefordert werden, werden die Datenbankanmeldeinformationen nicht mit der Verbindung gespeichert.Das bedeutet, dass Benutzer, die die Datenquelle (oder die Arbeitsmappe, von der die Datenquelle verwendet wird) öffnen, ihre eigenen Datenbankanmeldeinformationen eingeben müssen, um auf die Daten zugreifen zu können.Wenn eine Datenquelle mit dem eingebetteten Kennwort eingerichtet ist, werden Datenbankanmeldeinformationen mit der Verbindung gespeichert und von jedem Benutzer verwendet, der auf die Datenquelle (oder auf die Arbeitsmappe, von der die Datenquelle verwendet wird) zugreift.Weitere Informationen finden Sie unter [Einrichten von Anmeldeinformationen für den Zugriff auf Ihre veröffentlichten Daten](https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm).

**Für virtuelle Verbindungen**

Die Datenbankanmeldeinformationen werden mit der Verbindung einer virtuellen Verbindung gespeichert und von jedem verwendet, der auf die virtuelle Verbindung zugreift.

### Content-Management

In den meisten Fällen ist der Site-Administrator für die Verwaltung der Bridge-Clients verantwortlich.Inhaltsbesitzer verwalten die Datenquellen oder virtuellen Verbindungen selbst für Aufgaben, die von der Veröffentlichung bis zur Aktualisierung von Datenbankanmeldeinformationen und Aktualisierungszeitplänen reichen.

### Zeitüberschreitungsobergrenzen

Tableau Cloud (nicht Bridge) erzwingt ein Zeitüberschreitungslimit von 15 Minuten.Dieses Limit gilt pro Anforderung für Live-Abfragen und Extraktaktualisierungen eingebetteter Datenquellen (EDS) und schließt jegliche Wartezeit in der Warteschlange des Bridge-Clients mit ein.Eine Benutzersitzung kann insgesamt länger dauern, da eine Sitzung mehrere einzelne Anfragen enthalten kann.Dieses 15-Minuten-Limit gilt nicht für Extraktaktualisierungen veröffentlichter Datenquellen (PDS), für die ein standardmäßiges Zeitüberschreitungslimit von 24 Stunden gilt (vom Client konfigurierbar).

Wenn das 15-Minuten-Limit erreicht ist:

- Sie erhalten in der Benutzeroberfläche einen Zeitüberschreitungsfehler.
- Tableau Cloud wartet nicht weiter auf die Antwort.Dadurch wird die laufende Abfrage in der zugrunde liegenden Datenbank jedoch weder abgebrochen noch gestoppt.
- Die Abfrage wird weiterhin in der Datenbank ausgeführt und belegt Kapazität des Bridge-Clients, bis sie abgeschlossen ist.
- Wenn die Abfrage schließlich zurückkehrt, wird das verspätete Ergebnis verworfen.

Weitere Informationen finden Sie unter [Ändern der Bridge-Clienteinstellungen](https://help.tableau.com/current/online/de-de/to_sync_change_computer_site.htm#timeout).

### Hardware-Empfehlungen

Die folgende Tabelle zeigt Hardwarerichtlinien für virtuelle Umgebungen, in denen Bridge ausgeführt wird.Diese Richtlinien basieren auf der Anzahl gleichzeitiger Aktualisierungen, die jeder Client parallel ausführen können muss.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">Parallel pro Client ausgeführte Aktualisierungen</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16 GB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32 GB</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">NVMe SSD</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150 GB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300 GB</td></tr></tbody></table>

**Überlegungen zum Festplattenspeicherplatz**

Der benötigte freie Speicherplatz wird durch die kombinierte Größe der Datenextrakte (die .hyper-Dateien) bestimmt, die parallel auf dem Bridge-Client erstellt werden.Dieser Vorgang ähnelt der Erstellung eines Extrakts in Tableau Desktop, wo die Extraktdatei vorübergehend auf der Festplatte gespeichert werden muss.

Berechnen Sie zur Planung des Festplattenspeichers die maximale Größe der Datenquellen, die voraussichtlich gleichzeitig aktualisiert werden.Stellen Sie sicher, dass das Systemlaufwerk mindestens über entsprechend viel freien Speicherplatz plus einen Puffer zur Unterbringung der temporären Dateien verfügt.

Bei Tableau Bridge unter Windows ist die temporäre Verwendung eines Datenträgers unbedingt zu berücksichtigen.Weitere Informationen finden Sie im folgenden Abschnitt, [Planung des Festplattenspeichers für Windows](#disk-windows).

**Virtuelle Umgebungen**

Alle Tableau-Produkte werden in virtualisierten Umgebungen ausgeführt, wenn sie mit dem richtigen zugrunde liegenden Windows-Betriebssystem und den Hardware-Mindestanforderungen konfiguriert sind.

- Amazon EC2
- Citrix-Umgebungen (kein Streaming)
- Google Cloud-Plattform
- Microsoft Azure
- Microsoft Hyper-V
- Parallels
- VMware

## Linux-Bereitstellung

Um Bridge unter Linux verwenden zu können, müssen Sie ein benutzerdefiniertes Docker-Image erstellen, das RPM-Paket installieren und dann Bridge im Container-Image ausführen.Das Bridge unter Linux-Projekt wird nur auf Red Hat und Amazon Linux unterstützt.Weitere Informationen finden Sie unter [Installieren von Bridge für Linux für Container](https://help.tableau.com/current/online/de-de/to_bridge_linux_install.htm).

## **Windows-Bereitstellung**

Tableau empfiehlt, den Bridge-Client auf einem Computer hinter Ihrer Firewall zu installieren.Führen Sie nur einen Bridge-Client pro Computer aus, und konfigurieren Sie ihn im Dienstmodus.Führen Sie nicht mehrere Clients auf demselben Computer aus.Dazu gehört, sich über separate Windows-Benutzerkonten anzumelden oder verschiedene Tableau Cloud-Konten zu verwenden.Dies destabilisiert den Client und löst unerwartete Beendigungen des Dienstes aus.

**Hinweis:** Wenn mehrere Clients unter verschiedenen Windows-Benutzerkonten ausgeführt werden, listet Tableau Cloud jeden als separaten Client auf, indem eine Zahl an den Computernamen angehängt wird (z. B. „MYPC\_1“), und beide können als „Verbunden“ angezeigt werden.Wenn Sie dies feststellen, melden Sie sich ab und schließen Sie Bridge in allen sekundären Benutzerkonten, um Konflikte mit Ihrer im **Dienstmodus** laufenden Bereitstellung zu vermeiden.

- Microsoft Windows 10 oder höher, 64 Bit
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Hinweis:** Windows Server 2025 wird noch nicht unterstützt. Weitere Informationen finden Sie im Knowledgebase-Artikel [Tableau Server Is Not Compatible With Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1) (Tableau Server ist mit Windows Server 2025 nicht kompatibel).
- CPUs müssen SSE4.2- und POPCNT-Anweisungssätze unterstützen

Weitere Informationen finden Sie unter [Windows-Client-Anforderungen](https://help.tableau.com/current/online/de-de/to_bridge_client.htm#reqs).[Windows-Client-Anforderungen](https://help.tableau.com/current/online/de-de/to_bridge_client.htm#reqs)

### Planung des Festplattenspeichers für Windows

Das Hauptproblem bei der Planung des Festplattenspeichers bei der Bereitstellung von Tableau Bridge für Windows besteht darin, sicherzustellen, dass auf dem Systemlaufwerk (in der Regel C:) ausreichend freier Speicherplatz zur Verfügung steht, unabhängig davon, wo die Tableau Bridge-Anwendung installiert ist:

- Standardverhalten: Im Gegensatz zu Tableau Server, bei dem alle Dateien auf das ausgewählte Installationslaufwerk verschoben werden, verwendet der Tableau Bridge-Client die standardmäßigen Windows-Profileinstellungen des Benutzers, der ihn ausführt.
- Speicherort der Nutzung: Ein beträchtlicher Teil des für Extraktaktualisierungen erforderlichen Festplattenspeicherplatzes wird von den temporären Dateien (TEMP/TMP) und dem Ordner „Eigenes Tableau Bridge-Repository“ belegt.
- Systemlaufwerksabhängigkeit: Sofern der Windows-Administrator die Standardprofileinstellungen des Benutzers nicht explizit geändert hat, befinden sich die TEMP-Verzeichnisse und Benutzerprofile auf dem Systemlaufwerk (z. B. C:), auch wenn der Bridge-Client auf einem separaten Laufwerk (z. B. D:) installiert ist.

Vergewissern Sie sich immer, dass auf dem Systemlaufwerk (C:) genügend freier Speicherplatz für die während der Extrakterstellung generierten temporären Dateien vorhanden ist, da dies der Standardspeicherort für die TEMP/TMP-Ordner ist.

### Erforderliche Konten für Windows

Für Ihre Bridge-Bereitstellung sind zwei Arten von Konten erforderlich: ein Windows-Dienstkonto und ein Tableau Cloud\-Konto.

**Windows-Dienstkonto**

Bridge-Clients können in einem von zwei Modi betrieben werden: Anwendung und Dienst.Zum Ausführen des Clients im Dienstmodus ist ein Windows-Dienstkonto mit der Berechtigung „Als Benutzer anmelden“ erforderlich.Im Dienstmodus kann der Client kontinuierlich ohne einen dedizierten angemeldeten Benutzer ausgeführt werden.Der Dienstmodus wird aus zwei Gründen empfohlen: 1.) Um Datenquellen oder virtuelle Verbindungen mit Direktverbindungen zu Daten im privaten Netzwerk zu unterstützen, und 2.) Um den Lastenausgleich ("Pooling") von Clients zu unterstützen.Weitere Informationen zu den einzelnen Modi finden Sie unter [Über den Bridge-Client](https://help.tableau.com/current/online/de-de/to_bridge_client.htm).

**Hinweis:** Es wird empfohlen, dass pro Windows-Dienstkonto nicht mehr als 10 Clients ausgeführt werden.

**Tableau Cloud\-Konto**

Tableau Cloud authentifiziert den Client anhand des Benutzers, der im Client angemeldet ist und diesen verwaltet.Daher ist ein Site-Administrator-Konto für Tableau Cloud erforderlich, um bestimmte Verwaltungsaufgaben auszuführen (z. B. das Hinzufügen oder Entfernen eines Clients aus einem Pool), sowohl auf der Client- als auch auf der Tableau Cloud\-Site.

Eine der folgenden Site-spezifischen Rollen ist erforderlich, um Bridge zu verwalten:

- Site-Admin Creator
- Site-Admin Explorer

Die Nicht-Administrator-Site-Rollen "Creator" und "Explorer" können Datenquellen veröffentlichen, Daten aktualisieren und Bridge verwenden, um die Direkt- und Extraktverbindungen zwischen Tableau Cloud und Daten im privaten Netzwerk zu ermöglichen.Die Creator- oder Explorer-Rolle sowie das Data Management Add-on sind erforderlich, um virtuelle Verbindungen zu veröffentlichen und Daten mit Bridge zu aktualisieren.

#### Planungskapazität

Da Bridge-Clients einfach verbunden und getrennt werden können, können Sie Skripts nutzen, um Bridge-Kapazität (d. h. die Anzahl der ausgeführten Client-Geräte) vor den erwarteten Datenaktualisierungsvorgängen einzuplanen.

Wenn Ihre Bridge-Clients beispielsweise auf virtuellen Maschinen in AWS ausgeführt werden, können Ihnen die folgenden AWS-Ressourcen bei den ersten Planungsschritten helfen: 

- [AWS Instance Scheduler](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [Wie stoppe und starte ich meine Instanzen mit dem AWS Instance Scheduler?](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [Wie stoppe und starte ich Amazon EC2-Instanzen in regelmäßigen Abständen mit Lambda?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Neue Bridge-Bereitstellung unter Windows

Gehen Sie wie folgt vor, um Bridge bereitzustellen:

1. Melden Sie sich für jeden Computer mit Ihrem Windows-Dienstkonto an, und installieren Sie den neuesten Client.
2. Melden Sie sich nach der Installation mit Ihren Site-Administrator-Anmeldeinformationen für Tableau Cloud beim Client an, um sicherzustellen, dass der Client [im Dienstmodus ausgeführt wird](https://help.tableau.com/current/online/de-de/to_bridge_client.htm) (was standardmäßig aktiviert ist).
3. Öffnen Sie einen Browser, melden Sie sich mit Ihren Site-Administrator-Anmeldeinformationen in Tableau Cloud an und wechseln Sie auf die Seite mit den Bridge-Einstellungen, um Folgendes sicherzustellen:
    
    1. [Die installierten Clients sind ordnungsgemäß mit der Site verknüpft.](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [Clients sind Teil des Clientpools.](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. [Überwachen](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) Sie die Bridge-Live-Abfragen mithilfe der Verwaltungsansicht Verbundene Bridge-Datenquellen und aktualisieren Sie Aufträge auf der Seite Aufträge in Tableau Cloud.

## Upgrade einer vorhandenen Bridge-Bereitstellung

Wie bei früheren Versionen sind die für den Unternehmenseinsatz gedachten Verbesserungen in dieser Version darauf ausgelegt, Ihre vorhandene Bridge-Bereitstellung zu ergänzen.Wie bei anderen Bereitstellungen empfehlen wir die nachfolgend aufgeführten Schritte.

**Hinweise:** 

- Sites mit Standardpools können nicht für den Zugriff auf ein bestimmtes privates Netzwerk konfiguriert werden.Um den Zugriff auf diesen Pool einzuschränken und erweiterte Planungsfunktionen zu ermöglichen, empfehlen wir Ihnen, neue Pools zu erstellen und sie bestimmten Domänen zuzuordnen.Weitere Informationen finden Sie unter [Schritt 2: Konfigurieren eines Pools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#step2).
- Da Bridge-Pools bestimmten Domänen zugeordnet sind und Daten aus diesen aktualisieren, empfehlen wir dringend, dass Extraktdatenquellen, die Verbindungen zu mehreren Domänen enthalten, auf eine der folgenden Weisen aktualisiert werden:
    
    - Legen Sie die Speicherorte der zugrunde liegenden Daten so zusammen, dass sich die Verbindungen in derselben Domäne befinden.
    - Ändern Sie den Verbindungstyp jeder Verbindung hin zu Live-Abfrage
    - Konvertieren Sie jede Verbindung in eine Datenquelle.
    - Konfigurieren Sie projektbezogene Routingregeln, damit Datenverkehr über Domänen hinweg geleitet wird.Weitere Informationen finden Sie unter [Verwalten von Routingregeln.](https://help.tableau.com/current/online/de-de/routing_rules.htm)
- Wenn Sie 1.) Tableau Desktop auf einem Mac verwenden, 2.) eine dateibasierte Datenquelle von einer Windows-Netzwerkdateifreigabe aus veröffentlichen und dann 3.) einen Bridge-Aktualisierungszeitplan konfigurieren, werden die Aktualisierungen fehlschlagen. Wenn diese dateibasierte Datenquelle eine geschäftskritische Ressource für Ihr Unternehmen ist, sollten Sie vielleicht in Betracht ziehen, stattdessen einen Bridge-Zeitplan aus einer älteren Version zu konfigurieren. Weitere Informationen finden Sie unter [Einrichten eines Bridge-Legacy-Zeitplans](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm#Set).
- Vorhandene Datenquellen, einschließlich aller dateibasierten Datenquellen, die bereits mit Bridge-Legacy-Zeitplänen konfiguriert und mit bestimmten Clients verknüpft sind, werden weiterhin wie erwartet ausgeführt. **Wichtig:** Die Unterstützung für Bridge-Zeitpläne aus älteren Versionen wird in Version 2025.2 entfernt werden. Um einen reibungslosen Übergang zu gewährleisten, empfehlen wir Ihnen, Bridge-Aktualisierungszeitpläne zu verwenden. Weitere Informationen finden Sie unter [Migrieren von Bridge-Legacy- zu Bridge-Aktualisierungszeitplänen](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm#migrate).

### Aktualisierungsschritte

1. Fügen Sie neue Clients hinzu.
2. Erstellen Sie neue Pools, ordnen Sie einem Pool Domänen zu und weisen Sie Pools Clients der Version zu.
    
    Folgen Sie den unter [Schritt 2: Konfigurieren eines Pools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#step2) , [Schritt 3: Konfigurieren von Routingregeln für Ihre Pools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#step3) und [Schritt 4: Hinzufügen von Clients zu einem Pool](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#step4) beschriebenen Verfahren.
3. Wenn Sie über ältere („Legacy-“) Bridge-Zeitpläne verfügen, fordern Sie Datenquelleneigentümer auf, die (älteren) Zeitpläne zu konvertieren.Siehe [Migrieren von Bridge-Legacy- zu Bridge-Aktualisierungszeitplänen](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules).
    
    > [!IMPORTANT]
    > 
    > **Wichtig:** Es wird empfohlen, dass Datenquelleneigentümer diesen Vorgang damit beginnen, dass sie Aktualisierungszeitpläne für Extraktdatenquellen konvertieren, die für das tägliche Geschäft die geringste Bedeutung haben.Der Grund dafür ist, dass beim Konvertieren vorhandener Bridge-Legacy- in Bridge-Aktualisierungszeitpläne die vorhandenen Aktualisierungszeitpläne sofort gelöscht werden.
4. Aktualisieren Sie vorhandene Clients.Weitere Informationen finden Sie unter [Installieren von Bridge](https://help.tableau.com/current/online/de-de/to_bridge_install.htm#upgrade).
5. Fügen Sie vorhandene Clients einem Pool hinzu.

Stellen Sie nach dem Upgrade sicher, dass die aktualisierten Clients als Windows-Dienst ausgeführt werden, und fügen Sie diese Clients dann dem Pool hinzu.Weitere Informationen finden Sie unter [Schritt 4: Hinzufügen von Clients zu einem Pool](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#step4).

## Andere Artikel in diesem Abschnitt