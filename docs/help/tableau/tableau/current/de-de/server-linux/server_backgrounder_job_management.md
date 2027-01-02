---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5c162df34793e59b2eaf26f7ab29329378500f1a9d586d7b65d005fba82f085
title: Verwalten von Hintergrundaufträgen in Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d46e24cefce9ea9b631bf60ad6a32cbe0a2ef58b909178a8799e5787bda0845
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Hintergrundaufträgen in Tableau Server

In Tableau Server können Benutzer Extraktaktualisierungen, Abonnements oder Schemata für die regelmäßige Ausführung planen.Diese geplanten Elemente werden als **Aufgaben**bezeichnet.Der Hintergrundprozess initiiert eindeutige Instanzen dieser Aufgaben, um sie zum geplanten Zeitpunkt auszuführen.Die eindeutigen Instanzen der Aufgaben, die dadurch initiiert werden, werden als **Aufträge**bezeichnet.Aufträge werden auch für Durchläufe erstellt, die manuell initiiert werden. Wählen Sie dazu in der Weboberfläche **Jetzt ausführen** aus. Dieser Vorgang kann auch programmgesteuert über die REST API oder über tabcmd-Befehle erfolgen.

Es wird z.B. eine Extraktaktualisierungsaufgabe erstellt, die täglich um 9:00 Uhr ausgeführt wird.Dies ist eine Aufgabe zur Aktualisierung von Extrakten, und jeden Tag um 9:00 Uhr wird ein Auftrag erstellt, damit der Hintergrundprozesskomponente ausgeführt werden kann.Zusätzlich zu den benutzergenerierten Aufträgen führt die Hintergrundprozesskomponente auch eine Reihe von Systemaufträgen im Namen des Benutzers aus, um allgemeine Tableau-Arbeitsabläufe wie die Generierung von Miniaturansichten zu unterstützen.

Die Ausführung all dieser Aufträge kann dazu führen, dass die Hintergrundprozesskomponente zu verschiedenen Tageszeiten viele Ressourcen verbraucht.Mithilfe des Auftragsverwaltungsfeatures können Server- und Site-Administratoren mehr Details zu diesen Aufträgen abrufen, die auf ihrem Server oder ihrer Seite ausgeführt werden, und Maßnahmen für diese Aufträge ergreifen, um die Verwaltung der Server Ressourcennutzung zu verbessern.Systemaufträge sind nur für Serveradministratoren sichtbar und werden standardmäßig ausgefiltert.

Mithilfe der Einstellungen **Jetzt ausführen** auf der Seite **Allgemeine Einstellungen** können Sie Ihre Ressourcen auch verwalten, indem Sie Benutzern das manuelle Ausführen von Aufträgen erlauben oder verweigern.Standardmäßig ist diese Option so ausgewählt, dass Benutzer Aufträge manuell ausführen können.Deaktivieren Sie das Kontrollkästchen, um zu verhindern, dass Benutzer Aufträge manuell ausführen.Weitere Informationen zum Verwalten von Ressourcen der Hintergrundprozesskomponente finden Sie unter [Tableau Server- Hintergrunder-Prozess](https://help.tableau.com/current/server-linux/de-de/server_process_backgrounder.htm).

Die Seite "Aufträge", die Informationen über Aufträge enthält, kann über das Menü **Existierende Aufgaben** des linken Navigationsmenüs aufgerufen werden.

**Hinweis:** Informationen über Aufträge können nur von Server- und Site-Administratoren eingesehen werden.

## Übersicht

In diesem Thema wird beschrieben, wie Sie die auf der Seite Aufträge angezeigten Informationen anzeigen und verstehen können.

Oben auf der Seite finden Sie eine Übersicht über die Anzahl der **fehlgeschlagenen**, **abgeschlossenen** und **abgebrochenen** Aufträge innerhalb der letzten 24 Stunden.Für Serveradministratoren enthält dies auch Systemaufträge.Das Anwenden von Filtern verändert diese Werte nicht.

![Kontrollkästchen „Systemaufträge anzeigen“ in den Auftragsfilteroptionen.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_management.png)

Zu jedem generierten Auftrag gibt es Angaben zur Auftrags-ID, Auftragsstatus, Priorität, den Typ der Aufgabe, von der der Auftrag generiert wurde, den mit dem Auftrag verknüpften Inhalt, die aktuelle Laufzeit (wenn der Job gerade ausgeführt wird), die aktuelle Warteschlangenzeit (wenn er in der Warteschlange steht) sowie die durchschnittliche Laufzeit und die durchschnittliche Warteschlangenzeit.

Wählen Sie einen Namen in der Spalte **Inhalt** aus, um auf die Seite dieses Inhalts zu gelangen.Wenn der Inhalt gelöscht wurde, zeigt die Spalte **Inhalt** weder einen Namen noch einen Link an.Für Aufträge, die nicht mit Inhalten verknüpft sind (z. B. Systemaufträge), wird ein Bindestrich (-) angezeigt.

Tableau zeichnet historische Laufzeiten und Warteschlangenzeiten auf, um die durchschnittlichen Laufzeiten und die durchschnittlichen Warteschlangenzeiten zu berechnen.Sowohl die durchschnittlichen Laufzeiten als auch die durchschnittlichen Wartezeiten werden als gewichtete Durchschnittswerte unter Verwendung der folgenden Formel berechnet: ((aktuelle Laufzeit oder Durchschnitt der Wartezeiten x 4) + letzte Laufzeit oder Wartezeit) / 5.

Für weitere Informationen zu einem Auftrag und dessen Aufgabe wählen Sie die Auftrags-ID aus, um die Seite Aufgabendetails zu öffnen.Sie können die Auftrags-ID auch verwenden, um den Auftrag in Verwaltungsansichten zu finden oder um die [Workgroups-Datenbank](https://tableau.github.io/tableau-data-dictionary/2019.4/data_dictionary.htm) abzufragen.

> [!IMPORTANT]
> 
> **Wichtig:** Aufträge, die innerhalb der letzten 24 Stunden vor einem Upgrade auf Tableau Server 2019.4 vorhanden waren, verfügen nicht über Daten für **die durchschnittliche Warteschlangenzeit**, die **durchschnittliche Laufzeit**, die **letzte erfolgreiche Ausführung** und den **Auftragsersteller** auf der Seite **Aufträge**.

### Aufgabendetails

Ab Version 2026.3.0 zeigt die Seite **Aufgabendetails** Informationen zu der Aufgabe und dem Ausführungsverlauf eines Auftrags aus den letzten 30 Tagen an.Verwenden Sie diese Seite, um sicherzustellen, dass eine Aufgabe wie erwartet ausgeführt wird.Wenn ein Problem auftritt, können Sie herausfinden, warum ein Auftrag fehlgeschlagen ist und wem der Inhalt gehört, oder um nach Mustern (wie wiederholte Fehler oder längere Wartezeiten in der Warteschlange) zu suchen.

Sie können die Seite **Aufgabendetails** von der Seite „Aufträge“ aus auf zwei Arten öffnen:

- Wählen Sie eine Auftrags-ID aus.
- Klicken Sie auf die drei Punkte neben der Auftrags-ID, und wählen Sie dann **Details anzeigen** aus.

**Hinweis:** Wenn der mit einem Auftrag verknüpfte Inhalt gelöscht wurde und Sie die Auftrags-ID auswählen, wird anstelle der Seite „Aufgabendetails“ ein Dialogfeld geöffnet.

![Eine Seite „Aufgabendetails“, die Aufgabeneinstellungen und eine Tabelle mit dem Verlauf der Auftragsausführung anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/task_details.png)

Oben auf der Seite sehen Sie Informationen zu der Aufgabe:

- **Inhalt**: Der Inhalt, der der Aufgabe zugeordnet ist.Wählen Sie den Namen aus, um auf die Seite des Inhalts zu gelangen.
- **Besitzer des Inhalts**: Der Benutzer, der Besitzer des Inhalts ist.
- **Projekt**: Das Projekt, das den Inhalt enthält.
- **Site**: Die Site, die den Inhalt enthält.
- **Letzte erfolgreiche Ausführung**: Der Zeitpunkt (Datum und Uhrzeit), zu dem die Aufgabe zum letzten Mal erfolgreich ausgeführt wurde.
- **Datum und Uhrzeit der nächsten Ausführung**: Der Zeitpunkt (Datum und Uhrzeit), zu dem die Aufgabe das nächste Mal ausgeführt werden soll.
- **Durchschnittliche Dauer der Ausführung**: Die durchschnittliche Zeit, die die Aufträge der Aufgabe zur Ausführung benötigen, berechnet als gewichteter Durchschnitt der letzten Aufträge der Aufgabe.
- **Durchschnittliche Warteschlangenzeit**: Die durchschnittliche Zeit, die die Aufträge der Aufgabe in der Warteschlange warten, bevor sie gestartet werden, berechnet auf die gleiche Weise wie die durchschnittliche Laufzeit.
- **Aufgabentyp**: Die Art der Aufgabe, z. B. eine Extraktaktualisierung, ein Abonnement oder ein Schema.
- **Zeitplan**: Wie oft die Aufgabe ausgeführt wird, einschließlich der Uhrzeit und Zeitzone.
- **Priorität**: Die Priorität der Aufgabe.Je niedriger die Zahl, umso höher die Priorität.
- **Aufgabenersteller**: Der Benutzer, der die Aufgabe erstellt hat.

In dem Abschnitt **Verlauf der Auftragsausführung** wird jeder Auftrag aufgeführt, den die Aufgabe in den letzten 30 Tagen generiert hat, beginnend mit dem neuesten Auftrag.Scrollen Sie nach unten, um ältere Aufträge zu laden.Zu jedem Auftrag werden die folgenden Informationen angezeigt:

- **Auftrags-ID**: Die ID-Nummer des Auftrags.Verwenden Sie diese Nummer, um den Auftrag in Verwaltungsansichten zu finden.
- **Auftrags-LUID**: Die eindeutige Kennung des Auftrags.Verwenden Sie diese Angabe, um in der REST API auf den Auftrag zu verweisen.
- **Status**: Der Status des Auftrags (z. B. „Abgeschlossen“, „Fehlgeschlagen“ oder „Abgebrochen“).
- **Details**: Meldungen zu dem Auftrag.Ein Abonnementauftrag zeigt beispielsweise an, wie viele Ansichten erfolgreich gesendet wurden.Weitere Nachrichten enthalten einen Fehlergrund, eine Nachricht bezüglich einer Verzögerung oder den Grund, warum der Auftrag abgebrochen wurde.
- **Geplant um**: Der Zeitpunkt (Datum und Uhrzeit), zu dem der Auftrag ausgeführt werden sollte.
- **Gestartet um**: Der Zeitpunkt (Datum und Uhrzeit), zu dem der Auftrag gestartet wurde.
- **Abgeschlossen um**: Der Zeitpunkt (Datum und Uhrzeit), zu dem der Auftrag abgeschlossen wurde.
- **Wartezeit**: Die Zeit, die der Auftrag in der Warteschlange warten musste, bevor er gestartet wurde.
- **Laufzeit**: Die Zeit, die zum Ausführen des Auftrags erforderlich war.

### Aufgabentypen

Es gibt verschiedene Arten von Aufgaben:

- Extrakte: Dazu gehören Extrakterstellung, inkrementelle Extraktaktualisierungen und vollständige Extraktaktualisierungen.Extrakte können nach einem Zeitplan oder manuell per **Jetzt ausführen** ausgeführt werden.Weitere Informationen zu Extraktaktualisierungen finden Sie unter [Schnellstart: Aktualisieren von Extrakten gemäß Zeitplan](https://help.tableau.com/current/server-linux/de-de/qs_refresh_extracts.htm).
- Abonnements: Enthält Abonnements für Arbeitsmappen und Ansichten.Subscriptions können nach einem Zeitplan ausgeführt werden oder wenn Daten aktualisiert werden.Weitere Informationen finden Sie unter [Einrichten einer Site für Abonnements](https://help.tableau.com/current/server-linux/de-de/subscribe.htm).
- Schema: Dazu gehören geplante Schemas und manuelle Schemaausführungen.Unter [Auftragslaufzeitkapazität](https://help.tableau.com/current/online/de-de/to_site_capacity.htm) finden Sie Informationen zur maximalen Laufzeit für Schemas und unter [Kapazität für gleichzeitige Aufträge](https://help.tableau.com/current/online/de-de/to_site_capacity.htm) zu Kapazitätslimits beim Ausführen gleichzeitiger Schemaaufträge.Das Planen von mehr Schemata als der Anzahl der Ressourcenblöcke, die Sie haben, kann zu einem Fehler führen.Siehe den Knowledgebase-Artikel [Schemaauftrag ausstehend](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=de-de) für mehr Informationen.
- Verschlüsselung: Enthält Folgendes:
    
    - Extrahieren von Verschlüsselung und Entschlüsselung
    - Schemaverschlüsselung und -entschlüsselung
    - Re-Schlüssel-Extrakte und -Schemata
- System: Umfasst alle Systemaufträge, die die Hintergrundprozesskomponente im Hintergrund verarbeitet, um Tableau Server zu unterstützen.

### Filter

Sie können filtern, um nur bestimmte Aufträge zu sehen.Die verfügbaren Filter sind nach Auftragsstatustyp, Aufgabentyp und Zeitraum sortiert.Für den Zeitbereichsfilter können Sie zwischen einer und 24 Stunden in vier Stundenschritten wählen.Die Option zum Filtern in Systemaufträgen ist verfügbar, wenn Sie Serveradministrator sind.

## Aufträge abbrechen

Extraktaktualisierungen, Abonnements und Schemaausführungsaufträge können abgebrochen werden.Sie können nur einen Auftrag auf einmal stornieren, und die Auswahl mehrerer Aufträge auf einmal für die Stornierung wird nicht unterstützt.

Wenn Sie einen Auftrag abbrechen, wird eine E-Mail mit dem Zeitpunkt, zu dem der Auftrag abgebrochen wurde, sowie dem betroffenen Inhalt und der Zeit, zu der der Auftrag ausgeführt wurde, bevor er abgebrochen wurde, an die Empfänger gesendet, die Sie im Dialogfeld **Auftrag abbrechen** auswählen.Darüber hinaus können Sie Ihre benutzerdefinierten Notizen hinzufügen, um in die E-Mail aufgenommen zu werden.

Wenn Sie keine Empfänger auswählen, wird der Auftrag abgebrochen, es wird jedoch keine E-Mail gesendet.

Um einen Auftrag abzubrechen, wählen Sie die drei Punkte neben der „Auftrags-ID“ aus, und verwenden Sie dann das Dialogfeld, um den Auftrag abzubrechen:

![Schaltfläche „Abbrechen“.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_cancel.png)

![Dialogfeld „Auftrag abbrechen“ mit hervorgehobenem Kontrollkästchen zum Senden einer E-Mail über abgebrochene Aufträge an Site-Administratoren.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_cancel_dialog.png)

## Status

Es gibt sieben Statusarten, in denen sich Aufträge befinden können. Wenn Sie mit der Maus über jeden Status fahren, werden relevantere Informationen angezeigt.

- **Abgeschlossen:** Dieser Auftrag wird als **erfolgreich abgeschlossen** angezeigt und Sie sehen in Quickinfo die Zeit, zu der der Auftrag abgeschlossen wurde. Quickinfo wird angezeigt, wenn Sie mit der Maus über den Status fahren.
    
    ![Neben dem Wort „Abgeschlossen“ wird ein grünes Häkchen angezeigt.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_completed.png)
    
    ![Eine Meldung zeigt an, dass ein Auftrag am 13. Juni 2019 um 10:23 Uhr erfolgreich abgeschlossen wurde.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_completed_tootip.png)
- **In Bearbeitung:** Dieser Auftrag wird als **In Bearbeitung**angezeigt.Wenn Sie mit der Maus über den Status fahren, wird in der Quickinfo angezeigt, wie lange der Auftrag bereits ausgeführt wurde.
    
    ![Symbol „In Bearbeitung“.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_inprogress.png)
    
    ![Ein Tooltip, der die Laufzeit des laufenden Auftrags anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_inprogress_tooltip.png)
- **In Bearbeitung:** Dieser Auftrag ist **in Bearbeitung**, wird aber **verspätet abgeschlossen**.Tableau verfolgt die durchschnittlichen Laufzeiten für den gleichen Auftrag. Wenn die aktuelle Laufzeit länger als die durchschnittliche Laufzeit ist, wird diese als verspätet betrachtet.Die Zeiten, in denen der Auftrag überdurchschnittlich lange ausgeführt wurde, und seine durchschnittliche Laufzeit werden in der Quickinfo angezeigt. Die Quickinfo wird angezeigt, wenn Sie mit der Maus über den Status fahren.
    
    ![Symbol „In Bearbeitung“, das darauf hinweist, dass die Ausführungszeit des Auftrags länger ist als bei vorherigen Ausführungen.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_late.png)
    
    ![Ein Tooltip, der die Laufzeit des laufenden Auftrags anzeigt, die die vorherigen Laufzeiten überschreitet.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_late_tooltip.png)
- **Ausstehend:** Dieser Auftrag ist derzeit **Ausstehend** und wartet darauf, ausgeführt zu werden, wenn die Kapazität der Hintergrundprozesskomponente verfügbar ist.In der QuickInfo, die angezeigt wird, wenn Sie den Mauszeiger über den Status halten, wird angegeben, wie lange der Auftrag bereits in der Warteschlange ist.
    
    ![Symbol „Auftrag in Warteschlange“.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_queued.png)
    
    ![Ein Tooltip, der die laufende Wartezeit anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_queued_tooltip.png)
- **Ausstehend:** Das Schema kann nicht ausgeführt werden, da die Anzahl der Ressourcenblöcke geringer ist als die Anzahl der von Ihnen geplanten Schemata und die Site ihr Parallelitätslimit erreicht hat.
    
    ![Symbol „Auftrag in Warteschlange“.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_queued.png)
    
    ![Eine Benachrichtigung mit dem Hinweis, dass ein Auftrag in der Warteschlange nicht ausgeführt werden kann, da die Site ihr Limit für gleichzeitige Extraktaktualisierungen erreicht hat.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_pending_flow.png)
- **Ausstehend:** Dieser Auftrag ist derzeit **ausstehend**, wird aber **verspätet abgeschlossen**.Tableau protokolliert die durchschnittlichen Wartezeiten für denselben Auftrag. Wenn die aktuelle Wartezeit länger als die durchschnittliche Wartezeit ist, wird davon ausgegangen, dass sie zu spät ausgeführt wird.Die Zeiten, in denen der Auftrag überdurchschnittlich lange in der Warteschlange gestanden hat, werden in der Quickinfo angezeigt. Die Quickinfo wird angezeigt, wenn Sie mit der Maus über den Status fahren.
    
    ![Das Symbol „Auftrag in Warteschlange“ weist auf eine längere Wartezeit als bei vorherigen Ausführungen hin.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_queued_late.png)
    
    ![Ein Tooltip, der die laufende Wartezeit anzeigt, die die vorherigen Wartezeiten überschreitet.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_queued_late_toolip.png)
- **Abgebrochen:** Dieser Auftrag wurde von einem Server- oder Standortadministrator **abgebrochen**.Die Zeit, zu der der Auftrag abgebrochen wurde und wie lange er vor dem Abbrechen ausgeführt wurde, wird in der QuickInfo angegeben, die angezeigt wird, wenn Sie den Mauszeiger über den Status bewegen.
    
    ![Ein gelbes Ausrufezeichen und das Wort „Abgebrochen“.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_canceled.png)
    
    ![Eine Meldung weist darauf hin, dass ein Auftrag am 11. Juni 2019 um 21:55 Uhr nach einer Laufzeit von 29,5 Minuten abgebrochen wurde.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_canceled_tooltip.png)
- **Fehlgeschlagen:** Dieser Auftrag wird als **Fehlgeschlagen** angezeigt.Die Zeit, zu der der Auftrag fehlgeschlagen ist, wie lange er ausgeführt wurde, bevor er fehlgeschlagen ist, und warum der Autrag fehlgeschlagen ist, finden Sie in der QuickInfo, die angezeigt wird, wenn Sie den Mauszeiger über den Status bewegen.
    
    ![Ein rotes Ausrufezeichen neben dem Wort „Fehlgeschlagen“.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_failed.png)
    
    ![Die Meldung zeigt an, dass ein Auftrag am 11. Juni 2019 um 4:23 Uhr nach 51,6 Minuten Laufzeit aufgrund ungültiger Anmeldeinformationen fehlgeschlagen ist.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_failed_tooltip.png)
- **Ausgesetzt:** Dieser Auftrag wird mit einem Pause-Symbol als **Fehlgeschlagen** angezeigt.Wenn der Auftrag fünfmal hintereinander fehlschlägt, wird der Auftrag ausgesetzt.Ausgesetzte Aufgaben sind weiterhin verfügbar, aber Hintergrundprozesse erstellen erst dann Aufträge für diese Aufgaben, wenn sie vom Benutzer fortgesetzt werden.
    
    ![Symbol „Auftrag ausgesetzt“.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_suspended.png)
    
    ![Ein Tooltip, der erklärt, dass Aufträge für angehaltene Aufgaben nicht ausgeführt werden können.](/tableau/current/de-de/server-linux/de-de/Img/backgrounder_job_suspended_details.png)