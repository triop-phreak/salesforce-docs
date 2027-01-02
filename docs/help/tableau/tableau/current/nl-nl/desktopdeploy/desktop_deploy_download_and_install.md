---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c7516a9fadd58394153eef3fec57a1c8e4a7da8d72007e44f668e6347fa855e
title: Installeren via de gebruikersinterface
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_download_and_install.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download_and_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5319de30368af5221c4c4653b5e059b991d3215d021cd3691ef8b846a151cf7c
description: Install Tableau Desktop, Prep Builder, or Public Edition from the user interface.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Installeren via de gebruikersinterface

In de artikelen in deze sectie wordt beschreven hoe u Tableau Desktop of Tableau Prep Builder installeert via de gebruikersinterface. Ook opgenomen zijn instructies voor het installeren van Tableau Desktop Public Edition, waarvoor geen activering vereist is.

Voor informatie over het activeren van uw product:

- Zie [Installeren via de opdrachtregel](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm) voor installatie vanaf de opdrachtregel.
- Zie [Registreren en activeren via de gebruikersinterface](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_activate_license.htm) vanaf de gebruikersinterface

**Opmerking**: als u een upgrade uitvoert, raadpleegt u [Tableau Desktop en Tableau Prep Builder upgraden](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_upgrade.htm) voor informatie over het voorbereiden van een upgrade.

Tijdens de installatie configureert Tableau de standaardinstellingen voor uw weergavetaal en opslagplaatslocatie. Als u deze instellingen wilt wijzigen, kunt u dit doen nadat de installatie is voltooid. Tableau schakelt ook standaard bepaalde functies voor u in, zoals gebruiksrapportage of geautomatiseerde productupdates (alleen Tableau Desktop). Zie [Installatie-instellingen wijzigen na de installatie](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm) voor informatie over het uitschakelen van deze functies en meer.

## Voordat u begint

- **Installatieprogramma's**: zie [Waar is het installatieprogramma?](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download.htm) voor informatie over waar u de installatieprogramma's voor Tableau Desktop, Tableau Desktop Public Edition, Tableau Prep Builder en Tableau Reader kunt vinden en downloaden.
- **Compatibiliteit met Server**: De releases van Tableau-producten vinden niet altijd op hetzelfde moment plaats. Controleer vóór het installeren van een nieuwe versie van Tableau Desktop of deze compatibel is met Tableau Server. Zie [Compatibiliteitsproblemen vinden en oplossen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_compatibility.htm).
- **Tableau Desktop en Prep op dezelfde computer installeren**: Tableau Prep Builder is ontworpen voor gebruik met Tableau Desktop. Het wordt aanbevolen dat u Tableau Prep Builder op dezelfde computer installeert als Tableau Desktop.
- **Tableau Prep Builder niet op dezelfde computer installeren waarop Tableau Server draait**: Tableau Server Resource Manager (SRM) kan geen onderscheid maken tussen het Tableau Server-protocolserverproces en het Tableau Prep Builder-protocolserverproces. Als de computerbronnen uitgeput zijn, kan SRM het protocolserverproces van Tableau Prep Builder beëindigen. Dit proces beschikt niet over een herstelmechanisme.
- **Vereisten voor Windows-installatieprogramma**: als u een implementatietool gebruikt waarvoor het Windows-installatieprogramma nodig is (`.msi`\-bestand) om Tableau Desktop om Tableau Prep Builder te installeren, volgt u de instructies in [Het Windows (MSI)-installatieprogramma extraheren en uitvoeren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm#msi) om het `.msi`\-bestand te extraheren uit het `.exe`\-bestand van het Tableau-installatieprogramma.

## Tableau Desktop installeren

1. Log als beheerder in op de computer waarop u Tableau Desktop installeert.
2. Afhankelijk van uw besturingssysteem voert u een van de volgende handelingen uit:
    
    - **Voor Windows**: Voer het installatieprogramma uit en volg de prompts.
    - **Voor Mac**: Open het schijfafbeeldingsbestand (.DMG) en dubbelklik op het installatieprogrammapakket (.PKG) om de installatie te starten.
    
    Stuurprogramma's voor vele databronnen worden niet automatisch geïnstalleerd wanneer u Tableau Desktop installeert. Zie [Databasestuurprogramma's](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_intro.htm#Data_source_drivers) voor meer informatie.
3. Voer de volgende stappen uit voor uw besturingssysteem om gebruiksrapportage in of uit te schakelen.
    
    Met deze optie kunnen we gebruikspatroondata verzamelen om het product te verbeteren. Zie [Gebruiksrapportage uitschakelen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm#usage) voor meer informatie over deze optie en het uitschakelen van deze optie na de installatie. Zie [Tableau-productgebruiksdata](https://www.tableau.com/nl-nl/product-usage-data) voor meer informatie over het type data dat we verzamelen.
    
    **Windows**
    
    - Selecteer het selectievakje Geen data verzenden over productgebruik om u af te melden voor het verstrekken van gebruiksdata.
    
    **Mac**
    
    - Klik in de stap Installatietype linksonder in de installatiewizard op Aanpassen. Selecteer het selectievakje Geen data verzenden over productgebruik om u af te melden voor het verzenden van gebruiksdata.
4. (Optioneel) Om in Windows de installatie aan te passen, klikt u in het welkomstscherm Installeren op Aanpassen en wijzigt u een van de volgende opties:
    
    **Windows**
    
    ![Een installatievenster van Tableau 2023.2 met aangepaste installatieopties.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_install_win_23_2.png)
    
    - Installatielocatie: Geef een andere locatie op voor de installatie van Tableau Desktop.
        
        **Belangrijk**: Als u een aangepaste directory opgeeft voor de installatielocatie en van plan bent toekomstige releases op dezelfde locatie te installeren, moet u een versiespecifieke submap opgeven waarin u de installatie wilt uitvoeren. Anders moet u eerst de vorige versie verwijderen. Installatie van meerdere versies naast elkaar in dezelfde subdirectory wordt niet ondersteund.
    - **Een snelkoppeling op het bureaublad maken**: Wis het selectievakje als u niet automatisch een snelkoppeling op het bureaublad wilt maken voor Tableau.
    - **Een snelkoppeling in het startmenu maken**: Wis het selectievakje als u niet automatisch een snelkoppeling aan het startmenu wilt toevoegen voor Tableau.
    - Controleren op Tableau-productupdates: Wis het selectievakje als u de productupdatefunctie wilt uitschakelen. Deze functie controleert op onderhoudsupdates en installeert deze automatisch. Als u deze optie bij de installatie uitschakelt, wordt ook de menuoptie voor gebruikers uitgeschakeld. Zie [Productupdates beheren voor Tableau Desktop](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_updates_admin.htm) voor meer informatie over de productupdatefunctie.
    
    **Mac**
    
    ![Aangepaste installatiepakketopties voor Tableau Deskop voor Mac.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_install_mac23_2.png)
    
    - Een snelkoppeling op het bureaublad maken: Selecteer het selectievakje om automatisch een snelkoppeling op het bureaublad te maken voor Tableau Prep Builder.
    - Geen data verzenden over productgebruik: selecteer het selectievakje om u af te melden voor het verzenden van productgebruiksdata.
    - Uitbreidingen inschakelen: Wis het selectievakje om u af te melden voor dashboarduitbreidingen om de dashboardfunctionaliteit uit te breiden met behulp van webtoepassingen die zijn gemaakt door Tableau en externe ontwikkelaars.
    - Uitbreidingen met netwerkfunctionaliteit inschakelen: Wis het selectievakje om u af te melden voor dashboarduitbreidingen met netwerkfunctionaliteit. Dashboarduitbreidingen met netwerkfunctionaliteit zijn uitbreidingen die worden uitgevoerd op webservers die zich binnen of buiten uw lokale netwerk kunnen bevinden.
    
    **Opmerking**: alleen het PostgreSQL-stuurprogramma wordt automatisch geïnstalleerd. Als u andere databasestuurprogramma's nodig hebt, kunt u deze installeren vanaf de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers). Zie [Databasestuurprogramma's](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_intro.htm#Data_source_drivers) voor meer informatie.
5. Klik op Installeren om de installatie te starten. Zie [Problemen met uw Tableau Desktop- of Tableau Prep Builder-installatie oplossen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_troubleshoot.htm) als u moeilijkheden ondervindt.
6. Als u in Windows-omgevingen ervoor hebt gekozen een snelkoppeling aan het startmenu of bureaublad toe te voegen, kunt u het product starten vanuit het startmenu of bureaublad. Om het product vanuit het uitvoerbare bestand te starten, gaat u naar de installatiedirectory (standaard: `C:\Program Files\Tableau\Tableau <_version_>\bin`) en selecteert u `tableau.exe`.

## Tableau Prep Builder installeren

1. Log als beheerder in op de computer waarop u Tableau Prep Builder installeert.
2. Afhankelijk van uw besturingssysteem voert u een van de volgende handelingen uit:
    
    - **Voor Windows**: Voer het installatieprogramma uit en volg de prompts.
    - **Voor Mac**: Open het schijfafbeeldingsbestand (.DMG) en dubbelklik vervolgens op het installatieprogrammapakket (.PKG) om de installatie te starten.
3. Accepteer de licentieovereenkomst wanneer u hierom wordt gevraagd om door te gaan met de installatie.
4. Voer de volgende stappen uit voor uw besturingssysteem om gebruiksrapportage in of uit te schakelen.
    
    Met deze optie kunnen we gebruikspatroondata verzamelen om het product te verbeteren. Zie [Gebruiksrapportage uitschakelen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm#usage) voor meer informatie over deze optie en het uitschakelen van deze optie na de installatie. Zie [Tableau-productgebruiksdata](https://www.tableau.com/nl-nl/product-usage-data) voor meer informatie over het type data dat we verzamelen.
    
    **Windows**
    
    - Selecteer het selectievakje Geen data verzenden over productgebruik om u af te melden voor het verstrekken van gebruiksdata.
    
    **Mac**
    
    - Klik in de stap Installatietype linksonder in de installatiewizard op Aanpassen. Selecteer het selectievakje Geen data verzenden over productgebruik om u af te melden voor het verzenden van gebruiksdata.
5. (Optioneel) Om de installatie aan te passen, gaat u naar het welkomstscherm Installeren voor Windows of de stap Installatietype voor de Mac, klikt u op Aanpassen en wijzigt u een van de volgende opties:
    
    **Windows**
    
    ![Een Tableau Prep Builder-installatievenster met opties voor het aanpassen van de installatie.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_install_prep_mac_23_2.png)
    
    - Installatielocatie: Geef een andere locatie op om Tableau Prep Builder te installeren.
    - Een snelkoppeling op het bureaublad maken: Wis het selectievakje als u niet automatisch een snelkoppeling op het bureaublad wilt maken voor Tableau Prep Builder.
    - Een snelkoppeling in het startmenu maken: Wis het selectievakje als u niet automatisch een snelkoppeling aan het startmenu wilt toevoegen voor Tableau Prep Builder.
    - Foutrapportage inschakelen: Als Tableau Prep Builder een probleem heeft en onverwachts wordt afgesloten, worden crashdumpbestanden en -logboeken gegenereerd en geplaatst in uw bestanden in Mijn Tableau Prep Builder-opslagplaats > Logboeken en Mijn Tableau Prep Builder-opslagplaats > Logboeken > Crashdumps.
        
        Wis dit selectievakje als u deze optie tijdens de installatie wilt uitschakelen. Zie [Foutrapportage uitschakelen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm#error_off) om deze optie na de installatie uit te schakelen.
    - > [!IMPORTANT]
        > 
        > **Belangrijk:**Tableau Prep Builder Is alleen beschikbaar in 64-bit-stuurprogramma's. Als u al 32-bit-stuurprogramma's hebt geïnstalleerd, moet u de 64-bit-versie van die stuurprogramma's installeren om verbinding te maken met uw data in Tableau Prep Builder.
    
    **Mac**
    
    ![Aangepaste installatiepakketopties voor Tableau Prep Builder voor Mac.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_install_prep_23_2.png)
    
    - Een snelkoppeling op het bureaublad maken: Selecteer het selectievakje om automatisch een snelkoppeling op het bureaublad te maken voor Tableau Prep Builder.
    - Geen data verzenden over productgebruik: selecteer het selectievakje om u af te melden voor het verzenden van productgebruiksdata.
    - Herstel na een crash inschakelen: wis het selectievakje om bestandsherstel uit te schakelen. In geval van een crash worden flowbestanden niet automatisch opgeslagen. Zie [Bestandsherstel uitschakelen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm#autosave_off) voor meer informatie over het beheren van deze optie na het installeren.
6. Klik op Installeren om de productinstallatie te starten.
7. Als u in Windows-omgevingen ervoor hebt gekozen een snelkoppeling aan het startmenu of bureaublad toe te voegen, kunt u het product starten vanuit het startmenu of bureaublad. Om het product vanuit het uitvoerbare bestand te starten, gaat u naar de installatiedirectory (standaardmap: `C:\Program Files\Tableau\Tableau Prep Builder<_version_`\> en selecteert u `Tableau Prep Builder.exe`.

## Tableau Desktop Public Edition installeren

1. Log als beheerder in op de computer waarop u Tableau Desktop Public Edition installeert.
2. Afhankelijk van uw besturingssysteem voert u een van de volgende handelingen uit:
    
    - **Voor Windows**: Voer het installatieprogramma uit en volg de prompts.
    - **Voor Mac**: Open het schijfafbeeldingsbestand (.DMG) en dubbelklik vervolgens op het installatieprogrammapakket (.PKG) om de installatie te starten.
3. Controleer op het welkomstscherm of het product de Tableau Desktop Public Edition is en accepteer de licentieovereenkomst om door te gaan met de installatie.
    
    ![Het installatievenster voor Tableau Desktop Public Edition vraagt u akkoord te gaan met de licentievoorwaarden.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_install_pub.png)
4. Voer de volgende stappen uit voor uw besturingssysteem om gebruiksrapportage in of uit te schakelen.
    
    Met deze optie kunnen we gebruikspatroondata verzamelen om het product te verbeteren. Zie [Gebruiksrapportage uitschakelen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm#usage) voor meer informatie over deze optie en het uitschakelen van deze optie na de installatie. Zie [Tableau-productgebruiksdata](https://www.tableau.com/nl-nl/product-usage-data) voor meer informatie over het type data dat we verzamelen.
    
    **Windows**
    
    - Selecteer het selectievakje Geen data verzenden over productgebruik om u af te melden voor het verstrekken van gebruiksdata.
    
    **Mac**
    
    - Klik in de stap Installatietype linksonder in de installatiewizard op Aanpassen. Selecteer het selectievakje Geen data verzenden over productgebruik om u af te melden voor het verzenden van gebruiksdata.
5. (Optioneel) Om de installatie aan te passen, gaat u naar het welkomstscherm Installeren voor Windows of de stap Installatietype voor de Mac, klikt u op Aanpassen en wijzigt u een van de volgende opties:
    
    **Windows**
    
    ![Het installatievenster van Tableau Public 2023.2 met de installatieopties.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_install_pub_cust.png)
    
    - Installatielocatie: Geef een andere locatie op om Tableau Prep Builder te installeren.
    - Een snelkoppeling op het bureaublad maken: Wis het selectievakje als u niet automatisch een snelkoppeling op het bureaublad wilt maken voor Tableau Desktop Public Edition.
    - Een snelkoppeling in het startmenu maken: Wis het selectievakje als u niet automatisch een snelkoppeling in het startmenu wilt maken voor Tableau Desktop Public Edition.
    - Controleren op Tableau-productupdates: Wis het selectievakje als u de productupdatefunctie wilt uitschakelen. Deze functie controleert op onderhoudsupdates en installeert deze automatisch. Als u deze optie bij de installatie uitschakelt, wordt ook de menuoptie voor gebruikers uitgeschakeld.
    
    **Mac**
    
    ![Een Tableau Public-installatiescherm met installatieopties.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_install_pub_mac_23_2.png)
    
    - Een snelkoppeling op het bureaublad maken: Selecteer het selectievakje om automatisch een snelkoppeling op het bureaublad te maken voor Tableau Prep Builder.
    - Geen data verzenden over productgebruik: selecteer het selectievakje om u af te melden voor het verzenden van productgebruiksdata.
6. Klik op Installeren om de productinstallatie te starten.

## Andere artikelen in deze sectie