---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fec0035b88dfb2e27ef21514c19af767f316ca8814f6f90cd14457221c92f287
title: Snowflake configureren voor sleutelpaarverificatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb9945a8f7adea7cafc543e15196db818c71b08a53bffcb5c6058f1cdf6fa5d0
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau configureren voor Snowflake-sleutelpaarverificatie

Als u werkmappen of flows van Tableau Desktop of Tableau Prep met behulp van Snowflake-databronnen die zijn beveiligd met sleutelpaarverificatie wilt publiceren naar een Tableau Cloud- of Tableau Server\-site, moet u die site ook configureren om deze referenties te ondersteunen. Dit houdt in dat u uw nieuwe of bijgewerkte verificatiedata voor Snowflake-sleutelpaarverificatie moet toevoegen aan het gedeelte Opgeslagen referenties in uw Accountinstellingen.

**Opmerkingen**

- Als u sleutelpaarverificatie wilt gebruiken om verbinding te maken met Snowflake, moet u versie 3.4.0 of hoger van een ODBC-stuurprogramma van Snowflake installeren.
- U dient OpenSSL versie 3.x of nieuwer te gebruiken om de sleutels voor deze verificatie te maken.
- Voor elk exemplaar van Tableau Desktop dat Snowflake-data gebruikt die zijn beveiligd met sleutelpaarverificatie, is het een vereiste dat de gebruiker het sleutelbestand verstrekt als onderdeel van de verbinding met de data. Zie [Snowflake](https://help.tableau.com/current/pro/desktop/nl-nl/examples_snowflake.htm) voor meer informatie.
- Werkmappen, databronnen en Prep-workflows die sleutelpaarverificatie bevatten, moeten worden gepubliceerd naar Tableau Cloud of Tableau Server vanuit Tableau Desktop of Tableau Prep Builder.
- Verificatie met sleutelparen wordt momenteel niet ondersteund voor de volgende toepassingen:
    
    - Op werkmappen of databronnen gebaseerde webauthoring, inclusief het bewerken van bestaande gepubliceerde werkmappen of databronnen op het web
    - Webauthoring voor Prep, inclusief het bewerken van bestaande Prep-flows op het web
    - Virtuele verbindingen (VConns)

## Gegevens voor sleutelpaarverificatie toevoegen

1. Meld u aan bij Tableau Cloud of Tableau Server en ga naar de pagina Mijn accountinstellingen.
2. Ga naar Opgeslagen referenties voor databronnen in het gedeelte Beveiliging.
3. Klik naast Snowflake op Toevoegen.
4. Selecteer in het venster Een nieuwe opgeslagen referentie toevoegen de optie Sleutelpaarverificatie en klik vervolgens op Toevoegen.
5. Voer in het venster Verificatie-referenties toevoegen voor sleutelparen uw Snowflake-server in, samen met de rol (optioneel) en de gebruikersnaam die bij deze referenties horen.
    
    Opmerking: Rol en Gebruikersnaam zijn hoofdlettergevoelig en moeten overeenkomen met wat is opgeslagen in Tableau Cloud of Tableau Server onder Mijn accountinstellingen > Informatie over Snowflake-sleutelparen.
6. Klik voor Privé sleutelbestand op Een bestand kiezen en selecteer het .p8-bestand met uw persoonlijke sleutel.
7. (Optioneel) Als er een wachtwoord of wachtwoordzin aan de sleutel is gekoppeld, voer deze dan in het veld Wachtwoord in en klik vervolgens op Toevoegen.

U bent nu klaar om met sleutelpaarverificatie van Tableau Desktop of Tableau Prep Builder beveiligde werkmappen en flows te delen naar uw site.

## Zie ook

- [Snowflake](https://help.tableau.com/current/pro/desktop/nl-nl/examples_snowflake.htm) - Leer hoe u een verbinding met Snowflake tot stand brengt om data op te halen en te analyseren.