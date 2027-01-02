---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a166b6675d63bab58b1cd6bd31a5b1915aaf844bd49cb67a89f135dba2cc80cb
title: Personliga åtkomsttoken
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/security_personal_access_tokens.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/security_personal_access_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6320ca6d604c6907e221526e0618008201f5d746068a9afccd3d7a2b091e1147
description: Understand and manage personal access tokens (PATs) for Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Personliga åtkomsttoken

Med personliga åtkomsttoken kan du och dina Tableau Server\-användare skapa långlivade autentiseringstoken. Personliga åtkomsttoken gör det möjligt för dig och dina användare att logga in på Tableau REST API utan att kräva hårdkodade autentiseringsuppgifter (användarnamn och lösenord) eller interaktiv inloggning. Mer information om användning av personliga åtkomsttoken med Tableau REST API finns i [Logga in och ut (autentisering)](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm) i hjälpen för Tableau REST API.

Vi rekommenderar att du skapar personliga åtkomsttoken för automatiserade skript och uppgifter som skapas med Tableau REST API:

- **Förbättra säkerheten:** Personliga åtkomsttokens minskar riskerna om inloggningsuppgifterna skulle äventyras. Du kan minska den utsträckning i vilken inloggningsuppgifterna äventyras genom att använda en personlig åtkomsttoken för automatiserade uppgifter, om Tableau Server använder Active Directory eller LDAP som identitetsregister. Om en token äventyras eller används för automatisering som misslyckas eller utgör en risk, kan du helt enkelt återkalla den. Du behöver inte rotera eller återkalla användarens autentiseringsuppgifter.
- **Granska och spåra**: Som administratör kan du granska Tableau Server-loggar för att spåra när en token används, vilka sessioner som har skapats från denna token och vilka åtgärder som har utförts i dessa sessioner. Du kan också avgöra om en session och relaterade uppgifter har utförts från en session som genererats från en token eller från en interaktiv inloggning.
- **Hantera automatisering**: En token kan skapas för varje skript eller uppgift som körs. På så sätt kan du lagra och granska automatiseringsuppgifter för hela organisationen. Användning av token och sedan lösenordsåterställningar eller metadataändringar (användarnamn, e-post osv.) på användarkonton kommer dessutom inte att komma i vägen för automatisering som när autentiseringsuppgifterna är hårdkodade i skripten.

**Obs!** 

- Om du vill använda personliga åtkomsttoken med tabcmd installerar du den kompatibla versionen av tabcmd från [https://tableau.github.io/tabcmd/](https://tableau.github.io/tabcmd/).
- Personliga åtkomsttoken används inte för generisk klientåtkomst till Tableau Server webbgränssnitt eller TSM.
- Det är bara i Tableau Cloud som det går att konfigurera utgångsdatum för personliga åtkomsttoken samt inaktivera eller begränsa användarnas möjlighet att skapa personliga åtkomsttoken i gränssnittet.
- Personliga åtkomsttoken återkallas automatiskt när en [användares autentiseringsmetod](https://help.tableau.com/current/server-linux/sv-se/users_set_auth_type.htm) ändras.

## Förstå personliga åtkomsttoken

När en personlig åtkomsttoken skapas får den ett hash-värde och lagras sedan på lagringsplatsen. Efter att en personlig åtkomsttoken har fått ett hash-värde och lagrats visas dess hemlighet en gång för användaren och när användaren stängt dialogrutan är den inte längre tillgänglig. Därför bör du som användare kopiera denna personliga åtkomsttoken till en säker plats och hantera den på samma sätt som du hanterar dina lösenord. När den personliga åtkomsttoken används under körningstid jämför Tableau Server användarens personliga åtkomsttoken med det hash-värde som har sparats på lagringsplatsen. Om de stämmer överens startas en autentiserad session.

I samband med auktorisering har en Tableau Server\-session som är autentiserad med en personlig åtkomsttoken samma åtkomst och privilegier som ägaren av den personliga åtkomsttoken.

**Obs!** Användare kan inte begära samtidiga Tableau Server\-sessioner med en personlig åtkomsttoken. Om du loggar in igen med samma personliga åtkomsttoken avslutas den föregående sessionen och ett autentiseringsfel uppstår, oavsett om den finns på samma plats eller en annan plats.

## Impersonering av serveradministratören

Från och med version 2021.1 kan du aktivera impersonering av personliga åtkomsttoken i Tableau Server. I det här scenariot kan personliga åtkomsttoken som har skapats av serveradministratörer användas för [impersonering av användare](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm#impersonating_a_user) när du använder Tableau REST API. Impersonering är användbart i scenarier där du bäddar in slutanvändarspecifikt Tableau-innehåll i programmet. Personliga åtkomsttoken för impersonering låter dig dessutom bygga program som ställer frågor som en viss användare, och hämtar innehåll som användaren är behörig för inom Tableau Server, utan att hårdkoda några inloggningsuppgifter.

Mer information finns i [Impersonering av användare](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm#impersonating_a_user) i Tableau REST API-hjälpen.

### Aktivera Tableau Server för att godkänna personliga åtkomsttokens vid inloggningsbegäran med impersonering

Som standard tillåter Tableau Server inte impersonering för platsadministratörens personliga åtkomsttoken. Du måste aktivera inställningen för hela servern genom att köra följande kommandon.

`tsm authentication pat-impersonation enable [global options]`

`tsm pending-changes apply`

**Viktigt**: Efter att du har kört dessa kommandon kan alla personliga åtkomsttoken som skapats av serveradministratörer (inklusive befintliga personliga åtkomsttoken) användas för impersonering. För att återkalla alla befintliga personliga åtkomsttoken för platsadministratörer på en gång kan du skriva in URI `DELETE /api/{api-version}/auth/serverAdminAccessTokens`. Mer information finns i [Impersonering av användare](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm#impersonating_a_user) i Tableau REST API-hjälpen.

## Skapa personliga åtkomsttokens

Användarna måste skapa sina egna personliga åtkomsttoken. Administratörer kan inte skapa personliga åtkomsttoken till användare.

Användare med konton på Tableau Server kan skapa, hantera och återkalla personliga åtkomsttoken på sidan Mina kontoinställningar. Mer information finns i [Hantera dina kontoinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm) i Tableau användarhjälp.

**Obs!** En användare kan ha upp till 10 personliga åtkomsttoken.

## Ändra personliga åtkomsttokens giltighetstid

Personliga åtkomsttoken lupphör att gälla om de inte används efter 15 dagar i följd. Giltighetstiden för en personliga åtkomsttoken är 1 år om de används oftare än var 15:e dag. Efter ett år måste nya personliga åtkomsttoken skapas. Personliga åtkomsttoken som gått ut visas inte på sidan Mina kontoinställningar.

Du kan ändra giltighetstiden för en personliga åtkomsttoken med alternativet [refresh\_token.absolute\_expiry\_in\_seconds](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#refresh) och kommandot `tsm configuration set`.

## Återkalla en personlig åtkomsttoken

Som administratör kan du även återkalla en användares personliga åtkomsttoken. En användare kan också återkalla sina egna personliga åtkomsttoken på sidan Mina kontoinställningar med hjälp av stegen som beskrivs i ämnet [Hantera ditt konto](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm#pat) i användarhjälpen för Tableau.

1. Logga in på Tableau Server som en server- eller platsadministratör.
2. Leta reda på användaren vars personliga åtkomsttoken du vill återkalla. Läs mer om hur du navigerar på serveradministrationssidor och hittar användare i [Visa, hantera eller ta bort användare](https://help.tableau.com/current/server-linux/sv-se/users_view.htm).
3. Klicka på användarens namn för att öppna deras profilsida.
4. På användarens profilsida klickar du på fliken Inställningar.
5. I avsnittet Personliga åtkomsttoken identifierar du den personliga åtkomsttoken som du vill återkalla och klickar sedan på Återkalla.
6. Klicka på Ta bort i dialogrutan.

## Spåra och övervaka användningen av personliga åtkomsttoken

Alla åtgärder relaterade till personlig åtkomsttoken loggas i tjänsten [Programserver för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_process_application-server.htm) (vizportal). Filtrera loggposter som innehåller strängen `RefreshTokenService` för att hitta aktiviteter relaterade aktiviteter till den personliga åtkomsttoken.

En personlig åtkomsttoken lagras i detta format: `Token Guid: <TokenID(Guid)>`, där TokenID är en base64-kodad sträng. Det hemlig värdet inkluderas inte i loggarna.

Till exempel:

`Token Guid: 49P+CxmARY6A2GHxyvHHAA== (e3d3fe0b-1980-458e-80d8-61f1caf1c700)`.

Följande är ett exempel på fragment av två loggposter. Den första posten visar hur en användare mappas till en personlig åtkomsttoken. Den andra posten visar en uppdateringshändelse för samma personliga åtkomsttoken:

RefreshTokenService - Issued refresh token to the following user: jsmith. Token Guid: 49P+CxmARY6A2GHxyvHHAA== (e3d3fe0b-1980-458e-80d8-61f1caf1c700)
RefreshTokenService - Redeemed refresh token. Token Guid: 49P+CxmARY6A2GHxyvHHAA== (e3d3fe0b-1980-458e-80d8-61f1caf1c700)

Filtrera loggposter som innehåller strängen `OAuthController` för att hitta nyckelåtgärder.