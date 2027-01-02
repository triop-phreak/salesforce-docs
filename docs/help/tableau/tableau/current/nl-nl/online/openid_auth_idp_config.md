---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6eeeb53cfe0c896a0660c80673c4d4d1ec48b0f4dc34caf1b32ad7701a92de3d
title: De identiteitsprovider voor OpenID Connect configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/online/nl-nl/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6ea13348d90a5de14ec837b260e9ab43886783170450098656cd67496d076ff
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De identiteitsprovider voor OpenID Connect configureren

Dit onderwerp biedt informatie over het configureren van een identiteitsprovider (IdP) om OpenID Connect (OIDC) te gebruiken met Tableau Cloud of Tableau Cloud Manager (TCM). Dit is één stap in een proces dat uit meerdere stappen bestaat. De volgende onderwerpen bieden informatie over het configureren en gebruiken van OIDC met Tableau.

1. Overzicht van [OpenID Connect](https://help.tableau.com/current/online/nl-nl/openid_auth.htm)
2. De identiteitsprovider voor OpenID Connect configureren (u bevindt zich hier)
3. [Tableau Cloud of TCM configureren voor OpenID Connect](https://help.tableau.com/current/online/nl-nl/openid_auth_server_config.htm)

Voordat u OpenID Connect kunt gebruiken met Tableau Cloud en TCM, moet u een account hebben bij een identiteitsprovider (IdP) en een project of toepassing bij de IdP. Wanneer u Tableau Cloud en TCM configureert, moet u de volgende informatie kunnen verstrekken:

- **Client-ID:** de ID die de IdP aan uw toepassing heeft toegewezen.
- **Clientgeheim:** een token dat door Tableau wordt gebruikt om de authenticiteit van het antwoord van de IdP te verifiëren. Deze waarde is geheim en moet veilig worden bewaard.
- **Configuratie-URL:** deze URL geeft de URL op van het detectiedocument voor de providerconfiguratie dat de metadata van de OpenID-provider bevat.

**Opmerking:** Voor het inschakelen van OIDC-verificatie voor TCM zijn aparte instellingen en app-integratie van Tableau Cloud vereist.

#### Omleiding-URL

Sommige IdP's hebben een omleiding-URL nodig voor Tableau Cloud-site of TCM-tenant.

#### Ondertekeningsalgoritme

Tableau Cloud ondersteunt RS256 (RSA met gebruik van SHA-256).