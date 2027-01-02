---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a5d273ad18ba3f5b6d00b6688539f6235d282f8756cae66640b26fb8f441c81
title: Planen von Extraktaktualisierungen für eine virtuelle Verbindung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/online/de-de/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acdb0ca13940126fee3017cea5bba7ec4b038c8fd238d813ef4c421e738acb31
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Planen von Extraktaktualisierungen für eine virtuelle Verbindung

Einer der Vorteile virtueller Verbindungen besteht darin, dass derselbe Extrakt mehrfach verwendet werden kann, wodurch die Datenvermehrung reduziert und redundante Extraktaktualisierungsaufträge vermieden werden. Nachdem Sie die Verbindung veröffentlicht haben, können Sie für die Tabellen in Ihrer Verbindung einen Zeitplan für Extraktaktualisierungen erstellen, um zu gewährleisten, dass für alle Inhalte, die eine virtuelle Verbindung verwenden, die Extraktdaten aktuell sind.

Sie können auch Extraktaktualisierungen von Datenquellen und Arbeitsmappen planen, die virtuelle Verbindungen nutzen. Informationen dazu finden Sie unter [Planen von Aktualisierungen in Tableau Cloud](https://help.tableau.com/current/online/de-de/schedule_add.htm) und [Aktualisieren von Daten nach einem Zeitplan](https://help.tableau.com/current/server/de-de/schedule_add.htm) (Tableau Server).

## Extrahieren von Tabellen

Informationen dazu finden Sie unter [Extrahieren von Tabellendaten](https://help.tableau.com/current/online/de-de/dm_vconn_create_conn.htm#vconn_extract_table_data).

## Planen von Extraktaktualisierungen in Tableau Cloud

1. Navigieren Sie zur Seite für virtuelle Verbindungen. (Klicken Sie auf der Startseite oder der Seite Untersuchen im Dropdown-Menü auf Virtuelle Verbindungen und wählen Sie dann Ihre virtuelle Verbindung aus).
2. Oben auf der Seite sollte eine Überschrift Daten sind Extrakt stehen. Wenn es heißt Daten sind live, aktualisieren Sie Ihren Browser.
3. Wählen Sie die Registerkarte Geplante Aufgaben aus und klicken Sie auf +Neue Aufgabe.
4. Das Dialogfeld Geplante Aufgabe erstellen öffnet sich. Das Dialogfeld Geplante Aufgabe erstellen sieht in Tableau Server anders aus als in Tableau Cloud. Wenn Sie Tableau Server verwenden, finden Sie weitere Informationen unter [Planen von Extraktaktualisierungen für eine virtuelle Verbindung](https://help.tableau.com/current/server/de-de/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-server) in der Tableau Server-Produkthilfe.
5. Wählen Sie die Aktualisierungshäufigkeit mithilfe der Dropdown-Menüs für Wiederholungen, Alle und Um aus. Verwenden Sie die Schaltflächen unter An, um die Wochentage auszuwählen.
6. Wenn mehrere Tabellen Extrakte verwenden, wählen Sie Abhängig oder Unabhängig.
    - Abhängig bedeutet, dass keiner der Auszüge aktualisiert wird, wenn der Aktualisierungsjob für die Auszüge einer oder mehrerer Tabellen fehlschlägt.
    - Unabhängig bedeutet, dass der Erfolg oder Misserfolg des Extraktionsauftrags einer Tabelle keinen Einfluss darauf hat, ob die Auszüge anderer Tabellen aktualisiert werden oder nicht.
7. Wählen Sie einen Aktualisierungstyp. Sie können die Art des Extrakts im virtuellen Verbindungseditor konfigurieren. Weitere Informationen finden Sie im Abschnitt „Inkrementelle Extrakte“ auf der Seite [Erstellen einer virtuellen Verbindung](https://help.tableau.com/current/online/de-de/dm_vconn_create_conn.htm#incremental-extract).
    - Voll bedeutet, dass vollständige Extraktaktualisierungsaufträge für alle Extrakte in der virtuellen Verbindung ausgeführt werden, unabhängig davon, ob sie für die vollständige oder inkrementelle Extraktaktualisierung konfiguriert sind.
    - Inkrementell bedeutet, dass inkrementelle Extraktaktualisierungsaufträge für alle inkrementellen Extrakte in der virtuellen Verbindung ausgeführt werden. Für alle anderen Extrakte in der virtuellen Verbindung werden vollständige Extraktaktualisierungsaufträge ausgeführt.
8. Wâhlen Sie Tabellen hinzufügen oder bearbeiten, um die Tabellen auszuwählen, die Sie aktualisieren möchten.
9. Wählen Sie OK.
10. Wählen Sie Übernehmen aus.
![](/tableau/current/de-de/online/de-de/Img/dm_vconn_online_extract_sched.png)

Virtuelle Verbindungen, die eine Verbindung zu privaten Netzwerkdaten herstellen, verwenden Tableau Bridge, um die Daten auf dem neuesten Stand zu halten. Weitere Informationen finden Sie unter [Konfigurieren und Verwalten des Bridge-Client-Pools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm).

## Zeitüberschreitungslimit für Extraktaktualisierungen

Um sicherzustellen, dass lang andauernde Aktualisierungsaufgaben nicht alle Systemressourcen in Anspruch nehmen und Aktualisierungen anderer Extrakte auf Ihrer Site nicht verhindern, unterliegen Extraktaktualisierungen für eine virtuelle Verbindung einer zweistündigen Zeitbegrenzung. Weitere Informationen zum Zeitüberschreitungslimit für Aktualisierungsaufgaben und Vorschläge zum Beheben dieser Fehler finden Sie unter [Zeitüberschreitungslimit für Extraktaktualisierungen](https://help.tableau.com/current/online/de-de/schedule_add.htm#timeout). Hinweis: Ab der Tableau Cloud-Version vom Juni 2024 und Tableau Server 2024.2 unterstützen virtuelle Verbindungen die inkrementelle Aktualisierung von Tabellenextrakten. Vor dieser Version haben virtuelle Verbindungen nur vollständige Aktualisierungen unterstützt.

## Wer kann dies tun?

Um eine virtuelle Verbindung zu veröffentlichen oder Berechtigungen festzulegen, müssen Sie

- über Anmeldeinformationen für die Datenbank verfügen, mit der die virtuelle Verbindung eine Verbindung herstellt, und
- ein Server- oder Site-Administrator oder Creator sein.

## Nächster Schritt

Nachdem Sie Extraktaktualisierungen für eine virtuelle Verbindung geplant haben, können Sie [Verwenden einer virtuellen Verbindung](https://help.tableau.com/current/online/de-de/dm_vconn_use.htm).[Verwenden einer virtuellen Verbindung](https://help.tableau.com/current/online/de-de/dm_vconn_use.htm)