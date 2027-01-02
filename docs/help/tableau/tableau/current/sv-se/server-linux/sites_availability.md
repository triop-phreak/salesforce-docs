---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 602b5bf74e66fd0d9690a1eb5ffd044b3227ee4c0ab7e5d8b73d86f916fb42d2
title: Platsens tillgänglighet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcf6cb20f6c0a3c3e39da9c93e1c39abdb08b1b05a7aa89a3259858fe322510e
description: Activate or suspend a Tableau Server site.
---
[Hoppa till huvudinnehåll](#main-content)

# Platsens tillgänglighet

En plats kan stängas av eller blockeras på grund av en import av platsen som inte fungerade eller på grund av att en serveradministratör väljer att stänga av platsen under en viss tid.

När en plats stängs av kan endast serveradministratören aktivera och göra den tillgänglig igen.

**Obs!** Om en plats blockeras och du inte kan komma åt sidan Platser via servergränssnittet ska du använda kommandot [tsm sites unlock](https://help.tableau.com/current/server-linux/sv-se/cli_sites_tsm.htm#TSMUnlock) för att ändra tillståndet till aktivt.

## Aktivera eller stänga av en plats

1. Klicka på Hantera alla platser på platsmenyn och klicka sedan på Platser.
2. Välj platsen och sedan Åtgärder > Aktivera eller Stäng av.
    
    ![En lista över Tableau-platser med en listrutemeny öppen, med åtgärden Aktivera ... vald.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_activate.png)