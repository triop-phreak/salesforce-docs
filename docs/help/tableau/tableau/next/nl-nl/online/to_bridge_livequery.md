---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36503cebcabd6a8c1ceb23c04ff8b8aad2899c63f42ef6a4ed2aa2382a8fa686
title: Een databron van een privénetwerk publiceren met een liveverbinding
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fdbe08799c23e34cb9613d362fd568606eeda84bf3917bc1d5eb6e7e2f6c61c
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een databron van een privénetwerk publiceren met een liveverbinding

In dit onderwerp wordt beschreven hoe een eigenaar van een databron een databron kan publiceren die gebruikmaakt van een liveverbinding met data in een privénetwerk. Databronnen die verbinding maken met data in een privénetwerk (inclusief een privécloud) zijn afhankelijk van Tableau Bridge. Bij de taken die in dit onderwerp worden beschreven, wordt ervan uitgegaan dat Bridge al is ingesteld en door de beheerder van uw site wordt onderhouden.

- Bridge ondersteunt het actueel houden van data voor databronnen die in werkmappen zijn ingesloten. Zie [Ingesloten databronnen gebruiken](https://help.tableau.com/v0.0/online/nl-nl/to_bridge_eds.htm) voor het publiceren van een werkmap met ingesloten databronnen.
- Zie [Verbinding maken met privéclouddata](https://help.tableau.com/v0.0/online/nl-nl/to_bridge_vpc.htm) voor het publiceren van een privé-cloudgebaseerde databron die gebruikmaakt van een liveverbinding.
- Zie [Een virtuele verbinding tot stand brengen](https://help.tableau.com/v0.0/online/nl-nl/dm_vconn_create_conn.htm##select-table-mode-live-or-extract) om een virtuele verbinding met een liveverbinding te publiceren.

## Een databron publiceren

In de onderstaande procedure wordt beschreven hoe u een databron kunt publiceren die gebruikmaakt van een liveverbinding. Ter ondersteuning van liveverbindingen met databronnen die verbinding maken met privénetwerkdata, maakt Bridge gebruik van functionaliteit genaamd live query's. Om de databron up-to-date te houden, voert Bridge rechtstreeks query's uit op de database en retourneert deze de resultaten van de query voor gebruik in de databron.

1. Maak uw databron in Tableau Desktop.
2. Selecteer Server > Databron publiceren om het publicatieproces te starten. Als u nog niet bij Tableau Cloud bent aangemeld, wordt u gevraagd dit alsnog te doen.
3. Configureer de verschillende opties voor uw databron in het dialoogvenster Databron publiceren naar Tableau Cloud en zorg ervoor dat u het volgende doet:
    
    - Klik onder Verificatie op Bewerken en selecteer Ingesloten wachtwoord of Server uitvoeren als-account, afhankelijk van de optie die u ziet.
    - Afhankelijk van de data waarmee de databron is verbonden of van hoe u de databron hebt geconfigureerd, kan het dialoogvenster standaard een liveverbinding publiceren of u de optie geven om een liveverbinding of extract te publiceren. Als u opties krijgt aangeboden, selecteert u Een liveverbinding onderhouden.
4. Klik op de knop Publiceren. Hiermee wordt een browservenster naar Tableau Cloud geopend.
5. Klik in het dialoogvenster Publiceren voltooid op de knop Gereed.