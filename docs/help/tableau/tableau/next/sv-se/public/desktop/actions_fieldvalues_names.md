---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce00a411bb52e65fc354abf0136369178cd4a594c0a50aed400824f18269ad70
title: Använda fält- och filtervärden i åtgärdsnamn
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a147ed44b400dd1faa8a3f0ddaf3dae7b61c54c5fe093a4890d1a9685727bfc5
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
    
    ![En meny som visar olika alternativ för en URL-åtgärd, med Sändningstyp markerat.](/tableau/next/sv-se/public/desktop/sv-se/Img/parameter4.png)
    
    Här kan du se ett färdigt exempel på en åtgärd som körs från en verktygstipsmeny:
    
    ![Ett verktygstips med en hyperlänk markerad.](/tableau/next/sv-se/public/desktop/sv-se/Img/action_name.png)