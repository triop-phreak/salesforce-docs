---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 408d001064526a880a9780852b85cd4923f16f1f3620f811b7be7f4307ae4049
title: Datumsangaben und Uhrzeiten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/dates.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ab9bf706bb51ca9d541f9e3a9b7be4fbdb15d23a4cec0fe29c60a97569b6446
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Datumsangaben und Uhrzeiten

Wie Sie mit Daten in Tableau umgehen, hängt davon ab, ob Sie eine relationale oder eine mehrdimensionale Datenquelle (Cube) verwenden. In diesem Abschnitt werden die Unterschiede behandelt.

## Datumsangaben in relationalen Datenquellen

Bei relationalen Datenquellen sind Datumsangaben und Uhrzeiten Dimensionen und werden anhand des Datum- ![Symbol für Datumswerte.](/tableau/next/de-de/pro/desktop/de-de/Img/symbol_date.png) bzw. Uhrzeitsymbols ![Datums- und Uhrzeitwerte.](/tableau/next/de-de/pro/desktop/de-de/Img/symbol_datetime.png) identifiziert. Beispiel: Hier werden die Dimensionen „Bestelldatum“ und „Versanddatum“ aus einer Excel-Datenquelle angezeigt.

![Datenbereich mit zwei hervorgehobenen Feldern unter der Bestelltabelle: „Bestelldatum“ und „Versanddatum“.](/tableau/next/de-de/pro/desktop/de-de/Img/dates_2.png)

Wenn Sie ein relationales Datum in einem Container anordnen, wird der Feldname automatisch geändert, um die standardmäßige Datumsebene widerzuspiegeln. Tableau definiert die standardmäßige Datumsebene als Ebene, auf der mehrere Instanzen vorhanden sind. Falls das Datumsfeld z. B. mehrere Jahre enthält, ist die Standardebene das Jahr. Falls das Datumsfeld jedoch nur Daten für ein Jahr enthält, dafür aber mehrere Monate, ist die Standardebene der Monat.

Wenn Sie nicht möchten, dass Tableau automatisch eine Datumsebene auswählt, und Sie lieber ein fortlaufendes Feld haben möchten, können Sie mit der rechten Maustaste (bzw. bei Mac-Computern mit gedrückter Strg-Taste) auf das Feld im Datenbereich klicken und In fortlaufend konvertieren auswählen. Die Dimension wird im Bereich Daten anschließend grün. Wenn Sie diese Dimension nun also in einer Ansicht verwenden, ist sie fortlaufend. Sie können die Auswahl einfach zurücksetzen, indem Sie im Kontextmenü des Feldes im Datenbereich den Eintrag In „Diskret“ konvertieren auswählen. Sie können ein Feld in der Ansicht auch in „Fortlaufend“ konvertieren, während es sich in einem Container befindet, indem Sie dessen Kontextmenü einblenden (per Rechtsklick bzw. bei Mac-Computern per Mausklick mit gedrückter Strg-Taste auf das Feld), und dort den Eintrag Fortlaufend auswählen. Das Feld im Container wird grün, aber das Feld im Bereich Daten ist weiterhin diskret.

## Daten in Cubedatenquellen (mehrdimensional)

Cube-Datenquellen (mehrdimensionale Datenquellen) werden von Tableau Desktop nur unter Windows unterstützt.

Für Cubedatenquellen werden Datumsdimensionen für gewöhnlich in Hierarchien organisiert, die Ebenen wie Jahr, Quartal und Monat enthalten. Außerdem ist bei einigen mehrdimensionalen Datenquellen die Zeitintelligenzfunktion aktiviert, wodurch es möglich wird, Datenebenen auf unterschiedliche Weise zu betrachten (z. B. Monate nach Quartal, Wochenenden usw.). Diese Ebenen werden als Attribute der Hierarchie dargestellt. Hierarchien und Attribute werden bei der Erstellung des Cube definiert und können in Tableau nicht geändert werden. Beispiel: Hier wird die Dimension Jahr aus einer Oracle Essbase-Datenquelle gezeigt.

![Das Dimensionsmenü mit Optionen für Szenario, Markt, Produkt und Jahr.](/tableau/next/de-de/pro/desktop/de-de/Img/dates_1.png)

Wenn Sie ein mehrdimensionales Datum in einem Container anordnen, wird das Feld wie jede andere Dimension auch behandelt. Sie können beispielsweise einen Drilldown, Drillup usw. ausführen.

## Andere Artikel in diesem Abschnitt