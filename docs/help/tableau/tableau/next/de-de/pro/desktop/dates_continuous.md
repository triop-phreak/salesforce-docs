---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb56391ef25a9307662379b53b71a8fa68cff5d43d5b8468c97b291f3ee927c6
title: Fortlaufende Datumsangaben
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 220e06c2754672753ecde8a4e89f75e4ebafcf755f6a8c7d14b39fef08c6351e
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Fortlaufende Datumsangaben

Standardmäßig werden Datumsangaben als diskretes Feld in die Ansicht aufgenommen. Datumsteile (wie Jahr oder Monat) können wie jedes andere diskrete Feld verwendet werden und erstellen Beschriftungen in der Ansicht.

Sie können Datumsangaben jedoch auf fortlaufend ändern. Wählen Sie eine der Optionen für "Fortlaufendes Datum" im Kontextmenü des Feldes aus, um Datumskürzungen (z. B. März 2020 oder 25.03.2022) anstelle von Datumsteilen zu verwenden. Fortlaufende Datumsangaben erstellen eine Achse in der Ansicht.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Teil eines diskreten Datums</td><td>Kürzung eines fortlaufenden Datums</td></tr><tr><td><img src="https://help.tableau.com/v0.0/pro/desktop/de-de/Img/date_level_date_part.png" alt="Dropdown-Menü mit den folgenden hervorgehobenen Datumsoptionen: Jahr, Quartal, Monat, Tag und mehr."></td><td><img src="https://help.tableau.com/v0.0/pro/desktop/de-de/Img/date_level_date_value.png" alt="Dropdown-Menü mit den folgenden hervorgehobenen Datumswerten: Jahr, Quartal, Monat, Wochennummer, Tag und mehr."></td></tr></tbody></table>

## Ändern der Standardeinstellung

Wenn Sie möchten, dass ein bestimmtes Datumsfeld standardmäßig fortlaufend sein soll, klicken Sie mit der rechten Maustaste (Ctrl+Maustaste auf einem Mac) auf das Feld im Bereich Daten, und wählen Sie In fortlaufend konvertieren aus. Das Feld ist nun grün und zeigt standardmäßig ein kontinuierliches Datum an, wenn es in der Ansicht verwendet wird. Um sie wieder auf diskret zurückzusetzen, klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf das Feld im Bereich Daten, und wählen Sie In diskret konvertieren aus.

## Siehe auch

Weitere Informationen über die Auswirkungen bei der Verwendung von fortlaufenden oder diskreten Feldern finden Sie unter [Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/v0.0/pro/desktop/de-de/datafields_typesandroles.htm).