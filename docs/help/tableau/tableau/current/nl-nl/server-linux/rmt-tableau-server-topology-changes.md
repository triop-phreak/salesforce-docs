---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 987aa9acbac900f35160cdd88acddc22527e8e1658caca18454e12a992e049f7
title: Wijzigingen in Tableau Servertopologie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-tableau-server-topology-changes.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-tableau-server-topology-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bca1387506870c54e80401a781d0f7bc836040d8a67c7c081214b2f88ba7cba6
description: Update the Resource Monitoring Tool after Tableau Server topology changes.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Wijzigingen in Tableau Servertopologie

Dit artikel helpt u begrijpen wat u moet doen wanneer u bepaalde topologiewijzigingen aanbrengt in Tableau Server. De wijzigingen omvatten: het toevoegen of verwijderen van een knooppunt, het toevoegen of verwijderen van een proces uit een knooppunt en het wijzigen van het aantal processen op een knooppunt.

## Een knooppunt toevoegen

Wanneer u een nieuw knooppunt aan Tableau Server toevoegt, moet u de agent op dit knooppunt installeren. Zie [De Resource Monitoring Tool van Tableau installeren](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-installation.htm#installing-agent-on-multinode-tableau-server) voor meer informatie over het installeren van de agent in de Tableau Server-cluster. Totdat u de agent installeert, worden data over dit knooppunt niet in de rapporten opgenomen.

## Een knooppunt verwijderen

Wanneer u een bestaand knooppunt uit de Tableau Server-cluster verwijdert, moet u de omgeving op de RMT-server bijwerken.

**Gebruik de volgende stappen om de omgeving bij te werken:**

1. Meld u aan bij de webinterface van de RMT-server.
2. Kies vanuit het menu **Beheerder** **Omgevingen**. Selecteer de omgeving waarin deze wijziging moet worden doorgevoerd.
    
    ![Het beheermenu van de Tableau Resource Monitoring Tool.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-admin-environment-menu.png)
3. Kiezen **Omgeving bewerken**. Hierdoor krijgt u meer gedetailleerde informatie over de omgeving.
    
    ![Knoppen voor het maken en bewerken van omgevingen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-env-edit.png)
4. Selecteer vanuit het tabblad **Servers** het knooppunt dat is verwijderd uit Tableau Server en kies **Verwijderen**.
    
    Let op: de hostnaam moet overeenkomen met de naam of het IP-adres van het knooppunt.
    
    ![Het configuratiescherm voor servers binnen de Demo Dot-omgeving.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-remove-node.png)

## Een agent opnieuw registreren

Er kunnen zich situaties voordoen waarin u een agent opnieuw wilt registreren. Een voorbeeld van een dergelijke gebruikscase is wanneer u één knooppunt of het hele Tableau-cluster naar een andere omgeving wilt verwijzen. Een ander voorbeeld is als u een Tableau Server-knooppunt opnieuw moet installeren en de agent opnieuw moet registreren. Gebruik de volgende instructies om de agent opnieuw te registreren.

1. Ga op de RMT Server-webinterface naar **Beheer** -> **Omgevingen**. Selecteer de omgeving. Klik vanuit het tabblad **Servers** op Verwijderen om de agentregistratie voor dit knooppunt in deze omgeving volledig te verwijderen. Hiermee worden ook de historische bewakingsdata verwijderd die op dit knooppunt zijn verzameld. Gebruik dit voor scenario's waarbij u het verlies van de geschiedenis accepteert. Als u bijvoorbeeld van plan bent om dit knooppunt naar een nieuwe omgeving te verwijzen, kan het acceptabel zijn om de historische data te verwijderen en helemaal opnieuw te beginnen.

**Opmerking:** in de webinterface van de RMT Server wordt elk knooppunt in een Tableau Server een **Server**. De gehele Tableau Server vormt een omgeving. Zie [Concepten](https://help.tableau.com/current/server-linux/nl-nl/rmt-concepts.htm) voor meer informatie

## Wie kan dit doen?

Om topologiewijzigingen door te voeren, moet u een Tableau Server-beheerder en Resource Monitoring Tool\-beheerder zijn.