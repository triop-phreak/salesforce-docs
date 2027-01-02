---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7e8f587cafcc181d2649943e15df8110bd2f3a407a3efc0af76ba5c13836cdf
title: Vyacceleration
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/data_acceleration.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/data_acceleration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df8f389fbe05659c366d657f64fe15c04125be534c3b934992998ac8e15541e8
description: Understand View Acceleration to precompute view queries, now retired in Tableau Cloud and Server.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Vyacceleration

**Viktiga ändringar för vyacceleration och dataacceleration i Tableau**

Tableau-funktionen Vyacceleration och API:er för dataacceleration är utfasade. De här funktionerna fasades ut från Tableau Cloud i juni 2026 och från Tableau Server i version 2026.2.

Administratörer och ägare av arbetsböcker som har Creator- eller Explorer-licenser kan accelerera arbetsböcker på Tableau Server. Administratörer kan stänga av enskilda vyer eller stänga av acceleration för sin plats. Vyacceleration läser in vyer snabbare genom att förberäkna och hämta arbetsbokens data i en bakgrundsprocess. Det finns två potentiella flaskhalsar när en vy läses in:

1. Fråga (hämtar data från datakällan).
2. Återgivning (skapar det visuella, t.ex. rita former eller återge en karta).

Hur lång tid det tar att läsa in en arbetsbok beror på den kombinerade tid det tar att utföra dessa två steg. Alla vyer kan dock inte accelereras. Vyacceleration förbättrar prestandan vid det första steget (förfrågningar). Om vyn läses in långsamt av andra skäl än förfrågningar kommer vyacceleration inte att förbättra arbetsbokens prestanda.

När användare skapar anpassade vyer ovanpå en accelererad vy förberäknas de tio mest använda anpassade vyerna automatiskt. De accelererade anpassade vyerna räknas inte in i begränsningen för antal vyer. Anpassade vyer som inte har använts under de senaste 14 dagarna kommer inte att accelereras. Om du direktaccelererar en anpassad vy accelereras både den ursprungliga vyn och den anpassade vyn.

## Accelerera vyn

1. Logga in på en plats i Tableau Server.
2. Gå till den vy du vill accelerera från startsidan eller från sidan Utforska.
3. Klicka på ikonen Accelerera och växla reglaget till Accelerera.

![Fönstret Vyacceleration](/tableau/current/sv-se/server-linux/sv-se/Img/view_acceleration.png)

**Obs!** Om du inaktiverar Accelerera hindrar det användare från att accelerera en vy, men det tar inte bort accelerationsalternativet från vyn.

Du kan även accelerera vyer från arbetsbokssidan på tre olika sätt:

1. Välj önskad vy och därefter Acceleration > På i menyn Åtgärder.  
    ![Alternativet Acceleration i menyn Åtgärder på arbetsbokssidan](/tableau/current/sv-se/server-linux/sv-se/Img/viewacc_3.png)
2. Välj menyn Fler alternativ (...) för önskad vy och därefter Acceleration > På.  
    ![Alternativet Acceleration på radnivå i menyn Fler alternativ på arbetsbokssidan](/tableau/current/sv-se/server-linux/sv-se/Img/viewacc_2.png)
3. Om du vill accelerera alla vyer i arbetsboken väljer du Acceleration > På i menyn Fler alternativ (...).  
    ![Alternativet Acceleration i menyn Fler alternativ på arbetsbokssidan](/tableau/current/sv-se/server-linux/sv-se/Img/viewacc_1.png)

**Obs!** Vyacceleration är inte tillgängligt i Tableau Desktop.

## Identifiera varför vyaccelerationen inte är tillgänglig, avbryts eller är ineffektiv

### Vyaccelerationen är inte tillgänglig

Det finns några scenarion till varför acceleration inte är tillgänglig för en vy.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problem</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lösning</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vyn har inga historiska data för den tidsperiod som krävs för att köra frågor.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Varje gång en vy läses in tar det några minuter innan visualiseringsdata är tillgängliga. För en nyskapad vy ska du läsa in vyn och vänta några minuter innan du försöker accelerera den.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Den historiska tiden det tar att köra frågor för vyn är mindre än 2 sekunder.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Acceleration stöds inte för sådana vyer eftersom acceleration inte avsevärt förbättrar vyns prestanda.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vyn har inte inbäddade inloggningsuppgifter.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">För att förberäkna data måste Tableau automatiskt ansluta till datakällan i bakgrunden utan någon användarinteraktion. Därför stöds vyacceleration endast för arbetsböcker med inbäddade inloggningsuppgifter för anslutning.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vyn har användarbaserade funktioner eller så har vyn en datakälla med användarbaserade funktioner.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">För närvarande stöder Tableau inte acceleration av sådana vyer. Exempel på användarbaserade funktioner är USERDOMAIN() och USERNAME().</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vyns ägare är inaktiv.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ägaren måste vara en aktiv användare för att det ska gå att förberäkna data. Tableau stöder inte acceleration av en vy om dess ägare är inaktiv. <a href="https://help.tableau.com/current/server/sv-se/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Byt ägare</a> till en aktiv användare.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vyns dataaktualitetspolicy är under 2 timmar.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kostnaden för att accelerera vyer som uppdateras så ofta kan vara hög och Tableau vill inte överbelasta din platsens prestanda. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/data_freshness_policy.htm" target="_blank">Skapa en dataaktualitetspolicy</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Platsen har nått gränsen för antalet vyer som kan accelereras.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><a href="https://help.tableau.com/current/server/sv-se/data_acceleration.htm#manage-view-acceleration-on-your-site" target="_blank">Uppdatera platsinställningar</a> för att öka det maximala antalet vyer som kan accelereras eller välj Ingen begränsning.</td></tr></tbody></table>

### Vyaccelerationen avbryts

Det finns några scenarier där accelerationen avbryts.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problem</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lösning</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vyns acceleration avbröts.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/server/sv-se/data_acceleration.htm#view-and-manage-accelerated-workbooks" target="_blank">Återaktivera vyaccelerationen</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Det finns accelerationsjobb som körs i bakgrunden för att förberäkna data för vyn.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Om jobben misslyckas regelbundet avbryts vyn automatiskt. Jobben kan misslyckas i följande fall:</p><ul><li>En vys inloggningsuppgifter har upphört att gälla. <a href="https://help.tableau.com/current/server/sv-se/manage_stored_credentials.htm#update-saved-credentials" target="_blank">Uppdatera vyns inloggningsuppgifter</a>.</li><li>Ägaren av vyn blir inaktiv. <a href="https://help.tableau.com/current/server/sv-se/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Byt ägare</a> till en aktiv användare.</li><li>Vyns datakälla togs bort. Kontakta vyns ägare för att uppdatera datakällan.</li><li>Förberäkningen av data tar för lång tid och avbryts. Vyacceleration har en maximal körtid på 30 minuter. Kontakta vyns ägare för att optimera arbetsboken.</li></ul></td></tr></tbody></table>

### Vyaccelerationen är ineffektiv

Vyacceleration förkortar tiden det tar att köra frågor för en vy. Om tiden det tar att köra frågor inte är flaskhalsen för inläsningstiden kommer du inte att märka en betydande förbättring av prestandan under en visualiseringsinläsning. En vy har vanligtvis också många frågor. Du kan inte accelerera frågor med tillfälliga funktioner som ”now()” eller med relativa datumfilter. Om en vy har en långvarig fråga med tillfälliga funktioner kommer du inte att märka någon förbättring av prestandan under en visualiseringsinläsning.

## Uppdatera accelererade vyer

### Händelsebaserad uppdatering av accelererade vyer

I arbetsböcker som har ett extrakt uppdateras alla accelererade vyer när extraktuppdateringen är klar. När en arbetsbok ompubliceras eller får ett nytt namn uppdateras alla accelererade vyer i arbetsboken.

### Schemabaserad uppdatering av accelererade vyer

Scheman för uppdatering av accelererade vyer kan bara konfigureras om en arbetsbok har minst en livedatakälla.

Accelererade vyer för arbetsböcker som använder livedatakällor uppdateras baserat på arbetsbokens dataaktualitetspolicy. Om det inte finns ett schema för att uppdatera data inställt används standardpolicyn för dataaktualitet. Mer information finns i [Redigera en arbetsboks dataaktualitetspolicy](https://help.tableau.com/current/online/sv-se/data_freshness_policy.htm#edit-a-workbook-data-freshness-policy).

## Hantera vyacceleration på en plats

Som standard är vyacceleration tillåten.

1. Logga in på din plats i Tableau Server.
2. Välj Inställningar i den vänstra rutan.
3. Gå till fliken Allmänt och rulla till avsnittet Vyacceleration.
4. Markera kryssrutan så att Creators och Explorers kan accelerera vyer i sina arbetsböcker. Avmarkera kryssrutan för att inaktivera vyacceleration för platsen.  
    **Obs!** Om du avmarkerar kryssrutan hindrar det användare från att accelerera vyer i sina arbetsböcker, men det tar inte bort accelerationsalternativet från deras vyer.
5. Ange det maximala antalet vyer som kan accelereras för din plats, eller välj Ingen begränsning.  
    ![Inställningar för vyacceleration](/tableau/current/sv-se/server-linux/sv-se/Img/admin_view_acceleration.png)

## Accelerera rekommenderade vyer

Baserat på en arbetsboks frågetid och användning rekommenderar Tableau ibland acceleration för att förbättra prestanda för långsammare och mer populära vyer och instrumentpaneler. Om acceleration är tillgänglig för en vy kan användare rekommendera acceleration för en vy en gång var 30:e dag.

När en användare besöker en vy ser de alternativet att rekommendera acceleration till platsadministratören eller arbetsbokens ägare.

![Fönstret Vyacceleration. Acceleration minskar den initiala inläsningstiden för vyer med långvariga frågor. Skicka en rekommendation till arbetsbokens ägare för att accelerera den här vyn. Knappen Rekommendera acceleration](/tableau/current/sv-se/server-linux/sv-se/Img/view_acceleration_recommend.png)

När platsadministratören eller arbetsbokens ägare besöker samma vy ser de alternativet att accelerera vyn och hur många användare som har rekommenderat acceleration.

![Fönstret Vyacceleration. Acceleration minskar den initiala inläsningstiden för vyer med långvariga frågor. Acceleration rekommenderas av 1 användare](/tableau/current/sv-se/server-linux/sv-se/Img/view_acceleration_recommended.png)

### Hantera vyer som rekommenderats för acceleration

Som platsadministratör kan du se när Tableau har rekommenderat acceleration för en vy:

1. Logga in på Tableau-platsen.
2. Välj Aktiviteter i den vänstra rutan.
3. Leta efter vyer med statusen Rekommenderad i kolumnen Accelerationsstatus. Du kan även använda Filtrera i den högra rutan för att filtrera per vyer med statusen Rekommenderad.

Personliga rekommendationer för acceleration som ägare eller administratör av en arbetsbok:

1. Logga in på Tableau-platsen.
2. Välj menyikonen Konto från det övre högra hörnet på sidan.
3. Välj Mitt innehåll.
4. Välj fliken Prestanda.
5. Välj Accelerera från kolumnen Åtgärder.

## Pausa acceleration automatiskt för att spara resurser

För att spara resurser kan administratörer automatiskt pausa accelerationen för vyer som konsekvent misslyckas. Administratörer kan ange ett tröskelvärde för hur många gånger en accelerationsuppgift kan misslyckas per dag, vecka eller månad innan accelerationen pausas automatiskt.

1. Logga in på Tableau-platsen.
2. Välj Inställningar i den vänstra rutan.
3. Gå till fliken Allmänt och rulla till avsnittet Vyacceleration.
4. Markera Tillåt automatisk inaktivering under Inaktivera accelererade vyer automatiskt för att spara på resurser.
5. Ange antalet misslyckade accelerationer som får inträffa under en viss tidsperiod innan vyaccelerationen avbryts.
6. Välj önskat tidsintervall för urval: dag, vecka eller månad.  
    Om du till exempel anger 25 som antal och Vecka som tidsperiod avbryts vyaccelerationen om det misslyckas mer än 25 gånger under en 7-dagarsperiod.
7. Välj Spara.  
    
    ![Dialogruta för inställning av maximalt antal fel för acceleration](/tableau/current/sv-se/server-linux/sv-se/Img/viewacc_4_Server.png)

## Visa och hantera accelererade arbetsböcker

1. Logga in på Tableau-platsen.
2. Välj Aktiviteter i den vänstra rutan.
3. Välj fliken Accelererade vyer.
4. Välj menyn Åtgärder (...) för att återuppta eller pausa accelerationen för den valda vyn eller de valda vyerna.
![Fliken Accelererade vyer från sidan Aktiviteter](/tableau/current/sv-se/server-linux/sv-se/Img/admin_acceleration_tasks.png)

## Hantera aviseringar om vyacceleration

Administratörer kan bestämma om de ska ta emot aviseringar för vyer som automatiskt inaktiveras.

1. Logga in på Tableau-platsen.
2. Välj Inställningar i den vänstra rutan.
3. Gå till fliken Allmänt och rulla till avsnittet Hantera aviseringar.
4. Om du vill få aviseringar för vyer som automatiskt inaktiveras markerar du rutan Vyacceleration.
5. Välj Spara.

När vyer inaktiveras automatiskt skickas aviseringar till plats- och serveradministratörer. Aviseringen innehåller information om varför vyn inaktiverades och vilken tid vyn inaktiverades. Välj aviseringen för att gå till fliken Accelererade vyer på sidan Uppgifter. Från den här sidan kan administratörer filtrera accelerationsstatusen för att hitta vyer som har inaktiverats automatiskt.

## Förstå användarkontext för förberäkning

Förberäkning för accelererade arbetsböcker utförs med användarkontexten för endast en användare. Denna användare är antingen:

- Arbetsbokens ägare (om det inte finns några användarfilter i arbetsboken eller datakällan, eller om det finns användarfilter i datakällan men datakällan är en publicerad datakälla).  
    – eller –
- Användaren som valdes för att skapa miniatyrbilder förra gången arbetsboken publicerades (om det finns användarfilter i arbetsboken och datakällan inte är en publicerad datakälla).

## Förstå kostnaden för vyacceleration

Aktivering av den här funktionen ökar beräkningsbelastningen och antalet jobb på bakgrundsprocessorn i Tableau Server eftersom vyacceleration hämtar de data som krävs från datakällor i en bakgrundsprocess. Ett bakgrundsjobb körs för att förberäkna data i en aktiverad arbetsbok om något av följande inträffar:

- Arbetsboken och den publicerade datakällan publiceras på nytt (detta inkluderar att den sparas under webbredigering).
- Ett extrakt som används av arbetsboken uppdateras.

Administratörer bör tänka på dessa kostnader innan de aktiverar vyacceleration för många arbetsböcker, eller schemalägger accelerationsjobb för ofta.

- Arbetsböcker som redigeras kraftigt och publiceras igen är eventuellt inte lämpliga eftersom varje återpublicering utlöser en förberäkning. Vi rekommenderar acceleration för arbetsböcker som publiceras för att förbrukas.
- Om en arbetsbok använder flera extrakt utlöser uppdateringen av den förberäkning av data. Därför kan extraktuppdateringar som utförs ofta för aktiverade arbetsböcker orsaka en topp i bakgrundsprocessorns arbetsbelastning. Detta kan hända då vyaccelerationsjobb körs efter att extraktuppdateringen har slutförts.
- Förberäknade data för arbetsböcker lagras som materialiserade vyer i Hyper.