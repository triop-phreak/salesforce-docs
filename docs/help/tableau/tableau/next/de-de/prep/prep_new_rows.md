---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31de961abffdb2b21fc1411f20470a35f95df2ff1bbf5100a74d2b3be10a8c8d
title: Füllen von Lücken in sequentiellen Daten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/prep/prep_new_rows.md
canonical_url: https://help.tableau.com/v0.0/prep/de-de/prep_new_rows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5aef9dc09cd5742821fcb8ed4c4831f46907fede0753e92488c0cc0ec4c6b854
description: Fill gaps in sequential data by generating new rows in Tableau Prep.
---
[Zum Hauptinhalt springen](#main-content)

# Füllen von Lücken in sequentiellen Daten

_Wird in Tableau Prep Builder ab Version 2021.3.1 und im Web in Tableau Server und Tableau Cloud ab Version 2021.3.0 unterstützt._

Wenn Ihr sequenzieller Datensatz Lücken aufweist, möchten Sie diese Lücken vielleicht mit neuen Zeilen füllen, um Ihre Daten effektiv analysieren oder Trendanalysen durchführen zu können. Sie können den Schritttyp Neue Zeilen verwenden, um die fehlenden Zeilen zu generieren, und Konfigurationsoptionen festlegen, um die benötigten Ergebnisse zu erhalten.

Neue Zeilen können für Felder mit numerischen (ganzzahligen) Werten oder Datumswerten generiert werden. Zu den Konfigurationsoptionen gehören:

- Generieren von Zeilen mithilfe von Werten aus einem einzelnen Feld oder zwei Feldern
- Verwenden aller Daten in dem Feld oder Auswählen eines Bereichs von Werten
- Erstellen eines neuen Feldes mit den Ergebnissen oder Hinzufügen der neuen Zeilen zu den vorhandenen Feldern
- Festlegen der Schrittweite (bis zu 10.000), die beim Generieren der neuen Zeilen verwendet werden soll
- Festlegen, dass die Werte für die neuen Zeilen Null (0) oder NULL sein sollen, oder Kopieren des Wertes aus der vorherigen Zeile.

**Beispiele**

- **Beispiel 1**: Sie haben eine Tabelle mit Vertriebsdaten, aber nicht zu allen Tagen wurden Umsätze erfasst. Sie benötigen eine Zeile für jeden einzelnen Tag, nicht nur für die Tage, an denen Umsätze getätigt wurden. Mithilfe der Funktion Neue Zeilen können Sie für die fehlenden Tage Zeilen generieren und diese zu dem bestehenden Feld "Wochentage" hinzufügen. Da für diese Tage keine Umsätze vorliegen, können Sie festlegen, dass der Wert der verkauften Menge Null (0) sein soll.
    
    ![Eine Tabelle mit der Bezeichnung „Originaltabelle“ neben einer Tabelle, in der fehlende Zeilen mithilfe des Schritts „Neue Zeilen“ in Tableau Prep hinzugefügt wurden.](/tableau/next/de-de/prep/de-de/Img/prep_new_rows_example1.png)
- **Beispiel 2**: Sie haben eine Tabelle mit Vertriebsdaten, in der die ausgeführten Bestellungen anhand eines Datumsbereiches verzeichnet werden. Sie benötigen für jeden einzelnen Tag eine Zeile. Da Sie nicht wissen, wie viele Bestellungen an den einzelnen Tagen ausgeführt wurden, legen Sie fest, dass die Werte für die neuen Zeilen Null sein sollen. Mithilfe der Funktion Neue Zeilen können Sie die fehlenden Zeilen zwischen den beiden Datumsangaben generieren, und ein neues Feld namens "Alle Tage" erstellen, in dem Ihre ursprünglichen Daten aufbewahrt werden sollen.
    
    ![Eine Tabelle mit der Bezeichnung „Originaltabelle“ neben einer Tabelle, in der fehlende Zeilen mithilfe des Schritts „Neue Zeilen“ in Tableau Prep hinzugefügt wurden.](/tableau/next/de-de/prep/de-de/Img/prep_new_rows_example2.png)

## Generieren neuer Zeilen

1. Klicken Sie im Bereich Schema auf das Pluszeichen (![Eine Schaltfläche mit einem Pluszeichen.](/tableau/next/de-de/prep/de-de/Img/prep_addicon.png)) und wählen Sie Neue Zeilen aus. Ein Schritt namens Neue Zeilen wird im Schemabereich angezeigt.
    
    Führen Sie die folgenden Schritte aus, um Ihre Optionen zum Generieren der neuen Zeilen zu konfigurieren.
2. Wie sollen neue Zeilen hinzugefügt werden? Verwenden Sie eine der folgenden Optionen, um das Feld oder die Felder auszuwählen, in denen Zeilen fehlen.
    1. Werte aus einem Feld: Generieren Sie fehlende Zeilen aus Werten in einem einzelnen Feld. Verwenden Sie diese Option für die Datentypen Zahl (ganz) oder Datum.
        
        In der Standardeinstellung verwenden Sie den Mindest- und Höchstwert, um fehlende Zeilen zu generieren. Diese Option verwendet alle Werte in dem Feld. Wenn Sie nur einen Bereich von Werten verwenden möchten, um die fehlenden Zeilen zu generieren, legen Sie einen Startwert und einen Endwert fest.
        
        **Hinweis**: Die Felder Startwert und Endwert können nicht verwendet werden, um Zeilen außerhalb Ihres aktuellen Datensatzes zu generieren.
    2. Wertebereiche aus zwei Feldern: Generieren Sie neue Zeilen anhand eines Wertebereichs, der zwischen den Werten zweier Datumsfelder liegt. Diese Option ist nur für die Datentypen Datum verfügbar. Verwendet werden alle Werte in dem Feld, und es ist erforderlich, dass beide Felder den gleichen Datentyp haben.
3. Wo sollen die neuen Zeilen hinzugefügt werden? Wenn Sie ein einzelnes Feld verwenden, können Sie die neuen Zeilen Ihrem vorhandenen Feld hinzufügen oder ein neues Feld erstellen, in dem die ursprünglichen Daten aufbewahrt werden sollen. Bei Verwendung von Wertebereichen aus zwei Feldern müssen Sie ein neues Feld erstellen.
    - Feldname: Geben Sie einen Namen für das neue Feld ein.
        
        ![Dialogfeld mit der Frage, wo Sie neue Zeilen hinzufügen möchten, wobei die Option „Neues Feld erstellen“ ausgewählt ist.](/tableau/next/de-de/prep/de-de/Img/prep_new_rows_new_field.png)
4. Geben Sie die gewünschte Schrittweite an: Geben Sie einen Wert von 1 bis 10.000 ein. Jede neue Zeile wird um den von Ihnen ausgewählten Wert erhöht. Wenn Sie einen Wert auswählen, der größer als die Lücke zwischen Werten ist, werden keine neuen Zeilen generiert.
    - **Zahlenfelder**: Wählen Sie einen numerischen Wert aus.
    - **Datumsfelder**: Wählen Sie einen numerischen Wert aus und wählen Sie Tag, Woche oder Monat aus.
5. Welche Werte sollten die neuen Zeilen haben?: Wählen Sie eine Option aus, mit welchen Werten die anderen Felder in den neuen Zeilen aufgefüllt werden sollen.
    
    - NULL: Alle Feldwerte sollen mit NULL-Werten aufgefüllt werden.
    - NULL oder Null: Alle Textwerte sollen mit NULL-Werten und alle numerischen Werte mit Null (0) aufgefüllt werden.
    - Aus vorheriger Zeile kopieren: Alle Feldwerte sollen mit dem Wert aus der vorherigen Zeile aufgefüllt werden.
    
    ![Dialog mit der Frage, welche Werte Ihre neuen Zeilen haben sollen, wobei die Option „Null“ ausgewählt ist.](/tableau/next/de-de/prep/de-de/Img/prep_new_rows_values.png)

Während Sie Ihre Konfigurationseinstellungen eingeben, werden neue Zeilen im Bereich Generierte Zeilen in **Fettdruck** angezeigt. Die Zeilendetails werden im Bereich Neue Zeilenergebnisse angezeigt.

![Neue Zeilen im Bereich „Generierte Zeilen“ werden in den Konfigurationseinstellungen fett angezeigt, und Zeilendetails werden im Bereich „Ergebnisse neuer Zeilen“ angezeigt.](/tableau/next/de-de/prep/de-de/Img/prep_new_rows_results.png)