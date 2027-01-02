---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a67950177dece72cf31a09cc36d5b796bd280af344f04e207e25b458a6bc99d
title: Upgrades mehrerer Knotenpunkte – Ausführen des Setups auf allen Knoten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/de-de/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22e4a8f9bfc00c490e3293c1b490fb4dd759de7a7ca131bbc3469a0adba3d9c1
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Upgrades mehrerer Knotenpunkte – Ausführen des Setups auf allen Knoten

## Ausführen der Installation

Navigieren Sie auf jedem weiteren Knoten zu dem Ordner, in den Sie das Tableau-Server-Installationsprogramm kopiert haben, und führen Sie das Installationsprogramm wie auf dem ursprünglichen Knoten aus. Dadurch wird die neue Version von Tableau Server auf jedem weiteren Knoten parallel zu Ihrer bestehenden aktiven Version installiert.

Wenn die Installation auf jedem zusätzlichen Knoten abgeschlossen ist, werden Sie auf der letzten Seite des Setup-Programms darauf hingewiesen, dass das Upgrade noch nicht fertiggestellt wurde. _Deaktivieren_ Sie Upgrade-Skript automatisch starten, und klicken Sie auf OK , um das Setup-Fenster zu schließen. Sie führen das Aktualisierungsskript aus, nachdem die neue Version auf allen Knoten installiert wurde.

Fahren Sie mit [Upgrades mehrerer Knotenpunkte – Ausführen des Upgrade-Skripts](https://help.tableau.com/current/server/de-de/server-upgrade-baseline-multinode-run-script.htm) fort.