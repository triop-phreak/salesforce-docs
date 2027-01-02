---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 981728b2ada2a98f5bec3a61fdeab06ba212d919409417afa9c661e09b3df335
title: Aktivitetslogg
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/sv-se/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a08e15768296ca85f02a793880d6486497b673c03c9733843587ecc264a64e2
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivitetslogg

> [!TIP]
> 
> **Viktigt:** Mellan den 16 och 31 mars 2026 migrerades funktionen Aktivitetslogg i Tableau Cloud till Hyperforce.Mer information om nödvändiga policyuppdateringar och nya mappstrukturer finns i [Om Hyperforce-migreringen](https://help.tableau.com/current/online/sv-se/activity_log_setup.htm#hyperforce-migration).

Tableau Cloud registrerar händelseloggar för klient- och platsaktivitet som JSON-data i textfiler.Din licensutgåva avgör hur du kan få åtkomst till loggarna, hur ofta de uppdateras och hur länge data bevaras.Mer information finns i [Uppdateringsfrekvens och datalagring för händelser](#update-frequency-and-data-retention).

Använd loggarna om du vill:

- **Visa och analysera händelsedata:** Få tillgång till detaljerade händelsedata för Tableau Cloud, samla in efterlevnadsinformation och spåra aktiviteter för dina klienter och platser.Alla händelser inkluderar en tidsstämpel och ett ID för aktören och, om relevant, ett ID för det påverkade innehållet.
- **Ändringar av granskningsbehörigheter:** Spåra och granska behörighetsändringar, som att lägga till eller ta bort användare från en grupp, flytta innehåll mellan projekt och uttryckligen ändra behörigheterna för innehåll.Detta är viktigt för att implementera ordentliga kontroller för efterlevnadsändamål.
- **Komplettera Admin Insights:** Förbättra informationen från Admin Insights och Admin Views för att spåra platsaktivitet och användningsmätvärden.Du kan integrera aktivitetsloggdata med övervakningsverktyg, till exempel Splunk eller Amazon EventBridge, för att fråga loggfält och svara på frågor, som de senaste 10 åtgärderna som en användare utförde, vem som senast utförde en innehållshändelse och vilken den senaste innehållsåtgärden var.Aktivitetsloggdata kan även importeras till molndatalager för analys, som Snowflake, Data Bridge och Google BigQuery.

Om du har en Tableau Enterprise- eller Tableau+-licens kan du även komma åt ögonblicksbilder av entiteter via Tableau Cloud Manager REST API.De är en separat datatyp som återspeglar det fullständiga tillståndet för platsens innehåll, användare och relationer vid en viss tidpunkt.Ögonblicksbilder av entiteter är inte tillgängliga via S3-integreringen med aktivitetsloggen.Mer information finns i [Använda ögonblicksbilder av entiteter](https://help.tableau.com/current/online/sv-se/activity_log_entity_snapshots.htm).

## Åtkomst till aktivitetslogghändelser

Innan du hoppar in i aktivitetsloggen är det viktigt att förstå de olika händelsetyperna i Tableau Cloud och hur du kommer åt dem.

### Klienthändelser

Klienthändelser registrerar förändringar som inträffar inom Tableau Cloud Manager (TCM).De här händelserna omfattar aktiviteter som att tilldela användare platsroller, ändra kapacitetsgränser för platsroller och övervaka licensanvändningen på olika platser.Användare med rollen Cloud-administratör kan hämta klienthändelser med hjälp av metoderna för plattformsdata i TCM REST API.Mer information finns i [Plattformsdata](https://help.tableau.com/current/api/cloud-manager/sv-se/docs/platform_data.html) (på engelska) i referensdokumentationen för TCM REST API.

En fullständig lista över klienthändelser finns i [Referens för klienthändelsetyper i aktivitetsloggen](https://help.tableau.com/current/online/sv-se/activity_log_tenant_schema.htm).

### Platshändelser

Platshändelser registrerar ändringar som inträffar inom Tableau-platser.De här händelserna omfattar aktiviteter som lyckade och misslyckade inloggningar, ändringar av behörigheter och användarinteraktioner med innehåll.

Du kan hämta platshändelser på två sätt:

- **TCM REST API:** Använd metoderna för plattformsdata.Du måste vara molnadministratör för att använda det här API:et.Mer information finns i [Plattformsdata](https://help.tableau.com/current/api/cloud-manager/sv-se/docs/platform_data.html) (på engelska) i referensdokumentationen för TCM REST API.
- **Amazon S3:** Konfigurera aktivitetsloggen så att loggdata skickas till Amazon S3-bucketen (Simple Storage Service) för analys.Mer information finns i [Konfigurera aktivitetsloggen](https://help.tableau.com/current/online/sv-se/activity_log_setup.htm).

En fullständig lista över platshändelser finns i [Referens för platshändelsetyper i aktivitetsloggen](https://help.tableau.com/current/online/sv-se/activity_log_schema.htm).

## Uppdateringsfrekvens och datalagring för händelser

Det finns olika värden för logguppdateringsfrekvens och datalagring beroende på din licensutgåva.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (standard)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise och Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Åtkomstmetod</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud Manager REST API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Cloud Manager REST API</p><p>Kundhanterad Amazon S3-bucket</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Uppdateringsfrekvens</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 dag*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Under 15 minuter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Datalagring</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 dagar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365 dagar</p><ul><li><p>Datalagring för TCM REST API-metoder för plattformsdata inleddes den 2&nbsp;december&nbsp;2025.Om du uppgraderar från en Tableau-licensutgåva till en Enterprise- eller Tableau+-licens får du tillgång till historiska data i upp till 365 dagar.</p></li><li><p>Datalagring för Amazon S3 fastställs baserat på S3-livscykelkonfigurationen för din bucket.Mer information finns i <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">Setting an S3 Lifecycle configuration on a bucket</a> i AWS-hjälpen (på engelska).</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*Obs!** Loggar batchas dagligen och föregående dags aktivitet blir vanligtvis tillgänglig några timmar efter midnatt.Tillgänglighetstiden baseras på den lokala tidszonen vid datacenter för din plats.Till exempel skulle loggar för en plats som ligger på prod-useast-a bli tillgänglig baserat på tidszonen Eastern Time.

## Andra artiklar i det här avsnittet