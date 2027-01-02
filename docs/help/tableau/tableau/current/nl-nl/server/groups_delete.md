---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19fcaa20c505bb2e9ec0f46c7c45475ce7d64cdd29324feb41f9a46d8312628c
title: Groepen verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/groups_delete.md
canonical_url: https://help.tableau.com/current/server/nl-nl/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14b62c54909029e6995c96ef5055c81866044720342d5b251690be0601dcfa7d
description: Delete groups on a Tableau site and understand the effects on users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Groepen verwijderen

U kunt elke groep verwijderen uit de server, met uitzondering van de groep Alle gebruikers. Wanneer u een groep verwijdert, worden de gebruikers uit de groep verwijderd, maar niet van de server verwijderd.

1. Meld u aan bij de Tableau Server site als een beheerder.
2. Klik in het linkernavigatiedeelvenster op Groepen.
3. Selecteer op de pagina Groepen een of meer groepen die u wilt verwijderen.
4. Selecteer Acties \> Verwijderen.
    
    ![Groepspagina met twee geselecteerde groepen en de actie Groep verwijderen gemarkeerd.](/tableau/current/nl-nl/server/nl-nl/Img/groups6.png)

## Gevolgen van het verwijderen van groepen

### Groepen in groepensets

Vanaf Tableau Server 2024.2) kunnen groepen aan groepensets worden toegevoegd. Wanneer inhoudsmachtigingen afhankelijk zijn van een groepenset, worden inhoudsmogelijkheden beoordeeld wanneer gebruikers tot alle groepen in de groepenset behoren. Als een groep die tot een groepenset behoort, wordt verwijderd, kan dit de gebruikerstoegang tot Tableau-inhoud wijzigen wanneer er inhoudsmachtigingen afhankelijk zijn van de groepenset.