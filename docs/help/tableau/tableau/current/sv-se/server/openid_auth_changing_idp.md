---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 989b977ea2b80e8f594d057079072b87a60fd6f3d27233853270f9b1420af1b7
title: Ändra IdP:er i Tableau Server för OpenID Connect
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/current/server/sv-se/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fae503231c2cf82950f9aa2bba79c150a5737ebd457e53e5dfc1d979ed3bb353
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Ändra IdP:er i Tableau Server för OpenID Connect

Det här avsnittet erbjuder information om hur du byter en identitetsleverantör (IdP) om du har konfigurerat Tableau Server till använda OpenID Connect.

## Byta leverantör

Du kanske väljer att byta den identitetsleverantör som Tableau Server är konfigurerad att använda. För att göra det ska du följa proceduren som du använde för att konfigurera den första identitetsleverantören: upprätta ett konto, få ett kund-ID och -hemlighet, konfigurera Tableau Server med den informationen och förse identitetsleverantören med en omdirigerings-URL för Tableau Server. Se [Konfigurera Tableau Server för OpenID Connect](https://help.tableau.com/current/server/sv-se/openid_auth_server_config.htm) för mer information.

### Återställa användaridentifierare

Du måste även utföra ett extra steg: du måste rensa alla användaridentifierare (`sub`\-värden eller anspråk) som redan har associerats med Tableau Server-användare. Den nya identitetsleverantören kommer att ha olika `sub`\-värden för varje användare. Du måste rensa de befintliga för att låta Tableau Server lagra ett nytt `sub`\-värde när användaren loggar in med den nya identitetsleverantören.

Använd kommandot `tabcmd reset_openid_sub` för att rensa undervärden för användare. Du kan återställa (det vill säga rensa) `sub`\-värden för en enskild användare, såsom i följande exempel:

`tabcmd reset_openid_sub --target-username jsmith`

Du kan också rensa undervärdet för alla användare med det här kommandot:

`tabcmd reset_openid_sub --all`

**Obs!** Att rensa användaridentifierare för medlemmar i en [identitetspool](https://help.tableau.com/current/server/sv-se/identity_pools.htm) stöds inte.