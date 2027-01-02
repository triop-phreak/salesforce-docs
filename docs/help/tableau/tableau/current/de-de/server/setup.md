---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab43b0a23077033883a1c97acf7096d387f3472962676d4c37e30876073490fe
title: TSM installieren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/setup.md
canonical_url: https://help.tableau.com/current/server/de-de/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9cefcc3b2b29e6b4bf9b954688fd8b726a5e22954130765e7599ed5096d5b0a
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# TSM installieren

Auf dieser Themenseite werden Sie durch die Installation von Tableau Server geführt und erfahren, wie Sie Tableau Services Manager (TSM) .

**Wichtig:** Installieren Sie keine Betaversion von Tableau Server in Ihrer Produktionsumgebung. Sie sollten auch nie eine Tableau Server\-Produktionsinstallation mithilfe der Sicherung einer Betaversion wiederherstellen.

## Voraussetzungen

Lesen Sie vor dem Fortfahren die Themenseite [Vor der Installation ...](https://help.tableau.com/current/server/de-de/requ.htm).

## Ausführen des Setups

Nachdem Sie die Tableau Server-Installationsdatei heruntergeladen haben, befolgen Sie die unten angegebenen Anweisungen zur Installation des Servers.

**Wichtig:** Installieren Sie keine Betaversion von Tableau Server in Ihrer Produktionsumgebung. Sie sollten auch nie eine Tableau Server\-Produktionsinstallation mithilfe der Sicherung einer Betaversion wiederherstellen.

1. Melden Sie sich als Benutzer mit Administratorzugriff auf dem Computer an, auf dem Tableau Server installiert werden soll, und öffnen Sie die Installationsdatei mit einem Doppelklick.
2. Befolgen Sie die Bildschirmanweisungen, um das Setup-Programm auszuführen und die Anwendung zu installieren.
    
    ![Bild aus dem Setup zur Änderung des Dateipfads](/tableau/current/de-de/server/de-de/Img/tsm-install-path.png)
    
    Der Standardinstallationspfad lautet `C:\Program Files\Tableau\Tableau Server\<version>`. Das Setup-Programm zeigt den Installationspfad ohne die Version wie folgt an: `C:\Program Files\Tableau\Tableau Server`. Sie können einen anderen Speicherort wählen, einschließlich eines anderen Laufwerks, indem Sie einen neuen Pfad auswählen oder eingeben. Beachten Sie, dass das Setupprogramm `\Tableau Server` an das Ende des Pfads anhängt, wenn Sie zu einem Speicherort navigieren. Sie können dies entfernen, wenn es sich nicht um den gewünschten Speicherort handelt.
    
    Wenn Sie ein Upgrade von Tableau Server Version 2018.1 oder früher durchführen und Tableau nicht im Standardverzeichnis installiert wurde, müssen Sie den Speicherort Ihrer vorhandenen Version angeben. Die Aktualisierungsschritte variieren je nach Zielversion und Installationsort. Informationen zur Auswahl Ihrer Upgrade-Schritte finden Sie unter [Tableau Server-Upgrade-Übersicht](https://help.tableau.com/current/server/de-de/upgrade.htm).
    
    **Hinweis:** Wenn Sie von Windows Defender Firewall dazu aufgefordert werden, klicken Sie auf Zugriff erlauben. Dieser Vorgang muss möglicherweise mehrmals ausgeführt werden, um die Installation abzuschließen.
3. Klicken Sie auf Weiter.
    
    ![Bild aus dem Setup zur Änderung des Installationstyps](/tableau/current/de-de/server/de-de/Img/tsm-install-type.png)
    
    Auf der Seite Serverinstallationsart können Sie auch angeben, ob Sie den ersten Knoten einer Serverinstallation oder zusätzliche Knoten in einer Installation mit mehreren Knoten installieren. Sie müssen dies nicht von der Standardeinstellung (Neue Tableau Server-Installation erstellen) ändern, außer Sie installieren Tableau Server mit mehreren Knoten. Wenn Sie Tableau Server mit mehreren Knoten installieren, finden Sie weitere Informationen unter [Installieren und Konfigurieren von weiteren Knoten](https://help.tableau.com/current/server/de-de/install_additional_nodes.htm).
4. Klicken Sie auf Weiter.
    
    **Wichtig:** Ab Version 2025.1.0 wird dieser Bildschirm nicht mehr angezeigt. Standardmäßig wird der ATR-Dienst verwendet. Wenn Sie den alten Lizenzierungsdienst verwenden möchten, müssen Sie Tableau Server über die Befehlszeile installieren. Verwenden Sie dazu `ACTIVATIONSERVICE`, um die Nicht-Standardoption anzugeben. Weitere Informationen finden Sie unter [Installieren von Switches und Eigenschaften für Tableau Server](https://help.tableau.com/current/server/de-de/silent_installer_flags.htm).
    
    ![Bild aus dem Setup zur Änderung des Installationstyps](/tableau/current/de-de/server/de-de/Img/tsm-install-activation-type.png)
    
    Wählen Sie auf der Seite Produktaktivierungsart aus, ob Sie den ATR-Service von Tableau zur Aktivierung von Tableau Server verwenden möchten (Standardeinstellung), und klicken Sie dann auf Installieren. Weitere Informationen zum ATR-Service von Tableau finden Sie unter [Aktivieren von Tableau Server mithilfe des ATR-Service (Authorization-to-Run)](https://help.tableau.com/current/server/de-de/atr_service.htm).
5. Klicken Sie nach Abschluss der Installation auf Fertigstellen. Durch das Setup wird dann auf dem PC, auf dem Tableau Server installiert wird, die Webseite zur TSM-Konfiguration geöffnet.
    
    Wenn Zeichen unterstützt werden müssen, die nicht im Zeichensatz Latin-1 enthalten sind, dann installieren Sie die Windows-Sprachpakete über Systemsteuerung > Regions- und Sprachoptionen. Die Sprachpakete müssen sowohl auf dem Ausgangsserver als auch auf allen weiteren Knoten installiert werden.

### Installieren von Tableau Server

1. Öffnen Sie als ein Benutzer mit Administratorzugriff eine Eingabeaufforderung bei dem Computer, auf dem Sie Tableau Server installieren möchten.
2. Laden Sie das Setup-Programm von der Seite [Tableau Server – Downloads](https://www.tableau.com/de-de/support/releases/server) herunter.
3. Navigieren Sie zu dem Verzeichnis, in das Sie das Setup-Programm kopiert haben.
4. Führen Sie das Einrichtungsprogramm von der Befehlszeile aus und verwenden Sie dabei die Option `/silent flag` (unbeaufsichtigte und stille Ausführung ohne Eingabeaufforderungen), `ACCEPTEULA` (die Lizenzvereinbarung für Endbenutzer akzeptieren) und `ACTIVATIONSERVICE` (Verwendung von Server-ATR zur Aktivierung von Tableau Server\-Eigenschaften):
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="1"
    
    **Hinweis:** Es gibt eine Reihe unterschiedlicher Installationsoptionen, die Sie während der Installation angeben können, beispielsweise zum Ändern von Installations- und Berichtpfaden oder zum Angeben des TSM Controller-Port. Eine vollständige Liste der Switches, die Sie während der Installation angeben können, finden Sie unter [Installieren von Switches und Eigenschaften für Tableau Server](https://help.tableau.com/current/server/de-de/silent_installer_flags.htm).
5. Schließen Sie das Befehlsfenster, öffnen Sie ein neues Fenster und bestätigen Sie dann, dass TSM installiert wurde und ausgeführt wird:
    
    tsm status -v
    
    Der Status lautet `STOPPED` , aber die TSM-spezifischen Prozesse werden ausgeführt:
    
    node1: localhost
    Status: STOPPED
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.

### Konfigurieren von Tableau Server für einen Forward-Proxy

Wenn in Ihrer Organisation für den Internetzugriff eine Forward-Proxy-Lösung zum Einsatz kommt, konfigurieren Sie Tableau Server für die Verwendung des Proxyservers. Tableau Server muss für Kartendaten und für die Standard-Lizenzierungsfunktionalität auf das Internet zugreifen.

Es wird empfohlen, Tableau Server an diesem Punkt des Installationsvorgangs für eine Forward-Proxy-Lösung zu konfigurieren. Siehe [Konfigurieren von Tableau Server auf Windows für die Verwendung eines Forward-Proxys](https://help.tableau.com/current/server/de-de/proxy.htm#Configure4-win-forward-proxy).

## Nächster Schritt

- [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/current/server/de-de/activate.htm)