---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 211085ea25453b3541aabf71857ac5978e0fd7b9dbcb5009af96ef5afd7e5d58
title: Ladda ner vyer och arbetsböcker
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/export.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5903e8e2b338ea0f1e15cf6a8621a26f1171c56f44afc9681d2ae26bab0e52d8
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ladda ner vyer och arbetsböcker

**Obs!** Om du vill länka till vyer i andra format i stället för att ladda ner dem hittar du information om detta i [Länk till en PNG, PDF eller CSV för en vy](https://help.tableau.com/v0.0/pro/desktop/sv-se/link_view.htm).Om du använder Tableau Desktop kan du också läsa [Exportera vyer](https://help.tableau.com/v0.0/pro/desktop/sv-se/save_export_image.htm) och [Exportera data](https://help.tableau.com/v0.0/pro/desktop/sv-se/save_export_data.htm).

1. Klicka på Ladda ner högst upp i en vy i Tableau Cloud eller Tableau Server.Alternativt kan du klicka på nedladdningsknappen ![Nerladdningsikonen, som föreställer en rektangel med en pil som pekar nedåt.](/tableau/next/sv-se/pro/desktop/sv-se/Img/download_icon.png) varhelst den visas på sidan.
    
    ![Nerladdningsikonen med alternativet att välja ett format att ladda ner.](/tableau/next/sv-se/pro/desktop/sv-se/Img/export1_92.png)
2. Välj ett nedladdningsformat:
    
    **Obs!** Vilka nedladdningsformat som är tillgängliga för dig beror på behörigheter som har beviljats av ägaren av Tableau-innehållet och platsadministratörer.
    
    ![Snabbmenyn för nerladdning, med alternativet att ladda ner en PowerPoint markerat.](/tableau/next/sv-se/pro/desktop/sv-se/Img/export_pp_online2.png)
    
    - **Bild**: Laddar ner en bild av vyn i .png-format.Alla filter, parametrar eller val som för närvarande används i Tableau återspeglas i den nedladdade bilden.För vyer som innehåller tillägg eller Pulse-objekt läser du [Exportera vyer med tillägg och Pulse-objekt](#Exportin).
    - **Data**: Öppnar en ny flik i webbläsarfönstret och visar vyns data i både sammanfattning och i detalj.Du kan sedan ladda ner data som en fil med kommaseparerat värde (.csv).
        
        Klicka först på det specifika bladet med data du vill ha när du laddar ner från en instrumentpanel.
    - **Korstabell**: Öppnar ett dialogfönster som låter dig välja nedladdningsalternativ.Om du tittat på instrumentpanelen kan du välja ett ark att ladda ner från instrumentpanelen.Under Välj format kan du välja .csv eller Microsoft Excel .xlsx.
        
        För instrumentpaneler listas alla blad, inklusive dolda blad.
        
        Alla filter, parametrar eller val som för närvarande används i Tableau återspeglas i den nedladdade korstabellen.
    - **PDF**: Öppnar ett dialogfönster som låter dig välja nedladdningsalternativ.Under **Inkludera** kan du välja den del av arbetsboken som ska laddas ner.Välj den här vyn, specifika blad i en arbetsbok eller instrumentpanel eller välj alla.Välj Skala för att kontrollera bildens utseende i PDF-filen.Välj Pappersstorlek och -orientering.
        
        Om du laddar ner en instrumentpanel till PDF-format ingår inte webbsideobjekt.
    - **PowerPoint**: Laddar ner valda blad som bilder till individuella bilder i en PowerPoint-presentation.För vyer utan flikar kan du endast välja innehåll som för närvarande är synligt.Dock kan dolda blad som är synliga i en instrumentpanel väljas om du väljer Specifika blad från den här arbetsboken.Om du väljer ett berättelseblad exporteras alla berättelsepunkter som enskilda bilder.
        
        Alla filter, parametrar eller val som för närvarande används i Tableau återspeglas i den exporterade presentationen.Den genererade PowerPoint-filen innehåller en titelbild med namnet på arbetsboken och datumet då filen skapades.Titeln är en hyperlänk som öppnar arbetsboken i Tableau Cloud eller Tableau Server.
    - **Tableau-arbetsbok**: Laddar ner en arbetsbok som sedan kan öppnas med Tableau Desktop.(Som ett alternativ kan du välja Server > Öppna arbetsbok i Tableau Desktop.)
        
        Du har möjligheten att ladda ner arbetsboken till olika versioner av Tableau eller behålla den i sin nuvarande version.Om arbetsboken till exempel behöver öppnas i Tableau Desktop2022.2 ska du välja Tableau 2022.2.Mer information om versionskompatibilitet finns i [Göra arbetsböcker kompatibla med äldre versioner](https://help.tableau.com/v0.0/pro/desktop/sv-se/publish_version_compatibility.htm).
        
        När du laddar ner arbetsböcker och vyer lagras innehållet i .twb- eller .twbx-filen i klartext.Alla data, inklusive filtervärden som kan ge semantiska ledtrådar till data, är läsbara för alla som öppnar filen.

## Exportera vyer med tillägg och Pulse-objekt

Från och med Tableau version 2026.1 har bildexporter i Tableau Cloud stöd för visualiseringstillägg, tillägg för instrumentpaneler och instrumentpanelsobjekt för Pulse för bildnedladdningar, prenumerationer och REST API-exporter.PDF- och PowerPoint-exporter har inte stöd för de här objekten och kan visas som tomma.

### Detta exporteras

- **Tableau Cloud:** endast Tableau-betrodda tillägg och Pulse-objekt ingår i exporter.Nätverksaktiverade tillägg återges inte.
- **Tableau Server:** exporter omfattar innehåll som är tillgängligt via tjänsten för ögonblicksbilder av webbinnehåll enligt organisationens nätverkspolicyer, inklusive nätverksaktiverade tillägg, webbsideobjekt och webbildobjekt.Pulse-objekt stöds inte.
- Tableau Desktop: bildexporter har stöd för tillägg för instrumentpaneler, men inte för visualiseringstillägg.

### Återgivningsstatus och utveckling

- Exporterna speglar den publicerade statusen eller en sparad anpassad vy.Manuella val eller tillfälliga framhävningar bevaras inte.
- Om du använder webbredigering måste du spara arbetsboken innan de här objekten visas i en nedladdning.

### Förbättrade bildexporter för Tableau Server

Från och med Tableau version 2026.3.1 inkluderar Tableau Server tjänsten för ögonblicksbilder av webbinnehåll för bildexport av vyer som innehåller webbåtergivet innehåll på både Windows och Linux.

- **Så här fungerar det:** när en vy innehåller webbåtergivet innehåll som den äldre exporten inte kan få med, så läser tjänsten in vyn med en serverklient och genererar en ögonblicksbild (PNG).
- **Nätverksgränser:** i Tableau Server följer tjänsten organisationens nätverkspolicyer och brandväggsinställningar.
- **TSM-kontroller:** en instans körs som standard.Du kan skala över flera noder eller inaktivera tjänsten för att endast använda äldre exporter.

**Obs!** Att ladda ner extremt stora mängder data kan påverka serverprestandan och nedladdningen kanske inte slutförs.Kontrollera utdata när du kör massexportjobb eller genererar exporter från komplexa vyer.