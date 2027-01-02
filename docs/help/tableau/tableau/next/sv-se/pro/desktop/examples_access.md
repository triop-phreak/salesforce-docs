---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80024cbd9e84e114ae382b46e97778fddbfadd2c2615f6ba7f7bb38fb891b7a9
title: Microsoft Access
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/examples_access.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/examples_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf0f54c4d852a4e5f7e8bc6b045ed658339890f822d7d46e84d4abedc1de65b9
description: Connect Tableau to a Microsoft Access database file and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Microsoft Access

I den här artikeln beskrivs hur du ansluter Tableau till en Microsoft Access-fil (\*.mdb, \*.accdb) och konfigurerar datakällan. Tableau har stöd för alla Access-datatyper förutom OLE-objekt och Hyperlink.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Access-filnamn.
- Om filen är lösenordsskyddad behöver du databaslösenordet.
- Om filen har säkerhet för arbetsgrupp behöver du autentiseringsuppgifterna för arbetsgruppen:
    
    - Arbetsgruppsfilnamn
    - Användare
    - Lösenord

Använd den här anslutningen med Tableau Desktop på en Windows-dator.

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau. Under Anslut väljer du Microsoft Access, den Access-fil som du vill ansluta till och därefter Logga in.
    
    - Lösenordsskyddad – om Access-filen är lösenordsskyddad väljer du Databaslösenord och anger därefter lösenordet.
    - Säkerhet för arbetsgrupp – om Access-filen är skyddad av säkerhet för arbetsgrupp väljer du Säkerhet för arbetsgrupp och anger därefter namn för Arbetsgruppsfil, Användare och Lösenord i motsvarande textfält.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till. Standardnamnet genereras automatiskt utifrån filnamnet.
    2. Dra en tabell till arbetsytan. Du kan dra en tabell eller fråga.
    3. Välj bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/v0.0/pro/desktop/sv-se/customsql.htm).

**Obs!** Om åtkomstfilen innehåller kolumner som är mer än 254 tecken breda kan inte Tableau använda dessa fält. Ta antingen bort kolumnerna från tabellen eller ändra dem så de passar inom 254 tecekn innan du ansluter med Tableau.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/v0.0/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/v0.0/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.