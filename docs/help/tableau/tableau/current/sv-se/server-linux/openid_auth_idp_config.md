---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b65b78f26da8cec10a2219c72dd38bc2c94e005862aa72d53ad2d7c76bc201d4
title: Konfigurera identitetsprovider för OpenID Connect
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91fa30b64ee32d70523a5f042b8b608b355083d87d9ef8c92a8c897c251b9b02
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera identitetsprovider för OpenID Connect

Det här avsnittet tillhandahåller information om hur du konfigurerar en identitetsprovider (IdP) som ska använda OpenID Connect (OIDC) med Tableau Server. Detta är ett steg i en flerstegsprocess. Följande ämnen innehåller information om hur du konfigurerar och använder OIDC med Tableau.

1. [OpenID Connect](https://help.tableau.com/current/server-linux/sv-se/openid_auth.htm) Översikt
2. Konfigurera identitetsprovider för OpenID Connect (du är här)
3. [Konfigurera Tableau Server för OpenID Connect](https://help.tableau.com/current/server-linux/sv-se/openid_auth_server_config.htm)
4. [Logga in i Tableau Server med hjälp av OpenID Connect](https://help.tableau.com/current/server-linux/sv-se/openid_auth_signing_in.htm)

Innan du kan börja använda OpenID Connect med Tableau Server måste du ha ett konto hos en identitetsprovider (IdP) och ett projekt eller program hos identitetsprovidern. När du konfigurerar Tableau Server måste du kunna tillhandahålla följande information:

- **Klient-ID:** Det här är den identifierare som providern har tilldelat till ditt program.
- **Klienthemlighet:** Det här är en token som används av Tableau att kontrollera äktheten på svaret från identitetsprovidern. Värdet är en hemlighet och måste skyddas.
- **Konfigurations-URL:** Det här är URL:en för förekomstdokumentet med leverantörskonfigurationen som innehåller metadata från OpenID-leverantören.

#### Omdirigerings-URL

Vissa identitetsprovidrar kräver en omdirigerings-URL för Tableau Server.

Du kan skapa URL:en för identitetsprovidern manuellt enligt följande syntax:

`<protocol>://<host>/vizportal/api/web/v1/auth/openIdLogin`

Till exempel `https://tableau.example.com/vizportal/api/web/v1/auth/openIdLogin`.

#### Signeringsalgoritm

Tableau Cloud har stöd för RS256 (RSA använder SHA-256).

#### Exempel på IdP-process

Följande procedur ger en översikt över de steg som du ska följa i förhållande till providern. I det här exemplet används Google som provider. Flödet kan dock variera mellan olika enskilda leverantörer, så detaljerna i stegen (och i vilken ordning de följer på varandra) kan variera beroende på provider.

1. Registrera dig på leverantörens utvecklarwebbplats och logga in. I fallet med Google kan du gå till Googles utvecklarkonsol på följande adress: [https://console.developers.google.com](https://console.developers.google.com)
2. Skapa ett nytt konto för ett projekt, ett program eller en förlitande part.
3. Skaffa ett OAuth 2.0-klient-ID och klienthemlighet genom att följa dessa steg på utvecklarinstrumentpanelen. Spara dessa värden till senare.
    
    **Obs!** Förvara klienthemligheten på ett säkert ställe.
4. Sök efter URL:en för den slutpunkt som identitetsprovidern använder för OpenID Connect-identifiering på utvecklarwebbplatsen. Google använder exempelvis URL:en [https://accounts.google.com/.well-known/openid-configuration](https://accounts.google.com/.well-known/openid-configuration). Spara den här URL:en till senare.
    
    Om din identitetsprovider har försett dig med ett statiskt identifieringsdokument kan du istället kopiera filen till en lokal katalog på Tableau-servern till senare.