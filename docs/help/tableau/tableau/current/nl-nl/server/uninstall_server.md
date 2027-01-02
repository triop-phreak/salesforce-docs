---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe2eaa018680fe8a622e3f7988291d7ac31c24383eef9569ca70f124931c750a
title: Tableau Server verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/uninstall_server.md
canonical_url: https://help.tableau.com/current/server/nl-nl/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48d1e1494e8aa6c469b8d4a2906185575f5cc8fec4811e24de7f22457e074d93
description: Uninstall a version of Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server verwijderen

U dient Tableau niet te verwijderen voordat u een upgrade uitvoert. Zie [Tableau Server upgraden (Windows)](https://help.tableau.com/current/server/nl-nl/sug_plan.htm) voor meer informatie over het upgraden.

Vanaf versie 2018.2 kunt u meerdere versies van Tableau Server tegelijkertijd geïnstalleerd hebben. Hierdoor kunt u het grootste deel van een upgrade uitvoeren terwijl er nog een bestaande versie actief is. Zo beperkt u de uitvaltijd en de impact voor gebruikers. Nadat u de upgrade hebt uitgevoerd, kunt u uw vorige versie verwijderen. Hierdoor wordt schijfruimte vrijgemaakt. U hoeft de vorige versie niet te verwijderen.

In dit artikel wordt uitgelegd hoe u eerdere versies verwijdert nadat u een upgrade naar een nieuwere versie hebt uitgevoerd.

## Een versie verwijderen of Tableau Server volledig verwijderen

Er zijn twee primaire verwijderingsscenario's die Tableau Server ondersteunt voor Windows:

- **Versie van Tableau Server verwijderen:** _Nadat u een upgrade hebt uitgevoerd_ naar een nieuwe versie van Tableau Server kunt u de vorige versie verwijderen om schijfruimte vrij te maken. Lees verder voor meer informatie over het verwijderen van een versie van Tableau.
- **Tableau Server verwijderen:** als u Tableau Server volledig wilt verwijderen van een computer, kunt u een script van Tableau gebruiken om Tableau Server en alle gerelateerde bestanden te verwijderen. _Hiermee worden alle data en servercomponenten verwijderd, dus doe dit alleen als u de computer wilt resetten naar de staat vóór de Tableau-installatie._ Mogelijk moet u dit doen als de technische ondersteuning deze stap aanbeveelt bij het oplossen van een installatieprobleem. Wij raden u aan een back-up van uw data te maken voordat u Tableau verwijdert. Sla het back-upbestand op een veilige locatie op, op een computer die geen deel uitmaakt van de Tableau-installatie. Verwijder Tableau Server volledig zonder eerst een versie te verwijderen. Met het script worden alle huidige versies op de computer verwijderd. Als u de huidige versie al hebt verwijderd en Tableau nu volledig wilt verwijderen, kunt u het script hiervoor op een tijdelijke locatie vinden. Zie [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server/nl-nl/remove_tableau.htm) voor meer informatie.

## Een versie van Tableau Server verwijderen

Wanneer u een upgrade uitvoert van de ene TSM-versie naar een andere, moet u de eerdere versie behouden totdat de upgrade is voltooid. _Daarna_ kunt u de oude versie verwijderen.

Gebruik het Configuratiescherm om een eerdere versie van Tableau Server te verwijderen na het upgraden. Vanaf versie 2018.2 kunt u meerdere versies van Tableau Server tegelijkertijd geïnstalleerd hebben. Alle geïnstalleerde versies zijn zichtbaar in het Configuratiescherm, maar er is slechts één versie actief (de actieve versie is doorgaans de versie waarnaar u een upgrade hebt uitgevoerd, maar als u het upgradeproces nog niet hebt voltooid, kan het een eerdere versie zijn). Nadat de upgrade is voltooid, kunt u de vorige versie verwijderen.

**Belangrijk:** Vanaf versie 2018.2 wordt er bij het verwijderen van Tableau Server geen back-up van uw data gemaakt. Het wordt aangeraden om altijd een back-up van uw data te maken voordat u een upgrade uitvoert of Tableau verwijdert. Zo weet u zeker dat u de data opnieuw kunt installeren en herstellen als u dat wilt. Sla de back-up op een veilige locatie op, op een computer die geen deel uitmaakt van de Tableau-installatie.

Een versie van Tableau Server verwijderen:

1. Open het Configuratiescherm, klik op Een programma verwijderen en zoek de versie die u wilt verwijderen.
    
    Zorg ervoor dat u de juiste versie selecteert om te verwijderen:
    
    - Het verwijderen van eerdere versies van Tableau Server heeft geen invloed op de actieve versie. U verwijdert alleen onnodige bestanden van die eerdere versies.
    - Verwijder **niet** de huidige, actieve versie. Wanneer u de huidige, actieve versie van Tableau Server verwijdert, wordt de server gestopt en worden serverspecifieke bestanden en mappen verwijderd. Er kunnen echter wel enkele elementen achterblijven. Bij het verwijderen wordt er geen back-up van uw opslagplaatsdata gemaakt.
2. Klik op Verwijderen voor de geselecteerde Tableau Server-versie.

## Andere artikelen in deze sectie