---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa8580fabbc5ce95d6a69c125cbd8d932fad3a8460e94c834a4c8407c5923049
title: Erste Schritte mit „Erklär die Daten“
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/explain_data_basics.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/explain_data_basics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb19ccdbee27f091ed2563501843ff2705c744a7f960664938c1b73999d8346d
description: Get started running Explain Data on a dashboard, sheet, or mark.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erste Schritte mit „Erklär die Daten“

Verwenden Sie "Erklär die Daten" in Ihrem Analyseablauf, während Sie die Markierungen in einer Visualisierung untersuchen. "Erklär die Daten" wird automatisch ausgeführt, wenn der Bereich "Datenhandbuch" geöffnet ist, und wird basierend auf der aktuellen Auswahl (Dashboard, Blatt oder Markierung) aktualisiert.

<table style="margin-left: 0; margin-right: auto; width: 100%"><colgroup><col style="width: 350px;"><col style="width: 350px;"></colgroup><tbody><tr><td class="table--plain"><p style="font-weight: bold;">Verwenden von "Erklär die Daten"</p><ul><li><a href="#RunExD" class="xref">Ausführen von "Erklär die Daten" für ein Dashboard, ein Blatt oder eine Markierung</a></li><li><a href="#Drill" class="xref">Aufschlüsseln von Erklärungen</a></li><li><a href="#ViewFields" class="xref">Anzeigen analysierter Felder</a></li><li><a href="#TermsToKnow" class="xref">Begriffe und Konzepte in Erklärungen</a></li><li><a href="https://help.tableau.com/current/public/desktop/de-de/explain_data_explanation_types.htm">Arten von Erklärungen</a></li></ul></td><td class="table--plain"><p style="font-weight: bold;">Erstellen von Arbeitsmappen und Steuern des Zugriffs</p><ul><li><a href="https://help.tableau.com/current/public/desktop/de-de/explain_data_requirements.htm" target="_blank">Anforderungen und Überlegungen zu Verwendung von "Erklär die Daten"</a></li><li><a href="https://help.tableau.com/current/public/desktop/de-de/explain_data_control_access.htm" target="_blank">Ändern von Einstellungen für "Erklär die Daten" (nur für Autoren)</a></li><li><a href="https://help.tableau.com/current/public/desktop/de-de/explain_data_control_access.htm" class="xref">Steuern des Zugriffs auf "Erklär die Daten"</a></li><li><a href="https://help.tableau.com/current/public/desktop/de-de/explain_data_enable.htm" class="xref">Deaktivieren oder Aktivieren von "Erklär die Daten" für eine Site</a></li><li><a href="https://help.tableau.com/current/public/desktop/de-de/explain_data_explained.htm" class="xref">Funktionsweise von "Erklär die Daten"</a></li></ul></td></tr></tbody></table>

## Ausführen von "Erklär die Daten" für ein Dashboard, ein Blatt oder eine Markierung

Dies sind die grundlegenden Schritte zum Ausführen von Explain Data in Tableau Desktop, Tableau Cloud und Tableau Server:

1. Öffnen Sie ein Dashboard oder Blatt in einer Arbeitsmappe.
2. Wählen Sie in der Ansichtssymbolleiste Datenhandbuch ![Datenhandbuch-Symbol](/tableau/current/de-de/public/desktop/de-de/Img/data_guide_icon.png) aus, um den Bereich "Datenhandbuch" zu öffnen.
3. Wenn Sie ein Dashboard öffnen, wird "Erklär die Daten" es auf Ausreißer hin analysieren.  
      
    ![Entdeckte Ausreißer, die im Bereich "Datenhandbuch" für ein Dashboard angezeigt werden](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_dg_dashboard.png)  
      
    Wenn Sie ein Blatt in dem Dashboard auswählen, analysiert "Erklär die Daten" die Markierungen in diesem Blatt auf Ausreißer.  
      
    ![„Erklär die Daten“: Detaillierte Erklärung für ein ausgewähltes Blatt.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_dg_sheet.png)  
      
    Wenn Sie eine Markierung in dem Dashboard auswählen, analysiert "Erklär die Daten" diese Markierung speziell auf Erklärungen.  
      
    ![„Erklär die Daten“: Ausführliche Erklärung für eine ausgewählte Markierung.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_dg_mark.png)  
      
    Die erklärten Markierungen werden in der Visualisierung hervorgehoben, wenn Sie die zugehörigen Erklärungen auswählen.

Optional können Sie eine Markierung in einer Visualisierung auswählen und den Cursor über die Markierung bewegen. Wählen Sie im Tooltip-Menü **Datenhandbuch** ![Datenhandbuch-Symbol](/tableau/current/de-de/public/desktop/de-de/Img/data_guide_icon.png) aus.  
  
![Bild des Markierungs-Tooltips mit ausgewähltem Datenhandbuch-Symbol](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_tooltip_dg2.png)

Wählen Sie in Tableau Public die Glühbirne im Tooltip-Menü aus, um "Erklär die Daten" auszuführen.  
  
![Klicken Sie in einem Markierungs-Tooltip-Menü auf das Glühbirnensymbol, um "Erklär die Daten" auszuführen.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_tooltip_button.png)  
  
Mögliche Erklärungen für den Wert der analysierten Markierung werden im Bereich "Datenhandbuch" angezeigt. Wählen Sie verschiedene Erklärungsnamen aus, um die Details zu erweitern, und beginnen Sie mit der näheren Erkundung.

### Berechtigungen, die für "Erklär die Daten" erforderlich sind, damit Erklärungen angezeigt werden

Wenn entdeckte Ausreißer mit einem Hinweis angezeigt werden, den Eigentümer der Visualisierung zu kontaktieren, benötigen Sie eine Berechtigung, um diese Art von Erklärungen anzuzeigen. Wählen Sie den Namen des Eigentümers aus, um auf dessen Tableau-Inhaltsseite mit seiner E-Mail-Adresse zu gelangen. Kontaktieren Sie den Eigentümer, um ihn zu bitten, Ihnen die "Erklär die Daten"-Berechtigungen für die Arbeitsmappe oder Ansicht zu erteilen.

Wenn Sie der Eigentümer der Arbeitsmappe sind, finden Sie unter [Steuern, wer "Erklär die Daten" verwenden kann und was sichtbar sein soll](https://help.tableau.com/current/public/desktop/de-de/explain_data_control_access.htm#Control) weitere Informationen über das Festlegen von Berechtigungen.

### Tipps zur Verwendung von "Erklär die Daten"

- Es können nicht mehrere Markierungen zum Vergleich miteinander ausgewählt werden.
- Die Ansicht muss Markierungen enthalten, die über SUM, AVG, COUNT, COUNTD oder AGG (ein berechnetes Feld) aggregiert werden.
- Wenn "Erklär die Daten" den ausgewählten Markierungstyp nicht analysieren kann, wird eine Meldung angezeigt, die den Grund dafür angibt. Weitere Informationen finden Sie unter [Situationen, in denen "Erklär die Daten" nicht verfügbar ist](https://help.tableau.com/current/public/desktop/de-de/explain_data_requirements.htm#NotAvailable).
- Die Daten müssen aus einer einzelnen primären Datenquelle stammen. Mit verschmolzenen oder mehrdimensionalen Datenquellen funktioniert "Erklär die Daten" nicht.
- Informationen dazu, welche Merkmale eine Datenquelle für die Verwendung mit "Erklär die Daten" interessant machen, finden Sie unter [Anforderungen und Überlegungen zu Verwendung von "Erklär die Daten"](https://help.tableau.com/current/public/desktop/de-de/explain_data_requirements.htm).

## Aufschlüsseln von Erklärungen

1. Wählen Sie im Bereich "Datenhandbuch" einen Erklärungsnamen aus, um weitere Details anzuzeigen.
    
    Wählen Sie eine Erklärung aus, um deren Details ein- oder auszublenden.
2. Scrollen Sie, um weitere Details zu der Erklärung anzuzeigen.
3. Bewegen Sie den Mauszeiger über Diagramme in den Erklärungen, um Details zu verschiedenen Datenpunkten anzuzeigen. Wählen Sie das Symbol zum Öffnen ![Symbol „Ansicht öffnen“.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_openviewicon.png), um eine größere Version der Visualisierung anzuzeigen.
    
    Ersteller oder Interaktoren, die die Ansicht zum Bearbeiten öffnen, können auf das Symbol Öffnen![Symbol „Ansicht öffnen“.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_openviewicon.png) klicken, um die Visualisierung als neues Arbeitsblatt zu öffnen und die Daten weiter zu untersuchen.
    
    **Hinweis:** Ersteller und Interaktoren mit Bearbeitungsberechtigungen können auch Einstellungen für "Erklär die Daten" steuern. Weitere Informationen finden Sie unter [Steuern des Zugriffs auf "Erklär die Daten"](https://help.tableau.com/current/public/desktop/de-de/explain_data_control_access.htm).
4. Bewegen Sie den Mauszeiger über ein Hilfesymbol ![Hilfesymbol „Erklär die Daten“.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_helpicon.png), um eine Quickinfo-Hilfe zu einer Erklärung anzuzeigen. Wählen Sie das Hilfesymbol ![Hilfesymbol „Erklär die Daten“.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_helpicon.png), um die Quickinfo geöffnet zu halten. Wählen Sie einen Link mit der Aufschrift **Erfahren Sie mehr**, um das zugehörige Hilfethema zu öffnen.

## Anzeigen analysierter Felder

1. [Ausführen von "Erklär die Daten" für ein Dashboard, ein Blatt oder eine Markierung](#RunExD).
2. Wählen Sie im Bereich "Datenhandbuch" unter **Zugrunde liegende Werte erkunden** den Namen einer Zielkennzahl.  
    ![„Erklär die Daten“-Details zu einer analysierten Markierung mit hervorgehobenem Text, der einen höheren als den erwarteten Gesamtwert der Reisedistanz von 8.800 beschreibt.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_viewfields1.png)
3. Klicken Sie unten im Bereich auf den Link mit der _Anzahl der Felder_.  
    ![Detailinformationen aus „Erklär die Daten“ zu einer analysierten Markierung, wobei die Textstelle „14 von 23 Feldern“ hervorgehoben ist.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_viewfields2.png)

Autoren haben die Möglichkeit, Einstellungen für "Erklär die Daten" zu öffnen, um zu steuern, welche Felder in die Analyse aufgenommen werden sollen. Weitere Informationen finden Sie unter [Ändern von Feldern für statistische Analysen](https://help.tableau.com/current/public/desktop/de-de/explain_data_lm_status.htm#IncludeExcludeFields).

## Begriffe und Konzepte in Erklärungen

Die folgenden Begriffe und Konzepte tauchen häufig in Erklärungen auf. Es kann hilfreich sein, sich mit deren Bedeutung im Zusammenhang mit der Verwendung von "Erklär die Daten" vertraut zu machen.

Was ist eine Markierung?

Eine Markierung ist ein auswählbarer Datenpunkt, der einige zugrunde liegende Datensatzwerte in Ihren Daten zusammenfasst. Eine Markierung kann aus einem einzelnen Datensatz oder aus mehreren aggregierten Datensätzen bestehen. Markierungen in Tableau können auf viele verschiedene Arten angezeigt werden, z. B. als Linien, Formen, Balken und Zellentext.

Tableau ruft die Datensätze, aus denen die Markierung besteht, basierend auf der Schnittmenge der Felder in der Ansicht ab.

Die **analysierte Markierung** bezieht sich auf eine Markierung in einem Dashboard oder einem Blatt, das von "Erklär die Daten" analysiert wurde.

Weitere Informationen zu Markierungen finden Sie unter [Markierungen](https://help.tableau.com/current/pro/desktop/de-de/view_parts.htm#Marks).

Was bedeutet "erwartet"?

Der erwartete Wert für eine Markierung ist der Medianwert im erwarteten Wertebereich der zugrunde liegenden Daten Ihrer Visualisierung. Der erwartete Bereich ist der Wertebereich zwischen dem 15. und 85. Perzentil, den das statistische Modell für die analysierte Markierung vorhersagt. Tableau bestimmt den erwarteten Bereich jedes Mal, wenn es an einer ausgewählten Markierung eine statistische Analyse durchführt.

Wenn eine Zusammenfassung der erwarteten Werte besagt, dass die Markierung _niedriger als erwartet_ oder _höher als erwartet_ ist, bedeutet dies, dass der aggregierte Markierungswert außerhalb des Wertebereichs liegt, den ein statistisches Modell für die Markierung vorhersagt. Wenn eine Zusammenfassung der erwarteten Werte besagt, dass die Markierung _etwas niedriger_ oder _etwas höher_ als erwartet ist oder _innerhalb der natürlichen Schwankungsbreite_ liegt, bedeutet dies, dass der aggregierte Markierungswert innerhalb des Bereiches vorhergesagter Markierungswerte liegt, aber niedriger bzw. höher als der Median ist.

Weitere Informationen dazu finden Sie unter [Was ist ein erwarteter Bereich?](https://help.tableau.com/current/pro/desktop/de-de/explain_data_explained.htm#ExpectedRangeLM).

Was sind Dimensionen und Kennzahlen?

Jeder Spaltenname in einer Datenbank ist ein Feld. So sind zum Beispiel "Produktname" und "Verkäufe" jeweils Felder. In Tableau werden Felder, die Daten kategorisieren (wie z. B. Produktname), als Dimensionen bezeichnet. Felder mit quantifizierbaren Daten (wie z. B. Verkäufe) werden als Kennzahlen bezeichnet. Tableau aggregiert Kennzahlen standardmäßig, wenn Sie diese in eine Ansicht ziehen.

Einige Erklärungen beschreiben, wie die zugrunde liegenden Datensatzwerte und die Aggregationen dieser Werte zu dem Wert der analysierten Markierung beitragen können. Andere Erklärungen können die Verteilung von Werten über eine Dimension für die analysierte Markierung erwähnen.

Wenn Sie "Erklär die Daten" an einer Markierung ausführen, berücksichtigt die Analyse Dimensionen und Kennzahlen in der Datenquelle, die nicht in der Ansicht dargestellt sind. Diese Felder werden als nicht visualisierte Dimensionen und nicht visualisierte Kennzahlen bezeichnet.

Weitere Informationen zu Dimensionen und Kennzahlen finden Sie unter [Dimensionen und Kennzahlen](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm).

Was ist eine Aggregierung oder Aggregation?

Eine Aggregierung ist ein Wert, der eine Zusammenfassung oder ein Gesamtwert ist. Tableau wendet Aggregationen wie SUM oder AVG automatisch an, wenn Sie eine Kennzahl auf Zeilen, Spalten, eine optionale Karte "Markierungen" oder die Ansicht ziehen. Kennzahlen werden beispielsweise als SUM(Verkäufe) oder AVG(Verkäufe) angezeigt, um anzugeben, wie die Kennzahl aggregiert wird.

Für die Verwendung von "Erklär die Daten" muss Ihre Visualisierung eine Kennzahl verwenden, die mit SUM, AVG, COUNT, COUNTD oder AGG aggregiert ist.

Weitere Informationen über Aggregationen erhalten Sie unter [Datenaggregation in Tableau](https://help.tableau.com/current/pro/desktop/de-de/calculations_aggregation.htm).

Was ist ein Datensatzwert?

Ein Datensatz ist eine Zeile in einer Datenbanktabelle. Eine Zeile enthält Werte, die zu den einzelnen Feldern gehören. In diesem Beispiel sind Kategorie, Produktname und Verkäufe Felder (oder Spalten). Möbel, Stehlampe und $96 sind die Werte.

<table class="table--plain" style="width: 360px"><colgroup><col style="width: 120px;"><col style="width: 120px;"><col style="width: 120px;"></colgroup><tbody><tr><td style="font-weight: bold;">Kategorie</td><td style="font-weight: bold;">Produktname</td><td style="font-weight: bold;">Verkäufe</td></tr><tr><td>Möbel</td><td>Stehlampe</td><td>96,00&nbsp;$</td></tr></tbody></table>

Was ist eine Verteilung?

Eine Verteilung ist eine Liste aller möglichen Werte (oder Intervalle) der Daten. Sie zeigt auch an, wie oft jeder Wert auftritt (Häufigkeit).