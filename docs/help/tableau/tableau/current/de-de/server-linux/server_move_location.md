---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c8a137ac36f2988850b9772ef68576673387d2bd94e6daf0ce040406d6b7b69
title: Verschieben von Tableau Server auf ein anderes Laufwerk
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_move_location.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 142eebd8affb3481d0795308e99342d74a857f388bf05394d7d72505514c3af5
description: Move Tableau Server to another drive on Windows.
---
[Zum Hauptinhalt springen](#main-content)

# Verschieben von Tableau Server auf ein anderes Laufwerk

Wenn Sie Tableau Server zu einem anderen Laufwerk wechseln müssen (wenn beispielsweise aufgrund einer neuen Richtlinie keine Anwendungsdaten auf Ihrem Systemlaufwerk vorhanden sein dürfen oder auf dem ursprünglichen Laufwerk nicht genügend Speicherplatz zur Verfügung steht), können Sie dies wie folgt tun. Die Schritte dienen als Beispiel zum Verschieben Tableau Server von einem Laufwerk auf ein anderes Laufwerk auf demselben Computer. Sie müssen nicht zwingend exakt mit Ihrer Installation und Konfiguration übereinstimmen. Anweisungen zum Verschieben von Tableau Server auf einen neuen Computer finden Sie unter [Migrieren zu neuer Hardware](https://help.tableau.com/current/server-linux/de-de/upgrade_migrate.htm).

## Vor dem Start

Stellen Sie Folgendes sicher, bevor Sie beginnen:

- Verfügen Sie über eine aktuelle Sicherungskopie Ihrer Daten und Assets aus Ihrer bestehenden Installation sowie einen Export der Einstellungen. Sie benötigen diese zum Wiederherstellen von Tableau Server nach der Installation auf dem neuen Laufwerk. Weitere Informationen dazu finden Sie unter [Durchführen einer vollständigen Sicherung und Wiederherstellen von Tableau Server](https://help.tableau.com/current/server-linux/de-de/backup_restore.htm).
    
    Sie können eine Wiederherstellung nur über eine Sicherung vornehmen, die denselben Identitätsspeichertyp wie der aktive Benutzer aufweist. Beispielsweise kann eine Sicherung über einen Server mittels lokaler Authentifizierung in einer Tableau Server-Instanz wiederhergestellt werden, die mit lokaler Authentifizierung initiiert wurde. Eine Sicherung über einen Server unter Verwendung der Active Directory-Authentifizierung kann jedoch nicht auf einem Server wiederhergestellt werden, der mit lokaler Authentifizierung initialisiert wurde.
- Zugriff auf den Tableau Server\-Computer mit einem Konto, das Mitglied der Gruppe `tsmadmin` ist. Hier werden Sie arbeiten und Sie müssen mit einem Konto, das Mitglied der Gruppe `tsmadmin` ist, am Computer angemeldet sein.
- Sie haben eine Kopie des Installationsprogramms für die Version von Tableau Server, die Sie verschieben. Diese benötigen Sie zum Installieren von Tableau Server auf dem neuen Laufwerk.
- Sie wissen, welche Authentifizierungsmethoden von der aktuellen Installation verwendet werden. Beispiel: Wenn Tableau Server für SSL, SAML oder Kerberos konfiguriert ist, müssen Sie die zugehörigen Zertifikats- oder KeyTab-Dateien separat sichern und sie anschließend nach der erneuten Installation von Tableau Server auf das neue Laufwerk kopieren.
- Kennen und verstehen Sie alle anfänglichen Knoteneinstellungen und -konfigurationen in Ihrer aktuellen Installation.

Wenn Sie bereit sind, Tableau Server zu einem anderen Laufwerk zu wechseln, Ihre Daten und Ressourcen vollständig gesichert haben und diese Dateien an einem sicheren Ort auf einem anderen Computer gespeichert haben, gehen Sie wie folgt vor:

1. Öffnen Sie eine Terminalsitzung auf dem ursprünglichen Knoten mit einem Konto, das Mitglied der Gruppe `tsmadmin` ist.
2. Führen Sie das Skript `tableau-server-obliterate` aus:
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/tableau-server-obliterate -a -y -y -y 
    
    Wenn Sie über eine (verteilte) Installation von Tableau Server mit mehreren Knoten verfügen, sollten Sie das Skript "tableau-server-obliterate" auf jedem Knoten im Cluster ausführen.
3. Starten Sie den Computer neu, auf dem das Skript `tableau-server-obliterate` ausgeführt wurde.
4. Installieren und initialisieren Sie Tableau Server in dem neuen Verzeichnis. Weitere Informationen finden Sie unter [Installieren und Initialisieren von TSM](https://help.tableau.com/current/server-linux/de-de/setup.htm).
5. [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate.htm).
6. (Optional). [Konfigurieren der lokalen Firewall](https://help.tableau.com/current/server-linux/de-de/config_firewall_linux.htm).
7. (Optional). Überprüfen Sie LDAP.
8. Initialisieren Sie Tableau Server. Weitere Informationen finden Sie unter [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/current/server-linux/de-de/config_general.htm).
9. Kopieren Sie Ihre Sicherungsdatei _.tsbak_ in den durch die Variable `basefilepath.backuprestore` angegebenen Ordner. Standardmäßig ist das: `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/`
    
    **Hinweis:** Sie können den Speicherort der Sicherungsdatei ändern. Weitere Informationen finden Sie unter [tsm-Dateipfade](https://help.tableau.com/current/server-linux/de-de/cli_default_filepaths_tsm.htm).
10. Beenden Sie Tableau Server:
    
    `tsm stop`
11. Wiederherstellen der Tableau Server zuvor gespeicherten Sicherheitskopie und der Ressourcen. Dazu gehört das Wiederherstellen der Datenbank und alle Elemente, die manuell wiederhergestellt werden müssen.
    
    Einzelheiten dazu finden Sie unter [Wiederherstellen der Hauptfunktionen von Tableau Server](https://help.tableau.com/current/server-linux/de-de/backup_restore.htm#Restorin).
12. Starten Sie Tableau Server:
    
    tsm start

## Aktivieren des Tableau Server Produktschlüssels

Sie können den gleichen Tableau Server Produktschlüssel bis zu dreimal aktivieren. So können Sie Tableau Server (z. B. in Versuchs- oder QA-Umgebungen) testen und Tableau in der Produktion verwenden. Um die Zahl der Aktivierungen zu maximieren, sollten Sie den Produktschlüssel deaktivieren, wenn Sie Tableau Server von einem Computer entfernen, es sei denn, Sie wollen Tableau auf demselben Computer neu installieren. Dadurch haben Sie die Möglichkeit, die Aktivierung auf einem anderen Computer zu verwenden. Wenn Sie beispielsweise Tableau Server von einem Computer oder einer VM auf eine(n) anderen verschieben, deaktivieren Sie den Produktschlüssel und entfernen Sie dann Tableau von dem ursprünglichen Computer. Wenn Sie Tableau auf dem neuen Computer installieren, können Sie den Schlüssel ohne Konflikte aktivieren. Wenn Sie die rollenbasierte Lizenzierung verwenden, müssen Sie einen Creator- oder Explorer-Schlüssel aktivieren oder Sie verlieren den Administratorzugriff auf Tableau. Wenn Sie Tableau Server entfernen, um es auf demselben Computer neu zu installieren, müssen Sie den Schlüssel nicht deaktivieren. Tableau verwendet beim erneuten Installieren den Schlüssel. Wenn Sie Tableau beispielsweise von einem Laufwerk auf einem Computer auf ein anderes Laufwerk auf demselben Computer verschieben. Weitere Informationen zum Deaktivieren eines Produktschlüssels finden Sie unter [tsm licenses deactivate](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMDeactivate).

Wenn Sie Tableau Server mit dem Obliterate-Skript entfernen, haben Sie die Möglichkeit, das Skript mit Hilfe des "`-l`"-Schalter zu deaktivieren und die Produktschlüssel-Informationen von Tableau zu löschen. Dadurch werden alle Lizenzinformationen von Tableau deaktiviert und entfernt, einschließlich von Tableau Desktop, sofern dieses installiert ist. Wenn Sie wissen, dass Sie den Schlüssel deaktivieren möchten, sollten Sie den Schlüssel deaktivieren, _bevor_ Sie das Skript ausführen. Weitere Einzelheiten finden Sie unter [Entfernen von Tableau Server von Ihrem Computer](https://help.tableau.com/current/server-linux/de-de/remove_tableau.htm).