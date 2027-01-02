---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17e1b5e555eae00fb678eef1f27e041d43d9fd6cf83001e49995aa07f3bbbb02
title: Platsens tillgänglighet
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d3ca5479b5be8010fab01f49142fa8ea8d2df9c3e24eb0f5950543f3b35a16b
description: Activate or suspend a Tableau Server site.
---
[Hoppa till huvudinnehåll](#main-content)

# Platsens tillgänglighet

En plats kan stängas av eller blockeras på grund av en import av platsen som inte fungerade eller på grund av att en serveradministratör väljer att stänga av platsen under en viss tid.

När en plats stängs av kan endast serveradministratören aktivera och göra den tillgänglig igen.

**Obs!** Om en plats blockeras och du inte kan komma åt sidan Platser via servergränssnittet ska du använda kommandot [tsm sites unlock](https://help.tableau.com/v0.0/server-linux/sv-se/cli_sites_tsm.htm#TSMUnlock) för att ändra tillståndet till aktivt.

## Aktivera eller stänga av en plats

1. Klicka på Hantera alla platser på platsmenyn och klicka sedan på Platser.
2. Välj platsen och sedan Åtgärder > Aktivera eller Stäng av.
    
    ![En lista över Tableau-platser med en listrutemeny öppen, med åtgärden Aktivera ... vald.](/tableau/next/sv-se/server-linux/sv-se/Img/sites_activate.png)