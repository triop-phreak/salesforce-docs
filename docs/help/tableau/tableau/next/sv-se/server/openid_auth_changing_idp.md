---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c12ec9eec6b8536276b89b71d3bf3b851b791368f4400192d03a0beb78665afb
title: Ändra IdP:er i Tableau Server för OpenID Connect
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acfa5d99aaea05a9bf5336e04a135ed50d192eef4ce44f75147b0e6d7e3ce03b
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Ändra IdP:er i Tableau Server för OpenID Connect

Det här avsnittet erbjuder information om hur du byter en identitetsleverantör (IdP) om du har konfigurerat Tableau Server till använda OpenID Connect.

## Byta leverantör

Du kanske väljer att byta den identitetsleverantör som Tableau Server är konfigurerad att använda. För att göra det ska du följa proceduren som du använde för att konfigurera den första identitetsleverantören: upprätta ett konto, få ett kund-ID och -hemlighet, konfigurera Tableau Server med den informationen och förse identitetsleverantören med en omdirigerings-URL för Tableau Server. Se [Konfigurera Tableau Server för OpenID Connect](https://help.tableau.com/v0.0/server/sv-se/openid_auth_server_config.htm) för mer information.

### Återställa användaridentifierare

Du måste även utföra ett extra steg: du måste rensa alla användaridentifierare (`sub`\-värden eller anspråk) som redan har associerats med Tableau Server-användare. Den nya identitetsleverantören kommer att ha olika `sub`\-värden för varje användare. Du måste rensa de befintliga för att låta Tableau Server lagra ett nytt `sub`\-värde när användaren loggar in med den nya identitetsleverantören.

Använd kommandot `tabcmd reset_openid_sub` för att rensa undervärden för användare. Du kan återställa (det vill säga rensa) `sub`\-värden för en enskild användare, såsom i följande exempel:

`tabcmd reset_openid_sub --target-username jsmith`

Du kan också rensa undervärdet för alla användare med det här kommandot:

`tabcmd reset_openid_sub --all`

**Obs!** Att rensa användaridentifierare för medlemmar i en [identitetspool](https://help.tableau.com/v0.0/server/sv-se/identity_pools.htm) stöds inte.