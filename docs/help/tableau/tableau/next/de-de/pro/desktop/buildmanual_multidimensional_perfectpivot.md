---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6058b8352b37ef7017e41f0b9345ee219d8656ef274ab8fe202dad5afe072ae1
title: Perfect Pivoting
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e015a79525fd3477da47a2a363916616a7f453d64a284dd9e27bb8ce4fea1029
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

![Ein Diagramm, das den Gewinn nach Staat und Produkt anzeigt, segmentiert nach Märkten.](/tableau/next/de-de/pro/desktop/de-de/Img/pivot1.png)