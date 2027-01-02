---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e73153c0352c2bd9e3453f7e40b3f1a6162693c538a93d49c9e0471c02b7cd5
title: Lägga till synonymer för Fråga data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/ask_data_synonyms.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/ask_data_synonyms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c36450bc08b2190f7182e3d36005ef12314e21b41276f7fe9932fe190ddb381
description: Viktiga ändringar för Fråga data och Mätvärden
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till synonymer för Fråga data

**Viktiga ändringar för Fråga data och Mätvärden**

Tableaus funktioner Fråga data och Mätvärden fasades ut Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-gpt) (på engelska).

Eftersom andra kan använda annan terminologi än den som används i din datakälla har ägare av datakällor och Tableau-administratörer möjlighet att lägga till synonymer för specifika namn och värden för datafält. De synonymer du anger är tillgängliga i hela organisationen, så att dataanalysen går snabbare och smidigare för alla.

**Obs!** Du kan inte använda synonymer som motsvarar analytiska standardtermer som ”by” eller ”max”. Du kan inte heller skapa synonymer för dessa särskilda datatyper: uppsättningar, klasser, kluster, hierarkier, kombinerade fält, tabellberäkningar eller latitud och longitud.

## Lägga till fält- och värdesynonymer för en specifik datakälla eller lins

1. Gå till [fliken Fråga data för en datakälla eller enskild lins](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_optimize.htm#Changing).
2. Hovra över ett fält i datakällan till vänster och klicka på ikonen Redigera fältinformation (pennan).
    
    ![En lista över fält med redigeringsikonen bredvid ett värde.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_synonyms.png)
3. Ange synonymer för fältnamnet genom att använda textrutan Synonymer.
4. Ange synonymer för fältvärden genom att klicka på pilen i det nedre vänstra hörnet.
    
    ![Ett fönster med information för fältet Bransch, med 85 unika värden minimerade och markerade.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_value_synonyms_collapsed.png)
    
    Därefter använder du sökrutan för att hitta specifika värden och anger synonymer för dem till höger.
    
    ![Ett fönster med information för fältet Bransch, med 85 unika värden expanderade för att visa exempel på branschvärden och deras synonymer. Till exempel visas långivare och kreditföreningar som synonymer för bankbranschen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_value_synonyms_expanded.png)
    
    **Tips:** Hjälp Fråga data tolka användarnas frågor bättre genom att göra synonymerna för fältvärden unika och korta.

## Lägga till synonymer för flera datakällor

När ett fält eller värde har en liknande användning i hela din organisation kan du använda dataroller för att tillämpa samma synonymer över flera datakällor. Dataroller är till exempel ett bra val om alla bolag använder samma namn på avdelningar eller om produktserierna har enhetliga uppsättningar med delprodukter.

Du kan spara mycket tid om du använder dataroller för synonymer, eftersom du kan hantera dem centralt i Tableau Cloud eller Tableau Server. I Fråga data kan du publicera nya dataroller och använda befintliga som skapats i Fråga data eller [Tableau Prep](https://help.tableau.com/current/prep/sv-se/prep_validate_data.htm).

### Publicera synonymer till en ny dataroll

1. Följ stegen för att [lägga till fält- och värdesynonymer](#Add) för en specifik datakälla.
2. Från menyn Dataroll väljer du Publicera dataroll.
3. Ange ett namn för rollen och klicka på Publicera.

### Använda synonymer från en befintlig dataroll

**Obs!** När du tillämpar befintliga dataroller kan du endast välja roller du har åtkomstbehörighet till.

1. Gå till [fliken Fråga data för en datakälla eller enskild lins](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_optimize.htm#Changing).
2. Hovra över ett datafält till vänster och klicka på ikonen Redigera fältinformation (pennan).
    
    ![En lista över fält med redigeringsikonen bredvid ett värde.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_synonyms.png)
3. Från menyn Dataroll väljer du Tillämpa dataroll.
4. Ange sökord för att förfina listan med roller. Välj därefter en roll från listan och klicka på Använd.  
    
    Synonymer från rollen visas gråmarkerade men du kan [redigera dem på den centrala sidan för datarollen](#Edit).
    
    ![Ett fönster med fältinformation som visar synonymer för ”bransch”.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_role_synonyms.png)
    
    Gråmarkerade synonymer måste redigeras på datarollsidan. I det här exemplet kommer ”Area” från en dataroll medan ”Lodrät” är specifik för den aktuella datakällan.

### Ändra eller ta bort en tillämpad dataroll

**Obs!** Du kan inte ändra inbyggda dataroller för geografiska fält som land, län, landskap eller ort.

1. Gå till [fliken Fråga data för en datakälla eller enskild lins](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_optimize.htm#Changing).
2. Hovra över ett fält i datakällan till vänster och klicka på ikonen Redigera fältinformation ![Pennikonen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_edit_pencil.png).
3. Klicka på namnet på den roll som är tillämpad för tillfället och välj antingen Tillämpa en annan dataroll eller Ta bort dataroll.
    
    ![Ett fönster som visar datarollsinformation för fältet Bransch.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_role_menu.png)

### Redigera fältnamns- eller värdesynonymer för en dataroll

1. Gå till [fliken Fråga data för en datakälla eller enskild lins](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_optimize.htm#Changing).
2. Hovra över ett fält i datakällan till vänster och klicka på ikonen Redigera fältinformation ![Pennikonen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_edit_pencil.png).
3. Klicka på namnet på den roll som är tillämpad för tillfället och välj Visa dataroll.
4. På den centrala sidan för datarollen gör du följande:
    - Redigera synonymer för fältnamnet genom att klicka på avsnittet Synonymer högst upp. Därefter lägger du till eller tar bort synonymer i textrutan och klickar på Spara.
        
        ![Synonymgränssnittet med en redigeringsikon.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_role_browser.png)
    - Redigera synonymer för fältvärden genom att klicka på pennikonen bredvid Värden.
        
        ![Redigeringsikonen för datarollvärden.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_role_value_pencil.png)
        
        Därefter redigerar du värden i kolumnen Synonymer och klickar på Spara. För fält med långa listor med värden kan du använda sökrutan till höger för att förfina resultaten.
        
        ![En tabell som listar värden med deras synonymer.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_role_value_edit.png)