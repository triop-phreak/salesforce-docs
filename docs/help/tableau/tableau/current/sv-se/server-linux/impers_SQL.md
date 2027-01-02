---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6093ff5cd04c6361076d469d012980a14beab2b552428dcf51b7fcdd0333be8
title: Impersonera med inbäddade SQL-inloggningsuppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/impers_SQL.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bc3cce260fffd3fe5c39d4518b7a7537db64f41c78a1f01d3fd07ce5dbce04d
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[Hoppa till huvudinnehåll](#main-content)

# Impersonera med inbäddade SQL-inloggningsuppgifter

Du kan även utföra impersonering genom att den person som publicerar en vy bäddar in sina inloggningsuppgifter för SQL Server i vyn. Tableau Server kan köras under valfritt konto men det använder dessa inloggningsuppgifter från publiceraren för att ansluta till databasen.

Det kan vara rätt val för din plats om det konto som hanterar impersoneringen inte kan vara ett Active Directory-konto (AD) och om du känner dig bekväm med att ge arbetsbokspublicerare ett konto med potentiellt hög behörighetsnivå på SQL Server.

**Obs!**

Om du vill använda det här tillvägagångssättet måste [Inbäddade inloggningsuppgifter](https://help.tableau.com/current/server-linux/sv-se/maintenance_set.htm) vara aktiverat på sidan Serverinställningar i Tableau Server:

![En kryssruta för att aktivera inbäddade inloggningsuppgifter.](/tableau/current/sv-se/server-linux/sv-se/Img/embedded.png)

Så här impersonerar du med arbetsbokspublicerarens SQL-konto:

1. Skapa en arbetsbok i Tableau Desktop. När du skapar dataanslutningen väljer du Använd ett specifikt användarnamn och lösenord för arbetsbokens liveanslutning till en SQL Server-databas:
    
    ![Ett konfigurationsfönster för SQL Server-anslutning med alternativet att logga in på servern med ett specifikt användarnamn och lösenord valt.](/tableau/current/sv-se/server-linux/sv-se/Img/impers_SQL_sql.png)
2. Publicera arbetsboken till Tableau Server (Server > Publicera arbetsbok).
3. I dialogrutan Publicera klickar du på Autentisering och väljer därefter Impersonera via inbäddat lösenord från listmenyn i dialogrutan Autentisering:
    
    ![Dialogrutan Autentisering med alternativet Impersonera via inbäddat lösenord inringat.](/tableau/current/sv-se/server-linux/sv-se/Img/impers_sql_publish.png)
4. Klicka på OK.
5. Testa anslutningen genom att logga in på Tableau Server som en användare. När du klickar på en vy bör du inte bli ombedd att ange autentiseringsuppgifter för databasen, och du bör endast se de data som användaren är behörig att se.