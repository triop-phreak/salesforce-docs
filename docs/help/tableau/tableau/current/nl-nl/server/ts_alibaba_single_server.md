---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0dd2521c7dd6e29d087ff6c8422584e39e07df79840fbc9321f494882febe15c
title: Zelf één Tableau Server implementeren op Alibaba Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bb49b6f75aa8ddc0c82e0afb7444b5294e7f49b7a5912a6fbf57064a304bfa4
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zelf één Tableau Server implementeren op Alibaba Cloud

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server installeren en uitvoeren op een Alibaba Cloud Elastic Compute Service (ECS)-instantie. Voer de volgende taken uit om Tableau Server op een ECS-instantie te installeren en configureren.

## Stap 1: Stel een VPC in

Maak een virtuele privécloud (VPC) waar u uw ECS-instantie start en Tableau Server installeert. U maakt ook een virtuele switch (VSwitch) aan, die de communicatie tussen uw ECS-instanties faciliteert.

1. Meld u aan bij de [Alibaba Cloud-console](https://account.alibabacloud.com/login/login.htm) (https://account.alibabacloud.com/login/login.htm).
2. Klik op het Alibaba Cloud-dashboard onder **Networking** (Netwerken) op **Virtual Private Cloud** (Virtuele privécloud).
3. Selecteer in de vervolgkeuzelijst voor regio de regio waar u resources wilt maken.
4. Klik in de **VPC**\-console op **Create VPC** (VPC maken).
5. Geef op de pagina **Create VPC** (VPC maken) het volgende op:
    
    1. **Name** (Naam): Voer een naam (maximaal 128 tekens) in voor uw VPC.
    2. **IPv4 CIDR Block** (IPv4 CIDR geblokkeerd): Kies een privé IPv4 CIDR-bereik.
        
        **Note** (Opmerking): De IPv4 CIDR-blokkering kan niet worden gewijzigd nadat de VPC is gemaakt.
    3. **Description** (Beschrijving): Voer een beschrijving (maximaal 256 tekens) in om uw VPC te beschrijven.
6. Geef onder VSwitch het volgende op:
    
    1. **Name** (Naam): Voer een naam (maximaal 128 tekens) in voor de virtuele switch (VSwitch).
    2. **Zone:** Selecteer een beschikbaarheidszone.
    3. **IPv4 CIDR Block** (IPv4 CIDR geblokkeerd): Kies een privé IPv4 CIDR-bereik.
    4. **Description** (Beschrijving): Voer een beschrijving (maximaal 256 tekens) in om uw VSwitch te beschrijven.
7. Wanneer u klaar bent, controleert u uw selecties en klikt u vervolgens op **OK**.

## Stap 2: Maak een beveiligingsgroep

Maak een beveiligingsgroep voor gebruik met uw ECS-instantie. De beveiligingsgroep is een virtuele firewall die toegang vanaf internet tot uw ECS-instantie toestaat of weigert.

1. Klik op het Alibaba Cloud-dashboard onder **Products & Services** (Producten en services) op **Elastic Compute Service**.
2. Klik op de pagina **Elastic Compute Service** onder Network & Security (Netwerk en beveiliging) op **Security Groups** (Beveiligingsgroepen).
3. Klik op de pagina Security Groups (Beveiligingsgroepen) op Create Security Group (Beveiligingsgroep aanmaken).
4. Geef op de pagina **Create Security Group** (Beveiligingsgroep aanmaken) het volgende op:
    
    1. **Template** (Sjabloon): Kies Webserver Windows.
    2. **Security Group Name** (Naam van beveiligingsgroep): Voer een naam (maximaal 128 tekens) in voor uw beveiligingsgroep.
    3. **Description** (Beschrijving): Voer een beschrijving (maximaal 256 tekens) in om uw beveiligingsgroep te beschrijven.
    4. **Network Type** (Netwerktype): Selecteer VPC.
    5. **VPC:** Selecteer de VPC die u eerder hebt gemaakt.
    6. **Tag:** Voer een sleutel-waardepaar in om de beveiligingsgroep te taggen, zodat u later gemakkelijker kunt zoeken/filteren.
5. Klik op **OK** en klik vervolgens in het dialoogvenster Notes (Opmerkingen) op Create Rules Now (Nu regels aanmaken).
6. Voor elk van de poorten op het tabblad Ingress (Binnenkomend) klikt u op Modify (Wijzigen) en vervolgens wijzigt u in het veld Authorization Objects (Authorization Objects) het IP-adresbereik zodat dit overeenkomt met uw netwerk, zodat alleen verkeer van uw netwerk verbinding mag maken met uw ECS-instantie.

## Stap 3: Stel een ECS-instantie in

Maak een ECS-instantie waar u Tableau Server gaat installeren.

1. Klik op het Alibaba Cloud-dashboard onder **Products & Services** (Producten en services) op **Elastic Compute Service**.
2. Klik op de pagina **Elastic Compute Service** op **Instances** (Instanties).
3. Klik op de pagina **Instances** (Instanties) op Create Instance (Instantie maken).
4. Klik op de pagina Elastic Compute Service (ECS) op Custom (Aangepast).
5. Klik in Billing Method (Factureringsmethode) op Subscription (Abonnement).
6. Selecteer in Region (Regio) de regio en beschikbaarheidszone waar u uw VPC hebt gemaakt.
7. Selecteer in Instance Type (Instantietype) de optie Current Generation (Huidige generatie), selecteer X86-Architecture (X86-architectuur) en selecteer vervolgens in de lijst met instanties ecs.g5.4xlarge.
    
    **Opmerking:** Sommige instantietypen zijn mogelijk niet in alle regio's beschikbaar.
8. Selecteer in Image (Installatiekopie) de optie Public Image (Openbare installatiekopie) en selecteer in de lijst met besturingssystemen Windows Server en een van de ondersteunde versies, bijvoorbeeld 2012 R2 Data Center Edition 64bit English Edition.
9. Selecteer in Storage (Opslag) onder System Disk (Systeemschijf) de optie SSD Cloud Disk (SSD Cloud-schijf) en stel de grootte vervolgens in op 50 GiB.
10. Klik onder Data Disk (Dataschijf) op Add Disk (Schijf toevoegen), selecteer SSD Cloud Disk (SSD Cloud-schijf) en stel de grootte vervolgens in op 100 GiB.
11. Kies in Duration (Duur) de tijdsduur waarvoor u de instantie wilt huren en klik vervolgens op Next: Networking (Volgende: Netwerken).
12. Selecteer in Network (Netwerk) de VPC en VSwitch die u eerder hebt gemaakt.
13. Selecteer in Security Group (Beveiligingsgroep) de beveiligingsgroep die u eerder hebt gemaakt.
14. Klik op Next: System Configurations (Volgende: Systeemconfiguraties) en geef het beheerderswachtwoord en de instantienaam op.
15. Klik op Next: Grouping (Volgende: Groeperen), geef eventuele tags of implementatiesets op en klik vervolgens op Next: Preview (Volgende: Voorbeeld).
16. Controleer uw selecties, bekijk de Terms of Service (Servicevoorwaarden) en klik vervolgens op **Create Order** (Bestelling maken).

## Stap 4: Maak verbinding met uw ECS-instantie

Nadat u uw ECS-instantie hebt gemaakt, moet u er verbinding mee maken en deze voorbereiden om Tableau Server te installeren. Zie [Verbinding maken met instanties](https://www.alibabacloud.com/help/doc-detail/71529.htm) (in het Engels) op de Alibaba-website voor meer informatie over hoe u verbinding kunt maken met een ECS-instantie.

1. Klik op het Alibaba Cloud-dashboard onder **Products & Services** (Producten en services) op **Elastic Compute Service**.
2. Klik op de pagina **Elastic Compute Service** op **Instances** (Instanties).
3. Selecteer uw instantie in de lijst met instanties en klik vervolgens op **Connect** (Verbinding maken).
4. Voer indien gevraagd uw VNC-wachtwoord in.
5. Voer de loginnaam en het wachtwoord van Microsoft Windows in en druk vervolgens op Enter.

## Stap 5: Installeer Tableau Server op uw ECS-instantie

Het installeren van Tableau Server op een ECS-instantie is vergelijkbaar met de installatie op een andere server.

1. Kopieer het installatieprogramma van Tableau Server naar uw virtuele machine door een van de volgende handelingen uit te voeren:
    
    - **Download meteen het installatieprogramma**. Terwijl u bent ingelogd op de VM, opent u een browser, bladert u naar de [Downloadpagina van Tableau Server](http://www.tableau.com/nl-nl/products/server/download) en downloadt u de 64-bits versie van Tableau Server.
        
        **Opmerking:** De standaard verbeterde beveiligingsconfiguratie op Windows Server bepaalt dat Internet Explorer altijd op Hoog staat ingesteld voor de internetzone. Dit kan voor die zone niet worden gewijzigd. Wanneer u met Internet Explorer naar openbare sites surft, moet u deze sites toevoegen aan de lijst met vertrouwde sites.
    - **Kopieer het installatieprogramma naar de VM**. Als u al een instantie van het Tableau Server\-installatieprogramma op uw computer hebt geïnstalleerd, kopieert u het naar de virtuele machine. Maak een map op de virtuele machine waar u het installatieprogramma wilt plaatsen. Upload vanaf uw computer het Tableau Server\-installatiebestand (bijvoorbeeld TableauServer-64bit-10.5.exe) naar de instantie.
2. Voer het Tableau Server\-installatieprogramma uit op de VM om het serverinstallatieproces te starten. Het installatieproces verloopt hetzelfde als op elke andere server. Zie [Tableau Server installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_config_top.htm) voor meer informatie.

## Stap 6: Open Tableau Server via een externe browser

Zorg ervoor dat gebruikers toegang hebben tot de Alibaba Cloud ECS-instantie waarop u Tableau Server hebt geïnstalleerd.

1. Klik in de Elastic Compute Services-console op **Instanties**, selecteer uw instantie in de lijst en zoek vervolgens het externe IP-adres.
2. Open een browser op een andere computer (niet op de instantie).
3. Typ in de browser het externe IP-adres van de Tableau Server die u op de instantie hebt geïnstalleerd. Bijvoorbeeld `http://13.64.47.61`.
4. Meld u aan met de referenties van de beheerder die u aan het einde van het installatieproces hebt aangemaakt. Wanneer u bent aangemeld, ziet u de Tableau Server-inhoudspagina.

## Stap 7: Publiceer data naar Tableau Server op uw ECS-instantie

Nadat u Tableau Server op een ECS-instantie hebt ingesteld, kunnen gebruikers in uw organisatie werkmappen en databronnen naar de server publiceren. Het proces verloopt op dezelfde manier als wanneer Tableau Server op locatie wordt geïnstalleerd, behalve dat gebruikers zich moeten aanmelden bij de server die op de ECS-instantie wordt uitgevoerd.

Voordat u gebruikers toestaat om te publiceren, moet u ervoor zorgen dat elke gebruiker is aangemaakt met de siterol Uitgever in Tableau Server en dat de gebruikers Uitgever-machtigingen hebben. Zie [Gebruikers toevoegen aan Tableau Server](https://help.tableau.com/current/server/nl-nl/users_add.htm) voor meer informatie.

Om werkmappen en databronnen te publiceren naar Tableau Server, moeten gebruikers zich bij de server aanmelden met behulp van het IP-adres van de cloudserver en de referenties die aan hen zijn toegewezen. Zie [Werkmappen publiceren naar een Tableau Server](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm) voor meer informatie.

## Stap 8: Beheer Tableau Server-licenties

U hoeft uw Tableau Server-licentie niet te beheren als u uw ECS-instantie afsluit via de Alibaba Cloud-console of vanuit de instantie zelf. Wanneer u [een instantie stopt](https://www.alibabacloud.com/help/doc-detail/25441.htm) met behulp van de ECS-console, kunnen er toch kosten aan de instantie verbonden zijn.

Wanneer u een instantie verwijdert, worden alle bijbehorende resources, inclusief externe opslag, vrijgegeven. U kunt uw instantie verwijderen wanneer u deze niet meer nodig hebt. Deactiveer uw Tableau Server\-licentie altijd voordat u uw instantie afsluit en verwijdert.

Doe het volgende voordat u uw instantie verwijdert:

1. Meld u aan bij uw instantie.
2. Maak een back-up van Tableau Server, en kopieer vervolgens het `.tsbak`\-bestand naar een andere locatie, zoals [Alibaba Cloud Object Storage Service](https://www.alibabacloud.com/help/doc-detail/31817.htm), die toegankelijk zal zijn nadat de instantie niet meer beschikbaar is. Zie [Een volledige back-up maken van Tableau Server en Tableau Server herstellen](https://help.tableau.com/current/server/nl-nl/backup_restore.htm) voor meer informatie.
3. Gebruik de opdracht [tsm licenses deactivate](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) om uw Tableau Server\-productcode te deactiveren. U kunt uw virtuele machine nu afsluiten en verwijderen.