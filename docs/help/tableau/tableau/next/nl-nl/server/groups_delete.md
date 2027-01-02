---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a81d9feea0cb1594fd85401676a7e251b3e8369193bd6a6967071ec16a891f03
title: Groepen verwijderen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b2131b2caac156a8cd7f577f7dce0c428bd055ed66c9c0f75baacff5e2144a6
description: Delete groups on a Tableau site and understand the effects on users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Groepen verwijderen

U kunt elke groep verwijderen uit de server, met uitzondering van de groep Alle gebruikers. Wanneer u een groep verwijdert, worden de gebruikers uit de groep verwijderd, maar niet van de server verwijderd.

1. Meld u aan bij de Tableau Server site als een beheerder.
2. Klik in het linkernavigatiedeelvenster op Groepen.
3. Selecteer op de pagina Groepen een of meer groepen die u wilt verwijderen.
4. Selecteer Acties \> Verwijderen.
    
    ![Groepspagina met twee geselecteerde groepen en de actie Groep verwijderen gemarkeerd.](/tableau/next/nl-nl/server/nl-nl/Img/groups6.png)

## Gevolgen van het verwijderen van groepen

### Groepen in groepensets

Vanaf Tableau Server 2024.2) kunnen groepen aan groepensets worden toegevoegd. Wanneer inhoudsmachtigingen afhankelijk zijn van een groepenset, worden inhoudsmogelijkheden beoordeeld wanneer gebruikers tot alle groepen in de groepenset behoren. Als een groep die tot een groepenset behoort, wordt verwijderd, kan dit de gebruikerstoegang tot Tableau-inhoud wijzigen wanneer er inhoudsmachtigingen afhankelijk zijn van de groepenset.