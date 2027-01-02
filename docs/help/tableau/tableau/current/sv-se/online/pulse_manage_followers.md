---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcc972ec9670ca73035a4dce2b9b9fb104a386985ac9afc7241e0dd8c30abb5e
title: Följa mätvärden och hantera följare i Tableau Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf1a1d9bc13cbe2e97dbfac3802d6844dc50180fd791e2f65b6b7624e47f11fa
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Följa mätvärden och hantera följare i Tableau Pulse

Du håller reda på Tableau Pulse-mätvärden genom att följa dem. Följare är specifika för varje enskilt mätvärde, inte för mätvärdesdefinitionen. Det innebär att det går att följa de mätvärden som gäller för en viss roll, och endast få relevanta insikter. När du filtrerar ett mätvärde skapar du ett nytt mätvärde om det inte redan finns ett mätvärde med den unika uppsättningen filter. Följare överförs inte från det mätvärde du senast tittade på, så du måste följa det nya mätvärdet. Mer information om gamla mätvärden finns i [Skapa mätvärden](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#create-metrics).

## Följa mätvärden

1. Öppna mätvärdet som du vill spåra.
2. Välj Följ. Du kan också välja menyn Fler åtgärder (…) från ett mätvärdeskort och välja Följ.

Mätvärdet visas på Tableau Pulse-startsidan och i sammanfattningar. Mer information om hur du konfigurerar sammanfattningar finns i [Hantera Tableau Pulse-sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#manage-digest).

När du följer två eller fler mätvärden tillhandahåller Tableau Pulse en insiktssammanfattning i sammanfattningar och på Tableau Pulse-startsidan, så att du snabbt kan få de senaste uppdateringarna för mätvärdena. För att sammanfattningarna ska visas måste Tableau-administratören aktivera platsinställningen för insiktssammanfattningar. Mer information finns i [Aktivera insiktssammanfattningar för mätvärden](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#pulse-insight-summaries).

## Sluta följa mätvärden

1. Öppna mätvärdet som du inte längre vill följa.
2. Välj Följer. Du kan också välja menyn Fler åtgärder (…) från ett mätvärdeskort och välja Sluta följa.

När du slutar följa ett mätvärde visas det inte längre på Tableau Pulse-startsidan eller i sammanfattningar. Om du följer ett mätvärde som en del av en användargrupp kan du inte sluta följa mätvärdet enskilt. Hela gruppen måste tas bort från följarlistan. Mer information finns i [Ta bort följare](#remove).

## Lägga till följare

Du kan lägga till andra användare eller användargrupper som följare av ett mätvärde.

1. Öppna mätvärdet som du vill lägga till följare till.
2. Tryck på knappen Följare.
3. I sökrutan anger du namnet på användaren eller gruppen som du vill lägga till.
4. Välj Lägg till.

Om du lägger till användare för ett mätvärde som en del av en grupp kommer de användarna inte att kunna ta bort sig själva individuellt. Om du vill att användarna ska ha kontroll över de mätvärden de följer lägger du till dem som individer.

## Ta bort följare

1. Öppna mätvärdet som du vill ta bort följare från.
2. Tryck på knappen Följare.
3. Bredvid följarens namn väljer du Ta bort.

Följare meddelas inte om de tas bort från ett mätvärde, så var försiktig när du tar bort grupper av följare. Om användare inom en grupp får fler sammanfattningar än de vill ha från Tableau Pulse kan de justera sina inställningar för att stänga av sammanfattningar för en kanal eller minska sammanfattningsfrekvensen. Användare kan även stänga av aviseringar för enskilda mätvärden. Mer information finns i [Hantera Tableau Pulse-sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#manage-digest) och [Inaktivera aviseringar för ett mätvärde](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm#turn-off).