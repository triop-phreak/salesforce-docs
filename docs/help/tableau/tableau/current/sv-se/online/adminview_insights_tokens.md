---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c70d4bae080a75503855c295703a7ac57f81c3b95caedc5008439fe87369428
title: Datakällan Token
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/adminview_insights_tokens.md
canonical_url: https://help.tableau.com/current/online/sv-se/adminview_insights_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bac7cbdd697e63819e02f8182214d46fd3b613be22f6cc803df46b39271a323
description: Build custom views from the Tokens data source to monitor PAT, refresh, and OAuth token expiration.
---
[Hoppa till huvudinnehåll](#main-content)

# Datakällan Token

Token innehåller information om aktiva, ej utgångna användartoken på platsen, inklusive personliga åtkomsttoken (PAT), uppdateringstoken och OAuth-token. Platsadministratörer kan övervaka tokens användning och giltighetstid via datakällan och på så sätt rotera viktiga token efter behov.

Följande token ingår i datakällan:

- **OAuth-databas** – Hantera de åtkomsttoken som används för OAuth-anslutningar. Token är giltiga tills de tas bort av en Tableau Cloud-användare eller återkallas av dataleverantören. Mer information finns i [OAuth-anslutningar](https://help.tableau.com/current/online/sv-se/protected_auth.htm).
- **OAuth-klient** – Hantera uppdateringstoken som används av anslutna klienter, som Tableau Desktop och Tableau Prep. Mer information finns i [Öppna platser från anslutna klienter](https://help.tableau.com/current/online/sv-se/to_connected_clients.htm).
- **Personliga åtkomsttoken (PAT)** – Hantera långlivade autentiseringstoken som används för att logga in i Tableau Cloud, till exempel automatiserade skript och uppgifter som skapas med Tableau REST API. Du hittar mer information i [Personliga åtkomsttoken](https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm).

Platsadministratörer kan när som helst återkalla en token genom att ta bort licensen för användaren med den oönskade token. Nya token måste skapas om användaren ska få en ny licens. Följ länkarna i föregående avsnitt för anvisningar hur du tar bort eller återkallar specifika typer av token.

## Skapa anpassade vyer

Om du är platsadministratör eller har beviljats åtkomst till Admin Insights-projektet kan du komma åt Admin Insights-datakällorna direkt från Tableau Cloud med hjälp av Webbredigering eller via Tableau Desktop för att bygga anpassade vyer. Mer information om hur du ansluter till Admin Insights-datakällorna finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Exempel: När uppdaterades OAuth-databastoken senast?

Använd följande steg för att skapa en vy som mäter när OAuth-databastoken senast uppdaterades och regelefterlevnaden för tokenrotation inom en organisation.

1. Anslut till datakällan Token.
2. I rutan Data drar du Typ av token till hyllan Filter. Markera kryssrutan OAuth-databas och klicka på OK.
3. Dra Typ av databas, Databasens användarnamn och Senast uppdaterad till hyllan Rader.
4. På hyllan Rader högerklickar du på Senast uppdaterad och väljer Exakt datum i snabbmenyn. Ändra fältet från kontinuerligt till diskret.
5. Klicka på Analys > Skapa beräknat fält på menyn.
    
    1. Namn: Dagar sedan den senaste uppdateringen
    2. Beräkning:
        
        ```
        ROUND(TODAY()-[Last Updated])
        ```
6. Klicka på OK.
7. Från rutan Data drar du Dagar sedan den senaste uppdateringen till hyllan Rader. Ändra fältet från kontinuerligt till diskret.

### Exempel: När förfaller inbäddade OAuth-databastoken?

För att förhindra problem med vyer som inte laddas och misslyckade extraktuppdateringar är det viktigt att övervaka när inbäddade OAuth-databastoken förfaller. Använd följande steg för att skapa en vy som identifierar token som snart förfaller, så att användarna kan uppdatera sina inloggningsuppgifter i god tid.

**Obs!** Tableau lagrar inte förfallotider för OAuth-databastoken. Om du vill få den informationen kontaktar du databasadministratören för att kontrollera förfallotiderna för varje databastyp.

1. Anslut till datakällan Token.
2. I rutan Data drar du Typ av token till hyllan Filter. Markera kryssrutan OAuth-databas och klicka på OK.
3. Dra Database Type (Databastyp) och Owner Email (Ägarens e-postadress) till hyllan Rader.
4. Klicka på Analys > Skapa beräknat fält på menyn. I det här exemplet använder vi en Snowflake-databas med en 90-dagars förfallotid.
    
    1. Namn: `Expires At (all tokens)`
    2. Beräkning:
        
        IF \[Token Type\] = 'OAuth Database'  
        THEN  
        IF \[Database Type\] = 'snowflake'  
        THEN DATEADD('day', 90, \[Last Updated\])  
        // add conditions for other database types here //  
        ELSE NULL  
        END  
        ELSE \[Expires At\]  
        END
5. Klicka på Analys > Skapa beräknat fält på menyn.
    
    1. Namn: `Days Until Expiration`
    2. Beräkning:
        
        DATEDIFF('day', TODAY(), \[Expires At (all tokens)\])
6. Dra Days Until Expiration (Dagar till förfallotid) till hyllan Rader. Ändra fältet från kontinuerligt till diskret.
7. Dra Days Until Expiration (Dagar till förfallotid) till hyllan Filter. Välj All Values (Alla värden) och ange maxvärdet till 14. Detta filtrerar token som förfaller under de närmaste 14 dagarna eller sådana som redan har förfallit. Justera efter behov.
8. Använd de resulterande värdena för att kontakta användare vars token är på väg att förfalla snart.

### Exempel: Vilka användare äger personliga åtkomsttoken på platsen?

I följande exempel visas namn och platsroller för användare som äger personliga åtkomsttoken på platsen. Du kan justera filtret för andra tokentyper.

1. Anslut till datakällorna Token och TS-användare.
2. Välj Data > Redigera kombinationsrelationer.
3. I dialogrutan Kombinationsrelationer ställer du in den primära datakällan på Token och väljer alternativknappen Anpassad.
4. Klicka på Lägg till.
5. I dialogrutan Lägg till/redigera fältmappning mappar du Ägarens e-postadress till Användarens e-postadress och klickar på OK > OK.
6. I rutan Data drar du Typ av token till hyllan Filter. Markera kryssrutan PAT och klicka på OK.
7. Från rutan Data drar du Användarnamn, Användarens platsroll, Löper ut och Användes senast till hyllan Rader.
8. Bekräfta att Användarens e-postadress är länkningsfältet i rutan Data. Om det finns en bruten länk klickar du på ikonen bredvid fältnamnet för att länka de två datakällorna.
9. På hyllan Rader högerklickar du på Löper ut och väljer Exakt datum i snabbmenyn. Ändra fältet från kontinuerligt till diskret.
10. Upprepa steg 7 för Användes senast.

## Gör mer med data

Med Tableau Prep kan du koppla Token till andra Admin Insights-datakällor i följande fält för att få en bättre överblick över platsen. Om du analyserar data från flera Tableau Cloud-platser måste du också koppla ”Plats-LUID = Plats-LUID”.

- Om du vill visa tokenägarens platsroll kopplar du Token till TS-användare genom ”Ägarens e-postadress” = ”Användarens e-postadress”
- Om du vill visa tokenägarens gruppmedlemskap kopplar du Token till Grupper genom ”Ägarens e-postadress” = ”Användarens e-postadress”

Du hittar mer information i [Aggregera, koppla och förena data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm) i hjälpen för Tableau Prep.

## Dataschema

Följande tabell listar de fält som ingår i datakällan Token. Varje rad med data motsvarar en kombination av token-ID och ägarens e-post.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Mapp</th><th>Fältnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td rowspan="5">Database</td><td>Asset Key ID</td><td>Nummer</td><td>ID för databasposten. Gäller OAuth-databastoken.</td></tr><tr><td>Database Type</td><td>Sträng</td><td>Typ av databas, till exempel Salesforce eller Snowflake. Gäller OAuth-databastoken.</td></tr><tr><td>Database User Name</td><td>Sträng</td><td>Namn på den användare som ansluter till databasen. Gäller OAuth-databastoken.</td></tr><tr><td>Instance URL</td><td>Sträng</td><td>Instans-URL för dataprovidern, till exempel https://login.salesforce.com. Gäller OAuth-databastoken.</td></tr><tr><td>Last Updated</td><td>Datum-tid</td><td>Datum och tid då datakällans inloggningsuppgifter senast ändrades i UTC. Gäller OAuth-databastoken.</td></tr><tr><td rowspan="2">Devices</td><td>Device ID</td><td>Sträng</td><td>ID för den anslutna klient som är kopplad till token. Gäller OAuth-klienttoken.</td></tr><tr><td>Device Name</td><td>Sträng</td><td>Namn på den anslutna klient som är kopplad till token. Gäller OAuth-klienttoken.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Sträng</td><td>LUID för Tableau Cloud-platsen. Används främst för att referera till innehåll via REST API.</td></tr><tr><td>Site Name</td><td>Sträng</td><td>Namn på Tableau Cloud-platsen.</td></tr><tr><td rowspan="8">Token</td><td>Expires At</td><td>Datum-tid</td><td>Datum och tid då token förfaller i UTC. Gäller personliga åtkomsttoken och OAuth-klienttoken.</td></tr><tr><td>GUID</td><td>Sträng</td><td>Unikt ID för token. Gäller personliga åtkomsttoken och OAuth-klienttoken.</td></tr><tr><td>Issued At</td><td>Datum-tid</td><td>Datum och tid då token utfärdades i UTC.</td></tr><tr><td>Last Used At</td><td>Datum-tid</td><td>Datum och tid då token senast användes i UTC. Gäller personliga åtkomsttoken och OAuth-klienttoken.</td></tr><tr><td>Owner Email</td><td>Sträng</td><td>E-postadress till tokenägaren.</td></tr><tr><td>PAT Name</td><td>Sträng</td><td>Namn på den personliga åtkomsttoken. Gäller personliga åtkomsttoken.</td></tr><tr><td>Token Identifier</td><td>Sträng</td><td>Identifierar en rad med data med hjälp av GUID:t för den personliga åtkomsttoken och OAuth-klienttoken och resursnyckel-ID:t för OAuth-databastoken.</td></tr><tr><td>Token Type</td><td>Sträng</td><td>Ett uppräkningsvärde för tokentypen. Antingen personlig åtkomsttoken (PAT), OAuth-klient eller OAuth-databas.</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>Datum-tid</td><td>Datum och tid då Admin Insights-datakällan senast publicerades i UTC.</td></tr></tbody></table>