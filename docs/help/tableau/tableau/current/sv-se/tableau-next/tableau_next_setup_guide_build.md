---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 275fd2786d960d6e3a33172c48e8f01f8d4e7f5ea0b29ceca3b5ff8d501d685c
title: "Steg 7: Bygg ut Tableau Next"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d4b421ff9dfa9abc35a44b96753c70acd83d0c3d74a0504caa97a621e2cef7c
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 7: Bygg ut Tableau Next

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

**Vem utför det här steget?** Alla användare med behörighetsuppsättningen Tableau Next\-administratör, Plattformsanalytiker för Tableau Next eller Självbetjäningsanalytiker för Tableau Next.

**Om det här steget:** När konfigurationen är klar och funktionerna har aktiverats är du och ditt team redo att analysera och agera utifrån data i Tableau Next.

## Skapa arbetsytor

**Varför:** Allt i Tableau Next skapas inom en arbetsyta. En arbetsyta är en flexibel plats, där analytiker kan skapa och återanvända analysresurser för att besvara frågor om data.

Så här går det till

1. På startsidan för Tableau Next klickar du på Ny arbetsyta.
2. Ge arbetsytan ett namn.
3. Lägg till en beskrivning av arbetsytan.

Läs mer: [Analysera data i Tableau Next\-arbetsområden](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## Koppla data till arbetsytor

**Varför:** Tableau Next förlitar sig på data från Data Cloud. Det kan antingen handla om att komma åt befintliga resurser i Data Cloud eller att ladda upp data (till exempel en CSV- eller Excel-fil) från Tableau Next till Data Cloud.

Så här går det till

1. Lägg till en befintlig dataresurs.
    
    1. Klicka på Lägg till på arbetsytans flik och välj Befintlig tillgång.
    2. I fönstret Välj ett objekt att lägga till väljer du de resurser som ska överföras.
    3. Om du vill begränsa sökningen filtrerar du resurserna efter typ eller anger ett namn i sökrutan.
    4. Klicka på Välj.
2. Ladda upp en fil.
    
    1. På en ny arbetsyta: klicka på Anslut till nya data och klicka sedan på Ladda upp filer.
    2. På en befintlig arbetsyta: klicka på Lägg till, välj Nya data och klicka sedan på Ladda upp filer.

Läs mer: [Lägga till data i ett Tableau Next\-arbetsområde](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## Skapa semantiska modeller

**Varför:** Med semantiska modeller kan du samla data i en enda ”sanningskälla” som är tillgänglig överallt i Salesforce. Med hjälp av semantiska modeller kan data tolkas konsekvent överallt i Salesforce eftersom de mappas till standardiserade affärstermer och standardiserad logik.

Så här går det till

1. På arbetsytan klickar du på Lägg till och väljer Ny semantisk modell.
2. Välj det datamodellobjekt som du vill bygga relationer på och klicka på Välj.
3. Om du vill lägga till ytterligare ett dataobjekt klickar du på plusikonen under Dataobjekt.
4. Om du vill koppla ihop dataobjekten baserat på ett gemensamt fält kan du skapa en relation. Det kan du göra manuellt eller så kan du låta Einstein [föreslå relationer](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm) (på engelska) åt dig.
5. Klicka på Visa förslag och granska sedan förslagen och använd dem efter behov. Du kan alltid aktivera eller inaktivera förslag med hjälp av växeln Föreslagna relationer.
6. Bygg vidare på modellen genom att lägga till fler dataobjekt, beräknade fält, parametrar och logiska vyer. Mer information finns i [Strukturera data i en semantisk modell](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm) (på engelska).

**Obs!** Om du vill använda Concierge för att utforska mätvärdesinformation och instrumentpaneler med naturligt språk måste du aktivera beredskap för analysagenten för den semantiska modell som mätvärdet eller instrumentpanelen bygger på.

Läs mer: [Om semantiska modeller](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm) (på engelska)

## Definiera och lägga till mätvärden

**Varför:** Ett mätvärde är ett affärsnyckelvärde som du kan spåra över tid och använda för att utvärdera resultat eller affärsprocesser. Ett mätvärde härleds från ett eller flera mått. Du kan använda en attityd på ett mätvärde (till exempel att upp är bra eller dåligt), aggregering (till exempel summa, icke-kumulativt, genomsnitt, minimum, maximum) och andra affärssammanhang.

Så här går det till

1. Öppna den modell du vill använda för att definiera ett mätvärde på arbetsytan.
2. Om du vill skapa ett nytt mätvärde väljer du Mätvärden i listrutan Nytt.
3. Definiera mätvärdet. Mer information finns i [Skapa ett mätvärde för en semantisk modell i Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm) (på engelska).

Läs mer: [Om mätvärden](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5) (på engelska)

## Skapa visualiseringar och instrumentpaneler

**Varför:** Tableau Next är en plattform för visuell analys. Visualiseringar och instrumentpaneler är viktiga för att analysera data i Tableau Next.

Så här går det till

Arbetet med att skapa visualiseringar och instrumentpaneler är för komplext för att beskrivas i ett enda avsnitt i den här guiden. Läs igenom de här hjälpdokumenten för att få en bild av hur du skapar funktionsrika visualiseringar och instrumentpaneler i Tableau Next.

- [Bygg insiktsfulla visualiseringar i Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    Visualiseringar är visuella representationer av data som diagram eller grafer. En visualisering är ett effektivt sätt att utforska och analysera data. I Tableau Next kan du skapa visualiseringar med omfattande funktioner, filter, beräkningar och åtgärder.

- [Skapa effektiva instrumentpaneler med Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    Tableau Einstein-instrumentpanelen är utformad för att effektivisera arbetsflödet med en tydlig, intuitiv översikt över all viktig information du behöver. Oavsett om du spårar prestandamätvärden, hanterar uppgifter eller övervakar viktiga data samlas allt på ett och samma ställe – instrumentpanelen.

## Dela och bädda in resurser

**Varför:** Dela arbetsytor och resurser med andra användare. Bädda in mätvärden och instrumentpaneler för Tableau Next på Lightning-sidor.

Så här går det till

1. Dela en Tableau Next\-resurs med en användare
    
    1. Klicka på Dela på en arbetsyta, på en instrumentpanel, i en visualisering eller i en semantisk modell.
    2. På fliken Hantera åtkomst anger du namnet på den användare som du vill dela med och väljer sedan användaren.
    3. För arbetsytor väljer du rollen Viewer eller Redigerare för användaren. Det är bara rollen Viewer som är tillgänglig för andra resurstyper.
    4. Klicka på Lägg till.
    5. Stäng delningsalternativen genom att klicka på Klart.
2. Lägg till en Tableau Next\-instrumentpanel på en Lightning-sida
    
    1. På den Lightning-sida där du vill bädda in en instrumentpanel klickar du på ikonen för konfiguration och väljer Redigera sida.
    2. Välj Tableau Next\-instrumentpanel på komponentpaletten i Lightning-appbyggaren och dra komponenten till sidan.
    3. På panelen med komponentegenskaper använder du listrutan för instrumentpanelen för att välja den instrumentpanel som ska bäddas in och konfigurerar resten av egenskaperna.
    4. När du har bäddat in komponenten sparar och aktiverar du Lightning-sidan.
3. Lägg till en Tableau Next\-instrumentpanel på en Lightning-sida
    
    1. På den Lightning-sida där du vill bädda in ett mätvärde klickar du på ikonen för konfiguration och väljer Redigera sida.
    2. Välj Tableau Next\-mätvärde på komponentpaletten i Lightning-appbyggaren och dra komponenten till sidan.
    3. Konfigurera egenskaperna på panelen med komponentegenskaper.
    4. När du har bäddat in komponenten sparar och aktiverar du Lightning-sidan.

Läs mer: [Dela och bädda in](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5) (på engelska)

## Du är klar!

Grattis! Du har skapat analysinnehåll i Tableau Next.

## Resurser

- [Analysera data i Tableau Next\-arbetsområden](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Lägga till data i ett Tableau Next\-arbetsområde](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [Skapa en relation med föreslagna relationer (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [Aktivera beredskap för en analysagent (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [Strukturera data i en semantisk modell](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [Om semantiska modeller (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [Skapa ett mätvärde för en semantisk modell i Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [Om mätvärden (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Bygg insiktsfulla visualiseringar i Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [Skapa effektiva instrumentpaneler med Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [Dela och bädda in (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)