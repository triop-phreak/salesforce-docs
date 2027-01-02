---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab4ce155ec7ab4a94ec248db4051db2810849c9549c67887d13e4b28bc96286e
title: Activiteitenlogboek
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/nl-nl/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7bc8c659631507e8c55ba1ff97c8fc55b365b950d1e9a367b638fa51b98ff45
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Activiteitenlogboek

> [!TIP]
> 
> **Belangrijk:** van 16 tot en met 31 maart 2026 wordt de functie Activiteitenlogboek in Tableau Cloud gemigreerd naar Hyperforce.Raadpleeg [Over de Hyperforce-migratie](https://help.tableau.com/current/online/nl-nl/activity_log_setup.htm#hyperforce-migration) voor meer informatie over vereiste beleidsupdates en nieuwe mapstructuren.

Tableau Cloud registreert gebeurtenislogboeken voor site- en tenantactiviteiten als JSON-tekstbestanden.De versie van uw licentie bepaalt hoe u toegang krijgt tot de logboeken, hoe vaak ze worden bijgewerkt en hoe lang data worden bewaard.Zie [Frequentie van gebeurtenisupdates en databehoud](#update-frequency-and-data-retention) voor meer informatie.

Gebruik deze logboeken voor het volgende:

- **Gebeurtenisdata bekijken en analyseren:** raadpleeg gedetailleerde gebeurtenisdata voor Tableau Cloud en om compliance-informatie vast te leggen en activiteiten bij uw tenants en sites te volgen.Alle gebeurtenissen hebben een tijdstempel en de ID van degene die de gebeurtenis heeft uitgevoerd en indien van toepassing de ID van de betrokken inhoud.
- **Wijzigingen in auditmachtigingen:** houd wijzigingen in machtigingen bij en controleer deze, zoals het toevoegen of verwijderen van gebruikers aan een groep, het verplaatsen van inhoud tussen projecten en het expliciet wijzigen van machtigingen voor inhoud.Dit is van essentieel belang om robuuste controles voor compliancedoeleinden te implementeren.
- **Aanvullende beheerdersinzichten:** vul de informatie aan die wordt geleverd door Beheerdersinzichten en Beheerdersweergaven om siteactiviteiten en gebruiksstatistieken bij te houden.U kunt data uit het activiteitenlogboek integreren met monitoringtools, zoals Splunk of Amazon EventBridge, om logboekvelden te raadplegen en vragen te beantwoorden zoals de laatste 10 acties die door een gebruiker zijn uitgevoerd, wie voor het laatst een gebeurtenis op bepaalde inhoud heeft uitgevoerd en wat de laatste actie op bepaalde content was.Data uit het activiteitenlogboek kunnen ook worden geïmporteerd in datawarehouses in de cloud om deze te analyseren, zoals Snowflake, Data Bridge en Google BigQuery.

Als u een Tableau Enterprise- of Tableau+-licentie hebt, hebt u ook toegang tot momentopnamen van entiteiten via de Tableau Cloud Manager REST API.Dit is een afzonderlijk datatype dat de volledige status van de inhoud, gebruikers en relaties van uw site op een bepaald moment vastlegt.Momentopnamen van entiteiten zijn niet beschikbaar via de integratie van Activiteitenlogboek S3.Zie [Momentopnamen van entiteiten gebruiken](https://help.tableau.com/current/online/nl-nl/activity_log_entity_snapshots.htm) voor meer informatie.

## Activiteitenlogboekgebeurtenissen raadplegen

Voordat u aan de slag gaat met het activiteitenlogboek, is het belangrijk dat u de verschillende gebeurtenistypen in Tableau Cloud begrijpt en hoe u er toegang toe krijgt.

### Tenantgebeurtenissen

Tenantgebeurtenissen leggen wijzigingen vast die plaatsvinden binnen Tableau Cloud Manager (TCM).Onder deze gebeurtenissen vallen activiteiten zoals het toewijzen van gebruikersrollen op een site, het wijzigen van de capaciteitslimieten van siterollen en het bewaken van het licentieverbruik op meerdere sites.Gebruikers met de rol van cloudbeheerder kunnen tenantgebeurtenissen ophalen via de methoden voor platformdata in de TCM REST API.Zie [Platformdata](https://help.tableau.com/current/api/cloud-manager/nl-nl/docs/platform_data.html) in de TCM REST API-referentie voor meer informatie.

Zie [Tenantgebeurtenistypen in het activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_tenant_schema.htm) voor een volledige lijst met tenantgebeurtenissen.

### Sitegebeurtenissen

Sitegebeurtenissen zijn wijzigingen die plaatsvinden op Tableau-sites.Onder deze gebeurtenissen vallen onder andere activiteiten zoals geslaagde en mislukte aanmeldingen, wijzigingen in machtigingen en de interactie van gebruikers met inhoud.

U kunt sitegebeurtenissen op twee manieren ontvangen:

- **TCM REST API:** gebruik de datamethoden van het platform.Alleen cloudbeheerders kunnen deze API gebruiken.Zie [Platformdata](https://help.tableau.com/current/api/cloud-manager/nl-nl/docs/platform_data.html) in de TCM REST API-referentie voor meer informatie.
- **Amazon S3:** configureer het activiteitenlogboek zodanig dat logdata naar een Amazon S3-bucket (Simple Storage Service) worden verzonden voor analysedoeleinden.Zie [Activiteitenlogboek instellen](https://help.tableau.com/current/online/nl-nl/activity_log_setup.htm) voor meer informatie.

Zie [Sitegebeurtenistypen in het activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm) voor een volledige lijst met sitegebeurtenissen.

## Frequentie van gebeurtenisupdates en databehoud

Afhankelijk van uw licentie-editie gelden er verschillende waarden voor de frequentie van logboekupdates en databehoud.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (standaard)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise en Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Toegangsmethode</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">REST-API voor Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>REST-API voor Tableau Cloud Manager</p><p>Door de klant beheerde Amazon S3-bucket</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Updatefrequentie</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 dag*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Minder dan 15 minuten</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Databehoud</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 dagen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365 dagen</p><ul><li><p>Databehoud voor TCM REST API-methoden voor platformdata is ingegaan op 2 december 2025.Als u een upgrade uitvoert van een Tableau-licentie-editie naar een Enterprise- of Tableau+-licentie, krijgt u toegang tot maximaal 365 dagen aan historische data.</p></li><li><p>Databehoud voor Amazon S3 wordt bepaald op basis van de configuratie van de levensduur van uw S3-bucket.Zie <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">De levensduur van een S3-bucket instellen</a> (in het Engels) in de AWS Help voor meer informatie.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*Opmerking:** Logboeken worden dagelijks gebatcht en arriveren doorgaans enkele uren na middernacht met de activiteiten van de vorige dag.Het tijdstip van beschikbaar stellen is gebaseerd op de lokale tijdzone van de pod van uw site.Voor een site die bijvoorbeeld gehost wordt op prod-useast-a, worden de logboeken beschikbaar gesteld op basis van de Eastern Time.

## Andere artikelen in deze sectie