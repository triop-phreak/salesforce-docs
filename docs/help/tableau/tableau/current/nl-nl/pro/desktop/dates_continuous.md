---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8c80cf733a96868a5f899276b0d9a344f85cd70081779e879a59f3418c518a8
title: Continue datums
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c29ef16123daae6d8ed3b419004b506649f1e04f88494d8f4b6f4fd91e9d3d3
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Continue datums

Standaard worden datums in de weergave weergegeven als een discreet veld. Gedeelten van een datum (zoals jaar of maand) kunnen net als elk ander discreet veld worden gebruikt en labels in de weergave maken.

U kunt de datums echter wel wijzigen naar continu, als u dat wilt. Selecteer een van de opties voor Continue datum in het contextmenu van het veld om datumafkappingen (zoals maart 2020 of 25-3-2022) te gebruiken in plaats van gedeelten van datums. Met continue datums wordt er een as gemaakt in de weergave.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Gedeelte van discrete datum</td><td>Continue datumafkapping</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/date_level_date_part.png" alt="Keuzemenu met de volgende datumopties gehighlight: jaar, kwartaal, maand, dag en meer."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/date_level_date_value.png" alt="Keuzemenu met de volgende datumwaarden gehighlight: jaar, kwartaal, maand, weeknummer, dag en meer."></td></tr></tbody></table>

## De standaard wijzigen

Om een bepaald datumveld standaard continu te maken, klikt u met de rechtermuisknop (control-klik op Mac) op het veld in het venster Data en selecteert u Converteren naar Continu. Het veld wordt groen en heeft standaard een continue datum wanneer het in de weergave wordt gebruikt. Om weer terug te keren naar discreet, klikt u met de rechtermuisknop (control-klik op Mac) op het veld in het venster Data en selecteert u Converteren naar Discreet.

## Zie ook

Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie over de impact van het gebruik van een continu of discreet veld.