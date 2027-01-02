---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e1580bd68cf3a5192618036207ee5a9450f42af8f437f5892d70334267b4146
title: Data Connect-Sicherheit
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/data_connect_security.md
canonical_url: https://help.tableau.com/current/online/de-de/data_connect_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1f66010b9a661137ef4fb366596c3590fc6fca218256c752f1417285d1b0581
description: Understand Data Connect security architecture, layers, and authentication.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Data Connect-Sicherheit

Ab September 2025 ist Tableau Data Connect nicht mehr für neue Bereitstellungen verfügbar. Wir empfehlen Bestandskunden, ihre Data Connect-Bereitstellung zu [Private Connect](https://help.tableau.com/current/online/de-de/private_connect_migrate_from_bridge.htm) oder [Tableau Bridge](https://help.tableau.com/current/online/de-de/data_fresh_sync_section.htm) zu migrieren. Data Connect wird in Zukunft eingestellt.

Data Connect funktioniert nach dem Modell der geteilten Verantwortung. Bei diesem Modell stellen Sie die physischen oder virtuellen Rechenressourcen bereit und Tableau hostet und verwaltet den Data Connect Kubernetes-Cluster auf diesen Ressourcen. Tableau reduziert den Verwaltungsaufwand durch die Remoteverwaltung, -überwachung und -wartung des Kubernetes-Clusters. Durch die Möglichkeit, Abhilfemaßnahmen durchzuführen, um eine kontinuierliche Verfügbarkeit zu gewährleisten, macht Tableau die Überwachung des Datenverkehrs und des Verbindungsstatus überflüssig. Außerdem, um Latenzen zu reduzieren und Netzwerküberlastungen zu verringern, können Sie mit Data Connect das Rechenzentrum, Edge-Standorte und -Umgebungen bestimmen, die Ihren Leistungsanforderungen am besten entsprechen. In diesem Modell ist Tableau für den sicheren Betrieb des Data Connect-Dienstes und Sie für die Verwaltung der Infrastruktur und Netzwerkebenen verantwortlich.

![Verschiedene Komponenten der Data Connect-Umgebung und die Verantwortung für die Verwaltung dieser Komponenten.](/tableau/current/de-de/online/de-de/Img/data_connect-security_894x611.png)

## Sicherheitsdesigns

Data Connect wendet die folgenden Sicherheitsdesigns an:

- Der Data Connect-Dienst ist ein Steuerungsbereichsdienst und hat keinen Zugriff auf Ihre Daten. Der Data Connect-Dienst baut auf Tableau Bridge auf.
- Um eine sichere Datenübertragung zu ermöglichen, verwendet Data Connect Tableau Bridge, das sichere WebSockets nutzt, um dauerhafte Verbindungen mit Tableau Cloud herzustellen.
- Der Data Connect-Dienst interagiert nicht mit Datenbankanmeldeinformationen oder Datenbankzugriffen. Datenbankanmeldeinformationen werden sicher in Tableau Cloud gespeichert und an den Tableau Bridge-Client weitergegeben, der zum Durchführen der Aktualisierung ausgewählt wird.
- Die gesamte Kommunikation wird hinter Ihrer Firewall initiiert und erfordert daher keine zusätzlichen expliziten Firewall-Regeln für eingehenden Datenverkehr zur Verwaltung von Ausnahmen.

Der Bridge-Client ist – neben anderen Vorgängen – für den Zugriff auf Ihre Daten und den Aufbau sicherer WebSocket-Verbindungen mit Tableau Cloud verantwortlich. Siehe dazu [Bridge-Sicherheit](https://help.tableau.com/current/online/de-de/to_bridge_security.htm).

## Architektur

![](/tableau/current/de-de/online/de-de/Img/data_connect_setup_579x566.png)

1. Tableau Cloud kommuniziert mit dem Kubernetes-Orchestrierungsdienst, um die Kubernetes-Orchestrierung bereitzustellen, zu überwachen und zu verwalten.
2. Wenn Sie Data Connect initialisieren, wird eine sichere Verbindung mit dem Orchestrierungsanbieterdienst über Port 443 hergestellt.
3. Nachdem der Dienst konfiguriert ist, stellt ein Kubernetes-Cluster einen oder mehrere Container mit Bridge-Clients bereit. Diese Bridge-Clients sind für die Ausführung von Tableau-Workloads verantwortlich.
4. Tableau Cloud-Benutzer melden sich bei Tableau Cloud an, um mit dem Data Connect-Dienst zu interagieren.
5. Beim Einrichten initialisieren Bridge-Clients eine Verbindung mit Tableau Cloud über HTTPS. Nach erfolgreichem Verbindungsaufbau initiieren Bridge Clients über eine WebSocket-Verbindung (wss://) eine sichere, bidirektionale Kommunikation mit Ihrer Tableau Cloud-Umgebung.
6. Von Tableau Cloud initiierte Abfragen werden in Ihrer Datenbank ausgeführt und ermöglichen so eine Analyse durch die Endbenutzer.

## Sicherheitsebenen

Die Data Connect-Lösung besteht aus drei Ebenen. Die _Anwendung_ die in Ihrer Infrastruktur installiert ist, die _Orchestrierung_sebene, die zum Bereitstellen und Verwalten von Anwendungen verwendet wird, und die unterstützende Netzwerk- und Hardware-_Infrastruktur_.

- Anwendungsebene: Informationen über Datenbankauthentifizierung, Senden von Daten an Tableau Cloud und Netzwerküberlegungen finden Sie unter [Bridge-Sicherheit](https://help.tableau.com/current/online/de-de/to_bridge_security.htm).
- Orchestrierungsebene: Informationen dazu finden Sie weiter unten im Abschnitt [Container-Orchestrierung](#orchestration).
- Infrastrukturebene: Im Data Connect-Modell der geteilten Verantwortung sind Sie für die Sicherheit der Infrastruktur selbst verantwortlich. Sicherheitsdetails darüber, wie die Data Connect-Orchestrierungsschicht mit Ihrer Infrastruktur interagiert, werden in den Abschnitten weiter unten behandelt.

## Dienstkonfiguration

Während der Konfiguration von Data Connect sind Sie für die Konfiguration und Initialisierung des Dienstes innerhalb Ihres Netzwerks verantwortlich. Dieser Prozess stellt die richtige Ebene von Zugriff bereit und gibt an, welche Datenzugriffsknoten mit Ihre Tableau Cloud-Site integriert werden sollen. Ausführliche Informationen zur Dienstkonfiguration für Data Connect finden Sie in [Schritt 1: Einrichten Ihres Clusters](https://help.tableau.com/current/online/de-de/data_connect_setup.htm#setup-cluster).

Bei der Initialisierung der Data Connect-Lösung geschieht Folgendes:

- Die Integrität des Data Connect-Knotens wird validiert.
- Eine sichere Verbindung mit dem Orchestrierungsanbieterdienst wird über Port 443 hergestellt.
- Die Kubernetes-Betriebssoftware wird heruntergeladen und auf dem Computer installiert. Diese Software ermöglicht es Tableau, Data Connect remote bereitzustellen und zu verwalten.
- Data Connect-Knoteninformationen werden über die sichere Verbindung abgefragt, um die Funktionsfähigkeit des Dienstes aufrechtzuerhalten.

Ihre Daten werden niemals über die Orchestrierungsverbindung übertragen.

## Tableau Cloud-Kommunikation

Die gesamte Kommunikation aus Ihrer Infrastruktur zu Tableau Cloud wird hinter Ihrer Firewall initiiert. Sie müssen keine zusätzlichen Ausnahmen verwalten.

Weitere Informationen über die Data Connect-Kommunikation und Ihre Infrastrukturkonfigurationen finden Sie unter [Netzwerkspezifikationen](https://help.tableau.com/current/online/de-de/data_connect_get_started.htm#Networki).

## Tableau Cloud-Authentifizierung

Data Connect erstellt Authentifizierungstoken, die verwendet werden, um die Verbindung von Tableau Bridge zu Tableau Cloud abzusichern. Diese Token sind Site-spezifisch und werden von dem Pool von Bridge-Clients verwendet, denen sie zugeordnet sind. Die Token werden in [Kubernetes Secrets](http://kubernetes.io/docs/concepts/configuration/secret/) auf dem Cluster gespeichert, der von Data Connect verwaltet wird. Die Bridge-Clients, die in diesem Cluster bereitgestellt sind, greifen auf diese Token zu, um sich bei Tableau Cloud anzumelden, aber die Token werden nicht auf den Clients gespeichert.

Damit der Data Connect-Dienst reibungslos funktioniert, müssen Site-Administratoren für alle Sites, die Data Connect verwenden, das Token für ihren Pool alle 90 Tage in Tableau Cloud aktualisieren. Wenn die Token nicht aktualisiert werden, können sich Bridge-Clients in diesem Pool nicht bei der Tableau Cloud-Site authentifizieren, und die Aufträge, die diesen Pool verwenden, schlagen dann fehl.

## Datenbankauthentifizierung

Weitere Einzelheiten zur Authentifizierung finden Sie in [Bridge-Sicherheit](https://help.tableau.com/current/online/de-de/to_bridge_security.htm).

Im Kontext von Datenbankauthentifizierung ist es wichtig zu verstehen, dass Data Connect nur Bridge-Aktualisierungszeitpläne unterstützt, aber keine Bridge (Legacy)-Zeitpläne.

## Container-Orchestrierung

Die Orchestrierungsebene ist ausschließlich eine Steuerungsebene und hat keinen Zugriff auf die Datenschicht – daher interagiert sie auch nicht mit Kundendaten. Der einzige Aspekt von Data Connect, der mit der Datenebene interagiert, ist die Anwendung, die auf Ihrer Infrastruktur installiert wird. Diese Anwendung ist der Bridge-Client.

## Häufig gestellte Fragen zur Sicherheit

### Was für Code wird in Containern bereitgestellt?

Zusätzlich zu Software, die für Kubernetes-Vorgänge (KOPS) erforderlich ist, wird Tableau Bridge für Linux für Container bereitgestellt. Sie müssen Datenbanktreiber bereitstellen, wenn Sie das Basisimage erstellen.

### Wie gehe ich mit erkannten Schwachstellen in Software um, die von Data Connect bereitgestellt wird?

Sämtliche Software, die von Data Connect bereitgestellt wird, stellen Sie über das Basisimage bereit. Um die bereitgestellte Software zu ändern, stellen Sie ein neues Basis-Image bereit. Das Image wird dann auf allen Data Connect-Knoten in diesem Pool bereitgestellt.

### Welche Ebene von Computerzugriff erfordert Data Connect?

Data Connect erfordert Zugriff auf Administratorebene auf Ihre Infrastruktur. Dieser Zugriff erlaubt es Tableau, den Dienst zu aktualisieren und zu warten.