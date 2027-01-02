---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cef8ce0ee0086ea2cc4c0b36e32500286406cdc0168cffc0195eccef4e6fcb4
title: Problemen met SSL-certificaatfouten oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-troubleshoot-ssl-certificate.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-troubleshoot-ssl-certificate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c764576d3eec8258adc6ca1c1fbcaa267755cf7e562367b864e64af33bf1e662
description: Troubleshoot SSL certificate errors in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met SSL-certificaatfouten oplossen

Wanneer u probeert een aangepaste duimafdruk voor een SSL-certificaat toe te voegen aan de RMT-serverconfiguratie en **Serverconfiguratie testen** selecteert, ziet u de volgende foutmelding:

_Certificaat bevat geen toegankelijke privésleutel._

Dit komt omdat de Resource Monitoring Tool de persoonlijke sleutel niet kan openen omdat de sleutel niet in tekst zonder opmaak kan worden geëxporteerd. Voer het volgende uit om dit probleem op te lossen:

1. Zorg dat u de persoonlijke sleutel hebt met de **Windows Certificaatbeheerder**.
2. Nadat u het certificaat hebt ontvangen met certreq.exe, voert u de volgende opdracht uit vanuit de map waarin het certificaat is opgeslagen:
    
    `certreq -accept <name of certificate file>`

Dit zou het probleem moeten oplossen en u zou een duimafdruk voor het aangepaste SSL-certificaat toe kunnen voegen voor gebruik met uw Resource Monitoring Tool.

## Wie kan dit doen?

Om problemen met WMI-query's op te lossen, moet beheerder op de computer zijn en ook een Resource Monitoring Tool\-beheerder.