---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 744065730fcf38ae661841912b23b63d739478beb27bf1a4c8e406197e13a5cb
title: Microsoft Analysis Services
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_msas.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_msas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02dc8bd1293eb4e55dbecadd90878c283a7c2cbf622b5b57611695d9cb71d09c
description: Connect Tableau to a Microsoft Analysis Services database and set up the data source.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Microsoft Analysis Services

I den här artikeln beskrivs hur du ansluter Tableau till en Microsoft Analysis Services-databas och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- För en fjärrkubfil: Servernamn, eller URL om du ansluter till servern med HTTP
- För en lokal kubfil: Filnamn
- Autentiseringsmetod: Windows-autentisering eller användarnamn och lösenord

Använd den här anslutningen med Tableau Desktop på en Windows-dator.

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Microsoft SQL Server Analysis Services under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Välj om du vill ansluta till en fjärrkubfil på en server eller till en lokal kubfil.
        
        Om du vill ansluta till en fjärrkubfil väljer du Server och anger servens namn i textrutan. Om du ansluter till servern med HTTP kan du ange URL:en som servernamn.
        
        Om du vill ansluta till en lokal kubfil väljer du först Lokal kubfil och sedan Bläddra så att du kan navigera till kubfilen på datorn.
    2. Välj hur du vill logga in på servern. Ange om du ska använda Windows-autentisering eller ett specifikt användarnamn och lösenord. Om kuben är lösenordsskyddad och du inte befinner dig i en Kerberos-miljö, måste du användarnamn och lösenord.
        
        Ange om du ska använda Windows-autentisering eller ett specifikt användarnamn och lösenord.
    3. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas.
    3. Välj en kub från databasen.
    4. Välj bladflik för att starta analysen.

## Inkompatibla mätvärden och dimensioner

När du skapar vyer i Tableau med hjälp av en Microsoft Analysis Services-kub kan du eventuellt se att vissa är fält markerade i grått, eller att en varningssymbol visas i ett fält i vyn med meddelandet ”Detta mätvärde är inkompatibelt med en eller flera dimensioner i den här vyn”. Detta beror på att det är möjligt att placera mätvärden och dimensioner intill varandra i en vy på sätt som inte framstår som särskilt logiskt. Du kan exempelvis ha ett mätvärde för Säljkvot. Det framstår knappast som särskilt meningsfullt att placera det mätvärdet intill en dimension med produkter om dessa produkter inte har några säljkvoter.

![En varningsikon som visas bredvid fältet i rutan Rader.](/tableau/current/sv-se/pro/desktop/sv-se/Img/msas1.png)

Tableau hjälper dig att ta reda på vilka dimensioner och mätvärden som kan användas tillsammans på meningsfulla sätt genom att framhäva dimensioner och mätvärden som inte relaterar till varandra i grått. Så när vi i detta senaste exempel placerar säljkvoten på en hylla framhävs produktdimensionerna i grått. De framhävda dimensionerna inaktiveras dock inte och du kan fortfarande lägga till dem i vyn. När du lägger till ett inkompatibelt mätvärde i vyn markeras det med en varningssymbol. Mer information om att arbeta med kuber i Tableau finns i [Kubdatakällor](https://help.tableau.com/current/pro/desktop/sv-se/cubes.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.