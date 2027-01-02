---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f00f09f53b91c42e3398487b0113f808782040d5c02e02358cafb68d609a7b2e
title: Zelf één Tableau Server implementeren op AWS
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_aws_single_server.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_aws_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb2b592fcbe2da5b520488621ef6bcf0ef66ac1b00e599437ac8dfda88a32529
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zelf één Tableau Server implementeren op AWS

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Voor de meeste flexibiliteit op het gebied van beveiliging, schaalbaarheid en capaciteit kunt u Tableau Server zelf implementeren op AWS. Het bouwen van een cloudgebaseerde oplossing heeft veel voordelen ten opzichte van een on-premises installatie. De totale eigendomskosten voor het bouwen van een Tableau Server-oplossing in de cloud zijn normaal gesproken bijvoorbeeld veel lager dan voor een vergelijkbare on-premises oplossing, omdat u niet alle dure hardware hoeft aan te schaffen. Bovendien kan de cloud zorgen voor een betere uptime, betrouwbaarheid en fouttolerantie, vooral als u uw oplossing in verschillende regio's en beschikbaarheidszones implementeert.

Wanneer u Tableau Server in een cluster in AWS implementeert, raden wij u aan om Amazon Elastic Block Store (EBS)-volumes met Amazon EC2 te gebruiken. EBS biedt permanente opslagvolumes op blokniveau voor gebruik met Amazon EC2-instanties. U dient een afzonderlijk EBS General Purpose (SSD)-volume met een volumegrootte van minimaal 100 GiB te koppelen om ruimte over te laten voor de installatie van Tableau Server. Deze volumegrootte ondersteunt een basisprestatie van 300 input/output-bewerkingen per seconde (IOPS) met de mogelijkheid om uit te breiden tot 3.000 IOPS. Zie [SSD-volumes voor algemeen gebruik (gp2)](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/EBSVolumeTypes.html#EBSVolumeTypes_gp2) (in het Engels) in de _Amazon EC2-gebruikershandleiding voor Windows-instanties_ op de AWS-website voor meer informatie.

Voor zware workloads waarbij het opslagsubsysteem een absoluut minimum aantal IOPS moet leveren voor de prestaties, kunt u een groter EBS General Purpose (SSD)-volume maken om maximaal 10.000 IOPS te halen met een verhouding van 3 IOPS per GiB, of een EBS Provisioned IOPS (SSD)-volume gebruiken met de IOPS die u nodig hebt. In beide gevallen raden wij u aan om EBS-geoptimaliseerde instanties te gebruiken als u van plan bent om zware extracties uit te voeren en veel data te verwerken. Zie [Tableau Server-prestatieoverzicht](https://help.tableau.com/current/server/nl-nl/perf.htm) voor meer informatie over Tableau Server-prestaties.

Voer de volgende taken uit om Tableau Server in de AWS-cloud te installeren en configureren.

## Stap 1: maak een virtuele privécloud (VPC)

Uw eerste stap is het maken van een virtuele privécloud (VPC) en het toevoegen van een [Amazon elastic network interface](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) (in het Engels) om een statisch MAC-adres voor uw Amazon EC2-instantie op te geven.

1. Meld u aan bij AWS en navigeer vervolgens naar de [VPC-console van Amazon](https://console.aws.amazon.com/vpc/) (in het Engels) (https://console.aws.amazon.com/vpc/)
2. Gebruik de regioselector om de locatie te kiezen waar uw andere AWS-bronnen zich bevinden. Vaak is dit de regio die het dichtst bij u in de buurt is.
3. Klik bij **Resources** op **Start VPC Wizard**. Klik op het scherm **Step 1: Select a VPC Configuration** op **VPC with a Single Public Subnet** en klik vervolgens op **Select**.
4. Geef op het scherm **Step 2: VPC with a Single Public Subnet** uw VPC een naam en klik vervolgens op **Create VPC**. U kunt alle overige instellingen op de standaardwaarden laten staan.

## Stap 2: configureer netwerk en beveiliging

Om ervoor te zorgen dat binnenkomend verkeer uw VPC kan bereiken, moet u het verkeer beperken tot drie standaardpoorten (HTTP, HTTPS en RDP). Raadpleeg voor meer informatie de aanbevolen netwerk-ACL-regels voor uw VPC in de gebruikershandleiding voor Amazon Virtual Private Cloud op de AWS-website.

1. Navigeer naar de [EC2-console van Amazon](https://console.aws.amazon.com/ec2/) (in het Engels) (https://console.aws.amazon.com/ec2/).
2. Gebruik de regioselector om de locatie te kiezen waar u uw VPC hebt gemaakt.
3. Klik in het navigatiedeelvenster op **Security** en klik vervolgens op **Create Security Group**.
4. Op het scherm **Create Security Group** voert u in het veld **Security group name** een naam in voor uw beveiligingsgroep.
5. In het veld **Description** voert u een beschrijving in voor de beveiligingsgroep.
6. In het veld **VPC** selecteert u uw VPC uit de lijst.
7. Klik op het tabblad **Inbound**, klik op **Add rule** en selecteer vervolgens in de lijst **Type** **HTTP (80)**, en kies in de kolom **Source** voor elke regel **My IP**. Hiermee wordt het binnenkomende verkeer naar uw computer beperkt. Als u in plaats daarvan een IP-adresbereik wilt opgeven, kiest u **Custom** en voert u vervolgens het bereik in CIDR-notatie in.
    
    Zie voor meer informatie [Regels toevoegen aan een beveiligingsgroep](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/using-network-security.html#adding-security-group-rule) (in het Engels) in de _Amazon EC2-gebruikershandleiding voor Windows_\-instanties op de AWS-website.
    
    **Opmerking:** Deze poort is vereist om binnenkomend, ongecodeerd webverkeer te ontvangen.
8. Klik op **Add rule** in de lijst **Type**, selecteer **HTTPS (443)** en kies in de kolom **Source** voor elke regel **My IP**. Hiermee wordt het binnenkomende verkeer naar uw computer beperkt. Als u in plaats daarvan een IP-adresbereik wilt opgeven, kiest u **Custom** en voert u vervolgens het bereik in CIDR-notatie in.
    
    Zie voor meer informatie [Regels toevoegen aan een beveiligingsgroep](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/using-network-security.html#adding-security-group-rule) (in het Engels) in de _Amazon EC2-gebruikershandleiding voor Windows-instanties_ op de AWS-website.
    
    **Opmerking:** Deze poort is vereist om binnenkomend, gecodeerd webverkeer te ontvangen.
9. Klik op **Add rule** in de lijst **Type**, selecteer **RDP (3389)** en kies in de kolom **Source** voor elke regel **My IP**. Hiermee wordt het binnenkomende verkeer naar uw computer beperkt. Als u in plaats daarvan een IP-adresbereik wilt opgeven, kiest u **Custom** en voert u vervolgens het bereik in CIDR-notatie in.
    
    Zie voor meer informatie [Regels toevoegen aan een beveiligingsgroep](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/using-network-security.html#adding-security-group-rule) (in het Engels) in de _Amazon EC2-gebruikershandleiding voor Windows-instanties_ op de AWS-website.
    
    **Opmerking:** Deze poort is vereist om RDP-verzoeken (Remote Desktop Protocol) te accepteren, zodat u verbinding kunt maken met de EC2-instantie.
10. Klik op **Create** (Maken).

## Stap 3: start een Amazon EC2-instantie

Nadat u uw VPC hebt gemaakt, kunt u er een Amazon EC2-instantie in starten.

Zie [Aan de slag met Amazon EC2 Windows-instanties](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/EC2Win_GetStarted.html) (in het Engels) in de _Amazon EC2-gebruikershandleiding voor Windows-instanties_ op de AWS-website voor meer informatie over het starten van en verbinden met een Windows-instantie.

1. Navigeer naar de [EC2-console van Amazon](https://console.aws.amazon.com/ec2/) (in het Engels) (https://console.aws.amazon.com/ec2/).
2. Gebruik de regioselector om de locatie te kiezen waar u uw VPC hebt gemaakt.
3. Klik bij **Create Instance** op **Launch Instance**.
4. Selecteer een Amazon Machine Image (AMI) die voldoet aan de [systeemvereisten](https://help.tableau.com/current/server/nl-nl/ts_aws_virtual_machine_selection.htm) voor Tableau Server.
5. Selecteer op het scherm **Step 2: Choose Instance Type** de gewenste instantiegrootte (bijvoorbeeld m4.2xlarge).
    
    **Opmerking:** Voor Tableau Server v10 op een 64-bits virtuele machine hebt u minimaal 4 fysieke kernen nodig. Op AWS betekent dit 8 vCPU's. Zie [EC2-instantietypen van Amazon](https://aws.amazon.com/ec2/instance-types/) (in het Engels) op de AWS-website voor meer informatie.
6. Klik op **Next: Configure Instance Details**.
7. Op het scherm **Step 3: Configure Instance Details** selecteert u uw VPC in de **Network**\-lijst.
8. Klik door de stappen in de wizard totdat u aankomt bij **Step 6: Configure Security Group**.
9. Op het scherm **Step 6: Configure Security Group** klikt u op **Select an existing security group** en selecteert u vervolgens de beveiligingsgroep die u eerder hebt gemaakt.
10. Klik op **Review and Launch**, controleer uw configuratie en klik vervolgens op **Launch**.
11. Wanneer u daarom wordt gevraagd, maakt u een nieuw sleutelpaar, downloadt u het als een .pem-bestand en bewaart u het op een veilige plaats. U hebt het sleutelpaar nodig om een wachtwoord te maken waarmee u kunt inloggen op de Amazon EC2-instantie.
12. Wanneer u klaar bent met het maken en downloaden van uw sleutelpaar, klikt u op **Launch Instances**.
13. Klik op **View Instances** en zoek uw instantie in de lijst.
14. Kopieer de ID van de instantie. Dat zult u nodig hebben in de volgende stap.

## Stap 4: maak een elastisch IP-adres voor de VPC

Nadat u uw Amazon EC2-instantie hebt gestart, kunt u een statisch openbaar IP-adres maken en toewijzen aan uw VPC.

1. Navigeer naar de [Amazon VPC-console](https://console.aws.amazon.com/vpc/) (in het Engels) (https://console.aws.amazon.com/vpc/).
2. Gebruik de regioselector om de locatie te kiezen waar u uw VPC hebt gemaakt.
3. Klik in het navigatiedeelvenster op **Elastic IPs**.
4. Klik op **Allocate new address** en vervolgens op **Allocate**.
5. In het dialoogvenster **New address request succeeded** klikt u op het elastische IP-adres.
6. In het **Action**\-menu klikt u op **Associate address**.
7. Bij **Resource type** selecteert u **Instance**.
8. In de vervolgkeuzelijst **Instance** selecteert u uw instantie en klikt u vervolgens op **Associate**.
9. Kopieer het nieuwe privé-IP-adres. U hebt dit later nodig.

## Stap 5: log in bij Amazon EC2

Om Tableau Server op AWS uit te voeren, installeert u het op de Amazon EC2-instantie of -instanties die u zojuist hebt geconfigureerd. Om te beginnen logt u in op de Amazon EC2-instantie waarop u Tableau Server wilt installeren.

Gebruik Remote Desktop Protocol (RDP) vanaf een computer met Microsoft Windows om verbinding te maken met uw Amazon EC2-instantie met Microsoft Windows. Als u verbinding maakt vanaf een computer met Linux, kunt u [rdesktop](http://www.rdesktop.org/) gebruiken om verbinding te maken met uw Amazon EC2-instantie met Microsoft Windows. Zie [Verbinding maken met uw Windows-instantie](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/connecting_to_windows_instance.html) in de _Amazon EC2-gebruikershandleiding voor Windows-instanties_ op de AWS-website voor meer informatie.

1. Navigeer naar de [EC2-console van Amazon](https://console.aws.amazon.com/ec2/) (in het Engels) (https://console.aws.amazon.com/ec2/).
2. Gebruik de regioselector om de locatie te kiezen waar u uw instantie hebt gestart.
3. Klik in het EC2-dashboard op **Instances**.
4. Selecteer het selectievakje naast uw instantie, klik vervolgens op het **Actions**\-menu en dan op **Connect**.
5. In het dialoogvenster **Connect To Your Instance** klikt u op **Download Remote Desktop File** om een .rdp-bestand te maken dat is geconfigureerd om verbinding te maken met de instantie. Het .rdp-bestand is geconfigureerd om verbinding te maken met het openbare IP-adres van uw VPC, dat u hebt opgegeven in het elastische IP-adres dat u hebt gemaakt.
6. Klik op **Get Password** en selecteer vervolgens het .pem-bestand voor het sleutelpaar dat u eerder hebt gemaakt. Hiermee vult u de persoonlijke sleutel van uw sleutelpaar in.
7. Klik op **Decrypt Password**. Wanneer het wachtwoord wordt weergegeven, noteert u het openbare DNS-adres, de gebruikersnaam (bijvoorbeeld Beheerder) en het wachtwoord.
8. Dubbelklik op het .rdp-bestand dat u eerder hebt gedownload.
9. Klik op **Verbinding maken**. (U kunt alle berichten negeren die aangeven dat de uitgever onbekend is.)
10. Voer de gebruikersnaam en het wachtwoord in die u een paar stappen geleden hebt genoteerd en klik vervolgens op **OK**.
11. U kunt eventuele waarschuwingen dat de uitgever van de externe verbinding onbekend is, negeren. Klik op **Yes** om verbinding te maken.

## Stap 6: installeer Tableau Server

Nu u bent ingelogd op uw EC2-instantie, kunt u Tableau Server installeren. De installatiestappen op een EC2-instantie zijn hetzelfde als op elke andere computer. Zie [Installeren en configureren](https://help.tableau.com/current/server/nl-nl/install.htm) voor instructies.

Nadat u Tableau Server hebt geïnstalleerd, een Tableau Server-beheerdersaccount hebt gemaakt en bent aangemeld, kunt u [gebruikers toevoegen](https://help.tableau.com/current/server/nl-nl/users_add.htm).

Als u een Tableau Server-cluster wilt uitvoeren, installeert u extra Tableau Servers op extra Amazon EC2-instanties. Zie [Zelf Tableau Server implementeren op AWS in een gedistribueerde omgeving](https://help.tableau.com/current/server/nl-nl/ts_aws_multiple_server.htm) voor meer informatie.