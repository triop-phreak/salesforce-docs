---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4ea47c63af7bde2371a5ba16ce8290f27b7fdfb1339519aa0f33538f278d2a3
title: Lägga till visualiseringstillägg i arbetsblad
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/viz_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/viz_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 357c8174c664659260c78982cec14b9abe88883b3c3c638dc6bb6c0a9b91a550
description: Add Viz Extensions to a worksheet to extend visual capabilities.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till visualiseringstillägg i arbetsblad

Visualiseringstillägg är webbprogram som kan utöka de inbyggda visualiseringsfunktionerna i Tableau.Tack vare visualiseringstillägg kan användarna interagera med anpassade visualiseringstyper i arbetsblad.

Tilläggen i Tableau utökar funktionerna för arbetsblad med hjälp av webbprogram som skapats av Tableau, Tableaus partner och externa utvecklare i Tableaus community.Om du är en utvecklare och vill skapa egna tillägg bör du läsa [dokumentationen om Tableaus tilläggs-API](https://tableau.github.io/extensions-api/) (på engelska) på GitHub.

Ett visualiseringstillägg liknar ett [tillägg för instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_extensions.htm?_gl=1*uu9rzu*_ga*MTY0NjQ4Mjc3NS4xNzA3NzcyMzUx*_ga_8YLN0SNXVS*MTcxMjE2NjcxNC41NC4xLjE3MTIxNzA1MzUuMC4wLjA.) på så sätt att de båda är webbprogram som finns hos [Tableau Exchange.](https://exchange.tableau.com/sv-SE/)Det skiljer sig från ett tillägg för instrumentpaneler i det avseendet att du lägger till det i ett arbetsblad när du bygger visualiseringen i stället för att lägga till det på en instrumentpanel som ett objekt.

## Lägga till ett visualiseringstillägg i ett arbetsblad

Du kan lägga till ett visualiseringstillägg i ett arbetsblad via kortet Markeringar på två sätt.Om du redan har laddat ner det via Tableau Exchange kan du lägga till det som en lokal fil.Du kan också ladda ner det från Tableau Exchange under tiden du skapar visualiseringen.

### Lägga till ett visualiseringstillägg som en lokal fil

Om du redan har valt och laddat ner ett visualiseringstillägg från Tableau Exchange har det sparats på datorn som en .trex-fil.

1. Öppna en Tableau-arbetsbok och anslut till datakällan.
2. Utöka listrutemenyn Markeringstyp i ett arbetsblad på kortet Markeringar.
3. Välj Lägg till tillägg under Visualiseringstillägg.  
      
    ![Listrutemeny på kortet Markeringar med alternativet Visualiseringstillägg.](/tableau/current/sv-se/public/desktop/sv-se/Img/viz_ext_marks_AddExt.png)
4. Dialogrutan Lägg till ett tillägg visas, och där väljer du Öppna lokala visualiseringstillägg.  
      
    ![Dialogrutan Lägg till ett tillägg med alternativet Öppna lokala visualiseringstillägg.](/tableau/current/sv-se/public/desktop/sv-se/Img/viz_ext_addlocal.png)
5. Navigera till och öppna den sparade .trex-filen.
6. Om du uppmanas till det beviljar eller nekar du visualiseringstillägget tillgång till data i arbetsboken.

Visualiseringstillägget läses in till vyn och markeringstypen ändras till visualiseringstilläggets namn.

### Lägga till ett visualiseringstillägg när du skapar en visualisering

Om du inte redan har valt och laddat ner ett visualiseringstillägg kan du göra det under tiden du skapar visualiseringen.

1. Öppna en Tableau-arbetsbok och anslut till datakällan.
2. Utöka listrutemenyn Markeringstyp i ett arbetsblad på kortet Markeringar.
3. Välj Lägg till tillägg under Visualiseringstillägg.  
      
    ![Listrutemeny på kortet Markeringar med alternativet Visualiseringstillägg.](/tableau/current/sv-se/public/desktop/sv-se/Img/viz_ext_marks_AddExt.png)
4. Dialogrutan Lägg till ett tillägg visas, och där väljer du det visualiseringstillägg som du vill läsa in till arbetsbladet.I det här exemplet läser vi in ett Sankey-diagram som tagits fram av Tableau.  
      
    ![Dialogrutan Lägg till ett tillägg för att söka efter och lägga till ett tillägg från Tableau Exchange.](/tableau/current/sv-se/public/desktop/sv-se/Img/viz_ext_addext.png)
5. Om du uppmanas till det beviljar eller nekar du visualiseringstillägget tillgång till data i arbetsboken.Mer information finns i Tillägg för datasäkerhet, nätverksaktiverade tillägg och tillägg i begränsat läge.
6. Välj Öppna.  
      
    ![Beskrivningssida i Tableau Exchange för Sankey-diagrammet, som utvecklats av Tableau.](/tableau/current/sv-se/public/desktop/sv-se/Img/viz_ext_exchange.png)

Visualiseringstillägget läses in till vyn och markeringstypen ändras till visualiseringstilläggets namn.  
  
![Listrutemeny på kortet Markeringar med Sankey-tillägget förstorat i delen Visualiseringstillägg.](/tableau/current/sv-se/public/desktop/sv-se/Img/viz_ext_add_sankey.png)

## Använda kortet Markeringar för att koda markeringar

Dra fält till kodningsrutorna på kortet Markeringar för att bygga visualiseringen. Utvecklaren avgör vilka kodningsrutor och formateringsalternativ som visas på kortet Markeringar.Läs tilläggsbeskrivningen på Tableau Exchange om du vill ha information om det visualiseringstillägg du läser in.

Om du vill använda Sankey-tillägget följer du de här kodningsanvisningarna:

Sankey-tillägget är konstruerat för att använda tilläggsspecifik kodning för **Nivåer** och **Länkar**.Dessa kan användas med de inbyggda kodningsrutorna Verktygstips och Detaljer på kortet Markeringar för att bygga Sankey-diagrammet på arbetsbladet.

- **Nivå** – Sankey-nivåer representerar de kategoriska dimensioner som Sankey-diagrammet kopplar samman.I det här tillägget kan du inkludera upp till fem diskreta dimensioner som nivåer.
- **Länk** – Sankey-länkar kopplar samman kategorierna i Sankey-diagrammet.Den här kodningen dimensionerar bredden på varje länk utifrån ett numeriskt mätvärde.

## Hantera arbetsbokstillägg

Från och med Tableau 2026.2 kan du visa, ta bort eller ersätta alla tillägg som används i en arbetsbok från ett och samma ställe.

Så här hanterar du tillägg:

1. Välj Analys i verktygsfältet och därefter Hantera arbetsbokstillägg.  
      
    ![Listrutemenyn Analys som visar olika inställningar och alternativet Hantera arbetsbokstillägg markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/vizext_manageextensions.png)
2. Välj det tillägg du vill hantera i dialogrutan Hantera arbetsbokstillägg.  
      
    ![Dialogrutan Hantera arbetsbokstillägg som visar information om valda Sankey-tillägg.](/tableau/current/sv-se/public/desktop/sv-se/Img/vizext_manageextension_dialog.png)
3. Välj en av följande åtgärder:
    
    **Ta bort tillägget**: Välj Ta bort för att ta bort tillägget från arbetsboken.Du kan se var tillägget används för närvarande i dialogrutan Arbetsbokstillägg.Om du tar bort ett tillägg försvinner det från alla arbetsblad, instrumentpaneler och berättelser.Visualiseringar som använder tillägget ändras till den automatiska markeringstypen på kortet Markeringar.
    
    **Byt ut tillägget:** Välj Ersätt för att växla till ett annat tillägg.Välj det tillägg som du vill växla till och välj Bekräfta.När du ersätter ett tillägg ersätts varje instans av tillägget i hela arbetsboken.Tableau försöker bevara dina inställningar där det är möjligt, men inställningarna kan skilja sig åt mellan olika tillägg och versioner.
4. Klicka på OK när du är klar med uppdateringarna.

Obs! Om arbetsboken inte innehåller några tillägg visas meddelandet ”Inga tillägg i den här arbetsboken” i dialogrutan.

## Se till att tillägg tillåts i Tableau Cloud

Om du inte kan lägga till ett visualiseringstillägg kontrollerar du om tillägg tillåts på platsen.En Tableau-administratör måste bevilja tillägg tillstånd att köras på en plats och lägga till nätverksaktiverade tillägg i en godkännandelista.Administratörer bör endast tillåta tillägg som du har testat och litar på.

Mer information om hur du lägger till nätverksaktiverade tillägg i en godkännandelista finns i [Ändra standardinställningarna för en plats i hjälpen för Tableau](https://help.tableau.com/current/server/sv-se/dashboard_extensions_server.htm#change-the-default-settings-for-a-site).

### Datasäkerhet, Tableau-betrodda tillägg och nätverksaktiverade tillägg

Tillägg är webbprogram och de finns i två olika former:

- _Tableau-betrodda tillägg_ har granskats specifikt av och driftsatts på värdar som hanteras av Tableau.Bland dessa finns tillägg som utvecklas och hanteras av Tableau, tillägg som skapats av Tableau Exchange-partner och driftsatts med Tableaus tilläggsgransknings- och värdtjänst samt äldre tillägg i begränsat läge.
- _Nätverksaktiverade tillägg_ hanteras av en tredjepartsvärd.Med de här tilläggen kan utvecklare hantera leveransen av sina tillägg utan Tableaus hjälp.Bland dessa finns tillägg som hanteras direkt av partner för att tillhandahålla bättre produktionsstöd, tillägg som finns och driftsätts inom ert lokala nätverk samt tillägg som kräver kommunikation med tredjepartstjänster utanför Tableau.

Innan du beviljar ett nätverksaktiverat tillägg ska du vara säker på att du litar på utvecklaren och den webbplats som är värd för tillägget.Mer information om URL:en där tillägget finns och vilken typ av dataåtkomst utvecklaren begär finns i dialogrutan Hantera arbetsbokstillägg.  
  
![Dialogrutan Hantera arbetsbokstillägg som visar ett markerat avsnitt med tilläggsinformation.](/tableau/current/sv-se/public/desktop/sv-se/Img/vizext_manageextension_dialog_magnified.png)

Som standard använder tillägg HTTPS-protokollet, vilket garanterar en krypterad kanal för att skicka och ta emot data samt en viss nivå av sekretess och säkerhet.Mer information om datasäkerheten när du använder tillägg finns i [Tillägg och säkerhet – bästa praxis för driftsättning](https://help.tableau.com/current/server/sv-se/security_extensions.htm).

### Tillåta eller neka ett nätverksaktiverat tillägg

Som standard måste nätverksaktiverade tillägg begära tillstånd för att köras.Den här behörighetsdialogrutan innehåller information om den tredjepartsserver som är värd och den dataåtkomstnivå som tillägget kräver.Vi rekommenderar att du granskar den här informationen innan du tillåter att tillägget körs.

Tillägg har vanligtvis tillgång till synliga data i en vy.Ett tillägg kan begära djupare dataåtkomst i arbetsboken genom att begära ”Fullständig dataåtkomst”.Detta kan innefatta åtkomst till fullständiga namn på underliggande data, tabeller och fält från datakällor samt information om anslutningar till datakällor.Innan du tillåter att tillägget körs i arbetsboken bör du granska den deklarerade informationen i dialogrutan för tilläggsbehörighet och bestämma om du vill tillåta eller neka tillägget att köras och komma åt dessa data.

### Återställa dataåtkomst för ett nätverksaktiverat tillägg

Om du väljer att neka i stället för att tillåta i dialogrutan för tilläggsbehörighet läses inte tillägget in till arbetsbladet.Om du litar på tillägget och vill tillåta åtkomst kan du återställa behörigheterna genom att lägga till samma visualiseringstillägg i arbetsboken igen, vilket läser in dialogrutan för behörighet igen.

### Kontrollera att tillägget har åtkomstbehörighet till arbetsboken eller vyn

Om du publicerar en arbetsbok som innehåller ett tillägg bör du kontrollera att tillägget har åtkomst till synliga data i vyn.Synliga data kallas även sammanfattningsdata.Om du vill bevilja sådan åtkomst på Tableau Server eller Tableau Cloud ska du kontrollera att arbetsboken eller vyn tillåter behörigheten Ladda ner sammanfattningsdata.Tillägget laddar inte ned några data.Tillägget behöver bara behörigheten för att kunna interagera med data i vyn.

Behörigheten Ladda ner sammanfattningsdata ska anges på antingen arbetsboks- eller vynivå, beroende på om du valde att visa blad som flikar när du publicerade arbetsboken.Om bladen inte visas som flikar ska behörigheten anges på vynivå.

Tillägget behöver åtkomst till synliga data även om du publicerar arbetsboken eller vyn till Tableau Public.Du kan bevilja behörigheten genom att öppna Inställningar och välja Bevilja åtkomst.

## Kontrollera att JavaScript har aktiverats i Tableau Desktop

Visualiseringstillägg interagerar med data med hjälp av biblioteket i Tableaus tilläggs-API, ett JavaScript-bibliotek.Om du vill använda tillägg kontrollerar du att JavaScript har aktiverats i säkerhetsinställningarna:

Välj Hjälp > Inställningar och prestanda > Ange säkerhet för webbvisning av instrumentpanelen > Aktivera JavaScript.

## Få support för visualiseringstillägg från tredje part och Tableau-partners

Det går inte att få support för tillägg från tredje part och Tableau-partners direkt från Tableau.Men om du behöver hjälp tillhandahåller vissa tilläggsutvecklare en länk till utvecklarwebbplatsen dit du kan vända dig för att få support.

Så här får du hjälp:

1. Leta efter länken till utvecklarwebbplatsen i dialogrutan Hantera arbetsbokstillägg eller på sidan med tilläggsbeskrivningen i Tableau Exchange.
2. Leta reda på tilläggets ID och version i dialogrutan Hantera arbetsbokstillägg.Det är viktigt att tillhandahålla de här uppgifterna till utvecklaren för felsökningsprocessen, eftersom det bekräftar om en föråldrad version används och hjälper till att hitta källan till problemet.
3. Kontakta utvecklaren av tillägget direkt via utvecklarwebbplatsen.

Utvecklare uppmanas att dela med sig av frågor om Extensions API och söka hjälp via [Slack-kanalen DataDev](https://tableau-datadev.slack.com/archives/CHJ9BHKG9)eller [ärenderapporteringen på GitHub](https://github.com/tableau/extensions-api/issues) för Extensions API.