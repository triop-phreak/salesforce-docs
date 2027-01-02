---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 861b1999bd79a37ca655fe265e5422539714818b847d09db1fb1417fdb9bbac0
title: Tableau Server migreren van een on-premises computer naar een VM in de cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/migrate_on-prem_to_cloud.md
canonical_url: https://help.tableau.com/current/server/nl-nl/migrate_on-prem_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12bcb19e192e7826d9ca508553175eb62b46eda8595630f037d559e210eb2cef
description: Migrate Tableau Server from an on-premises computer to a VM in the cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server migreren van een on-premises computer naar een VM in de cloud

U kunt Tableau Server migreren van een computer in uw datacenter naar een virtuele machine (VM) in de cloud. Als onderdeel van deze migratie moet u verschillende data en configuratie-instellingen van Tableau Server van uw on-premises computer verplaatsen naar een VM in de cloud waarop Tableau Server is geïnstalleerd.

**Opmerking:** deze bewerking omvat stappen die u mogelijk moet uitvoeren via de TSM-opdrachtregel. Om de TSM-CLI te kunnen gebruiken, hebt u beheerdersrechten nodig voor de opdrachtregel op een van de knooppunten in uw installatie en TSM-beheerdersreferenties om TSM-opdrachten uit te voeren.

### Vereisten

Neem de volgende vereisten door voordat u Tableau Server migreert van een on-premises computer naar een VM in de cloud:

- Zorg dat u een account en een omgeving hebt ingesteld bij uw cloudprovider. Zie voor meer informatie:
    - [Tableau Server installeren op Amazon Web Services](https://help.tableau.com/current/server/nl-nl/ts_aws_welcome.htm)
    - [Tableau Server installeren op het Google Cloud Platform](https://help.tableau.com/current/server/nl-nl/ts_gcp_welcome.htm)
    - [Tableau Server installeren op Microsoft Azure](https://help.tableau.com/current/server/nl-nl/ts_azure_welcome.htm)
    - [Tableau Server installeren op de Alibaba Cloud](https://help.tableau.com/current/server/nl-nl/ts_alibaba_welcome.htm)
- Lees [Voorbereiden op de upgrade](https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare.htm) en [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server/nl-nl/db_backup.htm) om u voor te bereiden op de migratie.

### Om Tableau Server te migreren naar een VM in de cloud

1. Zorg dat er geen achtergrondtaken worden uitgevoerd, zoals het vernieuwen van extracten, publiceren van werkmappen, enz. Wanneer Tableau Server inactief is, noteer dan alle gebruikte verbindingstypen voor databronnen zodat u de juiste stuurprogramma's op de nieuwe Tableau Server kunt installeren op de virtuele machine in de cloud.
2. Stop Tableau Server. Typ bij een opdrachtprompt het volgende in:
    
    [`tsm stop`](https://help.tableau.com/current/server/nl-nl/cli_stop_tsm.htm)
3. Nadat Tableau Server is gestopt, maakt u een volledige back-up en volgt u de stappen in [Voorbereiden op de upgrade](https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare.htm) en [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server/nl-nl/db_backup.htm). De back-up zult u gebruiken om uw Tableau Server\-data te herstellen. U gebruikt deze back-up om uw Tableau Server\-data op de virtuele machine in de cloud te herstellen.
4. Verplaats de back-up van de server en sla deze veilig op. U kunt uw back-up bijvoorbeeld opslaan in een cloudopslag zoals Amazon S3, Google Drive, enz.
5. Als u SSL op de on-premises server gebruikt, maak dan een kopie van de SSL-map. Zorg dat u alle beveiligingsregels noteert, bijvoorbeeld firewallregels, poorten, enz. om communicatieproblemen tussen verschillende elementen van uw infrastructuur en uw nieuwe Tableau Server op de VM in de cloud te voorkomen.
6. Verwijder alle DNS-vermeldingen met het IP-adres van de on-premises Tableau Server, zodat u ze opnieuw kunt toewijzen aan de Tableau Server op de virtuele machine in de cloud.
7. Lanceer een VM in de cloud die voldoet aan de aanbevelingen voor Tableau Server.
8. Installeer Tableau Server op de virtuele machine in de cloud. Zie voor meer informatie:
    - [Tableau Server installeren op Amazon Web Services](https://help.tableau.com/current/server/nl-nl/ts_aws_welcome.htm)
    - [Tableau Server installeren op het Google Cloud Platform](https://help.tableau.com/current/server/nl-nl/ts_gcp_welcome.htm)
    - [Tableau Server installeren op Microsoft Azure](https://help.tableau.com/current/server/nl-nl/ts_azure_welcome.htm)
    - [Tableau Server installeren op de Alibaba Cloud](https://help.tableau.com/current/server/nl-nl/ts_alibaba_welcome.htm)
9. Nadat de installatie is voltooid, kopieert u alle SSL-bestanden naar Tableau Server op de virtuele machine in de cloud en herstelt u de back-up op uw nieuwe server.
10. Configureer Tableau Server op de virtuele machine in de cloud en installeer alle aan SSH en poorten gerelateerde zaken.
    
    **Opmerking:** als u het IP-adres/de poort van de database wijzigt, moet u mogelijk alle verbindingsinformatie bijwerken.
11. Kopieer uw back-upbestand _.tsbak_ naar de maplocatie die wordt opgegeven door de variabele `basefilepath.backuprestore`. Standaard is dit: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`.
    
    **Opmerking:** u kunt de locatie voor het back-upbestand wijzigen. Zie [tsm-bestandspaden](https://help.tableau.com/current/server/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie.
12. Stop Tableau Server vervolgens. Typ bij een opdrachtprompt het volgende in:
    
    [`tsm stop`](https://help.tableau.com/current/server/nl-nl/cli_stop_tsm.htm)
13. Herstel uw data in de productie-omgeving zonder configuratie-informatie voor uw nieuwe Tableau Server installatie. Typ bij een opdrachtprompt het volgende in:
    
    `[tsm maintenance restore](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm3) -f <filename>`
    
    waar `<filename>` de naam is van het _.tsbak_\-bestand dat u in stap 11 hebt gekopieerd.
    
    Zie [Herstellen van een back-up](https://help.tableau.com/current/server/nl-nl/db_restore.htm) voor meer informatie over het herstellen van Tableau Server\-data.
14. Start de server op. Typ bij een opdrachtprompt het volgende in:
    
    [`tsm start`](https://help.tableau.com/current/server/nl-nl/cli_start_tsm.htm)
15. **Alleen gedistribueerde installaties**: installeer Tableau Server op de nieuwe VM's die u wilt toevoegen aan uw nieuwe Tableau Server-cluster in de cloud. Zie voor meer informatie:
    - [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_additional_nodes.htm)
    - [Zelf Tableau Server implementeren op AWS in een gedistribueerde omgeving](https://help.tableau.com/current/server/nl-nl/ts_aws_multiple_server.htm)
    - [Zelf Tableau Server implementeren op het Google Cloud-platform in een gedistribueerde omgeving](https://help.tableau.com/current/server/nl-nl/ts_gcp_multiple_server.htm)
    - [Zelf Tableau Server implementeren op Microsoft Azure in een gedistribueerde omgeving](https://help.tableau.com/current/server/nl-nl/ts_azure_multiple_server.htm)
    - [Zelf Tableau Server implementeren op Alibaba Cloud in een gedistribueerde omgeving](https://help.tableau.com/current/server/nl-nl/ts_alibaba_multiple_server.htm)
16. Test uw Tableau Server op uw virtuele machine in de cloud om te zorgen dat deze werkt zoals verwacht. Als uw Tableau Server in de cloud goed werkt, kunt u de productsleutel voor uw on-premises Tableau Server deactiveren en dezelfde productsleutel gebruiken om uw Tableau Server te activeren op de virtuele machine in de cloud.
    
    **Opmerking:** als u geen internetverbinding hebt, wordt u gevraagd een bestand voor offline activering te maken om de deactivering te voltooien. Zie [Tableau Server offline deactiveren](https://help.tableau.com/current/server/nl-nl/deactivate_off.htm) voor meer informatie.
17. Dezelfde Tableau Server\-productsleutel kan drie keer worden geactiveerd: één keer voor een productie-omgeving, één keer voor een testomgeving en één keer voor een QA-omgeving. Nadat u uw nieuwe installatie van Tableau Server hebt getest en bevestigd dat deze klaar is voor productie, moet u uw eerdere productieversie van Tableau Server deactiveren en dan verwijderen. Zie [tsm licenses deactivate](https://help.tableau.com/current/server/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) als u de eerdere versie wilt deactiveren.
    
    **Opmerking:** als u geen internetverbinding hebt, wordt u gevraagd een bestand voor offline activering te maken om de deactivering te voltooien. Zie [Tableau Server offline deactiveren](https://help.tableau.com/current/server/nl-nl/deactivate_off.htm) voor stappen.