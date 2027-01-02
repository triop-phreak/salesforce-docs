---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbfdf7a6242e8dadf6c8e6b7f4e70195dc3b3dec08021e83f5113f10761e0b69
title: Åtgärder och instrumentpaneler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e472c1ae0d31faeafd64a469c156199f0e903f3323a922b8bfab85db33879836
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Åtgärder och instrumentpaneler

Eftersom en instrumentpanel kan innehålla flera vyer kan en enda filter- eller framhävningsåtgärd ha stor effekt.Instrumentpaneler kan också innehålla webbsideobjekt, som du kan köra interaktiva URL-åtgärder mot.

## Använda en vy för att filtrera andra vyer på en instrumentpanel

Låt säga att du har en instrumentpanel som innehåller tre vyer över lönsamheten: en karta, ett stapeldiagram och en tabell med kundnamn.Du kan använda en filteråtgärd för att få en av vyerna på instrumentpanelen, till exempel kartan, att styra filteråtgärden.När användarna väljer en region på kartan filtreras de andra vyerna så att endast data som rör den valda regionen visas.

1. Välj den vy på instrumentpanelen som du vill använda som ett filter.
2. Välj Använd som filter på vyns snabbmeny.Du kan utföra samma åtgärd genom att klicka på ikonen Använd som filter (![En filterikon.](/tableau/current/sv-se/public/desktop/sv-se/Img/action_dashboards3.png)).

![En karta över nordöstra USA i Tableau där delstaterna visas i blått och orange med alternativet att använda som filter.](/tableau/current/sv-se/public/desktop/sv-se/Img/action_dashboards4.png)

Du kan också använda filteråtgärder för att filtrera data från flera datakällor på en instrumentpanel.Mer information finns i [Filtrera data från flera datakällor med hjälp av en parameter](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=sv-se) (på engelska) i Tableaus kunskapsbas.

Mer information om filteråtgärder finns i [Filteråtgärder](https://help.tableau.com/current/public/desktop/sv-se/actions_filter.htm).

## Använda flera vyer för att filtrera andra vyer på en instrumentpanel

På samma sätt som du kan använda en enda vy för att filtrera andra vyer på en instrumentpanel kan du använda flera vyer som ett filter.Knepet är inte bara att använda de här vyerna som filter, utan att förhindra att de själva filtreras.

1. Skapa eller öppna en instrumentpanel som har minst tre vyer.
    
    ![En karta över USA som visar den totala vinsten efter delstat och en tabell som anger de 25 bästa kunderna efter vinst.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_dashboard_multifilter1.png)
2. Välj den första vy som du vill använda som ett filter (t.ex. en karta) och välj Använd som filter på snabbmenyn för vyn.
    
    ![En lista med alternativ för ett kartlager på en instrumentpanel, bland annat alternativen Använd som filter, Visa sidkontroll och Visningsverktygsfält.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_dashboard_multifilter2.png)
3. Öppna snabbmenyn för samma vy igen och välj Ignorera åtgärder.Detta gör så att andra filteråtgärder, inklusive den du snart ska skapa, inte påverkar vyn.
    
    ![En lista med alternativ för en karta på en instrumentpanel, bland annat alternativen Använd som filter, Visa sidkontroll och Visningsverktygsfält, med Ignorera åtgärder markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_dashboard_multifilter3.png)
4. Upprepa steg 2 och 3 för andra vyer som du vill använda som filter.

Nu när markeringar väljs i dessa styrande vyer så filtreras data i en eller fler detaljvyer, utan att andra styrande vyer påverkas.

![En instrumentpanel med en karta över USA visas med Illinois markerat och en textruta med kundinformation som filtreras efter den delstaten.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_dashboard_multifilter4.png)

## Navigera från en vy till en annan vy, instrumentpanel eller berättelse

Med åtgärden Gå till blad kan användarna växla till ett relaterat blad genom att välja en markering eller ett alternativ på en verktygstipsmeny.

**Obs!** Om du vill att användarna ska kunna navigera direkt från en instrumentpanel till en annan, utan att interagera med data, kan [objektet Navigering](https://help.tableau.com/current/public/desktop/sv-se/dashboards_create.htm#Add_objects) vara ett bra alternativ.

1. Välj Instrumentpanel > Åtgärder från instrumentpanelen.
2. Klicka på Lägg till åtgärd i dialogrutan Åtgärder och välj Gå till blad.
    
    ![Dialogrutan Åtgärder med alternativet Gå till blad.](/tableau/current/sv-se/public/desktop/sv-se/Img/go-to-sheet-action-1.png)
3. Ange ett namn för åtgärden.(Om du väljer att köra åtgärden via verktygstipsmenyn är namnet som du anger här det namn som visas i verktygstipset.)
    
    ![Dialogrutan Lägg till navigeringsalternativ för blad.](/tableau/current/sv-se/public/desktop/sv-se/Img/go-to-sheet-action.png)
4. Välj ett källblad som ska initiera åtgärden.
5. Ange hur användare som visar instrumentpanelen ska köra åtgärden.Välj och Meny brukar vara de bästa alternativen för navigeringsåtgärder.
    
    Om du väljer Välj är det ofta bra att välja Endast enkelval så att användarna inte navigerar bort från vyn när flera markeringar valts.
6. För målbladet väljer du navigeringsmålet som ska visas när användarna klickar på markeringar eller menyalternativ i ett verktygstips i källbladet.Klicka sedan på OK.

## Visa en webbsida interaktivt på en instrumentpanel (skapa i Tableau Desktop)

Om du vill visa interaktiv information från webben på en instrumentpanel kan du använda en URL-åtgärd med ett webbsideobjekt.Du kan till exempel ha en instrumentpanel som visar vinsten efter land.Förutom att visa vinstdata på instrumentpanelen vill du även visa kompletterande information om länderna från en webbplats.

**Tips:** Du kan ordna och rikta åtgärder mot olika webbsideobjekt på en instrumentpanel genom att [byta namn på dem](https://help.tableau.com/current/public/desktop/sv-se/dashboards_organize_floatingandtiled.htm#Rename).

1. Dra ett objekt av typen Webbsida till instrumentpanelen och ange en URL.
    
    ![Menyn Objekt på instrumentpanelen med Webbsida markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_dashboard_urlaction4.png)
2. Välj Instrumentpanel > Åtgärder från instrumentpanelen.
3. Klicka på Lägg till åtgärd i dialogrutan Åtgärder och välj Gå till URL.
4. Ange ett namn för länken.Om du väljer att köra åtgärden via en meny, till exempel ett menyalternativ i ett verktygstips, är namnet som du anger här det namn som visas.
    
    ![Lägg till URL-åtgärd på instrumentpanelen med en textruta för att namnge åtgärden.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_dashboard_urlaction1.png)
5. Välj den vy eller datakälla under Källblad som ska initiera åtgärden.Om du till exempel vill att åtgärden ska initieras när en användare klickar på en länk i verktygstipset för en karta så väljer du kartvyn.
6. Ange om åtgärden ska köras när användarna av instrumentpanelen hovrar över eller väljer ett objekt, eller när de väljer ett alternativ på en meny.Du hittar mer information i [Köra åtgärder](https://help.tableau.com/current/public/desktop/sv-se/actions_running.htm).
7. Ange URL:en, inklusive prefixet http:// eller https://, som i `http://www.example.com`.
    
    Du kan använda fältvärden som parametrar i URL:en.Om Country (Land) till exempel är ett fält som används av en vy på instrumentpanelen kan du använda `<Country>` som parameter i URL:en.Mer information finns i [URL-åtgärder](https://help.tableau.com/current/public/desktop/sv-se/actions_url.htm).
    
    ![Lägg till URL-åtgärd på instrumentpanelen med en textruta för att infoga URL:en.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_dashboard_urlaction3.png)
8. Välj Webbsideobjekt som URL-mål och välj objektet som du skapade i steg 1.
    
    När du utlöser åtgärden läses en webbsida automatiskt in på instrumentpanelen i stället för att öppnas i ett separat webbläsarfönster.
    
    ![Instrumentpanel med en länk till en webbsida som leder till Wikipedia-artikeln om Brasilien.](/tableau/current/sv-se/public/desktop/sv-se/Img/dashboard2.png)