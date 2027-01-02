---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1680ff11bd2d8cb874732b6e4e1b7606192b7c758332232219d3eb8985dfd34f
title: Tableau Server-processtatus
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dac6e6ef95f44be24c21dad606d5d9a5940766c38c7f96f180bcbfc48b9b393c
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-processtatus

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Opmerking: dit onderwerp is alleen van toepassing op Tableau Server.

Als Tableau Server goed functioneert, worden de meeste processen weergegeven als Actief, Bezet of Passief (Opslagplaats). In de onderstaande lijst staan de mogelijke processtatussen:

- Actief: het proces functioneert naar behoren. Zie Bestandsarchief in [Problemen met serverprocessen oplossen](https://help.tableau.com/current/server/nl-nl/service_status_troubleshoot.htm) voor details over mogelijke actieve statussen.

- Bezig: het proces is bezig met het uitvoeren van een taak. Zie Bestandsarchief en -opslagplaats in [Problemen met serverprocessen oplossen](https://help.tableau.com/current/server/nl-nl/service_status_troubleshoot.htm) voor meer informatie.

- Passief: de opslagplaats bevindt zich in de passieve modus.

- Zonder licentie: er is geen licentie voor het proces.

- Inactief: het proces is gestopt. De gevolgen hiervan verschillen per proces.

- Status niet beschikbaar: Tableau Server kan de status van het proces niet bepalen.

Ga naar de [Statuspagina van Tableau Server](https://help.tableau.com/current/server/nl-nl/service_viewstatus.htm) of de [Statuspagina van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm) om te zien wat de status van een proces is. Deze pagina's bevatten Tableau Server-processen en links naar documentatie voor het oplossen van problemen als een proces niet werkt zoals verwacht. Als u uw cursor over de statusindicator van een proces beweegt, wordt knopinfo getoond met de naam van het knooppunt en de poort waarop het proces wordt uitgevoerd.  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_server_process_status_635x369.png)

De [Resource Monitoring Tool](https://help.tableau.com/current/server/nl-nl/rmt-intro.htm) biedt vanaf versie 2019.3 en gelicentieerd als onderdeel van [Tableau Advanced Management](https://help.tableau.com/current/server/nl-nl/itm_intro.htm) een uitgebreid overzicht van de status van Tableau Server met behulp van een online gebruikersinterface voor alle functies, inclusief de processtatus. De Resource Monitoring Tool controleert de pagina http://{TableauServerUrl}/admin/systeminfo.xml van Tableau Server elke 15 seconden (standaard) om de status te controleren. Als de status offline is, of er niet binnen 30 seconden wordt gereageerd gedurende drie opeenvolgende peilingsintervallen, wordt een kritiek incident gecreëerd. Raadpleeg [Omgeving uitgeschakeld](https://help.tableau.com/current/server/nl-nl/rmt-incidents-environment-down.htm) voor meer informatie.

Om te integreren met externe monitoringtools voor bedrijven, gebruikt u de TSM REST API om de [status](https://help.tableau.com/v0.0/api/tsm_api/nl-nl/docs/tsm-reference.htm#status) van elk proces te verkrijgen.

AANBEVELING VOOR BEST PRACTICE:

Raadpleeg in geval van een fout [Problemen met serverprocessen oplossen](https://help.tableau.com/current/server/nl-nl/service_status_troubleshoot.htm) in de online Help en maak een momentopname van het logboek als u voor verdere hulp contact moet opnemen met de Tableau-ondersteuning.