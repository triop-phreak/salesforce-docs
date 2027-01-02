---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f73281a251d07f0c9425538d8180bacfce2b574925c0137c9149f066331fe09
title: Onafhankelijke gateway van Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_tsig_overview.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_tsig_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b460d148e3af3931eccf3c4ddd8bbfb2b0e0f0636c4f6dd4b3a20e8854a80d02
description: Overview of Tableau Server Independent Gateway reverse proxy and load balancer.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Onafhankelijke gateway van Tableau Server

Dit onderwerp biedt een overzicht van de onafhankelijke gateway van Tableau Server.

Onafhankelijke gateway is een reverse-proxyserver en loadbalancer gebaseerd op Apache httpd. Het gebruikt dezelfde Apache httpd-versie als het Tableau Server-gatewayproces binnen het Tableau Server-cluster, maar is geschikt voor implementatie in een netwerk-DMZ. Omdat onafhankelijke gateway onderdeel is van Tableau Server, wordt het beheerd door TSM en is er geen aparte configuratie nodig.

De configuratie beschikt over volledige kennis van de topologie van extern toegankelijke Tableau Server-componenten en wordt bijgewerkt wanneer de clustertopologie verandert. Na een eenvoudig installatieproces van onafhankelijke gateway worden configuratiekeuzes centraal gemaakt met behulp van Tableau Services Manager (TSM)-configuratie-items.

Met deze functie kan Tableau Server nu op twee manieren worden geconfigureerd:

- Tableau Server installeren in een op zichzelf staande installatie. Elke reverse-proxy moet apart worden geïnstalleerd en beheerd.
- ITableau Server installeren en onafhankelijke gateway installeren als een omgekeerde proxy die wordt beheerd door Tableau Server (versie 2022.1 en later).

## De voordelen van onafhankelijke gateway

Het gebruik van onafhankelijke gateway heeft de volgende voordelen ten opzichte van het installeren van een aparte reverse-proxy:

- **Volledig ondersteund:** de onafhankelijke gateway maakt deel uit van een Tableau Server-installatie en wordt volledig ondersteund door Tableau.
- **Tableau Server-bewust:** wanneer u een afzonderlijke reverse-proxy gebruikt, moet deze worden bijgewerkt wanneer de topologie van Tableau Server verandert. Onafhankelijke gateway is volledig op de hoogte van alle extern aanroepbare Tableau Server\-componenten en wordt bijgewerkt wanneer deze veranderen.

## Onafhankelijke gateway beheren

### Licentiebeheer

Als u Independent Gateway wilt gebruiken, moet u Advanced Management\-mogelijkheden hebben in Tableau Server. Er vindt geen licentieverlening plaats op het onafhankelijke gateway-knooppunt. Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm) voor meer informatie. Als u geen Advanced Management\-sleutel hebt geactiveerd of als de licentie verlopen is, ziet u het volgende gedrag:

- Als u Tableau Server probeert te configureren met onafhankelijke gateway, mislukt dit.
- Als u onafhankelijke gateway al gebruikt en de Advanced Management\-licentie verloopt, zal de server bij het opnieuw opstarten uitvallen.

### Back-up maken en herstellen

Er zijn geen gevolgen voor het maken van een back-up of herstellen met onafhankelijke gateway. Een back-up maken of herstellen van Tableau Server bevat geen informatie of configuratie voor onafhankelijke gateway. Als u de back-up gebruikt om een nieuwe installatie van Tableau te maken, moet u onafhankelijke gateway afzonderlijk installeren, configureren en inschakelen voor de nieuwe Tableau Server-installatie.

### Overwegingen voor hoge beschikbaarheid

U kunt meerdere instanties van onafhankelijke gateway installeren om een robuuste, hoge beschikbaarheid te bieden in uw reverse-proxy. Mogelijk wilt u ook het aantal onafhankelijke gateway-knooppunten verhogen als u een groot aantal clientsessies hebt die toegang hebben tot Tableau.

Alle knooppunten moeten hetzelfde besturingssysteem gebruiken. Zie [Softwarevereisten voor servers met meerdere knooppunten](https://help.tableau.com/current/server-linux/nl-nl/distrib_requ.htm#DistribPrereqOS) voor meer informatie.

## Topologie

Wanneer u Tableau Server configureert met onafhankelijke gateway, hoeft u geen aparte reverse-proxy meer in te stellen en te configureren. Onafhankelijke gateway verschijnt op de TSM-statuspagina als een externe service.

**Opmerking:** Op de statuspagina en in de statusuitvoer op de CLI wordt slechts één instantie van onafhankelijke gateway weergegeven, zelfs als u meerdere onafhankelijke gateway-knooppunten hebt geïnstalleerd.

## Volgende

[Tableau Server Installeren met onafhankelijke gateway](https://help.tableau.com/current/server-linux/nl-nl/server_tsig_new_install.htm)

## Andere artikelen in deze sectie