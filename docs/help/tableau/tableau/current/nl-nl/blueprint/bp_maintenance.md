---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2abae6c6f1010838f1e8732cf773706645ac2fea2d90854574cbbf8a913b78c
title: Tableau-onderhoud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2352e59e50cda701f18be8cfd6fad8451cbd9e01604f2a07a6bcf7e2ad63ebb7
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau-onderhoud

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Naarmate het gebruik van analyses binnen uw organisatie groeit, wordt Tableau van cruciaal belang voor datagestuurde bedrijfsbeslissingen. Door regelmatige onderhoudsactiviteiten blijft uw Tableau-implementatie in topconditie. Veel onderhoudsbeslissingen zijn gebaseerd op de monitoringdata.

U stelt wijzigingsbeheerprocessen in werking om het toegenomen gebruik van analyses te ondersteunen, zoals prestatieafstemming, belastingstests en capaciteitsplanning voor Tableau Server. Voor zowel Tableau Server als Tableau Cloud moeten upgrades worden gepland en uitgevoerd, naast de plannen voor berichtvoering, training en ondersteuning om over te stappen naar een nieuwe versie van Tableau.

## Tableau Server

Tableau Server-beheerders controleren de status van de server, analyseren en monitoren de serveractiviteit, beheren geplande taken en voeren andere onderhoudsactiviteiten uit. De onderhoudsactiviteiten van Tableau Server staan vermeld in de onderstaande tabel:

<table class="table--plain"><thead><tr><th><p>Taak</p></th><th><p>Beschrijving</p></th><th><p>Met</p></th><th><p>Frequentie</p></th></tr></thead><tbody><tr><td><p>Synchronisatie van Active Directory</p></td><td><p>Synchroniseert Active Directory-groepen</p></td><td><p>Tableau Server-instellingen</p></td><td><p>Dagelijks</p></td></tr><tr><td><p>Een back-up maken van de productieomgeving</p></td><td><p>Hiermee maakt u een kopie van de inhoud en instellingen die de afgelopen zeven dagen zijn bewaard op een locatie buiten het Tableau Server-cluster</p></td><td><p>TSM CLI</p></td><td><p>Dagelijks</p></td></tr><tr><td><p>De productie herstellen naar de testomgeving</p></td><td><p>Hiermee maakt u de testomgeving gelijk aan de huidige staat van de productieomgeving</p></td><td><p>TSM CLI</p></td><td><p>Voorafgaand aan de belastingstests moet u een upgrade testen of deelnemen aan het bètaprogramma</p></td></tr><tr><td><p>Databaseonderhoud/</p><p>Opschonen logboekbestanden</p></td><td><p>Verwijder en archiveer Tableau Server-logboekbestanden, tijdelijke bestanden en rijen uit de tabel http_requests in de Tableau Server PostgreSQL-database</p></td><td><p>TSM CLI</p></td><td><p>Maandelijks</p><p>&nbsp;</p></td></tr><tr><td><p>Belastingstests/<br>Capaciteitsplanning</p></td><td><p>Krijg inzicht in de capaciteit van uw Tableau Server met betrekking tot uw omgeving, data, workload en gebruiksprofiel</p></td><td><p>TabJolt (alleen Windows)</p></td><td><p>Per kwartaal</p></td></tr><tr><td><p>Resourcebeheer</p></td><td><p>Archiveer verouderde inhoud die al 180 dagen niet is geopend</p></td><td><p>Beheerdersweergave</p></td><td><p>Twee tot vier keer per jaar voorafgaand aan de upgrade</p></td></tr><tr><td><p>Upgrades</p></td><td><p>Proces om nieuwe releases te evalueren en de upgrade te plannen/uit te voeren</p></td><td><p>TSM CLI</p></td><td><p>Frequentie die is overeengekomen tussen sponsors en projectteam</p></td></tr></tbody></table>

## Tableau Cloud

Een van de voordelen van Tableau Cloud is dat het door Tableau wordt onderhouden omdat het een SaaS-analyseplatform is. Hierdoor zijn minimale onderhoudswerkzaamheden nodig:

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>Taak</p></th><th><p>Beschrijving</p></th><th><p>Met</p></th><th><p>Frequentie</p></th></tr></thead><tbody><tr><td><p>Beheer van verouderde inhoud</p></td><td><p>Archiveer verouderde inhoud die al 180 dagen niet is geopend</p></td><td><p>Beheerdersweergave</p></td><td><p>Twee tot vier keer per jaar</p></td></tr><tr><td><p>Clientupgrades</p></td><td><p>Proces om nieuwe releases te evalueren en de clientupgrade te plannen/uit te voeren</p></td><td><p>Testen van clients</p></td><td><p>Op releaseschema</p></td></tr></tbody></table>

## Andere artikelen in deze sectie