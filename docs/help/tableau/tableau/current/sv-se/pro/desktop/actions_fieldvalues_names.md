---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b159a0e61e3c9a1101af5791e0e6062aeec3ce3feb8d56d5e26b9e18b8adf281
title: Använda fält- och filtervärden i åtgärdsnamn
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a99c65d89c86665ac0e7f69874998c5cc81ebddc6c50bf612801a0c7ae44f9b
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använda fält- och filtervärden i åtgärdsnamn

Förutom att använda fält-, parameter- och filtervärden i webbadresser kan du använda den här informationen som variabler i åtgärdsnamnen. Namnet på åtgärden visas på snabbmenyn när en åtgärd öppnas med den menyn. Att använda fält- och filtervariabler i namnet är användbart för att göra åtgärden specifik för den valda markeringen. I en vy som visar fastighetsinformation kan du namnge en URL-åtgärd som ”Visa satellitbild av <adress>”. När du högerklickar (kontroll-klickar på Mac) på en specifik markering ersätts taggen <Adress> med platsvärdet som är associerat med den markeringen.

1. Börja ange namnet på åtgärden i dialogrutan Lägg till åtgärd.
2. Placera markören där du vill infoga fält- eller filtervärdet.
3. Klicka på pilen till höger om textrutan och välj fältet eller filtret som ska läggas till som variabel. Namnet på fältet eller filtret läggs till mellan vinkelparenteser.
    
    ![En meny som visar olika alternativ för en URL-åtgärd, med Sändningstyp markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/parameter4.png)
    
    Här kan du se ett färdigt exempel på en åtgärd som körs från en verktygstipsmeny:
    
    ![Ett verktygstips med en hyperlänk markerad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/action_name.png)