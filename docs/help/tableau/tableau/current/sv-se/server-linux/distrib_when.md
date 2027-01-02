---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b20fe2b15ecd3af344aaa7d76381be4247dc0d20f70c827aa3c9d44c6384abeb
title: Då ska du lägga till noder och omkonfigurera
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/distrib_when.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 507d1d104304ec966ef0a7a020c75ebc24f51773adfc88e951ce38c75229e95c
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[Hoppa till huvudinnehåll](#main-content)

# Då ska du lägga till noder och omkonfigurera

Tableau Server kan skala upp i takt med att dina behov och krav utökas. Här är några riktlinjer som kan hjälpa dig att avgöra om det är dags att lägga till fler noder till systemet, omkonfigurera servern eller både och:

- **Fler än 100 samtidiga användare**: Om distributionen är användarintensiv (>100 samtidiga användare) är det viktigt att ha tillräckligt många VizQL-processer, men inte så många att maskinvaran inte kan hantera dem. Aktivering av Tableau Servers [gästanvändarkonto](https://help.tableau.com/current/server-linux/sv-se/maintenance_set.htm) kan leda till att antalet potentiella samtidiga användare överstiger den användarlista du tror att du har. Administratörsvyn kan hjälpa dig att göra en bedömning. Mer information finns i [Åtgärder av specifik användare](https://help.tableau.com/current/server-linux/sv-se/adminview_user.htm).
- **Användning av extrakt i stor utsträckning** och **frekventa extraktuppdateringar**: Extrakt kan förbruka mycket minne och CPU. Det finns inget mätvärde som visar att en plats är extrakt-intensiv. Platsen kan tillhöra denna kategori om du har ett fåtal extremt stora extrakt eller väldigt många små extrakt. Platser som uppdaterar extrakt ofta (exempelvis flera gånger om dagen) gynnas ofta av att lägga större vikt på bakgrundsprocessen, som hanterar uppdateringsuppgifter. Använd administratörsvyn [Bakgrundsaktiviteter för extrakt](https://help.tableau.com/current/server-linux/sv-se/adminview_backgrnd.htm) för att se den aktuella uppdateringsfrekvensen. Extrakt-intensiva platser gynnas av att isolera bakgrundsprocessen på den egna datorn. Mer information finns i tvånodskonfigurationen under ämnet [Rekommenderade baslinjekonfigurationer](https://help.tableau.com/current/server-linux/sv-se/server_baseline_config.htm#two-node).
- **Fråge-intensiva miljöer**: Om du upplever långsam frågeprestanda för arbetsböcker som använder extrakt kan isolering av noder som hanterar frågor på extrakt från VizQL-processer förbättra och stabilisera prestandan. Mer information finns i [Optimera för extraktfrågeintensiva miljöer](https://help.tableau.com/current/server-linux/sv-se/perf_tuning_long_queries_for_extracts.htm).
- **Avbrottspotential**: Om serversystemet anses vara av central betydelse och kräver hög tillgänglighet kan du konfigurera det så att det finns redundans för serverprocesserna som hanterar extrakt, lagringsplatsen och gatewayen.