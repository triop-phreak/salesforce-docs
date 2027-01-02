---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c85317f20b778830219ec16a8dc160939b037c5d1c1a9b6c3d26401a97d91694
title: IdP's wijzigen in Tableau Server voor OpenID Connect
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f054d03fc4bdb5e1ad83ee9fdf4b4ee332ead0a164a8e4e6661e62a8af46852c
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# IdP's wijzigen in Tableau Server voor OpenID Connect

In dit onderwerp vindt u informatie over het wijzigen van een identiteitsprovider (IdP) als u Tableau Server hebt geconfigureerd voor gebruik van OpenID Connect.

## Veranderen van provider

Misschien wilt u dat Tableau Server eens een andere IdP gebruikt dan waarvoor Tableau Server is geconfigureerd. Hiervoor volgt u dezelfde procedure als bij de configuratie van de eerste IdP: u maakt een account aan, verkrijgt een client-ID en geheim, configureert Tableau Server met die informatie en geeft de IdP de omleiding-URL voor Tableau Server. Zie [Tableau Server configureren voor OpenID Connect](https://help.tableau.com/v0.0/server/nl-nl/openid_auth_server_config.htm) voor meer informatie.

### Gebruikers-ID's opnieuw instellen

Maar u moet ook een extra stap uitvoeren: u moet namelijk alle gebruikers-ID's wissen (`sub`\-waarden of -claims) die al aan Tableau Server-gebruikers zijn gekoppeld. De nieuwe IdP heeft andere `sub`\-waarden voor elke gebruiker. U moet dus de bestaande waarden wissen zodat Tableau Server een nieuwe `sub`\-waarde kan opslaan wanneer de gebruiker zich aanmeldt met de nieuwe IdP.

Om subwaarden voor gebruikers te wissen, gebruikt u de opdracht `tabcmd reset_openid_sub`. U kunt de `sub`\-waarden voor een individuele gebruiker als volgt opnieuw instellen (dat wil zeggen wissen):

`tabcmd reset_openid_sub --target-username jsmith`

U kunt de subwaarde ook voor alle gebruikers wissen met deze opdracht:

`tabcmd reset_openid_sub --all`

**Opmerking:** Het wissen van gebruikers-ID's voor leden van een [identiteitspool](https://help.tableau.com/v0.0/server/nl-nl/identity_pools.htm) wordt niet ondersteund.