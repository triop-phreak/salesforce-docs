---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ceea1d994c9328577e54144be4158be416fc7b9b7040620c5bd9cf8b4023cdd
title: Server-Upgrade – Deaktivieren geplanter Aufgaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88b0624d908edeb9edaddea3e3f6365fba91a27a1c2ea39cd3224c719fda5d5c
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade – Deaktivieren geplanter Aufgaben

**Wichtig:** Wir empfehlen Ihnen dringend, geplante Aufgaben zu deaktivieren, bevor Sie ein Upgrade durchführen. Dies beinhaltet sämtliche Aktualisierungen an Dateninhalten und sollte durchgeführt werden, bevor Sie die Sicherung vor Ihrem Upgrade erstellen. Dazu kann auch das Deaktivieren von Aufträgen gehören, die außerhalb von Tableau Server ausgelöst werden (z. B. Aufträge, die durch REST API-basierte Extraktaktualisierungen oder mittels tabcmd initiiert werden).

Nutzen Sie das folgende Verfahren, um alle geplanten Extraktaktualisierungen, Schemas und Abonnements zu deaktivieren.

1. [Anmelden beim Administrationsbereich von Tableau Server](https://help.tableau.com/current/server-linux/de-de/sign_in_server_admin.htm) als Tableau Server-Administrator an.
2. Wechseln Sie zur serverweiten Seite "Zeitpläne":
    
    - Klicken Sie auf einem Tableau Server, auf dem nur eine einzelne (Standard-)Site vorhanden ist, im linken Bereich auf Zeitpläne.
    - Klicken Sie auf einem Tableau Server mit mehr als einer Website im Dropdown-Menü oben im linken Bereich auf Alle Sites verwalten und dann auf Zeitpläne.
3. Klicken Sie auf der Seite "Zeitpläne" auf Alle auswählen.
4. Wählen Sie im Menü Aktionen die Option Deaktivieren und klicken Sie dann in der entsprechenden Eingabeaufforderung auf Deaktivieren.

Weiter zu: [Upgrades einzelner Server – Ausführen des Setups](https://help.tableau.com/current/server-linux/de-de/server-upgrade-baseline-singlenode-setup.htm) oder [Upgrades mehrerer Knotenpunkte – Ausführen des Setups](https://help.tableau.com/current/server-linux/de-de/server-upgrade-baseline-multinode-setup.htm).