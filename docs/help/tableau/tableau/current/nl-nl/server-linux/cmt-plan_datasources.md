---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea0607947f1c656b29f04b6fda591ae22d81e53878edde85cda0531d5d295d65
title: "Migratieplannen: Gepubliceerde databronnen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-plan_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0a77c48080a38c6f504dc93683db2e5058ce44cfddcb1aa94ccdda8191ae819
description: Select, map, and transform published data sources when building a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Migratieplannen: Gepubliceerde databronnen

De volgende stap voor het maken van een migratieplan in de Content Migration Tool van Tableau, is het selecteren, toewijzen en toevoegen van eventuele transformaties aan uw gepubliceerde databronnen. Het proces lijkt sterk op de stap Werkmappen van de planningsfase, met name de stap voor databrontoewijzingen.

**Opmerking:** Als uw werkmappen of databronnen extracten bevatten, zorg er dan voor dat u de informatie in [Werkmappen en databronnen met ingesloten extracten migreren](https://help.tableau.com/current/server-linux/nl-nl/cmt-migration_extracts.htm) leest en begrijpt.

## Stap 1: Selectie

Als u de fase Gepubliceerde databronnen van het migratieplan start, selecteert u alle databronnen die u wilt opnemen in het migratieplan:

![Selectie van databron voor datatoewijzing.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-datasource-selection.png)

De databronnen worden pas geselecteerd op het moment van migratie. U hebt twee selectiemethoden. Gebruik Specific Data Sources om een of meer gepubliceerde databronnen te kiezen. Klik op Refresh om de lijst met beschikbare gepubliceerde databronnen opnieuw te laden.

De tweede optie is All Data Sources, waarmee elke databron op de bronsite wordt geselecteerd.

## Stap 2: Toewijzing

De volgende stap is het toewijzen van uw oorsprong van databronnen aan de nieuwe bestemming. Dit is qua functionaliteit vergelijkbaar met het toewijzen van werkmappen.

![De pagina Databrontoewijzing met vervolgkeuzemenu om toewijzingen toe te voegen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-datasource-mapping.png)

Als u hier niets wijzigt, worden de geselecteerde databronnen gewoon geïmplementeerd met dezelfde naam en hetzelfde project als de bron. Klik op Add Mapping om databrontoewijzing toe te voegen. De volgende opties verschijnen in het toewijzingsgebied.

![Een formulier met velden voor naam, project, bestemmingsnaam en -project.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-datasource-mapping-options.png)

De invoer heeft de volgende opties:

### Verwijderen

Door op de link Delete te klikken, wordt deze toewijzingsinvoer verwijderd.

### Naam

Gebruik het menu Name om de databron te selecteren die u wilt toewijzen. U kunt (All Selected Data Sources) selecteren om alle databronnen te kiezen.

### Project

Het Project is het project van de bijbehorende namen van databronnen.

### Bestemmingsnaam

Standaard gebruikt Content Migration Tool dezelfde Destination Name(Same As Source), waarbij de oorspronkelijke naam in het bronbestand behouden blijft, maar u kunt hier een nieuwe naam typen voor de bestemmingsmap.

### Bestemmingsproject

Als uw bestemmingsprojecten al op uw site zijn gemaakt, kunt u kiezen in welk project u uw gemigreerde werkmappen wilt plaatsen of klikt u op Add New om een nieuw project te maken. U kunt verschillende projectbestemmingen maken voor individuele databronnen.

![Een formulier voor het toevoegen of wijzigen van databronnen, met velden voor naam, project, bestemmingsnaam en -proces.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-datasource-mapping-dest-proj.png)

Als er meerdere toewijzingsinvoeren bestaan voor een enkele databron, wordt in de meeste situaties een validatiefout weergegeven die moet worden verholpen om door te kunnen gaan. Hierop bestaat één belangrijke uitzondering: een databron kan overeenkomen met zowel een specifieke selectie als een projectbrede toewijzingsinvoer. In dat geval wordt de meer specifieke invoer gebruikt.

Wanneer u alle benodigde databrontoewijzingen hebt voltooid, klikt u op Next om door te gaan.

![Het pictogram Volgende.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-icon-next.png)

## Stap 3: Transformaties van databronnen

U kunt uw databronnen wijzigen met behulp van de transformatieoptie. Klik op Add Transformation om de lijst met beschikbare transformaties te bekijken.

![Een vervolgkeuzemenu om een transformatie toe te voegen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-datasource-transform-add-list.png)

Als u een van de databrontransformaties selecteert, wordt het venster Edit Transformation geopend. Gebruik dit om uw geselecteerde databronnen aan te passen. Transformaties worden uitgevoerd in de volgorde waarin ze worden vermeld, van boven naar beneden.

Voor de meeste databrontransformaties zijn er twee basisstappen. De eerste stap is het invoeren van de Match Criteria voor de gewenste databron. Afhankelijk van welk verbindingstype u selecteert, verschijnen er meer velden op het tabblad Match Criteria.

![Een dialoogvenster om een transformatie te bewerken.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-datasource-transform-edit-match.png)

De tweede stap is afhankelijk van welk transformatietype u toevoegt. Alle databrontransformaties hebben verschillende waarden die op het tweede tabblad moeten worden ingevoerd.

U kunt notities toevoegen in de sectie Comments aan de linkerkant van het venster Edit Transformation voor elke transformatie die u toevoegt.

### Tabel-/schemanaam vervangen

Op het tabblad Options kunt u een tabel- of schemanaam geheel of gedeeltelijk vervangen.

### Berekeningsformule instellen

Op het tabblad New Calculation Formula kunt u de berekening voor een kolom vervangen.

![Interface voor het definiëren van een formule in een kolomtransformatie-instelling.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-datasource-transform-set-calc.png)

### Verbindingsinformatie instellen

Op het tabblad Nieuwe verbindingswaarden voert u de verificatiemethode en verbindingsdetails in voor de nieuwe databron. Afhankelijk van welk verbindingstype u selecteert, verschijnen er meer velden.

![Een tekstveld met de naam 'Bestandspad'.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-datasource-transform-set-cx.png)

### Aangepaste SQL instellen

Op het tabblad Nieuwe aangepaste SQL voert u de naam in van de aangepaste SQL-query die u wilt wijzigen voor Overeenkomende querynaam. De querynaam moet overeenkomen met de aangepaste SQL-querynaam uit de fysieke laag van de databron. Als deze namen niet overeenkomen, zal de transformatie mislukken. Zie [Het Tableau-datamodel](https://help.tableau.com/current/server-linux/nl-nl/datasource_datamodel.htm) voor meer informatie over datamodellering en de fysieke laag.

Nadat u de naam van de query hebt ingevoerd, voert u de gewenste Aangepaste SQL in het tekstveld in. Houd er rekening mee dat een aangepaste SQL een negatieve invloed kan hebben op de prestaties van uw werkmappen als deze op onjuiste wijze wordt gebruikt.

![Een tekstvak met de naam 'Overeenkomende querynaam' en een groter tekstvak met de naam 'Aangepaste SQL'.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-transform-set-custom-sql.png)

### Extract verwijderen

Er is geen tabblad Options voor deze transformatie. Typ de informatie Match Criteria en het extract wordt tijdens de migratie verwijderd.

### Tableau Bridge gebruiken

Er is geen tabblad Options voor deze transformatie. Typ de informatie Match Criteria en de databronnen die zich binnen een privénetwerk bevinden (niet toegankelijk voor het openbare internet), mogen worden vernieuwd met behulp van Tableau Bridge.

Op de Tableau Cloud\-bestemmingssite moet Tableau Bridge geconfigureerd zijn voordat databronnen worden gemigreerd. Zie [Tableau Bridge gebruiken](https://help.tableau.com/current/online/nl-nl/data_fresh_sync_section.htm) in Help bij Tableau Cloud voor informatie over Tableau Bridge. Na de migratie moet aan de databronnen een vernieuwingsschema worden toegewezen via Tableau Cloud.

### Opgeslagen referenties toepassen

Verouderd in versie 2022.3. Gebruik in plaats daarvan de databrontransformatie Verbindingsinformatie instellen.

Voer op het tabblad Opties de Tableau-gebruikersnaam en bijbehorende Gebruikersnaam opgeslagen referenties in voor de dataverbinding. U kunt opgeslagen referenties alleen toepassen op bestaande dataverbindingen op de pagina Accountinstellingen van de Tableau-site. Zie [Opgeslagen referenties voor dataverbindingen beheren](https://help.tableau.com/current/server-linux/nl-nl/manage_stored_credentials.htm) voor meer informatie.

![In twee tekstvakken wordt gevraagd om een Tableau-gebruikersnaam en een gebruikersnaam voor opgeslagen referenties.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-datasource-transform-saved-credentials.png)

## Stap 4: Publicatieopties

De laatste stap in de fase Gepubliceerde databron is het maken van transformaties voor machtigingen en tags, en het afronden van de publicatieopties die specifiek zijn voor de databronnen.

![Het dialoogvenster Publicatieopties voor databron.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-datasource-pub-options.png)

#### Nieuwere databronnen overschrijven

Indien geselecteerd, wordt een databron gepubliceerd, zelfs als deze een databron overschrijft die recentelijk is bijgewerkt.

#### Machtigingen voor databronnen kopiëren

Indien geselecteerd, zal de migratietool proberen de door de bron gepubliceerde databronmachtigingen zo goed mogelijk overeen te laten komen.

#### Extractvernieuwingsschema's kopiëren

Indien geselecteerd, probeert de migratietool het extravernieuwingsschema voor de bestemmingsdatabron in te stellen op schema's die overeenkomen met de naam van de bron.

**Opmerking:** Er kunnen geen extractvernieuwingsschema's worden gemaakt in Tableau Cloud. Deze optie is niet beschikbaar als de bestemming een Tableau Cloud\-site is. Zie [Migratiebeperkingen](https://help.tableau.com/current/server-linux/nl-nl/cmt-migration_limitations.htm) voor meer informatie.

#### Ingesloten referenties voor databronnen kopiëren

Kopieer de ingesloten referenties voor gepubliceerde databronnen. Alleen beschikbaar bij het migreren van Tableau Server- naar Tableau Cloud-sites. Zie [Werkmappen en databronnen met ingesloten referenties migreren](https://help.tableau.com/current/server-linux/nl-nl/cmt-migration_embedded_credentials.htm) voor meer informatie.

**Opmerking:** CMT ondersteunt de migratie van ingesloten referenties voor OAuth-verbindingen niet. Om OAuth-referenties naar de bestemmingssite te migreren, gebruikt u de databrontransformatie [Verbindingsinformatie instellen](#plan_datasrc_trans).

#### Databroneigenaar kopiëren

Kopieer de instellingen van de databroneigenaar van de bronlocatie om de databroneigenaar toe te wijzen. Indien niet geselecteerd, krijgt de Content Migration Tool\-gebruiker het eigendom van de databron op de bestemmingslocatie.

#### Gebruikerstoewijzingen toepassen

Pas gebruikerstoewijzingen toe om het eigendom van inhoud toe te wijzen. Selecteer deze optie als er verschillen zijn in de syntaxis van de gebruikersnaam op de bestemmingslocatie. Zie [Migratieplannen: Machtigingen en eigendom](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_users.htm) voor meer informatie.

### Opties toevoegen

Klik op het vervolgkeuzemenu Add Option voor de verschillende soorten transformaties die u kunt toevoegen:

![Een vervolgkeuzemenu om tags toe te voegen of te verwijderen, schema's voor het vernieuwen van extracten toe te passen of machtigingen in te stellen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-datasource-pub-options-add.png)

Voor alle verschillende soorten transformaties zijn er twee basisstappen. De eerste stap is het maken van de selectie voor de transformatie. Selecteer in dit geval de databron(nen) die u wilt transformeren. Bovenaan de lijst kunt u Apply to all published data sources selecteren, een optie om automatisch alle databronnen te selecteren voor toekomstige transformaties. U kunt ook de optie Refresh voor het weergavevenster van de databron kiezen om eventuele wijzigingen of updates van de bronsite weer te geven.

![Een dialoogvenster om machtigingen op bronniveau voor gepubliceerde data in te stellen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-datasource-pub-perms.png)

De tweede stap is het invoeren van de specifieke selecties voor de transformatie die u selecteert.

### Tags verwijderen

Zodra de databronnen zijn geselecteerd waaruit u tags wilt verwijderen, voert u alle tags in die u wilt verwijderen door ze in het veld onderaan in te voeren en op Add te klikken. Vanuit dit scherm kunt u ook verwijderen uit de databronnen van de bron of bestemming selecteren. Als u een eerder ingevoerde tag wilt verwijderen, klikt u erop en drukt u op de toets Verwijderen.

![Een dialoogvenster om tags uit gepubliceerde databronnen te verwijderen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-datasource-pub-tags-remove.png)

### Tags toevoegen

Nadat u de gewenste databronnen hebt geselecteerd, voert u eventuele tags in die u wilt toewijzen door ze in het veld onderaan in te voeren en op Add te klikken. Als u een tag wilt verwijderen, klikt u erop en drukt u op de toets Verwijderen.

![Een dialoogvenster om tags toe te voegen aan gepubliceerde databronnen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-datasource-pub-tags-add.png)

Daarnaast kunt u bij elk van de transformaties opmerkingen invoeren in de sectie Comments aan de linkerkant van het venster Transformatie bewerken.

### Extractvernieuwingsschema's toepassen

Bij deze transformatie worden extravernieuwingsschema's voor de bestemming toegepast op gemigreerde databronnen. De lijst met gegenereerde schema's is afkomstig van de bestemming.

**Opmerking:** Er kunnen geen extractvernieuwingsschema's worden gemaakt in Tableau Cloud. Deze optie is niet beschikbaar als de bestemming een Tableau Cloud\-site is. Zie [Migratiebeperkingen](https://help.tableau.com/current/server-linux/nl-nl/cmt-migration_limitations.htm) voor meer informatie.

![Een dialoogvenster om een schema voor het vernieuwen van extracten toe te passen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-datasource-pub-extract-sched.png)

### Machtigingen instellen

Het laatste type transformatie is het bewerken van de machtigingen voor de geselecteerde databronnen. Voer een groep of gebruiker in en klik op Add. Pas de machtigingen naar wens aan. De vier verschillende opties voor de machtigingen zijn Allow , Deny , Inherit of de Source Value behouden.

![Een dialoogvenster om machtigingen op bronniveau voor gepubliceerde data in te stellen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-datasource-pub-perms-new.png)

## Stap 5: Doorgaan naar de volgende stap

Als u klaar bent, klikt u op Next om door te gaan naar de sectie [Migratieplannen: Machtigingen en eigendom](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_users.htm) van de planningsfase.

## Wie kan dit doen?

Tableau-sitegebruiker met een Explorer-rol of hoger. Als u inhoud wilt migreren, moeten de opties **Weergave** en **Een kopie downloaden/opslaan** beschikbaar zijn voor werkmappen op de bronsite en **Weergave** en **Publiceren** voor doelprojecten op de bestemmingssite. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.