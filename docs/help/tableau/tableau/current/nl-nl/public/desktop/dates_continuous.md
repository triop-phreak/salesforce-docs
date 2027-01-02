---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13c0dfdb4c010941f8a7bf6d75819d34d9235e3bb459fbab87eafefdfae2c571
title: Continue datums
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e90c6bfe0486349edd8d079b0ba768d67d8bdf64c4ea26bba8b179e390359003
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

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Gedeelte van discrete datum</td><td>Continue datumafkapping</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/date_level_date_part.png" alt="Keuzemenu met de volgende datumopties gehighlight: jaar, kwartaal, maand, dag en meer."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/date_level_date_value.png" alt="Keuzemenu met de volgende datumwaarden gehighlight: jaar, kwartaal, maand, weeknummer, dag en meer."></td></tr></tbody></table>

## De standaard wijzigen

Om een bepaald datumveld standaard continu te maken, klikt u met de rechtermuisknop (control-klik op Mac) op het veld in het venster Data en selecteert u Converteren naar Continu. Het veld wordt groen en heeft standaard een continue datum wanneer het in de weergave wordt gebruikt. Om weer terug te keren naar discreet, klikt u met de rechtermuisknop (control-klik op Mac) op het veld in het venster Data en selecteert u Converteren naar Discreet.

## Zie ook

Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie over de impact van het gebruik van een continu of discreet veld.