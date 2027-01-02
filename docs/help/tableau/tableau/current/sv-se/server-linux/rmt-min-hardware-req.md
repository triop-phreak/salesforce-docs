---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3795362c9756ecf524caeb92104a9159666fb4fd6acb6799baee08fe67ac123c
title: Minsta maskinvarukrav och rekommendationer - Resource Monitoring Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-min-hardware-req.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-min-hardware-req.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60abea7715d37f50359238b231dc2ac6fbd144cb5c54147c9bc00c043b0672a3
description: Minimum hardware requirements and recommendations for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Minsta maskinvarukrav och rekommendationer för Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool Hanterar all bearbetning, samling, lagring och alla webbgränssnitt för övervakning av data som samlas in från din installation av Tableau Server.

## Minsta maskinvarurekommendationer för RMT Server:

Vid produktion ska datorn som du installerar Resource Monitoring Tool på uppfylla eller överskrida maskinvarurekommendationerna nedan:

- 8 fysiska CPU-kärnor (16 vCPU)
- Processorer måste ha stöd för SSE4.2- och POPCNT-instruktionsuppsättningar.
- 64 GB RAM
- 500 GB diskutrymme för RMT Server
- SSD-enhet eller liknande prestanda

För RMT Server-installationer som matchar maskinvarukraven ovan, kan Resource Monitoring Tool tillhandahålla prestandarapportering för en Tableau Server-driftsättning med upp till 10 000 vyer per timme.

För driftsättningar med fler visningsbelastningar per timme eller ett mycket stort antal bakgrundsjobb kan datafördröjningar uppstå. I sådana fall kan du behöva uppgradera maskinvaran.  

## Resource Monitoring Tool Agent – Resursanvändning

Resource Monitoring Tool\-agenten övervakar operativsystemet och Tableau Server-processer och -loggfiler och skickar prestandamätvärden och Tableau-loggdata till Resource Monitoring Tool för näst intill omedelbar bearbetning. Agenten måste installeras på alla datorer som kör Tableau Server.

På Tableau Server-installationer som matchar [Minsta maskinvarukrav och rekommendationer för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_hardware_min.htm#minimum-hardware-requirements-for-installation) kan du förvänta dig följande:

- Vanligtvis använder agenten i genomsnitt 0,5 % av CPU med sällsynta toppar över detta. Vårt prestandamål är i genomsnitt 10 % CPU-användning eller mindre.
- Agenten använder normalt 200 MB RAM eller mindre med sällsynta toppar under perioder med tyngre Tableau Server-aktivitet.
- Minst 10 GB ledigt diskutrymme rekommenderas för den dator där agenten är installerad.

## Installera i en molnmiljö

Resource Monitoring Tool kan installeras på en virtuell dator i valfri molnmiljö som du använder för Tableau Server. Den virtuella dator där RMT-servern är installerad måste uppfylla samma minimikrav på maskinvara som de [beskrivs ovan](#RMT).

## Vem kan göra detta?

För att kunna installera Resource Monitoring Tool måste du vara följande:

- Administratör på den dator du installerar Resource Monitoring Tool.
- Tableau Server-administratör.
- Resource Monitoring Tool Administratör.