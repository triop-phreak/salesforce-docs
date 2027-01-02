---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f99adb1bb1af2136d117f0e66e3d32f4de8f047fd0907a88aa621b7d7392bfa3
title: Felsöka datakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/datasource_trouble.md
canonical_url: https://help.tableau.com/current/server/sv-se/datasource_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d5bd94f9a0e8894dae76096cd8ddf0fd57ee7f0f45e531be07362702ffca4ca
description: Troubleshoot data source errors, focusing on the permissions users need to connect.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka datakällor

Användare som arbetar med Tableau Server-datakällor behöver tre saker:

- **Behörigheter för datakällan:** Alla som ansluter till en datakälla måste ha behörigheterna **Anslut** och Visa för datakällan. Detta gäller även användare som använder vyer som ansluter till datakällorna. Alla som publicerar och ändrar datakällor måste ha rätt användarplatsroll och även ha behörigheterna **Spara** och **Ladda ner/spara som**. Mer information finns i avsnittet [Behörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm#permissioncapabilities).
    
    Flerdimensionella datakällor (kubdatakällor) måste laddas ner och användas i Tableau Desktop och kräver därför behörigheten **Download/Web Save As** (Ladda ner/spara som för webben). Mer information om kuber i Tableau finns i [Kubdatakällor](https://help.tableau.com/current/server/sv-se/datasource_cube.htm).
- **Möjlighet att autentisera mot databasen:** Du kan ansluta till data i Tableau på flera olika sätt och välja vem som ska ha åtkomst till vad. I samtliga fall gäller att den entitet som ansluter till databasen måste kunna autentiseras. Entiteten kan vara Tableau Server som kör en extraktuppdatering. Det kan vara en Tableau Desktop\-användare som ansluter till en datakälla som sedan ansluter till en livedatabas. Det kan också vara en Tableau Server-användare som öppnar en vy som ansluter till en livedatabas. Du hittar mer information om de olika alternativen i [Datasäkerhet](https://help.tableau.com/current/server/sv-se/security_data.htm).
- **Databasdrivrutiner:** Om den person som skapade och publicerade datakällan i Tableau Desktop behövde installera ytterligare databasdrivrutiner kan du behöva installera dem i Tableau Server också. Om du till exempel har en distribuerad installation av Tableau Server där dataserverprocessen körs på en ytterligare nod, så måste eventuella nödvändiga databasdrivrutiner installeras där och även på den första servernoden. Andra processer kräver också drivrutiner. Mer information finns i [Databasdrivrutiner](https://help.tableau.com/current/server/sv-se/dbdriver.htm).

## Meddelanden om fel som rör en datakälla

Här är några fel som arbetsboksdesigners och andra användare kan stöta på när de arbetar med datakällor och vyer:

**Nekad åtkomstbehörighet till Tableau Server-datakällan:** För att ansluta till en datakälla krävs behörigheten Anslut. Mer information finns i [Dataåtkomst för publicerade Tableau-datakällor](https://help.tableau.com/current/server/sv-se/permissions.htm#PublishedData).

**Datakällan hittas inte:** Någon som arbetar med en vy kan se den här typen av fel om en datakälla har flyttats från Tableau Server eller om sidan Anslut till data behöver uppdateras. Du uppdaterar sidan Anslut till data i Tableau Desktop genom att klicka på uppdateringsikonen:

![En uppdateringsikon till höger om ett sökfält.](/tableau/current/sv-se/server/sv-se/Img/connecttodata_refresh.png)

**Det går inte att ansluta till den här Tableau Server-datakällan:** Den här typen av fel kan visas om anslutningsinformationen för datakällan har ändrats, t.ex. om namnet på databasservern har ändrats. Gå igenom informationen om dataanslutningen för datakällan och kontrollera att inställningarna är rätt.

**Det går inte att lista Tableau Server-datakällor:** Den här typen av fel kan returneras om en användare försöker komma åt Tableau Server-datakällor och det har uppstått anslutningsproblem mellan Tableau Server och Tableau Desktop.

**Det går inte att ansluta till en kubdatakälla:** För att kunna använda en publicerad flerdimensionell datakälla (kub) måste du ladda ner datakällan och använda den i Tableau Desktop. Kontrollera att du har behörigheten Download/Web Save As (Ladda ner/spara som på webben) för datakällan. Om du försöker lägga till en publicerad kubdatakälla till en arbetsbok i webbredigeringsläge i Tableau Server får du felet Unable to connect to the data source (Det går inte att ansluta till datakällan). / DataServiceFailure Unable to connect to the server ”<Tableau\_Server\_name>” (DataServiceFailure – Det går inte att ansluta till servern ”<Tableau\_Server-namn>”). Mer information om kuber i Tableau finns i [Kubdatakällor](https://help.tableau.com/current/server/sv-se/datasource_cube.htm).