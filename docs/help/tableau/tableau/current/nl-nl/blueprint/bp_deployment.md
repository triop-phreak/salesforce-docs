---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2acfb2e483ce402aad9a357828f1140e3aeb75b384ea193eda7a9d082cd2216
title: Tableau-implementatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8161057e1f9103a33b69f7847a8003de223c3b39645d0187b1743d7981a8a708
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau-implementatie

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Nu is het moment om prioriteit te stellen aan data en analyse. Uw bedrijf, ongeacht de omvang, verzamelt al data, maar analyseert hoogstwaarschijnlijk slechts een deel ervan om bedrijfsproblemen op te lossen, concurrentievoordelen te behalen en bedrijfstransformatie te stimuleren. Met de explosieve groei van bedrijfsdata, databasetechnologieën en de grote vraag naar analytische vaardigheden hebben de meest effectieve IT-organisaties vandaag de dag hun focus verlegd naar het mogelijk maken van selfservice. Dit doen zij door Tableau op grote schaal te implementeren en gebruiken, en door ongelijksoortige databronnen te organiseren, in te plannen en verenigen, zodat zowel zakelijke gebruikers als experts inhoud kunnen schrijven en consumeren.

Tableau vindt het belangrijk om keuzes te bieden die flexibiliteit ondersteunen, zodat de opties passen bij uw bedrijfsarchitectuur in plaats van dat u zich aan moet passen aan Tableau. Tableau Server en Tableau Cloud maken gebruik van uw bestaande technologie-investeringen en integreren in uw IT-infrastructuur zodat uw gebruikers een modern selfservice-analyseplatform tot hun beschikking hebben. Met opties als on-premises, cloud en gehost, is er ook voor u een versie van Tableau die aan uw eisen voldoet. Hieronder vindt u een vergelijking van de drie typen:

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>Type</td><td>Pluspunten</td><td>Nadelen</td></tr></thead><tbody><tr><td>Tableau Server - on-premises</td><td><p>Volledige controle over hardware en software</p><p>Infrastructuur en data blijven achter uw firewall</p></td><td><p>Toegewijde beheerders nodig om hardware en software te beheren</p><p>Extra infrastructuur nodig voor toegang buiten het netwerk (mobiel, extern)</p></td></tr><tr><td>Tableau Server - openbare cloud (IaaS)</td><td><p>Volledige controle over software op beheerde hardware</p><p>Infrastructuur op dezelfde plek als data (voor migratie naar cloud)</p><p>Flexibiliteit om hardware indien nodig op te starten en af te sluiten</p></td><td><p>Toegewijde beheerders nodig om software te beheren</p><p>Extra infrastructuur nodig voor toegang buiten het netwerk (mobiel, extern)</p></td></tr><tr><td>Tableau Cloud (SaaS)</td><td><p>Volledig gehoste oplossing (hardware, software-upgrades)</p><p>Snel te implementeren</p><p>Gemakkelijk toegankelijk voor extern publiek</p></td><td><p>Single-site in een multi-tenantomgeving</p><p>Kubussen worden niet ondersteund</p><p>Geen gastaccounttoegang</p></td></tr></tbody></table>

Tijdens de detectiefase voltooide IT de [Tableau-enquête naar de bedrijfsarchitectuur](https://help.tableau.com/current/blueprint/nl-nl/bp_enterprise_architecture.htm) voor het overeenkomstige implementatietype en verzamelde de [Data- en analyse-enquête van Tableau](https://help.tableau.com/current/blueprint/nl-nl/bp_data_analytics_survey.htm) van afdelingen en teams binnen uw organisatie. De enquête naar de bedrijfsarchitectuur helpt uw bij het identificeren van uw bedrijfsstandaarden en -processen voor technologie en platforms die uw met Tableau gaat integreren.

Afhankelijk van de rollen en verantwoordelijkheden binnen uw organisatie moet Tableau Server worden geïnstalleerd door een systeembeheerder en de aangewezen Tableau Server-beheerder, in coördinatie met de juiste IT-rollen. Voor Tableau Cloud integreert u met uw bestaande technologie en configureert u de site-instellingen. De Data- en analyse-enquête, ingevuld door bedrijfsteams, identificeert en prioriteert datagebruikscases, doelgroepgrootte en gebruikers. U gebruikt de in beide onderzoeken verzamelde informatie om uw implementatiestrategie te plannen, inclusief de omvang, installatie en configuratie van uw Tableau Server of de integratie en configuratie van Tableau Cloud. Naast dat beheerders Tableau Server moeten installeren of Tableau Cloud moeten configureren, moeten ze indien van toepassing ook de clientsoftware-installatie van Tableau Prep Builder, Tableau Desktop, Tableau Mobile en Tableau Bridge voor Tableau Cloud inplannen.

In dit document staan de best practices voor systeemintegratie en -implementatie. Dit helpt u bij het plannen van uw implementatiestrategie. Controleer voorafgaand aan de installatie van Tableau Server de planning ([Windows](https://help.tableau.com/current/server/nl-nl/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/plan.htm)) en baselineconfiguraties ([Windows](https://help.tableau.com/current/server/nl-nl/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/server_baseline_config.htm)). Ga voor volledige documentatie naar Aan de slag met Tableau Server ([Windows](https://help.tableau.com/current/server/nl-nl/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/get_started_server.htm)). Enterprise IT-beheerders moeten ook een bezoek brengen aan de [Gids voor bedrijfsbrede implementatie van Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/nl-nl/edg_intro.htm), waarin prescriptieve implementatierichtlijnen voor bedrijfsscenario's staan in de context van een referentiearchitectuur. De referentiearchitectuur weerspiegelt industriestandaard bedrijfsimplementaties. We hebben de referentiearchitectuur getest om de compliance van beveiligings-, schaal- en prestatiebenchmarks te verifiëren, die de best practices uit de branche bevestigen.

Ga voor meer informatie over de configuratie en het beheer van de Tableau Cloud-site naar [Een site beheren](https://help.tableau.com/current/online/nl-nl/to_site_startup.htm).

## Andere artikelen in deze sectie