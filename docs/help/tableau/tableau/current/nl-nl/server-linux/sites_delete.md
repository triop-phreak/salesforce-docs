---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bed65599302d2c6cc4016fc3a9c365f2e7e87c552b3a8d3c4756a0b63a3e8cb7
title: Sites toevoegen of verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34c5b2bd3c7f535de8d64f3ab125012a9ea45a76680aebcfbd0c94bed8404fa1
description: Add or delete sites on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Sites toevoegen of verwijderen

Tableau Server wordt geleverd met één site genaamd Standaard. Serverbeheerders kunnen sites toevoegen of verwijderen als de behoeften van een organisatie veranderen.

## Een site toevoegen

1. Voer een van de volgende handelingen uit:
    
    - Als u voor het eerst een site aan de server toevoegt, selecteert u **Instellingen** > **Een site toevoegen** en klikt u vervolgens op **Een site toevoegen**.
        
        ![De optie Een site toevoegen met instructies om meerdere sites op Tableau Server te hosten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_add_ss.png)
    - Als u eerder sites hebt toegevoegd, klikt u in het sitemenu op **Alle sites beheren** en vervolgens op **Nieuwe site**.
        
        ![Tableau Cloud-optie om een nieuwe site toe te voegen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_add_multi.png)
2. [Bewerk de instellingen van de site](https://help.tableau.com/current/server-linux/nl-nl/sites_add.htm) om deze aan te passen aan uw organisatie.

## Sites verwijderen

Serverbeheerders kunnen sites verwijderen die aan Tableau Server zijn toegevoegd. Wanneer u een site verwijdert, worden ook de werkmappen en databronnen verwijderd die op de site zijn gepubliceerd, evenals de gebruikers. Als een gebruiker lid is van andere sites, worden ze niet verwijderd. Als u een ​​gebruiker permanent wilt verwijderen, gaat u naar de pagina Servergebruikers.

**Opmerking:** De standaardsite kan niet worden verwijderd.

1. Klik in het sitemenu op **Alle sites beheren** en klik vervolgens op **Sites**.
2. Selecteer de site die u wilt verwijderen, klik vervolgens op het menu Acties en klik op Verwijderen.
3. Klik op **Verwijderen** in het bevestigingsdialoogvenster dat verschijnt.