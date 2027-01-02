---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 783d7f63412ed04ad15b28e5dbdd8d968f763ac715f5efcd5bdb03918901232e
title: Testen des Upgrades
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/sug_test.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/sug_test.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2dabbc56f723d18af27560233d6ad30fdef966efe84cc9c08cf7b64a8d029bcc
description: Test a Tableau Server upgrade in a test environment.
---
[Zum Hauptinhalt springen](#main-content)

# Testen des Upgrades

Durch Testen erfahren Sie, wie sich ein Upgrade von Tableau Server auf Ihre aktuelle Umgebung auswirkt. Wenn Sie wissen, welche Auswirkungen ein Upgrade auf Ihre Benutzer und Server hat, hilft Ihnen das bei der Planung und Kommunikation vor dem eigentlichen Upgrade, damit Ihre Benutzer nicht überrascht werden.

Wenn Sie über eine Tableau Server\-Testumgebung verfügen, empfiehlt es sich, das Upgrade dort zu testen.

Für ein Tableau Server\-Upgrade empfiehlt sich folgende Testsequenz:

1. [Vorbereiten einer Testumgebung](#create-test-environment)
2. [Durchführen des Upgrades für die Testumgebung](#upgrade-test-environment)
3. [Vergewissern Sie sich, dass die vorhandene Funktionalität funktioniert](#confirm-existing-functionality)
4. [Leistungs- und Benutzerakzeptanztests](#Performance-and-user-acceptance-testing)
5. [Testen neuer Funktionen](#test-new-features)
6. [Kommunikation zum Upgrade](#communicate)

## Vorbereiten einer Testumgebung

Erstellen Sie zu Beginn eine Testumgebung, die Ihre Produktionsumgebung so präzise wie möglich spiegelt. Je höher die Übereinstimmung zwischen Ihrer Testumgebung und Ihrer tatsächlichen Umgebung ist, für die das Upgrade durchgeführt werden soll, umso präziser ist das Ergebnis der Auswirkungen des Upgrades. Dazu gehören auch identische oder vergleichbare Hardware und Betriebssysteme sowie die gleichen Authentifizierungsoptionen und Netzwerkzugriffe.

Wenn der Testcomputer oder die virtuelle Maschine eingerichtet ist, befolgen Sie die folgenden Schritte zum Erstellen einer Testumgebung.

1. Erstellen Sie in der vorhandenen Produktionsumgebung mit dem Befehl `[tsm maintenance backup](https://help.tableau.com/current/server-linux/de-de/cli_maintenance_tsm.htm#tsm)` eine Sicherung von Tableau Server.
    
    Weitere Informationen finden Sie unter [Erstellen einer Sicherung vor dem Upgrade](https://help.tableau.com/current/server-linux/de-de/db_backup.htm#Creating2).
2. Installieren Sie in Ihrer Testumgebung die gleiche Version von Tableau Server, die Sie auch in Ihrer Produktionsumgebung verwenden.
    
    **Hinweis:** Das Installationsprogramm für Ihre aktuelle Version können Sie von der [alternativen Download-Site](http://www.tableau.com/de-de/support/esdalt) herunterladen.
3. Stellen Sie Ihre vorhandene Datenbank mithilfe des Befehls `[tsm maintenance restore](https://help.tableau.com/current/server-linux/de-de/cli_maintenance_tsm.htm#tsm3)` wieder her.
    
    Weitere Informationen finden Sie unter [Wiederherstellen von einer Sicherung](https://help.tableau.com/current/server-linux/de-de/db_restore.htm).
4. Replizieren Sie Ihre vorhandene Tableau Server\-Konfiguration manuell.
    
    Bestimmte Aspekte Ihrer Umgebung müssen manuell konfiguriert werden, weil beim Wiederherstellen der Tableau-Datenbank keine Konfigurationsdetails und Anpassungen einbezogen werden.

## Upgrade der Testumgebung

Befolgen Sie die entsprechenden Schritte zum Durchführen des Upgrades Ihrer Testumgebung:

- [Durchführen eines Upgrades von Tableau Server (Linux)](https://help.tableau.com/current/server-linux/de-de/sug_plan.htm)

## Stellen Sie sicher, dass alles wie erwartet funktioniert

Nachdem Sie die neue Version von Tableau Server in Ihrer Testumgebung installiert haben, können Sie diese testen. Sie sollten grundlegende Funktionen und spezielle, für Ihre Organisation wichtige Aspekte des Servers testen. Testen Sie beispielsweise die wichtigsten Abonnements für Ihre Organisation.

Dies sind einige zu berücksichtigende Testbereiche:

- **Serverprozesse** Melden Sie sich als Serveradministrator bei Tableau Server an, und öffnen Sie dann die Seite "Server-Status", um zu überprüfen, ob alle Dienste und Prozesse erwartungsgemäß funktionieren (einschließlich aller zusätzlichen Knoten im Falle einer verteilten Installation).
- **Benutzerzugriff** Überprüfen Sie, ob sich Tableau Server\-Benutzer anmelden können. Testen Sie den normalen Vorgang zur Benutzeranmeldung. Lassen Sie einige Ihrer Benutzer an den Tests teilnehmen, um sicherzustellen, dass sie sich wie erwartet anmelden können und auf dieselben Inhalte zugreifen können, auf die sie in Ihrer Produktionsumgebung zugreifen können.
- **Veröffentlichen von Arbeitsmappen und Datenquellen** Bitten Sie die Benutzer, Arbeitsmappen und Datenquellen von Tableau Desktop zu veröffentlichen, um sicherzustellen, dass auch diese Vorgänge erwartungsgemäß funktionieren.
- **Anzeigen veröffentlichter Arbeitsmappen** Bitten Sie Benutzer, die mit den Inhalten vertraut sind, die veröffentlichten Arbeitsmappen anzuzeigen, um auch hier die ordnungsgemäße Funktionsweise sicherzustellen. Testansichten, die in Webseiten eingebettet sind (z. B. in SharePoint-Seiten)
- **Abonnements und Extraktaktualisierungen** Führen Sie ein paar Extraktaktualisierungen manuell durch, um sicherzustellen, dass diese erfolgreich abgeschlossen werden können. Führen Sie ein paar der wichtigsten geplanten Extraktaktualisierungen durch, um sicherzustellen, dass auch diese ordnungsgemäß abgeschlossen werden.
- **Berechtigungen** Überprüfen Sie, ob alle Berechtigungen für Benutzer und Inhalt nach wie vor wie erwartet festgelegt sind.
- **Befehlszeilenprogramme und APIs** Testen Sie bei Bedarf die Befehlszeilenprogramme (tsm und tabcmd) und den programmgesteuerten Zugriff über APIs.

## Leistungs- und Benutzerakzeptanztests

Verwenden Sie Tools wie Tabjolt, Replayer und Scout, um Leistungs- und Benutzerakzeptanztests in Ihrer Testumgebung durchzuführen. Weitere Informationen zu diesen und weiteren Tools für Leistungstests finden Sie unter [Tools für die Leistungsüberwachung](https://help.tableau.com/current/server-linux/de-de/perf_resources.htm)

## Testen neuer Funktionen

Schauen Sie sich die neuen Funktionen der Version an, auf die Sie das Upgrade durchführen, sowie die Funktionen, die zwischen Ihrer aktuellen Version und der neuen Version hinzugekommen sind. Überlegen Sie sich, wie Sie Benutzern die Vorteile dieser Funktionen in Ihrer Umgebung erklären können.

Weitere Informationen zu neuen Funktionen finden Sie unter see [Tableau Server-Versionshinweise](https://help.tableau.com/current/server-linux/de-de/whatsnew_server.htm).

## Kommunikation zum Upgrade

Der beste Ansatz für ein reibungsloses Upgrade besteht darin, dass Sie Ihre Organisation im Voraus über das geplante Upgrade und die damit verbundenen Auswirkungen informieren. Wenn Ihnen Benutzer beim Testen behilflich sind, machen Sie sich das zunutze und bitten Sie sie um Unterstützung bei der Kommunikation zu den neuen Funktionen, die beim Testen aufgefallen sind. Sie können Benutzern auch Zugriff auf die Testumgebung einrichten, wenn wichtige Personen das Upgrade vor der tatsächlichen Bereitstellung ansehen möchten.