---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a04d10e9f85787577c28f88cb27152edb2881fce2c0428059473557f089ef485
title: Groepen verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/groups_delete.md
canonical_url: https://help.tableau.com/current/online/nl-nl/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcc2ab93907316c3969a24958a7f6406c742c969d79135108a4e5406f65004fd
description: Delete groups on a Tableau site and understand the effects on users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Groepen verwijderen

U kunt elke groep verwijderen , met uitzondering van de groep Alle gebruikers. Wanneer u een groep verwijdert, worden de gebruikers uit de groep verwijderd, maar niet van de site verwijderd.

1. Meld u aan bij de Tableau Cloud als sitebeheerder.
2. Klik in het linkernavigatiedeelvenster op Groepen.
3. Selecteer op de pagina Groepen een of meer groepen die u wilt verwijderen.
4. Selecteer Acties \> Verwijderen.
    
    ![Groepspagina met twee geselecteerde groepen en de actie Groep verwijderen gemarkeerd.](/tableau/current/nl-nl/online/nl-nl/Img/groups6.png)

## Gevolgen van het verwijderen van groepen

### Groepen met on-demand toegang

Vanaf oktober 2023 kan op sommige sites de mogelijkheid tot on-demand toegang voor groepen worden ingeschakeld. Wanneer u een of meer groepen verwijdert waarvoor de mogelijkheid voor on-demand toegang is ingeschakeld, heeft ingesloten Tableau-inhoud die toegankelijk was voor gebruikers die niet op uw site zijn ingericht, geen toegang meer tot de inhoud.

### Groepen in groepensets

Vanaf juni 2024 (Tableau 2024.2) kunnen groepen aan groepensets worden toegevoegd. Wanneer inhoudsmachtigingen afhankelijk zijn van een groepenset, worden inhoudsmogelijkheden beoordeeld wanneer gebruikers tot alle groepen in de groepenset behoren. Als een groep die tot een groepenset behoort, wordt verwijderd, kan dit de gebruikerstoegang tot Tableau-inhoud wijzigen wanneer er inhoudsmachtigingen afhankelijk zijn van de groepenset.