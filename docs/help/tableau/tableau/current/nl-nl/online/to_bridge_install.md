---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d43385320a61caa1c7e350ee772cd1131c355322c771fed8c59109700feca4b
title: Bridge installeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 607909c62bd2c3a66efbed25a26e3ecd0e2365c48e85d4576cd866a6c75ad49a
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Bridge installeren

Tableau Bridge is software die u in combinatie met Tableau Cloud kunt installeren en gebruiken. Installeer altijd de nieuwste versie van Bridge om te profiteren van de nieuwste beveiligings- en functie-updates.

Tableau Bridge is beschikbaar voor Windows-installaties en Linux voor Docker-containers.

**Opmerking**: ondersteuning voor eenmalige vernieuwingstokens (soms ook wel eenmalige vernieuwingstokens, rollende vernieuwingstokens of vernieuwingstokenrotatie genoemd) voor OAuth-verbindingen is toegevoegd aan Tableau Cloud met release 2025.2 (zomer 2025) en aan Tableau Server met release 2025.3, mits de IdP van de databron dit ondersteunt. Deze worden nog niet ondersteund in Tableau Bridge-verbindingen met Tableau Cloud. Als u de externe OAuth-configuratie voor de verbinding gebruikt, raadpleeg dan de [OAuth-configuratie en -gebruiksdocumentatie](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth Config-documenten") in GitHub (in het Engels) voor meer informatie.

## Voordat u Bridge installeert

U hebt geen productcode nodig om Bridge te gebruiken. Het gebruik van Bridge is onderworpen aan de gebruikersovereenkomst voor de eindgebruiker (EULA). Gebruikers van Bridge moeten geautoriseerde gebruikers zijn van Tableau Cloud.

Alle beschikbare versies vindt u op de pagina met productdownloads en release-opmerkingen voor [Tableau Bridge](https://www.tableau.nl/support/releases/bridge).

### Netwerktoegang

Omdat Bridge verbindingen tussen uw privénetwerkdata en Tableau Cloud, is het nodig om uitgaande verbindingen via internet te maken. Na de eerste uitgaande verbinding verloopt de communicatie in twee richtingen.

#### Vereiste poorten

Tableau Bridge gebruikt poort 443 om uitgaande internetverbindingen aan te vragen bij Tableau Cloud en poort 80 voor certificaatvalidatie.

### Tableau met MFA

Bridge ondersteunt meervoudige verificatie. Zie [Meervoudige verificatie en Tableau Cloud](https://help.tableau.com/current/online/nl-nl/security_auth.htm#mfa_requirement) voor meer informatie over Tableau met meervoudige verificatie.

### Databasestuurprogramma's

Bridge maakt gebruik van Tableau-connectors om verbinding te maken met verschillende databases, zodat de data actueel blijven. Voor sommige van deze connectors zijn stuurprogramma's nodig om met de databases te communiceren.

Om stuurprogramma's te krijgen voor connectors die de client ondersteunt, gaat u naar de pagina [Stuurprogramma downloaden](http://www.tableau.com/nl-nl/support/drivers) op de Tableau-website. Zorg ervoor dat u de lijst filtert op het besturingssysteem en volg daarna de instructies die voor de databron worden vermeld.

## Andere artikelen in deze sectie