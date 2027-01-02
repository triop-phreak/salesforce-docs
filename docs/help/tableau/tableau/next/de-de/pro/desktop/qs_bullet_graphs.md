---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac178025df1782717dfa8df7d460c44cf15b7b9e5ab4fbfdd831739b0f57638f
title: "Schnellstart: Bullet-Diagramme"
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bc1bbadde973c908c76ecdc68e0f11a96e62c9048e31ccef257a51f90a2539c
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Bullet-Diagramms

Ein Bullet-Diagramm ist eine Abwandlung eines Balkendiagramms, mit dem Dashboard-Maße ersetzt werden sollen. Mit einem Bullet-Diagramm lässt sich die Leistung einer primären Kennzahl mit der Leistung von mindestens einer anderen Kennzahl vergleichen. Das Diagramm besteht aus einer Kennzahl, die die Balken bildet, und einer zweiten Kennzahl, die als Referenzlinie mit Verteilungsbändern dargestellt wird. Weitere Informationen zum Erstellen und Lesen eines Bullet-Diagramms finden Sie unter [Bullet-Diagramme](https://www.tableau.com/de-de/chart/what-is-bullet-graph) auf der Tableau-Website. Das nachfolgende einzelne Bullet-Diagramm zeigt den Vergleich zwischen Einreiseverkehr und Ausreiseverkehr.

Die grundlegenden Bestandteile eines Bullet-Diagramms sind:

- **Markierungstyp**: Balken (oder automatisch)
- **Spalten-Container**: Erste Kennzahl
- **Zeilen-Container**: Dimension
- **Detail** und **Referenzlinie mit Verteilungsbändern**: Zweite Kennzahl

Befolgen Sie diese Schritte, um ein Bullet-Diagramm zu erstellen:

1. Stellen Sie eine Verbindung zur Datenquelle World Indicators her.
2. Navigieren Sie zu einem neuen Arbeitsblatt.
3. Wählen Sie im Bereich **Daten** im Ordner **Entwicklung** gemeinsam die Felder Einreiseverkehr und Ausreiseverkehr aus (halten Sie die Umschalttaste gedrückt, um mehrere Felder auszuwählen).
4. Wählen Sie oben rechts in der Symbolleiste Zeig es mir! aus.
5. Wählen Sie unter „Zeig es mir!“ das **Bullet-Diagramm** aus.
6. Klicken Sie erneut auf Zeig es mir!, um die Anzeige zu schließen.
7. Ziehen Sie den Wert Region aus dem Bereich **Daten** in den Container Zeilen.
    
    Das Diagramm wird aktualisiert und sieht folgendermaßen aus:
    
    ![Eine Visualisierung mit einem Bullet-Diagramm, das den eingehenden Tourismus nach Regionen darstellt.](/tableau/next/de-de/pro/desktop/de-de/Img/bullet_graph2.png)

### Kontrollieren Sie Ihre Arbeit! Sehen Sie sich unten die Schritte 3–7 an:

![Erstellen Sie ein Bullet-Diagramm in Tableau.](/tableau/next/de-de/pro/desktop/de-de/Img/bullet_graph1.gif)

Hinweis: In Tableau 2020.2 und höher werden "Dimensionen" und "Kennzahlen" im Datenbereich nicht mehr als Beschriftungen angezeigt. Felder werden nach Tabelle oder Ordner aufgelistet.

### Tauschen von Referenzlinienfeldern

Es kann sein, dass Sie die Referenzlinienfelder tauschen möchten. Beispielsweise wird der Einreiseverkehr als Referenzverteilung anstatt als Balken angezeigt.

Zum Tauschen von zwei Kennzahlen klicken Sie mit der rechten Maustaste (oder klicken Sie bei Mac-Computern bei gedrückter Strg-Taste) auf die Achse und wählen Sie die Option Referenzlinienfelder tauschen aus.

![Kontextmenü des Bullet-Diagramms mit hervorgehobener Option „Referenzlinienfelder vertauschen“](/tableau/next/de-de/pro/desktop/de-de/Img/bulletgraph3_qs.png)

### Bearbeiten der Verteilung

Klicken Sie mit der rechten Maustaste (oder klicken Sie bei Mac-Computern bei gedrückter Strg-Taste) auf die Achse in der Ansicht und wählen Sie Referenzlinie bearbeitenund dann eine der Referenzlinen zum Ändern aus.

![Dialogfeld „Referenzlinie, Band oder Box bearbeiten“ mit ausgewählter Option „Berechnungswert“, um anzuzeigen, dass Prozentsätze von 60 und 80 % des durchschnittlichen Budgetumsatzes festgelegt sind.](/tableau/next/de-de/pro/desktop/de-de/Img/bulletgraph4_qs.png)