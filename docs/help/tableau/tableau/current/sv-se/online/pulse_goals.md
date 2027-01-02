---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f0cce93512b0d61b6028fed60fbb4a3f14fd47b0fbe3645ffd053f642508d1f
title: Sätta manuella mål och tröskelvärden med Tableau Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6db82f1689f5ad2c4baef4f1768aef569d252d52d8a93117bb1bfb5e54990c38
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Sätta manuella mål och tröskelvärden med Tableau Pulse

Med Tableau Pulse kan du spåra viktiga mätvärden och få uppdateringar där du arbetar – via e-post eller Slack. Om du ställer in ett mål eller tröskelvärde i Tableau Pulse kan du spåra ett mätvärdes framsteg mot det värdet. För mål visar Tableau Pulse ett mätvärdes förlopp mot målvärdet. Om insikten Tempo mot mål är aktiverad ser du också om mätvärdet förväntas nå målet i slutet av perioden. För tröskelvärden visar Tableau Pulse hur långt mätvärdet är från tröskelvärdet.

Du kan definiera mål och tröskelvärden på två sätt i Tableau Pulse: som en del av datakällan eller manuellt. Mål och tröskelvärden för datakällor ställs in utifrån en mätvärdesdefinition. De här målen och tröskelvärdena är beroende av ett fält från datakällan för att visa ett dynamiskt värde som kan filtreras. Mer information om mål och tröskelvärden för datakällor finns i [Konfigurera mål och tröskelvärden för datakällor](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#ds-goal).

Ett manuellt mål eller tröskelvärde ställs in för ett individuellt mätvärde och är ett enskilt statiskt nummer. Om du ställer in ett manuellt mål eller tröskelvärde för ett mätvärde som har ett mål eller tröskelvärde för en datakälla åsidosätter det manuella värdet datakällans värde. Det manuella målet eller tröskelvärdet du skapar är synligt för alla som visar mätvärdet.

## Skapa ett manuellt mål eller tröskelvärde

När du skapar ett manuellt mål eller tröskelvärde baseras det på filtren som tillämpas på det aktuella mätvärdet. Till exempel har ett mätvärde för hittills denna månad ett månatligt målvärde.

1. Öppna ett mätvärde från ditt e-post- eller Slack-sammandrag eller från Tableau Pulse-startsidan.
2. Välj menyn Åtgärder (...) högst upp till höger.
3. Välj Ställ in mål eller tröskelvärde. Om det finns ett mål eller tröskelvärde för en datakälla är alternativet Åsidosätt mål eller tröskelvärde.
4. För Typväljer du om du vill ange ett mål eller ett tröskelvärde.
5. Ange värdet. Du kan ange positiva nummer, negativa nummer eller 0.
6. Om du anger ett tröskelvärde väljer du om det är ogynnsamt att ligga över eller under tröskelvärdet för Ogynnsamt intervall. Det ogynnsamma intervallet är rödtonat i mätvärdesdiagrammet. När det aggregerade mätvärdet går in i det här intervallet får följarna en varning. Mer information finns i [Få Tableau Pulse-aviseringar](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm).
7. Om du vill ändra etiketten för målet eller tröskelvärdet anger du ett namn under **Etikett för anpassat mål**. Den anpassade etiketten visas i målförloppsindikatorn, i diagrammet och i insikter.
8. Välj Spara.

När ett manuellt mål eller tröskelvärde skapas ser du det i dina Tableau Pulse-sammandrag och på din Tableau Pulse-startsida.

![Ett Tableau Pulse-mätvärde som har uppnått 53,6 % av målet på 30 000. Det är 9 dagar kvar tills detta mål måste uppnås.](/tableau/current/sv-se/online/sv-se/Img/Pulse_goals.png)

Om du vill ändra värdet går du tillbaka till sidan Utforska insikter, väljer menyn Åtgärder (...) och väljer sedan Redigera mål eller tröskelvärde. Du kan även välja Ta bort i dialogrutan Ställ in manuellt mål eller tröskelvärde. Om du redigerar eller tar bort ett mål eller tröskelvärde ändras det målet eller tröskelvärdet för alla användare som följer mätvärdet.

## Hantera vem som kan skapa, redigera eller ta bort ett manuellt mål eller tröskelvärde

Som standard kan alla användare skapa, redigera och ta bort manuella mål och tröskelvärden. Om du har tillgång till att redigera mätvärdesdefinitionen kan du begränsa vem som kan ändra manuella mål och tröskelvärden. Mer information om behörighetsinställningar för mätvärdesdefinitioner finns i [Begränsa redigering för definitioner och manuella mål och tröskelvärden](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#edit-permissions).

## Förstå begränsningar

Du kan inte ställa in manuella mål eller tröskelvärden för mätvärden som har filtrerats till den senaste kompletta perioden. Det inkluderar mätvärden med ett datumintervall för igår, förra veckan, förra månaden, förra kvartalet och förra året.

Om en mätvärdesdefinition redigeras uppdateras även alla mätvärden baserade på den definitionen. Om en definition till exempel redigeras till att använda ett annat mätvärde eller en annan tidsdimension kvarstår de befintliga manuella målen och tröskelvärdena, även om mätvärdesdatan kan ha ändrats. Granska alla befintliga manuella mål eller tröskelvärden för att bekräfta att de fortfarande är logiska i kombination med uppdaterade mätvärdesdata.