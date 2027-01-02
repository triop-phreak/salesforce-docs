---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f337747526fb4a4f414453698732a413b0676def9236f847ad8af926782b0b90
title: Licentie voor Databeheer
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 692d7f792721881c1da4f29434af43280610606f0516ed6d80704c291ffdd062
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Licentie voor Databeheer

**Belangrijk:** vanaf 16 september 2024 is Databeheer niet langer beschikbaar als onafhankelijke add-on. Data Management-functies zijn alleen beschikbaar als u Advanced Management eerder hebt aangeschaft of als u bepaalde licentie-edities aanschaft: Tableau Enterprise, Tableau Cloud+ of Tableau+ Bundle (beschikbaar voor Tableau Cloud), of Tableau Enterprise of Tableau Server+ (beschikbaar voor Tableau Server).

Databeheer omvat Tableau Catalog, Tableau Prep Conductor, virtuele verbindingen en databeleid. Dat is inbegrepen bij de volgende edities.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Neem contact op met uw accountmanager (of ga naar de Tableau-pagina met [tarieven](https://www.tableau.com/nl-nl/pricing/teams-orgs)) voor meer informatie.

Databeheer kan alleen worden geactiveerd op een Tableau Server-implementatie met licentie. Een implementatie omvat een productie-installatie van Tableau Server met licentie en niet-productie-installaties van Tableau Server met licentie die de productie-installatie ondersteunen. Zie de [EULA-documentatie](http://www.tableau.com/legal/Documentation) voor meer informatie over implementaties.

## Tableau Prep Conductor

Als u Enterprise- of Server+-licenties koopt, moet u Prep Conductor inschakelen op Tableau Server. Zie [Tableau Prep Conductor inschakelen en configureren op Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_config_server_overview.htm) voor meer informatie.

- Wanneer Databeheer actief en ingeschakeld is, kunt u flows plannen in Tableau Server of Tableau Cloud en flows bewaken.
- Wanneer Databeheer wordt verwijderd of gedeactiveerd, of als de licentie voor Databeheer verloopt, wordt de mogelijkheid om flows te plannen uitgeschakeld.
- Als uw Tableau Server- of Tableau Cloud-licentie nog actief en geldig is, kunt u de flows downloaden met de Tableau Server REST API. Zie [Flowmethoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_flow.htm) voor meer informatie.

## Tableau Catalog

Nadat u Enterprise- of Server+-licenties hebt gekocht, moet u Catalog inschakelen op Tableau Server. Zie [Tableau Catalog inschakelen](https://help.tableau.com/current/server-linux/nl-nl/dm_catalog_enable.htm) voor meer informatie.

Wanneer Databeheer actief en ingeschakeld is, kunt u Tableau Catalog gebruiken om data te verkennen, data-assets te beheren, impactanalyses uit te voeren en de herkomst van data te traceren die in Tableau-inhoud wordt gebruikt.

Wanneer Databeheer wordt verwijderd, gedeactiveerd of de licentie verloopt, blijft de informatie op de server staan. De Tableau Catalog-specifieke informatie is dan alleen toegankelijk via de Tableau Metadata-API: deze wordt dan niet meer in het product weergegeven. De schrijf-API's voor alle nieuwe Tableau Catalog-informatie (bijvoorbeeld tabelbeschrijvingen, datakwaliteitswaarschuwingen, kolombeschrijvingen) zijn uitgeschakeld. U kunt informatie nog steeds lezen met de Metadata-API, maar machtigingen voor tabellen en databases kunnen niet expliciet worden beheerd in het product. Zie de [Metadata-API](https://help.tableau.com/current/api/metadata_api/nl-nl/index.html) voor meer informatie.

## Virtuele verbindingen en databeleid

Als u Enterprise- of Server+-licenties koopt, worden virtuele verbindingen en regels voor databeleid automatisch ingeschakeld in Tableau Server.

- Wanneer Databeheer actief en ingeschakeld is, kunt u virtuele verbindingen gebruiken om deelbare resources te creëren die een centraal toegangspunt tot data bieden. U kunt ook databeleid maken waarmee u data voor gebruikers kunt filteren met gecentraliseerde beveiliging op rijniveau.
- Wanneer Databeheer wordt verwijderd, gedeactiveerd of de licentie verloopt, blijft de informatie op de server staan maar is deze niet toegankelijk.
- Wanneer Databeheer opnieuw wordt geactiveerd, wordt de informatie hersteld op de server en wordt deze toegankelijk.

## Hoe licenties voor Databeheer werken

Een Tableau Server-implementatie kan op gebruikers of op kernen gebaseerd zijn, afhankelijk van welke licentie u aanschaft.

### Gebruikergebaseerd

Met een gebruikergebaseerde licentiestatistiek kunt u Tableau Server op één computer of op meerdere computers in een cluster implementeren. Elke gebruiker die toegang heeft tot Tableau Server, moet over een licentie beschikken. Beheerders voegen gebruikers toe en verlenen hen licenties. Met de eerste Creator- of Explorer-productcode die u aan Tableau Server toevoegt, wordt Tableau Server geactiveerd. De code wordt gebruikt door een serverbeheerder.

De Databeheer\-productcode maakt de opgenomen functies op implementatieniveau mogelijk, en deze functies worden gelicentieerd voor alle gebruikers die al een licentie hebben voor Tableau Server.

### Kerngebaseerd

Een kerngebaseerde licentiestatistiek legt geen beperkingen op aan het aantal gebruikersaccounts in Tableau Server. In plaats daarvan geeft de licentie het maximale aantal computerkernen aan waarop u Tableau Server kunt uitvoeren.

**Opmerking:** wanneer u kerngebaseerde licenties aanschaft en gebruikt, moet u zowel de Databeheer\-productcode als de productcode van de resourcekern toepassen op uw Tableau-implementatie. Met de eerste code kunnen flows op Tableau Server worden uitgevoerd via Tableau Prep Conductor. Met de tweede code worden de extra kernen voor de Tableau Prep Conductor-knooppunten toegevoegd. Alle productcodes zijn beschikbaar via het [klantenportaal](http://customer.tableau.com/).

Doorgaans mag het totale aantal kernen op alle computers niet groter zijn dan het totale aantal dat de Tableau Server-licentie toestaat. Wanneer u de Databeheer\-productcode op uw Tableau Server-implementatie activeert, bevat deze een specifiek aantal Tableau Prep Conductor-kernen. In dit scenario mag het totale aantal kernen op alle computers niet groter zijn dan het totale aantal dat door de Tableau Server-licentie en de Databeheer\-licentie samen zijn toegestaan.

In dit onderwerp verwijzen we naar de kernen die zijn gelicentieerd via de Tableau Server-licentie als Tableau Server-kernen, en naar de kernen die zijn gelicentieerd via Databeheer als Tableau Prep Conductor-kernen.

Hier volgen enkele concepten die van toepassing zijn op de manier waarop licenties worden toegepast in een kerngebaseerde statistiek:

- Voor een knooppunt kan slechts één type licentie worden verleend: Tableau Server-kernen of Tableau Prep Conductor-kernen.
- De Tableau Prep Conductor-kernen worden toegepast op elk knooppunt dat bestemd is voor het uitvoeren van Tableau Prep Conductor en wanneer de Backgrounder op dat knooppunt is ingesteld om alleen achtergrondopdrachten voor de flow uit te voeren. In dit geval kan het totale aantal kernen op dit knooppunt niet groter zijn dan het aantal kernen dat de Databeheer\-licentie toestaat. Als voor dit knooppunt naast Tableau Prep Conductor, Backgrounder en Data-engine een ander gelicentieerd proces is ingeschakeld, heeft dit knooppunt een kernlicentie van Tableau Server nodig.
- Zoals hierboven vermeld, heeft de rol van het Backgrounder-knooppunt er ook invloed op welke licentie door een knooppunt wordt gebruikt. Als de rol van het Backgrounder-knooppunt bijvoorbeeld is ingesteld om alle soorten jobs uit te voeren (dit is de standaard), wordt dit knooppunt gelicentieerd via de Tableau Server-kernen. Zie [Knooppuntrollen in Tableau Server](https://help.tableau.com/current/server/nl-nl/server_node_roles.htm) voor meer informatie over knooppuntrollen.
    
    Zie de volgende tabel en beslissingsflow om te begrijpen hoe een knooppunt wordt gelicentieerd:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Als een knooppunt over het volgende beschikt ...</b></td><td><b>telt de kern op het knooppunt mee voor ...</b></td><td><b>wordt het knooppunt gelicentieerd met ...</b></td></tr><tr><td><p>een van de volgende processen is ingeschakeld:</p><ul><li>Toepassingsserver</li><li>Backgrounder (knooppuntrol is ingesteld om alle jobs uit te voeren)</li><li>Bestandsarchief</li><li>Data Server</li><li>VizQL Server</li></ul></td><td>Totaal aantal Tableau Server-kernen.</td><td>Tableau Server-kernen.</td></tr><tr><td><p>alleen de volgende processen zijn ingeschakeld:</p><ul><li>Tableau Prep Conductor</li><li>Backgrounder (knooppuntrol is ingesteld om alleen flows uit te voeren)</li><li>Data-engine</li></ul></td><td><p>Totaal aantal Tableau Prep-kernen gekocht via <span class="mc-variable Variables.DM_sku variable">Databeheer</span>.</p><p class="note"><b>Opmerking:</b> als er geen Tableau Prep Conductor-kernen beschikbaar zijn, maar wel Tableau Server-kernen, dan worden Tableau Server-kernen gebruikt.</p></td><td><p>Tableau Prep-kernen inbegrepen in <span class="mc-variable Variables.DM_sku variable">Databeheer</span>.</p><p class="note"><b>Opmerking:</b> als er geen Tableau Prep Conductor-kernen beschikbaar zijn, maar wel Tableau Server-kernen, dan worden Tableau Server-kernen gebruikt.</p></td></tr></tbody></table>

![beslissingsflow voor licenties](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_licensing_flow_chart.png)

Zie [Tableau Server-processen](https://help.tableau.com/current/server/nl-nl/processes.htm) voor meer informatie over gelicentieerde processen.

Zie [Overzicht van Tableau Server-licenties](https://help.tableau.com/current/server/nl-nl/license_server_overview.htm) voor meer informatie over Tableau Server-licenties.