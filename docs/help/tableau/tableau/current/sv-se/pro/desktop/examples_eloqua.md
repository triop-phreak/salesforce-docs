---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e008b43cfcd0e59ecab16a9b470bd13a66e984f1028bab9a201fcfc0be37819
title: Oracle Eloqua
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afb29bd6b9ff97336e46add0ffe35b49a4974706502940f00caa3957f49d6b36
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Oracle Eloqua

I den här artikeln beskriver vi hur du ansluter Tableau till Oracle Eloqua och konfigurerar datakällan.

**Obs!** Den här kopplingen ersätter den inaktuella Eloqua-kopplingen som dokumenteras nedan i [Eloqua (inaktuell)](#Eloqua_\(deprecated\)).

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Du måste vara medlem i följande Eloqua-säkerhetsgrupper:
    
    - Avancerade användare – marknadsföring
    - API-användare
- Företagsnamn
- Användarnamn
- Lösenord

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Oracle Eloqua under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    1. Ange Användare, Lösenord och Företag.
    2. Välj **Schema**.
    3. Välj Logga in.
        
        **Obs!** Om Tableau inte kan upprätta anslutningen ska du verifiera att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller Eloqua-administratören.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan **Databas**.
    3. Under Tabell väljer du en tabell eller så använder du sökfältet för att söka efter ett tabellnamn.
    4. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.

Eloqua (inaktuell)

> [!WARNING]
> 
> **Varning:** Oracle Eloqua-kopplingen är från och med version 2023.1. Du kan använda kopplingen fram till att den har fasats ut. När kopplingen har fasats ut kommer den att tas bort från Tableaus användargränssnitt och de datakällor som använder kopplingen slutar fungerar som förväntat. Den inaktuella kopplingen kommer att tas bort 1–2 versioner efter att den nya kopplingen har gjorts tillgänglig.

**Viktigt:** I det här ämnet beskriver vi en inaktuell koppling som kommer att fasas ut i en kommande version. När den inaktuella kopplingen har fasats ut kommer dokumentationen att tas bort.

## Innan du börjar

Sammanställ och bekräfta följande anslutningsinformation innan du börjar:

- Du måste vara medlem i följande Eloqua-säkerhetsgrupper:
    
    - Avancerade användare – marknadsföring
    - API-användare
- Företagsnamn
- Användarnamn
- Lösenord

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Oracle Eloqua under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    1. Ange Företagsnamn, Användarnamn och Lösenord och välj sedan Logga in.
    2. Välj Filtertyp: Relativt datumintervall eller Fast datumintervall och välj eller ange sedan intervallet.
    3. Välj Anslut.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller Eloqua-administratören.
        
        När dina inloggningsingsuppgifter har verifierats kommer Eloqua-kopplingen bara att uppmana dig att autentisera vid behov. Alternativet Logga ut startar autentiseringsprocessen igen.
        
        ![Ett fönster med alternativ för att ansluta till Oracle Eloqua.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example_eloqua_2.png)
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Under Tabell väljer du en tabell och drar den till toppen av arbetsytan.
    3. Välj bladflik för att starta analysen.
        
        När du har valt bladets flik importerar Tableau data genom att skapa ett extrakt. Observera att Tableau Desktop endast stöder extrakt för Eloqua. Du kan uppdatera data genom att uppdatera extraktet. Mer information finns i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm).
        
        Det kan ta lite tid att skapa extrakt, beroende på mängden data som omfattas.

## Använd acceleratorer

Du kan använda en accelerator för att snabbt ta fram informativa instrumentpaneler som utformats särskilt för viktiga företagsmätvärden i Tableau Desktop och Tableau Cloud. Mer information finns i [Använd acceleratorer för att snabbt visualisera data](https://help.tableau.com/current/pro/desktop/sv-se/accelerators.htm).

Valen av datumintervall kan påverka prestandan

Det kan vara frestande att samla in så mycket data som möjligt när man ska göra en analys. Att hämta poster från Eloqua kan dock vara ganska tidskrävande. Tableau vet inte hur mycket data som finns i ett visst datumintervall förrän data mottas. Av den anledningen bör du först begränsa datumintervallet och sedan expandera efter att du har utvärderat prestandan. Du kan ändra datumintervallet på sidan Datakälla. Välj listrutepilen under Anslutningar och välj Redigera anslutning.

En grov uppfattning om hur lång tid det kan ta att hämta data från Eloqua kan du få tack vare tester som utfördes med hjälp av en höghastighetsanslutning. I den här tabellen visas hur länge det tog i testmiljön att hämta ett givet antal poster. Kopplingen hämtar 1000 poster per begäran.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Antal poster</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Hämtningstid</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50&nbsp;662 poster</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3 minuter och 17 sekunder</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95&nbsp;214 rader</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6 minuter och 14 sekunder</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194&nbsp;679 rader</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12 minuter och 55 sekunder</p></td></tr></tbody></table>

Eloqua-gränser

### Fältgränser

Vissa Eloqua-tabeller kan anpassas till att ha mer än 250 fält. Tableau hämtar för tillfället de första 250 fälten och ignorerar de övriga. När du väljer en tabell för händelser, anpassade objekt, kontrakt eller konton visas en varning i Tableau om det finns fler fält än vad Tableau kan hämta.

### Begränsningar för dagliga tabellbegäranden

Varje tabell som begärs av Tableau räknas mot en daglig gräns för Eloqua-begäranden på 2000. När gränsen överskrids kan Eloqua-ansvariga välja att inaktivera Tableau, och om så är fallet kontaktar de kontoägarna. Du kan övervaka din dagliga användning i Eloqua med hjälp av Eloqua Marketing Operations Center.

### Inkrementell uppdatering

Nu kan du implementera inkrementella uppdateringar för alla aktivitetsetiketter (med undantag för ”Aktiviteter – alla”). Mer information finns i [Uppdatera extrakt](https://help.tableau.com/current/pro/desktop/sv-se/extracting_refresh.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.