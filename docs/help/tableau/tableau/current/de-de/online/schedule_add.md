---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1aaf4031c06b85b26023bfd21fc3b64d98d01e811c0d93ffdf775ee993a5b607
title: Planen von Aktualisierungen in Tableau Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/schedule_add.md
canonical_url: https://help.tableau.com/current/online/de-de/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8da374eaa1c42e8d91b3807df628e53e56b823fad1b0584f5e3e759427f7d40
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Planen von Aktualisierungen in Tableau Cloud

Für Extrakte von Cloud-gehosteten Daten können Sie Aktualisierungsaufgaben direkt in Tableau Cloud planen.Dies gilt beispielsweise für Extrakte der folgenden Datentypen:

- Salesforce.com oder Google Analytics.
- Google BigQuery oder Amazon Redshift, wenn keine Live-Verbindung verwendet werden soll.Für lokales Redshift müssen Sie Tableau Bridge verwenden.
- SQL-basierte Daten oder andere Daten, die auf Cloud-Plattformen gehostet werden (z. B. Amazon RDS, Microsoft Azure oder Google Cloud Platform), wenn keine Live-Verbindung verwendet werden soll oder wenn Live-Verbindungen für die betreffende Datenquelle nicht unterstützt werden.
    
    Eine Liste der unterstützten Datenquellen finden Sie unter [Zulassen von Direktverbindungen zu Daten, die auf einer Cloud-Plattform gehostet werden](https://help.tableau.com/current/online/de-de/to_connect_live_sql.htm).

Zeitpläne sind auch verfügbar, wenn Sie die Extraktaktualisierung mit Tableau Bridge erstellen.Weitere Informationen finden Sie unter [Einrichten eines Aktualisierungszeitplans in privaten Netzwerken](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm).

**Hinweise:**

- Weitere Informationen zur Aktualisierung von Extrakten von Microsoft Excel, SQL Server oder anderen Daten, auf die Tableau Cloud nicht direkt zugreifen kann, finden Sie unter [Konnektivität mit Bridge](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm).
- Ihre Tableau Cloud-Site verfügt über die Kapazität, um alle Analyseanforderungen Ihrer Benutzer zu unterstützen.Die Kapazität einer Site umfasst die Speicherkapazität und Aufgaben, die auf der Site unter anderem für Extrakte ausgeführt werden müssen.Weitere Informationen finden Sie unter [Kapazität von Tableau Cloud](https://help.tableau.com/current/online/de-de/to_site_capacity.htm).

## Erstellen eines Aktualisierungszeitplans

Wichtig!

- Die Option **Jetzt ausführen** ist nicht mehr im Dialogfeld **Erstellen einer Extraktaktualisierung** verfügbar.Die Option **Jetzt ausführen** wird jetzt im Dropdown-Menü **Aktionen** aufgeführt.
- Sie können Aufgaben nicht so konfigurieren, dass sie sequenziell (seriell) ausgeführt werden.Stattdessen können Sie die Startzeit für die Extraktaktualisierungen staffeln, damit die Aufgaben nacheinander ausgeführt werden.
- Wenn Sie Ihre vorhandenen Aufgaben zu benutzerdefinierten Zeitplänen migrieren, beachten Sie bitte, dass sie, sofern Sie Ihre Startzeiten für diese Aufgaben nicht ändern, parallel ausgeführt werden, was möglicherweise nicht gewünscht ist.
- Wenn Sie mehrere Extraktaktualisierungen für dieselbe Arbeitsmappe oder veröffentlichte Datenquelle planen, werden die Aufträge nacheinander (seriell) ausgeführt, wobei jeder darauf wartet, dass der vorherige abgeschlossen ist.

1. Wenn Sie bei Tableau Cloud angemeldet sind, wählen Sie im linken Navigationsbereich "Durchsuchen" und anschließend, je nach Art des zu aktualisierenden Inhalts, "Alle Arbeitsmappen" oder "Alle Datenquellen" aus dem Dropdown-Menü aus.
2. Aktivieren Sie das Kontrollkästchen für die zu aktualisierende Arbeitsmappe oder Datenquelle und wählen Sie dann **Aktionen > Extraktaktualisierung** aus.
3. Wählen Sie „Eine Aktualisierung planen“ im Dialogfeld „Extraktaktualisierung“ aus, und führen Sie die folgenden Schritte aus:
    
    ![Ein Formular zum Einrichten einer Datenaktualisierung mit Optionen zum Konfigurieren von Häufigkeit, Uhrzeit und Tag.](/tableau/current/de-de/online/de-de/Img/online-custom-extract-refresh-dialog.png)
    
    - **Aktualisierungstyp:** Wählen Sie den gewünschten Aktualisierungstyp aus.Eine vollständige Aktualisierung wird standardmäßig durchgeführt.Die inkrementelle Aktualisierung ist nur verfügbar, wenn Sie sie in Tableau Desktop oder der Webdokumenterstellung in Tableau Cloud konfiguriert haben, bevor das Extrakt veröffentlicht wurde.Wenn Sie eine von mehreren Arbeitsmappen oder Datenquellen auswählen, die für die vollständige Aktualisierung festgelegt wurden, ist die Option zum Auswählen der inkrementellen Aktualisierung deaktiviert.Weitere Informationen finden Sie unter [Aktualisieren von Extrakten](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm) in der Tableau-Hilfe.
    - **Häufigkeit aktualisieren:** Richten Sie die Häufigkeit ein, mit der der Extrakt aktualisiert wird.Sie können eine stündliche, tägliche, wöchentliche oder monatliche Frequenz für die Ausführung festlegen.Die Zeit- und Tagesintervalle hängen von der Wiederholungsfrequenz ab, die Sie wie unten beschrieben auswählen:
        
        - **Stündlich:** Die verfügbare Häufigkeit ist jede Stunde von einem bestimmten Zeitpunkt bis zu einem bestimmten Zeitpunkt.Dies bedeutet, dass die Aufgabe während der angegebenen Zeit stündlich ausgeführt wird.
        - **Täglich:** Die verfügbaren Häufigkeiten sind alle zwei, vier, sechs, acht oder zwölf Stunden, oder nur einmal am Tag.Sie können auch zusätzlich zu den Start- und Endzeiten einen oder mehrere Wochentage auswählen.Dies bedeutet, dass Sie eine Aufgabe an allen oder an bestimmten Wochentagen in bestimmten Stundenintervallen oder einmal täglich ausführen können.
        - **Wöchentlich:** Die verfügbare Frequenz beträgt einen Tag in der Woche zu einem bestimmten Zeitpunkt.Dies bedeutet, dass Sie die Aufgabe einmal pro Woche an einem bestimmten Tag der Woche zu einem bestimmten Zeitpunkt ausführen können.
        - **Monatlich:** Diese Häufigkeit können Sie auf zwei verschiedene Arten einrichten:
            
            1. Sie können **Tag** als Häufigkeitsintervall auswählen – was es Ihnen dann ermöglicht, bestimmte Tage des Monats auszuwählen.Sie können z. B. die Aufgabe auswählen, die am 2., 15. und 28. eines jeden Monats um 14:45 Uhr ausgeführt werden soll.
            2. Sie können auch beispielsweise für den ersten, zweiten, dritten, vierten, fünften und letzten Tag der Woche einen bestimmten Zeitpunkt auswählen.Sie können die Aufgabe z. B. jeden zweiten Mittwoch im Monat um 14:45 Uhr ausführen.

## Aktualisieren eines vorhandenen Zeitplans

Wenn Sie Änderungen an einem vorhandenen Zeitplan vornehmen, wählen Sie nicht mehr aus einer Liste vorhandener Zeitpläne aus, sondern ändern direkt die Wiederholung im Zeitplan.

## Zeitüberschreitungslimit für Extraktaktualisierungen

Um sicherzustellen, dass Aktualisierungsaufgaben mit langer Ausführungsdauer nicht alle Systemressourcen verbrauchen und dass Aktualisierungen anderer Extrakte auf Ihrer Site nicht verhindert werden, erzwingt Tableau Cloud ein Zeitlimit, das auch als Zeitüberschreitungslimit bezeichnet wird, von 7200 Sekunden (120 Minuten bzw. zwei Stunden) für Aktualisierungsaufgaben.Das Zeitüberschreitungslimit ist die längste verfügbare Zeit für einen einzelnen Extrakt, um eine Aktualisierung abzuschließen, bevor sie abgebrochen wird.Das Zeitüberschreitungslimit kann nicht konfiguriert werden.

### Einhalten des Zeitüberschreitungslimits

Obwohl das Zeitüberschreitungslimit eher selten erreicht wird, können Sie beim Arbeiten in einer extraktlastigen Umgebung einige Änderungen an Ihren Extrakten vornehmen, um das Erreichen des Zeitüberschreitungslimits zu verhindern.

- [Planen von Aktualisierungen in Tableau Cloud](#hyper)
- [Einrichten inkrementeller Aktualisierungen](#incremental)
- [Reduzieren der Größe von Extrakten](#size)
- [Verwenden einer alternativen Methode zum Aktualisieren von Extrakten](#altmethod)
- [Planen von Aktualisierungen zu einer anderen Zeit](#difftime)

#### Einrichten inkrementeller Aktualisierungen

Sie sollten Ihre Extrakte so konfigurieren, dass sie beim Ausführen einer Aktualisierungsaufgabe grundsätzlich inkrementell und nicht vollständig aktualisiert werden.

Standardmäßig sind Extrakte so eingerichtet, dass sie vollständig aktualisiert werden.Obwohl eine vollständige Aktualisierung eine exakte Kopie der Daten liefert, kann eine vollständige Aktualisierung lange dauern.Um die für die Aktualisierung eines Extrakts nötige Zeit zu reduzieren, sollten Sie stattdessen eine inkrementelle Aktualisierung Ihrer Extrakte einrichten.Weitere Informationen dazu finden Sie unter [Konfigurieren einer inkrementellen Extraktaktualisierung](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm#incremental) in der Tableau-Hilfe.

**Hinweis:** Sie müssen die inkrementelle Aktualisierung einrichten, bevor Sie ein Extrakt in Tableau Cloud veröffentlichen.Nach der Veröffentlichung können Sie dann im Dialogfeld "Extraktaktualisierung erstellen" die Option "Inkrementelle Aktualisierung" auswählen.

#### Reduzieren der Größe von Extrakten

Sie können den Abschluss von Aktualisierungsaufgaben beschleunigen, indem Sie die Größe Ihrer Extrakte reduzieren.

Zum Verringern der Extraktgröße gibt es zwei gängige Methoden: Ausblenden aller nicht verwendeten Felder und Verwenden von Datenquellenfiltern zum.

- **Nicht verwendete Felder ausblenden:** In der Datenquelle ausgeblendete Felder werden bei der Erstellung des Extrakts ausgeschlossen.Informationen zum Ausblenden von Feldern beim Erstellen des Extrakts finden Sie unter [Erstellen eines Extrakts](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm#extract) in der Tableau-Hilfe.
- **Datenquellenfilter hinzufügen:** Sie können die Anzahl an Zeilen in Ihrem Extrakt verringern, indem Sie einen Datenquellenfilter hinzufügen.Weitere Informationen finden Sie unter [Filtern von Daten aus Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/filtering_datasource.htm) in der Tableau-Hilfe.

**Hinweis:** Sie müssen alle nicht verwendeten Felder ausblenden oder Datenquellenfilter hinzufügen, bevor Sie den Extrakt in Tableau Cloud veröffentlichen.

#### Verwenden einer alternativen Methode zum Aktualisieren von Extrakten

Falls möglich, sollten Sie Ihre Extrakte außerhalb von Tableau Cloud aktualisieren.

- **Tableau Desktop:** Sie können veröffentlichte Extrakte aus Tableau Desktop manuell aktualisieren.Weitere Informationen finden Sie unter [Aktualisieren veröffentlichter Extrakte über Tableau Desktop](https://help.tableau.com/current/online/de-de/to_refresh_desktop.htm).
- **Tableau Bridge:** Je nach Datenquelle können Sie Tableau Bridge zum Einrichten und Aktualisieren von veröffentlichten Extrakten nach einem Zeitplan verwenden.Weitere Informationen dazu finden Sie unter [Verwenden von Bridge, um Daten auf dem neuesten Stand zu halten](https://help.tableau.com/current/online/de-de/qs_refresh_local_data.htm).
- **Tableau Data Extract-Befehlszeilenprogramm (veraltet):** Je nach der Datenquelle können Sie das in Tableau Desktop enthaltene Befehlszeilenprogramm verwenden, um veröffentlichte Extrakte programmgesteuert zu aktualisieren.Weitere Informationen dazu finden Sie unter [Automatisieren von Extrakt-Aktualisierungsaufgaben über die Befehlszeile](https://help.tableau.com/current/online/de-de/to_refresh_extract_commandline.htm).
    
    **Veraltet ab Oktober 2022:** Dieses Dienstprogramm ist in späteren Versionen nicht verfügbar.Zum Aktualisieren von Datenquellen oder virtuelle Verbindungsdaten, auf die Tableau Cloud nicht direkt zugreifen kann, verwenden Sie stattdessen [Tableau Bridge](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm).Zum Initialisieren eines Aktualisierungsauftrags mithilfe eines Skripts verwenden Sie tabcmd ([refreshextracts](https://help.tableau.com/current/server/de-de/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)) oder die REST API ([Run Extract Refresh Task](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#run_extract_refresh_task)).

#### Planen von Aktualisierungen zu einer anderen Zeit

Ziehen Sie eine Änderung des Zeitpunkts von Aktualisierungsaufgaben in Erwägung.Weitere Informationen dazu finden Sie unter [Verwalten von Aufgaben](https://help.tableau.com/current/online/de-de/task.htm).

### Fehler beim Erreichen des Zeitüberschreitungslimits durch Aktualisierungsaufgaben

Wenn eine Aktualisierungsaufgabe das Zeitüberschreitungslimit erreicht, wird Ihnen oder anderen Benutzern möglicherweise eine der unten aufgeführten Fehlermeldungen angezeigt.Wenn Sie den Extrakt veröffentlicht haben oder der Extrakteigentümer sind, erhalten Sie möglicherweise einen dieser Fehler als E-Mail-Benachrichtigung.Wenn Sie Site-Administrator sind, wird möglicherweise einer dieser Fehler in der Verwaltungsansicht für [Hintergrundaufgaben für Extrakte](https://help.tableau.com/current/online/de-de/adminview_backgrnd.htm) angezeigt.

- _Der Grenzwert für die Abfragezeitressourcen (7200 Sekunden) wurde überschritten._
- _com.tableausoftware.nativeapi.dll.TableauCancelException: Vorgang abgebrochen._
- _Der Grenzwert für die Abfragezeitressourcen (8100 Sekunden) wurde überschritten._

Um diese Fehler zu beheben und künftig zu vermeiden, lesen Sie die Informationen im Abschnitt [Einhalten des Zeitüberschreitungslimits](#timeout_avoid) oben.