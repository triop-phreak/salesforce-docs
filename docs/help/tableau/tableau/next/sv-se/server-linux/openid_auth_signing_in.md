---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 528466619b2597a6c0fb95c0c6292143312a4a0e139b8d872dabf53c454ba51b
title: Logga in i Tableau Server med hjälp av OpenID Connect
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/openid_auth_signing_in.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/openid_auth_signing_in.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8103122c1f45114f3a6a8a7bba184cc78c35e6e4dc8987301c7b831e623a2753
description: Understand how users sign in to Tableau Server using OpenID Connect.
---
[Hoppa till huvudinnehåll](#main-content)

# Logga in i Tableau Server med hjälp av OpenID Connect

Det här avsnittet innehåller information om hur du loggar in i Tableau Server med hjälp av OpenID Connect. Följande avsnitt innehåller information om hur du konfigurerar och använder OpenID Connect med Tableau Server.

- [OpenID Connect](https://help.tableau.com/v0.0/server-linux/sv-se/openid_auth.htm)
- [Konfigurera identitetsprovider för OpenID Connect](https://help.tableau.com/v0.0/server-linux/sv-se/openid_auth_idp_config.htm)
- [Konfigurera Tableau Server för OpenID Connect](https://help.tableau.com/v0.0/server-linux/sv-se/openid_auth_server_config.htm)
- Logga in i Tableau Server med hjälp av OpenID Connect (du är här)

## Logga in med hjälp av OpenID Connect

När Tableau Server har konfigurerats att använda OpenID Connect omdirigeras användare som har åtkomst till servern och som inte redan är inloggade till IdP-platsen, där de uppmanas att logga in. Användarna anger sina IdP-inloggningsuppgifter. Ofta uppmanas användaren också att auktorisera IdP:n för att kunna dela information med Tableau Server, som i följande exempel:

![Ett Google-formulär för att tillåta eller neka åtkomst.](/tableau/next/sv-se/server-linux/sv-se/Img/Google-grant-access-db.png)

När en användare loggar in med hjälp av OpenID Connect skickar IdP:n en unik användaridentifierare (som i OpenID kallas för det underordnade värdet eller sub-värdet) som en del av informationen som omdirigeras till Tableau Server. Det här underordnade värdet är associerat med användarens användaridentitet i Tableau.

## Begränsa inloggningen till serveradministratörer för kommandoradsverktyg

Det går inte att logga in med hjälp av OpenID Connect via kommandoradsverktygen för Tableau Server (`tabcmd`, TSM och `tableau.com`). Om OpenID Connect har aktiverats för servern kräver dessa verktyg fortfarande inloggning med ett användarnamn och lösenord för Tableau Server.

Även om användarna vanligtvis autentiserar med OpenID Connect har alla användare ett användarnamn och lösenord för Tableau Server. Det betyder att användarna kan använda kommandoradsverktyg som `tabcmd`. Som en säkerhetsåtgärd kan du välja att _endast_ tillåta att serveradministratörer använder kommandoradsverktyg. Det gör du genom att använda `tsm configuration set` för att ange `wgserver.authentication.restricted` till `true`. När den här inställningen är `true` kan endast serveradministratörer logga in i Tableau Server med ett användarnamn och lösenord. Alla andra användare _måste_ logga in på servern med hjälp av ett alternativ för enkel inloggning som till exempel OpenID Connect. Resultatet av detta är att användare som inte är administratörer inte heller kan använda kommandoradsverktygen. Du kan ändra inställningen genom att köra följande TSM-kommandosekvens:

tsm configuration set -k wgserver.authentication.restricted -v true

tsm pending-changes apply