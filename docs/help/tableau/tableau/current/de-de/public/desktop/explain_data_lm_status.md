---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fde56ad8901c84daf77ae5a0d116cec32eba9ffb32537acb9c9a7ba5f01715a
title: Analysierte Felder in "Erklär die Daten"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59e0e25d6479f64f5369d27b63150699b812fc7f1e4f61881c2447d9b08cb97d
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Analysierte Felder in "Erklär die Daten"

"Erklär die Daten" führt eine statistische Analyse auf einem Dashboard oder einem Blatt durch, um Markierungen zu finden, die Ausreißer sind, oder speziell für eine von Ihnen ausgewählte Markierung. Die Analyse berücksichtigt auch möglicherweise verwandte Datenpunkte aus der Datenquelle, die in der aktuellen Ansicht nicht dargestellt sind.

"Erklär die Daten" nimmt möglicherweise nicht jede Spalte aus der Datenquelle in die Analyse auf. In vielen Fällen werden bestimmte Arten von Feldern automatisch aus der Analyse ausgeschlossen. Weitere Informationen finden Sie unter [Standardmäßig ausgeschlossene Felder](#DefaultExcFields).

![Erklär die Daten: Anzeigen von analysierten Feldern.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_viewfields.gif)

**Hinweis** : Dimensionen mit mehr als 500 eindeutigen Werten werden für die Analyse nicht berücksichtigt (es sei denn, der Autor hat dies in den Einstellungen für "Erklär die Daten" erlaubt).

Alle Benutzer können Informationen darüber anzeigen, welche Felder in der aktuellen Analyse enthalten oder ausgeschlossen sind. Creators und Explorer mit Bearbeitungsberechtigungen können die Felder bearbeiten, die von "Erklär die Daten" für statistische Analysen verwendet werden.

## Anzeigen der durch "Erklär die Daten" analysierten Felder

Wenn Sie eine Erklärung für eine Kennzahl erweitern, die einen Beitrag zu dem Wert der Markierung leistet, wird unten im Bereich "Datenhandbuch" ein Link angezeigt, der die Anzahl der in der Analyse berücksichtigten Felder angibt.

![Details von „Erklär die Daten“ mit einem Link zum Anzeigen der 14 von 23 Feldern, die für den höheren Summenwert relevant sind.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_fieldslink.png)

Klicken Sie auf den Link, um die Liste der Felder anzuzeigen, die in der aktuellen statistischen Analyse enthalten oder davon ausgeschlossen sind.

Wenn eine Datenquelle mehr als 1.000 nicht visualisierte Dimensionen oder Kennzahlen enthält, werden Sie möglicherweise in einer Benachrichtigung gefragt, ob "Erklär die Daten" weitere Felder berücksichtigen soll. Klicken Sie auf Alle erklären, um eine Analyse auszuführen, die weitere Felder enthält. Die Analyse kann länger dauern.

#### So zeigen Sie von "Erklär die Daten" für statistische Analysen verwendete Felder an

1. [Führen Sie "Erklär die Daten" für ein Dashboard, ein Blatt oder eine Markierung aus](https://help.tableau.com/current/public/desktop/de-de/explain_data_basics.htm#RunExD).
2. Klicken Sie im Bereich "Datenhandbuch" unter **Trägt bei zum Wert von** auf einen Kennzahlnamen.  
      
    ![„Erklär die Daten“-Details zu einer analysierten Markierung mit hervorgehobenem Text, der einen höheren als den erwarteten Gesamtwert der Reisedistanz von 8.800 beschreibt.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_viewfields1.png)
3. Klicken Sie unten im Bereich auf den Link _Anzahl-von-Feldern_.  
      
    ![„Erklär die Daten“-Details zu einer analysierten Markierung, mit hervorgehobenem Text „12 von 23 Feldern“.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_viewfields2.png)

## Ändern der für die statistische Analyse verwendeten Felder

Creators und Explorer mit Bearbeitungsberechtigungen können auf der Registerkarte "Felder" des Dialogfelds mit den Einstellungen für "Erklär die Daten" Felder auswählen, die in die statistische Analyse eingeschlossen oder aus der statistischen Analyse ausgeschlossen werden sollen.

![Fenster mit den Einstellungen von „Erklär die Daten“, das Informationen zu den Dateneinstellungen, einschließlich Feldern und Datentypen, bereitstellt.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_settings.png)

Wenn eine Datenquelle eine große Anzahl von eindeutigen Werten (bis zu 500) enthält, werden diese Felder nicht in die Analyse einbezogen.

#### So bearbeiten Sie die für die statistische Analyse durch "Erklär die Daten" verwendeten Felder

Einstellungen für analysierte Felder werden auf Datenquellenebene angewendet.

1. Führen Sie "Erklär die Daten" für eine Markierung aus, wenn Sie eine Ansicht bearbeiten.
2. Klicken Sie unten im Bereich "Datenhandbuch" auf das Einstellungssymbol. Klicken Sie alternativ in der Ansicht "Analysierte Felder" auf die Schaltfläche Bearbeiten ([Öffnen analysierter Felder](#ViewAnalyzed)).  
      
    ![Schaltfläche „Bearbeiten“ im Bereich „Analysierte Felder“.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_editfields.png)
3. Klicken Sie im Dialogfeld mit den Einstellungen für "Erklär die Daten" auf die Registerkarte Felder.
4. Klicken Sie auf einen Dropdown-Pfeil neben einem Feldnamen, wählen Sie Automatisch oder Nie einschließen aus, und klicken Sie dann auf OK.  
      
    Beachten Sie, dass Felder weniger als 500 eindeutige Werte aufweisen müssen, um in die Analyse aufgenommen zu werden.  
      
    ![Fenster mit den Einstellungen für „Erklär die Daten“ mit einer ausgewählten Kennzahl und dem erweiterten Dropdown-Menü, um Optionen zum Ein- oder Ausschließen des Felds anzuzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_excludefield.png)

## Standardmäßig ausgeschlossene Felder

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>Standardmäßig ausgeschlossene Felder</th><th>Ausschlussgründe</th></tr></thead><tbody><tr><td><p>Alle nicht visualisierten Measures, wenn mehr als 1.000 Kennzahlen in der Datenquelle vorhanden sind.</p><p>Alle nicht visualisierten Dimensionen, wenn sich mehr als 1.000 Dimensionen in der Datenquelle befinden.</p></td><td><p>Die Berechnung von Erläuterungen für mehr als 1.000 nicht visualisierte Kennzahlen oder Dimensionen kann länger dauern, manchmal mehrere Minuten. Diese Felder werden standardmäßig für die Erstanalyse ausgeschlossen, Sie können sie jedoch für die weitere Analyse einschließen.</p><p>In diesem Fall wird möglicherweise eine Warnung angezeigt, in der Sie gefragt werden, ob "Erklär die Daten" weitere Felder berücksichtigen soll. Klicken Sie auf den Warnungslink, um weitere Informationen zu erhalten. Klicken Sie auf <span class="uicontrol">Alle erklären</span>, um eine Analyse auszuführen, die weitere Felder enthält.</p></td></tr><tr><td>Felder, die Geometrie, Breitengrad oder Längengrad verwenden</td><td>Geometrie, Breitengrad oder Längengrad allein können niemals Erklärungen sein. Es ist sehr wahrscheinlich, dass eine den Breiten- oder Längengrad anzeigende Erklärung, auf eine falsche Korrelation und nicht auf eine wahrscheinliche Erklärung zurückzuführen ist.</td></tr><tr><td>Dimensionen mit hoher Kardinalität (Dimensionen mit &gt; 500 Elementen)</td><td><p>Die Berechnung von Dimensionen mit hoher Kardinalität dauert länger. Größen mit mehr als 500 eindeutigen Werten werden bei der Analyse nicht berücksichtigt.</p></td></tr><tr><td>Gruppen, Partitionen oder Sets</td><td>Werden derzeit nicht unterstützt.</td></tr><tr><td>Tabellenberechnungen</td><td>Tabellenberechnungen können nicht analysiert werden, wenn Tabellenberechnungen auf einer anderen Detailgenauigkeit als die Ansicht liegen.</td></tr><tr><td>Nicht visualisierte Kennzahlen, die nicht gemittelt werden können</td><td>Nicht visualisierte Kennzahlen, die nicht gemittelt werden können, umfassen Kennzahlen, die berechnete Felder sind, in denen der Berechnungsausdruck Aggregationen enthält (werden als AGG()-Felder angezeigt, wenn sie zum Blatt hinzugefügt werden).</td></tr><tr><td>Diskrete Kennzahlen und fortlaufende Dimensionen</td><td>Werden derzeit nicht unterstützt.</td></tr><tr><td>Ausgeblendete Felder</td><td>Nicht verfügbar.</td></tr><tr><td>Berechnete Felder mit Fehlern</td><td>Es sind keine zu analysierenden Werte vorhanden.</td></tr></tbody></table>