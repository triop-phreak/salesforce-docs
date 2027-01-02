---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b2a0f0e2f6952f55e9546f4fadc3334c5b3424aee090190fd7f100e6327c746
title: Server-Upgrade – Deaktivieren geplanter Aufgaben
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8375e72a6dba17acf8cebbe64d27c54bda10aace71129be1b5eab065374bcff
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade – Deaktivieren geplanter Aufgaben

**Wichtig:** Wir empfehlen Ihnen dringend, geplante Aufgaben zu deaktivieren, bevor Sie ein Upgrade durchführen. Dies beinhaltet sämtliche Aktualisierungen an Dateninhalten und sollte durchgeführt werden, bevor Sie die Sicherung vor Ihrem Upgrade erstellen. Dazu kann auch das Deaktivieren von Aufträgen gehören, die außerhalb von Tableau Server ausgelöst werden (z. B. Aufträge, die durch REST API-basierte Extraktaktualisierungen oder mittels tabcmd initiiert werden).

Nutzen Sie das folgende Verfahren, um alle geplanten Extraktaktualisierungen, Schemas und Abonnements zu deaktivieren.

1. [Anmelden beim Administrationsbereich von Tableau Server](https://help.tableau.com/v0.0/server/de-de/sign_in_server_admin.htm) als Tableau Server-Administrator an.
2. Wechseln Sie zur serverweiten Seite "Zeitpläne":
    
    - Klicken Sie auf einem Tableau Server, auf dem nur eine einzelne (Standard-)Site vorhanden ist, im linken Bereich auf Zeitpläne.
    - Klicken Sie auf einem Tableau Server mit mehr als einer Website im Dropdown-Menü oben im linken Bereich auf Alle Sites verwalten und dann auf Zeitpläne.
3. Klicken Sie auf der Seite "Zeitpläne" auf Alle auswählen.
4. Wählen Sie im Menü Aktionen die Option Deaktivieren und klicken Sie dann in der entsprechenden Eingabeaufforderung auf Deaktivieren.

Weiter zu: [Upgrades einzelner Server – Ausführen des Setups](https://help.tableau.com/v0.0/server/de-de/server-upgrade-baseline-singlenode-setup.htm) oder [Upgrades mehrerer Knotenpunkte – Ausführen des Setups](https://help.tableau.com/v0.0/server/de-de/server-upgrade-baseline-multinode-setup.htm).