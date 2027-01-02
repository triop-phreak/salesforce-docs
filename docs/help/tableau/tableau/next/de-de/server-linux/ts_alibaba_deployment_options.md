---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d347950c2e01fad24e99c0d1d2680adf992fa5a4fba0409fec7215c61b97cc1e
title: Bereitstellungsoptionen für Tableau Server in der Alibaba-Cloud
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/ts_alibaba_deployment_options.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/ts_alibaba_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1473572f156e5dc00e2d1901aabcbddefb4e87cdac68699eae49b71d3d2d1d31
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Bereitstellungsoptionen für Tableau Server in der Alibaba-Cloud

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Sie können Tableau Server auf einer Alibaba Cloud Elastic Compute Service (ECS)-Instanz bereitstellen. Eine Tableau Server Bereitstellung in der Alibaba Cloud unterstützt Folgendes:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Alibaba Cloud ECS-Selbstbereitstellung</th></tr><tr><td>Einsatzbereit</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Aktualisieren von Tableau ohne Ersetzen der Instanz</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Installieren unter Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Installieren unter Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Vertikale Skalierung</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Horizontale Skalierung (Knoten hinzufügen)</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Active Directory-Unterstützung</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>BYOL-Lizenz</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr></tbody></table>

Die Option der Selbstbereitstellung wird nachfolgend näher beschrieben:

- **Selbstbereitstellung auf einer Alibaba Cloud Elastic Compute Service (ECS)-Instanz** – Bietet die größte Flexibilität und Optionen zur Anpassung von Tableau Server an Ihre Umgebung.
    
    Die Selbstbereitstellung von Tableau Server in einer ECS-Instanz wird für Entwicklungs-, Test- und Produktionsumgebungen empfohlen, die einfach starten, aber später möglicherweise skaliert werden müssen.
    
    Für weitere Informationen zur Selbstbereitstellung, siehe [Selbstbereitstellung eines Single Tableau Servers auf der Alibaba Cloud](https://help.tableau.com/v0.0/server-linux/de-de/ts_alibaba_single_server.htm). Für weitere Informationen zur Bereitstellung in einer verteilten Umgebung, siehe [Selbstbereitstellung von Tableau Server auf der Alibaba Cloud in einer verteilten Umgebung](https://help.tableau.com/v0.0/server-linux/de-de/ts_alibaba_multiple_server.htm).

Weitere Informationen zu den Tableau Server\-Lizenzierungsoptionen finden Sie unter [Lizenzierung – Übersicht](https://help.tableau.com/v0.0/server-linux/de-de/license_server_overview.htm).