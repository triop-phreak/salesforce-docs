---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8236465976c8925cd0d5b33c129cbb3318a0d32ba0894398813a3ddea2712d6
title: Upphör med att hålla data uppdaterad genom Bridge
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58c5fafb11127e882073698f12d75c2422d7fd6412dd1aa3c978b57fefeb1319
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Upphör med att hålla data uppdaterad genom Bridge

Du kan sluta uppdatera data via Tableau Bridge när du kör Bridge-scheman.

När du slutar använda Bridge visas inte längre de vyer som baseras på datakällor för Bridge och en tom sida visas i stället.

Äldre Bridge-scheman har inte stöd för uppdateringar av virtuella anslutningar.

## Ändra anslutningstypen för en uppdatering för att använda Tableau Cloud

Som standard används Bridge av Tableau Cloud när en publicerad datakälla har flera dataanslutningar. Dataanslutningar av olika typer är datakällor som har minst en offentlig molnanslutning och en lokal anslutning. Anslutningstypen gällande extraktuppdateringar kan redigeras för uppdateringsscheman för Bridge till att använda Tableau Cloud istället för Bridge.

Ändra anslutningstyp:

1. Öppna fliken Anslutningar i datakällan och klicka på Redigera anslutning.
    
    ![En datakälla med namnet Globala indikatorer som visas i dataanslutningslistan.](/tableau/next/sv-se/online/sv-se/Img/bridge_network_edit.png)
2. Välj **Tableau Cloud** för att sluta använda Bridge som nätverksanslutningstyp. Välj **Privat nätverk** för att använda Bridge som anslutningstyp.
    
    **Obs**! Alla dataanslutningar relaterade till datakällan måste ändras till samma anslutningstyp.
    
    ![Dialogrutan Redigera dataanslutning med alternativ för att redigera en dataanslutning och välja mellan Tableau Cloud eller ett privat nätverk.](/tableau/next/sv-se/online/sv-se/Img/bridge_network_edit_private.png)

## Andra artiklar i det här avsnittet