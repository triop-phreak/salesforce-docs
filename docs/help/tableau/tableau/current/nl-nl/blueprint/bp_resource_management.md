---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4a9576cc8c750f5b0c0bbc598656aea65d0035f1b0488469b34934550f0e996
title: Resourcebeheer
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd44e74adc28562afb084665742138e867f4f8c1e46045cd94c2a8aa45ca3df3
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Resourcebeheer

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Opmerking: dit onderwerp is alleen van toepassing op Tableau Server.

Terwijl sitebeheerders nieuwe en relevante inhoud op hun sites moeten onderhouden, zoals beschreven in [Meting van betrokkenheid van en implementatie door Tableau-gebruikers](https://help.tableau.com/current/blueprint/nl-nl/bp_measure_user_engagement.htm), hebben serverbeheerders toezicht op de gehele server en hoe de bronnen van de server worden gebruikt, zoals beschreven in [Tableau-monitoring](https://help.tableau.com/current/blueprint/nl-nl/bp_monitoring.htm). De normen die u definieert, moeten worden gedocumenteerd en gepubliceerd op het [Tableau-inschakelings-intranet](https://help.tableau.com/current/blueprint/nl-nl/bp_enablement_intranet.htm). Dit wordt uitgelegd in [Tableau-communicatie](https://help.tableau.com/current/blueprint/nl-nl/bp_communications.htm). Houd er rekening mee dat systeemprestaties een gedeelde verantwoordelijkheid zijn.

## Audits van verouderde inhoud

Als inhoud wordt gepubliceerd via een geplande vernieuwing maar niet wordt bekeken, verbruikt deze inhoud systeembronnen en wordt het mogelijk moeilijker voor gebruikers om relevantere inhoud in Tableau Server te vinden. De ongebruikte inhoud zal ook de back-up- en hersteltijden in Tableau Server verhogen. Verouderde inhoud moet twee tot vier keer per jaar worden verwijderd. Zie [Verouderde inhoud](https://help.tableau.com/current/server/nl-nl/adminview-stale-content.htm) voor meer informatie.

## Toezicht houden op de grootte

Houd de inhoud in de gaten door beleid in te stellen voor werkmappen en de grootte van databronnen. Stel in de weergave Statistieken voor ruimtegebruik [door data gestuurde waarschuwingen](https://help.tableau.com/current/pro/desktop/nl-nl/data_alerts.htm) in. Zo kunt u identificeren welke werkmappen en databronnen de limiet voor verwachte grootte overschrijden, waarbij u gebruikmaakt van de versie van de standaardwerkmap voor beheerdersweergaven die u hebt gedownload en gepubliceerd met geëxtraheerde databronnen. Als u bijvoorbeeld de standaard instelt dat de extracten kleiner moeten zijn dan 1 GB, kan een waarschuwing worden ingesteld voor alles wat groter is.

## Toezicht houden op de laadtijd

Monitor de inhoud door beleid in te stellen voor de laadtijden van werkmappen. Stel [door data gestuurde waarschuwingen](https://help.tableau.com/current/pro/desktop/nl-nl/data_alerts.htm) in voor lange laadtijden van weergaven, waarbij u gebruikmaakt van de versie van de standaardwerkmap voor beheerdersweergaven die u hebt gedownload en gepubliceerd met geëxtraheerde databronnen. Gebruik voor werkmappen met lange laadtijden de prestatieregistratie van [Tableau Desktop](https://help.tableau.com/current/pro/desktop/nl-nl/perf_record_create_desktop.htm) of [Tableau Server](https://help.tableau.com/current/server/nl-nl/perf_record_create_server.htm) om dieper in de gebeurtenissen en timing te duiken.