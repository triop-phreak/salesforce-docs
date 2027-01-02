---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68a8032f5d603c2dd0e271fab94ed184fc9ca1a9e6b4c98718fdf90a97eae537
title: Berechnen von Werten über mehrere Zeilen hinweg
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_multirow_calculations.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_multirow_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 077bfe7a39ab61ac6e04159bf5609f21f00f9986afc1d36a2f461250fd10d5a3
description: Create multi-row calculations such as moving average and running totals in Tableau Prep.
---
[Zum Hauptinhalt springen](#main-content)

# Berechnen von Werten über mehrere Zeilen hinweg

**Hinweis:** Ab Version 2020.4.1 können Sie Schemata in Tableau Server und Tableau Cloud erstellen und bearbeiten. Der Inhalt in diesem Thema gilt für alle Plattformen, sofern nicht anders angegeben. Weitere Informationen zum Erstellen von Schemata im Internet finden Sie unter **Tableau Prep im Internet** in der [Tableau Server](https://help.tableau.com/current/server/de-de/prep_web_auth.htm)\- und [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_web_auth.htm)\-Hilfe.

Mit mehrzeiligen Berechnungen können Sie Werte zwischen mehreren Datenzeilen in Ihrem Schema berechnen. Mehrzeilige Berechnungen ähneln zwar den Tabellenberechnungen in Tableau, werden aber auf den gesamten Datensatz angewendet, wenn Sie Ihr Schema ausführen. Sie können auf Ihre Ergebnisse auch andere Berechnungsarten anwenden.

**Hinweis**: Verwenden Sie beim Erstellen eines berechneten Felds nicht den reservierten Namen „Anzahl der Datensätze“. Die Verwendung dieses reservierten Namens führt zu einem Berechtigungsfehler.

In Tableau gelten Tabellenberechnungen nur für Werte in Ihrer Visualisierung. Sie können zwar auf dem Ergebnis aufbauen, müssen dafür aber eine andere Tabellenberechnung verwenden. Weitere Informationen zur Verwendung von Tabellenberechnungen in Tableau finden Sie im Abschnitt [Transformieren von Werten mit Tabellenberechnungen](https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations.htm) in der Tableau-Hilfe.

Das Durchführen von Tabellenberechnungen während der Datenvorbereitung kann für mehr Flexibilität bei der Datenanalyse in Tableau sorgen. Sie können die Berechnung beim Erstellen Ihrer Ansicht problemlos wiederverwenden, und die zugrunde liegende Berechnung wird durch Filtern nicht beeinträchtigt. Die Ladezeiten der Arbeitsmappe für große Datenmengen können kürzer sein, da die Tabellenberechnung nach der Ausführung der Abfrage nicht neu berechnet wird.

Tableau Prep unterstützt derzeit die folgenden mehrzeiligen Berechnungen:

- Unterschied zu: Berechnet die Differenz zwischen dem aktuellen Zeilenwert und einem anderen Wert.
- Prozentualer Unterschied zu: Berechnet die Differenz zwischen dem aktuellen Zeilenwert und einem anderen Wert als Prozentsatz.
- Gleitende Berechnungen: Gibt die Summe oder den Durchschnitt eines numerischen Felds innerhalb eines flexiblen Satzes von Zeilen zurück.
- Füllung nach unten: Berechnet und ergänzt fehlende Daten aus den obigen Zeilen.
- Laufende Berechnungen: Berechnet die Summe oder den Durchschnitt der Werte in einer Spalte.

Verwenden Sie den visuellen Berechnungs-Editor, um die Berechnung schnell zu erstellen, oder schreiben Sie Ihre eigene benutzerdefinierte Berechnung im Berechnungs-Editor.

## Berechnen des Unterschiedes zu

_Wird in Tableau Prep Builder ab Version 2023.2 und im Internet in Tableau Cloud unterstützt. Wird auch in Tableau Server 2023.3 und höher unterstützt._

Eine Berechnung Unterschied zu berechnet die Differenz zwischen dem aktuellen Wert und einem Wert, der N Zeilen vor oder nach der aktuellen Zeile liegt.

#### Visueller Berechnungs-Editor

Wählen Sie Felder aus einer Liste aus und Tableau Prep erstellt die Berechnung für Sie, während Sie Ihre Auswahl treffen. Eine Vorschau der neuen Feldergebnisse wird im linken Bereich angezeigt, und Sie können die Berechnungsergebnisse ganz rechts im Bereich überprüfen.

1. Klicken Sie auf einer Profilkarte oder in einem Ergebnisfenster auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) und wählen Sie Berechnetes Feld > Unterschied zu aus.
    
    ![Das Untermenü „Berechnetes Feld erstellen“ in einem Schemaschritt auf einer Profilkarte mit hervorgehobenem Menüelement „Differenz von“.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_menu2.png)
2. Wählen Sie im Abschnitt Gruppieren nach die Felder mit Zeilen aus, die Sie in die Berechnung einbeziehen möchten. Dadurch wird Ihre Tabelle beim Durchführen der Berechnung partitioniert. Um die Berechnung auf alle Zeilen in der Tabelle anzuwenden, akzeptieren Sie den Standardwert Vollständige Tabelle.
    
    Nachdem Sie das erste Feld ausgewählt haben, klicken Sie auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), um der Partition weitere Felder für das Gruppieren nach hinzuzufügen. Um Felder neu anzuordnen oder zu entfernen, klicken Sie mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) darauf und wählen Sie eine Aktion aus dem Menü aus.
    
    ![Das Neuanordnungsmenü im Dialogfeld „Unterschied von“ dient zum Ändern der Reihenfolge ausgewählter Felder.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_reorder_menu.png)
3. Wählen Sie im Abschnitt Ordnen nach die Felder aus, die Sie als Sortierreihenfolge verwenden möchten. In diesem Feld wird angegeben, wie die Funktion `LOOKUP` die Zeilen in Ihrer Tabelle ordnet.
    
    Wenn es sich bei dem Feld, für das Sie die Menüoption Berechnetes Feld erstellen >Unterschied zu gewählt haben, um ein Datums- oder Zeitfeld handelt, wird dieses Feld standardmäßig hinzugefügt, Sie können es jedoch ändern.
    
    Klicken Sie auf das Plus-Symbol (![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png)), um zusätzliche Felder für das Ordnen nach zu Ihrer Berechnung hinzuzufügen. Klicken Sie auf das Sortiersymbol ![Das Sortiersymbol. Ändert die Feldreihenfolge bei „Sortieren nach“ von aufsteigend (ASC) nach absteigend (DESC).](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_sort.png), um die Sortierung von aufsteigend (ASC) in absteigend (DESC) zu ändern. Sie können auch mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) klicken und eine Aktion aus dem Menü auswählen, um Felder neu anzuordnen oder zu entfernen.
4. Wählen Sie im Abschnitt Berechnen per das Feld mit den Werten aus, die Sie zur Berechnung Ihrer Ergebnisse verwenden möchten.
5. Wählen Sie im Abschnitt Unterschied zu die Zeilen aus, die zur Berechnung der Differenz verwendet werden sollen. Wählen Sie zum Beispiel Vorheriger Wert, 2, um die Differenz zwischen dem aktuellen Wert und einem Wert zwei Zeilen vor diesem Wert zu berechnen. Die Zeilen, die zur Durchführung der Berechnung verwendet wurden, werden durch Anmerkungen hervorgehoben.
    
    Standardmäßig zeigt Ihnen die Berechnungsvorschau die erste Nicht-Null-Zeile an. Sie können jedoch auf eine beliebige Zeile in der Ergebnistabelle klicken und eine aktualisierte Vorschau des ausgewählten Werts anzeigen.
    
    ![Der Dialog „Differenz von“ zeigt eine Vorschau der Berechnungsergebnisse.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from.png)
    
    Wenn die Berechnung mit den aktuellen Einstellungen nicht durchgeführt werden kann, wird die Anmerkung Nicht genügend Werte angezeigt. Um dieses Problem zu beheben, wählen Sie entweder einen anderen aktuellen Wert aus oder ändern Sie die Konfiguration im Abschnitt Unterschied zu.
    
    ![Das Dialogfeld „Differenz von“ zeigt die QuickInfo „Nicht genügend Werte“ an, wenn nicht genügend Werte verfügbar sind, um die Differenz zwischen den Zeilen zu berechnen.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_no_values.png)
6. Doppelklicken Sie im linken Fensterbereich in die Feldüberschrift und geben Sie einen Namen für Ihre Berechnung ein.
7. Klicken Sie auf Fertig, um Ihr neues berechnetes Feld hinzuzufügen. Im Bereich Änderungen können Sie die Berechnung sehen, die Tableau Prep generiert hat. Klicken Sie auf Bearbeiten, um den visuellen Berechnungs-Editor zu öffnen und Änderungen vorzunehmen.
    
    ![Der Bereich „Änderungen“ in einem Schemadiagramm zeigt die Formel für eine von Tableau Prep generierte „Differenz von“-Berechnung.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_changes_pane.png)

#### Berechnungs-Editor

Wenn Sie Ihre eigene Berechnung schreiben möchten, um die Differenz zwischen zwei Werten zu berechnen, verwenden Sie die Funktion `LOOKUP` im Berechnungs-Editor.

1. Klicken Sie in der Symbolleiste des Profilbereichs auf Berechnetes Feld erstellen oder klicken Sie auf einer Profilkarte oder in einer Datentabelle auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) und wählen Sie Berechnetes Feld erstellen > Benutzerdefinierte Berechnung.
    
    ![In einem Schemaschritt auf einer Profilkarte das Untermenü „Berechnetes Feld erstellen“, wobei das Menüelement „Benutzerdefinierte Berechnung“ hervorgehoben ist.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_custom.png)
2. Geben Sie im Berechnungs-Editor eine Formel ein. Um beispielsweise die Differenz zwischen den aktuellen Verkäufen und den Verkäufen des Vortages nach Region zu ermitteln, erstellen Sie eine Berechnung wie die unten gezeigte.
    
    {PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],1)}}
    
    ![Der Berechnungs-Editor zeigt die Syntax zur Berechnung der Differenz der täglichen Verkäufe zwischen Regionen.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_syntax.png)
3. Geben Sie einen Namen für die Berechnung ein und klicken Sie auf Speichern.

## Berechnen des Unterschiedes zu in Prozent

_Wird in Tableau Prep Builder ab Version 2023.2 und im Internet in Tableau Cloud unterstützt. Wird auch in Tableau Server 2023.3 und höher unterstützt._

Die Berechnung Prozentualer Unterschied zu berechnet die Differenz zwischen dem aktuellen Wert und einem Wert N Zeilen vor oder nach der aktuellen Zeile als Prozentsatz. Zum Beispiel `Value1-Value2/Value2`.

#### Visueller Berechnungs-Editor

Wählen Sie Felder aus einer Liste aus und Tableau Prep erstellt die Berechnung für Sie, während Sie Ihre Auswahl treffen. Eine Vorschau der neuen Feldergebnisse wird im linken Bereich angezeigt, und Sie können die Berechnungsergebnisse ganz rechts im Bereich überprüfen.

1. Klicken Sie auf einer Profilkarte oder in einem Ergebnisfenster auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) und wählen Sie Berechnetes Feld erstellen > Prozentualer Unterschied zu aus.
    
    ![In einem Schemaschritt auf einer Profilkarte das Untermenü „Berechnetes Feld erstellen“ mit hervorgehobenem Menüelement „Prozentdifferenz von“.](/tableau/current/de-de/prep/de-de/Img/prep_calc_pct_diff_from_menu.png)
2. Wählen Sie im Abschnitt Gruppieren nach die Felder mit Zeilen aus, die Sie in die Berechnung einbeziehen möchten. Dadurch wird Ihre Tabelle beim Durchführen der Berechnung partitioniert. Um die Berechnung auf alle Zeilen in der Tabelle anzuwenden, akzeptieren Sie den Standardwert Vollständige Tabelle.
    
    Nachdem Sie das erste Feld ausgewählt haben, klicken Sie auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), um der Partition weitere Felder für das Gruppieren nach hinzuzufügen. Um Felder neu anzuordnen oder zu entfernen, klicken Sie mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) darauf und wählen Sie eine Aktion aus dem Menü aus.
    
    ![Das Neuanordnungsmenü im Dialogfeld „Unterschied von“ dient zum Ändern der Reihenfolge ausgewählter Felder.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_reorder_menu.png)
3. Wählen Sie im Abschnitt Ordnen nach die Felder aus, die Sie als Sortierreihenfolge verwenden möchten. In diesem Feld wird angegeben, wie die Funktion `LOOKUP` die Zeilen in Ihrer Tabelle ordnet.
    
    Wenn es sich bei dem Feld, für das Sie die Menüoption Berechnetes Feld erstellen > Prozentualer Unterschied zu gewählt haben, um ein Datums- oder Zeitfeld handelt, wird dieses Feld standardmäßig hinzugefügt, Sie können es jedoch ändern.
    
    Klicken Sie auf das Plus-Symbol (![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png)), um zusätzliche Felder für das Ordnen nach zu Ihrer Berechnung hinzuzufügen. Klicken Sie auf das Sortiersymbol ![Das Sortiersymbol. Ändert die Feldreihenfolge bei „Sortieren nach“ von aufsteigend (ASC) nach absteigend (DESC).](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_sort.png), um die Sortierung von aufsteigend (ASC) in absteigend (DESC) zu ändern. Sie können auch mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) klicken und eine Aktion aus dem Menü auswählen, um Felder neu anzuordnen oder zu entfernen.
4. Wählen Sie im Abschnitt Berechnen per das Feld mit den Werten aus, die Sie zur Berechnung Ihrer Ergebnisse verwenden möchten.
5. Wählen Sie im Abschnitt Prozentualer Unterschied zu die Zeilen aus, die zur Berechnung Ihres Ergebnisses verwendet werden sollen. Wählen Sie zum Beispiel Vorheriger Wert, 2, um die prozentuale Differenz zwischen dem aktuellen Wert und einem Wert zwei Zeilen vor diesem Wert zu berechnen. Die Zeilen, die zur Durchführung der Berechnung verwendet wurden, werden durch Anmerkungen hervorgehoben.
    
    Standardmäßig zeigt Ihnen die Berechnungsvorschau die erste Nicht-Null-Zeile an. Sie können jedoch auf eine beliebige Zeile in der Ergebnistabelle klicken und eine aktualisierte Vorschau des ausgewählten Werts anzeigen.
    
    ![Das Dialogfeld „Prozentuale Differenz von“ zeigt eine Vorschau der Ergebnisse der Berechnung der prozentualen Differenz zwischen zwei Zeilen.](/tableau/current/de-de/prep/de-de/Img/prep_calc_pct_diff_from_visual_calc.png)
    
    Wenn die Berechnung mit den aktuellen Einstellungen nicht durchgeführt werden kann, wird wird die Anmerkung Nicht genügend Werte angezeigt. Um dieses Problem zu beheben, wählen Sie entweder einen anderen aktuellen Wert aus oder ändern Sie die Konfiguration im Abschnitt Prozentualer Unterschied zu.
    
    ![Das Dialogfeld „Prozentuale Differenz von“ zeigt die QuickInfo „Nicht genügend Werte“ an, wenn nicht genügend Werte zum Berechnen der prozentualen Differenz verfügbar sind.](/tableau/current/de-de/prep/de-de/Img/prep_calc_pct_diff_from_no_values.png)
6. Doppelklicken Sie im linken Fensterbereich in die Feldüberschrift und geben Sie einen Namen für Ihre Berechnung ein.
7. Klicken Sie auf Fertig, um Ihr neues berechnetes Feld hinzuzufügen. Im Bereich Änderungen können Sie die Berechnung sehen, die Tableau Prep generiert hat. Klicken Sie auf Bearbeiten, um den visuellen Berechnungs-Editor zu öffnen und Änderungen vorzunehmen.
    
    ![Der Bereich „Änderungen“ zeigt die von Tableau Prep generierte Formel zum Berechnen der prozentualen Differenz zu einem vorherigen Zeitraum für Verkaufsdaten.](/tableau/current/de-de/prep/de-de/Img/prep_calc_pct_diff_from_changes_pane.png)

#### Berechnungs-Editor

Wenn Sie Ihre eigene Berechnung schreiben möchten, um die prozentuale Differenz zwischen zwei Werten zu berechnen, verwenden Sie die Funktion `LOOKUP` im Berechnungs-Editor.

1. Klicken Sie in der Symbolleiste des Profilbereichs auf Berechnetes Feld erstellen oder klicken Sie auf einer Profilkarte oder in einer Datentabelle auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) und wählen Sie Berechnetes Feld erstellen > Benutzerdefinierte Berechnung.
    
    ![In einem Schemaschritt auf einer Profilkarte das Untermenü „Berechnetes Feld erstellen“, wobei das Menüelement „Benutzerdefinierte Berechnung“ hervorgehoben ist.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_custom.png)
2. Geben Sie im Berechnungs-Editor eine Formel ein. Um beispielsweise die prozentuale Differenz zwischen den aktuellen Verkäufen und den Verkäufen der Vortage nach Region zu ermitteln, erstellen Sie eine Berechnung wie die unten gezeigte.
    
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    /
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    
    ![Der Berechnungs-Editor zeigt die Berechnungssyntax zum Ermitteln der prozentualen Differenz zwischen den aktuellen Umsätzen und den Umsätzen der Vortage nach Region.](/tableau/current/de-de/prep/de-de/Img/prep_calc_pct_diff_from_syntax.png)
3. Geben Sie einen Namen für die Berechnung ein und klicken Sie auf Speichern.

## Berechnen des gleitenden Durchschnitts oder der Summe

_Wird in Tableau Prep Builder ab Version 2023.2 und im Internet in Tableau Cloud unterstützt. Wird auch in Tableau Server 2023.3 und höher unterstützt._

Erstellen Sie eine gleitende Berechnung, um Trends in Ihren Daten besser zu verstehen und Gesamtschwankungen zu reduzieren. In Tableau Prep können Sie einen gleitenden Durchschnitt oder eine Summe über eine bestimmte Anzahl von Werten vor oder nach dem aktuellen Wert berechnen. So können Sie beispielsweise den gleitenden Dreimonatsdurchschnitt der Verkäufe pro Region verfolgen.

#### Visueller Berechnungs-Editor

Wählen Sie Felder aus einer Liste aus und Tableau Prep erstellt die Berechnung für Sie, während Sie Ihre Auswahl treffen. Eine Vorschau der neuen Feldergebnisse wird im linken Bereich angezeigt, und Sie können die Berechnungsergebnisse ganz rechts im Bereich überprüfen.

1. Klicken Sie auf einer Profilkarte oder in einem Ergebnisfenster auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) und wählen Sie Berechnetes Feld erstellen > Gleitende Berechnung aus.
    
    ![In einem Schemaschritt auf einer Profilkarte das Untermenü „Berechnetes Feld erstellen“, wobei das Menüelement „Gleitende Berechnung“ hervorgehoben ist.](/tableau/current/de-de/prep/de-de/Img/prep_calc_moving_avg_menu.png)
2. Wählen Sie im Abschnitt Gruppieren nach die Felder mit Zeilen aus, die Sie in die Berechnung einbeziehen möchten. Dadurch wird Ihre Tabelle beim Durchführen der Berechnung partitioniert. Um die Berechnung auf alle Zeilen in der Tabelle anzuwenden, akzeptieren Sie den Standardwert Vollständige Tabelle
    
    Nachdem Sie das erste Feld ausgewählt haben, klicken Sie auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), um der Berechnung weitere Felder für das Gruppieren nach hinzuzufügen. Um Felder neu anzuordnen oder zu entfernen, klicken Sie mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) darauf und wählen Sie eine Aktion aus dem Menü aus.
    
    ![Das Neuanordnungsmenü im Dialogfeld „Unterschied von“ dient zum Ändern der Reihenfolge ausgewählter Felder.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_reorder_menu.png)
3. Wählen Sie im Abschnitt Ordnen nach die Felder aus, die Sie als Sortierreihenfolge verwenden möchten. In diesem Feld wird angegeben, wie die Funktion `LOOKUP` die Zeilen in Ihrer Tabelle ordnet.
    
    Wenn es sich bei dem Feld, für das Sie die Menüoption Berechnetes Feld erstellen > Bewegte Berechnung gewählt haben, um ein Datums- oder Zeitfeld handelt, wird dieses Feld standardmäßig hinzugefügt, Sie können es jedoch ändern.
    
    Klicken Sie auf das Plus-Symbol (![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png)), um zusätzliche Felder für das Ordnen nach zu Ihrer Berechnung hinzuzufügen. Klicken Sie auf das Sortiersymbol ![Das Sortiersymbol. Ändert die Feldreihenfolge bei „Sortieren nach“ von aufsteigend (ASC) nach absteigend (DESC).](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_sort.png), um die Sortierung von aufsteigend (ASC) in absteigend (DESC) zu ändern. Sie können auch mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) klicken und eine Aktion aus dem Menü auswählen, um Felder neu anzuordnen oder zu entfernen.
4. Wählen Sie im Abschnitt Berechnen per das Feld mit den Werten aus, die Sie zur Berechnung Ihrer Ergebnisse verwenden möchten.
5. Wählen Sie im Abschnitt Ergebnisse die Aggregation aus, die Sie durchführen möchten (Summe oder Durchschnitt), die Anzahl der Zeilen, die in die Berechnung einbezogen werden sollen, und ob die aktuelle Zeile einbezogen oder ausgeschlossen werden soll.
    
    Um die Ergebniseinstellung zu ändern, klicken Sie auf das Dropdown-Menü im Feld Werte. Um beispielsweise den gleitenden Durchschnitt des Umsatzes im aktuellen Monat und in den beiden vorangegangenen Monaten zu berechnen, legen Sie Vorherige Werte auf 2 fest und schließen Sie den Dialog.
    
    ![Der Dialog „Gleitende Berechnung“ zeigt das Einstellungsmenü, in dem Sie die Anzahl der in der Berechnung verwendeten Werte anpassen können.](/tableau/current/de-de/prep/de-de/Img/prep_calc_moving_avg_settings.png)
6. Standardmäßig zeigt Ihnen die Berechnungsvorschau die erste Nicht-Null-Zeile an. Sie können jedoch auf eine beliebige Zeile in der Ergebnistabelle klicken und eine aktualisierte Vorschau des ausgewählten Werts anzeigen. Die Zeilen, die zur Durchführung der Berechnung verwendet wurden, werden durch Anmerkungen hervorgehoben.
    
    ![Der Dialog „Gleitende Berechnung“ zeigt eine Vorschau der Ergebnisse für einen dreimonatigen gleitenden Durchschnitt der Verkaufsdaten.](/tableau/current/de-de/prep/de-de/Img/prep_calc_moving_avg.png)
    
    Wenn die Berechnung mit den aktuellen Einstellungen nicht durchgeführt werden kann, wird wird die Anmerkung Nicht genügend Werte angezeigt. Um dieses Problem zu beheben, klicken Sie auf das Dropdown-Menü im Feld Werte, um die Konfiguration der Ergebniseinstellungen zu ändern.
    
    ![Der Dialog „Gleitende Berechnung“ zeigt einen Tooltip „Nicht genügend Werte“ an, wenn nicht genügend Werte zur Berechnung des gleitenden Durchschnitts verfügbar sind.](/tableau/current/de-de/prep/de-de/Img/prep_calc_moving_avg_no_values.png)
7. Doppelklicken Sie im linken Fensterbereich in die Feldüberschrift und geben Sie einen Namen für Ihre Berechnung ein.
8. Klicken Sie auf Fertig, um Ihr neues berechnetes Feld hinzuzufügen. Im Bereich Änderungen können Sie die Berechnung sehen, die Tableau Prep generiert hat. Klicken Sie auf Bearbeiten, um den visuellen Berechnungs-Editor zu öffnen und Änderungen vorzunehmen.
    
    ![Der Bereich „Änderungen“ zeigt die Formel für einen von Tableau Prep generierten gleitenden Dreimonatsdurchschnitt.](/tableau/current/de-de/prep/de-de/Img/prep_calc_moving_avg_changes_pane.png)

#### Berechnungs-Editor

Wenn Sie Ihre eigene Berechnung zum Berechnen des gleitenden Durchschnitts oder der gleitenden Summe schreiben möchten, verwenden Sie die Funktion `LOOKUP` im Berechnungs-Editor.

1. Klicken Sie in der Symbolleiste des Profilbereichs auf Berechnetes Feld erstellen oder klicken Sie auf einer Profilkarte oder in einer Datentabelle auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) und wählen Sie Berechnetes Feld erstellen > Benutzerdefinierte Berechnung.
    
    ![In einem Schemaschritt auf einer Profilkarte das Untermenü „Berechnetes Feld erstellen“, wobei das Menüelement „Benutzerdefinierte Berechnung“ hervorgehoben ist.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_custom.png)
2. Geben Sie im Berechnungs-Editor eine Formel ein. Um beispielsweise gleitenden Drei-Monats-Durchschnitt der Verkäufe pro Region zu ermitteln, erstellen Sie eine Berechnung wie die unten gezeigte.
    
    **Hinweis:** In diesem Beispiel wird davon ausgegangen, dass der Datensatz die richtige Detailgenauigkeit aufweist, eine Zeile für jeden Monat. Wenn Ihr Datensatz nicht die richtige Detailgenauigkeit aufweist, sollten Sie die Verwendung eines Aggregationsschritts in Betracht ziehen, um dies zu ändern, bevor Sie die Berechnung anwenden.
    
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-2)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-1)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-0)}}
    /
    3
    
    ![Der Berechnungs-Editor zeigt die Berechnungssyntax zum Ermitteln des gleitenden Dreimonatsdurchschnitts der Verkäufe pro Region.](/tableau/current/de-de/prep/de-de/Img/prep_calc_moving_avg_syntax.png)
3. Geben Sie einen Namen für die Berechnung ein und klicken Sie auf Speichern.

## Vorherigen Wert abrufen

_Wird in Tableau Prep Builder ab Version 2023.2 und im Internet in Tableau Cloud unterstützt. Wird auch in Tableau Server 2023.3 und höher unterstützt._

Wenn Sie ein Feld mit dem Wert aus einer vorherigen Zeile erstellen müssen, können Sie mithilfe der Funktion `LOOKUP` eine benutzerdefinierte Berechnung erstellen.

1. Klicken Sie in der Symbolleiste des Profilbereichs auf Berechnetes Feld erstellen oder klicken Sie auf einer Profilkarte oder in einer Datentabelle auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) und wählen Sie Berechnetes Feld erstellen > Benutzerdefinierte Berechnung.
    
    ![In einem Schemaschritt auf einer Profilkarte das Untermenü „Berechnetes Feld erstellen“, wobei das Menüelement „Benutzerdefinierte Berechnung“ hervorgehoben ist.](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_custom.png)
2. Geben Sie im Berechnungs-Editor eine Formel ein. Um zum Beispiel den vorherigen Umsatzwert nach Bestelldatum zu ermitteln, erstellen Sie eine Berechnung wie die unten gezeigte.
    
    **Hinweis**: In diesem Beispiel wird davon ausgegangen, dass der Datensatz die richtige Detailgenauigkeit aufweist, eine Zeile für jeden Tag. Wenn Ihr Datensatz nicht die richtige Detailgenauigkeit aufweist, sollten Sie die Verwendung eines Aggregationsschritts in Betracht ziehen, um dies zu ändern, bevor Sie die Berechnung anwenden.
    
    { ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}
    
    ![Der Berechnungs-Editor zeigt die Berechnungssyntax zum Ermitteln des vorherigen Verkaufswerts nach Bestelldatum unter Verwendung des LOOKUP-Ausdrucks.](/tableau/current/de-de/prep/de-de/Img/prep_calc_LOOKUP.png)
3. Geben Sie einen Namen für die Berechnung ein und klicken Sie auf Speichern.

## Füllung nach unten

_Wird in Tableau Prep Builder ab Version 2023.3, Tableau Server ab Version 2023.3 und im Internet in Tableau Cloud unterstützt._

Bei "Füllung nach unten" werden fehlende Daten berechnet und ergänzt, sodass Null-Werte durch die Werte aus den Zeilen darüber ersetzt werden und die Daten leicht visualisiert werden können. Das folgende Beispiel zeigt die Ergebnisse einer Berechnung vom Typ "Füllung nach unten", bei der die Null-Werte aus dem Feld "Student" durch Werte aus den darüberliegenden Zeilen ersetzt werden.

![In zwei Tabellen werden die Noten der Schüler angezeigt, in der zweiten Tabelle sind die gemeinsamen Schüler gruppiert.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_int.png)

#### Visueller Berechnungs-Editor von Prep

1. Klicken Sie auf einer Profilkarte oder in einem Ergebnisfenster auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png), und wählen Sie Berechnetes Feld erstellen > Abwärts füllen aus.

![Die Menüoption „Berechnetes Feld erstellen, Nach unten ausfüllen“.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_create.png)

3. Im Abschnitt Gruppieren nach können Sie Felder auswählen, um die Daten bei der Berechnung zu partitionieren. Wenn Sie nicht möchten, dass Ihre Daten partitioniert werden, akzeptieren Sie den Standardwert Vollständige Tabelle.

Nachdem Sie Ihr erstes Feld ausgewählt haben, können Sie Ihrer Partition weitere "Gruppieren nach"-Felder hinzufügen, indem Sie auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png) klicken. Um Felder neu anzuordnen oder zu entfernen, klicken Sie mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) darauf und wählen Sie eine Aktion aus dem Menü aus.

![Über das Rechtsklickmenü können Sie Felder neu anordnen oder entfernen.](/tableau/current/de-de/prep/de-de/Img/prep_filldown_reorder_menu.png)

6. Wählen Sie im Abschnitt Sortieren nach mindestens ein Feld aus, das Sie für die Sortierreihenfolge verwenden möchten. Mit diesem Feld wird angegeben, wie die Zeilen in der Tabelle sortiert werden.

Sie können im Eingabeschritt von Text-, CSV- oder Excel-Dateien auch eine Quellzeilennummer hinzufügen, um die Daten in der Reihenfolge der Datenquelle zu sortieren.

8. Klicken Sie auf das Plus-Symbol (![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png)), um zusätzliche Felder für das "Ordnen nach" zu Ihrer Berechnung hinzuzufügen. Sie müssen mindestens ein Feld auswählen. Klicken Sie auf das Sortiersymbol ![Das Sortiersymbol. Ändert die Feldreihenfolge bei „Sortieren nach“ von aufsteigend (ASC) nach absteigend (DESC).](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_sort.png), um die Sortierung von aufsteigend (ASC) in absteigend (DESC) zu ändern. Sie können auch mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) klicken und eine Aktion aus dem Menü auswählen, um Felder neu anzuordnen oder zu entfernen.
9. Wählen Sie im Abschnitt Berechnen per das Feld mit den Werten aus, die Sie für die Füllung nach unten verwenden möchten. Das Feld Ergebnisse zeigt die ausgefüllten Werte in Fettschrift an.
    
    ![Der visuelle Berechnungs-Editor zeigt die Ergebnisse der Ausfüllberechnung.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_results.png)
10. Doppelklicken Sie im linken Fensterbereich in die Feldüberschrift und geben Sie einen Namen für Ihre Berechnung ein.
11. Klicken Sie auf Fertig, um Ihr neues berechnetes Feld hinzuzufügen. Im Bereich "Änderungen" können Sie die Berechnung sehen, die Tableau Prep generiert hat. Klicken Sie auf Bearbeiten, um den visuellen Berechnungs-Editor zu öffnen und Änderungen vorzunehmen.

![Der Bereich „Änderungen“ zeigt die Berechnungssyntax zum Nach unten ausfüllen.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_syntaxCalc.png)

#### Berechnungs-Editor

1. Klicken Sie in der Symbolleiste des Profilbereichs auf Berechnetes Feld erstellen oder klicken Sie auf einer Profilkarte oder in einer Datentabelle auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) und wählen Sie Berechnetes Feld erstellen > Benutzerdefinierte Berechnung.
2. Geben Sie im Berechnungs-Editor eine Formel ein.
3. Geben Sie einen Namen für die Berechnung ein und klicken Sie auf Speichern.

#### Beispiele

Beispiel zum Auffüllen mit einer Partition: Sie können auf der Basis der folgenden Daten die fehlenden Werte im Feld "Sensorkategorie" mithilfe der Funktion `LAST_VALUE` ausfüllen. In diesem Beispiel wird die _Sensor-ID_ zur Partitionierung der Daten, _Zeitstempel_ zum Sortieren der Daten und _Sensorkategorie_ zur Berechnung der Daten verwendet.

![Es wird eine Tabelle mit Sensor-ID, Zeitstempel, Sensorkategorie und Beobachtung angezeigt.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_sensorId.png)

![Der Dialog „Berechnungs-Editor“ zeigt, wie die Funktion „Last\_Value“ zum Durchführen einer Auffüllberechnung mit einer Partition verwendet wird.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_lastValue.png)

Die Füllergebnisse werden im Berechnungsbereich hervorgehoben dargestellt.

![Eine Tabelle mit Sensordaten, einschließlich Zeitstempel, Sensorkategorie und Beobachtungswerten mit ausgefüllten leeren Zeilen.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_syntaxResults.png)

Beispiel zum Ausfüllen ohne Partition: Sie können auf der Basis der folgenden Daten die fehlenden Werte des Felds _Student_ ausfüllen. Das Feld _Quellzeilennummer_ wurde in einem Eingabeschritt hinzugefügt und wird verwendet, um die Daten in der Quellreihenfolge zu sortieren. _Student_ wird zur Berechnung der Daten verwendet.

![Eine Tabelle mit den Schülern, ihren Fächern und den entsprechenden Noten.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_int1.png)

![Der Dialog „Berechnungs-Editor“ zeigt, wie mit der Funktion „Last\_Value“ eine Auffüllberechnung ohne Partition durchgeführt wird.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_withoutPart.png)

Die Füllergebnisse werden im Berechnungsbereich hervorgehoben dargestellt.

![Die Ergebnisse von „Fill Down“ füllen die fehlenden Werte des Felds „Student“ aus.](/tableau/current/de-de/prep/de-de/Img/prep_fillDown_calcResults.png)

## Laufende Berechnung

_Wird in Tableau Prep Builder ab Version 2023.3, Tableau Server ab Version 2023.3 und im Internet in Tableau Cloud unterstützt._

Mit einer laufenden Berechnung wird die kumulative Summe oder der Durchschnitt eines Werts und aller vorherigen Werte in der Spalte berechnet. Das folgende Beispiel zeigt die Ergebnisse einer laufenden Berechnung für die Summe des Umsatzes im Zeitverlauf.

![Eine Tabelle mit der Summe der Verkäufe.](/tableau/current/de-de/prep/de-de/Img/prep_runnngSum_int1.png)

![Eine laufende Berechnung der Verkaufssumme.](/tableau/current/de-de/prep/de-de/Img/prep_runningSum_int2.png)

#### Visueller Berechnungs-Editor von Prep

1. Klicken Sie auf einer Profilkarte oder in einem Ergebnisfenster auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png), und wählen Sie Berechnetes Feld erstellen > Abwärts füllen aus.

![Erstellen einer Tabellenberechnung.](/tableau/current/de-de/prep/de-de/Img/prep_runningCalc_create.png)

3. Im Abschnitt "Gruppieren nach" können Sie Felder auswählen, um die Daten bei der Berechnung zu partitionieren. Wenn Sie nicht möchten, dass Ihre Daten partitioniert werden, akzeptieren Sie den Standardwert Vollständige Tabelle.

Nachdem Sie Ihr erstes Feld ausgewählt haben, können Sie Ihrer Partition weitere "Gruppieren nach"-Felder hinzufügen, indem Sie auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png) klicken. Um Felder neu anzuordnen oder zu entfernen, klicken Sie mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) darauf und wählen Sie eine Aktion aus dem Menü aus.

![Über das Rechtsklickmenü können Sie Felder neu anordnen oder entfernen.](/tableau/current/de-de/prep/de-de/Img/prep_filldown_reorder_menu.png)

6. Wählen Sie im Abschnitt Sortieren nach mindestens ein Feld aus, das Sie für die Sortierreihenfolge verwenden möchten. Mit diesem Feld wird angegeben, wie die Zeilen in der Tabelle sortiert werden.

Sie können im Eingabeschritt von Text-, CSV- oder Excel-Dateien auch eine Quellzeilennummer hinzufügen, um die Daten in der Reihenfolge der Datenquelle zu sortieren.

8. Klicken Sie auf das Plus-Symbol (![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png)), um zusätzliche Felder für das "Ordnen nach" zu Ihrer Berechnung hinzuzufügen. Sie müssen mindestens ein Feld auswählen. Klicken Sie auf das Sortiersymbol ![Das Sortiersymbol. Ändert die Feldreihenfolge bei „Sortieren nach“ von aufsteigend (ASC) nach absteigend (DESC).](/tableau/current/de-de/prep/de-de/Img/prep_calc_diff_from_sort.png), um die Sortierung von aufsteigend (ASC) in absteigend (DESC) zu ändern. Sie können auch mit der rechten Maustaste bzw. bei gedrückter Strg-Taste (MacOS) klicken und eine Aktion aus dem Menü auswählen, um Felder neu anzuordnen oder zu entfernen.
9. Wählen Sie im Abschnitt Ergebnisse die Aggregation aus, die Sie durchführen möchten: SUM für eine laufende Summe oder AVG für einen laufenden Durchschnitt.
10. Klicken Sie auf die Zeilen in der Ergebnistabelle, um eine aktualisierte Vorschau des ausgewählten Werts anzuzeigen. Die Zeilen, die zur Durchführung der Berechnung verwendet wurden, werden durch Anmerkungen hervorgehoben.
    
    ![Die Summe einer laufenden Berechnung des Umsatzes.](/tableau/current/de-de/prep/de-de/Img/prep_runningCalc_sum.png)
11. Doppelklicken Sie im linken Fensterbereich in die Feldüberschrift und geben Sie einen Namen für Ihre Berechnung ein.
12. Klicken Sie auf Fertig, um Ihr neues berechnetes Feld hinzuzufügen. Im Bereich "Änderungen" können Sie die Berechnung sehen, die Tableau Prep generiert hat. Klicken Sie auf Bearbeiten, um den visuellen Berechnungs-Editor zu öffnen und Änderungen vorzunehmen.

![Ein laufender Berechnungs-Editor, der Berechnungen anzeigt.](/tableau/current/de-de/prep/de-de/Img/prep_runningCalc_syntax.png)

#### Berechnungs-Editor

1. Klicken Sie in der Symbolleiste des Profilbereichs auf Berechnetes Feld erstellen oder klicken Sie auf einer Profilkarte oder in einer Datentabelle auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) und wählen Sie Berechnetes Feld erstellen > Benutzerdefinierte Berechnung.
2. Geben Sie im Berechnungs-Editor eine Formel ein. Beispielsweise können Sie basierend auf den folgenden Daten mithilfe der Funktion `RUNNING_SUM` den gesamten _Umsatz_ im Zeitverlauf berechnen. Die Daten sind nicht partitioniert und werden mithilfe der Option Vollständige Tabelle gruppiert. Das Feld _Reihenfolge_ wird zum Sortieren in chronologischer Reihenfolge verwendet und _Umsatz_ wird zur Berechnung der Daten verwendet.
    
    ![Eine Tabelle mit der Summe der Verkäufe.](/tableau/current/de-de/prep/de-de/Img/prep_runnngSum_int1.png)
    
    ![Eine Berechnung mit einer laufenden Summe.](/tableau/current/de-de/prep/de-de/Img/prep_runningCalc_withOutPart.png)
3. Geben Sie einen Namen für die Berechnung ein und klicken Sie auf Speichern.
    
    Die Ergebnisse der laufenden Summe werden im Berechnungsfenster hervorgehoben dargestellt.
    
    ![Eine laufende Berechnung der Verkaufssumme.](/tableau/current/de-de/prep/de-de/Img/prep_runningCalc_sumOfSales.png)