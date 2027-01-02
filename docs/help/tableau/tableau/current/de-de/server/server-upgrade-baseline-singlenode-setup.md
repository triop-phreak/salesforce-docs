---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30b246050f252b4096b3da91a5b6c465c2acec5e2cb5b55b40a536678699f50b
title: Upgrades einzelner Server – Ausführen des Setups
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server/de-de/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 137ba98f506e7499b47d720dd7625b4e44a12641a9d28beeb7ca9275cfa1f678
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[Zum Hauptinhalt springen](#main-content)

# Upgrades einzelner Server – Ausführen des Setups

## Ausführen der Installation

Führen Sie die folgenden Schritte durch, um eine Tableau Server\-Installation mit einem einzelnen Knoten zu aktualisieren.

1. Melden Sie sich mit einem Konto, das Mitglied der lokalen Administratorengruppe ist, beim Computer an.
    
    **Hinweis:** Wenn Tableau Server zur Authentifizierung Active Directory/LDAP verwendet, müssen Sie sich mit einem Domänenkonto anmelden. Die Verwendung eines lokalen Administratorkontos führt beim Ausführen des Upgrade-Skripts zu Fehlern.
2. Navigieren Sie zu dem Ordner, in den Sie das Setup-Programm für Tableau Server kopiert haben, und führen Sie es aus.
3. Das Setup-Programm überprüft die Systemressourcen, um sicherzustellen, dass der Computer die Mindestanforderungen und Empfehlungen erfüllt.
4. Das Setup-Programm zeigt den Speicherort Ihrer bestehenden Version an und installiert die neue Version parallel unter demselben Verzeichnis. Der Speicherort kann nicht geändert werden.
5. Wenn die Installation abgeschlossen ist, werden Sie auf der letzten Seite des Setup-Programms darauf hingewiesen, dass das Upgrade noch nicht fertiggestellt wurde. Sie müssen ein Upgrade-Skript ausführen, `upgrade-tsm`, um das Upgrade fertigzustellen. Wenn Tableau Server ausgeführt wird, informiert das Skript Sie darüber und bieten an, es anzuhalten. Tableau Server muss angehalten werden, damit das Upgrade abgeschlossen werden kann.
    
    **Hinweis:** Wenn das Upgrade-Skript fehlschlägt, werden Details zu dem Fehler in dem Befehlsfenster angezeigt. Sie können das Skript für einen weiteren Versuch erneut ausführen. Das Skript wird an dem Punkt neu gestartet, an dem es fehlgeschlagen ist. Dies spart Zeit und ist ein guter erster Schritt beim Fehlschlagen eines Upgrades. Weitere Informationen finden Sie unter [Upgrade schlägt fehl](https://help.tableau.com/current/server/de-de/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    Führen Sie das Skript anhand einer von zwei Möglichkeiten aus.
    
    - Über das Setup-Programm:
        
        1. Wählen Sie Upgrade-Skript automatisch starten aus, und klicken Sie auf OK:
            
            ![Ein Dialogfeld, das darauf hinweist, dass das Upgrade von Tableau Server noch läuft.](/tableau/current/de-de/server/de-de/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Daraufhin wird ein Befehlsfenster für das Skript geöffnet. Da Sie als Benutzer mit lokalen Administratorrechten angemeldet sind, wird das Skript mit Ihren Anmeldeinformationen ausgeführt. Geben Sie Ihr Kennwort ein, wenn Sie dazu aufgefordert werden.
        
        Wenn Sie auf OK klicken, wird das Dialogfeld "Setup-Programm" geschlossen. Wenn Sie die Option zum automatischen Starten des Aktualisierungsskripts deaktiviert haben, müssen Sie das Skript manuell über die Befehlszeile ausführen.
    - In der Befehlszeile:
        
        1. Öffnen Sie auf dem ersten Knoten als Administrator eine Eingabeaufforderung.
            
            Sie müssen ein neues Befehlsfenster öffnen, da das Setup-Programm den Pfad für die neue Installation aktualisiert.
        2. Navigieren Sie zum Skript-Ordner für die neue Installation.
            
            Dies ist standardmäßig:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Führen Sie das Upgrade-Skript aus:
            
            `upgrade-tsm`
            
            Da Sie als Benutzer mit lokalen Administratorrechten angemeldet sind, wird das Skript mit Ihren Anmeldeinformationen ausgeführt. Geben Sie Ihr Kennwort ein, wenn Sie dazu aufgefordert werden. Wenn Sie das Skript mithilfe der Optionen `--username` und `--password` ausführen, können Sie einen anderen Benutzer und ein anderes Kennwort angeben.
            
            Mit der Option `-h` können Sie alle für das Skript `upgrade-tsm` verfügbaren Optionen anzeigen.  
            `upgrade-tsm -h`
6. Starten Sie Tableau Server. Sie können dies über die TSM-Webschnittstelle oder über eine Eingabeaufforderung tun:
    
    - Klicken Sie in TSM auf Tableau Server wurde angehalten und Tableau Server starten:
        
        ![Dropdown-Menü mit ausgewählter Option „Tableau Server starten“.](/tableau/current/de-de/server/de-de/Img/tsm-ui-start-server.png)
    - Gehen Sie bei einer Eingabeaufforderung wie folgt vor:
        
        1. Öffnen Sie als Administrator eine neue Eingabeaufforderung.
        2. Geben Sie folgenden Befehl ein:
            
            `tsm start`
            
            Wenn Sie einen Fehler mit dem Hinweis erhalten, das der Befehl nicht erkannt wird, schließen Sie alle Befehlsfenster, und öffnen Sie dann eine Eingabeaufforderung als Administrator.
7. Der Aktualisierungsprozess belässt Ihre vorhandenen Ordner am selben Speicherort. Sie können diesen anhand des Versionscodes identifizieren. Beispiel:
    
    `C:\Program Files\Tableau\Tableau Server\packages\`

Fahren Sie mit [Überprüfen des Tableau Server-Upgrades](https://help.tableau.com/current/server/de-de/server-upgrade-baseline-verify-ug.htm) fort.