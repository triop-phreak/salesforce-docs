---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8524c7336033b1fa52b00d375ed12406a4d40d6faeb73d22ea78c9655d635e96
title: Upphör med att hålla data uppdaterad genom Bridge
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc7788085476b9ed90c134dfb5d76623d871646be009c3bb4fe06b536b1ae389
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
    
    ![En datakälla med namnet Globala indikatorer som visas i dataanslutningslistan.](/tableau/current/sv-se/online/sv-se/Img/bridge_network_edit.png)
2. Välj **Tableau Cloud** för att sluta använda Bridge som nätverksanslutningstyp. Välj **Privat nätverk** för att använda Bridge som anslutningstyp.
    
    **Obs**! Alla dataanslutningar relaterade till datakällan måste ändras till samma anslutningstyp.
    
    ![Dialogrutan Redigera dataanslutning med alternativ för att redigera en dataanslutning och välja mellan Tableau Cloud eller ett privat nätverk.](/tableau/current/sv-se/online/sv-se/Img/bridge_network_edit_private.png)

## Andra artiklar i det här avsnittet