---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1d0f4695bcc2c95253af2c4f56cda2552238dcb42e6059b0209e93a05b004ab
title: Momentopnamen van entiteiten gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/nl-nl/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de82bea6854ab2b84f362029fec439689479d3f1501158e8c19bc92aa7170aee
description: Momentopnamen van entiteiten bieden cloudbeheerders een overzicht in tabelvorm van de inhoud, gebruikers en relaties waaruit uw site bestaat
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Momentopnamen van entiteiten gebruiken

Momentopnamen van entiteiten bieden cloudbeheerders een overzicht in tabelvorm van de inhoud, gebruikers en relaties waaruit uw site bestaat. Terwijl standaardgebeurtenislogboeken vastleggen wat er op een specifiek moment heeft plaatsgevonden, leggen momentopnamen van entiteiten de volledige status vast van alles wat op dat moment bestond. Momentopnamen van entiteiten zijn alleen beschikbaar via de REST API van Tableau Cloud Manager (TCM), niet via de integratie van Activiteitenlogboek S3.

Met momentopnamen van entiteiten kunt u uw implementatie monitoren en optimaliseren, inhoudsbeheer automatiseren en ervoor zorgen dat uw site voldoet aan beveiligings- en nalevingsvereisten.

## Voordat u begint

- U hebt een Tableau Enterprise- of Tableau+-licentie nodig.
- U moet de rol van Cloud-beheerder in TCM hebben.
- U moet een persoonlijk toegangstoken (PAT) of uniform toegangstoken (UAT) configureren om uw TCM REST API-sessies te verifiëren.

## Momentopnamen van entiteiten versus gebeurtenislogboeken

Momentopnamen van entiteiten en gebeurtenislogboeken zijn beide waardevolle beheertools, maar ze hebben verschillende doelen. Om te bepalen welk datatype geschikt is voor uw gebruikscase past, kunt u het volgende overwegen:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Momentopnamen van entiteiten</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Gebeurtenislogboeken</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Doel</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Legt de volledige staat van de site-inhoud, gebruikers en relaties op een specifiek moment vast.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Legt acties en activiteiten vast voor alle tenants en sites wanneer deze plaatsvinden.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Updatefrequentie</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Elke 60 minuten</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (standaard): 1 dag</p><p>Advanced Management, Tableau Enterprise en Tableau+: minder dan 15 minuten</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Databehoud</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 dagen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (standaard): 14 dagen</p><p>Advanced Management, Tableau Enterprise en Tableau+: maximaal 365 dagen</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Indeling</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Datasets in tabelvorm geleverd als parquet-bestanden</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Semi-gestructureerde gebeurtenisrecords geleverd als JSON-tekstbestanden</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Toegang</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">REST-API voor Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">REST-API voor Tableau Cloud Manager of Amazon S3</td></tr></tbody></table>

## Momentopnamen van entiteiten ophalen

Om momentopnamen van entiteiten op te halen, gebruikt u de `List entity snapshots for site`\- en `Get entity snapshots for site`\-platformdatamethoden in de Tableau Cloud Manager REST API. Zie [Platformdata](https://help.tableau.com/current/api/cloud-manager/nl-nl/docs/platform_data.html) voor meer informatie.

Het ophaalproces omvat de volgende stappen:

1. Uw sessie verifiëren met een PAT of UAT.
2. Uw site-LUID (lokaal unieke identificatiecode) vaststellen.
3. Download-URL's genereren voor uw momentopnamebestanden.

## Inzicht krijgen in het schema voor momentopnamen

Elke download van een momentopname bevat een set tabellen, waarbij elke tabel een specifiek entiteitstype op uw site vertegenwoordigt, zoals werkmappen, gebruikers of projecten. Om inzicht te krijgen in de kenmerken die in elke tabel beschikbaar zijn, bekijkt u de schemadefinities voordat u integraties of dashboards bouwt. Zie [Momentopnamen van entiteiten](https://help.tableau.com/current/online/nl-nl/activity_log_entity_snapshots_reference.htm) voor een volledige lijst met tabellen met momentopnamen van entiteiten

## Data uit momentopnamen integreren

Nadat u uw momentopnamebestanden hebt gedownload, voert u deze stappen uit om de data op te slaan en te integreren in uw workflows. U kunt dit proces ook automatiseren met behulp van de [Tableau Cloud Platform Data Loader](https://github.com/tableau/tabcloud_platform_data_loader), een open-sourceprogramma dat beschikbaar is op GitHub.

1. **Kopiëren naar gecentraliseerde opslag**: upload uw bestanden naar een cloudopslagplaats, zoals Amazon S3, Azure of Google Cloud Storage. U kunt desgewenst ook lokale bestandsopslag gebruiken.
2. **Importeren in datawarehouses**: importeer de data in datawarehouses zoals Snowflake, Amazon Redshift of Google BigQuery.
3. **Bewakingsdashboards maken**: combineer uw historische momentopnamedata met activiteitenlogboekgebeurtenissen in Tableau of andere analytische tools om dashboards voor naleving en prestaties van sites samen te stellen. Deze dashboards kunnen ook worden gedeeld met niet-beheerders via beveiliging op rijniveau.

Momentopnamen van entiteiten worden elke 60 minuten vernieuwd en worden 14 dagen lang bewaard. Zie [Frequentie van gebeurtenisupdates en databehoud](https://help.tableau.com/current/online/nl-nl/activity_log_overview.htm#update-frequency-and-data-retention) voor informatie over de updatefrequentie en het databehoud voor activiteitenlogboekgebeurtenissen.