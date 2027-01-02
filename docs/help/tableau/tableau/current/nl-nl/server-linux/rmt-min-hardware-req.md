---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8a0d2d9df76dee1e7a60005f89dd0cfa7250041024ca5f617708df3d43da31c
title: "Minimale hardwarevereisten en -aanbevelingen: Resource Monitoring Tool"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-min-hardware-req.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-min-hardware-req.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76a369f0042f775f470ce4b960129d89d4e6c6e26f0c76e0043bcb796bec15ed
description: Minimum hardware requirements and recommendations for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Minimale hardwarevereisten en -aanbevelingen voor Resource Monitoring Tool van Tableau

Resource Monitoring Tool van Tableau verzorgt alle verwerking, aggregatie, opslag en webinterfaces voor de bewakingsdata die zijn verzameld via uw Tableau Server-installatie.

## Minimale hardware-aanbevelingen voor RMT Server

Voor productiedoeleinden moet de computer waarop u Resource Monitoring Tool installeert, voldoen aan of de onderstaande hardware-aanbevelingen overtreffen.

- 8 fysieke CPU-cores (16 vCPU's)
- CPU's moeten SSE4.2- en POPCNT-instructiesets ondersteunen
- 64 GB aan RAM
- 500 GB schijfruimte voor RMT-server
- SSD-schijf of gelijkwaardig voor prestaties

Voor RMT Server-installaties die voldoen aan de hierboven gespecificeerde minimale hardware, kan Resource Monitoring Tool prestatierapporten leveren voor Tableau Server-implementaties met maximaal 10.000 weergaven per uur.

Bij implementaties met een hogere weergavebelasting per uur of een zeer hoog aantal achtergrondtaken kunnen datavertragingen optreden. In deze gevallen moet u uw hardware mogelijk upgraden.  

## Resource Monitoring Tool Agent: gebruik van bronnen

De Resource Monitoring Tool agent bewaakt het besturingssysteem en de processen en logboekbestanden van Tableau Server en stuurt prestatiedata en Tableau-logboekdata naar de Resource Monitoring Tool voor verwerking die bijna in realtime plaatsvindt. De agent moet worden geïnstalleerd op elke computer waarop Tableau Server wordt uitgevoerd.

Op Tableau Server-installaties die voldoen aan [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server_hardware_min.htm#minimum-hardware-requirements-for-installation) kunt u het volgende verwachten:

- Normaal gesproken zien we dat de agent gemiddeld 0-5% CPU gebruikt, met incidentele pieken naar boven. Onze prestatiedoelstelling is een gemiddeld CPU-gebruik van 10% of minder.
- De agent gebruikt doorgaans 200 MB RAM of minder, met incidentele pieken tijdens perioden met zwaardere Tableau Server-activiteit.
- Er wordt minimaal 10 GB vrije schijfruimte aanbevolen voor de computer waarop de agent is geïnstalleerd.

## Installeren in een cloudomgeving

Resource Monitoring Tool kan worden geïnstalleerd op een virtuele machine in elke cloudomgeving die u gebruikt voor uw Tableau-servers. De virtuele machine waarop RMT Server is geïnstalleerd, moet voldoen aan dezelfde minimale hardwarevereisten als [hierboven beschreven](#RMT).

## Wie kan dit doen?

Om Resource Monitoring Tool te installeren, moet u al het volgende zijn:

- Beheerder op de computer waarop u Resource Monitoring Tool installeert.
- Tableau Server-beheerder.
- Resource Monitoring Tool\-beheerder.