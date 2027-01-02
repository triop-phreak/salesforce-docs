---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aea075a2aff122270f6ef6a11ca67ead590e6be67ed394c650207f657d1da8e5
title: Problemen met inconsistente processtatus oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trouble_inconsistent_process_status.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trouble_inconsistent_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f3b1e320e72ce2beddaa42fffb029370bb8873bb5170d768e3d926aae06519c
description: Troubleshoot inconsistent process status caused by network interfaces.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met inconsistente processtatus oplossen

**Vrijwaring:** deze oplossing bevat informatie over een product van een externe partij. Het opnemen van deze informatie betekent niet dat het product is goedgekeurd, maar is bedoeld als service voor onze klanten. Hoewel we er alles aan doen om verwijzingen naar inhoud van derden accuraat en actueel te houden, kan de informatie die we hier verstrekken, zonder voorafgaande kennisgeving veranderen als het product van de externe partij verandert.

Volg de suggesties om problemen met de processtatus van Tableau Server op te lossen. Zie [Problemen met Server-processen oplossen](https://help.tableau.com/current/server/nl-nl/service_status_troubleshoot.htm) voor aanvullende stappen voor probleemoplossing op basis van de processtatus die u op de statuspagina ziet.

## Probleem

Wanneer Tableau Server is geconfigureerd met meerdere netwerkkaarten, kan de pagina Status een inconsistente of onjuiste processtatus rapporteren. Deze mogelijke inconsistenties en onnauwkeurigheden kunnen ertoe leiden dat andere functionaliteiten, zoals waarschuwingen of meldingen, onbetrouwbaar zijn.

## Omgeving

- Tableau Server 2021.2 en hoger
- Tableau Server-computers met meerdere netwerkkaarten (NIC's)

## Oplossing

Om dit probleem te verhelpen kunt u de tweede netwerkkaart uitschakelen of de volgende procedure gebruiken om aan elke netwerkkaart op de computer statistieken toe te wijzen.

**Opmerking:** dit probleem wordt niet opgelost door DNS bij te werken of lokale routering in het bestand etc\\hosts te gebruiken om te verwijzen naar het gewenste IP-adres, tenzij u eveneens de volgende stappen uitvoert. Voor meer gerelateerde informatie raadpleegt u [Fout "Geen Tableau Server-gebruiker gevonden" en "DataServiceFailure" treden af en toe op in omgevingen met meerdere netwerkinterfaces (NIC's)](https://kb.tableau.com/articles/issue/error-no-tableau-server-user-found-and-dataservicefailure-occur-intermittently-in-multiple-network-interfaces-nics-environment?lang=nl-nl).

### Statistieken toewijzen voor elke netwerkinterface

Een statistiek is een manier om de ‘kosten’ van het gebruik van een netwerkinterface aan te geven. Hoe hoger de statistiek, hoe duurder het gebruik is. In Windows is Automatische statistiek standaard ingeschakeld, maar u kunt handmatig aan elke netwerkinterface statistieken toewijzen om aan te geven welke netwerkinterface de voorkeur heeft. Hoe lager een statistiekwaarde, hoe aantrekkelijker de interface is.

Handmatig statistiekwaarden configureren voor een netwerkinterface:

1. Klik in het Configuratiescherm op Netwerk en internet.
2. Klik Netwerk- en deelcentrum.
3. Klik Adapterinstellingen wijzigen.
4. Klik met de rechtermuisknop op een netwerkinterface en klik op Eigenschappen.
5. Selecteer Internet Protocol versie 4 (TCP/IPv4) en klik Eigenschappen.
6. Klik op het tabblad Algemeen op Geavanceerd.
7. Schakel op het tabblad IP-instellingen het selectievakje Automatische statistiek uit en voer de gewenste statistiek in het vak Interface-statistiek in.
    
    Deze statistiek geeft de kosten voor het gebruik van de interface aan. Geef uw voorkeursinterface daarom een lagere waarde dan de andere interface(s) op de computer.

Herhaal dit proces voor alle andere interfaces en geef ze statistieken op basis van populariteit. De interface die Tableau Server gebruikt, moet de voorkeursinterface zijn en de statistiek met de laagste waarde hebben. Geef de voorkeursnetwerkinterface bijvoorbeeld de waarde 5 en de secundaire interface de waarde 10.

**Disclaimer:** hoewel we er alles aan doen om te zorgen dat deze links naar externe websites accuraat, actueel en relevant zijn, kan Tableau geen verantwoordelijkheid aanvaarden voor de nauwkeurigheid of actualiteit van pagina's die door externe providers worden onderhouden. Neem contact op met de externe site voor antwoorden op vragen over de inhoud op de site.

Voor meer informatie over Windows en het gebruik van de statistiekfunctie voor IP-routes kunt u de volgende Microsoft-documentatie raadplegen:

- [https://support.microsoft.com/nl-nl/kb/299540](https://support.microsoft.com/nl-nl/kb/299540)
- [https://technet.microsoft.com/nl-nl/library/cc771274.aspx](https://technet.microsoft.com/nl-nl/library/cc771274.aspx)