---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da0b1cb27b76383185765e394ec942d2a8d799c4f9777b46b4660a9224fe8b29
title: Tableau Server-upgrade verifiëren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-upgrade-baseline-verify-ug.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-verify-ug.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06d91aea7b6d0ec7ec1f3ce45a29fe2fc7afd2584c30e444038fa8354e594a44
description: Verify that a Tableau Server upgrade was successful.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-upgrade verifiëren

Lees de secties van dit onderwerp door om te controleren of de server-upgrade succesvol is geweest.

## Tableau Service-processen verifiëren

Start uw verificatieproces door u via de opdrachtregel aan te melden bij TSM en de status van de Tableau Server-processen te verifiëren.

1. Open een opdrachtprompt met een account dat lid is van de groep `tsmadmin`.
    
    Zie [Met de tsm-CLI](https://help.tableau.com/current/server-linux/nl-nl/tsm.htm#Using) voor meer informatie over het gebruik van de tsm-opdrachtregel.
2. Voer de volgende opdracht uit om de status van alle Tableau Server-processen te bekijken: `tsm status -v.`

**Wat moet ik doen als ik de foutmelding Toegang geweigerd krijg wanneer ik probeer TSM-opdrachten uit te voeren?**

Het account dat u gebruikt om de rest van de installatie te configureren, moet lid zijn van de groep `tsmadmin` die tijdens de initialisatie is gemaakt. Als u de gebruikersaccounts in de groep `tsmadmin` wilt weergeven, voert u de volgende opdracht uit:

`grep tsmadmin /etc/group`

Als het gebruikersaccount zich niet in de groep bevindt, voert u de volgende opdracht uit om de gebruiker toe te voegen aan de groep `tsmadmin`:

`sudo usermod -G tsmadmin -a <username>`

## De algemene TSM-instellingen verifiëren

Als onderdeel van de voorbereiding op de upgrade, zou u schermafbeeldingen moeten hebben gemaakt van de instellingen van de TSM-webgebruikersinterface. Ga naar [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/sign_in_tsm.htm) en vergelijk de instellingen met de schermafbeeldingen.

## Abonnementen en planning inschakelen

1. [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/sign_in_server_admin.htm) als beheerder van Tableau Server.
2. Ga naar de serverbrede pagina Planningen:
    
    - Klik voor een Tableau Server met slechts één (standaard)site op Planningen in het linkerdeelvenster.
    - Klik voor een Tableau Server met meer dan één site op Alle sites beheren in het vervolgkeuzemenu bovenaan het linkerdeelvenster en klik vervolgens op Planningen.
3. Klik op de pagina Planningen op Alles selecteren.
4. Selecteer in het menu Acties de optie Inschakelen en klik vervolgens op Inschakelen in de resulterende prompt.

## Gebruikerstoegang verifiëren

Meld u met een gebruikersaccount aan bij Tableau Server met Tableau Desktop en een browser.

Als Tableau Server buiten uw organisatie beschikbaar is, controleer dan de internetverbinding.

Als uw organisatie mobiele connectiviteit met Tableau Server ondersteunt, meldt u zich met een mobiel apparaat aan bij de server.

## Gepubliceerde werkmappen weergeven

Meld u met een gebruikersaccount aan bij Tableau Server en blader door de gepubliceerde werkmappen. Open de werkmappen om ze in een browser te bekijken.

## Werkmappen en databronnen voor publiceren controleren

Gebruik een account met een Creator-licentie om de functionaliteit voor webauthoring te verifiëren om verbinding te maken met data en om werkmappen en databronnen te maken en te publiceren:

- [Verbinding maken met data op het internet](https://help.tableau.com/current/pro/desktop/nl-nl/creator_connect.htm)
- [Een databron publiceren op het web](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasource_on_web.htm)
- [Werkmappen uploaden naar een Tableau-site](https://help.tableau.com/current/pro/desktop/nl-nl/upload.htm)

## Tableau Prep Builder verifiëren

Als uw organisatie Tableau Prep Builder uitvoert, controleer dan of u verbinding kunt maken met data, een flow kunt openen en andere Prep-taken kunt uitvoeren. Zie [Tableau Prep: verbinding maken met data](https://help.tableau.com/current/prep/nl-nl/prep_connect.htm).

## Het aantal Tableau-objecten verifiëren

Als onderdeel van de upgradevoorbereiding moet u hebben genoteerd hoeveel projecten, werkmappen, weergaven, databronnen, gebruikers en groepen er in uw implementatie zitten. Controleer of alle objecten nog steeds worden weergegeven.

[Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/sign_in_server_admin.htm) als beheerder van Tableau Server.

- Controleer het aantal projecten, werkmappen, weergaven en databronnen
- Controleer het aantal gebruikers en groepen

## De API-functionaliteit verifiëren

Als uw organisatie inhoud heeft geïmplementeerd of ontwikkeld met Tableau API's, controleer dan of deze operationeel zijn.

### REST API

Controleer de REST API-toegang en -verificatie door de voorbeeld-cURL uit te voeren vanaf [Zelfstudie om aan de slag te gaan: Inleiding en installatie](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_get_started_tutorial_intro.htm):

`curl "https://MY-SERVER/api/3.8/auth/signin" -X POST -d @signin.xml`

Inhoud van signin.xml:

<tsRequest>
  <personalAccessTokenName="MY\_PAT\_NAME" 
	<credentials name="username" password="password" >
	 <site contentUrl="MarketingSite" />
  </credentials>
</tsRequest>

Voorbeeldreactie:

<tsResponse version-and-namespace-settings>
  <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
	<site id="9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d"
	contentUrl="MarketingSite"/>
  </credentials>
</tsResponse>

### Testen van compatibiliteit

Voor andere ontwikkelde functies voert u compatibiliteitstests uit om te verifiëren of de bijgewerkte versie van Tableau Server werkt zoals verwacht met uw bestaande oplossingen:

- Dashboarduitbreidingen
- JavaScript API voor ingesloten Tableau
- Connectors (Web Data Connector, Taco's)

Ga naar [Opschoning na upgrade](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-post-ug-cleanup.htm).