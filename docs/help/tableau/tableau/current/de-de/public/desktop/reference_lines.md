---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43a0bff43311e30d6269f74b59f889ec0a6c8cd5e0ade088e59a0fafef872abf
title: Referenzlinien, -bänder, -verteilungen und -felder
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/reference_lines.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/reference_lines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cd00d8b2dc6a491550f0d2467d540dfdfb17ed1fb0f31c571f17012f6ac5097
description: Add reference lines, bands, distributions, and box plots to a continuous axis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Referenzlinien, -bänder, -verteilungen und -felder

Sie können Referenzlinien, -bänder, -verteilungen oder Boxplots hinzufügen, um spezifische Werte, Regionen oder Bereiche auf einer fortlaufenden Achse zu identifizieren.Wenn Sie beispielsweise die monatlichen Umsatzzahlen verschiedener Produkte analysieren, fügen Sie zum Vergleich eine Referenzlinie für den durchschnittlichen Umsatz hinzu.

Tableau unterstützt so viele Referenzlinien, -bänder, -verteilungen und Boxplots in einer Ansicht, wie Sie benötigen.

## Arten von Referenzlinien, Bändern, Verteilungen und Boxen

Referenzlinien, Bänder, Verteilungen oder (in Tableau Desktop, aber nicht online) Boxplots können zu jeder beliebigen fortlaufenden Achse in der Ansicht hinzugefügt werden.

- **Referenzlinien**: Fügen Sie eine Referenzlinie an einem konstanten oder berechneten Wert auf der Achse hinzu.Berechnete Werte können auf einem angegebenen Feld basieren.Sie können auch Konfidenzintervalle mit einer Referenzlinie einschließen.
    
    ![Ein Balkendiagramm, das den Umsatz für drei verschiedene Segmente mit einer Referenzlinie anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/reflines1.png)
- **Referenzbänder**: Referenzbänder schattieren einen Bereich hinter den Markierungen in der Ansicht zwischen zwei konstanten oder berechneten Werten auf der Achse.
    
    ![Ein Balkendiagramm, das den Umsatz für drei verschiedene Segmente mit einer Referenzlinie anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/reflines2.png)
- **Referenzverteilungen**: Referenzverteilungen fügen einen Schattierungsverlauf hinzu, um die Verteilung von Werten entlang der Achse anzuzeigen.Verteilung kann durch Prozentsätze, Perzentile, Quantile (wie in der folgenden Abbildung) oder Standardabweichung definiert werden.
    
    ![Ein Balkendiagramm, das den Umsatz für drei verschiedene Segmente mit einer Referenzlinie anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/reflines3.png)
    
    Mit Referenzverteilungen können zudem Bullet-Diagramme erstellt werden.Weitere Details finden Sie weiter unten in diesem Artikel unter [Bullet-Diagramm hinzufügen](#Add_Bullet_Graphs).
- Boxplots: Boxplots (auch als Box-Whisker-Plots bezeichnet) sind ein standardisierter Grafiktyp zum Beschreiben der Verteilung von Werten entlang einer Achse.Boxplots zeigen Quartile (auch "Viertel" genannt) und Whiskers an.In Tableau stehen verschiedene Boxplot-Stile zur Verfügung, und die Position der Whisker und andere Details können konfiguriert werden.
    
    ![Ein Boxplot, das zwei Datensätze vergleicht.](/tableau/current/de-de/public/desktop/de-de/Img/refline_boxplot_modern.png)

## Hinzufügen einer Referenzlinie

Referenzlinien können zu beliebigen fortlaufenden Achsen in der Ansicht hinzugefügt werden.

**So fügen Sie eine Referenzlinie hinzu:**

1. Ziehen Sie Referenzlinie aus dem Bereich Analyse in die Ansicht.Tableau zeigt die möglichen Ziele an.Die Auswahlbereiche sind vom Typ des Elements und der aktuellen Ansicht abhängig.
    
    In einem einfachen Beispiel werden Ihnen im Drop-Zielbereich drei Optionen angeboten:
    
    ![Ziehen Sie ein Referenzband per Drag-and-drop.](/tableau/current/de-de/public/desktop/de-de/Img/reference_bands_simple_drop_web.png)
    
    Diese Ansicht stammt aus einer Webbearbeitungssitzung.In Tableau Desktop ist der Vorgang derselbe, aber es gibt leichte Unterschiede bei der Benutzeroberfläche.Die Begriffe Tabelle, Bereich und Zelle definieren den Bereich für das Element:
    
    ![Drei Balkendiagramme, in denen die Umsätze für drei Regionen in den Jahren 2009 und 2010 verglichen werden. Zu sehen sind die durchschnittlichen Umsätze für die gesamte Tabelle, für jeden Bereich und für jede Zelle.](/tableau/current/de-de/public/desktop/de-de/Img/reflines_scope1.png)
    
    Bei einer komplexeren Ansicht – zum Beispiel bei einer Ansicht mit Doppelachsen – zeigt Tableau einen erweiterten Zielbereich für den Ablegevorgang an:
    
    ![Fügen Sie eine Referenzbandoption mit den Typen „Tabelle“, „Bereich“ und „Zelle“ hinzu.](/tableau/current/de-de/public/desktop/de-de/Img/reference_lines_notsimple_drop_web.png)
    
    Wenn Sie das Element in einem der drei größeren Felder in der Kopfzeile ablegen, wird eine separate Referenzlinie für jedes fortlaufende Feld in der Ansicht hinzugefügt:
    
    ![Ein Liniendiagramm von Gewinn und Umsatz im Zeitverlauf.](/tableau/current/de-de/public/desktop/de-de/Img/reference_lines_we2.png)
    
    Wenn Sie das Element in einem der unteren Felder ablegen, das an einem bestimmten fortlaufenden Feld ausgerichtet ist, wird die Linie auf dieser Achse – mit dem angegebenen Bereich – hinzugefügt.
    
    Wenn Sie die Linie im Zielbereich ablegen, zeigt Tableau ein Dialogfeld an:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Version</b></td><td><b>Webversion</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/addline2.png" style="text-align: center;" alt="Ein Dialogfeld mit Optionen zum Bearbeiten von Referenzlinien, Bändern oder Feldern."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/reference_lines_web3.png" alt="Dialogbot „Linie bearbeiten“ für eine Linie, ein Band oder eine Verteilungslinie."></p></td></tr></tbody></table>
2. Die Option Linie ist oben im Dialogfeld bereits ausgewählt.
3. Wählen Sie ein fortlaufendes Feld aus dem Feld Wert als Basis für Ihre Referenzlinie aus.Sie können auch einen Parameter auswählen.
    
    Ein fortlaufendes Feld, das sich aktuell nicht in der Ansicht befindet, können Sie nicht als Basis für Ihre Referenzlinie auswählen.Wenn Sie ein solches fortlaufendes Feld verwenden möchten, gehen Sie wie folgt vor:
    
    1. Ziehen Sie das fortlaufende Feld aus dem Bereich "Daten" in das Ziel "Details" auf der Karte "Markierungen".
    2. Ändern Sie bei Bedarf die Aggregation des fortlaufenden Felds.
        
        Die Ansicht wird dadurch nicht verändert, es ermöglicht es Ihnen jedoch, das fortlaufende Feld als Basis für Ihr Referenzband zu verwenden.
    3. Klicken Sie auf die Referenzlinie in der Ansicht, und wählen Sie Bearbeiten aus, um das Dialogfeld Linie bearbeiten wieder zu öffnen.
4. Wählen Sie eine Aggregation aus.Welche Aggregationen angezeigt werden, hängt von dem fortlaufenden Feld ab, das Sie auswählen:
    
    - **Gesamtwert**: Platziert eine Linie an der Gesamtsumme aller Werte in entweder der Zelle, dem Bereich oder der gesamten Ansicht.Diese Option ist besonders dann nützlich, wenn ein gewichteter Mittelwert anstelle des Mittelwerts von Mittelwerten berechnet wird.Sie ist auch bei der Arbeit mit einer Berechnung mit einer benutzerdefinierten Aggregation hilfreich.Der Gesamtwert wird anhand der zugrunde liegenden Daten berechnet und verhält sich genauso, als ob Sie eine der Optionen für Gesamtwerte im Menü „Analyse“ auswählen.
    - **Summe**: Platziert eine Linie bei der Summe („SUM“) aller Werte in entweder der Zelle, dem Bereich oder der gesamten Ansicht.
    - **Konstante**: Platziert eine Linie an dem angegebenen Wert auf der Achse.
    - **Minimum**: Platziert eine Linie an dem Minimalwert.
    - **Maximum**: Platziert eine Linie an dem Maximalwert.
    - **Durchschnitt**: Platziert eine Linie an dem Durchschnitt entlang der Achse.
    - **Median**: Platziert eine Linie an dem Medianwert.
5. Wählen Sie aus, wie die Linie beschriftet werden soll:
    
    - **Keine**: Bei Auswahl dieser Option wird die Referenzlinie nicht mit einer Beschriftung versehen.
    - **Wert**: Bei Auswahl dieser Option wird eine Beschriftung hinzugefügt, die den entsprechenden Wert der Linie auf der Achse anzeigt.
    - **Berechnung**: Bei Auswahl dieser Option wird der Name des Feldes, auf dem die Referenzlinie basiert, sowie sämtliche Berechnungen, die durchgeführt werden, angezeigt.
    - **Benutzerdefiniert**: Mit dieser Option können sie eine benutzerdefinierte Beschriftung in das Textfeld eingeben.Über das Menü rechts neben dem Textfeld können Sie Werte einfügen (z. B. die Berechnung oder den Wert selbst).Sie können den Text auch direkt in das Feld eingeben, um einen Wert wie `<Field Name> = <Value>` zu erstellen.
6. Auswählen, wie der Tooltip angezeigt werden soll.
    - **Keine**: Wählen Sie diese Option, wenn keine Quickinfo für die Referenzlinie angezeigt werden soll.
    - **Automatisch**: Wählen Sie diese Option aus, damit die standardmäßige Quickinfo für die Referenzlinie angezeigt wird.
    - **Benutzerdefiniert**: Wählen Sie diese Option aus, um eine benutzerdefinierte Beschriftung in der Quickinfo zu erstellen.Über das Menü rechts neben dem Textfeld können Sie Werte einfügen (z. B. die Berechnung oder den Wert selbst).Sie können den Text auch direkt in das Feld eingeben, um einen Wert wie `<Field Name> = <Value>` zu erstellen.
7. Geben Sie an, ob die Linie zusammen mit einem Konfidenzintervall angezeigt werden soll oder nur die Linie oder nur das Konfidenzintervall.
    
    Konfidenzintervall-Verteilungsbänder schattieren die Region, in die der Bevölkerungsdurchschnitt in _n_ Prozent der Zeit fallen wird, wobei _n_ für den Wert steht, den Sie in dem Dropdown-Menü im rechten Bereich auswählen.Sie können einen der aufgeführten numerischen Werte oder einen Parameter auswählen:
    
    ![Ein Dropdown-Menü mit verschiedenen Optionen für den Durchschnitt, einschließlich 95.](/tableau/current/de-de/public/desktop/de-de/Img/reference_lines_web4.png)
    
    Je höher der ausgewählte Wert, desto breiter sind die Bänder.
8. In Tableau Desktop können Sie außerdem Formatierungsoptionen für die Linie festlegen.
    
    ![Ein Dialogfeld mit Optionen zum Formatieren einer Linie, einschließlich Linientyp, Farbe und Stärke.](/tableau/current/de-de/public/desktop/de-de/Img/addline5.png)
9. Optional können Sie eine Füllfarbe oberhalb und unterhalb der Linie hinzufügen.
    
    ![Das Dialogfeld „Linien formatieren“ zeigt Optionen zum Füllen oberhalb und unterhalb der Linien mit einer Farbpalette aus 18 Farbtönen, von tiefem Schwarz bis zu blassem Blau.](/tableau/current/de-de/public/desktop/de-de/Img/addline6.png)
    
    Wenn Sie eine Linie und ein Konfidenzintervall anzeigen lassen, wird die Schattierung innerhalb des Konfidenzintervalls dunkler und außerhalb des Intervalls heller sein:
    
    ![Boxplot, das die mittlere Internetnutzung nach Region und die auf Konfidenzniveaus hinzugefügten Zeilen zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/addline8.png)
    
    Wenn Sie ein Konfidenzintervall ohne eine Linie anzeigen, werden die Füllfarben ignoriert.Ihre Einstellungen werden angewendet, wenn Sie später entscheiden, dass eine Linie angezeigt werden soll.
10. Wählen Sie bei Bedarf die Option Neu berechnete Linie für hervorgehobene oder ausgewählte Datenpunkte anzeigen.Weitere Informationen finden Sie unter [Vergleichen von Markierungsdaten mit neu berechneten Zeilen](https://help.tableau.com/current/public/desktop/de-de/data_explore_analyze_interact.htm#RecalcLines).

## Hinzufügen von Referenzbändern

Referenzbänder sind schattierte Bereiche hinter den Markierungen in der Ansicht zwischen zwei Konstanten oder berechneten Werten auf der Achse.Referenzlinien oder -bänder können zu beliebigen fortlaufenden Achsen in der Ansicht hinzugefügt werden.

**So fügen Sie ein Referenzband hinzu:**

1. Ziehen Sie Referenzband aus dem Bereich Analyse in die Ansicht.Tableau zeigt die möglichen Ziele an.Die Auswahlbereiche sind vom Typ des Elements und der aktuellen Ansicht abhängig.
    
    In einem einfachen Beispiel werden Ihnen im Drop-Zielbereich nur drei Optionen angeboten:
    
    ![Ziehen Sie ein Referenzband per Drag-and-drop.](/tableau/current/de-de/public/desktop/de-de/Img/reference_bands_simple_drop_web.png)
    
    Die Begriffe Tabelle, Bereich und Zelle definieren den Umfang des Elements:
    
    ![Drei Balkendiagramme, in denen die Umsätze für drei Regionen in den Jahren 2009 und 2010 verglichen werden. Zu sehen sind die durchschnittlichen Umsätze für die gesamte Tabelle, für jeden Bereich und für jede Zelle.](/tableau/current/de-de/public/desktop/de-de/Img/reflines_scope1.png)
    
    Bei einer komplexeren Ansicht – zum Beispiel bei einer Ansicht mit Doppelachsen – zeigt Tableau einen erweiterten Zielbereich für den Ablegevorgang an, der wie folgt aussieht:
    
    ![Fügen Sie eine Referenzbandoption mit den Typen „Tabelle“, „Bereich“ und „Zelle“ hinzu.](/tableau/current/de-de/public/desktop/de-de/Img/reference_bands_notsimple_drop_web.png)
    
    Wenn Sie das Element in einem der drei größeren Felder in der Kopfzeile ablegen, wird ein separater Satz von Bändern für jedes fortlaufende Feld in der Ansicht hinzugefügt:
    
    ![Monatliche Umsatzprognose für Verbraucher, Unternehmen und Home Office.](/tableau/current/de-de/public/desktop/de-de/Img/reference_bands_web2.png)
    
    Wenn Sie das Element jedoch in einem der unteren Felder ablegen, die an einem bestimmten fortlaufenden Feld ausgerichtet sind, wird das Band dessen Achse – mit dem angegebenen Bereich – hinzugefügt.
    
    Wenn Sie das Band in dem Zielbereich ablegen, zeigt Tableau ein Dialogfeld an:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Version</b></td><td><b>Webversion</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/addband2.png" style="text-align: center;" alt="Ein Dialogfeld zum Bearbeiten von Referenzlinien, Bändern oder Feldern in einem Diagramm."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/reference_bands_web3.png" alt="Ein Formular zum Bearbeiten eines Bandes mit Optionen für Minimal- und Maximalwerte und der Möglichkeit, das Band für ausgewählte Daten neu zu berechnen."></p></td></tr></tbody></table>
2. Der Bereich Band ist im oberen Bereich des Dialogfelds bereits ausgewählt.
3. Wählen Sie zwei fortlaufende Felder als Basis für Ihr Referenzband aus, eines in jedem der Wert\-Felder.Sie können auch einen Parameter aus den Dropdown-Listen auswählen.Wählen Sie nicht das gleiche fortlaufende Feld und die gleiche Aggregation in beiden Bereichen aus.
    
    Ein fortlaufendes Feld, das sich aktuell nicht in der Ansicht befindet, können Sie nicht als Basis für Ihr Referenzband auswählen.Wenn Sie ein solches fortlaufendes Feld verwenden möchten, gehen Sie wie folgt vor:
    
    1. Ziehen Sie das fortlaufende Feld aus dem Bereich "Daten" in das Ziel "Details" auf der Karte "Markierungen".
    2. Ändern Sie bei Bedarf die Aggregation des fortlaufenden Felds.
        
        Die Ansicht wird dadurch nicht verändert, es ermöglicht es Ihnen jedoch, das fortlaufende Feld als Basis für Ihr Referenzband zu verwenden.
    3. Klicken Sie auf das Referenzband in der Ansicht, und wählen Sie Bearbeiten aus, um das Dialogfeld Band bearbeiten erneut zu öffnen. Wählen Sie dann das fortlaufende Feld in dem Bereich Wert (von) und eines im Bereich Wert (bis) aus.
4. Wählen Sie für jeden Wert eine Berechnung.Welche Aggregationen angezeigt werden, hängt von dem fortlaufenden Feld ab, das Sie auswählen:
    
    - **Gesamtwert**: Erweitert das Band auf einen Wert, der sich an der Gesamtsumme aller Werte in entweder der Zelle, dem Bereich oder der gesamten Ansicht befindet.Diese Option ist besonders dann nützlich, wenn ein gewichteter Mittelwert anstelle des Mittelwerts von Mittelwerten berechnet wird.Sie ist auch bei der Arbeit mit einer Berechnung mit einer benutzerdefinierten Aggregation hilfreich.Der Gesamtwert wird anhand der zugrunde liegenden Daten berechnet und verhält sich genauso, als ob Sie eine der Optionen für Gesamtwerte im Menü „Analyse“ auswählen.
    - **Summe**: Erweitert das Band auf einen Wert, der an der Summe aller Werte in entweder der Zelle, dem Bereich oder der gesamten Ansicht liegt.
    - **Konstante**: Erweitert das Band auf einen Wert, der sich an dem angegebenen Wert auf der Achse befindet.
    - **Minimum**: Erweitert das Band auf einen Wert, der an dem Minimalwert liegt.
    - **Maximum**: Erweitert das Band auf einen Wert, der an dem Maximalwert liegt.
    - **Durchschnitt**: Erweitert das Band auf einen Wert, der sich am Durchschnitt entlang der Achse befindet.
    - **Median**: Erweitert das Band auf einen Wert, der am Medianwert liegt.
5. Wählen Sie aus, wie die Bänder beschriftet werden sollen:
    
    - **Keine**: Mit Auswahl dieser Option wird keine Beschriftung für das Referenzband angezeigt.
    - **Wert**: Bei Auswahl dieser Option wird eine Beschriftung hinzugefügt, die den entsprechenden Wert des Bandes auf der Achse zeigt.
    - **Berechnung**: Bei Auswahl dieser Option wird der Name des fortlaufenden Feldes angezeigt, das die Grundlage für das Referenzband bildet, und sämtliche Berechnungen, die ausgeführt werden.
    - **Benutzerdefiniert**: Mit dieser Option können sie eine benutzerdefinierte Beschriftung in das Textfeld eingeben.Über das Menü rechts neben dem Textfeld können Sie Werte einfügen (z. B. die Berechnung oder den Wert selbst).Sie können den Text auch direkt in das Feld eingeben, um einen Wert wie `<Field Name> = <Value>` zu erstellen.
6. Auswählen, wie der Tooltip angezeigt werden soll.
    
    - **Keine**: Wählen Sie diese Option aus, wenn keine Quickinfo für das Referenzband angezeigt werden soll.
    - **Automatisch**: Wählen Sie diese Option aus, damit die standardmäßige Quickinfo für das Referenzband angezeigt wird.
    - **Benutzerdefiniert**: Wählen Sie diese Option aus, um eine benutzerdefinierte Beschriftung in der Quickinfo zu erstellen.Über das Menü rechts neben dem Textfeld können Sie Werte wie die Berechnung oder den Wert selbst einfügen.Sie können den Text auch direkt in das Feld eingeben, um einen Wert wie `<Field Name> = <Value>` zu erstellen.

1. In Tableau Desktop können Sie außerdem Formatierungsoptionen für die Bänder festlegen.Sie können die beiden Werte mit einer Linie markieren oder eine Schattierungsfarbe für das Band auswählen.
    
    ![Ein Dialogfeld zum Bearbeiten von Bändern mit Linien- und Hintergrundfarboptionen.](/tableau/current/de-de/public/desktop/de-de/Img/addband8.png)
2. Wählen Sie bei Bedarf die Option Neu berechnete Linie für hervorgehobene oder ausgewählte Datenpunkte anzeigen.Weitere Informationen finden Sie unter [Vergleichen von Markierungsdaten mit neu berechneten Zeilen](https://help.tableau.com/current/public/desktop/de-de/data_explore_analyze_interact.htm#RecalcLines).

## Hinzufügen von Referenzdistributionen

Wenn Sie eine Referenzverteilung hinzufügen, legen Sie einen, zwei oder mehr Werte fest.Bei einem Wert ist das Ergebnis eine Linie. Bei mindestens zwei Werten ist das Ergebnis ein Satz von einem, zwei oder mehr Bändern.

**So fügen Sie eine Referenzverteilung hinzu:**

1. Ziehen Sie Distributionsband aus dem Bereich Analyse in die Ansicht.Tableau zeigt die möglichen Ziele an.Die Auswahlbereiche sind vom Typ des Elements und der aktuellen Ansicht abhängig.
2. Wählen Sie einen Umfang für die Verteilung aus.Die Begriffe Tabelle, Bereich und Zelle definieren den Umfang des Elements:
    
    ![Drei Balkendiagramme, in denen die Umsätze für drei Regionen in den Jahren 2009 und 2010 verglichen werden. Zu sehen sind die durchschnittlichen Umsätze für die gesamte Tabelle, für jeden Bereich und für jede Zelle.](/tableau/current/de-de/public/desktop/de-de/Img/reflines_scope1.png)
3. Wählen Sie die Berechnung aus, mit der die Verteilung erstellt werden soll:
    
    - **Prozentsätze**: Schattiert das Intervall zwischen den angegebenen Prozentsatzwerten.Trennen Sie zwei oder mehr Prozentsatzwerte durch ein Komma (z. B. `60, 80`), und geben Sie dann an, welche Kennzahl und Aggregierung für die Prozentsätze verwendet werden soll.
        
        ![Ein Dialogfeld mit den Berechnungsprozentsätzen 60 %, 80 %](/tableau/current/de-de/public/desktop/de-de/Img/distribution6.png)
    - **Perzentile**: Schattiert das Intervall an den angegebenen Perzentilen.Wählen Sie _Wert eingeben_ in der Dropdown-Liste Wert aus, und geben Sie dann mindestens zwei numerische Werte ein, die durch Kommas getrennt sind (z. B. `60,80` oder `25, 50, 75`).
    - **Quantile**: Unterteilt die Ansicht mithilfe von Schattierungen und Linien in die angegebene Anzahl von Kacheln.Wenn Sie diese Berechnung auswählen, müssen Sie auch die Anzahl der Kacheln (zwischen 3 und 10) auswählen.Beispiel: Wenn Sie 3 auswählen, berechnet Tableau die Grenzen zwischen dem ersten, zweiten und dritten Terzil, indem die allgemeine Quantil-Funktion aufgerufen wird und die Quantile 33.33 und 66.66 abgefragt werden.Die drei Terzile werden dann unterschiedlich schattiert.
        
        Tableau verwendet zur Berechnung von Quantilen und Perzentilen Schätzungstyp 7 im R-Standard.
    - **Standardabweichung**: Platziert Linien und Schattierungen, um die angegebene Anzahl von Standardabweichungen oberhalb und unterhalb des Mittelwerts anzuzeigen.Wenn Sie diese Option auswählen, müssen Sie den Faktor angeben. Dieser entspricht der Anzahl der Standardabweichungen. Außerdem müssen Sie angeben, ob die Berechnung auf einem Beispiel oder auf der Bevölkerung beruht.
4. Geben Sie an, wie die Distributionsbänder beschriftet werden sollen:
    
    - **Keine**: Bei Auswahl dieser Option wird für die Verteilungsbänder keine Beschriftung angezeigt.
    - **Wert**: Bei Auswahl dieser Option wird eine Beschriftung angezeigt, die dem entsprechenden Wert von jedem Verteilungsband auf der Achse entspricht.
    - **Berechnung**: Bei Auswahl dieser Option wird der Name des fortlaufenden Feldes angezeigt, das die Grundlage für das Referenzband bildet, und sämtliche Berechnungen, die ausgeführt werden.
    - **Benutzerdefiniert**: Mit dieser Option können sie eine benutzerdefinierte Beschriftung in das Textfeld eingeben.Über das Menü rechts neben dem Textfeld können Sie Werte wie die Berechnung oder den Wert selbst einfügen.Sie können den Text auch direkt in das Feld eingeben, um einen Wert wie `<Field Name> = <Value>` zu erstellen.
5. Wählen Sie bei Bedarf die Option Neu berechnetes Band für hervorgehobene oder ausgewählte Datenpunkte anzeigen.Weitere Informationen finden Sie unter [Vergleichen von Markierungsdaten mit neu berechneten Zeilen](https://help.tableau.com/current/public/desktop/de-de/data_explore_analyze_interact.htm#RecalcLines) in der Tableau Desktop\-Onlinehilfe.

## Bullet-Diagramm hinzufügen

Mit Referenzverteilungen können auch Bullet-Diagramme erstellt werden.Ein Bullet-Diagramm ist eine Abwandlung eines Balkendiagramms, mit dem Dashboard-Maße ersetzt werden sollen.Mit einem Bullet-Diagramm wird für gewöhnlich eine Primärkennzahl mit einer oder mehreren anderen Kennzahlen im Zusammenhang mit qualitativen Bereichen der Leistungsbewertung wie "schlecht", "zufriedenstellend" und "gut" verglichen.Sie können ein Bullet-Diagramm erstellen, indem Sie eine Verteilung hinzufügen, die die qualitativen Bereiche der Leistung anzeigt, sowie eine Linie, die das Ziel anzeigt.In der folgenden Prozedur wird "Zeig es mir" verwendet, um diesen Prozess zu vereinfachen.

1. Wählen Sie mindestens eine Dimension und zwei Kennzahlen im Bereich Daten aus.Das Bullet-Diagramm vergleicht Kennzahlwerte.Beispiel: Budgetwert im Vergleich zum Istwert, Istwert im Vergleich zum Zielwert usw. Wählen Sie mehrere Felder im Datenbereich aus, indem Sie mit gedrückter STRG-Taste auf die gewünschten Felder klicken.Wenn Sie die Arbeitsmappe mit dem Superstore-Beispiel verwenden, können Sie die im Folgenden angezeigten Felder auswählen:
    
    ![Eine Liste von Dimensionen und Kennzahlen aus dem Superstore-Datensatz, mit ausgewählter Produktkategorie und Unterkategorie sowie Kennzahlen für Gewinn und Umsatz.](/tableau/current/de-de/public/desktop/de-de/Img/bulletgraph1web.png)
2. Klicken Sie in der Symbolleiste auf die Schaltfläche **Zeig es mir!**
    
    ![Datenbereich mit hervorgehobener Dimension „Bestelldatum“ und Kennzahl „Gewinn“.](/tableau/current/de-de/public/desktop/de-de/Img/example6b_10.0.png)
3. Wählen Sie im Fenster "Zeig es mir!" die Option **Bullet-Diagramm** aus.
    
    ![„Zeig es mir“-Bereich mit mehreren verfügbaren Visualisierungstypoptionen.„Bullet-Diagramme“ ist ausgewählt und der Text lautet: „Versuchen Sie es für Bullet-Diagramme mit 0 oder mehr Dimensionen oder 2 Kennzahlen.“](/tableau/current/de-de/public/desktop/de-de/Img/bulletgraph3_10.0.png)

Standardmäßig fügt Tableau eine Referenzverteilung hinzu, die bei 60 % und 80 % des Mittelwerts der Kennzahl in "Detail" definiert ist.Außerdem wird eine Referenzlinie hinzugefügt, die den Mittelwert derselben Kennzahl markiert.Die andere Kennzahl wird im Container "Zeilen" angeordnet.

![Ein Bullet-Diagramm, das den Gewinn nach Kategorie und Unterkategorie anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/bulletgraph4.png)

Sie können beides bearbeiten, um die Definition zu ändern.Sie können beispielsweise 100 % zum Satz der Distributionsbandwerte hinzufügen oder eine Linie bei einem konstanten Wert ziehen.Klicken Sie auf die Außenkante oder auf ein Verteilungsband, oder auf die Linie, und wählen Sie Bearbeiten aus.

## Boxplot hinzufügen

In Tableau Desktop, aber nicht online, können Sie Boxplots zu einer fortlaufenden Achse hinzufügen.

Verwenden Sie Boxplots, die auch als Box-Whisker-Plots bezeichnet werden, um die Verteilung von Werten entlang einer Achse zu zeigen.

Kästen (Boxes) geben die mittleren 50 % der Daten (d. h. die mittleren zwei Quartile der Datenverteilung) an. Sie können Linien konfigurieren, die auch als _Whisker_ bezeichnet werden, um alle Punkte in 1,5-facher Entfernung des mittleren Quartilabstands (mit anderen Worten, 1,5 Mal weiter außen als die Breite des angrenzenden Kastens) oder an der maximalen Ausdehnung der Daten anzuzeigen. Dies ist in der folgenden Abbildung dargestellt:

![Ein Boxplot, der das Durchschnittsgewicht nach Geschlecht anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot1.png)

Boxplots stehen auch im Bereich „Zeig es mir!“ zur Verfügung, wenn sich mindestens eine Kennzahl in der Ansicht befindet:

![„Zeig es mir“-Raster der Diagrammoptionen mit ausgewählter Option zum Erstellen eines Boxplots.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot2.png)

Weitere Informationen zum Bereich "Zeig es mir!" finden Sie unter [Verwenden von "Zeig es mir!" zum Starten einer Ansicht](https://help.tableau.com/current/public/desktop/de-de/buildauto_showme.htm).

**So fügen Sie einen Boxplot hinzu:**

1. Klicken Sie mit der rechten Maustaste (Ctrl+Maustaste auf einem Mac) auf eine quantitative Achse, und wählen Sie die Option Referenzlinie hinzufügen aus.
    
    ![Kontextmenü für eine Diagrammachse mit Optionen zum Bearbeiten des Achsenbereichs, Auswählen von Markierungen, Synchronisieren der Achse, Formatieren der Achse, Anzeigen der Kopfzeile und Hinzufügen einer Referenzlinie.](/tableau/current/de-de/public/desktop/de-de/Img/addline1.png)
2. Wählen Sie im Dialogfeld "Referenzlinie, -band oder -feld hinzufügen" die Option Boxplot aus.
    
    ![Ein Dialogfeld mit Optionen zum Hinzufügen eines Linien-, Band-, Verteilungs- oder Boxplots.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot3.png)
3. Geben Sie unter "Plotoptionen" die Platzierung der Whisker (Linien) an:
    
    - Daten innerhalb des 1,5-fachen IQR: Platziert die Whisker an einer Position, die dem 1,5-fachen des mittleren Interquartilabstands (IQR) entspricht (d. h. 1,5 Mal weiter außen als die Breite des angrenzenden Kastens).Dies wird auch als schematischer Boxplot bezeichnet.
    - Maximale Ausdehnung der Daten: Platziert Whisker am entferntesten Datenpunkt (Markierung) in der Verteilung.Dies wird auch als Skeletal-Boxplot bezeichnet.
4. Aktivieren Sie ggf. die Option Zugrunde liegende Markierungen ausblenden (außer Ausreißern); damit geben Sie an, ob alle Markierungen mit Ausnahme der hinter den Whiskern liegenden ausgeblendet werden sollen.
5. Konfigurieren Sie das Erscheinungsbild des Plots, indem Sie einen Stil, eine Füllung, einen Rahmen und eine Schriftart auswählen.

### Boxplot-Alternativen: "Zeig es mir" vs. Referenzlinie, -band oder -feld hinzufügen".

Der Unterschied zwischen dem Hinzufügen eines Boxplots mithilfe von „Zeig es mir!“ und „Referenzlinie hinzufügen“ besteht darin, dass bei Verwendung von „Zeig es mir!“ der Boxplot Ihre Visualisierung ist, während Sie bei Verwendung von „Referenzlinie, -band oder -feld hinzufügen“ einen Boxplot zu einer vorhandenen Visualisierung hinzufügen.Beispiel: Erstellen Sie die folgende Ansicht, indem Sie zunächst eine Kreisansicht in „Zeig es mir!“ auswählen und dann einen Boxplot über „Referenzlinie hinzufügen“ hinzufügen:

![Ein Boxplot mit orangefarbenen Kreisen.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot4.png)

## Bearbeiten von vorhandenen Referenzlinien, -bändern und -verteilungen

Sie können vorhandene Linien, Bänder oder Verteilungen bearbeiten.Klicken Sie dazu auf eine Linie oder auf die Außenkante eines Bandes, und wählen Sie Bearbeiten aus, um das Bearbeitungsdialogfeld für dieses Objekt erneut zu öffnen.

![Ein Liniendiagramm mit Verbraucherumsatzprognosen und einem Dropdown-Menü zum Anpassen oder Entfernen des Maximalwerts.](/tableau/current/de-de/public/desktop/de-de/Img/reference_lines_web5.png)

## Entfernen von Referenzlinien, -bändern oder -verteilungen

Klicken Sie zum Entfernen einer Referenzlinie, eines -bandes oder einer -verteilung auf eine Linie oder auf die Außenkante eines Bandes, und wählen Sie Entfernen aus.Sie können eine Linie oder ein Band auch aus der Ansicht ziehen.