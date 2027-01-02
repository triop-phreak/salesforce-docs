---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30370770fca68eba66f49ec475bd391a2712afe1a16dffdfc2b3aacde49ff0cc
title: Marketo
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab9f1176d4d74ce37ecccfab1873faa4562e5b68a9e3b1131a3b916700962bf6
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Marketo

I den här artikeln beskrivs hur du ansluter Tableau till Marketo och konfigurerar datakällan.

**Obs!** Den här kopplingen ersätter den inaktuella Marketo-kopplingen som dokumenteras nedan under [Marketo (inaktuell)](#Marketo_deprecated)

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- URL för REST-slutpunkt
- Klient-ID
- Klienthemlighet

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Marketo under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    1. Ange URL för REST-slutpunkt.
    2. Ange klient-ID:t och klienthemligheten för OAuth.
    3. Ange huruvida du vill använda API:et för massextrahering.
    4. Välj Logga in.
        
        **Obs!** Om Tableau inte kan upprätta anslutningen ska du verifiera att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta kontaktar du databasen eller administratören.
2. På sidan Datakälla gör du följande steg:
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan Databas.
    3. Under Tabell väljer du en tabell eller så använder du sökfältet för att söka efter ett tabellnamn.
    4. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.

Marketo (inaktuell)

> [!WARNING]
> 
> **Varning:** Marketo-kopplingen kommer att fasas ut den 1 juli 2026. Kopplingen är inaktuell från och med version 2023.1. Du kan använda kopplingen fram till att den har fasats ut. När kopplingen har fasats ut tas den även bort från Tableaus användargränssnitt och de datakällor som använder kopplingen slutar fungerar som förväntat.

**Viktigt:** I det här ämnet beskriver vi en inaktuell koppling som kommer att fasas ut i en kommande version. När den inaktuella kopplingen har fasats ut kommer dokumentationen att tas bort.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Anpassad tjänstslutpunkt
- Klient-ID
- Klienthemlighet

Information om att skapa den anpassade tjänstinformation som du behöver från Marketo för att ansluta finns i avsnittet [Custom Service](http://developers.marketo.com/documentation/rest/custom-service/) på Marketos webbplats.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Marketo under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    1. Ange din anpassade tjänstslutpunkt, ditt klient-ID och din klienthemlighet.
    2. Välj Logga in.
    3. Välj Filtertyp: Relativt datumintervall eller Fast datumintervall och välj eller ange sedan intervallet.
    4. Välj Anslut för att ge Marketo behörighet att dela dina data på ett säkert sätt med Tableau Desktop.  
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta ditt nätverk eller Marketo-administratören.
2. På sidan Datakälla gör du följande:
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Under Tabell väljer du en tabell och drar den till toppen av arbetsytan.
    3. Välj bladflik för att starta analysen.  
        
        När du har valt bladets flik importerar Tableau data genom att skapa ett extrakt. Observera att Tableau Desktop endast stöder extrakt för Marketo. Du kan uppdatera data genom att uppdatera extraktet. Mer information finns i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm).
        
        Det kan ta lite tid att skapa extrakt, beroende på mängden data som omfattas.

### Bulk API hämtar data för vissa tabeller

Tableau använder bulk-API för att hämta data för tabellerna **Alla aktiviteter**, **Leads**, och **Leads enligt lista - <listnamn>**, vilket minskar antalet API-anrop. Mer information finns i dokumentationen om [Bulk-extrakt](https://developers.marketo.com/rest-api/bulk-extract/) på Marketos webbplats.

Du kan använda tabellerna för daglig API-användning och API-användning per vecka för att övervaka din API-användning.

## Använd acceleratorer

Du kan använda en accelerator för att snabbt ta fram informativa instrumentpaneler som utformats särskilt för viktiga företagsmätvärden i Tableau Desktop och Tableau Cloud. Mer information finns i [Använd acceleratorer för att snabbt visualisera data](https://help.tableau.com/current/pro/desktop/sv-se/accelerators.htm).

## Valen av datumintervall kan påverka prestandan

Det är frestande att samla in så mycket data som möjligt när du gör en analys, men det kan vara tidskrävande att hämta poster från Marketo. Tableau vet inte hur mycket data som finns i ett visst datumintervall förrän data mottas. Av den anledningen bör du först begränsa datumintervallet och sedan expandera efter att du har utvärderat prestandan.

För att ge en fingervisning av hur lång tid det kan ta att hämta data från Marketo utfördes tester med hjälp av en höghastighetsanslutning. I den här tabellen visas hur länge det tog i testmiljön att hämta ett givet antal poster.

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Antal poster</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Hämtningstid</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>1&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>4,5 sekunder</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>10&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>45 sekunder</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>100&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>8&nbsp;minuter</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>1&nbsp;000&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>75&nbsp;minuter</p></td></tr></tbody></table>

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.