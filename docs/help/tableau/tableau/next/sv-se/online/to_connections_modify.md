---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5011d96d73b2479341da11de4acce1c3fbc2b4eeb97f0090eb76c22ed895493
title: Redigera anslutningar på Tableau Cloud
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/to_connections_modify.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f73a4f63e778a14b5a6ce535c85930d978ae54808e5c31a37473b2ac6dd4bdba
description: Edit published data source connection information on Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Redigera anslutningar på Tableau Cloud

Administratörer och ägare av datakällor kan hantera en publicerad datakällas anslutningsinformation. Anslutningsinformationen beskriver datakällan, dess ägare och hur man kommer åt datan. Du kan bädda in inloggningsuppgifter för databasen i anslutningen för att låta användare komma åt data direkt eller för att aktivera schemalagda uppdateringar för extrakt. Alternativt kan du konfigurera anslutningen så att användare uppmanas att logga in. Du kan även ändra servernamnet på molnbaserade data.

Datakällans ägare eller en platsadministratör kan hantera den här informationen direkt på platsen. Du kan till exempel uppdatera taggar eller ändra datakällans ägare utan att behöva publicera datakällan på nytt.

1. Öppna sidan Explore, på platsen som har datakällan du vill modifiera, och filtrerar sedan för att visa Alla datakällor.
    
    ![Explore filtrerade till datakällor](/tableau/next/sv-se/online/sv-se/Img/connections1.png)
    
    Använd filter för att begränsa listan om det finns ett stort antal datakällor.
    
    ![Filteralternativ](/tableau/next/sv-se/online/sv-se/Img/connection_filter.png)
2. Markera kryssrutan bredvid datakällan du vill uppdatera och välj Redigera anslutning på menyn Åtgärder.
    
    **Obs!** Se [Ändra anslutningstypen för en uppdatering för att använda Tableau Cloud](https://help.tableau.com/v0.0/online/sv-se/to_sync_signout_unlink.htm#use_cloud) för att redigera anslutningstypen gällande extraktuppdateringar för onlinescheman som låter dig använda Tableau Cloud istället för Bridge.
3. Uppdatera anslutningsinformationen och klicka på Spara.
    
    Se [Uppdatera data med hjälp av sparade inloggningsuppgifter](https://help.tableau.com/v0.0/online/sv-se/to_fresh_data_saved_credentials.htm), för anslutningar som har stöd för sparade inloggningsuppgifter för att uppdatera data.
    
    **Obs!** Knappen Testa anslutning har inte stöd för Bridge-anslutningar. I stället för att testa anslutningen med den här knappen kan du köra en manuell uppdatering för att testa anslutningen. Mer information om hur du kör en manuell uppdatering finns i [Starta en uppdateringsuppgift manuellt](https://help.tableau.com/v0.0/online/sv-se/to_refresh_extract_manual.htm).
4. Uppdatera sidan Dataanslutningar (tryck på F5 eller Ctrl+R) för att ändringarna ska träda i kraft.