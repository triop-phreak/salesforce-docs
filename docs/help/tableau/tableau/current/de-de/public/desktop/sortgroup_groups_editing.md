---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3af04fa6d0d9d48e7ad05e9b34ede121f25e2ecf947d56bb248b8e65deee1024
title: Einfärben einer Ansicht mithilfe von Gruppen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82a8305e48382a820feee1c4e1d0d6cde1bb9ed3210c7f7731c6ab4ab40c2e85
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Einfärben einer Ansicht mithilfe von Gruppen

Neben der Korrektur von Datenfehlern und der Kombination von Dimensionen können Sie Gruppen verwandter Markierungen visuell identifizieren, indem Sie Markierungen direkt auswählen. Diese Vorgehensweise ist besonders nützlich bei der Arbeit mit Streudiagrammen oder Ansichten, in denen keine Kopfzeilen verfügbar sind, die Sie zur Definition der Gruppe auswählen können.

1. Halten Sie die STRG\-Taste oder die Umschalttaste gedrückt, um eine oder mehrere Markierungen in der Ansicht auszuwählen. Auf einem Mac verwenden Sie die Umschalttaste.
2. Führen Sie einen der folgenden Schritte aus, um eine Gruppe zu erstellen:
    
    - Klicken Sie in Tableau Desktop auf die Schaltfläche Gruppe ![Ein Büroklammer-Anhangsymbol und ein Kontextmenüsymbol.](/tableau/current/de-de/public/desktop/de-de/Img/ad-hoc1.png) in der Symbolleiste, oder klicken Sie mit der rechten Maustaste, und wählen Sie Gruppe aus.
    - Klicken Sie für Tableau Server oder Tableau Cloud in der QuickInfo auf das Symbol Gruppe.
    
    ![Ein Streudiagramm mit zwei Datenpunktclustern, einer unten links und einer oben rechts, mit einem hervorgehobenen Anhangssymbol.](/tableau/current/de-de/public/desktop/de-de/Img/ad-hoc14.png)

Die ausgewählten Markierungen werden gruppiert, und alle anderen Elemente werden in einer Kategorie "Andere“ zusammengefasst. Das neue Gruppenfeld wird automatisch zu "Farbe" hinzugefügt. Weitere Informationen über das Gruppieren von Feldern mithilfe von "Andere" finden Sie unter [Einbeziehen einer Gruppe "Andere"](https://help.tableau.com/current/public/desktop/de-de/sortgroup_groups_creating.htm#Include).

![Ein Streudiagramm, das die Beziehung zwischen Gewinn und Umsatz, segmentiert nach Unterkategorie, anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/ad-hoc15.png)

**Hinweis:** Wenn Farbe bereits andere Felder enthält, werden sie nach Detail verschoben und durch das Gruppenfeld ersetzt.

Wenn Sie Gruppen durch Auswählen von Markierungen erstellen, kann es vorkommen, dass die Markierungen mehrere Dimensionen darstellen. Beispiel: Ein Streudiagramm zeigt die Umsätze im Vergleich zum Gewinn nach Region und untergeordneter Kategorie. In diesem Fall stellt eine Auswahl von Markierungen Elemente der Dimensionen "Region" und "Unterkategorie" dar. Wenn die Auswahl mehrere Dimensionen darstellt, können Sie über das Menü Gruppe auswählen, ob über Alle Dimensionen oder über eine bestimmte Dimension gruppiert werden soll.

![Ein Streudiagramm mit einem Tooltip, der die Anhangsoptionen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/ad-hoc16.png)

Im obigen Beispiel stellen die 5 ausgewählten Markierungen eine Region und die folgenden Unterkategoriekombinationen dar.

- Westen, Kopierer
- Westen, Hefter
- Westen, Zubehör
- Osten, Kopierer
- Zentral, Kopierer
- Süden, Kunst
- Süden, Umschläge
- Süden, Beschriftungen
- Westen, Umschläge
- Westen, Beschriftungen

Die folgenden Ansichten zeigen die Ergebnisse der Gruppierung dieser Kennzahlen nach allen Dimensionen, Unterkategorie und Region.

<table class="table--plain"><tbody><tr><th>Alle Dimensionen</th><th>Unterkategorie</th><th>Region</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/ad-hoc17.png" alt="Ein Streudiagramm, das die Beziehung zwischen Gewinn und Umsatz, segmentiert nach Unterkategorie, anzeigt."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/ad-hoc18.png" alt="Ein Streudiagramm mit zwei Datenpunktclustern."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/ad-hoc19.png" alt="Ein Streudiagramm stellt den Zusammenhang zwischen Gewinn und Umsatz visuell dar, mit farbcodierten regionalen Unterscheidungen."></td></tr><tr><td style="vertical-align: top;">Die 5&nbsp;Markierungen werden kombiniert, und die restlichen Markierungen werden zu "Andere" hinzugefügt.</td><td style="vertical-align: top;">Alle Markierungen, die einer der drei Unterkategorien zugeordnet sind, werden kombiniert, und die restlichen Markierungen werden einer Kategorie "Andere" hinzugefügt.</td><td style="vertical-align: top;">Alle Markierungen, die einer der vier Regionen zugeordnet sind, werden kombiniert, und die restlichen Markierungen werden einer Kategorie "Andere" hinzugefügt.</td></tr></tbody></table>