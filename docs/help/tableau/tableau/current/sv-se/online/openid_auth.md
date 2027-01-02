---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ab1c729b574432ce8e795fad257bcf01afcc18c44aa6e80c0cb4982836a9cf9
title: OpenID Connect
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/openid_auth.md
canonical_url: https://help.tableau.com/current/online/sv-se/openid_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 783395c6600625bef2ba3c4ff438ad43ca0460dbbcdc22e7b53536ce5850eab2
description: Understand how Tableau Cloud supports OpenID Connect (OIDC) for single sign-on (SSO).
---
[Hoppa till huvudinnehåll](#main-content)

# OpenID Connect

Du kan konfigurera Tableau Cloud eller Tableau Cloud Manager (TCM) så att OpenID Connect (OIDC) för enkel inloggning (SSO) stöds. OIDC är ett standardautentiseringsprotokoll med vilket användare kan logga in hos en identitetsprovider som Google eller Salesforce. När de har loggat in hos sin identitetsprovider loggas de automatiskt in på Tableau Cloud eller TCM.

OIDC konfigureras i flera steg. Ämnena i det här avsnittet ger allmän information om hur du använder Tableau Cloud eller TCM med OIDC och innehåller steg för hur du konfigurerar identitetsprovidern och Tableau Cloud eller TCM.

**Obs!** Separat konfiguration och appintegrering krävs för att aktivera OIDC-autentisering för Tableau Cloud och TCM.

Mer information om hur du konfigurerar OIDC med hjälp av Tableau REST API finns i [OpenID Connect Methods](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_openid_connect.htm) (på engelska) i Tableau REST API-hjälpen. **Obs!** Gäller enbart Tableau Cloud.

## Autentiseringsöversikt

I det här avsnittet beskrivs OpenID Connect-autentisering (OIDC) med Tableau Cloud eller TCM.

![](/tableau/current/sv-se/online/sv-se/Img/openid_auth_overview_cloud.png)

1\. En användare försöker logga in på Tableau Cloud eller TCM från en klientdator.

2\. Tableau Cloud omdirigerar autentiseringsbegäran till identitetsproviderns gateway.

3\. Användaren uppmanas att ange inloggningsuppgifter och autentiseras hos identitetsprovidern. Identitetsprovidern svarar med en omdirigerings-URL tillbaka till Tableau Cloud eller TCM. Omdirigeringsadressen innehåller en auktoriseringskod för användaren.

4\. Klienten omdirigeras till Tableau Cloud eller TCM och presenterar auktoriseringskoden.

5\. Tableau Cloud eller TCM presenterar klientens behörighetskod för identitetsprovidern tillsammans med sina egna klientinloggningsuppgifter. Tableau Cloud eller TCM är också klient hos identitetsprovidern. Detta steg är avsett att förhindra förfalskning (spoofing) eller man-in-the-middle-attacker.

6\. Identitetsprovidern returnerar en åtkomsttoken och en ID-token till Tableau Cloud eller TCM.

- JSON Web Token-validering (JWT): Som standard utför Tableau en validering av IdP JWT. Under identifieringen hämtar Tableau de offentliga nycklar som specificeras av `jwks_uri` i IdP-identifieringsdokumentet för konfigurering. Tableau validerar ID-tokens utgångsdatum och verifierar sedan JSON-webbsignaturen (JWS), utfärdaren (IdP) och klient-ID:t. Du kan läsa mer om JWT-processen i OIDC-dokumentationen, [10\. Signaturer och kryptering](http://openid.net/specs/openid-connect-core-1_0.html#SigEnc), och IETF:s föreslagna standard, [JSON Web Token](https://tools.ietf.org/html/rfc7519). Vi rekommenderar att du lämnar JWT-valideringen aktiverad, om din Idp stöder det.
- ID-token är en uppsättning attributnyckelpar för användaren. Nyckelparen kallas _anspråk_. Här är ett exempel på IdP-anspråk för en användare:
    
    "sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5"
    "email"                   : "alice@example.com",
    "email\_verified"          : true,
    "name"                    : "Alice Adams",
    "given\_name"              : "Alice",
    "family\_name"             : "Adams"

7\. Tableau Cloud eller TCM identifierar användaren från IdP-anspråken och slutför autentiseringsbegäran från steg 1. Tableau Cloud kan konfigureras för att använda olika anspråk för denna process. Läs mer i [Krav](https://help.tableau.com/current/online/sv-se/openid_auth_server_config.htm#requirements).

8\. Tableau Cloud eller TCM auktoriserar användaren.

## Så här fungerar Tableau med OpenID Connect

OpenID Connect (OIDC) är ett flexibelt protokoll som stöder många alternativ för den information som utbyts mellan en tjänsteleverantör (i detta fall Tableau Cloud eller TCM) och en identitetsprovider. Följande lista innehåller information om implementeringen av OIDC i Tableau Cloud och TCM. Den här information kan hjälpa dig att förstå vilken sorts information som Tableau Cloud eller TCM skickar och förväntar sig samt hur du konfigurerar en identitetsprovider.

- Tableau Cloud och TCM har bara stöd för det OpenID-auktoriseringskodflöde som beskrivs i den [slutliga specifikationen för OpenID Connect](http://openid.net/specs/openid-connect-core-1_0.html) i dokumentationen för OpenID Connect.
- Tableau Cloud och TCM använder identifiering eller en provider-URL för att hämta IdP-metadata.
- Tableau Cloud och TCM har stöd för klientautentiseringsmetoderna `client_secret_basic` (standard) och `client_secret_post` och andra parametrar angivna i OpenID Connect-specifikationen. Dessa kan bara konfigureras med hjälp av Tableau REST API.

## Dynamiskt gruppmedlemskap i OIDC-anspråk

**Obs!** Gäller enbart Tableau Cloud.

Från och med juni 2024 kan du dynamiskt styra gruppmedlemskap genom anpassade anspråk som ingår i JSON-webbtoken (JWT) som skickas av identitetsprovidern, förutsatt att OIDC-autentisering är konfigurerad och funktionsinställningen är aktiverad.

När den är konfigurerad skickar identitetsprovidern OIDC-kontrollen som innehåller två anpassade gruppmedlemskapsanspråk under användarautentiseringen: grupp (`https://tableau.com/groups`) och gruppnamn (till exempel ”Group1” och ”Group2”) att kontrollera användarens åtkomst till. Tableau validerar kontrollen och möjliggör sedan åtkomst till grupperna och innehållet vars behörigheter är beroende av dessa grupper.

Mer information finns i [Dynamiskt gruppmedlemskap med intyg](https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm#assertions).

**Exempel på JSON-webbtoken**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"https://tableau.com/groups": \["Group1", "Group2"\]

## Användarattribut i OIDC-anspråk

**Obs!** Gäller enbart Tableau Cloud.

Från och med oktober 2025 (Tableau 2025.3) kan du, när alternativet är konfigurerat och kapacitetsinställningen är aktiverad, skicka användarattributanspråk i den JSON-webbtoken (JWT) som identitetsprovidern skickar till Tableau Cloud vid inloggning. Du kan använda de här användarattributen tillsammans med Tableaus funktioner för användarattribut `(USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) för dynamisk styrning och anpassning av innehåll. Tableau validerar anspråken och tilldelar sedan åtkomst till innehållet.

Mer information finns i [Anpassa och styra dataåtkomst med hjälp av användarattribut](https://help.tableau.com/current/online/sv-se/openid_auth_server_config.htm#user_attributes).

**Exempel på JSON-webbtoken**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"region"                 : \["South", "South West"\]

## Andra artiklar i det här avsnittet