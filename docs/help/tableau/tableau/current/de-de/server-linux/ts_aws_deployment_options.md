---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb2e228c717dce2cc70d61c4617b8465a6bfb399b634110aed3cec53a419216e
title: Bereitstellungsoptionen für Tableau Server auf AWS
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20fca35f5aec5383d9a4475bd9bc43e95d63bdab6ba4b3f303fcd003c8a2f4bf
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Bereitstellungsoptionen für Tableau Server auf AWS

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Sie können Tableau Server auf einer von Ihnen bereitgestellten Amazon EC2-Instance selbst bereitstellen. Stellen Sie dazu Tableau Server mithilfe der AWS CloudFormation-Vorlagen in Tableau Server in AWS Quick Start bereit, oder stellen Sie Tableau Server auf AWS mithilfe einer AWS CloudFormation-Vorlage in AWS Marketplace bereit. Die nachfolgende Tabelle zeigt die Unterschiede zwischen diesen Optionen.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">AWS-Selbstbereitstellung</th><th style="text-align: center;">AWS Quick Start</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>Einsatzbereit</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td></tr><tr><td>Upgradefähig</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Installieren unter Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Installieren unter Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Vertikale Skalierung</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Skalierung (Knoten hinzufügen)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td></tr><tr><td>Active Directory-Unterstützung</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td></tr><tr><td>BYOL-Lizenz</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Unterstützt die neueste Version von Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr></tbody></table>

Jede der Bereitstellungsoptionen wird nachfolgend näher beschrieben:

- **Selbstbereitstellung auf einer Amazon EC2-Instanz**: Bietet die größte Flexibilität und Optionen zur Anpassung von Tableau Server an Ihre Umgebung. Falls Sie ein System schnell starten möchten, verwenden Sie stattdessen Tableau Server in AWS Quick Start oder das Tableau Server (BYOL)-Angebot in AWS Marketplace.
    
    Die Selbstbereitstellung von Tableau Server in einer Amazon EC2-Instanz wird für Entwicklungs-, Test- und Produktionsumgebungen empfohlen, die einfach starten, aber später möglicherweise erweitert (horizontale oder vertikale Skalierung) werden müssen. Sie können Tableau Server aktualisieren, ohne Ihre VM ersetzen zu müssen.
    
    Weitere Informationen zur Selbstbereitstellung finden Sie unter [Selbstbereitstellung eines einzelnen Tableau Server auf AWS](https://help.tableau.com/current/server-linux/de-de/ts_aws_single_server.htm). Weitere Informationen zur Bereitstellung in einer verteilten Umgebung finden Sie unter [Selbstbereitstellung von Tableau Server auf AWS in einer verteilten Umgebung](https://help.tableau.com/current/server-linux/de-de/ts_aws_multiple_server.htm).
- **Tableau Server in AWS Quick Start**: Installiert Tableau Server mithilfe einer AWS CloudFormation-Vorlage auf einer eigenständigen Amazon EC2-Instanz oder in einem Cluster eigenständiger Amazon EC2-Instanzen, auf denen Microsoft Windows Server, CentOS oder Ubuntu Server ausgeführt wird. Diese Bereitstellungsstrategie gestattet Ihnen, schnell zu starten und Ihre Gesamtkosten zu begrenzen.
    
    Die Option "Tableau Server in AWS Quick Start" wird für Entwicklungs-, Test- und Produktionsumgebungen empfohlen, die einfach starten, aber später möglicherweise erweitert (horizontale oder vertikale Skalierung) werden müssen. Sie können Ihre eigene Lizenz verwenden (BYOL, Bring Your Own License) oder den [Vertrieb kontaktieren](https://www.tableau.com/de-de/about/contact#contact_sales), um einen Produktschlüssel zu erhalten. Sie können Tableau Server aktualisieren, ohne Ihre VM ersetzen zu müssen. Weitere Informationen zur Installation von Tableau Server mithilfe von Quick Start finden Sie unter [Tableau Server in AWS Quick Start](https://aws.amazon.com/quickstart/architecture/tableau-server/).
    
    Für andere, spezialisierte Tableau-Server auf AWS Quick Starts, siehe:
    
    - [Modernisierung der Cloud Analytics bei AWS Quick Start: End-to-End Cloud-Analyse mit Tableau-Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau-Server auf AWS für den Schnelleinstieg im Gesundheitswesen: Tableau-Server auf AWS für HIPAA-Aufgaben](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **Tableau Server (BYOL) im AWS Marketplace**– Installiert mit nur wenigen Klicks eine Instanz mit einem Knotenpunkt von Tableau Server (BYOL) auf AWS. Diese Lösung nutzt AWS CloudFormation-Skripts, die Tableau Server beim Start bereitstellen, um sich besser an der Art und Weise auszurichten, wie AWS Quick Starts aktuell funktioniert, und um ein einheitliches Kundenerlebnis zu gewährleisten.
    
    Sie können den [Vertrieb kontaktieren](https://www.tableau.com/de-de/about/contact#contact_sales), um einen Produktschlüssel zu erhalten, oder – nachdem Tableau Server auf der Amazon EC2-Instanz fertig eingerichtet ist und ausgeführt wird – eine Tableau Server\-Lizenz erwerben und den zugehörigen Lizenzschlüssel aktivieren. Weitere Informationen zu AWS Marketplace finden Sie unter [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5). Die AWS Marketplace-Anweisungen von Tableau Server weisen die folgenden Einschränkungen auf:
    
    - Einzelner Computer, nur Scale-up (vertikale Skalierung).
    - Kein Active Directory. Nur lokale Authentifizierung. Wenn Sie die Active Directory-Authentifizierung benötigen, siehe [Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation auf AWS](https://help.tableau.com/current/server-linux/de-de/ts_aws_single_server.htm).
    - Können auf einem bestimmten Satz an optimalen Typen und Größen von Amazon EC2-Instances bereitgestellt werden.
    - Unterstützt Windows und Linux.
    - Unterstützt die neuesten Versionen von Tableau.
    - Aktualisieren Sie den Tableau-Server, ohne Ihre VM ersetzen zu müssen.

Weitere Informationen zu den Lizenzierungsoptionen für Tableau Server finden Sie unter [Lizenzierung – Übersicht](https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm).