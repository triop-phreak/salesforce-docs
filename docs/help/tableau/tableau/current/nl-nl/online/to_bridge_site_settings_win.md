---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e70352b494d077d31015cfae6b43dfa5daa6efdcd19db9f9cae1e9e243b011d
title: De Windows-clientservice wijzigen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_site_settings_win.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_site_settings_win.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0af1cce4c450035e22bb01dc7e25d0607901007286ef76c19f24ce3a717f425f
description: Configure the Tableau Bridge Windows client to run as a service.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Windows-clientservice wijzigen

Om een client in een pool te kunnen opnemen, moet de client als en Windows-service worden uitgevoerd (servicemodus). Standaard wordt een client zodanig ingesteld dat deze als Windows-service wordt uitgevoerd. Zo kan de client door load balancing live query's verdelen en data op de achtergrond vernieuwen, zonder dat er een speciale gebruiker op de computer hoeft te zijn aangemeld. Om een client als Windows-service uit te voeren, moet het Windows-gebruikersaccount waarmee de client wordt uitgevoerd, lid zijn van de lokale beheerdersgroep op de computer.

**Opmerking:** als u eigenaar bent van een databron en de client zelf beheert, wordt uw client niet in de pool opgenomen. Als u echter wilt dat de Bridge-planning (verouderd) op de achtergrond wordt uitgevoerd, zelfs als u niet bent aangemeld op uw computer, moet uw client als Windows-service worden uitgevoerd (servicemodus).

1. Open het Windows-systeemvak en klik op het Bridge-pictogram om de client te openen.
2. Selecteer in het vervolgkeuzemenu de optie Service. Er wordt een aanmeldingsvenster weergegeven.
    
    ![Voer Tableau Bridge doorlopend uit als Windows-service.](/tableau/current/nl-nl/online/nl-nl/Img/to_sync_run_as_service.png)
3. Voer uw lokale beheerdersreferenties in.
    
    In de lijst met Windows-services wordt Bridge als Tableau Bridge-service weergegeven. U kunt dit zien in de Windows-serviceconsole of op het tabblad Services in Taakbeheer.

### Windows-client opnieuw opstarten

De manier waarop u de client opnieuw opstart, is afhankelijk van of de client in de toepassings- of servicemodus wordt uitgevoerd.

- Voor de toepassingsmodus: selecteer Afsluiten in het clientmenu.
- Voor de servicemodus: selecteer Toepassing in het vervolgkeuzemenu met de modi; selecteer vervolgens Afsluiten in het clientmenu. Schakel in het dialoogvenster het selectievakje Client afsluiten en activiteiten stoppen in en klik op Sluiten.
- ![Een dialoogvenster met de melding dat het sluiten van de Tableau Bridge-client de live query en geplande vernieuwingsbewerkingen zal stoppen.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_exit_service.png)

### De koppeling met de Windows-client verwijderen

Klik met de rechtermuisknop op het Bridge-pictogram in het systeemvak van Windows en selecteer Koppeling verwijderen.

![Een menu met de opties Help, Loskoppelen en Afsluiten.](/tableau/current/nl-nl/online/nl-nl/Img/to_sync_unlink.png)

Zie [Het actueel houden van data via Bridge stoppen](https://help.tableau.com/current/online/nl-nl/to_sync_signout_unlink.htm#unlink-effects) voor meer informatie over de optie Koppeling verwijderen.

### Stoppen met het uitvoeren van Bridge als Windows-service

Wijzig de modus om te voorkomen dat de client als service wordt uitgevoerd.

1. Open het Windows-systeemvak en klik op het Bridge-pictogram om de client te openen.
2. Selecteer in het vervolgkeuzemenu met de modi de optie Toepassing.
    
    ![Voer Tableau Bridge uit als toepassing in plaats van als service.](/tableau/current/nl-nl/online/nl-nl/Img/to_sync_revert_to_application.png)

Wanneer de client in de toepassingsmodus wordt uitgevoerd, kunnen live query's en geplande vernieuwingen alleen worden uitgevoerd wanneer de gebruiker is aangemeld bij het Windows-gebruikersaccount op de computer waarop de client wordt uitgevoerd.

### Wijzig de site waaraan een client is gekoppeld

Wanneer u een client wilt gebruiken om inhoud op een andere Tableau Cloud\-site gepubliceerd te houden, kunt u de bestaande client loskoppelen en u vanaf de client bij de nieuwe site verifiëren.

1. Open het Windows-systeemvak en klik op het Bridge-pictogram om de client te openen.
2. Selecteer in het keuzemenu de optie Koppeling verwijderen.
    
    ![Verwijder de koppeling om alle data-informatie te verwijderen en het verzenden van vernieuwingen naar Tableau Cloud te stoppen](/tableau/current/nl-nl/online/nl-nl/Img/to_sync_unlink.png)  
    
    Met het verwijderen van de koppeling verwijdert u de lijst met databronnen die gebruikmaken van Bridge-planningen (verouderd), planningen en verbindingsinformatie van de client.
3. Open het Windows-systeemvak en klik op het Bridge-pictogram om de client te openen.
4. Wanneer u daarom wordt gevraagd, moet u zich met uw beheerdersreferenties aanmelden bij de nieuwe site.
5. Voer een of beide van de volgende handelingen uit om de client te configureren:
    
    - Als deze client databronnen vernieuwt die aan een specifieke client zijn gekoppeld, vraag de eigenaren van de databronnen dan om hun databronnen en vernieuwingsschema's opnieuw te configureren.
    - Als u wilt dat deze client liveverbindingen mogelijk maakt of verbindingen extraheert die gebruikmaken van online planningen, moet u ervoor zorgen dat de nieuwe client deel uitmaakt van de pool. Zie [Pooling-activiteiten configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm) voor meer informatie.

Wanneer u een client loskoppelt, moet u mogelijk ook de Bridge-planningen (verouderd) verwijderen voor de databronnen die de client vernieuwt. De taken voor het vernieuwen van data voor de andere databronnen worden echter nog steeds uitgevoerd door andere geregistreerde clients in de pool.

Zie [Het actueel houden van data via Bridge stoppen](https://help.tableau.com/current/online/nl-nl/to_sync_signout_unlink.htm#unlink-effects) voor meer informatie.