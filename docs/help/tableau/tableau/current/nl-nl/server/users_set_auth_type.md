---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f71b585c25174d969409e040eb8201a82e253e8dfa8773872d8c87e354e6dc9
title: Het gebruikersverificatietype instellen voor SAML
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server/nl-nl/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1504172583d5296f8ebae698f0fa6381d9d9a9dce9323917358c0e85864d0fc0
description: Set the authentication method for users on a Tableau Cloud site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het gebruikersverificatietype instellen voor SAML

Op een site die is geconfigureerd voor sitespecifieke SAML kunnen beheerders het verificatietype voor gebruikers opgeven. Als Tableau Server bijvoorbeeld is geconfigureerd voor sitespecifieke SAML en SAML voor de gehele server, kunnen beheerders opgeven welke gebruikers zich verifiëren met sitespecifieke SAML en welke gebruikers zich verifiëren met SAML die geldig is voor de gehele server.

U kunt de verificatiemethode toewijzen op het moment dat u gebruikers toevoegt aan Tableau Server of op elk moment daarna.

1. Wanneer u bent aangemeld bij de site van Tableau Server, selecteert u **Gebruikers**.
2. Schakel op de pagina Sitegebruikers de selectievakjes naast de gebruikers in aan wie u een verificatietype wilt toewijzen of voor wie u een verificatietype wilt wijzigen.
3. Selecteer Verificatie in het menu Acties.
    
    ![Een actiemenu met de optie voor verificatie.](/tableau/current/nl-nl/server/nl-nl/Img/users_set_authentication.png)
4. Selecteer in het dialoogvenster Verificatie de optie Site-SAML of Standaardinstelling van server.

## Opmerkingen

- Gebruikers die zich verifiëren met sitespecifieke SAML kunnen slechts tot één site behoren. Als een gebruiker tot meerdere sites moet behoren, stelt u het verificatietype in op de standaardinstelling van de server. Afhankelijk van de configuratie van de sitespecifieke SAML door de serverbeheerder is de standaardinstelling van de server lokale verificatie of SAML voor de gehele server.
- Als u de verificatie van gebruikers wijzigt naar sitespecifieke SAML, worden ze de volgende keer dat ze zich aanmelden, doorgestuurd naar de site van uw identiteitsprovider om hun referenties op te geven.