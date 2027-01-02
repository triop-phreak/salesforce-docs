---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdfc8f25db1b4d21a959decc21f058fca8a22633c0e5e024a0a4ea5d5096e692
title: Gedistribueerde vereisten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/distrib_requ.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/distrib_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e7b173b9facbd20ff44778c163657500111f136bd104d1486bf8701b67af5ba
description: Review hardware, software, and networking requirements for a multi-node Tableau Server cluster.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gedistribueerde vereisten

Voordat u begint met het configureren van een Tableau Server-cluster, moet u ervoor zorgen dat u aan de volgende vereisten voldoet.

## Hardware

Hoewel de computers die u in uw cluster gebruikt, moeten voldoen aan de vereisten die worden beschreven in [Voor de installatie...](https://help.tableau.com/current/server-linux/nl-nl/requ.htm), hoeven ze niet identiek te zijn.

## Hardwarerichtlijnen voor hoge beschikbaarheid

Hier volgen enkele richtlijnen voor de systemen waarvoor u [failover en hoge beschikbaarheid](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha.htm) gebruikt:

- **Failover: drie computers**: om een cluster te configureren die ondersteuning biedt bij failovers voor bestandsopslag en opslag, hebt u minimaal drie computers of VM's nodig: één voor het eerste Tableau Server-knooppunt en twee voor extra knooppunten.
- **Meerdere gateways: drie computers en een taakverdeler**: meerdere Gateway-processen toevoegen aan uw installatie van Tableau Server en het gebruik van een taakverdeler om verzoeken automatisch naar die gateways te distribueren, verbetert de betrouwbaarheid van Tableau verder. Als u een cluster wilt configureren dat ondersteuning bij failovers en meerdere gateways biedt, moet u een taakverdeler toevoegen aan uw cluster met drie knooppunten.
- **Ondersteuning bij failovers en meerdere gateways: drie computers en een taakverdeler**: om een cluster te configureren dat het bovenstaande plus ondersteuning voor meerdere gateways biedt, hebt u minimaal drie computers of VM's nodig, en een taakverdeler als front-end op het cluster.
- **Hoge beschikbaarheid: drie computers en een taakverdeler**: om te configureren voor hoge beschikbaarheid hebt u de hierboven beschreven bronnen nodig.
- **Eerste computers**: als u configureert voor hoge beschikbaarheid, voert het initiële Tableau Server-knooppunt mogelijk weinig of geen Tableau Server-processen uit. Daarom heeft de computer die als eerste knooppunt fungeert niet zoveel cores nodig als de computers waarop uw extra knooppunten draaien. U hebt echter voldoende schijfruimte nodig voor back-ups, omdat de initiële computer wordt gebruikt tijdens back-up en herstel. Naast de hoeveelheid ruimte die nodig is voor het back-upbestand, hebt u tijdelijke schijfruimte nodig. Zie[Schijfruimte gebruiken voor back-up maken en herstellen](https://help.tableau.com/current/server-linux/nl-nl/db.htm#backupDiskSpace) voor meer informatie over de vereisten voor schijfruimte.

## Softwarevereisten voor servers met meerdere knooppunten

- Op alle knooppunten in een installatie met meerdere knooppunten moet dezelfde versie van Tableau Server worden uitgevoerd.
- Alle knooppunten in een cluster met meerdere knooppunten moeten hetzelfde type besturingssysteem en dezelfde hoofdversie van dat besturingssysteem hebben. Bijvoorbeeld: RHEL 9 op alle knooppunten.
    
    U kunt geen Tableau Server-instantie met meerdere knooppunten installeren op een combinatie van Linux- en Windows-knooppunten.

## Installatielocatie

Houd rekening met de volgende vereisten en beperkingen:

- De installatie- en datadirectorylocaties voor Tableau Server moeten dezelfde zijn op alle knooppunten in een cluster.
- Op RHEL-achtige distributies kunt u een niet-standaardinstallatielocatie opgeven, maar op Ubuntu kunt u de locatie niet wijzigen. Zie [Installatiedirectory](https://help.tableau.com/current/server-linux/nl-nl/requ.htm#InstallDir) voor meer informatie.
- Wanneer u Tableau initialiseert, kunt u een niet-standaardlocatie voor de datadirectory opgeven. Zie [Datadirectory](https://help.tableau.com/current/server-linux/nl-nl/requ.htm#Data) voor meer informatie.

## Netwerken en poorten

- **Poorten**: zoals bij alle gedistribueerd systemen moeten de computers of VM's die u gebruikt met elkaar kunnen communiceren. Zie [Tableau Services Manager-poorten](https://help.tableau.com/current/server-linux/nl-nl/ports.htm) voor informatie over hoe Tableau Services Manager met poorttoewijzing omgaat.
- **Wachttijd**: wachttijden bij netwerken tussen serverknooppunten kunnen de prestaties van Tableau Server beïnvloeden. Houd rekening met mogelijke problemen met wachttijden, vooral als u prestatieproblemen tegenkomt. Om wachttijden bij netwerken te verminderen, kunt u stappen ondernemen zoals het lokaliseren van uw gateways en databronnen in de buurt van Tableau Server.
- **Statische IP-adressen**: elke computer waarop Tableau Server draait, of het nu om een enkele serverinstallatie gaat of om een onderdeel van een cluster, moet een statisch IP-adres hebben:.
- **Vindbaar**: elk knooppunt in het cluster moet met DNS of een lokaal hostbestand kunnen worden gevonden vanaf andere computers met een knooppunt.
- **Tijdzone en tijd**: elk knooppunt in het cluster moet zich in dezelfde tijdzone bevinden en de systeemklokken moeten zijn gesynchroniseerd. Dit kan automatisch gebeuren. Als uw knooppunten zich bijvoorbeeld allemaal in het Active Directory-domein bevinden, regelt de domeincontroller dit meestal. Als u niet zeker weet of uw cluster aan deze vereiste voldoet, raadpleeg dan uw interne IT-experts.

## Best practices

Hier volgen enkele zaken waarmee u rekening moet houden voordat u begint met installeren en configureren:

- **IP-adressen of computernamen**: zoals hierboven vermeld, moet elke computer in het cluster een statisch IP-adres gebruiken.
- **Back-up**: het is een beste werkwijze om een back-up te maken voordat u belangrijke systeemwijzigingen doorvoert. Zie [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server-linux/nl-nl/db_backup.htm) voor stappen.

## SSL

Als u van plan bent SSL te configureren voor een Tableau Server-cluster met hoge beschikbaarheid, meerdere gateways en een taakverdeler ([meer informatie](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha.htm)), zorg er dan voor dat het SSL-certificaat dat u gebruikt, is uitgegeven voor de hostnaam van de taakverdeler. Zie [SSL configureren voor extern HTTP-verkeer naar en vanaf Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/ssl_config.htm) voor meer details.