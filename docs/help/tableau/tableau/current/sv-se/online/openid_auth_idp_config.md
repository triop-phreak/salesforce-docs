---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44feef70d5a9fbb80ccf7e711002b786bee401fce793043e588b1db676eb125c
title: Konfigurera identitetsprovider för OpenID Connect
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/online/sv-se/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fac3d0060d8e95ad217dadbc08666503d1c77cf680202d675d35bfd5a51df15
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera identitetsprovider för OpenID Connect

Det här avsnittet tillhandahåller information om hur du konfigurerar en identitetsprovider (IdP) som ska använda OpenID Connect (OIDC) med Tableau Cloud eller Tableau Cloud Manager (TCM). Detta är ett steg i en flerstegsprocess. Följande ämnen innehåller information om hur du konfigurerar och använder OIDC med Tableau.

1. [OpenID Connect](https://help.tableau.com/current/online/sv-se/openid_auth.htm) Översikt
2. Konfigurera identitetsprovider för OpenID Connect (du är här)
3. [Konfigurera Tableau Cloud och TCM för OpenID Connect](https://help.tableau.com/current/online/sv-se/openid_auth_server_config.htm)

Innan du kan börja använda OpenID Connect med Tableau Cloud och TCM måste du ha ett konto hos en identitetsprovider (IdP) och ett projekt eller program hos identitetsprovidern. När du konfigurerar Tableau Cloud och TCM måste du kunna tillhandahålla följande information:

- **Klient-ID:** Det här är den identifierare som providern har tilldelat till ditt program.
- **Klienthemlighet:** Det här är en token som används av Tableau att kontrollera äktheten på svaret från identitetsprovidern. Värdet är en hemlighet och måste skyddas.
- **Konfigurations-URL:** Det här är URL:en för förekomstdokumentet med leverantörskonfigurationen som innehåller metadata från OpenID-leverantören.

**Obs!** Aktivering av OIDC-autentisering för TCM kräver separat konfiguration och appintegrering från Tableau Cloud.

#### Omdirigerings-URL

Vissa identitetsprovidrar kräver en omdirigerings-URL för Tableau Cloud-platsen eller TCM-klienten.

#### Signeringsalgoritm

Tableau Cloud har stöd för RS256 (RSA använder SHA-256).