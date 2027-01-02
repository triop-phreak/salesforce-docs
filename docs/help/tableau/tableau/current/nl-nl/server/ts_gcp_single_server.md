---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a29b9318fa32f474f475701138f9c319a96e3424dc612a53147f3f3fde674dcf
title: Zelf één Tableau Server implementeren op het Google Cloud-platform
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_gcp_single_server.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_gcp_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 120b949be2bd4cc311dc53c49606f9613b4fc22cbc60f5812dbab3c726da99e4
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zelf één Tableau Server implementeren op het Google Cloud-platform

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server installeren en uitvoeren op een virtuele machine (VM) van Google Compute Engine (GCE). Voer de volgende taken uit om Tableau Server op een VM van Google Compute Engine te installeren en configureren.

## Stap 1: een VM van Google Compute Engine instellen

Maak een virtuele machine (VM) van Google Compute Engine waar u Tableau Server op installeert.

1. Meld u aan bij de [Google Cloud Platform Console](https://console.cloud.google.com/) (https://console.cloud.google.com/).
2. Als u dit nog niet hebt gedaan, maakt u een nieuw project aan en stelt u de facturering in. Zie [Projecten maken en beheren](https://cloud.google.com/resource-manager/docs/creating-managing-projects) (in het Engels) op de Google-website voor meer informatie.
3. Op het Google Cloud Platform-dashboard klikt u in het navigatiedeelvenster onder **Compute** op **Compute Engine**.
4. In het dialoogvenster **Compute Engine VM instances** klikt u op **Create**.
5. Op de pagina **Create an instance** geeft u de volgende instantie-eigenschappen op:
    
    1. **Name:** voer een naam in voor uw virtuele machine (VM).
    2. **Zone:** om de latentie te verlagen, kiest u de zone die het dichtst bij uw databron en gebruikers ligt.
    3. **Machine type:** selecteer een VM die voldoet aan de [systeemvereisten](https://help.tableau.com/current/server/nl-nl/ts_gcp_virtual_machine_selection.htm) voor Tableau Server. Selecteer bijvoorbeeld het machinetype **n1-standard-16**, klik op **Customize** en verhoog vervolgens het geheugen naar **64 GB**.
    4. **Container:** als dit is geselecteerd, wist u het selectievakje **Deploy a container image to this VM instance** (standaard aan).
    5. **Boot disk:** klik op **Change** en selecteer vervolgens **Windows Server 2016 Datacenter** met een permanente schijf van 128 GB SSD, en klik vervolgens op **Select**.
    6. **Identity and API access:** gebruik de standaardinstelling.
    7. **Firewall:** selecteer **Allow HTTP traffic** en **Allow HTTPS traffic**.
6. Wanneer u klaar bent met de instellingen, controleert u uw selecties en klikt u vervolgens op **Create**.

## Stap 2: verbinding maken met uw VM van Google Compute Engine

Nadat u uw virtuele machine (VM) van Google Compute Engine (GCE) hebt gemaakt, moet u er verbinding mee maken en deze voorbereiden op de installatie van Tableau Server.

1. In de **Compute Engine**\-console klikt u op **VM instances**.
2. Selecteer uw instantie in de lijst met VM-instanties.
3. In de kolom **Connect** klikt u op het pop-upmenu **RDP** en klikt u vervolgens op **Set Windows password**.
4. In het dialoogvenster **Set new Windows password** geeft u in het veld **Username** een gebruikersnaam op (of laat u de standaardnaam staan). Bewaar de gebruikersnaam op een veilige plaats.
5. Klik op **Set** om een wachtwoord te genereren. Het kan enkele seconden duren voordat het dialoogvenster **New Windows password** verschijnt. Bewaar het wachtwoord op een veilige plaats.
    
    **Belangrijk:** Dit is uw enige kans om het wachtwoord te kopiëren.
6. Op de pagina **VM instances** klikt u in de kolom **Connect** op het pop-upmenu **RDP** en selecteert u vervolgens **Download the RDP file**. Sla het .rdp-bestand op uw computer op.
7. Maak verbinding met uw virtuele machine via het .rdp-bestand dat u hebt opgeslagen. Geef de gebruikersnaam en het wachtwoord op die u hierboven hebt gegenereerd voor de VM van Google Compute Engine. (Als u al bent aangemeld bij een Windows-netwerk, zoals het netwerk van uw organisatie, kiest u **Other User** en voert u uw referenties in in de vakjes.)
    
    U ziet een of meer berichten met de melding dat de externe verbinding niet kan worden geïdentificeerd. Dat is normaal.
    
    **Opmerking:** Het RDP-bestand verwijst naar de instantie met behulp van een extern IP-adres. Standaard is dit een tijdelijk IP-adres, dat kan worden vernieuwd wanneer u de server stopt of opnieuw opstart. In dat geval hebt u een nieuw instantie van het RDP-bestand nodig. Voor langduriger gebruik biedt GCP statische IP-adressen tegen een meerprijs.
    
    Met Extern bureaublad wordt u aangemeld bij de VM van Google Compute Engine.

Zie [Verbinding maken met instanties](https://cloud.google.com/compute/docs/instanties/connecting-to-instantie) (in het Engels) op de website van Google voor meer informatie over hoe u verbinding kunt maken met VM's van Google Compute Engine.

## Stap 3: Tableau Server installeren op uw VM van Google Compute Engine

Het installeren van Tableau Server op een virtuele machine (VM) van Google Compute Engine (GCE) is vergelijkbaar met de installatie op een andere server.

**Opmerkingen:**

- U kunt lokale verificatie of Active Directory (AD)-verificatie alleen selecteren tijdens de eerste installatie. AD is alleen vereist voor configuraties met meerdere werknemers. Zie [Active Directory instellen op Google Compute Engine](https://cloud.google.com/compute/docs/tutorials/setup-active-directory) (in het Engels) op de website van Google voor meer informatie.
- De Uitvoeren als-gebruiker moet een lokale gebruiker op de serverinstantie zijn.

1. Kopieer het installatieprogramma van Tableau Server naar uw virtuele machine door een van de volgende handelingen uit te voeren:
    
    - **Download meteen het installatieprogramma**. Terwijl u bent ingelogd op de VM, opent u een browser, bladert u naar de [Downloadpagina van Tableau Server](http://www.tableau.com/nl-nl/products/server/download), en downloadt u de versie van Tableau Server die geschikt is voor uw besturingssysteem.
        
        **Opmerking:** De standaard verbeterde beveiligingsconfiguratie op Windows Server bepaalt dat Internet Explorer altijd op Hoog staat ingesteld voor de internetzone. Dit kan voor die zone niet worden gewijzigd. Wanneer u met Internet Explorer naar openbare sites surft, moet u deze sites toevoegen aan de lijst met vertrouwde sites.
    - **Kopieer het installatieprogramma naar de VM**. Als u al een instantie van het Tableau Server\-installatieprogramma op uw computer hebt geïnstalleerd, kopieert u het naar de virtuele machine. Maak een map op de virtuele machine waar u het installatieprogramma wilt plaatsen. Upload vanaf uw computer het Tableau Server\-installatiebestand (bijvoorbeeld tableau-server-2020-2-3.x86\_64.rpm) naar de VM. Zie [Bestanden overbrengen naar instanties](https://cloud.google.com/compute/docs/instances/transfer-files) (in het Engels) op de website van Google voor meer informatie over het kopiëren van bestanden naar een VM van Google Compute Engine.
2. Voer het Tableau Server\-installatieprogramma uit op de VM om het serverinstallatieproces te starten. Het installatieproces verloopt hetzelfde als op elke andere server. Zie [Tableau Server installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_config_top.htm) voor meer informatie.

## Stap 4: toegang tot Tableau Server via een externe browser

Zorg ervoor dat alleen geautoriseerde gebruikers toegang hebben tot de virtuele machine (VM) van Google Compute Platform waarop u Tableau Server hebt geïnstalleerd.

1. In de Google Compute Platform-console klikt u onder **Compute** op **Compute Engine** en klikt u vervolgens op **VM instances**. Zoek het externe IP-adres dat aan de virtuele machine is gekoppeld.
2. Open een browser op een andere computer (niet op de virtuele machine).
3. Typ in de browser het externe IP-adres van de Tableau Server die u op de virtuele machine hebt geïnstalleerd. Bijvoorbeeld `http://13.64.47.61`.
    
    **Opmerking:** Het externe IP-adres is een tijdelijk adres. Het wordt vrijgegeven wanneer u de instantie stopt en er wordt een nieuw extern IP-adres toegewezen bij het opnieuw opstarten. Als u uw instantie stopt, moet u mogelijk het nieuwe externe IP-adres ophalen om via uw browser toegang te krijgen tot de server. GCP biedt permanente statische IP-adressen. Deze keer wordt de URL correct omgezet en bereikt u de aanmeldpagina voor uw Tableau Server-instantie.
4. Meld u aan met de referenties van de beheerder die u aan het einde van het installatieproces hebt aangemaakt. Wanneer u bent aangemeld, ziet u de Tableau Server-inhoudspagina.

Bekijk hoe u een [identiteitenarchief](https://help.tableau.com/current/server-linux/nl-nl/plan_identity_store.htm) configureert voor meer informatie over het beheren van de toegang tot uw Tableau Server.

## Stap 5: data publiceren naar Tableau Server op uw VM van Google Compute Engine

Nadat u Tableau Server op een virtuele machine (VM) van Google Compute Engine (GCE) hebt ingesteld, kunnen geautoriseerde gebruikers in uw organisatie werkmappen en databronnen naar de server publiceren. Het proces verloopt op dezelfde manier als wanneer Tableau Server op locatie wordt geïnstalleerd, behalve dat gebruikers zich moeten aanmelden bij de server die op de VM draait.

Voordat u gebruikers toestaat om te publiceren, moet u ervoor zorgen dat elke gebruiker is aangemaakt met de siterol Uitgever in Tableau Server en dat de gebruikers Uitgever-machtigingen hebben. Zie [Gebruikers toevoegen aan Tableau Server](https://help.tableau.com/current/server/nl-nl/users_add.htm) voor meer informatie.

Om werkmappen en databronnen te publiceren naar Tableau Server, moeten gebruikers zich bij de server aanmelden met behulp van het IP-adres van de cloudserver en de referenties die aan hen zijn toegewezen. Zie [Werkmappen publiceren naar een Tableau Server](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm) voor meer informatie.

## Stap 6: Tableau Server-licenties beheren

U hoeft uw Tableau Server-licentie niet te beheren als u uw virtuele machine (VM) van Google Compute Engine (GCE) stopzet via de Google Cloud Platform-console of vanuit de VM zelf. Als u [een VM van Google Compute Engine](https://cloud.google.com/compute/docs/instanties/stopping-or-deleting-an-instantie) (in het Engels) met een permanente SSD-schijf stopzet met behulp van de GCP Compute Engine-console, dan [worden er geen kosten in rekening gebracht voor de VM](https://cloud.google.com/compute/docs/instanties/stopping-or-deleting-an-instantie) (in het Engels), maar er worden nog wel kosten in rekening gebracht voor de resources die aan de VM zijn gekoppeld.

Wanneer u een VM verwijdert, worden alle bijbehorende resources, inclusief externe opslag, vrijgegeven. U kunt uw VM verwijderen wanneer u deze niet meer nodig hebt. Deactiveer uw Tableau Server\-licentie voordat u uw VM afsluit en verwijdert.

Doe het volgende voordat u uw VM verwijdert:

1. Meld u aan bij uw VM.
2. Maak een back-up van Tableau Server en kopieer vervolgens het `.tsbak`\-bestand naar een andere locatie, zoals [Google Cloud Storage](https://cloud.google.com/compute/docs/instances/transfer-files), die toegankelijk zal zijn nadat de virtuele machine niet meer beschikbaar is. Zie [Een volledige back-up maken van Tableau Server en Tableau Server herstellen](https://help.tableau.com/current/server/nl-nl/backup_restore.htm) voor meer informatie.
3. Gebruik de opdracht [tsm licenses deactivate](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) om uw Tableau Server\-productcode te deactiveren. U kunt uw virtuele machine nu afsluiten en verwijderen.