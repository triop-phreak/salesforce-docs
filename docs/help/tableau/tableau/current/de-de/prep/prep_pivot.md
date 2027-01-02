---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 164c410de6063dafe91e6d712001102f2f96ab151993d344526a31edff7c7a99
title: Pivotieren der Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_pivot.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_pivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 360c132ff2a978c2ad97e3820002410aa676b8d21a54c18abd866fa3fd2cc82a
description: Pivot data between columns and rows in Tableau Prep.
---
[Zum Hauptinhalt springen](#main-content)

# Pivotieren der Daten

**Hinweis:** Ab Version 2020.4.1 können Sie Schemata jetzt in Tableau Server und Tableau Cloud erstellen und bearbeiten. Der Inhalt in diesem Thema gilt für alle Plattformen, sofern nicht ausdrücklich anders angegeben. Weitere Informationen zum Erstellen von Schemata im Internet finden Sie unter **Tableau Prep im Internet** in der [Tableau Server](https://help.tableau.com/current/server/de-de/prep_web_auth.htm)\- und [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_web_auth.htm)\-Hilfe.

In einigen Fällen kann sich die Analyse von Daten im Arbeitsblatt- oder Kreuztabellenformat in Tableau recht schwierig gestalten. Tableau bevorzugt "hohe" anstatt "breite" Daten. Demzufolge müssen Sie die Daten oftmals von Spalten in Zeilen pivotieren, damit Tableau sie ordnungsgemäß auswerten kann.

Unter Umständen kommt es aber auch vor, dass Ihre Datentabellen hoch und gleichzeitig eng und zu stark normiert sind und damit eine fehlerfreie Analyse unmöglich wird. Beispiel: In einer Vertriebsabteilung werden die Werbekosten in zwei Spalten erfasst. Eine trägt die Überschrift **Werbung** und setzt sich aus den Zeilen **Radio**, **Fernsehen** und **Printwerbung** zusammen und in der anderen Spalte sind die Gesamtkosten aufgeführt. Wenn Sie in einem solchen Fall die Daten in den Zeilen jeweils als eigene Kennzahl analysieren möchten, ist ein Pivotieren der Zeilen in Spalten erforderlich.

Wie verhält es sich aber mit dem Pivotieren von größeren Datensätzen oder von Daten, die sich im Verlauf der Zeit häufig verändern? Sie können für die Suche nach Feldern die Übereinstimmung mit einem Platzhaltermuster festlegen und darüber die Felder finden, die eben eine solche Übereinstimmung aufweisen. Die Daten in diesen Feldern lassen sich dann automatisch pivotieren.

Nutzen Sie für das Pivotieren von Daten eine der folgenden Optionen:

- Pivotieren von Spalten in Zeilen
- Nutzen Sie die Platzhaltersuche, um Felder sofort basierend auf einer Übereinstimmung mit einem Muster zu pivotieren (Tableau Prep Builder-Version 2019.1.1 und höhere Versionen und im Web).
- Pivotieren Sie Zeilen in Spalten (Tableau Prep Builder-Version 2019.1.1 und höhere Versionen und im Web).

Unabhängig davon, wie Sie Felder pivotieren, können Sie direkt mit den Ergebnissen interagieren und zusätzliche Bereinigungsvorgänge ausführen, damit die Daten so aussehen, wie Sie es wünschen. Sie können auch die intelligente Standard-Benennungsfunktion von Tableau Prep verwenden, um die pivotierten Felder und Werte automatisch umzubenennen.

## Pivotieren von Spalten in Zeilen

Nutzen Sie diese Pivotierungsoption, um von breiten zu hohen Daten zu wechseln. Nehmen Sie eine Pivotierung von Spalten in Zeilen für eine oder mehrere Feldgruppen vor. Wählen Sie die Felder aus, mit denen Sie arbeiten möchten, und pivotieren Sie die Daten von Spalten in Zeilen.

1. Stellen Sie eine Verbindung zur Datenquelle her.
2. Ziehen Sie die zu pivotierende Tabelle in den Bereich Schema.
3. Führen Sie einen der folgenden Schritte aus:
    
    - **Tableau Prep Builder-Version 2019.4.2 und später und im Web**: Wählen Sie im Profilbereich die Felder aus, die Sie pivotieren möchten, klicken Sie dann mit der rechten Maustaste oder mit Ctrl (macOS) und wählen Sie im Menü Spalten in Zeilen pivotieren. Wenn Sie diese Option verwenden, fahren Sie mit Schritt 7 fort.
    - **Alle Versionen**: Klicken Sie auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png) und wählen Sie im Kontextmenü die Option Pivot hinzufügen aus.
        
        <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th>Felder auswählen (ab <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>-Version 2019.4.2 und im Web)</th><th>Menü "Schemaschritt" (alle Versionen)</th></tr><tr><td><img src="https://help.tableau.com/current/prep/de-de/Img/prep_pivot_profile_pane3.png" alt="Die Tableau Prep Builder-Seite mit der ausgewählten Option „Spalten in Zeilen pivotieren“."></td><td><img src="https://help.tableau.com/current/prep/de-de/Img/prep_pivot_menu.png" alt="Das Menü „Datenquelle“ ist geöffnet und „Pivot“ ist ausgewählt."></td></tr></tbody></table>
4. (Optional) Geben Sie im Bereich Felder in das Feld Suche einen Wert ein, um die Feldliste nach Feldern zum Pivotieren zu durchsuchen.
5. (Optional) Aktivieren Sie das Kontrollkästchen Pivotierte Felder und Werte automatisch umbenennen, um in Tableau Prep die Umbenennung der neuen pivotierten Felder mithilfe von gemeinsamen Werten in den Daten zu aktivieren. Wenn keine gemeinsamen Werte gefunden werden, wird der Standardname verwendet.
6. Wählen Sie im linken Bereich ein oder mehrere Felder aus, und ziehen Sie sie in die Spalte Pivot1-Werte im Bereich Pivotierte Felder.
7. (Optional) Klicken Sie im Bereich Pivotierte Felder auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), um weitere Spalten für den Pivotiervorgang hinzuzufügen. Wiederholen Sie dann den vorherigen Schritt, um weitere Felder zum Pivotieren auszuwählen. Die Ergebnisse werden umgehend im Bereich Pivotierergebnisse und im Datenraster angezeigt.
    
    **Hinweis**: Sie müssen dieselbe Anzahl Felder wie in Schritt 5 auswählen. Wenn Sie eingangs beispielsweise 3 Felder zum Pivotieren ausgewählt haben, muss jede nachfolgende Spalte, für die Sie einen Pivotiervorgang ausführen, ebenfalls 3 Felder enthalten.
8. Wenn Sie die Standardbenennungsoption nicht aktiviert haben oder Tableau Prep einen Namen nicht automatisch erkannt hat, bearbeiten Sie die Namen der Felder. Sie können auch die Namen der ursprünglichen Felder in diesem Bereich bearbeiten, damit die Daten bestmöglich beschrieben werden.
9. (Optional) Benennen Sie den Pivotierschritt so um, dass Ihre Änderungen nachverfolgt werden können. Nennen Sie ihn beispielsweise "Monate pivotieren".
10. Wenn Sie die pivotierten Daten aktualisieren möchten, nachdem sich Daten geändert haben, führen Sie Ihr Schema aus. Wenn die Datenquelle um neue Felder erweitert wird, die der Pivotierung hinzugefügt werden müssen, dann fügen Sie sie der Pivotierung manuell hinzu.

**Beispiel**: Pivotieren für mehrere Felder

Dieses Beispiel zeigt ein Arbeitsblatt für den Umsatz durch den Verkauf von pharmazeutischen Produkten, Steuern und Gesamtwerte nach Monat und Jahr.

![Eine Tabelle für Arzneimittelverkäufe, Steuern und Gesamtbeträge nach Monat und Jahr mit gemeinsamen Überschriften.](/tableau/current/de-de/prep/de-de/Img/prep_beforepivot.png)

Durch das Pivotieren der Daten können Sie Zeilen für jeden Monat und jedes Jahr sowie individuelle Spalten für Umsatz, Steuern und Gesamtwerte erstellen, sodass Tableau diese Daten für die Analyse leichter interpretieren kann.

![Der Bereich „Pivotierte Felder“ zeigt die Ergebnisse der Pivotierung von Spalten in Zeilen in einem Tableau Prep-Schema.](/tableau/current/de-de/prep/de-de/Img/prep_afterpivot.png)

### Sehen Sie das "Pivotieren für mehrere Felder" in Aktion.

## Nutzen der Platzhaltersuche für das Pivotieren

Wenn Sie mit großen Datensätzen arbeiten oder sich Ihre Daten im Verlauf der Zeit häufig ändern, können Sie ab Tableau Prep Builder\-Version 2019.1.1 und im Web für das Pivotieren von Spalten in Zeilen eine Platzhaltersuche nutzen. Damit werden die Daten basierend auf einer Übereinstimmung mit einem Platzhaltermuster direkt pivotiert.

Werden neue Felder hinzugefügt oder entfernt, die mit dem Muster übereinstimmen, erkennt Tableau Prep die Schemaveränderung während des Ausführens des Schemas. Die Pivotierungsergebnisse werden daraufhin automatisch aktualisiert.

1. Stellen Sie eine Verbindung zur Datenquelle her.
2. Ziehen Sie die zu pivotierende Tabelle in den Bereich Schema.
3. Klicken Sie auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png) und wählen Sie im Kontextmenü die Option Pivotierung hinzufügen aus.
4. Klicken Sie im Bereich Pivotierte Felder auf den Link Mit der Platzhalter-Suche pivotieren.
    
    ![Nutzen der Platzhaltersuche für das Pivotieren.](/tableau/current/de-de/prep/de-de/Img/prep_wildcard_pivot3.png)
5. Geben Sie einen Wert oder einen Teil eines Wertes ein, nach dem Sie suchen möchten. Geben Sie beispielsweise **Umsatz** ein, um Felder zu suchen, die mit **Umsatz\_2017**, **Umsatz\_2018** und **Umsatz\_2019** beschriftet sind.
    
    Verwenden Sie keine Sternchen, um nach einer Übereinstimmung mit dem Muster zu suchen. Ausgenommen sind dabei Felder, in denen das Sternchen ein Teil des Feldwerts ist, nach dem Sie suchen. Klicken Sie stattdessen auf die Schaltfläche Suchoptionen![Schaltfläche „Suchoptionen“ von Tableau Prep.](/tableau/current/de-de/prep/de-de/Img/prep_search_options_button.png), um die gewünschte Übereinstimmung mit dem Wert festzulegen. Drücken Sie dann die Eingabetaste, um die Suche anzuwenden und die übereinstimmenden Werte zu pivotieren.
    
    ![Nutzen der Platzhaltersuche für das Pivotieren.](/tableau/current/de-de/prep/de-de/Img/prep_wildcard_pivot.png)
6. (Optional) Klicken Sie im Bereich Pivotierte Felder auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), um weitere Spalten für den Pivotiervorgang hinzuzufügen. Wiederholen Sie dann den vorherigen Schritt, um weitere Felder zum Pivotieren auszuwählen.
7. Wenn Sie die Standardbenennungsoption nicht aktiviert haben oder Tableau Prep einen Namen nicht automatisch erkannt hat, bearbeiten Sie die Namen der Felder.
8. Wenn Sie die pivotierten Daten aktualisieren möchten, nachdem sich Daten geändert haben, führen Sie Ihr Schema aus. Alle neuen Felder, die der Datenquelle hinzugefügt werden und die mit dem Platzhaltermuster übereinstimmen, werden automatisch erkannt und der Pivotierung hinzugefügt.
9. Wenn die Ergebnisse nicht den Erwartungen entsprechen, probieren Sie eine der folgenden Optionen:
    
    - Geben Sie in das Feld "Suche" ein anderes Wertmuster ein und drücken Sie dann die Eingabetaste. Die Pivotierung wird automatisch aktualisiert und zeigt die neuen Ergebnisse an.
    - Ziehen Sie im Feld Pivotierte Felder zusätzliche Felder manuell auf die Spalte Pivot1-Werte. Es besteht auch die Möglichkeit, manuell hinzugefügte Felder zu entfernen. Ziehen Sie diese Felder von der Spalte Pivot1-Werte und legen sie im Bereich Felder ab.
        
        **Hinweis**: Felder, die als Ergebnisse einer Platzhaltersuche hinzugefügt wurden, lassen sich nicht durch Ziehen aus der Spalte Pivot1-Werte entfernen. Versuchen Sie stattdessen, das Suchmuster zu verfeinern, um die gewünschten Suchergebnisse zu erhalten.

## Pivotieren von Zeilen in Spalten

In Tableau Prep Builder\-Version 2019.1.1 und höher und im Web, können Sie Zeilen zu Spalten pivotieren, wenn Ihre Daten zu normalisiert sind und Sie neue Spalten erstellen müssen – von hohen Daten zu breiteren Daten.

Wenn Sie beispielsweise jeden Monat Werbekosten erfassen, und zwar für alle Werbeformate in einer Spalte, und Sie die Daten von Spalten in Zeilen pivotieren, erhalten Sie für jedes Werbeformat eine eigene Spalte. Damit lassen sich die Daten einfacher analysieren.

![Zwei Tabellen, bei denen die Spalten und Zeilen pivotiert wurden.](/tableau/current/de-de/prep/de-de/Img/prep_pivot_example.png)

Sie können ein Feld für die Pivotierung auswählen. Die Feldwerte dieses Felds werden dann genutzt, um neue Spalten zu erstellen. Wählen Sie anschließend ein Feld, um die neuen Spalten zu befüllen. Diese Feldwerte werden dann aggregiert, und Sie können auswählen, welche Art der Aggregation Sie anwenden möchten.

Da eine Aggregation angewendet wird, führt eine Pivotierung der Spalten zurück in Zeilen nicht dazu, dass der Regelungsvorgang rückgängig gemacht wird. Wenn Sie eine Pivotierung von Zeilen in Spalten rückgängig machen möchten, müssen Sie den Vorgang an sich rückgängig machen. Klicken Sie dafür entweder im obersten Menü auf die Schaltfläche Rückgängig und entfernen Sie die Felder aus dem Bereich Pivotierte Felder oder löschen Sie den Pivotierschritt.

1. Stellen Sie eine Verbindung zur Datenquelle her.
2. Ziehen Sie die zu pivotierende Tabelle in den Bereich Schema.
3. Klicken Sie auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png) und wählen Sie im Kontextmenü die Option Pivotierung hinzufügen aus.
4. Wählen Sie im Bereich Pivotierte Felder in der Dropdown-Liste die Option Zeilen in Spalten.
5. (Optional) Geben Sie im Bereich Felder in das Feld Suche einen Wert ein, um die Feldliste nach Feldern zum Pivotieren zu durchsuchen.
6. Wählen Sie im linken Bereich ein Feld aus und ziehen Sie es im Bereich Pivotierte Felder in den Abschnitt Feld, über das Zeilen in Spalten pivotiert werden.
    
    **Hinweis**: Wenn das Feld, das Sie pivotieren möchten, einen Datentyp mit Datum oder Uhrzeit hat, müssen Sie den Datentyp in eine Zeichenkette ändern, um es pivotieren zu können.
    
    Die Werte in diesem Feld werden genutzt, um die neuen Spalten zu erstellen und zu benennen. Sie können die Spaltennamen im Bereich Pivotierergebnisse zu einem späteren Zeitpunkt bearbeiten.
    
    ![Die Spalten und Ergebnisse der Pivot-Felder.](/tableau/current/de-de/prep/de-de/Img/prep_pivot_rows_field.png)
7. Wählen Sie im linken Bereich ein Feld aus und ziehen Sie es im Bereich Pivotierte Felder in den Abschnitt Feld, das für neue Spalten Aggregat werden soll. Die Werte in diesem Feld werden für das Befüllen der im vorausgegangenen Schritt neu erstellten Spalten genutzt.
    
    ![Die Spalten und Ergebnisse der Pivot-Felder.](/tableau/current/de-de/prep/de-de/Img/prep_pivot_rows_aggregate.png)
    
    Für das Feld wird eine Standardaggregation festgelegt. Wenn Sie die Aggregationsart ändern möchten, klicken Sie darauf.
    
    ![Eine Liste von Aggregationstypen.](/tableau/current/de-de/prep/de-de/Img/prep_pivot_rows_agg_type.png)
8. Prüfen Sie im Bereich Pivotierergebnisse die Ergebnisse und bereinigen Sie die neu erstellten Spalten Ihrem Bedarf entsprechend.
    
    ![Die Pivot-Felder und Pivot-Ergebnisse zeigen drei Balkendiagramme.](/tableau/current/de-de/prep/de-de/Img/prep_pivot_rows2.png)
9. Wenn es für das pivotierte Feld eine Änderung an den Zeilendaten gibt, klicken Sie mit der rechten Maustaste oder Ctrl (macOS) auf den Pivotschritt im Schemabereich und wählen die Option Aktualisieren.