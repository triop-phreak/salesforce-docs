---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8cc1afdcf35128922d05bd6335c1ce8bca1a0346e548760ec5d72a640e01ef3d
title: Filteråtgärder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 066ec7519ad6098a49ac8ddd305adb6cc2802f9e4f2726cbf54c4af33c028765
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Filteråtgärder

Filteråtgärder skickar information mellan arbetsblad. Vanligtvis skickar en filteråtgärd information från en vald markering till ett annat blad som visar relaterad information. I bakgrunden skickar filteråtgärder datavärden från relevanta källfält som filter till målbladet.

Tänk dig till exempel en vy som visar försäljningspriserna för hus. När du väljer ett visst hus kan en filteråtgärd visa alla jämförbara hus i en annan vy baserat på försäljningspris och kvadratmeter.

**Titta på en video för att se verkliga exempel på åtgärder. Filteråtgärderna visas efter 2:20.** Videon har ett föråldrat användargränssnitt och ingen nedladdningsbar arbetsbok, men innehållet är fortfarande relevant.

## Skapa eller redigera en filteråtgärd

1. Gör något av följande:
    
    - Välj Arbetsblad > Åtgärder i ett arbetsblad.
    - På en instrumentpanel väljer du Instrumentpanel \>Åtgärder.
        
        Du kan också välja Använd som filter på listrutemenyn i ett instrumentpanelsblad. I dialogrutan Åtgärder visas ”genererat” i standardnamnen för åtgärder som skapats på detta sätt.
        
        ![En meny med alternativ för att använda ett diagram som filter.](/tableau/current/sv-se/pro/desktop/sv-se/Img/filter_actions1.png)
2. I dialogrutan Åtgärder klickar du på Lägg till åtgärd och väljer sedan Filter. Du kan också välja en befintlig åtgärd och sedan välja Redigera.
    
    ![Fönstret Åtgärder med alternativ för att lägga till, redigera eller ta bort åtgärder i ett blad. Menyn Lägg till åtgärder är utökad och alternativet Filter är valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/filteraction1.png)
3. Ange ett namn för åtgärden.
    
    ![En del av dialogrutan Lägg till filteråtgärd, med filternamnet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/filteraction2.png)
    
    **Tips:** Om du planerar att öppna en åtgärd från en verktygstipsmeny använder du ett beskrivande namn så att användarna förstår åtgärdens syfte. I menyn till höger om rutan Namn kan du [infoga variabler som hämtas från värdena i de markerade fälten](https://help.tableau.com/current/pro/desktop/sv-se/actions_fieldvalues_names.htm).
4. Välj ett källblad eller en datakälla. Om du väljer en datakälla eller instrumentpanel kan du välja relaterade blad som du vill öppna åtgärden från.
    
    ![En del av dialogrutan Lägg till filteråtgärd, med alternativen för källblad markerade.](/tableau/current/sv-se/pro/desktop/sv-se/Img/filteraction3.png)
5. Ange hur åtgärden ska köras:
    
    - Hovra – Körs när du hovrar över markeringar i vyn.
    - Välj – Körs när du klickar på markeringar i vyn. Om du vill undvika att köra åtgärden när flera markeringar har valts väljer du också Endast enkelval.
    - Meny – Körs när du högerklickar (Windows) eller Ctrl-klickar (macOS) på en markering i vyn och sedan klickar på ett alternativ på verktygstipsmenyn.
6. Välj ett målblad. När du väljer en instrumentpanel kan du välja ett eller flera kalkylark i den.
    
    ![Avsnittet Målblad i dialogrutan Lägg till filteråtgärd.](/tableau/current/sv-se/pro/desktop/sv-se/Img/filteraction5.png)
7. Ange vad som ska hända när urvalet rensas i vyn:
    
    - **Lämna filtret** – Fortsätter att visa filtrerade resultat på målbladen. (I webbredigeringsläge är detta etiketterat Behåll filtrerade värden.)
    - **Visa alla värden** – Ändrar filtret så att alla värden inkluderas.
    - **Uteslut alla värden** – Ändrar filtret så att alla värden utesluts. Det här alternativet är användbart när du bygger instrumentpaneler som bara visar vissa blad om ett värde i ett annat blad är markerat.
8. Ange de data som du vill visa på målbladen. Du kan filtrera på Alla fält eller Markerade fält.
9. Om du väljer Markerade fält klickar du på en listrutemeny i kolumnen Källfält och väljer ett fält. Välj sedan en måldatakälla och ett fält.
    
    ![En tabell med kolumner för ett källfält, en måldatakälla och ett målfält. En tom cell i tabellen är markerad med texten ”Klicka för att lägga till”.](/tableau/current/sv-se/pro/desktop/sv-se/Img/filteraction_web.png)
    
    **Obs!** Filteråtgärder som är beroende av en [användarfunktion](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm), till exempel USERNAME(), fungerar inte eftersom [säkerhet på radnivå](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters.htm) begränsar åtkomsten till data.

## Förstå tillgängliga målfält

I dialogrutan Lägg till filter är fälten i listrutemenyn Målfält begränsade till datatypen för källfältet. Om du till exempel markerar ett textfält för källan är bara textfält tillgängliga som mål.

Om du är ansluten till en relationell datakälla kan du lägga till bladlänkar mellan datakällor, även om fältnamnen inte stämmer överens. Om en datakälla till exempel har ett Latitudfält medan en annan har ett Lat-fält kan du associera fälten med hjälp av listrutan i dialogrutan Lägg till filter. När du använder en flerdimensionell datakälla måste destinationsbladet använda samma datakälla som källbladet, och käll- och målfältnamnen måste matcha. (I Tableau stöds flerdimensionella datakällor enbart med Windows.)