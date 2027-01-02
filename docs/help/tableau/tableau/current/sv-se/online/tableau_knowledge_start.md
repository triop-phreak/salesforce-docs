---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25edea008960c25ec69d46513e5d9e69220baedfd3367637134b1812b9d4a48c
title: Komma igång med Tableau Knowledge
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/sv-se/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aaad821e8c04c602b7f0d5a17a291422ff35bdd351a8325089c8ea4e3b533eb6
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Komma igång med Tableau Knowledge

Använd den här guiden för att komma igång med Tableau Knowledge.Procedurerna som beskrivs i den här guiden vägleder dig genom de första installationsstegen och förklarar hur du skapar din första kunskapsgraf.

**Obs!** Tableau Knowledge finns för närvarande endast på engelska.

## Licensiering och roller

Tableau Knowledge är tillgängligt på Tableau Cloud+ och Tableau+.

Din Tableau Cloud-platsroll avgör vilka åtgärder du kan utföra:

| Uppgift | Tableau Cloud-platsroll som krävs |
| --- | --- |
| Skapa, ändra eller ta bort en kunskapsgraf | Tableau Cloud-platsadministratör – Creator, Tableau Cloud-platsadministratör – Explorer och Tableau Cloud Creator |
| Skicka frågor till en kunskapsgraf som användare eller via en agent | Tableau Cloud Explorer eller Tableau Cloud Viewer |

**Obs!** Om en användare inte har visningsbehörighet för en viss resurs så visas den inte i användarens kunskapsgraf.

## Aktivera Tableau Knowledge

Tableau Cloud innehåller Tableau Knowledge som en funktion, men den är dold i Tableau Cloud tills du aktiverar den.

Så här aktiverar du Tableau Knowledge:

1. Om du inte har någon Salesforce-organisation skapar du en nu.Mer information om hur du konfigurerar en Salesforce-organisation finns i [Aktivera AI på din Tableau Cloud-plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm).
2. I Tableau Cloud klickar du på Inställningar.
3. Leta upp avsnittet AI-inställningar efter funktion.
4. Leta upp raden där det står Tableau Knowledge.
5. I kolumnen Åtgärder (…) klickar du på ellipsen och ställer in Tableau Knowledge på På.
6. Spara dina inställningar högst upp på sidan Inställningar.
7. Fliken Tableau Knowledge visas i den vänstra navigeringsrutan.

## Öppna startsidan för Tableau Knowledge

Öppna startsidan för Tableau Knowledge genom att klicka på Tableau Knowledge i den vänstra navigeringsrutan.Om den inte finns där, se [Aktivera Tableau Knowledge](#turn-on).Tableau Knowledge öppnas i ett nytt fönster.Du kan återgå till Tableau Cloud genom att klicka på knappen Återgå till Tableau Cloud längst ner på sidan.

## Utforska startsidan för Tableau Knowledge

När du öppnar startsidan för Tableau Knowledge ser du en översikt över dina grafers hälsostatus.Mätvärdena är relevanta _endast_ för den valda kunskapsgrafen.Panelen visar inga data om du inte har skapat eller aktiverat någon graf än.

Den här panelen har flera sektioner:

1. **Kunskapsgrafväljare** – väljaren visar upp till 5 kunskapsgrafer.Standardkunskapsgrafen är först.Om du väljer en graf ändras resten av sidan enligt den valda grafen.Bara en kunskapsgraf kan vara standardkunskapsgrafen.Mer information finns i [Standardkunskapsgraf](https://help.tableau.com/current/online/sv-se/tableau_knowledge_about.htm#default-graph).
    
    **Obs!** Endast de noder som du har behörighet att visa visas i kunskapsgrafen.
2. **Mätvärden** – i avsnittet om mätvärden hittar du följande datapunkter:
    
    - **Kontexttäckning** – den procentandel av entiteter som har minsta möjliga affärssammanhang för att en AI-agent ska kunna tolka och svara på frågor om dem.
    - **Totalt antal noder** – det totala antalet noder som ingår i grafen.
    - **Relationer** – det totala antalet kanter i grafen över alla noder i grafen.
    - **Problem** – antalet problem som väckts för kunskapsgrafen.Använd Tableau Agent för Knowledge för att få förslag eller chattmenyn för att åtgärda problemen och hålla siffran så låg som möjligt.Mer information finns i [Tableau Agent för Knowledge](https://help.tableau.com/current/online/sv-se/tableau_knowledge_about.htm#assistant).
3. **Hälsopoäng** – en procentsats som anger hur sund din kunskapsgraf är.Ju högre talet är, desto bättre.Systemet beräknar den här procentsatsen genom att räkna ut genomsnittet av slutförandegraden för varje objekt i avsnittet Poängkort för kvalitet.
4. **Poängkort för kvalitet** – ger en uppdelning av hälsopoängen.De här mätvärdena utgör hälsopoängen:
    
    - **Certifiering** – publicerade datakällor kräver granskning och certifiering för att bekräfta att de är betrodda.Den här grafen anger procentandelen certifierade källor.
    - **Ägarskap** – varje entitetstyp kräver en ägare.Grafen visar procentandelen ägda tillgångar.
    - **Beskrivningar** – när entiteter har beskrivningar förstår agenterna vad de är till för.Den här grafen visar procentandelen av noderna som har beskrivningar.
    - **Kopplade noder**: Föräldralösa noder förvirrar agenter, medan kopplingar hjälper agenter att förstå relationer mellan noder.Grafen visar procentandelen kopplade noder.
5. **Rekommenderade åtgärder** – en AI-genererad lista med förslag från Tableau Agent för Knowledge om hur du kan förbättra din kunskapsgrafs prestanda.Klicka på valfri knapp för att visa ett problem som kräver din uppmärksamhet.

## Skapa din första kunskapsgraf

1. Klicka på Hantera grafer på startsidan för Tableau Knowledge.
2. Längst upp på sidan Kunskapsgraf klickar du på \+ Skapa graf.
3. Det första steget är att välja de arbetsböcker som ska ingå i grafen.Om du vill ta med en arbetsbok klickar du på fliken Arbetsböcker.Tillgängliga arbetsböcker visas i widgeten.Du kan också söka eller filtrera resultaten i widgeten.Välj en arbetsbok genom att klicka på kryssrutan.
4. Nästa steg är att välja publicerade datakällor som ska tas med i grafen.Om du vill ta med en datakälla klickar du på fliken Publicerade datakällor.Tillgängliga publicerade datakällor visas i widgeten.Du kan också söka eller filtrera resultaten i widgeten.Välj en datakälla genom att klicka på kryssrutan.
5. När du är klar med dina val klickar du på Fortsätt.
6. Ge grafen ett unikt namn i fältet Grafnamn.
7. Lägg till en valfri beskrivning.
8. Klicka på Skapa graf längst ned på sidan.
9. Uppdatera sidan Kunskapsgrafer.Din nya kunskapsgraf visas.Vänta tills den är klar.När den är klar går du vidare till nästa steg: [Ange kunskapsgrafen som standard](#set-as-default).

## Ange kunskapsgrafen som standard

Eftersom du bara har skapat en graf kan du göra den till din standardkunskapsgraf.Mer information finns i [Standardkunskapsgraf](https://help.tableau.com/current/online/sv-se/tableau_knowledge_about.htm#default-graph).

Om du inte ställer in någon standardkunskapsgraf kommer ett felmeddelande visas.Du kan få bort det genom att ange kunskapsgrafen som standard.

Så här anger du kunskapsgrafen som standard:

1. Klicka på Hantera grafer på startsidan för Tableau Knowledge.
2. Sidan visar en sektion med kunskapsgrafen som du skapade.
3. Klicka på menyn Mer (tre lodräta punkter) i den sektionen.
4. Välj Ange som standard.
5. Bekräfta att sektionen för kunskapsgrafen på sidan Hantera grafer visar en Standard\-ikon.

## Navigera i din kunskapsgraf

Från graf- och Explorer-vyerna kan du navigera i kunskapsgrafen och även söka efter en specifik nod eller gå nedåt i grafen och utforska enskilda noder.

**När du är i grafvyn**

Så här söker du efter en nod:

Ange namnet på en nod i sökfältet.När du skriver börjar sökresultaten visas.Om du klickar på något av dem hoppar du direkt till motsvarande nod.

Så här zoomar du in:

Klicka på ikonen + i navigeringsfältet.

Så här zoomar du ut:

Klicka på ikonen - i navigeringsfältet.

Så här går du nedåt:

Dubbelklicka på en nod.

**När du är i Explorer-vyn**

Så här utforskar du grafen:

Grafen representeras som ett vertikalt träd där varje nod är minimerad.Expandera den relevanta noden för att gå nedåt.

Så här söker du efter en nod:

Ange namnet på en nod i sökfältet.När du skriver börjar sökresultaten visas.Om du klickar på något av dem hoppar du direkt till motsvarande nod.

## Lägga till globala företagsinställningar

Globala företagsinställningar gäller för hela kunskapsgrafen.Om du lägger till globala företagsinställningar kan agenter göra följande:

- Förstå hur data används i hela organisationen
- Förtydliga specifik terminologi
- Samordna och förklara principerna som företaget arbetar efter

Du kan bygga en företagsinställning antingen genom att skapa en enda instruktion på naturligt språk eller genom att ladda upp en fil med dina företagsinställningar.Tableau Knowledge genererar en företagsinställning för varje inställning i filen.

Om du använder en fil ska du hålla dig till följande riktlinjer:

- Avgränsa varje företagsinställning med en tom rad – en inställning per stycke.
- Spara filen i något av de format som stöds: PDF, DOCX, TXT, MD eller CSV.

Så här lägger du till en global företagsinställning:

1. Klicka på Hantera grafer på navigeringsmenyn till vänster i Tableau Knowledge.
2. Klicka på knappen Lägg till +.
3. Välj Lägg till företagsinställningar.
4. Välj hur du vill gå vidare.Du kan antingen lägga till en enskild instruktion genom att välja Lägg till inställning eller så kan du välja Ladda upp fil och ladda upp en inställningsfil.
5. Om du valde Lägg till inställning fyller du i fälten som följer:
    
    1. Titel – du kan ge företagsinställningen en titel så att den blir lätt att hitta.
    2. Omfattning - det här fältet kan inte ändras.Det ska stå Alla entiteter (global)
    3. Inställning – lägg till instruktioner för agenten.Exempel: ”När du frågar om intäkter ska du alltid summera TOTAL\_AMOUNT.”
    
    Spara dina inställningar.
6. Om du valde Ladda upp fil:
    
    1. Dra och släpp en fil i uppladdningsfönstret eller hitta filen med knappen Bläddra.
    2. Fyll i fälten som följer:
        
        1. Titel – du kan ge företagsinställningen en titel så att den blir lätt att hitta.
        2. Omfattning – ändra inte, det ska stå Alla entiteter (global)
    
    Spara dina inställningar.

## Anslut din kunskapsgraf till Tableau Model Context Protocol (MCP)

Om du ansluter din kunskapsgraf till Tableau MCP-servern kan Tableau Agent och andra agenter skicka frågor till den.Om du vill komma igång med en Tableau MCP-server läser du guiden [Komma igång](https://tableau.github.io/tableau-mcp/docs/getting-started).

## Läs mer

På startsidan klickar du på knappen Starta rundturen. Den öppnar en skärmrundtur över alla menyelement och ger kontextbaserad hjälp för Tableau Knowledge-sidor.

## Se även

- [Om Tableau Knowledge](https://help.tableau.com/current/online/sv-se/tableau_knowledge_about.htm)
- [Tableau Cloud-hjälp](https://help.tableau.com/current/online/sv-se/tableau-online-home.htm)
- [Tableau Cloud: Tableau MCP Server](https://tableau.github.io/tableau-mcp/docs/intro)
- [Salesforce-hjälp: Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)