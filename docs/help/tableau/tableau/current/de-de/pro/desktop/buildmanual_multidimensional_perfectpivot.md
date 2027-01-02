---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed9394fa4d22088c2d0d333daf7dfa89bcde001076c69c7cb0279fff5da2fc63
title: Perfect Pivoting
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e5f06e2ee78b6153ad2ab4880264f75346e239068fc879f2f7178ccb350e1e5
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Perfect Pivoting

**Hinweis**: Das Folgende gilt nur für bestimmte mehrdimensionale Datenquellen.

In Tableau bezieht sich das so genannte "Perfect Pivoting" auf das Arbeiten mit Hierarchien und bietet die folgenden Möglichkeiten:

- Verwenden von verschiedenen Ebenen der Detailgenauigkeit und Überspringen von Ebenen (z. B. "Land" und "Stadt", jedoch nicht "Staat").
- Verwenden von verschiedenen Ebenen der Detailgenauigkeit in unterschiedlichen Arbeitsblattcontainern gleichzeitig (z. B. "Produktfamilie" im Container Spalten und "Produktabteilung" in Farbe).
- Verwenden von verschiedenen Ebenen der Detailgenauigkeit ohne Einhaltung einer Reihenfolge (z. B. "Quartal" vor "Jahr").

In der folgenden Beispielansicht wird die Hierarchie Markt unterteilt, um die Ebene Staat als Zeilen und die Ebene Region als Farbe anzuzeigen.

![Ein Diagramm, das den Gewinn nach Staat und Produkt anzeigt, segmentiert nach Märkten.](/tableau/current/de-de/pro/desktop/de-de/Img/pivot1.png)