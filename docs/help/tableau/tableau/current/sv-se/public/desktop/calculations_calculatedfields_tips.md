---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c00c590b1c69c8c9a2f4fe777d6ceb9427b726ef9a52458eaf800aab52005c7
title: Tips på hur man arbetar med beräknade fält i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/calculations_calculatedfields_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b337da54119ad44088209fa8a688d91882e6a627301042d5e0fd623dcc31c2d
description: Tips for working efficiently in the Tableau calculation editor, including drag-and-drop and auto-complete.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Tips på hur man arbetar med beräknade fält i Tableau

För att du ska bli mer effektiv i skapandet och redigeringen av beräknade fält i Tableau får du i den här artikeln ett flertal tips på hur man arbetar i beräkningsredigeraren.

**Obs!** GIF-filerna i det här avsnittet visar en äldre version av användargränssnittet. Rutan **Data** visar inte längre Dimensioner och Mätvärden.

## Dra och släpp fält i beräkningsredigeraren

När du skapar fält i beräkningsredigeraren kan du när som helst dra befintliga fält från rutan Data till redigeraren.

![Skapa ett beräknat fält i Tableau.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_tips1.gif)

## Dra och släpp formler från beräkningsredigeraren till rutan Data

När du anger en beräkning i beräkningsredigeraren kan du framhäva hela eller delar av formeln och dra den till rutan Data för att skapa ett nytt beräknat fält. Du kan sedan byta namn på fältet genom att ange ett namn. Du hittar mer information i [Ad hoc-beräkningar](https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_adhoc.htm).

![Skapa ett beräknat fält i Tableau.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_tips2.gif)

## Använd funktionsreferensen i beräkningsredigeraren

När du anger en beräkning i beräkningsredigeraren kan du använda funktionsreferensen för att bläddra bland alla tillgängliga funktioner i Tableau.

**Öppna funktionsreferensen:**

I beräkningsredigeraren klickar du på triangelikonen på höger sida av redigeraren.

![Skapa ett beräknat fält med operatorer i Tableau.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_tips7.gif)

Lägga till en funktion från referensen till formeln:

I funktionsreferensen dubbelklickar du på en funktion.

![Skapa ett beräknat fält med operatorer i Tableau.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_tips3.gif)

## Utnyttja automatisk ifyllning av formler

När du anger en formel i beräkningsredigeraren föreslår Tableau alternativ för ifyllning i formeln. Tableau föreslår funktioner, fält i datakällan, parametrar, uppsättningar och klasser som börjar på eller innehåller den sträng du anger. Listan över förslag uppdateras i takt med att du skriver.

Lägga till ett objekt från automatisk ifyllning till formeln:

Tryck på returtangenten på tangentbordet för att välja det framhävda förslaget. Du kan använda upp- och nedpilarna på tangentbordet för att flytta mellan objekt i listan över förslag på automatisk komplettering.

![Skapa ett beräknat fält med operatorer i Tableau.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_tips4.gif)

## Dra tabellberäkningar till beräkningsredigeraren för att redigera dem

När du skapar en tabellberäkning kan du dra den till beräkningsredigeraren för att granska eller ändra formeln.

**Redigera tabellberäkning i beräkningsredigeraren:**

1. På menyn **Analys** väljer du **Skapa beräknat fält ...**.
2. Från arbetsbladet drar du tabellberäkningen till beräkningsredigeraren.
3. Klicka på OK när du är klar.

![Skapa ett beräknat fält i Tableau.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_tips5.gif)

## Ändra storlek på texten i beräkningsredigeraren

Du kan justera textstorleken i beräkningsredigeraren när du skapar eller redigerar beräkningar.

**Göra texten i beräkningsredigeraren större:**

Tryck på tangenterna `CTRL` och `+` på tangentbordet (`Command +` på Mac)

**Göra texten i beräkningsredigeraren mindre:**

Tryck på tangenterna `CTRL` och `-` på tangentbordet (`Command -` på Mac).

**Obs!** Textstorleken förblir densamma tills du stänger redigeraren. Nästa gång du öppnar redigeraren är texten i standardstorlek.

## Se vilka blad som använder ett beräknat fält

När du redigerar ett beräknat fält kan du klicka på **Påverkade blad** för att se vilka andra blad som använder fältet. Dessa blad uppdateras när du tillämpar ändringarna.

![En beräkning av tecken på vinst som visas med en varning om att ändringar av beräkningen kan komma att ändra blad 2 och 4.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_tips6.png)

## Formatera tal och datum

> [!TIP]
> 
> **Tips**: Ibland behövs ingen beräkning, bara lite formatering.

Det finns tillfällen då ett tal eller ett datumvärde är korrekt, men inte visas som du vill. Till exempel kanske ett datum visas som 2027/02/02 i stället för som 2 februari 2027. Det krävs ingen datumberäkning för att korrigera detta. I stället [formaterar du helt enkelt datumet](https://help.tableau.com/current/pro/desktop/sv-se/dates_custom_date_formats.htm) så som du vill att det visas.  

På liknande sätt kan resultatet från funktionen `ROUND()` ibland se konstigt ut på grund av datakällan. För att ange hur resultatet ska visas [ställer du in talformatet](https://help.tableau.com/current/pro/desktop/sv-se/formatting_specific_numbers.htm) med önskat antal decimaler.