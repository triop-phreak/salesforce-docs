---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e09035a2910f97c5209853837a014086ca7e010952c24e7ba7cb771ac959e77d
title: Bereitstellungsoptionen für Tableau Server für Windows in der Google Cloud-Plattform
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 455f34d8edc494173f9b1a09ac1828b3f1e03b86192c6a16a8f20e0714be0631
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Bereitstellungsoptionen für Tableau Server für Windows in der Google Cloud-Plattform

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Sie können Tableau Server auf einem virtuellen Computer (VM) für die Google Compute Engine (GCE) bereitstellen. Eine Tableau Server\-Bereitstellung in GCE unterstützt Folgendes:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Selbstbereitstellung für virtuellen Computer mit Google Compute Engine</th></tr><tr><td>Einsatzbereit</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Aktualisieren von Tableau, ohne die VM zu ersetzen</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Installieren unter Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Installieren unter Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Vertikale Skalierung</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Skalierung (Knoten hinzufügen)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Active Directory-Unterstützung</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>BYOL-Lizenz</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr></tbody></table>

Die Option der Selbstbereitstellung wird nachfolgend näher beschrieben:

- **Selbstbereitstellung auf VM mit Google Compute Engine**: Bietet die größte Flexibilität und Optionen zur Anpassung von Tableau Server an Ihre Umgebung.
    
    Die Selbstbereitstellung von Tableau Server auf einem VM mit Google Compute Engine wird für Entwicklungs-, Test- und Produktionsumgebungen empfohlen, die einfach starten, aber später möglicherweise erweitert werden müssen.
    
    Weitere Informationen zur Selbstbereitstellung finden Sie unter [Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation auf der Google Cloud-Plattform](https://help.tableau.com/current/server-linux/de-de/ts_gcp_single_server.htm). Weitere Informationen zur Bereitstellung in einer verteilten Umgebung finden Sie unter [Selbstbereitstellung von Tableau Server auf der Google Cloud-Plattform in einer verteilten Umgebung](https://help.tableau.com/current/server-linux/de-de/ts_gcp_multiple_server.htm).

Weitere Informationen zu den Tableau Server\-Lizenzierungsoptionen finden Sie unter [Lizenzierung – Übersicht](https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm).