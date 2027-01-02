---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7ab7d2a0b93e1632bb76fed9121073af363bfd25815cd692bf705eead83aa3a
title: Continue datums
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3bb6c7130699efab67e24af5d0c0a0c199ec15563776cf84ed581f6b71c14f1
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

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Gedeelte van discrete datum</td><td>Continue datumafkapping</td></tr><tr><td><img src="https://help.tableau.com/v0.0/public/desktop/nl-nl/Img/date_level_date_part.png" alt="Keuzemenu met de volgende datumopties gehighlight: jaar, kwartaal, maand, dag en meer."></td><td><img src="https://help.tableau.com/v0.0/public/desktop/nl-nl/Img/date_level_date_value.png" alt="Keuzemenu met de volgende datumwaarden gehighlight: jaar, kwartaal, maand, weeknummer, dag en meer."></td></tr></tbody></table>

## De standaard wijzigen

Om een bepaald datumveld standaard continu te maken, klikt u met de rechtermuisknop (control-klik op Mac) op het veld in het venster Data en selecteert u Converteren naar Continu. Het veld wordt groen en heeft standaard een continue datum wanneer het in de weergave wordt gebruikt. Om weer terug te keren naar discreet, klikt u met de rechtermuisknop (control-klik op Mac) op het veld in het venster Data en selecteert u Converteren naar Discreet.

## Zie ook

Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/v0.0/public/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie over de impact van het gebruik van een continu of discreet veld.