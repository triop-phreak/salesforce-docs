---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 766506ed844502fbfc890401bc242c2c6cb64b060177ff7e3bc0fa14c9bcf37a
title: Upgrades mehrerer Knotenpunkte – Ausführen des Setups
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3111a51aa9d6fce192106de657455321fae7228a6226ebfb2ae40f9bb1ba074a
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Upgrades mehrerer Knotenpunkte – Ausführen des Setups

## Ausführen der Installation

1. Melden Sie sich mit einem Konto, das Mitglied der lokalen Administratorengruppe ist, beim ursprünglichen Knotenpunkt an.
    
    **Hinweis:** Wenn Tableau Server zur Authentifizierung Active Directory/LDAP verwendet, müssen Sie sich mit einem Domänenkonto anmelden. Die Verwendung eines lokalen Administratorkontos führt beim Ausführen des Upgrade-Skripts zu Fehlern.
2. Navigieren Sie zu dem Ordner, in den Sie das Setup-Programm für Tableau Server kopiert haben, und führen Sie es aus. Dadurch wird die neue Version von Tableau Server parallel zu Ihrer bestehenden aktiven Version installiert.
3. Das Setup-Programm überprüft die Systemressourcen, um sicherzustellen, dass der Computer die Mindestanforderungen und Empfehlungen erfüllt.
4. Das Setup-Programm zeigt den Speicherort Ihrer bestehenden Version an und installiert die neue Version parallel unter demselben Verzeichnis. Eine Änderung des Installationsspeicherortes ist nicht möglich.
5. Wenn die Installation auf dem ersten Knoten abgeschlossen ist, werden Sie auf der letzten Seite des Setup-Programms darauf hingewiesen, dass das Upgrade noch nicht fertiggestellt wurde. Für die Fertigstellung des Upgrades müssen Sie ein Upgrade-Skript ausführen. Lassen Sie das Setup-Fenster auf dem Anfangsknoten geöffnet, und fahren Sie mit der Installation auf allen anderen Knoten im Cluster fort.
    
    **Wichtig:** Sie _müssen_ die neue Version auf jedem Knoten installieren, bevor Sie das Aktualisierungsskript ausführen. _Führen Sie das Upgrade-Skript erst aus_, wenn die neue Version auf allen Knoten in Ihrem Cluster installiert ist.

Fahren Sie mit [Upgrades mehrerer Knotenpunkte – Ausführen des Setups auf allen Knoten](https://help.tableau.com/v0.0/server/de-de/server-upgrade-baseline-multinode-setup-add-nodes.htm) fort.