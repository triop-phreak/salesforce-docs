---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9969cdc8bf0dfc1e9576bb7851885e5300005cb7f1507dd57ff91bfd310b8bc2
title: Extern bestandsarchief Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_external_filestore_storage.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d1c5749d0df9eb30fc301149209d4d4d43fbf3d3cff160d02c54bdd4d4f3315
description: Overview of Tableau Server External File Store for storing extracts on a network share.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Extern bestandsarchief Tableau Server

Dit onderwerp biedt een overzicht van Extern bestandsarchief Tableau Server.

In Tableau Server - Bestandsarchief worden extracten en revisies van werkmappen opgeslagen. Normaal gesproken is Tableau Server - Bestandsarchief een ingebouwd Tableau Server-proces dat lokaal op Tableau Server wordt geïnstalleerd. Vanaf Tableau Server 2020.1 kunt u Tableau Server configureren om een externe opslag te gebruiken voor het opslaan van de bestandsarchiefdata. De externe opslag moet een netwerkshare zijn, een speciaal bestandsarchief waarmee meerdere gebruikers en heterogene clientapparaten data van een gecentraliseerde schijfcapaciteit kunnen ophalen. Dit kan een Server Message Block (SMB) zijn voor Windows, of een Network File System (NFS) voor Linux-installaties. Gebruikers op een lokaal netwerk (LAN) hebben toegang tot de gedeelde opslag via een standaard Ethernet-verbinding.

Met deze nieuwe functie kan Tableau Server nu op twee manieren worden geconfigureerd:

- Installeer Bestandsarchief lokaal, wat betekent dat Bestandsarchief op de Tableau Server-knooppunten wordt geïnstalleerd.
- Gebruik een extern bestandsarchief (vanaf 2020.1).

## Waarom gebruiken we een extern bestandsarchief?

Het gebruik van externe opslag heeft de volgende belangrijke voordelen ten opzichte van het lokaal installeren Bestandsarchief:

- **Centrale locatie:** wanneer Bestandsarchief lokaal is geïnstalleerd, moeten de data worden gerepliceerd over meerdere Bestandsarchief-knooppunten. Hiermee wordt netwerkbandbreedte verbruikt. Door data naar een centrale locatie te verplaatsen hoeft u Bestandsarchief niet meer op meerdere knooppunten in een Tableau-cluster uit te voeren en hoeft u geen replicatie tussen de knooppunten uit te voeren. Hierdoor worden ook de vereisten voor schijfruimte op een afzonderlijk knooppunt verminderd en wordt het netwerkbandbreedtegebruik verminderd, omdat de data niet op meerdere knooppunten worden gerepliceerd.
- **Verbetering van de back-uptijd:** back-uptechnologieën voor momentopnamen zijn efficiënt. Door back-ups van momentopnamen van Tableau-data te maken kunt u verwachten dat u aanzienlijk minder tijd nodig hebt voor een Tableau-back-up.

## Extern bestandsarchief beheren

### Licentiebeheer

Om externe bestandsopslag te configureren, moet u Advanced Management\-mogelijkheden hebben voor Tableau Server. Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm) voor meer informatie. Als u geen Advanced Management\-mogelijkheden hebt, ziet u het volgende gedrag:

- Als u tijdens de installatie probeert Tableau Server - Extern bestandsarchief te configureren, ziet u een foutmelding. U kunt de installatie echter wel voortzetten en Tableau Server - Bestandsarchief wordt lokaal geïnstalleerd.
- Als u al gebruik maakt van het externe bestandsarchief en Advanced Managementniet langer beschikbaar is in uw installatie, ziet u het volgende gedrag:
    - De server zal niet opnieuw kunnen opstarten.
    - Back-ups zullen mislukken.
    - Als u geen Advanced Management\-mogelijkheden meer hebt, maar wel een geldige Tableau Server-licentie hebt, kunt u het externe bestandsarchief migreren naar het lokale bestandsarchief om uw server weer operationeel te krijgen. Voor meer informatie over hoe u van een externe opslagplaats naar een lokale opslagplaats kunt migreren, raadpleegt u [Bestandsarchief opnieuw configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_reconfigure.htm).

### Ondersteunde migratiescenario's

- Bestandsarchief dat lokaal op Tableau Server is geïnstalleerd, verplaatsen naar een externe beheerde opslag (netwerkopslag).
- Verplaats Bestandsarchief van een externe beheerde opslag naar Tableau Server.

### Back-up maken en herstellen

Een back-up maken op Tableau Server met Extern bestandsarchief is anders dan een back-up maken wanneer Bestandsarchief lokaal is geïnstalleerd. Voor meer informatie over het uitvoeren van back-ups en herstel op Tableau Server met een extern bestandsarchief raadpleegt u [Back-up maken en terugzetten met extern bestandsarchief](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_backup_restore.htm).

### Overwegingen bij upgrades

Er zijn geen speciale stappen nodig bij het upgraden van een Tableau Server die is geconfigureerd met een extern bestandsarchief. U kunt het normale upgradeproces volgen.

### Overwegingen voor hoge beschikbaarheid

Tableau Server beheert of configureert geen hoge beschikbaarheid voor het externe bestandsarchief. Uw beheerde opslag bevat mogelijk oplossingen om redundantie en hoge beschikbaarheid te ondersteunen.

## Topologie

Wanneer u Tableau Server configureert met Extern bestandsarchief, wordt Bestandsarchief niet meer lokaal uitgevoerd. Op de pagina Serverstatus wordt aangegeven dat het Bestandsarchief-proces zich op een extern knooppunt bevindt.

Wanneer Bestandsarchief extern van Tableau Server is geconfigureerd, staan de data-engine en het bestandsarchief niet meer op dezelfde plaats. Tijdens de installatie wordt de data-engine nog steeds automatisch geïnstalleerd met andere processen zoals beschreven in [Tableau Server-data-engine](https://help.tableau.com/current/server-linux/nl-nl/data_engine2_intro.htm), behalve Bestandsarchief. Wanneer u Tableau Server echter hebt geconfigureerd met Extern bestandsarchief, kunt u de data-engine op een afzonderlijk knooppunt installeren zonder dat u daarvoor andere processen hoeft uit te voeren.

Wanneer Bestandsarchief extern is geconfigureerd, heeft de data-engine toegang tot de Bestandsarchiefdata (extracten) op het opslagsysteem via het netwerk. Om ervoor te zorgen dat uw algehele systeem aan uw vereisten voldoet, moet u met een aantal dingen rekening houden voor uw netwerk- en opslagsysteem. Zie [Prestatieoverwegingen voor extern bestandsarchief](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_performance.htm) voor meer informatie.

**Het onderstaande diagram is een samenvatting van de Tableau Server-topologie met extern bestandsarchief.**

![Een diagram van een Tableau Server-cluster met een externe loadbalancer, drie knooppunten met verschillende serverprocessen en een extern knooppunt voor bestandsopslag.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tableau-server-external-filestore-topology-summary.png)

**Het onderstaande diagram is een gedetailleerde versie van de Tableau Server-topologie met extern bestandsarchief en toont alle processen die op elk knooppunt zijn geïnstalleerd.**

![Een diagram dat de architectuur van een implementatie van een Tableau-server weergeeft.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tableau-server-external-filestore-topology-detailed.png)

## Volgende

[Tableau Server installeren met extern bestandsarchief](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_new_install.htm)

## Andere artikelen in deze sectie