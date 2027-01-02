---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3511fb841c0a6fc11b7708b59ddc45ed9cfb73b3954102346424246ab89047c8
title: Platsens tillgänglighet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/sites_availability.md
canonical_url: https://help.tableau.com/current/server/sv-se/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 165e81e34a04ae0b2e476d09509cdebab0bfd44fcb0e4ba539859ed6582ed55e
description: Activate or suspend a Tableau Server site.
---
[Hoppa till huvudinnehåll](#main-content)

# Platsens tillgänglighet

En plats kan stängas av eller blockeras på grund av en import av platsen som inte fungerade eller på grund av att en serveradministratör väljer att stänga av platsen under en viss tid.

När en plats stängs av kan endast serveradministratören aktivera och göra den tillgänglig igen.

**Obs!** Om en plats blockeras och du inte kan komma åt sidan Platser via servergränssnittet ska du använda kommandot [tsm sites unlock](https://help.tableau.com/current/server/sv-se/cli_sites_tsm.htm#TSMUnlock) för att ändra tillståndet till aktivt.

## Aktivera eller stänga av en plats

1. Klicka på Hantera alla platser på platsmenyn och klicka sedan på Platser.
2. Välj platsen och sedan Åtgärder > Aktivera eller Stäng av.
    
    ![En lista över Tableau-platser med en listrutemeny öppen, med åtgärden Aktivera ... vald.](/tableau/current/sv-se/server/sv-se/Img/sites_activate.png)