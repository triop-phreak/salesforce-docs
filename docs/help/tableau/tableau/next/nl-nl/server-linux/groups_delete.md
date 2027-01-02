---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 005f5ee7bbe7c8225fe87e5bda242be56eecfaef69330e753f9c608b88d94636
title: Groepen verwijderen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e38bf2adad1cd2afb197f6553be89c9f7f0570277bb05961b93c2c1677d818c
description: Delete groups on a Tableau site and understand the effects on users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Groepen verwijderen

U kunt elke groep verwijderen uit de server, met uitzondering van de groep Alle gebruikers. Wanneer u een groep verwijdert, worden de gebruikers uit de groep verwijderd, maar niet van de server verwijderd.

1. Meld u aan bij de Tableau Server site als een beheerder.
2. Klik in het linkernavigatiedeelvenster op Groepen.
3. Selecteer op de pagina Groepen een of meer groepen die u wilt verwijderen.
4. Selecteer Acties \> Verwijderen.
    
    ![Groepspagina met twee geselecteerde groepen en de actie Groep verwijderen gemarkeerd.](/tableau/next/nl-nl/server-linux/nl-nl/Img/groups6.png)

## Gevolgen van het verwijderen van groepen

### Groepen in groepensets

Vanaf Tableau Server 2024.2) kunnen groepen aan groepensets worden toegevoegd. Wanneer inhoudsmachtigingen afhankelijk zijn van een groepenset, worden inhoudsmogelijkheden beoordeeld wanneer gebruikers tot alle groepen in de groepenset behoren. Als een groep die tot een groepenset behoort, wordt verwijderd, kan dit de gebruikerstoegang tot Tableau-inhoud wijzigen wanneer er inhoudsmachtigingen afhankelijk zijn van de groepenset.