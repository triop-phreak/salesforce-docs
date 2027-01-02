---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8395c34094c41eab37ce62eaeac2605015a141131f35c435b0092b31acce2ab
title: De identiteitsprovider voor OpenID Connect configureren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8e0e9ed9c2b035864abdbf45b9ad2dc863fe1e76f87b5a3f6ac18da19794e4a
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De identiteitsprovider voor OpenID Connect configureren

Dit onderwerp biedt informatie over het configureren van een identiteitsprovider (IdP) om OpenID Connect (OIDC) te gebruiken met Tableau Cloud of Tableau Cloud Manager (TCM). Dit is één stap in een proces dat uit meerdere stappen bestaat. De volgende onderwerpen bieden informatie over het configureren en gebruiken van OIDC met Tableau.

1. Overzicht van [OpenID Connect](https://help.tableau.com/v0.0/online/nl-nl/openid_auth.htm)
2. De identiteitsprovider voor OpenID Connect configureren (u bevindt zich hier)
3. [Tableau Cloud of TCM configureren voor OpenID Connect](https://help.tableau.com/v0.0/online/nl-nl/openid_auth_server_config.htm)

Voordat u OpenID Connect kunt gebruiken met Tableau Cloud en TCM, moet u een account hebben bij een identiteitsprovider (IdP) en een project of toepassing bij de IdP. Wanneer u Tableau Cloud en TCM configureert, moet u de volgende informatie kunnen verstrekken:

- **Client-ID:** de ID die de IdP aan uw toepassing heeft toegewezen.
- **Clientgeheim:** een token dat door Tableau wordt gebruikt om de authenticiteit van het antwoord van de IdP te verifiëren. Deze waarde is geheim en moet veilig worden bewaard.
- **Configuratie-URL:** deze URL geeft de URL op van het detectiedocument voor de providerconfiguratie dat de metadata van de OpenID-provider bevat.

**Opmerking:** Voor het inschakelen van OIDC-verificatie voor TCM zijn aparte instellingen en app-integratie van Tableau Cloud vereist.

#### Omleiding-URL

Sommige IdP's hebben een omleiding-URL nodig voor Tableau Cloud-site of TCM-tenant.

#### Ondertekeningsalgoritme

Tableau Cloud ondersteunt RS256 (RSA met gebruik van SHA-256).