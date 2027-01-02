---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7232b5b714443bbe1e4c495a484e3d8d32fc85e2f768a57465d992e4d5770648
title: Upgrades mehrerer Knotenpunkte – Ausführen des Upgrade-Skripts
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/de-de/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3bfb2bbb00dc4f8f3457f405042bd42c944dfc490036f33779f2c69807bf301
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Upgrades mehrerer Knotenpunkte – Ausführen des Upgrade-Skripts

**Wichtiger Hinweis:** Für Umgebungen, in denen die Active Directory-Authentifizierung verwendet wird, muss das Konto, in dem das Upgrade-Skript ausgeführt wird, ein Domänenbenutzer sein. Dieser Benutzer muss auch Mitglied der lokalen Administratorengruppe auf dem ursprünglichen Knoten sein. Das Ausführen des Skripts mit einem lokalen Konto, das nicht Teil der Domäne ist, führt zu einem Active Directory-Kommunikationsfehler.

## Ausführen des Upgrade-Skripts

1. Nachdem Sie die neue Version auf _jedem Knoten im Cluster_ installiert haben, führen Sie das Upgrade-Skript auf dem ursprünglichen Knoten aus. Wenn Tableau Server ausgeführt wird, informiert das Skript Sie darüber und bieten an, es zu beenden. Tableau Server muss angehalten werden, um das Aktualisierungsskript ausführen zu können.
    
    Wenn die letzte Seite des Setup-Programms noch geöffnet ist, können Sie nun die Option Upgrade-Skript automatisch starten auswählen. Daraufhin wird ein Befehlsfenster zum Ausführen des Skripts geöffnet. Alternativ können Sie das Skript direkt über eine Eingabeaufforderung ausführen.
    
    **Hinweis:** Wenn das Upgrade-Skript fehlschlägt, werden Details zu dem Fehler in dem Befehlsfenster angezeigt. Sie können das Skript für einen weiteren Versuch erneut ausführen. Das Skript wird an dem Punkt neu gestartet, an dem es fehlgeschlagen ist. Dies spart Zeit und ist ein guter erster Schritt beim Fehlschlagen eines Upgrades. Weitere Informationen finden Sie unter [Upgrade schlägt fehl](https://help.tableau.com/current/server/de-de/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    - So führen Sie das Upgrade-Skript über das Setup-Programm aus:
        
        1. Wählen Sie Upgrade-Skript automatisch starten aus, und klicken Sie auf OK:
            
            ![Ein Dialogfeld, das darauf hinweist, dass das Upgrade von Tableau Server noch läuft.](/tableau/current/de-de/server/de-de/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Daraufhin wird ein Befehlsfenster für das Skript geöffnet. Da Sie als Benutzer mit lokalen Administratorrechten angemeldet sind, wird das Skript mit Ihren Anmeldeinformationen ausgeführt. Geben Sie Ihr Kennwort ein, wenn Sie dazu aufgefordert werden.
        
        Wenn Sie auf OK klicken, wird das Dialogfeld "Setup-Programm" geschlossen. Wenn Sie die Option zum automatischen Starten des Aktualisierungsskripts deaktiviert haben, müssen Sie das Skript manuell über die Befehlszeile ausführen.
    - So führen Sie das Upgrade-Skript über eine Eingabeaufforderung aus:
        
        1. Öffnen Sie als Administrator eine Eingabeaufforderung.
            
            Sie müssen ein neues Befehlsfenster öffnen, da das Setup-Programm den Pfad für die neue Installation aktualisiert.
        2. Navigieren Sie zu dem Skript-Verzeichnis für die neue Version, die Sie gerade installiert haben.
            
            Dies ist standardmäßig:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Führen Sie das Upgrade-Skript aus:
            
            `upgrade-tsm`
            
            Da Sie als Benutzer mit lokalen Administratorrechten angemeldet sind, wird das Skript mit Ihren Anmeldeinformationen ausgeführt. Geben Sie Ihr Kennwort ein, wenn Sie dazu aufgefordert werden. Sie können einen anderen Benutzer und ein anderes Passwort mit den Optionen `--username` und `--password` angeben.
            
            Mit der Option `-h` können Sie alle für das Skript "upgrade-tsm" verfügbaren Optionen anzeigen.
            
            `upgrade-tsm -h`
        
        Warten Sie, bis das Upgrade-Skript fertig ist. Dies kann eine Weile dauern.
2. Starten Sie Tableau Server nach Abschluss des Skripts neu. Sie können dies über die TSM-Webschnittstelle oder über eine Eingabeaufforderung tun:
    
    - Klicken Sie in TSM auf Tableau Server wurde angehalten und Tableau Server starten:
        
        ![Dropdown-Menü mit ausgewählter Option „Tableau Server starten“.](/tableau/current/de-de/server/de-de/Img/tsm-ui-start-server.png)
    - Gehen Sie bei einer Eingabeaufforderung wie folgt vor:
        
        1. Öffnen Sie als Administrator eine neue Eingabeaufforderung.
        2. Geben Sie folgenden Befehl ein:
            
            `tsm start`

Fahren Sie mit [Überprüfen des Tableau Server-Upgrades](https://help.tableau.com/current/server/de-de/server-upgrade-baseline-verify-ug.htm) fort.