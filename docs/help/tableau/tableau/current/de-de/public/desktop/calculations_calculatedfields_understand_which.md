---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c554b0b5da9526f0dd3d841b02c6ecb7388a09fec54c6bb93d6ffe7aed4793e9
title: Auswählen des richtigen Berechnungstyps
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/calculations_calculatedfields_understand_which.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_understand_which.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8093f5a94caad5fb75248e2f06234118061844a2eff2feed12bb5af9fa06c621
description: Choose the right calculation type for your analysis among basic, LOD, and table calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Auswählen des richtigen Berechnungstyps

Der von Ihnen ausgewählte Berechnungstyp hängt von Ihren Analyseanforderungen, der zu beantwortenden Frage und dem Layout Ihrer Visualisierung ab.

## Welche Berechnung eignet sich für Ihre Analyse?

Die Auswahl des für Ihre Analyse zu verwendenden Berechnungstyps ist nicht immer einfach. Berücksichtigen Sie bei Ihrer Entscheidung die folgenden Fragen und Beispiele.

**Hinweis:** Dieser Inhalt wurde zuerst im Tableau-Blog veröffentlicht. Sie finden ihn unter [A Handy Guide to Choosing the Right Calculation for Your Question](https://www.tableau.com/de-de/about/blog/2016/4/guide-choosing-right-calculation-your-question-53667) (Eine praktische Anleitung zum Auswählen der richtigen Berechnung für Ihre Frage).

  

### Grundlegender Ausdruck oder Tabellenberechnung?

**Frage 1**:

Verfügen Sie bereits über alle Datenwerte, die Sie für die Visualisierung benötigen?

- Wenn die Antwort **ja** lautet: Sie können eine Tabellenberechnung verwenden.
- Wenn die Antwort **nein** lautet: Verwenden Sie eine einfache Berechnung.

![Ein Flussdiagramm, das Ihnen bei der Entscheidung hilft, ob Sie eine Tabellenberechnung oder einen einfachen Ausdruck verwenden möchten, je nachdem, ob alle Datenwerte in der Visualisierung vorhanden sind. Falls Sie bereits über alle Datenwerte verfügen, die Sie für die Visualisierung benötigen können Sie einen einfachen Ausdruck verwenden. Wenn nicht, verwenden Sie eine Tabellenberechnung.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasics_flowchart1.png)

##### **Beispiel**:

Sehen Sie sich die folgenden zwei Visualisierungen an. Die Visualisierung auf der linken Seite ist ein Balkendiagramm, in dem der Gesamtumsatz pro Land/Region angezeigt wird. Die Visualisierung auf der rechten Seite zeigt zudem den Umsatz pro Land/Region, der Umsatz wurde jedoch disaggregiert.

Wie können Sie das 90. Perzentil des Umsatzes für jede dieser Visualisierungen berechnen?

![Zwei Diagramme zeigen die Umsätze nach Land/Region. Ein Diagramm ist ein Balkendiagramm und das andere ist ein Streudiagramm.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasic_chart1.png)

Das Balkendiagramm auf der linken Seite wird durch SUM aggregiert. Die Details in der Ansicht sind für die Verwendung einer Tabellenberechnung daher nicht ausreichend. Sie können einen grundlegenden Aggregatausdruck verwenden, um das 90. Perzentil des Umsatzes für jedes Land in diesem Beispiel zu berechnen. Verwenden Sie dazu die folgende Formel:

PERCENTILE(\[Sales\], .90)

Dies ergibt einen Wert für das 90. Perzentil pro Land als eine Beschriftung für jeden Balken.

![Ein horizontales Balkendiagramm zeigt die Umsätze nach Ländern.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasic_chart2.png)

Das Diagramm auf der rechten Seite enthält jedoch einen Datenwert für jeden Bestellauftrag. Es werden eine größere Verteilung und Ausreißer angezeigt. Die Details in der Ansicht sind für die Verwendung einer Tabellenberechnung ausreichend.

Sie können das 90. Perzentil des Umsatzes für jedes Land berechnen, indem Sie ein Verteilungsband (Äquivalent zu einer Tabellenberechnung) verwenden. In dieser Visualisierung ist mehr Kontext vorhanden.

![Ein Streudiagramm zeigt die Umsätze nach Ländern.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasic_chart3.png)

Beide Berechnungen führen zu denselben Werten. Ihre gewonnenen Erkenntnisse unterscheiden sich jedoch auf Basis der Detailgenauigkeit (der Datenmenge) in der Visualisierung.

  

### Grundlegender Ausdruck oder LOD-Ausdruck (Detailgenauigkeit)?

Wenn Sie nicht über alle Daten verfügen, die Sie für die Visualisierung benötigen, muss Ihre Berechnung die Datenquelle durchlaufen. Demzufolge müssen Sie eine einfache Berechnung oder einen LOD-Ausdruck verwenden.

Wenn Sie auf [Frage 1](#q1) mit **nein** geantwortet haben, sollten Sie sich Folgendes fragen:

**Frage 2**:

Stimmt die Granularität Ihrer Frage mit der Granularität der Visualisierung oder der Granularität der Datenquelle überein?

- Wenn die Antwort **ja** lautet: Verwenden Sie einen grundlegenden Ausdruck.
- Wenn die Antwort **nein** lautet: Verwenden Sie einen LOD-Ausdruck (Detailgenauigkeit).

![Ein Flussdiagramm, das den Prozess zur Bestimmung der Berechnung von Daten für eine Visualisierung zeigt. Falls Sie bereits über alle Datenwerte verfügen, die Sie für die Visualisierung benötigen können Sie eine Tabellenkalkulation verwenden. Falls nicht, sollten Sie sich fragen, ob die Granularität Ihrer Frage der Granularität der Visualisierung oder der Granularität der Datenquelle entspricht. Wenn dies der Fall ist, verwenden Sie einen Detaillierungsausdruck. Wenn dies nicht der Fall ist, verwenden Sie einen einfachen Ausdruck.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasics_flowchart3.png)

##### **Beispiel**

Sehen Sie sich die folgende Visualisierung an. Sie zeigt das 90. Perzentil des Umsatzes für alle Aufträge in jedem Land an.

![Ein Balkendiagramm, das das 90. Perzentil der Verkäufe nach Land anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasic_chart10.png)

In diesem Beispiel wird die Datenquelle "Sample-Superstore" verwendet, die in Tableau integriert ist. Wenn Sie mit der Datenquelle "Sample-Superstore" vertraut sind, wissen Sie möglicherweise, dass eine Datenzeile pro "Order ID" vorhanden ist. Demzufolge ist "Order ID" die Granularität der Datenquelle. Die Granularität der Visualisierung ist jedoch "Country".

Mit dem folgenden LOD-Ausdruck können Sie herausfinden, wie der 90. Perzentilwert des Umsatzes für Aufträge in jedem Land und die Detailgenauigkeit auf Bestell-ID-Ebene lauten:

 {INCLUDE \[Order ID\] : SUM(\[Sales\])}

Sie können das Feld anschließend ändern, um das 90. Perzentil in der Ansicht zu aggregieren.

Klicken Sie dazu auf das Dropdown-Menü des Felds, und wählen Sie **Kennzahl** > **Perzentil** > **90** aus.

Im folgenden Diagramm wird veranschaulicht, wie der LOD-Ausdruck in diesem Fall funktioniert.

![Ein Diagramm, das die Beziehung zwischen Aggregation und Granularität veranschaulicht.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasics_diagram1.png)

1. Die Daten sind anfangs bei SUM(Sales) vollständig aggregiert und werden dann auf Detailgenauigkeit auf Landebene angezeigt: SUM(Sales) at Country.
2. Die LOD-Berechnung wird angewendet, und die Daten erhalten eine höhere Granularität: SUM(Sales) at Country + Order ID.
3. Die LOD-Berechnung wird zum 90. Perzentil aggregiert: PCT90(SUM(Sales) at Country + Order ID)

Das Ergebnis lautet wie folgt:

![Ein horizontales Balkendiagramm, das das 90. Perzentil der Verkäufe pro Bestell-ID in verschiedenen Ländern anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasic_chart11.png)

### Tabellenberechnung oder LOD-Ausdruck (Detailgenauigkeit)?

Die Auswahl zwischen einer Tabellenberechnung und einer LOD-Berechnung ähnelt sehr stark der Auswahl zwischen einer Tabellenberechnung und einem grundlegenden Ausdruck. Stellen Sie sich die folgenden Fragen:

_Verfügen Sie bereits über alle Datenwerte, die Sie für die Visualisierung benötigen?_

- Wenn diese Antwort **ja** lautet, dann verwenden Sie eine Tabellenberechnung.
- Wenn die Antwortet **nein** lautet, sollten Sie sich Folgendes fragen: _Stimmt die Granularität Ihrer Frage mit der Granularität der Visualisierung oder der Granularität der Datenquelle überein?_ Wenn die Antwort **nein** lautet: Verwenden Sie eine LOD-Berechnung.

![Ein Flussdiagramm, das den Prozess zur Bestimmung der Berechnung von Daten für eine Visualisierung zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasics_flowchart3.png)

### Nur Tabellenberechnungen

Es gibt Situationen, in denen nur eine Tabellenberechnung die Aufgabe erfüllen kann. Dazu zählen:

- Rangfolge
- Rekursion (z. B. kumulative Gesamtwerte)
- Gleitende Berechnungen (z. B. gleitende Mittelwerte)
- Zeilenübergreifende Berechnungen (z. B. Periode vs. Periodenberechnungen)

Verwenden Sie eine Tabellenberechnung, wenn für Ihre Analyse eines dieser Szenarien erforderlich ist.

![Ein Flussdiagramm mit Schritten zur Entscheidung, welche Berechnungsart verwendet werden soll.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasics_flowchart4.png)

##### **Beispiel**

Sehen Sie sich die folgende Visualisierung an. Sie zeigt den durchschnittlichen Schlusskurs für verschiedene Aktien zwischen September 2014 und September 2015.

![Ein Liniendiagramm zeigt die Schlusskurse ausgewählter Unternehmen im Verlauf eines Jahres.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasic_chart8.png)

Wenn Sie nachvollziehen möchten, wie oft der Schlusskurs den zugehörigen Bilanzschlusskurs bis heute überschritten hat, müssen Sie eine Tabellenberechnung verwenden, und zwar insbesondere eine rekursive Berechnung.

Warum? Tabellenberechnungen können mehrere Werte für jeden Datenteilbereich (Zelle, Bereich, Tabelle) ausgeben. Demgegenüber können grundlegende und LOD-Ausdrücke nur einen einzelnen Wert für jeden Datenteilbereich oder jede Datengruppierung ausgeben.

Sie müssen einige Schritte durchführen, um zu berechnen, wie oft der Schlusskurs den zugehörigen Bilanzschlusskurs für jede Aktie überschritten hat.

1. Sie müssen alle vorherigen Werte berücksichtigen, um zu sehen, ob Sie einen neuen maximalen Schlusswert erreicht haben. Dazu können Sie die Funktion RUNNING\_MAX verwenden. Die folgende Berechnung wurde mit "Day" (tabellenübergreifend) berechnet und heißt **Record to Date**:
    
    RUNNING\_MAX(AVG(\[Close\]))
2. Als Nächstes können Sie die Tage hervorheben, an denen die Bilanz nicht eingehalten wurde. Verwenden Sie dazu die folgende Berechnung, die mit "Day" (tabellenübergreifend) berechnet wurde und **Count Days Record Broken** heißt:
    
    IF AVG(\[Close\]) = \[Record to Date\]   
    THEN 1   
    ELSE 0   
    END
3. Abschließend können Sie diese Tage mit der folgenden Berechnung zählen, die mithilfe von "Day" (tabellenübergreifend) berechnet wurde:
    
    RUNNING\_SUM(\[Count Days Record Broken\])
    
    Wenn Sie anstelle von Avg(Close) der Ansicht das endgültige berechnete Feld hinzufügen, wird in etwa Folgendes angezeigt:
    
    ![Ein Liniendiagramm, das die Häufigkeit des Auftretens eines Tickersymbols im Laufe der Zeit anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/CalcsBasic_chart9.png)

  

### Mit [Tipps zum Erstellen von Berechnungen](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_understand_formulas.htm) fortfahren

### In dieser Reihe ebenfalls vorhanden:

[Grundlegendes zu Berechnungen in Tableau](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_understand.htm)

[Berechnungstypen in Tableau](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_understand_types.htm)