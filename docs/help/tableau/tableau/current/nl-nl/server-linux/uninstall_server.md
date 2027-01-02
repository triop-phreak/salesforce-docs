---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0bc855f3b81d51e4794203fa0dc2bcbdb68d0481fccf3892bf2ca3c1115ba19
title: Tableau Server verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/uninstall_server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fada4b7fe0a6ae08955db37536443e654204d63055dfcf7128b09e54bae9149b
description: Uninstall a version of Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server verwijderen

U dient Tableau niet te verwijderen voordat u een upgrade uitvoert. Zie [Tableau Server upgraden (Linux)](https://help.tableau.com/current/server-linux/nl-nl/sug_plan.htm) voor meer informatie over het upgraden.

meerdere versies van Tableau Server tegelijkertijd geïnstalleerd hebben. Hierdoor kunt u het grootste deel van een upgrade uitvoeren terwijl er nog een bestaande versie actief is. Zo beperkt u de uitvaltijd en de impact voor gebruikers. Nadat u de upgrade hebt uitgevoerd, kunt u uw vorige versie verwijderen. Hierdoor wordt schijfruimte vrijgemaakt. U hoeft de vorige versie niet te verwijderen.

In dit artikel wordt uitgelegd hoe u eerdere versies verwijdert nadat u een upgrade naar een nieuwere versie hebt uitgevoerd.

## Een versie verwijderen of Tableau Server volledig verwijderen

Er zijn twee primaire verwijderingsscenario's die Tableau Server ondersteunt voor Linux:

- **Versie van Tableau Server verwijderen:** _Nadat u een upgrade hebt uitgevoerd_ naar een nieuwe versie van Tableau Server kunt u de vorige versie verwijderen om schijfruimte vrij te maken. Lees verder voor meer informatie over het verwijderen van een versie van Tableau.
- **Tableau Server verwijderen:** als u Tableau Server volledig wilt verwijderen van een computer, kunt u een script van Tableau gebruiken om Tableau Server en alle gerelateerde bestanden te verwijderen. _Hiermee worden alle data en servercomponenten verwijderd, dus doe dit alleen als u de computer wilt resetten naar de staat vóór de Tableau-installatie._ Mogelijk moet u dit doen als de technische ondersteuning deze stap aanbeveelt bij het oplossen van een installatieprobleem. Wij raden u aan een back-up van uw data te maken voordat u Tableau verwijdert. Sla het back-upbestand op een veilige locatie op, op een computer die geen deel uitmaakt van de Tableau-installatie. Verwijder Tableau Server volledig zonder eerst een versie te verwijderen. Met het script worden alle huidige versies op de computer verwijderd. Als u de huidige versie al hebt verwijderd en Tableau nu volledig wilt verwijderen, kunt u het script hiervoor op een tijdelijke locatie vinden. Zie [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server-linux/nl-nl/remove_tableau.htm) voor meer informatie.

## Een Tableau Server-pakket verwijderen

Gebruik deze procedure om schijfruimte vrij te maken door pakketten voor eerdere versies van Tableau Server te verwijderen nadat u een upgrade hebt uitgevoerd naar een nieuwere versie van Tableau Server.

1. Controleer in het bestand environment.bash welke versie van Tableau Server momenteel in gebruik is. Typ bij een opdrachtprompt het volgende in:
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. Controleer welke versies van het Tableau Server\-pakket op uw computer zijn geïnstalleerd.
    
    - Op RHEL-achtige distributies, inclusief CentOS, voert u de volgende opdracht uit:
        
        yum list installed tableau-server"\*"
    - Op Ubuntu voert u de volgende opdracht uit:
        
        apt list --installed tableau-server"\*"
3. Verwijder het Tableau Server\-pakket met uw pakketbeheerder.
    
    - Op RHEL-achtige distributies, inclusief CentOS, voert u de volgende opdracht uit:
        
        sudo yum remove tableau-server-<version>.x86\_64
    - Op Ubuntu voert u de volgende opdrachten uit:
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```

### Een Tableau Server-pakket dat per ongeluk is verwijderd opnieuw installeren

Verwijder het pakket voor de versie van Tableau Server die u momenteel gebruikt _niet_. Als u dit wel doet, wordt de server onbruikbaar. Zie [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server-linux/nl-nl/remove_tableau.htm) voor het volledig verwijderen van Tableau Server en alle bijbehorende bestanden.

Wanneer u het Tableau Server-pakket voor de huidige instantie van Tableau Server verwijdert, worden de volgende bewerkingen uitgevoerd:

- Alle bestanden onder /opt/tableau/tableau\_server worden verwijderd. Deze bestanden zijn de ongewijzigde installatiebestanden.
- Tableau Server-services worden gestopt en uitgeschakeld
- Servicebestanden voor alle Tableau Server-services worden bewaard.
- Databestanden blijven op hun plaats.

Als u per ongeluk het pakket verwijdert voor de versie van Tableau Server die u momenteel gebruikt, volgt u deze procedure om de fout te corrigeren.

Opnieuw installeren nadat u de actieve instantie van Tableau Server hebt verwijderd:

1. Installeer het pakket voor de versie die u per ongeluk hebt verwijderd opnieuw.
2. Voer `initialize-tsm` uit.

## Andere artikelen in deze sectie