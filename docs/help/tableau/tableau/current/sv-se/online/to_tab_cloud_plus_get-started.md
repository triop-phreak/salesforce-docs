---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c06bf36c6c8c4cd196967b5e3ea4c067fe8d9b40f2fd5e2cca0d9322e360213
title: Komma igång med Tableau Cloud+
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68139045912ffa9da23f3d5bb6ffcc032723e53b9440e08dae6bb62b40cb47aa
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Komma igång med Tableau Cloud+-utgåvan

Tableau Cloud+ är tillgängligt för Tableau Cloud. Utgåvan är skräddarsydd för organisationsomfattande användning av AI-driven självbetjäningsanalys. Den omfattar premiumfunktioner som specialanpassats för större eller mer komplexa driftsättningar, som förstklassiga AI-funktioner med Tableau Agent, en gräns på 50 platser, versionsförhandsgranskning och Premier Success för Tableau Cloud.

Tableau Cloud+ har vissa funktioner som måste konfigureras, och i det här avsnittet beskrivs vad du behöver göra för var och en av dem. Vissa är unika för Tableau Cloud+, medan andra även finns i andra versioner av Tableau Cloud. Ett fåtal måste konfigureras i Salesforce.

De första stegen beror på vilken typ av kund företaget är:

- Nya Tableau-kunder
    
    Som ny Tableau Cloud-kund bör du bekanta dig med Tableau Cloud innan du tittar närmare på de unika funktionerna i Tableau Cloud+. Börja med att läsa avsnitten [Komma igång](https://help.tableau.com/current/online/sv-se/to_get_started.htm) och [Om Tableau Cloud+-utgåvan](https://help.tableau.com/current/online/sv-se/to_tab_cloud_plus_features.htm) och följ sedan konfigurationsstegen nedan.
- Befintliga Tableau Cloud-kunder
    
    Befintliga Tableau Cloud-kunder som uppgraderar till Tableau Cloud+ behöver inte göra särskilt mycket när det gäller migrering. Era befintliga platser finns kvar (det finns inget behov av att migrera dem), men vissa unika funktioner i Tableau Cloud+ måste konfigureras.

## Konfigurera Tableau Cloud och Salesforce för Tableau Cloud+-funktioner

Dessa Tableau Cloud+-funktioner måste konfigureras innan de kan användas:

- **Tableau Pulse**: [Konfigurera din plats för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm). (**Obs!** Se till att aktivera Tableau Pulse-sammanfattningar av nyckelmätvärden, vilket beskrivs i samma ämne: [AI i Tableau för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-ai).)
- **Tableau Agent** i Prep, Catalog och webbredigering: [Aktivera AI på din Tableau Cloud-plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm) om du vill aktivera Tableau Agent.
    
    Det kräver konfiguration av varje Tableau Cloud-plats _och_ en Salesforce-organisation som har generativ AI med Einstein konfigurerat. Det kräver också en Data 360-instans.
    
    - En Data 360-instans tillhandahålls för Tableau Cloud+-kunder som inte har någon.
    - För dem som inte har en Salesforce-organisation med Enterprise-licens eller högre tillhandahålls detta som en del av Tableau Cloud+-licensen.
- **Data 360**: Konfigurera Data 360 genom att konfigurera en administratörsanvändare och aktivera Data 360: [Steg 2: Konfigurera en Data Cloud-arkitekt](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#setup_dc_permissions).

Följande funktioner är inte unika för Tableau Cloud+, men bidrar med ytterligare viktiga funktioner i Tableau Cloud-instansen:

- **Data Management**: [Om Data Management](https://help.tableau.com/current/online/sv-se/dm_overview.htm) (Levereras med ett resursblock. Mer information finns i [Resursblock](https://help.tableau.com/current/online/sv-se/to_resource_blocks.htm).)
- **Advanced Management**: [Om Tableau Advanced Management på Tableau Cloud](https://help.tableau.com/current/online/sv-se/itm_intro.htm)
- **Tableau Cloud Manager**: Hantera flera Tableau Cloud-platser med TCM. Tableau Cloud+-kunder får upp till 50 platser. Mer information om hur TCM används finns i [Använda Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_intro.htm).
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): Få ut mesta möjliga av Tableau med expertråd och snabb support.
- [eLearning](https://www.tableau.com/sv-se/learn/training/elearning): Lär dig mer om Tableau i din egen takt med hjälp av onlinekurser.