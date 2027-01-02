---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50aaf89cf1673b205c33b4706061c2522fb0930c39934d3d11cef50d6528ae16
title: Prädiktive Modellierung mit generierten Markierungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/predictions_generated_marks.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/predictions_generated_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5bc21377eaa012351ae7c9a8ad87e218119eda580949289f48b500ff3497d40
description: Use predictive modeling with generated marks to predict missing values.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Prädiktive Modellierung mit generierten Markierungen

Wenn Sie Tableau schon eine Weile verwenden, haben Sie möglicherweise bereits den Ausdruck "Datenverdichtung" gehört. Dies bezieht sich auf einen Prozess, bei dem Markierungen von Tableau generiert und der Ansicht hinzugefügt werden, obwohl diese Markierungen nicht von Datensätzen in der zugrunde liegenden Datenquelle unterstützt werden. Dies kann zum Erweitern einer Datumsachse oder zum Anzeigen von Vorhersagen erfolgen, wenn Sie mit [Prädiktiven Modellierungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/predictions_overview.htm) arbeiten.

**Video ansehen**: Für eine ausführliche Diskussion über die Verdichtung von Daten, schauen Sie sich diese Präsentation von TC19 an: [You Did What to Your Data? A Deep Dive into Imputing and Densifying Data](https://tc19.tableau.com/learn/sessions/zen-master-you-did-what-your-data-deep-dive-imputing-and-densifying-data).

Erfahren Sie mehr: Sehen Sie sich diesen Blogbeitrag zur [Datenverdichtung](https://www.dataplusscience.com/DataDensification.html) von [Data Plus Science](https://www.dataplusscience.com/) an.

## Vorhersagen für fehlende Werte berechnen

Sie können z. B. Vorhersagen für zukünftige Datumsangaben hinzufügen. Standardmäßig werden [fehlende Werte](https://help.tableau.com/current/pro/desktop/de-de/missing_values.htm) in Tableau nicht angezeigt, aber Sie können diese Markierungen wie folgt generieren:

1. Klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Ctrl-Taste) auf die Datums- oder Partitionskopfzeile.
2. Wählen Sie Fehlende Werte anzeigen aus.
    
    ![Feldkontextmenü mit der Option "Fehlende Werte anzeigen" ausgewählt](/tableau/current/de-de/public/desktop/de-de/Img/predict_densify1.png)

Aber das reicht für Vorhersagen für diese generierten Markierungen nicht aus. Wenn Sie versucht haben, eine Berechnung dafür durchzuführen (ob dies eine Vorhersageberechnung ist oder nicht), gibt Tableau [Nullwerte](https://help.tableau.com/current/pro/desktop/de-de/datafields_specialvalues.htm#null-numbers-and-dates-and-negative-values-on-log-axes) aus. Dies ist zu erwarten, da diese Markierungen auf fehlenden Werten basieren, die nicht existieren.

Um Vorhersagen für diese fehlenden Werte zu treffen, öffnen Sie oben das Menü Analyse, und wählen Siedann Eigenschaften aus fehlenden Werten ableiten aus.

![Analysemenü mit der Option "Eigenschaften aus fehlenden Werten ableiten" ausgewählt](/tableau/current/de-de/public/desktop/de-de/Img/predict_densify2.png)

**Hinweis**: Die Standardeinstellung ist, dass Eigenschaften aus fehlenden Werten ableiten deaktiviert ist, auch wenn Fehlende Werte anzeigen aktiviert ist. Für jedes Feld oder jede Achse, die mit Fehlende Werte anzeigen erweitert werden kann, kann diese Einstellung angewendet werden.

## Beispiel für Vorhersagen für generierte Markierungen

Lassen Sie uns nun dieses Verhalten weiter untersuchen. Wir vergleichen drei verschiedene Abbildungen, die zeigen, wie sich die Einstellungen Fehlende Werte anzeigen und Eigenschaften aus fehlenden Werten ableiten auf Ihre Visualisierung auswirken können, je nachdem, ob eine oder beide aktiviert oder deaktiviert sind. Laden Sie dafür die folgende Arbeitsmappe aus Tableau Public: [Vorhersagen zu fehlenden Werten](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/PredictionsonMissingValues/ShowMissingValuesONInferProperitesfromMissingValuesON) herunter.

Wir haben Vorhersagen mit ATTR(DAY(\[Order Date\])) als Prädiktor aufgenommen. Dies ist nicht der beste Prädiktor für die Daten (und liefert unzureichende Vorhersagen), aber für die Zwecke dieses Artikels liefert er eine gute Veranschaulichung für die Funktion Eigenschaften aus fehlenden Werten ableiten.

Jede Visualisierung enthält die gleichen vier Maße im Bereich "Zeilen", wie unten beschrieben:

- Zeile 1: `SUM([Profit])`
- Zeile 2: `RUNNING_SUM(SUM([Profit]))`
- Zeile 3: `ATTR(DAY([Order Date]))`
- Zeile 4: `MODEL_QUANTILE(0.5, SUM([Profit]),ATTR(DAY([Order Date])))`

### Abbildung 1

![Abbildung 1](/tableau/current/de-de/public/desktop/de-de/Img/predict-infer1.png)

In der obigen Abbildung ist sowohl Fehlende Werte anzeigen als auch Eigenschaften aus fehlenden Werten ableiten deaktiviert, wobei es sich um die Standardeinstellungen in Tableau handelt.

Sie würden die gleiche Visualisierung sehen, wenn Eigenschaften aus fehlenden Werten ableiten aktiviert und Fehlende Werte anzeigen deaktiviert wäre. Dies liegt daran, dass Eigenschaften aus fehlenden Werten ableiten davon abhängt, dass Fehlende Werteanzeigen aktiviert ist.

### Abbildung 2

![Abbildung 2](/tableau/current/de-de/public/desktop/de-de/Img/predict-infer2.png)

Im obigen Bild ist Fehlende Werte anzeigen aktiviert und Eigenschaften von fehlenden Werten ableiten deaktiviert. Die Standardeinstellung ist, dass Eigenschaften aus fehlenden Werten ableiten deaktiviert ist, auch wenn Fehlende Werte anzeigen aktiviert ist.

Beachten Sie, dass wir in dieser Situation keinen Wert für ATTR auf DAY(\[Order Date\]) für die fehlenden Werte berechnen (Zeile 3). Wir generieren zwar eine Vorhersage für die verdichteten Datumsangaben, aber diese sind für alle fehlenden Datumsangaben identisch, da wir nicht in der Lage sind, die tatsächliche ATTR(DAY(\[Order Date\])) abzuleiten, wie in Zeile 3 gezeigt. Diese Markierungen werden effektiv so berechnet, als ob DAY(\[Order Date\]) null wäre.

### Abbildung 3

![Abbildung 3](/tableau/current/de-de/public/desktop/de-de/Img/predict-infer3.png)

In diesem Bild ist sowohl Fehlende Werte anzeigen als auch Eigenschaften aus fehlenden Werten ableiten aktiviert, um die Einstellung Eigenschaften aus fehlenden Werten ableiten in Aktion zu veranschaulichen.

Wie Sie sehen können, sind wir in der Lage, die ATTR(DAY(\[Order Date\])) (Zeile 3) abzuleiten und können diese daher für Vorhersagen in Zeile 4 verwenden und erhalten eine schöne glatte Kurve mit Vorhersagen.