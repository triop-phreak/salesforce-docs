---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1159281ab3fde2a9f760fb4f3194f1c4ffb983545d6507f2c448cc89b5a5b3f2
title: Berekeningen realiseren in uw extracten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/extracting_optimize.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/extracting_optimize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 436d410213b6ba5f454ddb671dc12082b0b1e6865280d1fec57442b58c39bafb
description: Materialize calculations in an extract to speed up future queries.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Berekeningen realiseren in uw extracten

U kunt de optie Berekeningen nu uitvoeren gebruiken om berekeningen in uw extract te realiseren. Wanneer berekeningen worden gerealiseerd, worden bepaalde berekeningen vooraf uitgevoerd en worden de bijbehorende waarden in het extract opgeslagen. Afhankelijk van de complexiteit van de berekeningen die in uw extract worden gebruikt, kunnen toekomstige query's hierdoor mogelijk sneller verwerkt worden doordat Tableau bepaalde berekeningen vooraf uitvoert. Tableau kan dan de vooraf berekende waarde gebruiken in plaats van dat de waarde telkens opnieuw moet worden berekend wanneer er een query op een berekening wordt uitgevoerd.

Heeft Tableau een berekening al gerealiseerd en verandert de formule of wordt de berekening uit de databron verwijderd, dan wordt de gerealiseerde berekening uit het extract verwijderd totdat u de optie Berekeningen nu uitvoeren opnieuw gebruikt.

## Wanneer moet u berekeningen realiseren?

Gebruik de optie Berekeningen nu uitvoeren niet voor al uw extracten. Gebruik deze optie uitsluitend als de queryprestaties van uw extract traag zijn als gevolg van complexe berekeningen, zoals tekenreeksmanipulaties en reguliere expressies.

## Berekeningen realiseren

Om berekeningen in uw extract te realiseren, doet u het volgende:

1. Selecteer in Tableau Desktop de extractdatabron uit het menu Data.
2. Selecteer Extract > Berekeningen nu uitvoeren.

### Berekeningen realiseren in extracten die al op Tableau Cloud of Tableau Server gepubliceerd zijn

Wilt u berekeningen in extracten die al naar Tableau Cloud of Tableau Server gepubliceerd zijn met terugwerkende kracht realiseren, dan hebt u de volgende opties:

- U kunt het extract downloaden en dan openen in Tableau Desktop, de optie Berekeningen nu uitvoeren gebruiken (zoals hierboven beschreven) en vervolgens het extract opnieuw publiceren.
- Als sitebeheerder of eigenaar van een databron kunt u tabcmd gebruiken om het gepubliceerde extract te vernieuwen met de optie `--addcalculations` om de berekeningen te realiseren. Zie [vernieuwingsextracten](https://help.tableau.com/current/online/nl-nl/tabcmd_cmd.htm#id4cdb3410-1c41-4dad-b1d2-306542ac9b32) in Help bij Tableau Cloud of [vernieuwingsextracten](https://help.tableau.com/current/server/nl-nl/tabcmd_cmd.htm#refreshextracten_workbook-name_or_datasource-name) in Help bij Tableau Server voor meer informatie over de tabcmd-opdrachtoptie.
    
    **Opmerking:** Als u berekeningen realiseert, kan het extractbestand groter worden.

## Berekeningen die niet gerealiseerd kunnen worden

De volgende berekeningen kunnen niet worden gerealiseerd:

- Berekeningen die gebruikmaken van onstabiele functies zoals NOW() en TODAY()
- Berekeningen die gebruikmaken van externe functies zoals RAWSQL en R
- Tabelberekeningen
- Detailniveauberekeningen
- Berekeningen die kolomgroepen gebruiken, totdat de afhankelijke kolomgroep is gerealiseerd met een extractvernieuwing