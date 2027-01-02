---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4a176e4af1b731ae6887cb747510c93f3f922e774b55c942a99535f222a5670
title: Groepen verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8229e226ff34a0000d6531cb92f4fd0e8d99ff0995a8f8e3153e616d4901cbfe
description: Delete groups on a Tableau site and understand the effects on users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Groepen verwijderen

U kunt elke groep verwijderen uit de server, met uitzondering van de groep Alle gebruikers. Wanneer u een groep verwijdert, worden de gebruikers uit de groep verwijderd, maar niet van de server verwijderd.

1. Meld u aan bij de Tableau Server site als een beheerder.
2. Klik in het linkernavigatiedeelvenster op Groepen.
3. Selecteer op de pagina Groepen een of meer groepen die u wilt verwijderen.
4. Selecteer Acties \> Verwijderen.
    
    ![Groepspagina met twee geselecteerde groepen en de actie Groep verwijderen gemarkeerd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/groups6.png)

## Gevolgen van het verwijderen van groepen

### Groepen in groepensets

Vanaf Tableau Server 2024.2) kunnen groepen aan groepensets worden toegevoegd. Wanneer inhoudsmachtigingen afhankelijk zijn van een groepenset, worden inhoudsmogelijkheden beoordeeld wanneer gebruikers tot alle groepen in de groepenset behoren. Als een groep die tot een groepenset behoort, wordt verwijderd, kan dit de gebruikerstoegang tot Tableau-inhoud wijzigen wanneer er inhoudsmachtigingen afhankelijk zijn van de groepenset.