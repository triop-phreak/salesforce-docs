---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3279584c0c2826a4f40bbbb1a96ce61dbad9e4623e6d76ff0f37a76941e572a6
title: Logga in i Tableau Server med hjälp av OpenID Connect
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/openid_auth_signing_in.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/openid_auth_signing_in.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcb2cb50a84c68a17de617186674a573df799e987f9505601a39ea60cceed4f0
description: Understand how users sign in to Tableau Server using OpenID Connect.
---
[Hoppa till huvudinnehåll](#main-content)

# Logga in i Tableau Server med hjälp av OpenID Connect

Det här avsnittet innehåller information om hur du loggar in i Tableau Server med hjälp av OpenID Connect. Följande avsnitt innehåller information om hur du konfigurerar och använder OpenID Connect med Tableau Server.

- [OpenID Connect](https://help.tableau.com/v0.0/server/sv-se/openid_auth.htm)
- [Konfigurera identitetsprovider för OpenID Connect](https://help.tableau.com/v0.0/server/sv-se/openid_auth_idp_config.htm)
- [Konfigurera Tableau Server för OpenID Connect](https://help.tableau.com/v0.0/server/sv-se/openid_auth_server_config.htm)
- Logga in i Tableau Server med hjälp av OpenID Connect (du är här)

## Logga in med hjälp av OpenID Connect

När Tableau Server har konfigurerats att använda OpenID Connect omdirigeras användare som har åtkomst till servern och som inte redan är inloggade till IdP-platsen, där de uppmanas att logga in. Användarna anger sina IdP-inloggningsuppgifter. Ofta uppmanas användaren också att auktorisera IdP:n för att kunna dela information med Tableau Server, som i följande exempel:

![Ett Google-formulär för att tillåta eller neka åtkomst.](/tableau/next/sv-se/server/sv-se/Img/Google-grant-access-db.png)

När en användare loggar in med hjälp av OpenID Connect skickar IdP:n en unik användaridentifierare (som i OpenID kallas för det underordnade värdet eller sub-värdet) som en del av informationen som omdirigeras till Tableau Server. Det här underordnade värdet är associerat med användarens användaridentitet i Tableau.

## Begränsa inloggningen till serveradministratörer för kommandoradsverktyg

Det går inte att logga in med hjälp av OpenID Connect via kommandoradsverktygen för Tableau Server (`tabcmd`, TSM och `tableau.com`). Om OpenID Connect har aktiverats för servern kräver dessa verktyg fortfarande inloggning med ett användarnamn och lösenord för Tableau Server.

Även om användarna vanligtvis autentiserar med OpenID Connect har alla användare ett användarnamn och lösenord för Tableau Server. Det betyder att användarna kan använda kommandoradsverktyg som `tabcmd`. Som en säkerhetsåtgärd kan du välja att _endast_ tillåta att serveradministratörer använder kommandoradsverktyg. Det gör du genom att använda `tsm configuration set` för att ange `wgserver.authentication.restricted` till `true`. När den här inställningen är `true` kan endast serveradministratörer logga in i Tableau Server med ett användarnamn och lösenord. Alla andra användare _måste_ logga in på servern med hjälp av ett alternativ för enkel inloggning som till exempel OpenID Connect. Resultatet av detta är att användare som inte är administratörer inte heller kan använda kommandoradsverktygen. Du kan ändra inställningen genom att köra följande TSM-kommandosekvens:

tsm configuration set -k wgserver.authentication.restricted -v true

tsm pending-changes apply