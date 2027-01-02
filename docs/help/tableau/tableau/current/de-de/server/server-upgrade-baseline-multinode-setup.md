---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2cc062ed063e1f7211b0bf0244e90bfff2b3818ec2ab46194961dfad1d69345b
title: Upgrades mehrerer Knotenpunkte – Ausführen des Setups
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server/de-de/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebbdc0d34f895544cdbe5c25b644a4d7a4eabf6408c248528e1c8c4376c35545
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

Fahren Sie mit [Upgrades mehrerer Knotenpunkte – Ausführen des Setups auf allen Knoten](https://help.tableau.com/current/server/de-de/server-upgrade-baseline-multinode-setup-add-nodes.htm) fort.