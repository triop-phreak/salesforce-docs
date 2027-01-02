---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c3a6ad2fbfb52e6957220827076538e95cde6dc59befea66f5d97090f91ba10
title: Personliga åtkomsttoken för Tableau Cloud Manager
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cloud_manager_personal_access_tokens.md
canonical_url: https://help.tableau.com/current/online/sv-se/cloud_manager_personal_access_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a80545e99e166f93eff652f2f6cd2c53211a8ad29a923e143daf5f9746ad0a2
description: Create and revoke personal access tokens to authenticate to the Tableau Cloud Manager REST API.
---
[Hoppa till huvudinnehåll](#main-content)

# Personliga åtkomsttoken för Tableau Cloud Manager

Personliga åtkomsttoken gör det möjligt att skapa långvariga autentiseringstoken. Med en personlig åtkomsttoken kan du logga in på Tableau Cloud Manager (TCM) REST API utan hårdkodade inloggningsuppgifter (användarnamn och lösenord) eller interaktiv inloggning. Mer information finns i [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/sv-se/index.html).

> [!WARNING]
> 
> **Viktigt:** Du kan inte använda personliga åtkomsttoken i TCM för att logga in på Tableau REST API. För att autentiseringen i Tableau REST API måste du använda personliga åtkomsttoken som genererats i Tableau Cloud. Mer information om hur du använder personliga åtkomsttoken med Tableau Cloud finns i [Personliga åtkomsttoken](https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm).

Vi rekommenderar att du skapar personliga åtkomsttoken för automatiserade skript och uppgifter som skapas med Tableau Cloud Manager REST API:

- **Förbättra säkerheten:** Personliga åtkomsttoken minskar riskerna om inloggningsuppgifterna skulle äventyras. Du kan minska risken för att inloggningsuppgifterna äventyras genom att använda en personlig åtkomsttoken för automatiserade uppgifter i stället för att använda användarnamn och lösenord. Om en personlig åtkomsttoken äventyras eller används för en automatisering som misslyckas eller utgör en risk kan du återkalla den i stället för att rotera den eller återkalla användarens inloggningsuppgifter.
- **Hantera automatisering**: En personlig åtkomsttoken kan skapas för varje skript eller uppgift som körs. På så sätt kan du lagra och granska automatiseringsuppgifter för hela organisationen. En annan fördel med att använda personliga åtkomsttoken är att lösenordsåterställningar eller metadataändringar (användarnamn, e-post osv.) för användarkonton inte påverkar automatiseringen på samma sätt som när inloggningsuppgifterna är hårdkodade i skripten.

Obs!

- Personliga åtkomsttoken krävs för att göra en Tableau Cloud Manager REST API-inloggningsbegäran i Tableau Cloud Manager (TCM) med flerfaktorsautentisering aktiverad med Tableau-autentisering.
- Personliga åtkomsttoken används inte för generisk klientåtkomst till TCM.
- Personliga åtkomsttoken återkallas automatiskt när TCM-autentiseringsmetoden ändras.
- Första gången du loggar in i Tableau Cloud Manager REST API måste en personlig åtkomsttoken skapas med TCM-användargränssnittet med hjälp av proceduren som beskrivs nedan eller i [Autentisering](https://help.tableau.com/current/api/cloud-manager/sv-se/docs/authentication.html) i hjälpen för TCM REST API.

## Förstå personliga åtkomsttoken

När en personlig åtkomsttoken skapas får den ett hash-värde och sparas sedan på lagringsplatsen. Efter att den personliga åtkomsttoken har fått ett hash-värde och sparats visas dess hemlighet för användaren en gång och när användaren har stängt dialogrutan är den inte längre tillgänglig. Därför instrueras användaren att kopiera sin personliga åtkomsttoken till en säker plats och hantera den på samma sätt som ett lösenord.

När en personlig åtkomsttoken används under körningstid jämför Tableau Cloud Manager (TCM) användarens personliga åtkomsttoken med det hash-värde som har sparats på lagringsplatsen. Om de stämmer överens startas en autentiserad session. I samband med auktorisering har en TCM-session som autentiseras med en personlig åtkomsttoken samma åtkomst och behörigheter som ägaren av den personliga åtkomsttoken.

### Om giltighetstid för personliga åtkomsttoken

Personliga åtkomsttoken upphör att gälla om de inte används under 15 dagar i följd eller baserat på det upphörandevärde som valdes när den personlig åtkomsttoken skapades, beroende på vilket som inträffar först.

När giltighetstiden för en personlig åtkomsttoken har löpt ut kan den inte längre användas för autentisering och tas bort från användarens sida Mina kontoinställningar.

## Hantering av molnadministratörens personliga åtkomsttoken

### Skapa en personlig åtkomsttoken

Den här proceduren kräver att du kopierar en hemlighet till en fil. Hemligheten är strängen som du ska inkludera i automatiseringsskripten och kommer att användas för att autentisera till Tableau Cloud Manager (TCM). Hantera hemligheten som du skulle hantera ett lösenord: Skydda den och dela den inte med andra.

Följ de här stegen för att skapa en personlig åtkomsttoken:

1. Logga in på Tableau Cloud Manager som molnadministratör.
2. Klicka på din profilbild eller dina initialer högst upp på sidan och välj sedan Mina kontoinställningar.
3. Klicka på Skapa token under Personliga åtkomsttoken.
4. Ange ett beskrivande namn för din token i fältet Tokennamn.
5. Välj tokens upphörandedatum och klicka på Skapa token.
6. Klicka på Kopiera hemlighet i dialogrutan Personlig åtkomsttoken.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/pats_secret.png)
7. Klistra in hemligheten i en fil och spara den på en säker plats.
8. Klicka på Klar när du är klar.

**Obs!** En användare kan ha upp till 104 personliga åtkomsttoken.

### Återkalla en personlig åtkomsttoken

Molnadministratörer kan återkalla sina personliga åtkomsttoken på sidan Mina kontoinställningar genom följande steg:

1. Logga in på Tableau Cloud Manager som molnadministratör.
2. Klicka på din profilbild eller dina initialer högst upp på sidan och välj sedan Mina kontoinställningar.
3. Idenitifiera den personliga åtkomsttoken som du vill återkalla i avsnittet Personliga åtkomsttoken och klicka sedan på Återkalla token.
4. Klicka på Ta bort i dialogrutan Ta bort.