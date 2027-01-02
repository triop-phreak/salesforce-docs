---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fdabd273adb12805866b7050e4410881f9054d6efe4c1bf27c8d86687755661b
title: Dynamiska färgintervall
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/Dynamic_Color_Ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/Dynamic_Color_Ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 899015b7e6365c29a0217fceab9070da1cc500f1968096cd215e20d5bbfb02d4
description: Med dynamiska färgintervall kan du länka färgintervall till en parameters värde, vilket gör att du kan visualisera datatrender på ett effektivare sätt
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Dynamiska färgintervall

Med dynamiska färgintervall kan du länka färgintervall till en parameters värde, vilket gör att du kan visualisera datatrender på ett effektivare sätt. Genom att använda parameteråtgärder kan du dynamiskt uppdatera färgintervall baserat på val eller hovringar över markeringar, och du kan länka färgintervallets start-, mitt- och slutpunkter till en parameter. Detta möjliggör inte bara anpassning utan bidrar även till att ignorera avvikande data som kan förvränga färgpaletten. Du kan även synkronisera intervallvärden mellan visualiseringar på en instrumentpanel, vilket leder till snabbare insikter.

## Använda fält och färgpalettyper som stöds

Du kan använda ett dynamiskt färgintervall med kontinuerliga fält, vanligtvis mätvärden. De kan tillämpas på kvantitativa färgpaletter i Tableau, inklusive sekventiella och divergerande färgpaletter.

### Sekventiella färgpaletter

En sekventiell palett innehåller vanligtvis en enda färg, med varierande intensitet. Du måste ange åtminstone de två slutfärgerna i det sekventiella färgintervallet.  
  
![Ett alternativ med en orange sekventiell färgpalett.](/tableau/current/sv-se/public/desktop/sv-se/Img/dcr_sequential.png)

### Divergerande färgpaletter

En divergerande palett är som två sekventiella paletter som delar en färg i mitten men har olika ytterligheter. Den här typen av palett innehåller två värdeintervall där färgens intensitet (hur mörk eller ljus den är) representerar talets storlek, och där själva färgen (orange eller blå) indikerar vilket intervall talet kommer från. Divergerande paletter används oftast för att visa skillnaden mellan positiva och negativa tal.  
  
![Ett alternativ med en röd och blå divergerande färgpalett i Tableau.](/tableau/current/sv-se/public/desktop/sv-se/Img/dcr_divergeng.png)

## Konfigurera ett dynamiskt färgintervall baserat på markeringsval

Från och med Tableau 25.3 kan du automatiskt uppdatera färgintervallet baserat på valda markeringar, vilket eliminerar behovet av separata arbetsflöden för parametrar och parameteråtgärder.

Så här konfigurerar du färgintervallets start-, mitt- och slutpunkter:

1. Välj Färg på kortet Markeringar och välj därefter Redigera färger …
2. Välj Uppdatera vid interaktion i listrutemenyn för önskad intervallpunkt (start, mitt eller slut).
3. Gå tillbaka till visualiseringen och klicka på en markering för att ställa in motsvarande värde för den valda intervallpunkten.

Upprepa den här processen för alla intervallpunkter som du vill uppdatera dynamiskt.  
  
![Dialogrutan Redigera färger med alternativ för att ställa in start, mitt och slut för att uppdatera vid interaktion.](/tableau/current/sv-se/public/desktop/sv-se/Img/dynamic_color_selection.png)

## Konfigurera ett dynamiskt färgintervall med en befintlig parameter

Du kan även konfigurera ett dynamiskt färgintervall i alla kvantitativa, kontinuerliga fält som används i en befintlig parameter.

1. När du har ställt in parametern väljer du Färger på kortet Markeringar.
2. Välj Redigera färger …
3. Expandera listrutan bredvid start- och slutpunkterna i dialogrutan Redigera färger. Du kan välja Automatiskt eller Anpassat, eller så kan du använda en parameter för att ställa in färgintervallet så att det uppdateras dynamiskt med parameteråtgärderna.  
      
    ![Konfigurera ett dynamiskt färgintervall med dialogrutan Redigera färger.](/tableau/current/sv-se/public/desktop/sv-se/Img/dcr_edit_colors.png)

## Koppla ett dynamiskt färgintervall till en parameteråtgärd

Du kan ange valfritt värde i en parameterkontroll för att säkerställa en effektivare färgkontrast. Om du vill ha en mer interaktiv lösning kan du konfigurera parametern så att färgintervallpunkten är knuten till en parameteråtgärd.

1. Det gör du genom att [skapa en parameteråtgärd](https://help.tableau.com/current/pro/desktop/sv-se/actions_parameters.htm#Create) med följande egenskaper:
2. Ställ in Källblad på arbetsbladet eller ett blad på en instrumentpanel.
3. Ställ in Målparameter på den parameter som du vill knyta till det dynamiska färgintervallet.
4. Ställ in Källfält på ett kontinuerligt mätvärde som används för att koda färg.
5. Ställ in Aggregering:
    
    - Använd Minimum eller Första kvartil för färgintervallets start.
    - Använd Maximum eller Tredje kvartil för färgintervallets slut.
6. Se till att Rensa urvalet är inställt på Behåll aktuellt värde. Detta säkerställer att ändringarna i färgpaletten kvarstår mellan interaktionerna.  
      
    ![Dialogrutan Lägg till en parameteråtgärd med ett dynamiskt färgintervall inställt på ett kontinuerligt fält.](/tableau/current/sv-se/public/desktop/sv-se/Img/dcr_parameteraction.png)

Med den här parameteråtgärden uppdateras färgintervallet dynamiskt när du interagerar med markeringar i visualiseringen.

## Förstå begränsningar och extrema fall

Dynamiska färgintervall uppdateras inte i [berättelser](https://help.tableau.com/current/pro/desktop/sv-se/stories.htm).

Om du tar bort parametern som används för det dynamiska färgintervallet ställs intervallvärdet in på det senaste parametervärdet. Nästa gång du redigerar färgen visas ett meddelande med uppmaningen att välja en ny parameter för det dynamiska färgintervallet.