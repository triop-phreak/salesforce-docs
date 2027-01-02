---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 198fecde41c3e856b9db172c0ce8cddd14cbc83b53d8c0cae36b3a0966f4af3a
title: Aanmelden bij Tableau Server met OpenID Connect
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/openid_auth_signing_in.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/openid_auth_signing_in.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85bd4c611e53d7bf7268c58a486c0a4c619b42d34c4d835ed64b0e4d6654f0a1
description: Understand how users sign in to Tableau Server using OpenID Connect.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aanmelden bij Tableau Server met OpenID Connect

Dit onderwerp biedt informatie over het aanmelden bij Tableau Server met behulp van OpenID Connect. De volgende onderwerpen bieden informatie over het configureren en gebruiken van OpenID Connect met Tableau Server.

- [OpenID Connect](https://help.tableau.com/v0.0/server/nl-nl/openid_auth.htm)
- [De identiteitsprovider voor OpenID Connect configureren](https://help.tableau.com/v0.0/server/nl-nl/openid_auth_idp_config.htm)
- [Tableau Server configureren voor OpenID Connect](https://help.tableau.com/v0.0/server/nl-nl/openid_auth_server_config.htm)
- Aanmelden bij Tableau Server met OpenID Connect (dit onderwerp)

## Aanmelden met OpenID Connect

Nadat Tableau Server is geconfigureerd voor het gebruik van OpenID Connect, worden gebruikers die toegang hebben tot de server en nog niet zijn aangemeld, omgeleid naar de IdP-site, waar ze worden gevraagd zich aan te melden. Dat doen ze door de referenties voor de IdP in te voeren. Vaak wordt de gebruiker ook gevraagd om de IdP toestemming te geven om informatie te delen met Tableau Server, zoals in het volgende voorbeeld:

![Google-formulier om toegang toe te staan of te weigeren.](/tableau/next/nl-nl/server/nl-nl/Img/Google-grant-access-db.png)

Wanneer een gebruiker zich aanmeldt via OpenID Connect, verstuurt de IdP een unieke gebruikers-ID (in OpenID de subwaarde genoemd) als onderdeel van de informatie die wordt doorgestuurd naar Tableau Server. Deze subwaarde is gekoppeld aan de Tableau-gebruikersidentiteit van de gebruiker.

## Aanmelding voor opdrachtregelhulpprogramma's beperken tot serverbeheerders

Opdrachtregelhulpprogramma's voor het werken met Tableau Server (`tabcmd`, TSM en `tableau.com`) bieden geen ondersteuning voor aanmelding via OpenID Connect. Ook als OpenID Connect is ingeschakeld voor de server, vereisen deze hulpprogramma's dat gebruikers zich aanmelden met een Tableau Server-gebruikersnaam en -wachtwoord.

Zelfs als gebruikers zich normaal gesproken verifiëren via OpenID Connect, heeft elke gebruiker een gebruikersnaam en wachtwoord voor Tableau Server. Dit betekent dat gebruikers opdrachtregelhulpprogramma's als `tabcmd` kunnen gebruiken. Uit veiligheidsoverwegingen kunt u ervoor zorgen dat _alleen_ serverbeheerders opdrachtregelhulpprogramma's kunnen gebruiken. Gebruik `tsm configuration set` om `wgserver.authentication.restricted` in te stellen op `true` om dat te doen. Wanneer deze instelling is ingesteld op `true`, kunnen alleen serverbeheerders zich aanmelden bij Tableau Server met een gebruikersnaam en wachtwoord. Alle andere gebruikers _moeten_ zich aanmelden bij de server met behulp van een optie voor eenmalige aanmelding (SSO) zoals OpenID Connect. Het gevolg is dat gebruikers die geen beheerder zijn dus geen opdrachtregelhulpprogramma's kunnen gebruiken. Voer de volgende TSM-opdrachten uit om deze wijziging aan te brengen:

tsm configuration set -k wgserver.authentication.restricted -v true

tsm pending-changes apply