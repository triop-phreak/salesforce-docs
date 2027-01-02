---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f7a450af046620fbe7567dc28edb417837bfc45e955f9e0a9e1c7318a83dec1
title: Problembehebung bei der Datenträgerspeichernutzung auf Tableau Server-Knoten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/trouble_disk_space.md
canonical_url: https://help.tableau.com/current/server/de-de/trouble_disk_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6584bd42631f43c81f6ed3c19195ee48b86a5b487292cdec9bfb24c69c99b0f3
description: Troubleshoot and reduce disk space usage on Tableau Server nodes.
---
[Zum Hauptinhalt springen](#main-content)

# Problembehebung bei der Datenträgerspeichernutzung auf Tableau Server-Knoten

Wenn der Speicherplatz eines Tableau Server\-Knotens zur Neige geht, lässt die Leistung nach. Sobald deutlich zu wenig Speicherplatz frei ist, können Fehlfunktionen in Tableau Server auftreten.

Zur Überwachung des freien Datenträgerspeichers konfigurieren Sie Tableau Server für die Überwachung der Festplattenauslastung (standardmäßig aktiviert). Bei Bedarf können Sie auch E-Mail-Benachrichtigungen über zu wenig Datenträgerspeicher aktivieren. Weitere Informationen finden Sie unter [Konfigurieren von Serverereignisbenachrichtigungen](https://help.tableau.com/current/server/de-de/email.htm).

**Hinweis:** Bei der Überwachung des Datenträgerspeichers wird der freie Datenträgerspeicher auf jedem Serverknoten ermittelt. Auch Programme oder Prozesse, die nicht zu Tableau Server gehören, können sich auf den verfügbaren Speicherplatz auswirken.

Sobald sich der freie Datenträgerspeicher für die Tableau Server\-Installation den Grenzwerten annähert, sollten Sie Speicherplatz freigeben. In diesem Abschnitt werden einige mögliche Verfahren vorgestellt. Sie können auch nützliche Informationen in der Tableau-Knowledgebase finden: [After Running Out Of Hard Disk Space A Few Processes Are Not Able To Start](https://help.salesforce.com/s/articleView?id=001471670&type=1 "Knowledgebase-Artikel über fehlenden Festplattenspeicherplatz, der den Start von Prozessen verhindert").

## Anzeigen der Datenträgerspeichernutzung auf Tableau Server\-Knoten

Wenn die Überwachung der Datenträgerspeichernutzung aktiviert ist (die Standardeinstellung), dann können Serveradministratoren in der Verwaltungsanzeige [Server-Festplattenspeicher](https://help.tableau.com/current/server/de-de/adminview_space_all_nodes.htm) die aktuelle Auslastung des Datenträgerspeichers sehen sowie die Nutzungsdaten auf Ihren Tableau Server\-Knoten für einen Monat. In dieser Ansicht können Sie ermitteln, ob die Speichernutzung auf einem Ihrer Serverknoten sprunghaft angestiegen ist oder ob sich die Speichernutzung allmählich verringert hat.

## Bereinigen Tableau Server\-bezogener Dateien

Zur Minimierung des von Tableau Server verwendeten Serverspeicherplatzes können Sie nicht benötigte Dateien bereinigen.

Mit dem Befehl [`tsm maintenance cleanup`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#cleanup) können Sie Protokolldateien, temporäre Dateien und nicht benötigte Einträge in der PostgreSQL-Datenbank entfernen. Sie können ein Archiv erstellen, wenn Sie die Protokolle vor der Bereinigung speichern möchten. Weitere Informationen finden Sie unter [Entfernen überflüssiger Dateien](https://help.tableau.com/current/server/de-de/maintenance_cleanup.htm).

Nach der Bereinigung der Protokolldateien und temporären Dateien können Sie anhand der Verwaltungsansichten ermitteln, welche Arbeitsmappen und Datenquellen den meisten Speicherplatz auf Ihrem Server belegen und ob einige davon nicht verwendet werden. Weitere Informationen finden Sie unter [Verwaltungsansichten](https://help.tableau.com/current/server/de-de/adminview.htm) .

## Reduzieren von Koordinationsdienst-Protokollen

Der Koordinationsdienst kann während des normalen Betriebs eine große Anzahl Transaktionsprotokolle generieren. Standardmäßig sammelt der Koordinationsdienst diese Protokolle und erstellt eine Momentaufnahme für jeweils 100.000 Transaktionsprotokolle. Momentaufnahmen, die älter als fünf Tage sind, werden gelöscht. Wenn weniger als 100.000 Transaktionsprotokolle vorhanden sind, wird keine Momentaufnahme erstellt, und die Protokolle werden bis zum Erreichen des Schwellenwerts für Transaktionsprotokolle beibehalten. Demzufolge kann der Festplattenspeicherplatz knapp werden, während sich die Protokolle anhäufen. Standardmäßig werden die Protokolle und Momentaufnahmen im Tableau Server-Datenverzeichnis gespeichert: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\appzookeeper\<n>\version-2`.

Wenn der Festplattenspeicherplatz aufgrund von alten Transaktionsprotokollen knapp wird, generiert Ihre Tableau Server-Installation möglicherweise weniger als 100.000 Protokolle pro Tag. Mithilfe der Option `zookeeper.config.snapCount` können Sie die Anzahl der zum Auslösen der Erstellung einer Momentaufnahme erforderlichen Protokolle anpassen:

`tsm configuration set -k zookeeper.config.snapCount -v <transaction_log_count>`

`tsm pending-changes apply`

Weitere Informationen finden Sie unter [zookeeper.config.snapCount](https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm#zookeeper_snapCount).

#### Zugriff auf Tableau Server oder TSM-Webschnittstelle nicht möglich, nachdem kein Festplattenspeicherplatz mehr verfügbar ist

Um zu verhindern, dass kein Festplattenspeicherplatz mehr verfügbar ist, sollten Sie Benachrichtigungen für geringen Festplattenspeicherplatz konfigurieren, damit Sie wissen, wenn der Speicherplatz eine vorab bestimmte Größe erreicht. Weitere Informationen finden Sie unter [Konfigurieren von Serverereignisbenachrichtigungen](https://help.tableau.com/current/server/de-de/email.htm).

Wenn kein Festplattenspeicherplatz mehr zur Verfügung steht, können beim Zugreifen auf Tableau Server oder TSM über die Webschnittstelle Probleme auftreten. Löschen Sie zur Behebung dieses Problems irrelevante Dateien, um Festplattenspeicherplatz freizugeben. Erzwingen Sie dann eine erneute Konfiguration des Servers, indem Sie einen nicht vorhandenen Schlüssel festlegen.

1. Öffnen Sie auf dem ersten Knoten als Administrator eine Eingabeaufforderung.
2. Festlegen eines nicht vorhandenen Konfigurationsschlüssels:
    
    `tsm configuration set -k foo -v bar --force-keys`
3. Anwenden der Änderungen zum Erzwingen der erneuten Konfiguration:
    
    `tsm pending-changes apply`

Die Festlegung eines nicht vorhandenen Schlüssels hat keine Auswirkung auf Tableau.