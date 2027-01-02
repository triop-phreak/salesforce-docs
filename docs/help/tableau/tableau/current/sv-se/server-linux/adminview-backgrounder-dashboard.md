---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59cb8ccbdd7deb6bd9e3ca9de26ee17ce31cc794da88ee2e59ea871ba9c56136
title: Instrumentpanel för bakgrundsprocessor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview-backgrounder-dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview-backgrounder-dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b547efee67fb5aae09875de8250001a1333d3e5b79a6606b42299122c75f63c
description: Use the Backgrounder Dashboard to monitor background job counts, status, and queue delays.
---
[Hoppa till huvudinnehåll](#main-content)

# Instrumentpanel för bakgrundsprocessor

Vyn **Instrumentpanel för bakgrundsprocessor** är en översikt över bakgrundsjobben. I den här vyn hittar du mer information om:

- Hur lång tid det tar för ett jobb att köras.
- När bakgrundsprocessorn är upptagen eller överbelastad.
- Jobb som slutfördes framgångsrikt, misslyckades eller avbröts.

Obs! Denna vy inkluderar inte flödeskörningsjobb.

> [!IMPORTANT]
> 
> I tidigare versioner av Tableau Server visades alla administratörsvyer i samma arbetsbok, men på olika flikar. De två nya administratörsvyerna visas däremot som olika arbetsböcker och ingår inte i den befintliga administratörsarbetsboken. Du kan gå till de nya administratörsvyerna från sidan Serverstatus eller Platsstatus:  
> ![Sidan Platsstatus i Tableau Cloud med en lista över platsstatusalternativ, inklusive en instrumentpanel för bakgrundsprocessorn, statistik för oanvänt innehåll och inloggningsbaserad licensanvändning.](/tableau/current/sv-se/server-linux/sv-se/Img/new-admin-views-nav.png)

## Sammanfattning och filter

![En instrumentpanel som innehåller ett linjediagram för en tidsserie med varaktigheten av varje bakgrundsprocessorjobb under de senaste 31 dagarna, kompletterat av ett annat diagram som visar ett histogram över totala jobbkörningstider.](/tableau/current/sv-se/server-linux/sv-se/Img/admin-view-backgrounder-dashboard.png)

**A** - Längst upp finns ett översiktsdiagram som visar antalet jobb som har lyckats, misslyckats eller avbrutits. Du kan klicka på sektionerna i stapeldiagrammet för att filtrera informationen efter jobbstatus. Det här filtret tillämpas på hela vyn och informationen som visas innehåller endast jobb med den jobbstatus som du har valt.

**B** - Du hittar ytterligare filteralternativ genom att klicka på filterikonen. En filterruta visas som låter dig filtrera efter **uppgiftstyp**, **utfört jobb på**, **plats**, **projekt**, **innehållsägare**, **schema** **och bakgrundsprocessor-ID**. Bakgrundsprocessor-ID är unikt för en process med bakgrundsprocessorn. Du kan använda detta för att se information om det arbete som utförs i varje process med bakgrundsprocessorn. När du väljer ett eller flera av dessa filter används de i hela vyn.

![En dialogruta för instrumentpanelsfilter.](/tableau/current/sv-se/server-linux/sv-se/Img/admin-view-backgrounder-dashboard-filters.png)

## Information

Instrumentpanelen för bakgrundsprocessorn har fyra sektioner som var och en visar olika information om jobb. Var och en av dessa sektioner har fler filter i listrutemenyn som du kan tillämpa på den specifika sektionen.

1. **Sektionen längst upp till vänster** ger dig information om jobben med den valda jobbstatusen eller eventuella filter som du har valt med hjälp av rutan Filter. Om inget markeras inkluderas alla jobb.
    
    Informationen som visas varierar också beroende på vilket val du gör med listrutan:
    
    1. **Total drifttid** : Här visas den totala drifttiden för alla jobb med vald jobbstatus och eventuella andra filter som du har valt.
        
        Om du till exempel valde Jobbstatus: Misslyckad och Ärendetyp : Prenumerationer, diagrammet visar alla prenumerationsjobb som misslyckades.
    2. **Antal jobb**: Här visas antalet jobb som kördes för den valda jobbstatusen och eventuella andra valda filter.
    3. **Maximal fördröjning**: Här visas hur länge jobben var i kö innan de kördes.
    
    ![Ett linjediagram som visar den maximala fördröjningen av jobb över tid.](/tableau/current/sv-se/server-linux/sv-se/Img/admin-view-backgrounder-dashboard-top-left-section.png)
2. **Sektionen längst upp till höger** ger dig information om hur upptagen eller överbelastad bakgrundsprocessorn är på en viss dag och tid. Informationen som visas beror dock på vilka filterval du har gjort för jobbstatusen och andra alternativ i filterrutan.
    
    ![Ett färgdiagram som visar hur lång tid varje jobb tar att köra under veckan.](/tableau/current/sv-se/server-linux/sv-se/Img/admin-view-backgrounder-dashboard-top-right-section.png)
    
    Om du klickar på informationsikonen längst upp till höger i den här sektionen visas en färgförklaring.
    
    - Variationerna i den blå färgen korrelerar med antalet jobb som körs under den tidsperioden. Ju mörkare blått, desto fler jobb körs.
    - Variationerna i den orange färgen korrelerar med kötiderna. Ju mörkare orange, desto längre kötid.
    - Med hjälp av båda dessa mätvärden kan du se när bakgrundsprocessorn är upptagen (mörkblå) eller är överbelastad (mörkorange).
    
    ![En färgkarta med två variabler som visar korrelationen mellan kötider och att köra bakgrundsjobb.](/tableau/current/sv-se/server-linux/sv-se/Img/admin-view-backgrounder-dashboard-info-map.png)
3. **Sektionen längst ner till vänster** ger dig körtidsinformation om jobben med den valda statusen eller andra filter som du har valt med rutan Filter. Om inget markeras inkluderas alla jobb. Välj markeringar i de översta sektionerna för att fylla i den här sektionen med information om det valda innehållet.
    
    ![Ett stapeldiagram med total körtid för varje jobb efter titel.](/tableau/current/sv-se/server-linux/sv-se/Img/admin-view-backgrounder-dashboard-bottom-left-section.png)
    
    Markeringarna i listrutan ger dig fler alternativ och informationen som visas ändras i enlighet med detta:
    
    - När **Titel** väljs visas körtidsinformationen för varje enskilt jobb.
    - När **Projekt** väljs visas den totala körtiden för varje projekt.
    - När **Jobbskapare** väljs visas den totala körtiden för jobb som skapats av en specifik användare.
    - När **Plats** väljs visas den totala körtiden för jobb på den specifika Platsen.
    - När **Schema** väljs visas den totala körtiden för jobb som använder det specifika schemat.
4. **Sektionen längst ner till höger** talar om hur lång tid det tog för varje jobb att köras.
    
    ![Ett låddiagram som visar fördelningen av jobbvaraktighet per jobb.](/tableau/current/sv-se/server-linux/sv-se/Img/admin-view-backgrounder-dashboard-botton-right-section.png)