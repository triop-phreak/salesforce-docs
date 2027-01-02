---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c05a14cb74bf6d11313dedcf30a746ec4447b5630fcd52a7fa1a5db35a0c641a
title: Databronnen en werkmappen publiceren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/publish_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/publish_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56542b5e2125fd9cff28dea9b648195da1e8351e9283e24d5296e4f51314dc51
description: Overview of publishing data sources and workbooks to share your work.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databronnen en werkmappen publiceren

Stel dat u een weergave maakt die een nieuwe reeks vragen blootlegt in de data die u gebruikt, en u wilt deze analyse delen met andere mensen die deze data gebruiken. Of misschien bent u de Data-steward van uw team, verantwoordelijk voor het bouwen van de datamodellen die zijn goedgekeurd voor gebruik door analisten, en voor het voldoen aan de vereisten van uw organisatie op het gebied van beveiliging, naleving, prestaties, enzovoort.

U kunt uw werk delen met de rest van uw team door het te publiceren op Tableau Server of Tableau Cloud. Nadat het is gepubliceerd, hebben u en uw team er toegang toe via uw webbrowser of de mobiele Tableau-app. Door databronnen te publiceren, kunt u ook het databeheer centraliseren.

### In andere bronnen

Raadpleeg de volgende onderwerpen voor de stappen voor het publiceren:

- [Een databron publiceren](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources.htm)
- [Uitgebreide stappen voor het publiceren van een werkmap](https://help.tableau.com/current/pro/desktop/nl-nl/publish_workbooks_howto.htm)
- [Werkmappen uploaden naar een Tableau-site](https://help.tableau.com/current/pro/desktop/nl-nl/upload.htm)

**Opmerking:** als u niet over Tableau Cloud of Server beschikt, kunt u analyses delen op Tableau Public, een gratis cloudservice. Zoals de naam al aangeeft, zijn weergaven die in Tableau Public zijn gepubliceerd, openbaar toegankelijk. Zie [Werkmappen opslaan met Tableau Public](https://help.tableau.com/current/public/desktop/nl-nl/publish_workbooks_tableaupublic.htm) voor meer informatie.

## Waarom publiceren

U kunt databronnen en werkmappen publiceren wanneer u de doelgroep voor uw data-analyses binnen uw organisatie wilt vergroten. Met publiceren kunt u het volgende doen:

- Samenwerken en delen met anderen
    
    Bied mensen in uw organisatie de mogelijkheid om gepubliceerde weergaven te bekijken, ermee te communiceren, te downloaden, zich erop te abonneren, ze te delen, te bewerken en op te slaan, zelfs als ze Tableau Desktop niet gebruiken. Weergaven verwerken in blogberichten of websites.
- Data- en databasedriverbeheer centraliseren
    
    Maak en publiceer datamodellen die iedereen kan gebruiken. Dankzij gecentraliseerd databeheer deelt u één enkele bron voor uw Tableau-data. Alle werkmappen die aan de gepubliceerde data zijn gekoppeld, bevatten updates ervan.
    
    Wanneer u data publiceert en er verbinding mee maakt op de server, hoeven mensen die verbinding maken met de data vanuit Tableau Desktop bovendien geen databasedrivers op hun eigen computer te installeren en onderhouden.
- Ondersteuning van mobiliteit
    
    Krijg toegang tot uw data vanaf een andere computer of locatie, via een webbrowser of de Tableau Mobile iOS-app. Meld u aan bij de Tableau Server van uw organisatie via een privénetwerk op een externe locatie.

## Wat u kunt publiceren

De inhoudstypen die u kunt publiceren, zijn onder meer:

- **Databronnen:** u kunt databronnen publiceren die anderen kunnen gebruiken om nieuwe werkmappen te maken. Een databron kan een directe (of live) verbinding met uw database bevatten of een extract dat u volgens een planning kunt vernieuwen.
    
    Zie [Best practices voor gepubliceerde databronnen](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources_about.htm) voor meer informatie.
- **Werkmappen:** werkmappen bevatten uw weergaven, dashboards en verhalen, en dataverbinding. U kunt lokale resources opnemen, zoals achtergrondafbeeldingen en aangepaste geocodering, als deze zich op een locatie bevinden waartoe de server of andere Tableau-gebruikers geen toegang hebben.

## Wie mag publiceren

Om te kunnen publiceren naar Tableau Server of Tableau Cloud, moet uw server- of sitebeheerder u de volgende mogelijkheden verlenen:

- Een _siterol_ van Creator (voorheen Uitgever) op de site waarop u publiceert.
- De mogelijkheden Weergeven en Opslaan ingesteld op Toegestaan op het project waarin u publiceert.

Als u Tableau Desktop gebruikt en niet zeker weet of u naar een server kunt publiceren of als u problemen ondervindt bij het publiceren, neem dan contact op met uw Tableau-beheerder. Als u een beheerder bent, raadpleegt u [Toegang tot en eigendom van inhoud](https://help.tableau.com/current/server/nl-nl/permissions.htm) in de Help van Tableau Server (of de [Tableau Cloud-versie](https://help.tableau.com/current/online/nl-nl/permissions.htm)) voor meer informatie over siterollen en machtigingen.

## Andere artikelen in deze sectie