---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15dd46147020d00db67235217030db7d61f3f775cf973ec5dd46b1a4efff6928
title: Capaciteit die op de site wordt ingesteld
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cloud_manager_capacity_site.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cac6064d7d8a434ce1e2c63d368f4bd19efd1a6acd0fc8de24f58ff4c535fc4a
description: Understand the fixed site-level capacity limits for storage, extracts, flows, and visualizations.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Capaciteit die op de site wordt ingesteld

Uw Tableau-site wordt gemaakt met capaciteitslimieten om te optimaliseren voor opslag, rendering van visualisaties en de reactiesnelheid van het systeem.

In dit onderwerp worden capaciteiten besproken die op siteniveau zijn vastgelegd. De capaciteiten zijn niet volledig besproken voor alle productlimieten. Zie [Capaciteit beheerd in Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity.htm) voor capaciteiten op tenantniveau die kunnen worden toegewezen aan de sites op de tenant.

## Capaciteit die op siteniveau wordt ingesteld

De volgende capaciteitstypen liggen vast op siteniveau:

- [Opslag](#storage)
- [Extracten - dagelijks, looptijd en geheugengebruik](#extracts)
- [Abonnementen - looptijd en e-mailgrootte](#subscriptions)
- [Flows - gebruikersaanvragen, dagelijkse jobs, looptijd en geheugengebruik](#flows)
- [Visualisaties - time-out, aantal aanvragen, geheugengebruik](#visualizations)
- [Extra API's en opdrachtregelaanroepen](#apis)

### Opslag

Een site beschikt over opslagcapaciteit voor zowel sites als voor individuele inhoud.

- **Siteopslag:** een site wordt geleverd met 1 TB aan opslagcapaciteit. Werkmappen, gepubliceerde databronnen en flows tellen mee voor deze opslagcapaciteit.
    
    **Opmerkingen:**
    
    - Sites met de Enterprise-editie, Tableau+ editie of bestaande sites met de Advanced Management-add-on krijgen 5 TB siteopslag.
    - Door Tableau Bridge gegenereerde extracten zijn van invloed op de opslag van de site. Zie [Capaciteit van een Bridge-site](https://help.tableau.com/current/online/nl-nl/to_bridge_site_capacity.htm) voor meer informatie over welke capaciteitstypen worden beïnvloed door Tableau Bridge.
- **Individuele werkmap, gepubliceerde databron en flowgrootte:** een individuele werkmap, databron (live of extract) of flow die op uw site is gepubliceerd, mag maximaal 25 GB groot zijn. De inhoud mag die grootte niet overschrijden voor optimale prestaties en om andere beperkingen te vermijden, zoals querygebruik en looptijdlimieten.
    
    **Opmerkingen:**
    
    - Als de extractdatabron groter is dan 10 GB, raden wij u aan om een liveverbinding met de database te gebruiken, de data in het extract te aggregeren om de omvang ervan te verkleinen, of incrementele extracten te gebruiken. Het regelmatig opnieuw publiceren of vernieuwen van grote volledige extracten kan veel tijd kosten en is doorgaans een indicatie dat het tijd is voor een efficiëntere strategie voor het vernieuwen van data.
    - Voor extracten die door Tableau Bridge worden gegenereerd, geldt de groottelimiet. Zie [Capaciteit van een Bridge-site](https://help.tableau.com/current/online/nl-nl/to_bridge_site_capacity.htm) voor meer informatie over welke capaciteitstypen worden beïnvloed door Tableau Bridge

### Extracten - dagelijks, looptijd en geheugengebruik

Een site beschikt over een aangewezen capaciteit voor dagelijkse jobs voor extractvernieuwing, looptijd en geheugengebruik.

**Opmerking:** Tableau Bridge-vernieuwingen van ingesloten extracten en virtuele verbindingen hebben invloed op de dagelijkse capaciteit, de looptijdcapaciteit en de geheugencapaciteit van een site. Zie [Capaciteit van een Bridge-site](https://help.tableau.com/current/online/nl-nl/to_bridge_site_capacity.htm) voor meer informatie over welke capaciteitstypen worden beïnvloed door Tableau Bridge.

- **Dagelijkse jobs:** de dagelijkse jobcapaciteit is het aantal gedeelde uren dat elke site per Creator-licentie per dag kan besteden aan het uitvoeren van alle jobs op de site. Deze jobs worden gestart en uitgevoerd door een serverproces, de zogenaamde backgrounder. Een site met meer Creator-licenties krijgt een hogere dagelijkse jobcapaciteit (backgrounder) om aan de behoeften van een grotere sitepopulatie te voldoen.
    
    Bijvoorbeeld:
    
    | Als uw site beschikt over... | vermenigvuldigd met de standaardtijd | Dagelijkse jobcapaciteit |
    | --- | --- | --- |
    | 10 Creator-licenties | 8 uur | Tot **80 uur/dag** |
    | 50 Creator-licenties | 8 uur | Tot **400 uur/dag** |
    
    De dagelijkse jobcapaciteit wordt elke dag om 24:00:00 UTC opnieuw ingesteld.
    
    #### Informatie over extractvernieuwingen
    
    De volgende vernieuwingsjobs tellen onder andere mee voor de dagelijkse jobcapaciteit: volledige en incrementele vernieuwingen en het maken van extracten. Deze kunnen worden gestart door geplande vernieuwingen, handmatige vernieuwingen en bepaalde opdrachtregel- of API-aanroepen.
    
    **Opmerkingen:**
    
    - Zolang uw site nog voldoende tijd heeft om dagelijks te vernieuwen, wordt er een vernieuwingsjob gestart.
    - Sitebeheerders ontvangen e-mailmeldingen wanneer een site 70%, 90% en 100% van de dagelijkse vernieuwingscapaciteit heeft bereikt.
    - Als de dagelijkse vernieuwingscapaciteit van een site is bereikt, worden toekomstige extractvernieuwingen geannuleerd en worden er e-mailmeldingen naar de eigenaren van de inhoud verzonden om hen te informeren over de annulering van de vernieuwing.
- **Looptijd van job:** elk type extractvernieuwingsjob heeft een maximale looptijd van twee uur (120 minuten ofwel 7200 seconden). Als een vernieuwingsjob de maximale looptijd bereikt, wordt er een time-outfout weergegeven. Zie [Tijdlimiet voor extractvernieuwingen](https://help.tableau.com/current/online/nl-nl/schedule_add.htm#timeout) voor meer informatie over deze fout en de manieren waarop u extracten kunt aanpassen om vernieuwingsjobs binnen de capaciteit voor de looptijd te houden.
- **Geheugengebruik voor vernieuwen:** een site mag maximaal 20 GB geheugen gebruiken om een extract te vernieuwen. De hoeveelheid geheugen die nodig is om extracten te vernieuwen, kan variëren afhankelijk van de grootte van het extract en andere factoren.

#### Tips voor het optimaliseren van de capaciteit voor extractvernieuwing

Als u een omgeving met veel extracten beheert, raden we u aan een aantal best practices te volgen om de capaciteit voor uw extractvernieuwingen zo efficiënt mogelijk te benutten.

- **Stop met het vernieuwen van ongebruikte extracten**. Het stoppen van automatische vernieuwingen is een van de beste manieren om capaciteit voor uw site terug te winnen. Dit kan via planningen in Tableau Cloud of via scripts van extracten die niet worden gebruikt. Zie [Taken beheren](https://help.tableau.com/current/online/nl-nl/task.htm) voor meer informatie over het verwijderen van een vernieuwingsplanning.
- **Verminder de frequentie van vernieuwingen**. U kunt ook de frequentie van extractvernieuwingen verlagen om capaciteit voor uw site terug te winnen. U kunt bijvoorbeeld overwegen om een extract niet elk uur te vernieuwen, maar dagelijks of alleen tijdens kantooruren, wanneer nieuwe data het nuttigst zijn. Zie [Taken beheren](https://help.tableau.com/current/online/nl-nl/task.htm) voor meer informatie over het aanpassen van een vernieuwingsplanning.
- **Kies voor incrementeel vernieuwen in plaats van volledig vernieuwen**. Om extracten sneller te vernieuwen, kunt u overwegen om een incrementele vernieuwing van het extract uit te voeren in plaats van een volledige vernieuwing. Zie [Vernieuwingen in Tableau Cloud plannen](https://help.tableau.com/current/online/nl-nl/schedule_add.htm) voor meer informatie.
    
    **Opmerking:** U kunt alleen vanuit Tableau Cloud overschakelen van volledig naar incrementeel vernieuwen als het extract in Tableau Desktop is geconfigureerd voor incrementeel vernieuwen voordat het extract werd gepubliceerd. Zie [Een incrementele extractvernieuwing configureren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm#incremental) in de Help voor Tableau-gebruikers voor meer informatie over incrementeel vernieuwen.
- **Gebruik liveverbindingen in plaats van extractverbindingen**. Voor weergaven, dashboards en werkmappen waarvan de data regelmatig moeten worden bijgewerkt, kunt u overwegen de databron zo in te stellen dat er een liveverbinding wordt gebruikt in plaats van een extractverbinding.
- **Optimaliseer de data in het extract**. U kunt extracten ook sneller vernieuwen door de prestaties van een extract te verbeteren. U kunt een aantal wijzigingen aanbrengen in de extractdata om de algehele prestaties te verbeteren. U kunt bijvoorbeeld ongebruikte velden verwijderen, filters gebruiken om ongebruikte rijen te verwijderen en datumbereiken wijzigen.

### Abonnementen - looptijd en e-mailgrootte

Een site beschikt over een aangewezen capaciteit voor abonnement, looptijd en e-mailgrootte.

- **Looptijd voor job:** elke abonnementsjob heeft een maximale looptijd van 30 minuten (1800 seconden).
- **E-mailgrootte:** een e-mail voor een abonnement mag maximaal 2 MB groot zijn.

### Flows - gebruikersaanvragen, dagelijkse jobs, looptijd en geheugengebruik

Een site beschikt over een aangewezen capaciteit voor flowgebruikersaanvragen, looptijd en geheugengebruik.

- **Aantal gebruikersaanvragen:** elke gebruiker kan maximaal vier actieve sessies voor flowbewerking op internet tegelijk geopend hebben. Als er meer sessies worden geopend, wordt de oudste sessie gesloten.
- **Dagelijkse jobs:** gebruikers kunnen flows tot 24 uur per dag per resourceblok uitvoeren. Elk resourceblok vertegenwoordigt het aantal gelijktijdige flowjobs dat tegelijkertijd kan worden uitgevoerd op de site. U kunt extra capaciteit voor gelijktijdige flowjobs aanschaffen. Zie [Resourceblokken](https://help.tableau.com/current/online/nl-nl/to_resource_blocks.htm) voor meer informatie. Zie [Gelijktijdigheid van de flow](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity.htm#flows) voor meer informatie over hoe flowcapaciteit wordt beheerd.
- **Looptijd voor jobs**: naast de dagelijkse sitelimiet is de looptijd voor elke afzonderlijke, individuele flowjob beperkt tot maximaal 6 uur. Als de uitvoering van een afzonderlijke flow deze drempelwaarde van 6 uur overschrijdt, treedt er automatisch een time-out op voor de job en mislukt de job.
- **Geheugengebruik voor flows:** een site mag maximaal 19,5 GB geheugen gebruiken voor een flowjob.

### Visualisaties - time-out, aantal aanvragen, geheugengebruik

Elke site beschikt over de benodigde capaciteit om query's uit te voeren op afzonderlijke visualisaties, ook wel weergaven genoemd. Hieronder vindt u meer informatie over elk type capaciteit.

- **Time-out bij inactiviteit:** als de gebruiker gedurende 120 opeenvolgende minuten niet met een weergave heeft gewerkt of deze niet heeft bewerkt, moet de gebruiker de weergave of het opgeslagen concept opnieuw laden (bijvoorbeeld door de pagina te vernieuwen of op de knop Opnieuw verbinden te klikken als er een banner wordt weergegeven) om er opnieuw mee te werken.
- **Aantal gebruikersaanvragen:** elke gebruiker op een site kan maximaal 600 aanvragen per uur indienen om weergaven te laden en te vernieuwen. Wanneer deze capaciteit is bereikt, kan de gebruiker de weergave niet meer gebruiken, bewerken of opslaan. Na een uur kan de gebruiker de weergave vernieuwen en nieuwe weergaven laden.
    
    **Opmerkingen:**
    
    - Als het cumulatieve aantal gebruikersaanvragen het aantal aanvragen op siteniveau overschrijdt, kunnen gebruikers niet met weergaven werken en deze niet bewerken en opslaan.
    - Hoewel het aantal aanvragen per gebruiker van toepassing is op alle licentietypen, voegt het op capaciteit gebaseerde model een tenantbrede capaciteit voor gebruiksaanvragen toe, die kan worden geconfigureerd in Tableau Cloud Manager (TCM). Zie [Visualisaties](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity.htm#visualizations) voor meer informatie.
- **Limiet geheugengebruik query:** een site mag maximaal 40 GB geheugen gebruiken om een query uit te voeren op een weergave die gebruikmaakt van een extractdatabron. De hoeveelheid geheugen die nodig is om een query uit te voeren op een weergave kan variëren, afhankelijk van de complexiteit van de datamanipulaties die Tableau moet uitvoeren om de markeringen in de weergave te genereren.

Weergaven die deze capaciteitstypen overschrijden, worden mogelijk geannuleerd om ervoor te zorgen dat er voldoende systeembronnen beschikbaar zijn, zodat andere weergaven op de site kunnen worden geladen.

#### Tips voor het optimaliseren van de visualisatiecapaciteit

Weergaven die de visualisatiecapaciteit overschrijden, kunnen erop duiden dat de query's die Tableau moet uitvoeren om de weergave te genereren te complex zijn. In dergelijke gevallen kunt u de volgende tips gebruiken om query's te optimaliseren en zo weergaven in Tableau Cloud zo snel mogelijk te laden. Voor de meeste tips moet u de databron of werkmap bewerken en opnieuw publiceren in Tableau Cloud om de wijzigingen door te voeren.

Zie het onderwerp [Werkmapprestaties](https://help.tableau.com/current/pro/desktop/nl-nl/performance_tips.htm) in de Help bij Tableau voor meer tips.

- **Databronfilters gebruiken**: wanneer u een filter toevoegt aan een databron, vermindert u de hoeveelheid data die in de weergave moet worden gegenereerd. Door de hoeveelheid data te verminderen, kunt u de laadtijden van weergaven tot een minimum beperken. Zie [Data uit databronnen filteren](https://help.tableau.com/current/pro/desktop/nl-nl/filtering_datasource.htm) in Tableau Help voor meer informatie.
- **Contextfilters gebruiken**: net als databronfilters verkleinen contextfilters het aantal data in de databron, maar dan op werkbladniveau. Contextfilters werken onafhankelijk van andere filters en kunnen de hoeveelheid data die in de weergave moet worden gegenereerd aanzienlijk verminderen. Door de hoeveelheid data te verminderen, kunt u de laadtijden van weergaven tot een minimum beperken. Zie [De weergaveprestaties verbeteren met contextfilters](https://help.tableau.com/current/pro/desktop/nl-nl/filtering_context.htm) in Tableau Help voor meer informatie.
- **Datumbereiken verkleinen**: datums vereisen doorgaans meer computerkracht dan andere soorten data, zoals getallen en Booleaanse waarden. Als de weergave datumfilters bevat, beperk dan de datumbereiken of het aantal te genereren datums om de laadtijden van weergaven tot een minimum te beperken.
- **Markeringen reduceren**: omdat Tableau de markeringen moet berekenen om de weergave te kunnen genereren, kan het aantal markeringen van invloed zijn op hoe snel de weergave kan worden geladen. Er zijn verschillende manieren om het aantal markeringen te verlagen, zoals het gebruik van enkele van de hierboven genoemde filters of het gebruik van sets om te filteren, aangepaste SQL om data te aggregeren, enz. Zie [Het aantal markeringen in de weergave reduceren](https://help.tableau.com/current/pro/desktop/nl-nl/perf_visualization.htm#reduce-the-number-of-marks-on-the-view) voor meer informatie.

### Extra API's en opdrachtregelaanroepen

Een site beschikt over een aangewezen capaciteit voor API- en opdrachtregelaanroepen. De site is uitgerust met capaciteit voor het volgende:

- **[Query uitvoeren op job](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#query_job) en [Job annuleren](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#cancel_job) (Tableau REST API) en [Tableau Client-bibliotheek (Python):](https://tableau.github.io/server-client-python/docs/)** er kunnen op een site maximaal 20.000 aanroepen per 24 uur worden uitgevoerd.
- [Gebruikers op de site ophalen](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_users_and_groups.htm#get_users_on_site) **(Tableau REST API):** een site kan 5000 aanroepen per minuut uitvoeren.
- [Gebruiker van de site verwijderen](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) **(Tableau REST API):** een site kan 1600 aanroepen per minuut uitvoeren.

**Opmerking:** als het aantal aanroepen de hierboven beschreven voor aantallen voor opdrachtregel- of API-aanroepen overschrijdt, ziet u een van de volgende fouten: _Onbekende 429_ of _ApiCallError: 429000: Te veel verzoeken – Te veel verzoeken voor <type job> 'api.rest.refresh\_extracts'. Probeer het over 146 seconde(n) opnieuw_.

## De capaciteit monitoren

Als sitebeheerder kunt u een aantal mogelijkheden gebruiken om de capaciteit van uw site te monitoren.

### Beheertools

Er zijn meerdere beheertools waarmee u verschillende typen activiteiten op uw site monitoren. U kunt meer informatie over het capaciteitsgebruik verkrijgen via de onderstaande functies.

- **Opslag:** u kunt de opslagcapaciteit van uw site monitoren en controleren welke werkmappen, databronnen en flows de meeste ruimte innemen met behulp van het dashboard Statistieken voor ruimtegebruik van Beheerdersinzichten. Selecteer Verkennen > Beheerdersinzichten > Beheerdersinzichten-startpakket > Statistieken voor ruimtegebruik.
    
    Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm) voor meer informatie over Beheerdersinzichten.
- **Flows:** u kunt de prestaties van flowuitvoeringen monitoren. Selecteer Sitestatus > Geschiedenis flow-prestaties. Klik in het dashboard onder Flowgeschiedenis op een markering om details over de flowjob te zien.
    
    Zie [Beheerweergaven voor flows](https://help.tableau.com/current/online/nl-nl/prep_conductor_admin_views.htm) voor meer informatie over deze beheerweergave.
- **Statistieken:** u kunt de statistiekjobs van uw site monitoren met behulp van de beheerweergave Achtergrondtaken voor niet-extracten. Selecteer eerst Sitestatus > Achtergrondtaken voor niet-extracten en selecteer vervolgens in het filterkeuzemenu Taken het selectievakje Alle statistieken in een weergave bijwerken.
    
    Zie [Achtergrondtaken voor niet-extracten](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd_nonextract.htm) voor meer informatie over deze beheerweergave.

### Activiteitenlogboeken

Voor sites met de add-on Advanced Management kunt u het activiteitenlogboek gebruiken om gebeurtenisdata vast te leggen en specifieke acties bij te houden, zoals laadtijden voor weergaven, die van invloed zijn op uw visualisatie en de capaciteit van jobs.

Zie [Activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_overview.htm) voor meer informatie.