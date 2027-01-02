---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1994d398ebeed2eeb1f6dc29751b47095692d3c0315be41c04041eb2acac77df
title: Konfigurera Extern OAuth för Snowflake-anslutningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/snowflake_oauth.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/snowflake_oauth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7611594d00f9abe4e65749f3fbaf05f1af4fc9f7192c766605049cc6619029d
description: Configure external OAuth for Snowflake connections in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera Extern OAuth för Snowflake-anslutningar

När du ansluter till dina Snowflake-data kan du välja mellan tre olika autentiseringsalternativ.

**OAuth:** Du kan använda [OAuth](https://docs.snowflake.net/manuals/user-guide/oauth.html) för att aktivera federation från en identitetsprovider.

**Användarnamn och Lösenord för Okta:** Du kan bädda in identitetsproviderns inloggningsuppgifter i anslutningen (endast för Okta).

**Användarnamn och lösenord:** Inloggningsuppgifter för användare lagras i Snowflake.

Vanligtvis rekommenderas att du använder OAuth. Det här alternativet ger den bästa kombinationen av funktionalitet och säkerhet.

![En skärm för Snowflake-inloggning som ber om serverinformation.](/tableau/current/sv-se/pro/desktop/sv-se/Img/SnowflakeConnect1.png)

Med OAuth kan du göra följande:

- Använda enidentitetsprovider för att underlätta åtkomst.
- Konfigurera den för att tillhandahålla enkel inloggning.
- Införa flerfaktorsautentisering.

OAuth 2.0 är standardprotokollet inom branschen för auktorisering.

**Obs!** Var noga med att inte blanda ihop detta med Tableaus autentiseringsalternativ **SAML IdP** i anslutningsdialogrutan. Du bör ansluta med alternativet **Logga in med OAuth**.

När du använder OAuth är det viktigt att bibehålla åtkomst till innehåll som har publicerats till Tableau Server eller Tableau Cloud. När Tableau-innehåll ansluter live till Snowflake via OAuth måste ägare autentisera arbetsboksanslutningen på nytt varje gång åtkomsttoken upphör att gälla (som standard var 90:e dag).

Mer information om hur du anger upphörandedag för åtkomsttoken finns i [Configure Snowflake OAuth for Partner Applications](https://docs.snowflake.net/manuals/user-guide/oauth-partner.html#controlling-the-login-frequency) under Snowflake-hjälpen. Om du av affärsskäl måste förlänga den här perioden för att undvika fel på Tableau-innehållet kontaktar du [Snowflake-supporten](https://community.snowflake.com/s/article/How-To-Submit-a-Support-Case-in-Snowflake-Lodge) för att få hjälp. Om du inte uppdaterar innehållet manuellt innan tiden löper ut kan ett fel uppstå när Tableau-arbetsboken ska läsas in.

## Konfigurera OAuth mellan Snowflake och Tableau

När du skapar en anslutning mellan Tableau och Snowflake måste båda ha OAuth konfigurerat.

- **Tableau**: Tableau innehåller inloggningsuppgifter för Snowflake. Detta sker automatiskt när du använder Snowflake-kopplingen i Tableau Cloud och Tableau Desktop, liksom Tableau Server version 2023.3 och tidigare, så ingen ytterligare OAuth-konfiguration krävs. Mer information om konfiguration av Tableau Server i version 2024.2 och senare finns i [Konfigurera OAuth för Snowflake-kopplingar](https://help.tableau.com/current/server/sv-se/config_oauth_snowflake.htm) i Tableau-hjälpen.
- **Snowflake:**
    - För Tableau Cloud, Tableau Desktop och Tableau Server version 2023.3 och tidigare [konfigurerar du partnerintegrationer för Snowflake](https://docs.snowflake.net/manuals/user-guide/oauth-partner.html#configure-snowflake-oauth-for-partner-applications).
    - För Tableau Server version 2024.2 och senare måste du [konfigurera en anpassad klientintegration för Snowflake OAuth](https://docs.snowflake.com/en/user-guide/oauth-custom).
- För Tableau-version 2024.3 och senare kan du konfigurera en identitetsprovider från tredje part (extern OAuth) för Snowflake. Mer information finns i [Extern OAuth för Snowflake](https://help.tableau.com/current/pro/desktop/sv-se/snowflake_oauth_idp.htm).

**Obs!** Från och med Tableau Server version 2020.4 kan OAuth-anslutningen använda AWS PrivateLink eller Azure Private Link. Mer information finns i [Konfigurera OAuth för Snowflake-kopplingar](https://help.tableau.com/current/server/sv-se/config_oauth_snowflake.htm).

## Om att använda enkel inloggning med OAuth

Enkel inloggning ger ett ytterligare lager av säkerhet ovanpå OAuth-autentiseringen. En separat identitetsprovider som har konfigurerats för enkel inloggning hanterar autentiseringen av organisationens åtkomstaktivitet i program. Alla inloggningsbegäranden dirigeras till servern för enkel inloggning, som visar en inloggningsdialogruta och kontrollerar användarens inloggningsuppgifter mot en centraliserad databas.

> [!TIP]
> 
> **Tips:** Du kan använda sparade inloggningsuppgifter så att du inte uppmanas att ange ditt lösenord flera gånger. Mer information finns i [Hantera sparade inloggningsuppgifter för dataanslutningar](https://help.tableau.com/current/online/sv-se/manage_stored_credentials.htm).

## Konfigurera OAuth mellan Okta och Tableau

<table style="width: 100%; border: 0px;"><colgroup><col style="width: 415px;"><col></colgroup><tbody><tr><td><p>Snowflake använder Okta som förvald identitetsprovider, som tillhandahåller åtkomsttoken och autentiserar identiteter. Du måste konfigurera inställningar i Snowflake och Okta för OAuth och enkel inloggning.</p><p>I Okta ska Okta definieras som en OAuth-autentiseringsserver och identifiera Snowflake som en OAuth-resurs. Följ stegen i det här hjälpämnet för Snowflake: <a href="https://docs.snowflake.com/en/user-guide/admin-security-fed-auth-configure-idp.html" target="_blank">Configuring an identity provider (IdP) for Snowflake</a> (på engelska).</p></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/SnowflakeSSO.jpg" alt="Logga in i Snowflake med enkel inloggning."></td></tr></tbody></table>

## Om att använda flerfaktorsautentisering med OAuth

Flerfaktorsautentisering ger ytterligare ett lager av säkerhet. Den behöver minst två identifieringsmetoder för att användaren ska kunna öppna en resurs. Dessa metoder kan inkludera följande:

- Ett lösenord
- Ett token från en andra enhet
- Biometri (till exempel fingeravtrycks- eller ögonavläsning)
- Svar på en säkerhetsfråga

Du kan välja ställa in flerfaktorsautentisering med Okta eller en annan identitetsprovider för dina anslutningar mellan Tableau och Snowflake. Mer information om konfiguration av flerfaktorsautentisering med Okta finns i [Okta-hjälpen](https://help.okta.com/).

## Andra anslutningsalternativ

När du ansluter till Snowflake från Tableau Desktop har du två andra alternativ:

<table style="width: 100%; border: 0px;"><colgroup><col style="width: 415px;"><col></colgroup><tbody><tr><td><ul><li>Användarnamn och lösenord för Okta</li><li>Användarnamn och lösenord</li></ul></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/SnowflakeConnect1.png" alt="En skärm för Snowflake-inloggning som ber om serverinformation."></td></tr></tbody></table>

Alternativet Användarnamn och lösenord för Okta fungerar endast om Okta är identitetsprovider och om flerfaktorsautentisering har inaktiverats för användare i Okta. Alternativet Användarnamn och lösenord för Okta har stöd för enkel inloggning men inte för flerfaktorsautentisering. I det här fallet används en specifik användare vid publicering med inbäddade inloggningsuppgifter, men du kan inte använda ”inloggningsuppgifter för Viewer” per användare när du använder Okta SAML.

Om du väljer autentiseringsalternativet Användarnamn och lösenord för Okta måste du ange URL:en för Okta-instansen i textfältet SAML IdP. Den skickas till drivrutinen som autentiserare. Det finns andra alternativ för det här fältet, men när du använder autentiseringsalternativet Användarnamn och lösenord för Okta finns det endast stöd för överföring av värdet för identitetsproviderns URL. Mer information finns i Snowflake-dokumentationen om [federerad autentisering och enkel inloggning](https://docs.snowflake.com/en/user-guide/admin-security-fed-auth-overview "länk till Snowflake-dokumentation om federerad autentisering och enkel inloggning").

Tidigare har vissa kunder använt alternativet [Extern webbläsare](https://docs.snowflake.net/manuals/user-guide/admin-security-fed-auth-use.html#browser-based-sso) med SAML IdP som lösning för att använda enkel inloggning mellan Tableau Desktop och Snowflake. Lösningen fungerar inte för Tableau Server, Tableau Cloud eller Tableau Bridge. Vi rekommenderar att du använder OAuth-anslutningen i stället.

Alternativet **Användarnamn och lösenord** använder det lösenord som lagras av Snowflake. Det här alternativet kräver att användare autentiseras med sina inloggningsuppgifter varje gång de ansluter till Snowflake eller bäddar in inloggningsuppgifterna.

### Vanliga frågor

Varför fungerar inte mina publicerade Snowflake-dataextrakt efter ett tag?

Det kan bero på att ditt OAuth-åtkomsttoken har upphört att gälla. Du måste manuellt autentisera till datakällan igen för att uppdatera din token. Om du behöver förlänga livslängden för dessa token i framtiden kan du kontakta [Snowflake-supporten](https://community.snowflake.com/s/article/How-To-Submit-a-Support-Case-in-Snowflake-Lodge).

Hur väljer jag mellan alternativen ”Uppmana användare” och ”Bädda in inloggningsuppgifter” när jag publicerar en Snowflake-datakälla?

Om du vill att alla användare som öppnar datakällan ska använda sina egna inloggningsuppgifter när de ansluter till datakällan och tillhörande innehåll, använder du alternativet **Uppmana användare**. Du kan välja att bädda in inloggningsuppgifter så att alla som öppnar datakällan använder de specifika inloggningsuppgifterna. Den här metoden fungerar ungefär som ett ”tjänst-konto”.

**Hur använder jag den säkerhet på radnivå som har konfigurerats i Snowflake?**

När användare uppmanas att ange sina inloggningsuppgifter för att öppna Snowflake från Tableau mappas dessa inloggningsuppgifter till de privilegier de har i Snowflake-kontot.

### Se även

- [OAuth-anslutningar](https://help.tableau.com/current/server/sv-se/protected_auth.htm) – Läs mer om stöd för OAuth i Tableau.
- [OAuth (Snowflake-hjälpen)](https://docs.Snowflake.net/manuals/user-guide/oauth.html) – Lär mer om Snowflake med OAuth.
- [Summary of Security Features (Snowflake-hjälpen)](https://docs.Snowflake.net/manuals/user-guide/admin-security.html) – Hitta information om hur Snowflake stöder OAuth, enkel inloggning och andra säkerhetsfunktioner.
- [Hantera dina kontoinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm) – Läs om hur du skapar och återkallar personliga åtkomsttoken.