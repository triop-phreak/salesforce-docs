---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fbcc708664c1c1d20dee2158e6058b0fef6dc58cdebd72b30761b2180cca57c
title: Informatie over de tsm-opdrachtregel
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc469a0773d7247d77bd47977a0ef761ec31696ebe927d9a9b3077638df31289
description: Reference for the Tableau Services Manager (TSM) command line interface.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Informatie over de tsm-opdrachtregel

De onderwerpen in dit gedeelte bevatten referentiemateriaal voor de CLI (opdrachtregelinterface) van TSM (Tableau Services Manager) ter ondersteuning van Tableau Server.

TSM wordt gebruikt om de installatie en configuratie van Tableau Server te beheren. Zie [Overzicht Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/tsm_overview.htm) voor meer informatie over TSM.

U kunt de installatie- en configuratietaken die door de TSM-CLI worden ondersteund, automatiseren met behulp van de TSM-API. Zie [Tableau Services Manager-API](https://help.tableau.com/v0.0/api/tsm_api/nl-nl/index.htm) (in het Engels) voor meer informatie over de alfaversie van de TSM-API.

Op zoek naar tsm-opdrachten voor Tableau Server in Windows? Zie [tsm-opdrachten](https://help.tableau.com/current/server/nl-nl/tsm.htm "Opent een onderwerp in een nieuw browsertabblad").

## Met de tsm-CLI

U kunt tsm-opdrachten uitvoeren op het eerste knooppunt (het knooppunt waarop TSM is geïnstalleerd) of op een willekeurig ander knooppunt in het cluster.

Om tsm-opdrachten uit te voeren, moet u een opdrachtprompt openen.

1. Open een opdrachtprompt met een account dat lid is van de `tsmadmin`\-groep op een knooppunt in het cluster.
2. Voer de gewenste opdracht uit. Als u de opdracht uitvoert vanaf een ander knooppunt dan het eerste knooppunt, moet u de optie `-s` opnemen om de naam van de URL van het eerste knooppunt op te geven (niet het IP-adres). U moet ook de TSM-poort 8850 opgeven.
    
    Om de versie van TSM en Tableau Server van het eerste knooppunt te zien, typt u:
    
    `tsm version`
    
    Om de versie van TSM en Tableau Server van een extra knooppunt te zien, typt u:
    
    `tsm version -s https://<inital_node_name>:8850`
    
    Bijvoorbeeld:
    
    `tsm version -s https://myTableauHost:8850`

## Verifiëren met de tsm-CLI

Vanaf de release 2019.2 van Tableau Server hoeft u geen wachtwoord meer op te geven bij het uitvoeren van tsm-opdrachten als aan de volgende voorwaarden is voldaan:

- Het account waarmee u opdrachten uitvoert, is lid van de door TSM geautoriseerde groep. Standaard is dit `tsmadmin`. De Tableau-gebruiker zonder rechten (standaard is dit `tableau`) en het root-account kunnen ook TSM-opdrachten uitvoeren.
- U voert opdrachten lokaal uit op de Tableau Server waarop de service Tableau Server - Beheercontroller wordt uitgevoerd. Standaard wordt de service Tableau Server - Beheercontroller geïnstalleerd en geconfigureerd op het eerste knooppunt in een gedistribueerde implementatie.

### Lokaal inloggen bij de tsm-CLI

Als u tsm-opdrachten uitvoert op de lokale computer met een gebruikersaccount dat lid is van een door TSM geautoriseerde groep, hoeft u geen wachtwoord op te geven. In dat geval voert u de opdracht gewoon uit, bijvoorbeeld:

`tsm version`

### Op afstand inloggen bij de tsm CLI

Als u TSM-opdrachten uitvoert vanaf een knooppunt in een cluster waar de service Tableau Server - Beheercontroller niet wordt uitgevoerd, moet u een sessie met de service Tableau Server - Beheercontroller op de externe computer verifiëren voordat u opdrachten kunt uitvoeren. Voer bijvoorbeeld de volgende opdracht uit:

`tsm login -s <server_name> -u <account_name>`

Hierbij staat `<server_name>` voor de naam van het knooppunt waar de service Tableau Server - Beheercontroller wordt uitgevoerd, en `<account_name>` voor een account dat lid is van een door TSM geautoriseerde groep.

Na het uitvoeren van deze opdracht wordt u om het wachtwoord gevraagd. Nadat het account is geverifieerd, kunt u TSM-opdrachten uitvoeren.

Als best practice voor de beveiliging is het raadzaam om de TSM-poort niet bloot te stellen (standaard is dit de TSM-poort, `8850`) aan internet.

### Accounts weergeven en toevoegen aan de door TSM geautoriseerde groep

De door TSM geautoriseerde groep wordt tijdens het installeren van de server gemaakt. Standaard is dit de groep `tsmadmin`. Als u tijdens de installatie een alternatieve door TSM geautoriseerde groep hebt gemaakt, vervangt u `tsmadmin` door uw groepsnaam in de volgende codevoorbeelden.

Als u de gebruikersaccounts in de groep `tsmadmin` wilt weergeven, voert u de volgende opdracht uit:

`grep tsmadmin /etc/group`

Voer de volgende opdracht uit als u een gebruikersaccount aan de groep `tsmadmin` wilt toevoegen:

`sudo usermod -G tsmadmin -a <username>`

## Scripts uitvoeren en automatiseren met de tsm-CLI

Als u automatisering op een Tableau Server wilt uitvoeren zonder een wachtwoord in het scriptbestand, voert u het script uit op het eerste knooppunt en met een account in de juiste door TSM geautoriseerde groep. Zie het gedeelte 'Verifiëren' hierboven voor meer informatie.

## Help-inhoud weergeven in de shell

Om minimale Help-inhoud vanaf een opdrachtregel te bekijken, gebruikt u de categorie `tsm help`.

### Overzicht

`tsm help [category] [command]`

### Opdrachten

`tsm help`

Help voor alle tsm-opdrachten

`tsm help <category>`

Help voor een specifieke opdrachtcategorie weergeven. Bijvoorbeeld `tsm help authentication`.

`tsm help <category> <command>`

Help voor een specifieke opdracht weergeven. Bijvoorbeeld `tsm help authentication open-id`.

`tsm help commands`

Alle opdrachten of categorieën op het hoogste niveau weergeven.

## Categorieën

## Andere artikelen in deze sectie