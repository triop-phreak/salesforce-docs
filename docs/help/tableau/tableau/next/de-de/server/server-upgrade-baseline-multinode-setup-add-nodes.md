---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a3442ff0c55b4d679761735350f89b666e0e80ba0c9a98766b03545d629fb7b
title: Upgrades mehrerer Knotenpunkte – Ausführen des Setups auf allen Knoten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 714e1b66b825af6b9b1f0434132ff477ba673ede41cf03186af9f6397bc52e6b
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Upgrades mehrerer Knotenpunkte – Ausführen des Setups auf allen Knoten

## Ausführen der Installation

Navigieren Sie auf jedem weiteren Knoten zu dem Ordner, in den Sie das Tableau-Server-Installationsprogramm kopiert haben, und führen Sie das Installationsprogramm wie auf dem ursprünglichen Knoten aus. Dadurch wird die neue Version von Tableau Server auf jedem weiteren Knoten parallel zu Ihrer bestehenden aktiven Version installiert.

Wenn die Installation auf jedem zusätzlichen Knoten abgeschlossen ist, werden Sie auf der letzten Seite des Setup-Programms darauf hingewiesen, dass das Upgrade noch nicht fertiggestellt wurde. _Deaktivieren_ Sie Upgrade-Skript automatisch starten, und klicken Sie auf OK , um das Setup-Fenster zu schließen. Sie führen das Aktualisierungsskript aus, nachdem die neue Version auf allen Knoten installiert wurde.

Fahren Sie mit [Upgrades mehrerer Knotenpunkte – Ausführen des Upgrade-Skripts](https://help.tableau.com/v0.0/server/de-de/server-upgrade-baseline-multinode-run-script.htm) fort.