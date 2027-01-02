---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6597031fc02abb07cf85cf60e6a179a51d0976c7d39a68b8bdd394bc7709d07
title: Samla in data med Tableau Server-lagringsplatsen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/perf_collect_server_repo.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/perf_collect_server_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1024b32e01d6e5d0ec1074072d78b3b23be5718906d99506c0c708f9f6737f97
description: Collect performance data from the Tableau Server PostgreSQL repository.
---
[Hoppa till huvudinnehåll](#main-content)

# Samla in data med Tableau Server-lagringsplatsen

Tableau Server-lagringsplatsen är en PostgreSQL-databas som lagar data om alla användarinteraktioner, extraktuppdateringar och annat. Du kan aktivera åtkomst till lagringsplatsen och använda data i den för att hjälpa till att analysera och förstå Tableau Server prestanda.

**Viktigt:** Ändra inte lagringsplatsen direkt. Om du gör det kan Tableau Server sluta fungera. Alla kundändringar av lagringsplatsen gör att installationen inte kan stödjas av Tableau.

Letar du efter Tableau Server i Windows? Läs mer i [Samla in data med Tableau Server-lagringsplatsen](https://help.tableau.com/current/server/sv-se/perf_collect_server_repo.htm).

När du har aktiverat åtkomst till Tableau Server-lagringsplatsen kan du skapa vyer med data från lagringsplatsen. De vyer som du skapar med dessa data kallas ibland anpassade administratörsvyer. Förutom att användas för prestandaövervakning kan anpassade administratörsvyer användas för att spåra användaraktivitet, arbetsboksaktivitet och mer. För mer information om vilken typ av data som du kan använda för dessa vyer, se [Skapa anpassade administratörsvyer](https://help.tableau.com/current/server-linux/sv-se/adminview_postgres.htm) och [Om Tableau Server-dataordboken](https://help.tableau.com/current/server-linux/sv-se/data_dictionary.htm). Alternativt, om du bara är intresserad av prestandadata, kan du använda de förvalda databastabellerna i arbetsboken för urvalsprestanda.

## Aktivera åtkomst till Tableau Server-lagringsplatsen

Du kan använda Tableau Desktop för att ansluta till och fråga efter Tableau Server-lagringsplatsen med hjälp av två inbyggda användare. Användaren med namnet `tableau` har tillgång till flera databasvyer som du kan använda som en del av att bygga dina egna analyser av Tableau Server-aktivitet. Användaren med namnet `readonly` har tillgång till ytterligare databastabeller som du kan använda för att skapa vyer för ännu mer ingående analys och det är den användaren vi rekommenderar att du använder.

Innan du kan ansluta till lagringsplatsen måste du ge användaren `readonly` åtkomst till databasen. Använd kommandot `tsm data-access repository-access enable` för att aktivera åtkomst till lagringsplatsen. När du aktiverar åtkomst till lagringsplats skapar du också ett lösenord för användaren `readonly`. Du kommer att använda det här lösenordet för att komma åt lagringsplatsen. Du kan också behöva ha port 8060 öppen på lagringsplatsnoden så att du kan ansluta till databasen.

1. Kontrollera att port 8060 öppnas på den dator där lagringsplatsen är installerad. Detta är ett krav om du ansluter på distans.
2. Aktivera åtkomst till lagringsplats och skapa ett skrivskyddat användarlösenord:
    
    `tsm data-access repository-access enable --repository-username readonly --repository-password <PASSWORD>`
    
    Om ditt lösenord innehåller specialtecken kan du behöva undvika tecknen eller bifoga lösenordet i citattecken. Se dokumentationen om Linux distro som du kör för information om att skicka specialtecken i bash-skal.
    
    Detta kommando startar om Tableau Servern.
    
    **Obs!** Om du senare bestämmer dig för att du vill inaktivera fjärråtkomst till Tableau Server-lagringsplatsen, så använd kommandot `tsm data-access repository-access disable`. Kommandot inaktiverar extern åtkomst till lagringsplatsen. Detta inaktiverar inte åtkomst från localhost. Mer information finns i [tsm data-access repository-access disable](https://help.tableau.com/current/server-linux/sv-se/cli_data-access.htm#repository-access-disable).

## Ansluta till Tableau Server-lagringsplatsen

Det här avsnittet beskriver hur du ansluter till en anpassad uppsättning av tabeller från Tableau Server-lagringsplatsen. Mer information om de tabeller som du kan ansluta till finns i [Om Tableau Server-dataordboken](https://help.tableau.com/current/server-linux/sv-se/data_dictionary.htm).

1. I Tableau Desktop väljer du Data > Anslut till data och väljer sedan PostgreSQL som databas att ansluta till.
    
    **Obs**! Du kan behöva installera drivrutinerna för PostgreSQL-databasen. Du kan ladda ner drivrutiner från [www.tableau.com/sv-se/support/drivers](http://www.tableau.com/sv-se/support/drivers).
2. Ange namnet eller URL:en för Tableau Server i fältet Server i dialogrutan för PostgreSQL-kopplingen. Om du har en distribuerad serverinstallation anger du namnet eller IP-adressen till noden där lagringsplatsen finns.
    
    Anslut med den port som du har konfigurerat som pgsql.port, vilket är 8060 som standard.
3. Ange `workgroup` som databas att ansluta till.
4. Anslut med den använder och det lösenord som du angett.
5. Klicka på alternativet **Kräv SSL** om du har konfigurerat Tableau Server att använda SSL för anslutning till databasen. Mer information finns i [Konfigurera Postgres SSL för att tillåta direktanslutningar från klienter](https://help.tableau.com/current/server-linux/sv-se/ssl_config_direct_cx.htm).
6. Klicka på Anslut.
    
    ![En skärm för PostgreSQL-inloggning med fält för server, port, databas, användarnamn och lösenord.](/tableau/current/sv-se/server-linux/sv-se/Img/postgres_connection.png)
7. Välj en eller flera tabeller att ansluta till.
    
    `tableau`\-användaren har åtkomst till alla tabeller som börjar med ett understreck eller med `hist_`. Du kan till exempel ansluta till `_background_tasks` och `_datasources`. `hist_`\-tabellerna innehåller information om serveranvändare som för närvarande inte visas i vyn [Åtgärder av specifik användare](https://help.tableau.com/current/server-linux/sv-se/adminview_user.htm). `readonly`\-användaren har åtkomst till ytterligare tabeller som kan användas för att fråga i annan information om serveranvändning.
    
    ![En datakällskoppling med två datakällor: typer av historiska händelser och historiska händelser.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_custom2.png)
8. Klicka på Gå till arbetsblad.

## PostgreSQL-version

Använd följande steg för att hitta den version av PostgreSQL som används av Tableau Server:

1. Logga in på Tableau Server som en användare med sudo-åtkomst.
2. Använd följande kommando för att visa den version av PostgreSQL som är installerad på datorn:
    
    $ postgres -- version psql -- version

Om ovanstående kommando resulterar i ett fel kan du behöva hitta katalogen. Använd följande steg för att hitta katalogen:

1. $ locate find /opt/tableau –name psql
2. Navigera till sökvägen och utfärda versionskommandot för att hitta PostgreSQL-versionen:
    
    $ postgres psql -- version

Du kan också ansluta till arbetsgruppsdatabasen och ställa följande fråga för att få versionen: `select version()`

## Andra artiklar i det här avsnittet