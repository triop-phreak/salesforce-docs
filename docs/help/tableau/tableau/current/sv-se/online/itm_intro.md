---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8129fcd899bcdab48a724bb9539d02ea35230367ea8adf462cdf9051d9b5f90
title: Om Advanced Management
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/sv-se/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b27514a87ac20d90d6971436f46fb9a4161b1e8ffee61eaaf36b0d82114dcf58
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Om Tableau Advanced Management på Tableau Cloud

**Viktigt:** Från och med den 16 september 2024 är Advanced Management inte längre tillgängligt som ett oberoende tilläggsalternativ. Advanced Management-funktionerna är endast tillgängliga om du har köpt Advanced Management tidigare eller om du köper vissa licensutgåvor: Tableau Enterprise, Tableau Cloud+, Tableau+ Bundle (tillgänglig för Tableau Cloud), Tableau Enterprise eller Tableau Server+ (tillgänglig för Tableau Server).

Tableau Advanced Management är en samling funktioner som är utformade för att ge förbättrad säkerhet, hanterbarhet och skalbarhet för din Tableau Cloud\-driftsättning.

## Advanced Management\-licensiering

Advanced Management licensieras per driftsättning i Tableau Cloud som en del av Tableau Enterprise, Tableau Cloud+ eller Tableau+ Bundle.

- Advanced Management kan endast användas med en Tableau Cloud\-driftsättning. Om du vill ha mer information om hur du köper Advanced Management för en befintlig driftsättning av Tableau Cloud kontaktar du din kontoansvarige.
- Om Advanced Management tas bort eller avaktiveras för din driftsättning kan du inte längre använda funktionerna som är associerade med Advanced Management.

## Funktionstabell

Följande tabell listar de funktioner som ingår med Advanced Management:

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Funktion</th><th>Beskrivning</th><th>Krav för att använda funktionen</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> tillhandahåller ett enkelt sätt att kopiera eller migrera innehåll mellan Tableau-projekt i din <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>-driftsättning.<p>Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/cmt-intro.htm" class="xref">Om Tableau Content Migration Tool</a>.</p></td><td><ul><li><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> måste vara installerat på en version av Microsoft Windows som stöder.NET 4.6.1 (Windows 7 eller senare, Windows Server 2008R2 eller senare).</li></ul></td></tr><tr><td>Aktivitetslogg</td><td>Aktivitetsloggen registrerar händelser på klient- och platsnivå för att möjliggöra vidare granskning och analys. Beroende på vilken händelse du vill granska kan du komma åt loggdata med hjälp av Tableau Cloud Manager (TCM) REST API eller Amazon Simple Storage Service (S3). Data uppdateras inom mindre än 15 minuter och bevaras i upp till 365 dagar.<p>Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/activity_log_overview.htm" class="xref">Aktivitetslogg</a>.</p></td><td><ul><li><p>TCM REST API: Kräver en Tableau-användare med rollen Molnadministratör och en klient som kan göra API-anrop. Mer information finns i <a href="https://help.tableau.com/current/api/cloud-manager/sv-se/index.html" target="_blank">TCM REST API-översikten</a>.</p></li><li><p>Amazon S3: Kräver ett Amazon Web Services-konto (AWS), en Amazon S3-bucket som tar emot data och en AWS Key Management Service-nyckel. Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/activity_log_setup.htm" class="xref">Konfigurera aktivitetsloggen</a>.</p></li></ul></td></tr><tr><td>Admin Insights-datalagring</td><td>Admin Insights-datakällor sparar upp till 365 dagar av platsdata.<p>Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/adminview_insights.htm" class="xref">Använda Admin Insights för att skapa anpassade vyer</a>.</p></td><td>&nbsp;</td></tr><tr><td>Kundhanterade krypteringsnycklar</td><td>Kundhanterade krypteringsnycklar ger dig en extra säkerhetsnivå genom att du kan kryptera dina platsdataextrakt med en kundhanterad platsspecifik nyckel. Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/to_customer_managed_encryption_keys.htm" class="xref">Kundhanterade krypteringsnycklar</a> .</td><td>&nbsp;</td></tr><tr><td>Ökad platskapacitet</td><td>Med <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> får du följande kapacitetsökning för dina licensierade platser:<ul><li>Lagring av upp till 5 terabyte (TB)</li><li>Föreslagen filstorlek på 25&nbsp;gigabyte (GB)</li></ul><p>Mer information om platskapacitet finns i <a href="https://help.tableau.com/current/online/sv-se/to_site_capacity.htm" class="xref">Tableau Cloud-kapacitet</a>.</p></td><td>&nbsp;</td></tr></tbody></table>

## Andra artiklar i det här avsnittet