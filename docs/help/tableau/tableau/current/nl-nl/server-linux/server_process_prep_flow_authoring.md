---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bab406a38802e127edb3c990147bd457ce896636908dc392b595ff5d74963a9
title: Tableau Prep - Flow-authoring
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_prep_flow_authoring.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_prep_flow_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b61ef9527557d01c05577d5f0bad1c3298ecccc0c83b881366af5d2bef6a65df
description: Understand the Tableau Prep Flow Authoring process for web flow creation.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Prep - Flow-authoring

Het proces van flow-authoring van Tableau Prep biedt de interactieve Prep Flow-ervaring in de browser, waarmee gebruikers flows op Tableau Server kunnen maken en ermee kunnen communiceren om data op te schonen en voor te bereiden. Zie [Flows op het web maken en hiermee werken](https://help.tableau.com/current/server-linux/nl-nl/web_author_flows.htm) voor meer informatie. Dit is in versie 2020.4 toegevoegd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Flow Authoring </p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces Tableau Prep Flow Authoring is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces Tableau Prep Flow Authoring bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>floweditor</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Tableau Prep Flow-authoring is standaard ingeschakeld. Deze functie maakt gebruik van de volgende componenten:

- **Tableau Prep Minerva-service**: wordt door Tableau Prep Flow-authoring gebruikt voor het opvragen van databronnen. Standaard is dit automatisch ingeschakeld op een knooppunt waarop Tableau Prep Flow-authoring is ingeschakeld.
- **Data-engine**: de data-engine maakt data-extracten en verwerkt query's. Standaard is dit automatisch ingeschakeld op een knooppunt waarop Tableau Prep Flow-authoring is ingeschakeld.
- **Gateway**: het Gateway-proces verwerkt alle verzoeken aan Tableau Server van browsers, Tableau Desktop en andere clients. Standaard is dit automatisch ingeschakeld op een knooppunt waarop Tableau Prep Flow-authoring is ingeschakeld.

## Prestatie- en schaalaanbevelingen

Tableau Prep Flow-authoring kan veel van de CPU en RAM vergen. Het is raadzaam om de server te monitoren en indien nodig uw implementatie aan te passen door flow-authoring op een afzonderlijk knooppunt te isoleren of door serverresources toe te voegen.

### Flow-authoring op een afzonderlijk knooppunt isoleren

Als u Tableau Prep Flow-authoring op een apart knooppunt uitvoert, worden de workflows voor flow-authoring apart gehouden van andere Tableau-werkvoorraden. Als u een drukke server met veel extractvernieuwingen en visualisatiebewerkingen en -weergaven hebt, en u wilt deze werkvoorraad niet verstoren, dan raden we u aan om Prep Flow-authoring in een eigen serverknooppunt te isoleren. Dit houdt in dat alle bewerkingen van de flow naar een eigen knooppunt worden geleid. Zie [Knooppunten configureren](https://help.tableau.com/current/server-linux/nl-nl/config_nodes.htm) voor meer informatie.

**Opmerking:** Prep Web Authoring maakt gebruik van gedeelde services zoals de toepassingsserver (VizPortal), de PostgreSQL-opslagplaats, de cacheserver en Hyper. Als deze services al hun maximale capaciteit hebben bereikt, zijn er mogelijk ook extra resources nodig vanwege de extra werklast van Prep Web Authoring. Om Prep Web Authoring te laten werken, moet de cacheserver worden uitgevoerd op het knooppunt met het laagste nummer waarop deze is ingesteld. Als de cacheserver bijvoorbeeld is geconfigureerd op knooppunt 2, 3 en 4, maar deze niet beschikbaar is op knooppunt 2, functioneert Prep Web Authoring niet. Zie [Cache Server wordt niet uitgevoerd op het knooppunt met het laagste nummer](https://help.salesforce.com/s/articleView?id=003962421&type=1) in de knowledge base voor meer informatie.

Als u Tableau Server op een cluster met meerdere knooppunten uitvoert, kunt u een of meer knooppunten toewijzen aan het uitvoeren van backgrounder. Met het backgrounder-proces kunt u werkvoorraden op de achtergrond (zoals Tableau Prep Conductor) van al uw interactieve werkvoorraden (zoals Prep Flow-authoring en VizQL Server) isoleren. Zie [Tableau Server Backgrounder-proces](https://help.tableau.com/current/server-linux/nl-nl/server_process_backgrounder.htm) en [Workloadbeheer via knooppuntrollen](https://help.tableau.com/current/server-linux/nl-nl/server_node_roles.htm) voor meer informatie.

Voor kern- en gebruikersgebaseerde implementaties wordt ten zeerste aanbevolen om ten minste één knooppunt toe te wijzen aan flows voor de beste prestaties. Hoewel u flows op elke gelicentieerde Server-kern kunt uitvoeren, mogen de extra resourcekernen die u aanschaft alleen Tableau Prep Conductor uitvoeren en geen extractvernieuwingen of VizQL-processen.

### Resources toevoegen

Als u meer resources nodig hebt, kunt u meer knooppunten aan uw serveromgeving toevoegen. Bij het plannen van uw knooppunten kunnen verschillende factoren van invloed zijn op hoeveel extra hardware u toewijst.

 De belangrijkste zaken waar u rekening mee moet houden bij het plannen van uw knooppunten zijn:

- Het aantal gebruikers of sessies dat u verwacht tijdens piekuren. Het aantal gelijktijdige sessies per gebruiker kan worden ingesteld met behulp van de TSM-optie `maestro.sessionmanagement.maxConcurrentSessionPerUser`. Zie [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm) voor meer informatie.
- Het aantal knooppunten voor data-invoer dat uw flows gemiddeld hebben en de hoeveelheid data die ze bevatten. De maximale rijlimiet bij steekproeven kan worden ingesteld met behulp van de TSM-optie `maestro.app_settings.sampling_max_row_limit`. Zie [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm) voor meer informatie.
- De complexiteit van de flows die worden gecreëerd en het aantal knooppunten. Knooppunttypen zoals joins, verenigingen, aggregaten en draaipunten vereisen over het algemeen meer resources.

### Extra aanbiedingen voor licenties

Extra licenties voor Databeheer en Advanced Management zijn vereist voor het configureren van knooppunten.

<table style="width: 100%;"><colgroup><col style="width: 206px;"><col></colgroup><thead><tr><th>AANBIEDING</th><th>Hiermee kunt u:</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.DM_sku variable">Databeheer</span></td><td><p>Een knooppunt configureren om alleen flows uit te voeren, of een knooppunt configureren om alle jobs behalve flows uit te voeren. Tableau Prep Conductor moet op het knooppunt worden uitgevoerd.</p><p>De <span class="mc-variable Variables.DM_sku variable">Databeheer</span>-licentie omvat Tableau Prep Conductor, waarmee u flows kunt plannen en volgen. De licentie is geldig voor één Tableau Server-implementatie, die rol- of kerngebaseerd kan zijn.</p><p>Als Creator hoeft <span class="mc-variable Variables.DM_sku variable">Databeheer</span> geen flows op uw server te maken en bewerken.</p></td></tr><tr><td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Configureer waar de verschillende typen werkvoorraden via knooppuntregels worden verwerkt. U kunt bijvoorbeeld flows op het ene knooppunt uitvoeren en abonnementen en waarschuwingen op een ander knooppunt.</td></tr></tbody></table>

## Topologie en configuratie

Om Tableau Prep Flow-authoring maximaal beschikbaar te maken, configureert u twee instanties van Tableau Prep - Flow-authoring op knooppunten wanneer u het inschakelt.

Hier volgt een voorbeeld van een configuratie met twee knooppunten:

![Voorbeeld van een configuratie met twee knooppunten](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_flow_authoring_config2.png)

Hier is een voorbeeld van een statuspagina voor een configuratie met twee knooppunten:

![Voorbeeld van de status van een configuratie met twee knooppunten](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_flow_authoring_status2.png)

Hier volgt een voorbeeld van een configuratie met vier knooppunten:

![Voorbeeld van een configuratie met twee knooppunten](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_flow_authoring_config4.png)

Hier is een voorbeeld van een statuspagina voor een configuratie met vier knooppunten:

![Voorbeeld van de status van een configuratie met twee knooppunten](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_flow_authoring_status4.png)