---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0dca6404d2fb2abc7426cb788f6a7d259a02ee980d78e03fb6f02256786e2b7
title: Verschieben von Markierungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/move_marks.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da65046bbb79b5cbc7fb8c5cd63fd13ec59339c2242b965f12a20552231f1147
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verschieben von Markierungen

In einer Ansicht mit dualer Achse und zahlreichen Markierungen sind einige Markierungen ggf. hinter anderen Markierungen verborgen, sodass die Details in der Ansicht nur schwer erkennbar sind. Mit der Option zum **Verschieben von Markierungen** in Tableau können Sie die ausgewählten Markierungen in den Vorder- oder Hintergrund bewegen (je nach ausgewählter Achse).

Zum Verschieben von Markierungen in den Vordergrund oder den Hintergrund klicken Sie mit der rechten Maustaste auf eine der Achsen und wählen Sie eine der folgenden Optionen:

- Markierungen in den Vordergrund bewegen
- Markierungen in den Hintergrund bewegen

### Beispiel ‒ Markierungen in den Vordergrund bewegen

In diesem Beispiel enthält eine Ansicht den Markierungstyp Kreis auf einer Doppelachse und für die einzelnen Einträge unter Category wird jeweils der Wert für Sales und Profit der entsprechenden Abteilung angezeigt.

Die Form der Markierungen bildet die Werte für Sales und Profit ab, das Feld Category wird dagegen als Farbe dargestellt. Die rechte Achse zeigt die Markierung Sales, die linke die Markierung Profit.

Die Markierungen für "Profit" sind im Vordergrund, weshalb die Markierungen für Sales für die Kategorie Office Supplies nicht ohne Weiteres ersichtlich sind.

Verschieben Sie die Markierungen für Sales wie folgt in den Vordergrund vor die Markierungen für Profit:

1. Klicken Sie mit der rechten Maustaste auf die Achse Sales.
2. Wählen Sie im Kontextmenü die Option Markierungen in den Vordergrund bewegen aus.
    
    ![Achsenkontextmenü mit der Option, Markierungen nach vorne zu verschieben (ausgewählt).](/tableau/current/de-de/pro/desktop/de-de/Img/movemarks_front.png)
    
    Durch das Verschieben der Markierung Umsatz in den Vordergrund sehen Sie nun, dass der Umsatz im Bereich Gummibänder unter 100.000 $ liegt. Zuvor war dieser Werte nahezu unsichtbar.
    
    ![Ein Streudiagramm und ein Blasendiagramm zeigen Gewinn- und Verkaufsdaten, kategorisiert nach Produkt- und Unterproduktlinien. Ein Hinweisfeld macht auf die spezifischen Zahlen für Bürobedarf aufmerksam.](/tableau/current/de-de/pro/desktop/de-de/Img/movemarks_front2.png)