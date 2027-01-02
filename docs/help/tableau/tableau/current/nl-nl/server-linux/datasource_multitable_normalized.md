---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fb97178553a32b67b72c5ee70f8fd5d0fc405593202f756e1553eb62a6ef89f
title: Relaties gebruiken voor data-analyse met meerdere tabellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac14cebd102acbef69b8a3db5ef7685533654733c0fe12a4b1efe90c89888cc7
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Relaties gebruiken voor data-analyse met meerdere tabellen

Tabellen die u naar het canvas voor het tabblad Databron sleept, maken gebruik van relaties. Relaties zijn een flexibele manier om data te combineren voor analyse in Tableau.

U kunt een relatie zien als een contract tussen twee tabellen. Wanneer u een visualisatie bouwt met velden uit deze tabellen, haalt Tableau data binnen met behulp van dat contract om een query met de juiste joins te bouwen.

Wij adviseren om relaties als eerste aanpak te gebruiken bij het combineren van uw data, omdat dit de voorbereiding en analyse van data eenvoudiger en intuïtiever maakt. [Gebruik joins alleen als het echt nodig is](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables). Leer meer over de basisprincipes van het creëren van relaties in deze video van 5 minuten.

**Opmerking**: de interface voor het bewerken van de relaties in deze video wijkt enigszins af van de huidige release, maar heeft dezelfde functionaliteit.

Leer meer over hoe relaties werken in deze Tableau-blogposts:

- [Relaties, deel 1: Introductie van nieuwe datamodellering in Tableau (in het Engels)](https://www.tableau.com/nl-nl/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relaties, deel 2: Tips en trucs (in het Engels)](https://www.tableau.com/nl-nl/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relaties, deel 3: Vragen stellen over meerdere gerelateerde tabellen (in het Engels)](https://www.tableau.com/nl-nl/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Zie ook videopodcasts over relaties van [Action Analytics](https://action-analytics.com/library/), zoals [Waarom heeft Tableau relaties uitgevonden?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) (in het Engels) Klik op Videopodcast in de [Bibliotheek](https://action-analytics.com/library/) om meer te zien.

In Tableau versie 2024.2 en hoger ondersteunt het Tableau-datamodel analyse op basis van meerdere feitentabellen en gedeelde dimensies via relaties op basis van meerdere feitentabellen. Zie [Over datamodellen met relaties op basis van meerdere feitentabellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_mfr_multiple_base_tables.htm), [Wanneer een model met relaties op basis van meerdere feitentabellen gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_mfr_when_to_use.htm) en [Een datamodel maken met relaties op basis van meerdere feitentabellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_mfr_build.htm) voor meer informatie.

Bent u een nieuwe databron en werkmap aan het bouwen?

Sleep een tabel naar het canvas van de Databronpagina om te beginnen met het samenstellen van de databron.

Er kan een databron worden gemaakt van één enkele tabel die alle dimensie- en meetwaardevelden bevat die u nodig hebt voor analyse...

![Datamodel met één tabelanalyse.](/tableau/current/nl-nl/server-linux/nl-nl/Img/data_model_singletableanalysis.gif)

Of u kunt een databron met meerdere tabellen maken door er meer tabellen naartoe te slepen en hun relaties te definiëren...

![Maak een datarelatie in het deelvenster Databron.](/tableau/current/nl-nl/server-linux/nl-nl/Img/data_model_createrelationship.gif)

Bekijk deze video van 1 minuut over hoe u gebruik kunt maken van relaties.

**Opmerking**: de interface voor het bewerken van de relaties in deze video wijkt enigszins af van de huidige release, maar heeft dezelfde functionaliteit.

Zie [Uw data relateren](https://help.tableau.com/current/pro/desktop/nl-nl/relate_tables.htm), [Verschillen tussen relaties en joins](https://help.tableau.com/current/server-linux/nl-nl/datasource_relationships_learnmorepage.htm), [Het Tableau-datamodel](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel.htm) en [Relaties creëren en definiëren](https://help.tableau.com/current/pro/desktop/nl-nl/relate_tables.htm#create-and-define-relationships) voor meer informatie over het gebruik van relaties.

Zie [Wat is er veranderd bij databronnen en analyse](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel_whatschanged.htm) en [Vragen over relaties, het datamodel en databronnen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel_faq.htm) voor meer informatie.

Wilt u een oudere werkmap of databron openen?

Wanneer u in 2020.2 een werkmap of databron van vóór 2020.2 opent, verschijnt de databron als één logische tabel op het canvas, met de naam 'Gemigreerde data' of de oorspronkelijke tabelnaam. Uw data blijven behouden en u kunt de werkmap blijven gebruiken zoals u dat voorheen deed.

![Als uw databron meerdere samengevoegde of verenigde tabellen bevat, wordt de ene logische tabel weergegeven met de naam 'Gemigreerde data'.](/tableau/current/nl-nl/server-linux/nl-nl/Img/data_model_migrated_data.gif)

Als u de fysieke tabellen wilt zien waaruit één logische tabel bestaat, dubbelklikt u op die logische tabel om deze in de fysieke laag te openen. U ziet dan de onderliggende fysieke tabellen, inclusief joins en verenigingen.

Zie [Wat is er veranderd bij databronnen en analyse](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel_whatschanged.htm) en [Vragen over relaties, het datamodel en databronnen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel_faq.htm) voor meer informatie.

## Andere artikelen in deze sectie