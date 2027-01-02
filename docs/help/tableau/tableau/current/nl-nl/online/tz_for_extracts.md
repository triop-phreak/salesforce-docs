---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd24ea2c8129c3fba044477878be4ab04c8fc1cf07792d3dfe9a4a01509984e4
title: De tijdzone van site voor extracten instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/nl-nl/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 527872f303db33d886d3d7e8c64efb7e10af99dd1a84bca41c0b1980080e11ef
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tijdinstellingen wijzigen

Er zijn twee tijdgerelateerde configuraties die u kunt maken wanneer u met Tableau Cloud werkt.

## De tijdzone van site voor extracten instellen

De standaardtijdzone voor op extracten gebaseerde databronnen op een site is UTC (gecoördineerde universele tijd). Sitebeheerders voor de kunnen een andere tijdzone instellen.

De tijdzone van de site voor extracten instellen:

1. Meld u als beheerder aan bij Tableau.
2. Klik op de site die u wilt configureren op `Settings`.
3. Selecteer in de sectie `Site Time Zone for Extracts` een tijdzone en klik vervolgens op `Save`.

In berekende velden zijn functies zoals NOW() of TODAY() afhankelijk van de tijdzone. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) in de Help bij Tableau Desktop voor meer informatie over extracten.

De tijdzone-instelling wordt niet alleen gebruikt voor op extracten gebaseerde databronnen, maar heeft ook invloed op interne extracten. Wanneer Tableau bijvoorbeeld verbinding maakt met op bestanden gebaseerde databronnen, zoals tekstbestanden, wordt er intern automatisch een extract gemaakt. Dit gebeurt ook wanneer Tableau een intern extract gebruikt om data van verschillende bronnen te integreren.

De tijdzone-instelling heeft ook invloed op de manier waarop bijschriften bij het relatieve-datumfilter worden weergegeven.

**Opmerking:** wanneer u een werkmap in een browser bekijkt, worden bijschriften bij relatieve-datumfilters (bijvoorbeeld 'Afgelopen 7 dagen') weergegeven in uw lokale tijdzone. Geëxporteerde bestanden (Downloaden > Afbeelding of Downloaden > PDF) worden echter gerenderd in de Tableau Cloud-pod, die de tijdzone van de pod gebruikt. Hierdoor kan het geëxporteerde filterbijschrift tot een dag afwijken van uw browserweergave. Dit is alleen van invloed op de bijschrifttekst: uw onderliggende data blijven accuraat. Om consistente bijschriften te behouden in alle browser- en geëxporteerde weergaven, gebruikt u in plaats daarvan een **Datumbereik**\-filter met vaste begin- en einddatums.

## De computerklok synchroniseren met UTC

De tijdstempels die op uw Tableau Cloud-site worden weergegeven, zijn in UTC (gecoördineerde universele tijd) van de pod waarop uw site is geïmplementeerd. Om ervoor te zorgen dat de tijd op uw computer overeenkomt met de tijd die op uw site wordt gebruikt, kunt u de systeemklok van uw computer synchroniseren met UTC met behulp van een van de volgende suggesties:

- Als uw computer is geïmplementeerd op Amazon Web Services (AWS), kunt u de systeemklok van uw computer synchroniseren met behulp van Network Time Protocol (NTP)-bronnen zoals beschreven in de blogpost [Keeping Time With Amazon Time Sync Service](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/) op de AWS-website.
- Als uw computer buiten AWS is geïmplementeerd, kunt u de systeemklok van uw computer synchroniseren met behulp van een van de tijdservers van het National Institute of Standards and Technology (NIST), zoals beschreven in [Set your computer clock via the Internet using tools built into the operating system](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its) op de NIST-website.