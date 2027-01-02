---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 975265a00c0e59fc75b56a00c79513edffb3924dfdf7459d8678023c3bcaea6d
title: Verifiera Tableau Server-uppdatering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-baseline-verify-ug.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-verify-ug.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c85d0238718ef171ad48f7df48e3d3ccad768d4bf52112f3b051f13f51e71274
description: Verify that a Tableau Server upgrade was successful.
---
[Hoppa till huvudinnehåll](#main-content)

# Verifiera Tableau Server-uppdatering

Ta hjälp av dessa ämnesavsnitt för att verifiera att serveruppgraderingen genomfördes.

## Verifiera Tableau Service-processer

Starta verifieringsprocessen genom att logga in på TSM med kommandoraden och verifiera statusen för Tableau Server-processerna.

1. Öppna en ny kommandotolk som en användare med administratörsåtkomst.
    
    Mer information om hur du använder tsm-kommandoraden finns i [Använda tsm CLI](https://help.tableau.com/current/server/sv-se/tsm.htm#Using).
2. Kör följande kommando för att visas status på alla Tableau Server-processer: `tsm status -v.`

**Tänk om jag nekas åtkomst när jag försöker köra TSM-kommandon?**

Kontrollera att det konto du använder är medlem i gruppen med lokala administratörer på den Windows-dator där du installerar Tableau Server.

## Verifiera globala TSM-inställningar

Ta skärmbilder av webbgränssnittsinställningarna för TSM innan du uppgraderar. [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server/sv-se/sign_in_tsm.htm) och jämför inställningarna med de på skärmbilder.

## Aktivera prenumerationer och schemaläggning

1. [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/current/server/sv-se/sign_in_server_admin.htm) som administratör för Tableau Server.
2. Gå till sidan för serveromfattande scheman:
    
    - Klicka på sidan Scheman i den vänstra rutan på en Tableau-server där det bara finns en plats (standard).
    - På en Tableau Server med mer än en webbplats klickar du på Hantera alla webbplatser på listrutemenyn uppe till vänster i rutan och klickar sedan på Scheman.
3. Klicka på Markera alla på sidan Scheman.
4. Markera Aktivera i menyn Åtgärd och klicka sedan på Aktivera i uppmaningen som visas.

## Verifiera användaråtkomst

Om du har ett användarkonto loggar du in på Tableau Server via Tableau Desktop och webbläsare.

Om Tableau Server är tillgängligt utanför organisationen måste du verifiera internetanslutningen.

Om organisationen tillåter mobil anslutning till Tableau Server kan du logga in på servern via en mobil enhet.

Om du använder OAuth och inte kan ansluta från Tableau Desktop kontrollerar du att `net.properties`\-filen inte behöver uppdateras. Mer information finns i [Proxyanpassning](https://help.tableau.com/current/server/sv-se/server-upgrade-prepare-gather-config.htm#JREProxy)

## Visa publicerade arbetsböcker

Om du har ett användarkonto loggar du in på Tableau Server för att bläddra bland publicerade arbetsböcker. Öppna arbetsböckerna för att visa dem i webbläsaren

## Verifiera publicering av arbetsböcker och datakällor

Logga in på ett konto med Creator-licens och verifiera webbredigeringsfunktionen för att ansluta med data samt skapa och publicera arbetsböcker och datakällor:

- [Anslut till data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_connect.htm)
- [Publicera en datakälla på webben](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasource_on_web.htm)
- [Ladda upp arbetsböcker till en Tableau-plats](https://help.tableau.com/current/pro/desktop/sv-se/upload.htm)

## Verifiera Tableau Prep Builder

Om Tableau Prep Builder används inom organisationen ska du verifiera att det går att anslut till data, öppna flöden och andra Prep-uppgifter. Se [Tableau Prep: Anslut till data](https://help.tableau.com/current/prep/sv-se/prep_connect.htm).

## Verifiera antalet Tableau-objekt

Anteckna hur många projekt, arbetsböcker, vyer, datakällor, användare och grupper som finns i driftsättningen som del av uppgraderingsförberedelsen. Kontrollera att alla objekt fortfarande visas.

[Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/current/server/sv-se/sign_in_server_admin.htm) som administratör för Tableau Server.

- Verifiera antalet projekt, arbetsböcker, vyer och datakällor
- Verifiera antalet användare och grupper

## Verifiera API-funktioner

Om Tableau API:er har driftsatts och används för att utveckla innehåll måste du verifiera att dessa fungerar som de ska.

### REST API

Verifierar REST API-åtkomst och autentisering genom att köra samma URL-adress från [Kom igång-självstudie: Introduktion och installation](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_get_started_tutorial_intro.htm):

`curl "https://MY-SERVER/api/3.8/auth/signin" -X POST -d @signin.xml`

signin.xml-innehåll:

<tsRequest>
  <personalAccessTokenName="MY\_PAT\_NAME" 
	<credentials name="username" password="password" >
	 <site contentUrl="MarketingSite" />
  </credentials>
</tsRequest>

Exempelsvar:

<tsResponse version-and-namespace-settings>
  <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
	<site id="9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d"
	contentUrl="MarketingSite"/>
  </credentials>
</tsResponse>

### Kompatibilitetstester

Utför kompatibilitetstester för att verifiera att de utvecklade funktionerna i den uppgraderade Tableau Server-versionen fungerar som förväntat med dina befintliga lösningar:

- Tillägg för instrumentpaneler
- JavaScript API:er för inbäddad Tableau
- Kopplingar (webbdatakopplingar, Tacos)

Gå till [Rensa efter uppgradering](https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-post-ug-cleanup.htm).