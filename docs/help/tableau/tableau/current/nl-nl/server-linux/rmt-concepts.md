---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08a8cefa71d60c090a63b68183d4e201f46b4530d755a545c6417a533a6fbde4
title: Concepten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16d9e8225e32387d12e6bcbf4959a8627ca8bf673f5a2b564b61eac94c96c742
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Concepten

In dit document worden kort enkele kernconcepten van Resource Monitoring Tool van Tableau uitgelegd en worden een aantal begrippen besproken die u vaak zult tegenkomen.

In een poging om aan te sluiten bij onze bedrijfswaarden met betrekking tot gelijkwaardigheid, hebben we niet-inclusieve terminologie waar mogelijk aangepast. Het kan echter zijn dat de termen dus nog steeds voorkomen in CLI-opdrachten en -opties, en andere items. Zie [Over Tableau Help](https://help.tableau.com/current/tableau/nl-nl/about-tableau-help.htm) voor meer informatie.

## Agent

De Resource Monitoring Tool\-agent wordt als achtergrondservice uitgevoerd op al uw Tableau-servers. Het moet worden geïnstalleerd op alle knooppunten in een Tableau Server-installatie die u wilt monitoren.

De agent is een lichtgewicht proces en het monitort de Tableau-activiteit en de algemene prestaties van de server waarop deze is geïnstalleerd. Het rapporteert deze gegevens aan de Resource Monitoring Tool\-server.

## Resource Monitoring Tool\-server (RMT Server)

De Resource Monitoring Tool\-server fungeert als host van de webtoepassing waarmee gebruikers werken. Het voert ook een groot deel van de achtergrondverwerking uit om de data van de agents te verzamelen en te monitoren. Wij gebruiken de term **RMT-server** om naar dit component te verwijzen.

## Omgeving

_Omgeving_ is de term die wordt gebruikt om te verwijzen naar een Tableau Server-installatie met één knooppunt of een Tableau Server-cluster. Op de webinterface van RMT Server wordt elk knooppunt van de Tableau Server een **server** genoemd.

Resource Monitoring Tool kan meerdere Tableau Server-installaties monitoren. U kunt bijvoorbeeld zowel met productie- als stagingservers van Tableau werken. In Resource Monitoring Tool kunt u twee omgevingen (_productie_ en _staging_) maken en beide Tableau Server-clusters monitoren.

## Omgevingsstatus

Met de _omgevingsstatus_ wordt de status van de huidige Tableau-omgeving aangegeven. De status wordt bepaald door het aantal en type incidenten en de status van de verschillende Tableau-processen. In de volgende secties wordt beschreven wat elke status inhoudt.

#### OK

![Het pictogram Succes.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-env-status-ok.png)

Er hebben zich vandaag geen waarschuwingsincidenten of kritieke incidenten voorgedaan en er zijn momenteel geen mislukte processen.

#### Waarschuwing

![Het pictogram Waarschuwing.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-env-status-warning.png)

De omgeving heeft de status **Waarschuwing** toestand wanneer een van de volgende situaties van toepassing is:

- Er heeft zich vandaag minstens één waarschuwingsincident voorgedaan.
- Een proces is **zonder licentie**.
- Een proces is **offline**.

#### Kritiek

![Het pictogram Nee.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-env-status-critical.png)

De omgeving heeft de status **Kritiek** wanneer een van de volgende situaties van toepassing is:

- Er heeft zich vandaag minstens één kritiek incident voorgedaan.
- De primaire gateway is **offline**.
- Alle instanties van een proces zijn **zonder licentie**.
- Alle instanties van een proces zijn **offline**.

## Server

_Server_ is de term die wordt gebruikt om te verwijzen naar elk van de knooppunten in de Tableau Server-installatie. Elke machine waarop u de Resource Monitoring Tool\-agent installeert, wordt als een _server_ beschouwd.