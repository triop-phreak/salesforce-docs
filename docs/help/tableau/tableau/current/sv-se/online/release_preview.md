---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b1404828ee61a7487fe5e0edbb2343797c7b366b3d8ed926330af0d924af685
title: Om Tableaus versionsförhandsgranskning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/sv-se/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d66881bda74e841ee32bca59721551dfca39acc81325eae914173a0658a30744
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[Hoppa till huvudinnehåll](#main-content)

# Om Tableaus versionsförhandsgranskning

Från och med april 2025 kan [molnadministratörer](https://help.tableau.com/current/online/sv-se/cloud_manager_admin.htm) skapa platser för versionsförhandsgranskning för att utvärdera de funktionella förändringarna i större nya versioner av Tableau Cloud innan de släpps i produktionsmiljöerna. I det här avsnittet beskrivs scenarier där det är bra att skapa en versionsförhandsgranskningsplats, till exempel för integreringstestning, regelefterlevnad och versionsberedskap. Det innehåller även detaljerade anvisningar om hur du skapar en plats för versionsförhandsgranskning med Tableau Cloud Manager (TCM).

**Obs!** Versionsförhandsgranskning finns bara för kunder med Tableau+. Mer information finns i [Om Tableau+ Bundle](https://help.tableau.com/current/online/sv-se/to_tab_plus_features.htm).

## Komma igång

Med en versionsförhandsgranskningsplats kan administratörer och behöriga användare utvärdera nya funktioner och funktionsförändringar inför produktionsuppgraderingar i Tableau Cloud. De här platserna finns i dedikerade och begränsade förhandsgranskningsmiljöer och uppdateras separat från vanliga Tableau Cloud-platser. Varje förhandsgranskningsplats som du skapar räknas in i de 50 platser som ingår i er utgåva av Tableau+.

Fundera på att skapa en plats för versionsförhandsgranskning för följande scenarier:

- **Integreringstestning:** Testa era unika konfigurationer och integreringar med den kommande versionen. Då blir det lättare att förbereda för ändringar och göra de justeringar som krävs innan de släpps på produktionsplatserna.
- **Regelefterlevnad:** Se till att organisationens analysmetoder och -procedurer uppfyller lagstadgade krav och interna policyer, som GxP och SOX.
- **Versionsberedskap:** Få grepp om vad som är nytt och hur det fungerar så att ni kan utveckla kommunikations-, utbildnings- och implementeringsplaner för slutanvändarna.

## Meddelanden om nya versioner

Moln- och platsadministratörer för versionsförhandsgranskningsplatser får meddelanden inuti produkten på förhandsgranskningsplatsen två veckor före lanseringen och när uppdateringen är klar. Meddelandena innehåller ett preliminärt lanseringsschema och en länk till hjälpdokumentationen för Tableau Cloud.

Versionsdistributionen till förhandsgranskningsplatser sker separat från den vanliga Tableau-lanseringsprocessen. Platser för versionsförhandsgranskning uppdateras med större nya versioner minst två veckor före vanliga Tableau Cloud-platser. Mer information om underhållskommunikation och lanseringsscheman för Tableau Cloud finns i [Systemunderhåll för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_maintenance_schedule.htm).

## Skapa en plats för versionsförhandsgranskning

På samma sätt som med andra platser på klienten kan molnadministratörer skapa en plats för versionsförhandsgranskning med Tableau Cloud Manager (TCM). Gör så här om du vill skapa en plats för versionsförhandsgranskning:

1. Logga in på Tableau Cloud Manager som molnadministratör.
2. Välj Ny plats på sidan Platser.
3. I dialogrutan Ny plats går du till Plats och väljer en plats med prefixet ”Versionsförhandsgranskning” på listrutemenyn. Till exempel `Release Preview - US West - Oregon`.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/release_preview_site_location.png)
4. Fyll i återstående fält i dialogrutan och välj sedan Skapa.

Mer information om hur du hanterar platser i TCM finns i [Lägga till, byta namn på, ta bort eller aktivera platser](https://help.tableau.com/current/online/sv-se/cloud_manager_sites.htm).

## Utforska funktionsändringar med Tableau Release Navigator

Du kan använda instrumentpanelen i Tableau Release Navigator för att utforska ändringar som distribuerats till versionsförhandsgranskningsplatser. De funktioner som ingår syns på instrumentpanelen tills ändringarna släpps till produktionsmiljöerna.

![](/tableau/current/sv-se/online/sv-se/Img/release_preview_navigator.png)

Gör så här om du vill visa funktioner som ingår i versionsförhandsgranskningsplatser:

1. Gå till [Tableau Cloud-versionsinformation](https://help.tableau.com/current/online/sv-se/whatsnew_online.htm) och bläddra ner till instrumentpanelen Tableau Release Navigator. Tänk på att den inbäddade tabellen kan se annorlunda ut beroende på webbläsarens zoomnivå. Om du vill ha en bättre visningsupplevelse kan du se hela instrumentpanelen i [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash).
2. Leta upp \[Versionsförhandsgranskning\] i början av varje objekts beskrivning för att se vilka funktioner som är tillgängliga på versionsförhandsgranskningsplatsen. Uppdateringar av versionsförhandsgranskningen finns längst upp på instrumentpanelen.
3. Om du vill komma åt funktionsspecifik dokumentation väljer eller håller du muspekaren över funktionen. Det visas ett verktygstips med en länk till avsnittet i hjälpen för Tableau Cloud.
    
    **Obs!** Länkar till versionsförhandsgranskning använder en tillfällig URL, till exempel `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`. I de här avsnitten beskrivs kommande funktioner och informationen kan komma att ändras. Den aktuella versionen av Tableau-hjälpen innehåller information om de slutliga funktionerna efter produktionsuppgraderingarna. Exempel: `https://help.tableau.com/**current**/online/en-us/<feature_name>`.