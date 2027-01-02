---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc24c1b2c4dbb31a18b3bc9617eae425c8ee0453da0408e94df0e032a145b6bd
title: Zelf één Tableau Server implementeren op Microsoft Azure
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_azure_single_server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_azure_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f56d655f16fe4d9a7268bf16330c632d445c701a71b3f9da104b750a34e50e0
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zelf één Tableau Server implementeren op Microsoft Azure

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server installeren en uitvoeren op een virtuele machine (VM) van Microsoft Azure. Tableau Server is een online oplossing voor het delen, distribueren en samenwerken aan inhoud die in Tableau is gemaakt.

Voer de volgende taken uit om Tableau Server te installeren en uit te voeren op een virtuele machine (VM) van Microsoft Azure:

## Stap 1: een VM van Azure instellen

Maak een virtuele machine (VM) van Microsoft Azure waar u Tableau Server installeert.

1. Meld u aan bij de [Microsoft Azure Portal](https://portal.azure.com/)(https://portal.azure.com).
2. Klik op het Microsoft Azure-dashboard op **New**.
3. Onder **Azure Marketplace** selecteert u **Compute**. Vervolgens klikt u op **See all** in het blad **New**.
4. Kies op het blad **Compute** één van de ondersteunde Linux-distributies, bijvoorbeeld **Ubuntu Server**, en kies vervolgens op het blad **Ubuntu Server** voor **Ubuntu Server 18.04 LTS** of **Ubuntu Server 20.04 LTS**.
5. Bekijk de informatie op het blad **Ubuntu Server**. In de vervolgkeuzelijst **Select a deployment model** selecteert u **Resource Manager** en klikt u vervolgens op **Create**.
6. Op het blad **Create virtual machine** - **Basics** geeft u de volgende informatie op:
    
    1. **Name:** voer een naam in voor de instantie. Dit veld mag maximaal 15 tekens lang zijn.
    2. **VM disk type:** kies SSD.
    3. **User name:** voer uw gebruikersnaam in. U gebruikt deze gebruikersnaam om in te loggen bij de virtuele machine via Remote Desktop Protocol (RDP).
    4. **SSH public key | Password:** voer uw openbare SSH-sleutel of wachtwoord in. U gebruikt deze openbare SSH-sleutel of dit wachtwoord om in te loggen op de virtuele machine.
    5. **Subscription:** het Azure-abonnement waaraan deze VM moet worden gekoppeld.
    6. **Resource group:** kies **Create new** en voer vervolgens de naam van een nieuwe resourcegroep in om de resources van de VM te hosten.
    7. **Location:** de locatie van de nieuwe resourcegroep.
7. Onderaan het blad **Basics** klikt u op **OK**.
8. Op het blad **Create virtual machine** - **Choose a size** klikt u op **Choose a size** om alle beschikbare formaten voor virtuele machines te zien.
9. Selecteer een VM die voldoet aan de [systeemvereisten](https://help.tableau.com/current/server-linux/nl-nl/ts_azure_virtual_machine_selection.htm) voor Tableau Server. Kies bijvoorbeeld het formaat **DS13\_V2**, en klik vervolgens op **Select**.
10. In het blad **Create virtual machine** - **Settings** stelt u onder **Storage** de instelling **Use Managed Disks** in op **Yes**.
11. In het blad **Create virtual machine** - **Settings** klikt u onder **Network** op **Network security group (firewall)**.
12. Vervolgens maakt u inkomende regels waarmee specifieke typen internetverkeer uw virtuele machine kunnen bereiken. Op het blad **Create network security group** klikt u op **Add an inbound rule**.
13. Op het blad **Add inbound security rule** en vervolgens in de vervolgkeuzelijst **Service** kiest u **HTTP**.
14. In het vakje **Priority** geeft u de regel een prioriteit, bijvoorbeeld 100. Lagere getallen worden eerst verwerkt. Een regelprioriteit van 100 wordt bijvoorbeeld eerder verwerkt dan een regelprioriteit van 110.
15. In het vakje **Name** voert u een naam in voor de inkomende regel, bijvoorbeeld HTTP Port-80, en klikt u vervolgens op **OK**.
16. Herhaal stappen 11-14 om een tweede regel voor de HTTPS-service te maken met een prioriteit van 101.
17. Als dit klaar is, moet het dialoogvenster **Create network security group** drie regels bevatten om SSH-, HTTP- en HTTPS-toegang toe te staan. Klik op **OK**.
18. Op het blad **Create virtual machine** - **Settings** controleert u de instellingen, maakt u eventuele wijzigingen en klikt u op **OK**.
19. Op het blad **Create virtual machine** - **Create**, onder **Summary**, controleert u uw instellingen en klikt u op **Create**.
    
    Nadat het VM-implementatieproces is voltooid en de VM wordt uitgevoerd, klikt u op de tegel van uw VM op het Azure-dashboard.
20. Onder **Settings**, klikt u op **Disks**.
    
    **Opmerking:** Uw virtuele machine is voorzien van slechts één schijf. Wij raden aan om een tweede schijf toe te voegen en Tableau Server te installeren op een eigen schijf.
21. Op het blad **Disks** klikt u onder **Data disks** op **Add data disk**. In de kolom **Name** kiest u in de vervolgkeuzelijst **No managed disks available** voor **Create disk**.
22. Op het blad **Create managed disk** voert u in het veld **Name** een naam in voor de schijf.
23. Stel het veld **Size (GiB)** in op **128**, **512** of **1024** en klik vervolgens op **Create**.
    
    **Opmerking:** Het veld **Size** staat elk getal toe, maar Azure rondt de ingerichte opslag af naar een van die waarden op basis van de huidige 3 opties voor de Premium Storage-schijfgrootte. Wij raden u aan om minimaal **512** GiB te selecteren, wat een minimaal acceptabele hoeveelheid IOPS en doorvoer levert.
24. In de kolom **Host Caching** selecteert u **None** en klikt u vervolgens op **Save**.

## Stap 2: verbinding maken met uw Azure VM

Gebruik Secure Shell (SSH) vanaf een computer met Linux om verbinding te maken met uw Azure VM met Linux. Als u verbinding maakt vanaf een computer met Microsoft Windows, moet u een SSH-client installeren, zoals [PuTTY](http://www.putty.org/), of een Remote Desktop Protocol (RDP)-client zoals [xrdp](http://www.xrdp.org/), om verbinding te maken met uw VM van Azure met Linux. Zie [Extern bureaublad installeren en configureren om verbinding te maken met een Linux-VM in Azure](https://docs.microsoft.com/nl-nl/azure/virtual-machines/linux/use-remote-desktop) op de website van Microsoft Azure voor meer informatie.

## Stap 3: een tweede schijf toevoegen aan uw Azure VM

U moet de toegevoegde dataschijf configureren voordat Linux deze herkent. U gaat Tableau Server installeren op deze schijf in [Zelf één Tableau Server implementeren op Microsoft Azure](#Step4).

1. Open een opdrachtprompt op uw Azure VM met Linux.
2. Geef alle aangesloten schijven weer. Type `sudo fdisk -ls`.
3. Maak een partitie. Type `sudo fdisk /dev/sdc`.
4. Typ `n` bij de fdisk-prompt en druk vervolgens op `Enter`.
5. Om een nieuwe primaire partitie te maken, typt u `p` en drukt u vervolgens op `Enter`.
6. Om het partitienummer op te geven, voert u een getal in. Anders drukt u op `Enter` om de standaardinstelling te accepteren.
7. Om de eerste sector van de partitie op te geven, voert u een getal in. Anders drukt u op `Enter` om de standaardinstelling te accepteren, namelijk de eerste vrije sector op de schijf.
8. Om de laatste sector van de partitie op te geven, voert u een getal in. Anders drukt u op `Enter` zodat de partitie de gehele schijf beslaat.
9. Om uw wijzigingen op de schijf op te slaan, typt u `w`.
10. Om de schijf te formatteren, typt u `sudo mkfs.ext4 /dev/sdc`.
11. Om een directory voor de schijf te maken, typt u `sudo mkdir /data`
12. Om alle schijven en hun UUID's weer te geven, typt u `sudo ls -l /dev/disk/by-uuid`.
    
    Noteer de UUID voor de schijf die u zojuist hebt toegevoegd. Deze hebt u nodig in stap 12.
13. Om de schijf permanent te koppelen, bewerkt u het fstab-bestand. Type `sudo nano /etc/fstab`.
14. Voeg de volgende regel toe aan het einde van het fstab-bestand:
    
    `UUID=_<uuid of the disk you're adding>_ /data ext4 defaults 0 1`
    
    waarbij:
    
    `/data` het koppelpunt is dat in stap 11 hierboven is gemaakt.
    
    `defaults` stelt de standaardopties in van `rw`, `suid`, `dev`, `exec`, `auto`, `nouser` en `async`. Zie [Koppelopties Linux-bestandssysteem](http://man7.org/linux/man-pages/man8/mount.8.html#FILESYSTEM-INDEPENDENT_MOUNT_OPTIONS) (in het Engels) voor meer informatie.
    
    `0` schakelt het maken van een back-up van het apparaat/de partitie uit (opdrachtdump).
    
    `2` geeft aan dat fsck het rootvolume tijdens het opstarten op fouten controleert voordat dit datavolume wordt gecontroleerd.
15. Om het bestand op te slaan en af te sluiten, drukt u op `ESC`, dan op `CTRL + X`, vervolgens op `Y` en tot slot drukt u op `Enter`.
16. Start uw VM opnieuw op.

## Stap 4: Tableau Server installeren op uw Azure VM

Het installeren van Tableau Server op uw virtuele machine (VM) van Microsoft Azure is vergelijkbaar met de installatie op een andere server.

**Opmerking:**

- U kunt kiezen voor lokale verificatie of Active Directory-verificatie. Als u echter Active Directory-verificatie selecteert, moet Active Directory op Azure worden ingesteld. Zie [Een replica van een Active Directory-domeincontroller installeren in een virtueel Azure-netwerk](https://azure.microsoft.com/nl-nl/documentation/articles/virtual-networks-install-replica-active-directory-domain-controller/) in de Microsoft Azure-documentatie voor meer informatie.
- De Uitvoeren als-gebruiker moet een lokale gebruiker op de serverinstantie zijn.

1. Kopieer het installatieprogramma van Tableau Server naar de dataschijf die u aan uw VM hebt toegevoegd door een van de volgende handelingen uit te voeren:
    
    - Kopieer het installatieprogramma van Tableau Server naar de dataschijf die u aan uw VM hebt toegevoegd door een van de volgende handelingen uit te voeren:
        
        - **Download meteen het installatieprogramma**. Terwijl u bent ingelogd op de VM, opent u een browser, bladert u naar de [Downloadpagina van Tableau Server](http://www.tableau.com/nl-nl/products/server/download) en downloadt u de 64-bits versie van Tableau Server.
        - **Kopieer het installatieprogramma naar de VM**. Als u al een instantie van het Tableau Server\-installatieprogramma op uw computer hebt geïnstalleerd, kopieert u het naar de schijf die u aan uw virtuele machine hebt toegevoegd. Maak een map op de virtuele machine waar u het installatieprogramma wilt plaatsen. Upload vanaf uw computer het Tableau Server\-installatiebestand (bijvoorbeeld TableauServer-64bit-10.5.exe) naar de virtuele machine.
            
            **Opmerking:** Installeer Tableau Server in de /data-directory op de schijf die u hebt toegevoegd in [Zelf één Tableau Server implementeren op Microsoft Azure](#Step3).
    - **Kopieer het installatieprogramma naar de VM**. Als u al een instantie van het Tableau Server\-installatieprogramma op uw computer hebt geïnstalleerd, kopieert u het naar de virtuele machine. Maak een map op de virtuele machine waar u het installatieprogramma wilt plaatsen. Upload vanaf uw computer het Tableau Server\-installatiebestand (bijvoorbeeld TableauServer-64bit-10.5.exe) naar de virtuele machine.
2. Voer het Tableau Server\-installatieprogramma uit op de VM om het serverinstallatieproces te starten. Het installatieproces verloopt hetzelfde als op elke andere server. Zie [Tableau Server installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_config_top.htm) voor meer informatie.

## Stap 5: toegang tot uw Azure VM via een externe browser

Zorg ervoor dat gebruikers toegang hebben tot de virtuele machine (VM) van Azure waarop u Tableau Server hebt geïnstalleerd.

1. Navigeer in de Microsoft Azure Portal naar de **Overview**\-pagina van uw VM. Noteer het openbare IP-adres dat aan de virtuele machine is gekoppeld.
2. (optioneel) Als u uw VM een openbare hostnaam wilt geven, klikt u op het openbare IP-adres.
3. Open een browser op een andere computer (niet op de virtuele machine).
4. Typ in de browser het IP-adres of de DNS-naam van de Tableau Server die u op de virtuele machine hebt geïnstalleerd.
    
    Voorbeelden:
    
    `http://13.64.47.61` of `http://tableauonazure.westus.cloudapp.azure.com`
5. Als u geen verbinding kunt maken met de instantie, raadpleegt u [Problemen met Tableau Server op Microsoft Azure oplossen](https://help.tableau.com/current/server-linux/nl-nl/ts_azure_troubleshooting.htm).

## Stap 6: data publiceren naar Tableau Server op uw Azure VM

Nadat u Tableau Server op uw virtuele machine (VM) van Microsoft Azure hebt ingesteld, kunnen gebruikers in uw organisatie werkmappen en databronnen publiceren naar Tableau Server op de VM. Het proces verloopt op dezelfde manier als wanneer Tableau Server op locatie wordt geïnstalleerd, behalve dat gebruikers zich moeten aanmelden bij de server die op de virtuele machine draait.

Voordat u gebruikers toestaat om te publiceren, moet u ervoor zorgen dat elke gebruiker is aangemaakt met de siterol Uitgever in Tableau Server en dat de gebruikers Uitgever-machtigingen hebben. Zie [Gebruikers toevoegen aan Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/users_add.htm) voor meer informatie.

Om werkmappen en databronnen op Tableau Server te publiceren moeten gebruikers zich aanmelden bij de server met het IP-adres (of optionele DNS-hostnaam) dat u voor uw virtuele machine hebt gemaakt (bijv. `http://13.64.47.61` of `http://tableauonazure.westus.cloudapp.azure.com`) en hun toegewezen gebruikersnaam en wachtwoord gebruiken. Zie [Werkmappen publiceren naar een Tableau Server](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm) in de Tableau-documentatie voor meer informatie.

## Stap 7: Tableau Server-licenties beheren bij het afsluiten of verwijderen van uw VM van Microsoft Azure

Zorg ervoor dat uw virtuele machine (VM) van Microsoft Azure een statisch MAC-adres of een statische VM-ID gebruikt. Als uw VM van Microsoft Azure geen statisch MAC-adres of statische VM-ID gebruikt, moet u uw Tableau Server-licentie deactiveren voordat u de instantie stopt. Anders kan de licentie van uw Tableau Server verloren gaan wanneer u uw VM van Microsoft Azure afsluit. In dat geval moet u uw licentie opnieuw activeren wanneer u de VM opnieuw opstart. Wanneer u uw VM stopt met behulp van Azure Portal, worden de resources vrijgegeven en worden er geen kosten meer in rekening gebracht, met uitzondering van de kosten voor opslag. Als u uw VM echter stopt door het besturingssysteem af te sluiten, worden de resources niet door Azure vrijgegeven en blijven er kosten in rekening worden gebracht.

Wanneer u een VM verwijdert, worden alle bijbehorende resources, inclusief externe opslag, vrijgegeven. U kunt uw VM verwijderen wanneer u deze niet meer nodig hebt. Deactiveer uw Tableau Server\-licentie voordat u uw VM afsluit en verwijdert.

Doe het volgende voordat u uw VM verwijdert:

1. Meld u aan bij uw VM.
2. Maak een back-up van Tableau Server en kopieer vervolgens het `.tsbak`\-bestand naar een andere locatie die toegankelijk zal zijn nadat de VM niet meer beschikbaar is. Zie [Een volledige back-up maken van Tableau Server en Tableau Server herstellen](https://help.tableau.com/current/server-linux/nl-nl/backup_restore.htm) voor meer informatie.
3. Gebruik de opdracht [tsm licenses deactivate](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) om uw Tableau Server\-productcode te deactiveren. U kunt uw virtuele machine nu afsluiten en verwijderen.