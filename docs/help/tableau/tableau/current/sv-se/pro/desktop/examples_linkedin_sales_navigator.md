---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4234c2e1e74430e3a8e1a063a86209dfefb8a55d50aa573767dc3b8e8a51118
title: LinkedIn Sales Navigator (inaktuell)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_linkedin_sales_navigator.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_linkedin_sales_navigator.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58fabc75a13a529982791b78ddd01afd6c47ddd42988e4cec2123ead5602ab05
description: Connect Tableau to LinkedIn Sales Navigator and set up the data source (connector retiring).
products:
  - Tableau Desktop
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# LinkedIn Sales Navigator (inaktuell)

I det här avsnittet beskrivs hur du ansluter Tableau till en LinkedIn Sales Navigator-databas och konfigurerar datakällan.

> [!WARNING]
> 
> **Varning:** LinkedIn Sales Navigator-kopplingen fasas ut från och med version 2026.3 (hösten 2026). Kopplingen är inaktuell från och med version 2023.1. Du kan använda kopplingen fram till att den har fasats ut. När kopplingen har fasats ut tas den även bort från Tableaus användargränssnitt och de datakällor som använder kopplingen slutar fungerar som förväntat.

**Obs!** Microsoft har begränsat LinkedIn Sales-API:et, vilket begränsar våra möjligheter att skapa en ersättningskoppling. Mer information finns i den här Microsoft-dokumentationen.

## Innan du börjar

Innan du börjar hämtar du e-postadressen eller telefonnumret samt lösenordet för LinkedIn Sales Navigator-kontot.

Du behöver en Sales Navigator Enterprise-prenumeration och administratörs- eller rapporteringsbehörighet för Sales Navigator. Observera att en rapporterande användare inte använder en Sales Navigator-plats i kontraktet.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj LinkedIn Sales Navigator under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Välj Logga in för att autentisera LinkedIn i din standardwebbläsare.
    2. Ange e-post- eller telefonnummer samt lösenord för LinkedIn Sales Navigator-kontot.
    3. Välj Logga in.
    4. När webbläsaren när du uppmanas att göra det.
    5. Välj följande i dialogrutan för LinkedIn Sales Navigator-kopplingen:
    
    - Kontrakt: Anpassat eller alla
    - Datumintervall: Relativt eller fast
    
    7. Välj Anslut.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta har datorn problem med att få åtkomst till LinkedIn. Kontakta nätverks- eller databasadministratören.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en standardanslutning eller skapa en egen anpassad anslutning.
        
        Under Standardanslutning kan du välja från en lista med fördefinierade val av tabeller och kopplingar som representerar vanliga scenarier och användningsfall. Alternativt väljer du en tabell Tabell eller söker efter ett tabellnamn.
    3. Dra standardkopplingen eller tabellen till arbetsytan och välj sedan bladflik för att starta analysen.

## Använd acceleratorer

Du kan använda en accelerator för att snabbt ta fram informativa instrumentpaneler som utformats särskilt för viktiga företagsmätvärden i Tableau Desktop och Tableau Cloud. Mer information finns i [Använd acceleratorer för att snabbt visualisera data](https://help.tableau.com/current/pro/desktop/sv-se/accelerators.htm).

## Valen av datumintervall kan påverka prestandan

Det är frestande att samla in så mycket data som möjligt när du kör en analys. Tableau vet inte hur mycket data som finns i ett visst datumintervall förrän data mottas. Av den anledningen bör du först begränsa datumintervallet och sedan expandera efter att du har utvärderat prestandan.

## Uppdatera LinkedIn Sales Navigator-data

När du har klickat på bladfliken importerar Tableau data genom att skapa ett extrakt. Tableau Desktop stöder endast extrakt för LinkedIn Sales Navigator. Observera att det första extraktet kan ta lite tid.

Om du vill uppdatera väljer du Data > \[datakällans namn\] > Extrakt > Uppdatera.