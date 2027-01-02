---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21d14055da9ebd4940fbd84b15c30511e0bad6b9fa699942156215862e2c21cd
title: Använda ögonblicksbilder av entiteter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/sv-se/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 431553f667683f654eaf3c156d7e590ebdce8c92c349a4caf285b6ca9126c258
description: Med ögonblicksbilder av entiteter får molnadministratörer en tabell över det innehåll, de användare och de relationer som utgör din plats
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Använda ögonblicksbilder av entiteter

Med ögonblicksbilder av entiteter får molnadministratörer en tabell över det innehåll, de användare och de relationer som utgör din plats. Medan standardhändelseloggar registrerar vad som hände vid ett visst tillfälle, fångar ögonblicksbilder av entiteter det fullständiga tillståndet för allt som fanns vid den aktuella tidpunkten. Ögonblicksbilder av entiteter är endast tillgängliga via Tableau Cloud Manager (TCM) REST API, inte via S3-integreringen med aktivitetsloggen.

Med ögonblicksbilder av entiteter kan du övervaka och optimera din driftsättning, automatisera innehållshanteringen och säkerställa att platsen uppfyller säkerhets- och efterlevnadskraven.

## Innan du börjar

- Du måste ha en Tableau Enterprise- eller Tableau+-licens.
- Du måste ha rollen molnadministratör i TCM.
- Du måste konfigurera en personlig åtkomsttoken (PAT) eller en enhetlig åtkomsttoken (UAT) för att autentisera TCM REST API-sessionerna.

## Ögonblicksbilder av entiteter kontra händelseloggar

Både ögonblicksbilder av entiteter och händelseloggar är värdefulla administrativa verktyg, men de har olika syften. Tänk på följande för att avgöra vilken datatyp som passar just ditt användningsfall:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Ögonblicksbilder av entiteter</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Händelseloggar</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Syfte</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Återspeglar det fullständiga tillståndet för platsinnehåll, användare och relationer vid ett specifikt ögonblick.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Återspeglar åtgärder och aktiviteter mellan klienter och platser när de inträffar.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Uppdateringsfrekvens</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Var 60:e minut</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (standard): 1 dag</p><p>Advanced Management, Tableau Enterprise och Tableau+: mindre än 15 minuter</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Datalagring</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 dagar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (standard): 14 dagar</p><p>Advanced Management, Tableau Enterprise och Tableau+: upp till 365 dagar</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Format</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Datauppsättningar i tabellformat levererade som parquet-filer</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Halvstrukturerade händelseposter levererade som JSON-textfiler</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Åtkomst</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tableau Cloud Manager REST API</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau Cloud Manager REST API eller Amazon S3</td></tr></tbody></table>

## Hämta ögonblicksbilder av entiteter

Använd plattformsdatametoderna `List entity snapshots for site` och `Get entity snapshots for site` i Tableau Cloud Manager REST API för att hämta ögonblicksbilder av entiteter. Mer information finns i [Platform Data](https://help.tableau.com/current/api/cloud-manager/sv-se/docs/platform_data.html) (på engelska).

Hämtningsprocessen omfattar följande steg:

1. Autentisera sessionen med en personlig åtkomsttoken eller enhetlig åtkomsttoken.
2. Identifiera platsens LUID (lokala unika identifierare).
3. Generera nerladdningsadresser för ögonblicksbildfilerna.

## Förstå ögonblicksbildsschemat

Varje nerladdning av ögonblicksbilder innehåller en uppsättning tabeller, där varje tabell representerar en specifik entitetstyp på platsen, till exempel arbetsböcker, användare eller projekt. Granska schemadefinitionerna för att förstå vilka attribut som är tillgängliga i varje tabell innan du skapar integreringar eller instrumentpaneler. En fullständig lista över tabeller för ögonblicksbilder av entiteter finns i [Referens för ögonblicksbilder av entiteter](https://help.tableau.com/current/online/sv-se/activity_log_entity_snapshots_reference.htm).

## Integrera ögonblicksbildsdata

Utför följande steg efter att du har laddat ner dina ögonblicksbildsfiler för att lagra och integrera data i dina arbetsflöden. Du kan även automatisera den här processen med hjälp av [Tableau Cloud Platform Data Loader](https://github.com/tableau/tabcloud_platform_data_loader), ett verktyg med öppen källkod som finns tillgängligt på GitHub.

1. **Kopiera till centraliserad lagring**: Ladda upp dina filer till en molnlagringsplats, till exempel Amazon S3, Azure eller Google Cloud Storage. Du kan även använda lokal fillagring om du föredrar det.
2. **Importera till datalager**: Importera data till datalager som Snowflake, Amazon Redshift eller Google BigQuery.
3. **Skapa instrumentpaneler för övervakning**: Kombinera historiska ögonblicksbilder med aktivitetslogghändelser i Tableau eller andra analysverktyg för att skapa instrumentpaneler för efterlevnad och platsprestanda. De här instrumentpanelerna kan även delas med icke-administratörer genom säkerhet på radnivå.

Ögonblicksbilder av entiteter uppdateras var 60:e minut och sparas i 14 dagar. Mer information om uppdateringsfrekvens och datalagring för aktivitetslogghändelser finns i [Uppdateringsfrekvens och datalagring för händelser](https://help.tableau.com/current/online/sv-se/activity_log_overview.htm#update-frequency-and-data-retention).