---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76e3c21991944cec46b1ff431e927a8624f05f924b8dfa296623251e0fca97dd
title: Få Tableau Pulse-aviseringar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_alerts.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79e39214cca0f331cda4a003f924b26d71f9cc7723513791fdd388a86bcec301
description: Get Tableau Pulse alerts when important changes happen to metrics that you follow.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Få Tableau Pulse-aviseringar

Tableau Pulse varnar dig när ett mätvärde som du följer går in i ett ogynnsamt intervall eller har en ny ogynnsam trend. De här aviseringarna kommer via e-post, Slack-sammanfattningar och mobilaviseringar så att du inte missar viktiga dataändringar. Om du har ställt in sammanfattningsfrekvensen på varje vecka eller varje månad skickar Tableau Pulse ett e-postmeddelande och ett Slack-meddelande med alla aviseringar som hittas för dagar då du inte får någon sammanfattning.

## Så här identifierar Tableau Pulse aviseringar

En gång var 24:e timme kollar Tableau Pulse efter avisering. Den här kontrollen sker samtidigt som Tableau Pulse genererar mejl och Slack-sammanfattningar. Om en tröskelvärdes- eller trendavisering identifieras inkluderas den i den dagens sammanfattning. Om du enligt schemat inte ska få någon sammanfattning den dagen skickar Tableau Pulse ett aviseringsmejl och ett Slack-meddelande. Dessa meddelanden utanför cykeln skickas vid samma tid på dagen som sammanfattningar normalt skickas. En aviseringsikon visas också under de kommande 24 timmarna på kortet för det aktuella mätvärdet och på mätvärdets sida Utforska insikter tills nästa gång Tableau Pulse kontrollerar om det finns aviseringar.

### Aviseringar om passerat tröskelvärde

För mätvärden med ett definierat ogynnsamt intervall för tröskelvärde varnar Tableau Pulse dig när det aggregerade mätvärdet går in i det ogynnsamma intervallet. Det aggregerade mätvärdet är värdet för hela det tidsintervall som mätvärdet omfattar, till exempel summan av ett mätvärde för månaden. Det här aggregerade värdet visas överst på mätvärdeskortet och sidan Utforska insikter. Vissa mätvärden har diagram som visar icke-kumulativa värden. Om ett av de icke-kumulativa värdena går in i det ogynnsamma intervallet utlöser det ingen avisering om inte ändringen medför att det aggregerade värdet går in i det ogynnsamma intervallet.

Tableau Pulse talar bara om när mätvärdet först går in i det ogynnsamma intervallet. Du får inga ytterligare meddelanden när värdet ligger kvar i det ogynnsamma intervallet. Men om det aggregerade värdet går tillbaka in i ett gynnsamt intervall och sedan åter går in i ett ogynnsamt intervall, då får du en ny avisering.

### Varningar om förändrade trender

Insiktsplattformen i Tableau Pulse övervakar mätvärden för att upptäcka viktiga förändringar i data. Aviseringen om trendförändring är en av de insiktstyper som insiktsplattformen letar efter. Du hittar mer information om Tableau Pulse-insikter i [Insiktsplattformen och insiktstyperna i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_insights_platform_insight_types.htm).

Insiktsplattformen avgör om ett mätvärde uppvisar en ny ogynnsam trend.

- För att en trend ska identifieras som ny måste den skilja sig betydligt från den nuvarande trenden. Förändringen kan vara att den tidigare trenden blir brantare, planar ut eller vänder.
- Det måste finnas en attityduppsättning i mätvärdesdefinitionen för det ska gå att avgöra om värdets upp- eller nedgång är ogynnsam.
- Trendförändringen måste bestå över minst tre perioder. En förändring från gynnsam till ogynnsam riktning över en enda dag utgör ingen trend.

Tableau Pulse meddelar dig inte förrän den dag då trenden först upptäcks. Du får inga nya varningar under tiden som samma trend fortsätter. Eftersom insiktsplattformen tar hänsyn till mönster i data för att identifiera trender får du inga aviseringar om förväntade säsongsvariationer.

Välj märket trendförändring på en mätvärdessida och välj sedan Gå till insikt för att visa information om trenden.

![Märket trendförändring](/tableau/current/sv-se/online/sv-se/Img/pulse_trend_change_badge.png)

Utforska diagrammet för insikten och visa de datapunkter som utgör den ogynnsamma trenden.

![Trendförändringsdiagram](/tableau/current/sv-se/online/sv-se/Img/pulse_trend_change_chart.png)

## Visa nya aviseringar

Aviseringar kommer via e-post och Slack, visas på de mätvärden du följer och skickas som mobilaviseringar.

<table class="table--plain"><thead><tr><th width="30%">Plats</th><th>Aviseringsbeskrivning</th></tr></thead><tbody><tr><td>Mejl och Slack-sammanfattningar</td><td>Aviseringarna visas överst i sammanfattningen. De aviseringar som visas i en sammanfattning är de som identifierades vid den tidpunkt då sammanfattningen genererades. Aviseringar aggregeras inte i vecko- eller månadssammanfattningar.</td></tr><tr><td>Mejl och Slack</td><td>Om Tableau Pulse hittar aviseringar en dag när du enligt schemat inte ska få någon sammanfattning så får du ett e-postmeddelande och ett Slack-meddelande med de aviseringarna.</td></tr><tr><td>Tableaus startsida</td><td>Aviseringar visas i aviseringscentret för Tableau Pulse längst upp på startsidan. Aviseringarna visas i 24&nbsp;timmar tills nästa gång Tableau Pulse kontrollerar om det finns nya ogynnsamma trender.<p><img src="https://help.tableau.com/current/online/sv-se/Img/pulse_homepage_alert_center.png" alt="Aviseringscenter för Tableau Pulse"></p><p>Aviseringsikoner visas också på de mätvärden du följer. Du ser inga aviseringar när du bläddrar eller söker efter mätvärden som du inte följer.</p></td></tr><tr><td>Tableau Mobile</td><td>Du får en mobilavisering om Tableau Mobile är igång på din enhet. Om du avslutar Tableau Mobile-appen helt får du ingen avisering. Om du vill stänga av aviseringarna på mobilenheten ändrar du enhetens aviseringsinställningar för Tableau Mobile.</td></tr></tbody></table>

## Inaktivera aviseringar för ett mätvärde

Du får aviseringar för alla mätvärden som du följer. Du kan inaktivera aviseringar för enskilda mätvärden.

1. Öppna mätvärdet som du vill inaktivera aviseringar för.
2. Välj åtgärdsmenyn (⋯) och välj sedan Inaktivera aviseringar.

Du kan aktivera aviseringar igen genom att välja åtgärdsmenyn och sedan välja Aktivera aviseringar.

## Styra om Tableau Pulse söker efter tröskelvärdes- och trendförändringar

Det finns ingen separat konfiguration för aviseringar i Tableau Pulse. Om ett mätvärde har ett definierat ogynnsamt intervall för tröskelvärde varnar Tableau Pulse när det mätvärdet går in i det ogynnsamma intervallet.

Inställningen för Avisering om trendförändring styr om Tableau Pulse genererar insikter för nya trender och om nya ogynnsamma trender visas som aviseringar för följare. Läs mer om hur du stänger av insiktstyper i [Konfigurera insikter](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#configure-insights).

Om du stänger av den här insiktstypen för en mätvärdesdefinition gäller ändringen för alla mätvärden som bygger på den definitionen. Inställningen stänger också av trendinsikter på sidan Utforska insikter för ett mätvärde. Det finns inget sätt att stänga av aviseringen utan att stänga av insikten.

Om du stänger av insiktstypen tar detta inte omedelbart bort aviseringen från påverkade mätvärden. Aviseringarna tas bort nästa gång Tableau Pulse söker efter förändringar och genererar sammanfattningar, vilket kan ta upp till 24 timmar.