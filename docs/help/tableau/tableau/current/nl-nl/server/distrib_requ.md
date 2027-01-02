---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5689452fe0b73ec62f3f14473973a3f1b74ebbd81a5ccedeed1364b4f34c3b2
title: Gedistribueerde vereisten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/distrib_requ.md
canonical_url: https://help.tableau.com/current/server/nl-nl/distrib_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7cf1144bee36c9f557361b9382c77603661f8b0604c442de27052d0bd2a1909e
description: Review hardware, software, and networking requirements for a multi-node Tableau Server cluster.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gedistribueerde vereisten

Voordat u begint met het configureren van een Tableau Server-cluster, moet u ervoor zorgen dat u aan de volgende vereisten voldoet.

## Hardware

Hoewel de computers die u in uw cluster gebruikt, moeten voldoen aan de vereisten die worden beschreven in [Voor de installatie...](https://help.tableau.com/current/server/nl-nl/requ.htm), hoeven ze niet identiek te zijn.

## Hardwarerichtlijnen voor hoge beschikbaarheid

Hier volgen enkele richtlijnen voor de systemen waarvoor u [failover en hoge beschikbaarheid](https://help.tableau.com/current/server/nl-nl/distrib_ha.htm) gebruikt:

- **Failover: drie computers**: om een cluster te configureren die ondersteuning biedt bij failovers voor bestandsopslag en opslag, hebt u minimaal drie computers of VM's nodig: één voor het eerste Tableau Server-knooppunt en twee voor extra knooppunten.
- **Meerdere gateways: drie computers en een taakverdeler**: meerdere Gateway-processen toevoegen aan uw installatie van Tableau Server en het gebruik van een taakverdeler om verzoeken automatisch naar die gateways te distribueren, verbetert de betrouwbaarheid van Tableau verder. Als u een cluster wilt configureren dat ondersteuning bij failovers en meerdere gateways biedt, moet u een taakverdeler toevoegen aan uw cluster met drie knooppunten.
- **Ondersteuning bij failovers en meerdere gateways: drie computers en een taakverdeler**: om een cluster te configureren dat het bovenstaande plus ondersteuning voor meerdere gateways biedt, hebt u minimaal drie computers of VM's nodig, en een taakverdeler als front-end op het cluster.
- **Hoge beschikbaarheid: drie computers en een taakverdeler**: om te configureren voor hoge beschikbaarheid hebt u de hierboven beschreven bronnen nodig.
- **Eerste computers**: als u configureert voor hoge beschikbaarheid, voert het initiële Tableau Server-knooppunt mogelijk weinig of geen Tableau Server-processen uit. Daarom heeft de computer die als eerste knooppunt fungeert niet zoveel cores nodig als de computers waarop uw extra knooppunten draaien. U hebt echter voldoende schijfruimte nodig voor back-ups, omdat de initiële computer wordt gebruikt tijdens back-up en herstel. Naast de hoeveelheid ruimte die nodig is voor het back-upbestand, hebt u tijdelijke schijfruimte nodig. Zie[Schijfruimte gebruiken voor back-up maken en herstellen](https://help.tableau.com/current/server/nl-nl/db.htm#backupDiskSpace) voor meer informatie over de vereisten voor schijfruimte.

## Softwarevereisten voor servers met meerdere knooppunten

- Op alle knooppunten in een installatie met meerdere knooppunten moet dezelfde versie van Tableau Server worden uitgevoerd.
- Alle knooppunten in een cluster met meerdere knooppunten moeten hetzelfde type besturingssysteem en dezelfde hoofdversie van dat besturingssysteem hebben. Bijvoorbeeld: Windows Server 2022 op alle knooppunten.
    
    U kunt geen Tableau Server-instantie met meerdere knooppunten installeren op een combinatie van Linux- en Windows-knooppunten.

## Installatielocatie

De installatielocatie voor Tableau Server moet dezelfde zijn op alle knooppunten in een cluster. Dit geldt ongeacht of u de installatie uitvoert op de standaardlocatie of op een niet-standaardlocatie.

## Netwerken en poorten

- **Poorten**: zoals bij alle gedistribueerd systemen moeten de computers of VM's die u gebruikt met elkaar kunnen communiceren. Zie [Tableau Services Manager-poorten](https://help.tableau.com/current/server/nl-nl/ports.htm) voor informatie over hoe Tableau Services Manager met poorttoewijzing omgaat.
- **Hetzelfde domein**: als Tableau Server in een Windows Active Directory-omgeving is geïnstalleerd, moeten alle computers in een cluster lid van hetzelfde domein zijn.
- **Wachttijd**: wachttijden bij netwerken tussen serverknooppunten kunnen de prestaties van Tableau Server beïnvloeden. Houd rekening met mogelijke problemen met wachttijden, vooral als u prestatieproblemen tegenkomt. Om wachttijden bij netwerken te verminderen, kunt u stappen ondernemen zoals het lokaliseren van uw gateways en databronnen in de buurt van Tableau Server.
- **Service-account**: de account voor [Uitvoeren als service-account](https://help.tableau.com/current/server/nl-nl/runas.htm) van de server, dat op de oorspronkelijke Tableau Server is opgegeven, moet op elke computer in het cluster hetzelfde zijn.
    
    Als u in een Active Directory-omgeving werkt, raden we aan een domeingebruikersaccount te gebruiken als ’Uitvoeren als service'-account. Hoewel u het standaard NetworkServices-account op elk knooppunt in het cluster kunt laten, raden we dit niet aan als beste werkwijze.
    
    Als u een gedistribueerde implementatie in een Windows-werkgroep uitvoert, moet u op elk knooppunt in het cluster hetzelfde gebruikersaccount en wachtwoord gebruiken. In dit scenario geeft u het ’Uitvoeren als service'-account op met een punt (.) in plaats van een computernaam in TSM. Als het ’Uitvoeren als service'-account van de werkgroep bijvoorbeeld `tableau-sa` is, geef dan `.\tableau-sa` op in TSM. Windows interpreteert de syntaxis `.\` als equivalent aan ’naam van lokale hostcomputer’.
- **Statische IP-adressen**: elke computer waarop Tableau Server draait, of het nu om een enkele serverinstallatie gaat of om een onderdeel van een cluster, moet een statisch IP-adres hebben:.
- **Vindbaar**: elk knooppunt in het cluster moet met DNS of een lokaal hostbestand kunnen worden gevonden vanaf andere computers met een knooppunt.
- **Tijdzone en tijd**: elk knooppunt in het cluster moet zich in dezelfde tijdzone bevinden en de systeemklokken moeten zijn gesynchroniseerd. Dit kan automatisch gebeuren. Als uw knooppunten zich bijvoorbeeld allemaal in het Active Directory-domein bevinden, regelt de domeincontroller dit meestal. Als u niet zeker weet of uw cluster aan deze vereiste voldoet, raadpleeg dan uw interne IT-experts.

## Best practices

Hier volgen enkele zaken waarmee u rekening moet houden voordat u begint met installeren en configureren:

- **IP-adressen of computernamen**: zoals hierboven vermeld, moet elke computer in het cluster een statisch IP-adres gebruiken.
- **CNAME-record**: als u een taakverdeler gebruikt, zullen gebruikers de naam van deze taakverdeler zien als de URL van Tableau Server, ongeacht de gateway die het verzoek daadwerkelijk afhandelt.
- **Referenties van gebruikersaccount**: voor elke computer hebt u referenties nodig voor een gebruikersaccount met lokale beheerdersrechten.
- **Back-up**: het is een beste werkwijze om een back-up te maken voordat u belangrijke systeemwijzigingen doorvoert. Zie [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server/nl-nl/db_backup.htm) voor stappen.
- **Gedistribueerde implementatie over datacentra**: we raden af om Tableau Server-knooppunten in gedistribueerde datacentra te installeren. In de volgende voorbeelden worden enkele problemen beschreven die veel voorkomen als knooppunten over meerdere datacentra worden verdeeld:
    
    - Een verstoring van de netwerkconnectiviteit tussen knooppunten kan ertoe leiden dat veel taken mislukken of dat de licentie van Tableau Server-componenten verloren gaat.
    - Proxy's en firewalls tussen datacentra kunnen het vermogen belemmeren van de Tableau Server-knooppunten om met elkaar te communiceren.
    - Het routeren van verkeer tussen geografisch verspreide datacentra kan vertraging of knelpunten bij data-overdracht veroorzaken. Dit kan resulteren in slechte prestaties en time-outs bij de verbinding.

## SSL

Als u van plan bent SSL te configureren voor een Tableau Server-cluster met hoge beschikbaarheid, meerdere gateways en een taakverdeler ([meer informatie](https://help.tableau.com/current/server/nl-nl/distrib_ha.htm)), zorg er dan voor dat het SSL-certificaat dat u gebruikt, is uitgegeven voor de hostnaam van de taakverdeler. Zie [SSL configureren voor extern HTTP-verkeer naar en vanaf Tableau Server](https://help.tableau.com/current/server/nl-nl/ssl_config.htm) voor meer details.