---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68d722c18a74c2bbf24d30fc995d2f043f1b9cdb9d80fd6d0cb9b207e3c324c7
title: Problemen met OpenID Connect oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/openid_auth_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/openid_auth_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e761e8b9e5aff06db31e4313bf5f342e64b212bf4fa8d0ac281672de9441cd21
description: Troubleshoot OpenID Connect sign-in and configuration issues in Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met OpenID Connect oplossen

Raadpleeg de volgende onderwerpen om problemen met OpenID Connect (OIDC) op te lossen in Tableau Server.

Het OIDC-protocol wordt door veel identiteitsproviders ondersteund.Het OIDC-protocol is een open en flexibele standaard. Niet alle implementaties van de standaard zijn daarom identiek.De meeste problemen die beheerders tegenkomen bij het configureren van Tableau Server voor OIDC zijn het resultaat van de manier waarop verschillende identiteitsaanbieders OIDC implementeren.Als u fouten tegenkomt bij het instellen van OIDC met Tableau Server, raden wij u aan om samen met uw IdP een oplossing te zoeken.

## Verbeterde OpenID-logboekregistratie inschakelen

Om OpenID Connect-problemen in Tableau Server efficiënt op te lossen, schakelt u verbeterde logboekregistratie in door het logboekniveau in te stellen op debuggen en volledige logboekregistratie in te stellen voor OpenID door de configuratiesleutel `vizportal.openid.full_server_request_logging_enabled` in te stellen op `true` met behulp van deze TSM-opdrachten:

`tsm configuration set -k vizportal.log.level -v debug`

`tsm configuration set -k vizportal.openid.full_server_request_logging_enabled -v true`

`tsm pending-changes apply`

Als u het probleem hebt opgelost, raden wij u aan de standaardwaarden van beide configuratiesleutels te herstellen. Zo beperkt u de informatie die in logboeken wordt verzameld en worden logbestanden minder groot.Zie [Een configuratiesleutel opnieuw instellen op de standaardwaarde](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#Reset2Default) voor meer informatie over het herstellen van de standaardwaarden van configuratiesleutels.

**Opmerking:** verbeterde logboekregistratie wordt niet ondersteund voor [identiteitspools](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm).`vizportal.log.level debug`\-logboekregistratie wordt wel ondersteund.

## Aanmelden vanaf de opdrachtregel

Zelfs als Tableau Server is geconfigureerd om OIDC te gebruiken, wordt het niet gebruikt als u zich aanmeldt bij Tableau Server met gebruik van [tabcmd](https://help.tableau.com/current/server-linux/nl-nl/tabcmd.htm), de [Tableau REST API](https://help.tableau.com/current/api/rest_api/nl-nl/help.htm) of het [Tableau-opdrachtregelhulpprogramma voor data-extractie](https://help.tableau.com/current/pro/online/nl-nl/help.htm) (meegeleverd met Tableau Desktop).

## Inloggen is mislukt

Soms kunt u niet inloggen en verschijnt de volgende melding:

`Login failure: Identity Provider authentication unsuccessful for user <username from IdP>. Failed to find the user in Tableau Cloud.`

Deze fout betekent doorgaans dat een gebruikersnaam die is opgeslagen in Tableau Server niet overeenkomt met de gebruikersnaam die door de IdP is verstrekt.Zorg dat deze overeenkomen om dit probleem op te lossen.Als de gebruikersnaam van Jolanda Smeets bijvoorbeeld in de IdP is opgeslagen als `jsmith`, moet deze in Tableau Server ook als `jsmith` worden opgeslagen.

## Fout 69: ''Kan niet aanmelden''

Er kan een fout 69 worden geretourneerd wanneer u probeert u aan te melden bij Tableau Server met een webbrowser en de volgende foutmelding verschijnt: ''Kan niet aanmelden'.Aanmelden is mislukt.Neem contact op met de Tableau Server-beheerder.''De URL: `https://example.com/#/error/signin/69?redirectPath=%2` retourneert dit bericht.

Als u deze foutmelding krijgt, neem dan contact op met uw IDP-provider om te controleren of de IdP `client_secret_post` verwacht in plaats van `client_secret_basic` (de standaardinstelling van Tableau).

Als de IdP `client_secret_post` verwacht, dan moet u de parameter `vizportal.openid.client_authentication` instellen op `client_secret_post`.

Als u bijvoorbeeld deze foutmelding krijgt als u OIDC geconfigureerd hebt voor de Salesforce IdP, dient u de parameter `vizportal.openid.client_authentication` in te stellen.

Zie [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm) voor meer informatie.

## OpenID-foutenlogboek

OpenID-verificatie vindt buiten plaats Tableau Server, waardoor het lastig kan zijn om verificatieproblemen op te lossen.Aanmeldingspogingen worden echter geregistreerd door Tableau Server.U kunt een momentopname van logboekbestanden maken en deze gebruiken om problemen op te lossen.Zie [Tableau Server-logboeken en locaties van logboekbestanden](https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm) voor meer informatie.

**Opmerking**: als u aan OpenID gerelateerde gebeurtenissen wilt opnemen in het logboek, dient u `vizportal.log.level` in te stellen op `debug` met [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm).

Kijk of er OpenID-fouten voorkomen in de volgende bestanden in de uitgepakte momentopname van het logbestand:

`\vizportal\vizportal-<n>.log`

## Gebruiker niet gevonden

De foutmelding 'Gebruiker niet gevonden' kan worden geretourneerd als de 'sub'-claims zijn gewijzigd na de eerste aanmelding van gebruikers.U kunt dit probleem verifiëren als u het volgende ziet in de vizportal-logboeken: `Possible conflicting or stale account: <username> A different user already owns this account`.

Als dit probleem zich blijft voordoen, dient u de 'sub'-claims voor die gebruiker of voor alle gebruikers opnieuw in te stellen voor Tableau Server.Zie [Gebruikers-ID's opnieuw instellen](https://help.tableau.com/current/server-linux/nl-nl/openid_auth_changing_idp.htm#reset_sub) voor meer informatie.