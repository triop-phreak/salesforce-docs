---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e41e800f9325ab62936d5b1bd1ab3b07117bce3baf4df250673e2a874193c3a4
title: Problemen met aanmelding bij Server oplossen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/sign_in_server_trouble.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/sign_in_server_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de2bdf74f6131b74ddea4f67ec1243a61e2341789b7515135df8ec6544b3589d
description: Troubleshoot sign-in problems for TSM and Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met aanmelding bij Server oplossen

Er zijn verschillende aanmeldingsopties tussen Tableau Services Manager (TSM) en Tableau Server.

- **TSM**: als u zich niet kunt aanmelden bij TSM, controleer dan of u de referenties gebruikt van een gebruiker die beheerdersrechten heeft voor de computer waarop TSM is geïnstalleerd. Deze gebruiker kan wel of niet een Tableau Server-beheerder zijn. Dit geldt ongeacht of u zich aanmeldt bij de webgebruikersinterface of de CLI. Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/v0.0/server-linux/nl-nl/sign_in_tsm.htm) voor meer informatie.
- **Tableau Server**:
    
    - Beheerders: als u zich als beheerder aanmeldt bij Tableau Server, moet u de referenties gebruiken van een gebruiker met een beheerdersrol in Tableau Server. U maakt de initiële beheerder aan wanneer u Tableau voor het eerst installeert, maar u kunt andere gebruikers als beheerder toevoegen zodra Tableau is geïnstalleerd en actief is. Zie [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/v0.0/server-linux/nl-nl/sign_in_server_admin.htm) voor meer informatie.
    - Niet-beheerdersgebruikers: als u zich als gebruiker aanmeldt bij Tableau Server, moet u de referenties gebruiken van een gebruiker die aan Tableau Server is toegevoegd. Zie [Aanmelden bij Tableau Server of Tableau Cloud](https://help.tableau.com/current/pro/desktop/nl-nl/sign_in_server.htm) voor meer informatie.
        
        **Opmerking:** als gebruikers met geldige referenties zich niet kunnen aanmelden bij Tableau Server, controleer dan of u geen knooppunt hebt toegevoegd zonder dat er wijzigingen in behandeling zijn. Als er een nieuw knooppunt in behandeling is, is aanmelden bij Tableau Server mogelijk niet mogelijk.

## Probleemoplossingsscenario's