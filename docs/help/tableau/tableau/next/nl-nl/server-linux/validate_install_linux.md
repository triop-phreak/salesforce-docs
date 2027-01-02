---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f438ac12ea953eb53df18f5b3ca2b4be46275d03d328365ab0879366e224e635
title: Installatie valideren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78c7c8bdcd4bec27a08e5973cbddc82a1fd6bfec1d67ac6f5142ea911e8d2b01
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Installatie valideren

Om te valideren of Tableau Server correct is geïnstalleerd en correct werkt en om de ingebouwde beheerweergaven te controleren, moet u het PostgreSQL-stuurprogramma installeren.

## Vereisten

Voordat u doorgaat met de procedures in dit onderwerp, moet u aan de volgende vereisten voldoen zoals beschreven in [Tableau Server installeren en configureren](https://help.tableau.com/v0.0/server-linux/nl-nl/install_config_top.htm):

- [TSM installeren en initialiseren](https://help.tableau.com/v0.0/server-linux/nl-nl/setup.htm)
- [Tableau Server activeren en registreren](https://help.tableau.com/v0.0/server-linux/nl-nl/activate.htm)
- [Initiële knooppuntinstellingen configureren](https://help.tableau.com/v0.0/server-linux/nl-nl/config_general.htm)
- [Een beheerdersaccount toevoegen](https://help.tableau.com/v0.0/server-linux/nl-nl/startup.htm)

## PostgresSQL-stuurprogramma installeren en installatie valideren

U valideert als volgt de installatie:

1. Download PostgreSQL-stuurprogramma's vanaf de [pagina Stuurprogramma downloaden](https://www.tableau.com/nl-nl/support/drivers).
2. Kopieer het jar-bestand naar deze map (mogelijk moet u het handmatig maken): `/opt/tableau/tableau_driver/jdbc`.
3. TSM opnieuw starten:
    
    `tsm restart`
4. Als u wilt valideren dat de stuurprogramma's zijn geïnstalleerd, gaat u naar [Beheerweergaven](https://help.tableau.com/v0.0/server-linux/nl-nl/adminview.htm) in Tableau Server.