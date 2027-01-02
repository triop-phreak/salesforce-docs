---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40cd47a814e669451e0fc1db8ff7aa54f11bb4977d0da3afa56899a6c1cb7604
title: Långsamma vyer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae26ea5b268c4f5f55bce8594646dda8c656c9e28d241176050f77fb45cc49a0
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Incidenter gällande långsamma vyer

Incidenter gällande _långsamma vyer_ utlöses när det tar för lång tid att läsa in en efterfrågad vy.

Som standard kommer en incident om långsam vy att utlösa en varning om det tar minst 1 minut att läsa in en efterfrågad vy.

## Konfigurera tröskelvärden för incidenter gällande långsamma vyer

Du kan ställa in tröskelvärden för incidenter gällande långsamma vyer genom att gå till menyn **Admin**, välja **Konfiguration** och gå till fliken **Incidenter**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Nyckel</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td><b>Allvarsgrad</b></td><td>Obligatoriskt</td><td><p>Se <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels">Allvarsgrad för händelser</a>.</p></td></tr><tr><td><b>Varaktighet</b></td><td>Obligatoriskt</td><td>Minsta varaktighet för att en fråga ska anses vara långsam. Värden anges i sekunder.</td></tr><tr><td><b>Tableau-användare</b></td><td>Obligatoriskt</td><td><p>Detta tröskelvärde kan antingen tillämpas på specifika användare vid vybegäran eller för alla användare. Standard är <b>Alla användare</b>.</p></td></tr><tr><td><b>Innehåll</b></td><td>Obligatoriskt</td><td><p>Innehållet omfattar arbetsböcker och vyer. Detta tröskelvärde kan tillämpas på en enda vy eller alla vyer. Om en arbetsbok anges tillämpas tröskelvärdet på alla vyer i den arbetsboken. Om du vill ange en vy använder du en delad URL. Mer information finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/embed_structure.htm">Så är URL:er för vyer strukturerade</a>.<br>Du kan också utesluta vissa vyer eller arbetsböcker genom att ange undantag.</p><p>Standard är <b>Alla vyer</b>.</p></td></tr></tbody></table>

Endast en incident skapas per vybegäran. Resource Monitoring Tool utvärderar alla incidentutlösare och om flera utlösare matchar en specifik vybegäran rangordnas utlösarna efter prioritet och specificitet. Den högsta rankade utlösaren används för att skapa incidenten.

En utlösare med allvarlighetsgraden kritisk rangordnas till exempel högre än allvarlighetsgraden varning.