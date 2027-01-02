---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d227dc9cb974f49f07038865669d58014aeb80a07b827fd5c95ce7ab7c49c88c
title: Opgeslagen toegangstokens toestaan
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45c4d9339e9f080ef3c6d0d9ddf243a8c6d00ff2c90128437cf650e3e8668181
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Opgeslagen toegangstokens toestaan

Nadat u Tableau Server hebt geconfigureerd voor OAuth kunt u ervoor kiezen om gebruikers toe te staan hun eigen OAuth-aanmeldgegevens te beheren of om deze centraal beheren. Als u wilt dat gebruikers hun eigen profiel kunnen beheren, moet u de gebruikersprofielinstellingen vanaf de server inschakelen.

**Opmerking:** als u uw server nog niet hebt geconfigureerd om OAuth-dataverbindingen in te schakelen, raadpleegt u de gerelateerde onderwerpen hieronder.

**Opmerking**: Vernieuwingstokens voor eenmalig gebruik worden op dit moment niet ondersteund voor OAuth-verbindingen met Tableau. In de meeste gevallen kunt u uw identiteitsprovider (zoals Okta of Redshift IDC) zo instellen dat er in plaats daarvan gebruik wordt gemaakt van roterende vernieuwingstokens. Zie de OAuth-documentatie van uw provider voor meer informatie.

1. Meld u aan bij Tableau Server als serverbeheerder.
2. **Enkele site**: klik op Instellingen > Algemeen.
    
    **Meerdere sites:** Klik in het sitemenu op **Alle sites beheren** en klik vervolgens op Instellingen \> Algemeen.
3. Selecteer het volgende in de sectie Opgeslagen referenties voor databronnen:
    
    - Gebruikers mogen wachtwoorden opslaan voor databronnen (gebruikers kunnen hun individuele referenties opslaan bij databronnen).
    - Gebruikers mogen OAuth-toegangstokens opslaan voor databronnen
    
    ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/allow_saved_tokens.png)
4. Klik op Opslaan.

Nadat u deze selectievakjes hebt ingeschakeld, zien gebruikers een sectie Aanmeldgegevens beheren in hun profielinstellingen, waar ze toegangstokens kunnen toevoegen voor OAuth-dataverbindingen.

![](/tableau/current/nl-nl/server-linux/nl-nl/Img/allow_saved_tokens3.png)

## Centraal beheer van aanmeldgegevens

Serverbeheerders kunnen de OAuth-aanmeldgegevens ook centraal beheren. Dit kan bijvoorbeeld goed werken als meerdere gebruikers met dezelfde data werken en u een speciaal gebruikersaccount voor uw dataprovider hebt.

Om aanmeldgegevens centraal te beheren, doet u het volgende:

- Schakel de selectievakjes uit die in de voorgaande procedure zijn beschreven.
- Bewerk de verbindingsgegevens wanneer databronnen worden gepubliceerd.
    
    Wanneer u de verbinding bewerkt, sluit u aanmeldgegevens in die een OAuth-toegangstoken gebruiken in plaats van de gebruikersnaam en het wachtwoord van een persoon.

Wanneer de instellingen voor het opslaan van wachtwoorden en toegangstokens niet zijn ingeschakeld, wordt de sectie Aanmeldgegevens beheren uitgesloten van de profielinstellingen van gebruikers.

## Zie ook

[OAuth instellen voor Google](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_google.htm)

[Salesforce.com OAuth veranderen in opgeslagen referenties](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc.htm)

[OAuth configureren voor Snowflake-verbindingen in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_snowflake.htm)

[OAuth instellen voor Intuit QuickBooks Online](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_qbo.htm)