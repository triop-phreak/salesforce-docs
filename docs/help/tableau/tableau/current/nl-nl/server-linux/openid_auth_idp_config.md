---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c4ba506bbcc385b23fb5012ca4ad4ac1cc25e6bc0750bdb210765af7203b6e8
title: De identiteitsprovider voor OpenID Connect configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b34433d60c4e47575942c1d47aecd833916209b305eeff8080a48067e13bb04e
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De identiteitsprovider voor OpenID Connect configureren

Dit onderwerp biedt informatie over het configureren van een identiteitsprovider (IdP) om OpenID Connect (OIDC) te gebruiken met Tableau Server. Dit is één stap in een proces dat uit meerdere stappen bestaat. De volgende onderwerpen bieden informatie over het configureren en gebruiken van OIDC met Tableau.

1. Overzicht van [OpenID Connect](https://help.tableau.com/current/server-linux/nl-nl/openid_auth.htm)
2. De identiteitsprovider voor OpenID Connect configureren (u bevindt zich hier)
3. [Tableau Server configureren voor OpenID Connect](https://help.tableau.com/current/server-linux/nl-nl/openid_auth_server_config.htm)
4. [Aanmelden bij Tableau Server met OpenID Connect](https://help.tableau.com/current/server-linux/nl-nl/openid_auth_signing_in.htm)

Voordat u OpenID Connect kunt gebruiken met Tableau Server, moet u een account hebben bij een identiteitsprovider (IdP) en een project of toepassing bij de IdP. Wanneer u Tableau Server configureert, moet u de volgende informatie kunnen verstrekken:

- **Client-ID:** de ID die de IdP aan uw toepassing heeft toegewezen.
- **Clientgeheim:** een token dat door Tableau wordt gebruikt om de authenticiteit van het antwoord van de IdP te verifiëren. Deze waarde is geheim en moet veilig worden bewaard.
- **Configuratie-URL:** deze URL geeft de URL op van het detectiedocument voor de providerconfiguratie dat de metadata van de OpenID-provider bevat.

#### Omleiding-URL

Sommige IdP's hebben een omleiding-URL nodig voor uw Tableau-server.

U kunt uw URL voor de IdP handmatig samenstellen met behulp van de volgende syntaxis:

`<protocol>://<host>/vizportal/api/web/v1/auth/openIdLogin`

Bijvoorbeeld `https://tableau.example.com/vizportal/api/web/v1/auth/openIdLogin`.

#### Ondertekeningsalgoritme

Tableau Cloud ondersteunt RS256 (RSA met gebruik van SHA-256).

#### Voorbeeld van IdP-proces

De volgende procedure geeft een overzicht van de stappen die u bij de provider moet volgen. Als voorbeeld bespreekt de procedure het gebruik van Google als provider. Elke provider heeft echter een iets andere werkwijze, dus de details van de stappen (en de volgorde ervan) kunnen per provider verschillen.

1. Registreer u op de ontwikkelaarssite van de provider en meld u aan. Voor Google kunt u bijvoorbeeld naar de Developers Console gaan via deze URL: [https://console.developers.google.com](https://console.developers.google.com)
2. Maak een nieuw project, een nieuwe toepassing of een account voor een vertrouwende partij.
3. Volg in het ontwikkelaarsdashboard de stappen voor het verkrijgen van een OAuth 2.0-client-ID en clientgeheim. Noteer deze waarden voor later.
    
    **Opmerking:** Bewaar het clientgeheim op een veilige plaats.
4. Zoek op de ontwikkelaarssite de URL van het eindpunt dat de IdP gebruikt voor OpenID Connect-detectie. Google gebruikt bijvoorbeeld de URL [https://accounts.google.com/.well-known/openid-configuration](https://accounts.google.com/.well-known/openid-configuration). Noteer deze URL voor later.
    
    Als uw IdP u een statisch detectiedocument heeft verstrekt, kopieert u dat bestand naar een lokale map op de Tableau Server voor later.