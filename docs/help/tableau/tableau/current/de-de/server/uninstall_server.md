---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e7fd99d41e7acb1003e24afbb2495dc90afb37e6a0ab6dc6610e447fa1988a1
title: Deinstallieren von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/uninstall_server.md
canonical_url: https://help.tableau.com/current/server/de-de/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd6a1cb37cec976db3b0340ce71f8556148d0a7d96727394abcc8872993c97fe
description: Uninstall a version of Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Deinstallieren von Tableau Server

Deinstallieren Sie Tableau nicht vor einem Upgrade. Weitere Informationen zu Upgrades finden Sie unter [Durchführen eines Upgrades von Tableau Server (Windows)](https://help.tableau.com/current/server/de-de/sug_plan.htm).

Ab Version 2018.2 können mehrere Versionen von Tableau Server gleichzeitig installiert sein. Dies ermöglicht Ihnen die Ausführung des Großteils eines Upgrades, während eine vorhandene Version ausgeführt wird, und reduziert Ausfallzeiten und die Auswirkungen auf Benutzer. Nach dem Upgrade können Sie die vorherige Version deinstallieren. Dadurch wird Festplattenspeicherplatz freigegeben. Sie müssen die vorherige Version nicht deinstallieren.

In diesem Artikel wird das Deinstallieren vorheriger Versionen beschrieben, nachdem Sie ein Upgrade auf eine neuere Version durchgeführt haben.

## Deinstallieren und vollständiges Entfernen von Tableau Server

Von Tableau Server für Windows werden zwei primäre "Deinstallationsszenarien" unterstützt:

- **Tableau Server deinstallieren:** _Nachdem Sie ein Upgrade_ auf eine neue Version von Tableau Server vorgenommen haben, können Sie die vorherige Version deinstallieren, um Festplattenspeicherplatz freizugeben. Lesen Sie weiter, um Informationen zum Deinstallieren von Tableau zu erhalten.
- **Entfernen von Tableau Server:** Wenn Sie Tableau Server vollständig von einem Computer entfernen möchten, können Sie ein von Tableau bereitgestelltes Skript verwenden, um Tableau Server und alle zugehörigen Dateien zu entfernen. _Dadurch werden alle Daten und Serverkomponenten entfernt. Dieser Vorgang sollte also nur dann ausgeführt werden, wenn Sie sicher sind, dass Sie den Computer auf einen Zustand vor der Tableau-Installation zurücksetzen möchten._ Dies kann erforderlich sein, wenn der technische Support diesen Schritt im Rahmen einer Fehlerbehebung für ein Installationsproblem empfiehlt. Es wird empfohlen, vor dem Entfernen von Tableau eine Sicherung Ihrer Daten zu erstellen. Speichern Sie die Sicherungsdatei an einem sicheren Speicherort, der nicht Bestandteil Ihrer Tableau-Installation ist. Entfernen Sie Tableau Server vollständig, ohne vorher Versionen zu deinstallieren. Mithilfe des Skripts werden alle vorhandenen Versionen deinstalliert, die auf dem Computer gefunden werden. Wenn Sie die vorhandene Version bereits deinstalliert haben und Tableau nun vollständig entfernen möchten, finden Sie das entsprechende Skript in einem temporären Verzeichnis. Weitere Einzelheiten finden Sie unter [Entfernen von Tableau Server von Ihrem Computer](https://help.tableau.com/current/server/de-de/remove_tableau.htm).

## Deinstallieren einer Tableau Server-Version

Bei einem Upgrade von einer TSM-Version auf eine andere müssen Sie die frühere Version behalten, bis das Upgrade abgeschlossen ist. _Dann_ können Sie sie deinstallieren.

Deinstallieren Sie frühere Versionen von Tableau Server nach einem Upgrade mithilfe der Systemsteuerung. Ab Version 2018.2 können mehrere Versionen von Tableau Server gleichzeitig installiert sein. In der Systemsteuerung sind zwar alle installierten Versionen sichtbar, es wird jedoch nur eine Version ausgeführt (die ausgeführte Version entspricht in der Regel der Version, auf die Sie das Upgrade durchgeführt haben; wenn Sie den Upgrade-Vorgang jedoch nicht abgeschlossen haben, kann dies auch eine frühere Version sein). Nach Abschluss des Upgrades können Sie die vorherige Version deinstallieren.

**Wichtig:** Ab Version 2018.2 wird beim Deinstallieren von Tableau Server keine Sicherung Ihrer Daten erstellt. Als Best Practice empfiehlt es sich, immer eine Sicherung Ihrer Daten zu erstellen, bevor Sie ein Upgrade durchführen oder Tableau deinstallieren. So stellen Sie sicher, dass Sie die Daten bei einer Neuinstallation wiederherstellen können, falls Sie sich dazu entscheiden. Speichern Sie die Sicherung an einem sicheren Speicherort, der nicht Bestandteil Ihrer Tableau-Installation ist.

So deinstallieren Sie eine Version von Tableau Server:

1. Öffnen Sie die Systemsteuerung, klicken Sie auf Programm deinstallieren, und suchen Sie die zu deinstallierende Version.
    
    Stellen Sie sicher, dass Sie die korrekte Version für die Deinstallation auswählen:
    
    - Eine Deinstallation von vorherigen Versionen von Tableau Server hat keinen Einfluss auf die ausgeführte Version und entfernt lediglich nicht benötigte Dateien aus diesen vorherigen Versionen.
    - Deinstallieren Sie **nicht** die aktuelle Version. Durch die Deinstallation der aktuellen, ausgeführten Version von Tableau Server wird der Server angehalten, und serverspezifische Dateien und Ordner werden entfernt. Einige Elemente bleiben jedoch möglicherweise erhalten. Bei der Deinstallation wird keine Sicherung Ihrer Repository-Daten erstellt.
2. Wählen Sie die Tableau Server-Version aus, und klicken Sie auf Deinstallieren.

## Andere Artikel in diesem Abschnitt