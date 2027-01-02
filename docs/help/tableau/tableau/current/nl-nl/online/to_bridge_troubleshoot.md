---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e0c3dc508d6a2de3aef40f1dd951658e31ed6cae5782aabf135496d6f20792c
title: Problemen met Bridge oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_troubleshoot.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 283c1ec02363cd04a5c733aca03f0306f2027b3f9561808a8d85f1f2141e908a
description: Troubleshoot common Tableau Bridge issues.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met privénetwerken oplossen

Voor verschillende onderdelen van de Tableau Bridge-workflow is coördinatie vereist met Tableau Desktop en Tableau Cloud. Afhankelijk van de taak die u probeert uit te voeren, de onderliggende data waarmee u werkt, de verbinding van de databron (live of extract) en de symptomen die u ziet, kan het voor sommige stappen in de oplossing van een probleem nodig zijn dat u in een of beide van deze respectieve producten werkt, naast in de client zelf.

De problemen en de stappen om deze op te lossen, zijn mogelijk van toepassing op eigenaren van databronnen of sitebeheerders.

## Veelvoorkomende problemen na een upgrade begrijpen

Nadat u een upgrade naar Bridge hebt uitgevoerd, merkt u mogelijk enkele wijzigingen in uw Bridge-specifieke workflows.

**Kan geen vernieuwingen van 15 of 30 minuten configureren**

Bridge-vernieuwingsplanningen worden elke 60 minuten uitgevoerd. U kunt echter meerdere vernieuwingsplanningen voor dezelfde databron hebben. Als u ervoor wilt zorgen dat er vaker wordt vernieuwd, moet u vier vernieuwingsplanningen voor dezelfde databron instellen. Laat vervolgens alle vier de planningen in stappen van 15 minuten beginnen en herhaal dit elk uur. Dit resulteert in vernieuwingen die elke 15 minuten beginnen.

**Opmerking:** bij gebruik van verouderde Bridge-planningen moet de eigenaar van de databron dezelfde gebruiker zijn die is aangemeld bij de client die is aangewezen om de databron te vernieuwen. Afhankelijk van de manier waarop clientbeheer in uw organisatie is geregeld, moet uw sitebeheerder mogelijk eigenaar van uw databron worden.

**Kan de knop 'Dit extract vernieuwen op' of 'Selecteer waar vernieuwingen moeten worden uitgevoerd' niet vinden**

Vanaf Bridge 2020.2 zijn Bridge-planningen beter geïntegreerd in Tableau Cloud\-planningen en kunnen ze direct op dezelfde site worden geopend en ingesteld als Tableau Cloud\-planningen. Zie [Een vernieuwingsschema instellen voor een privénetwerk](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm) voor meer informatie over Bridge-planningen.

**Kan de optie Nu uitvoeren niet vinden**

De optie **Nu uitvoeren** in Tableau Cloud is niet beschikbaar op individuele databronpagina's voor databronnen die verouderde Bridge-planningen gebruiken. In de meeste gevallen kan een handmatige vernieuwing van een databron die gebruikmaakt van een verouderde Bridge-planning alleen worden uitgevoerd vanaf de client waaraan de databron is gekoppeld.

**Databronnen die relaties gebruiken, kunnen niet worden vernieuwd**

Bridge 2019.4 (of eerder) biedt geen ondersteuning voor databronnen die zijn gemaakt met [Relaties](https://help.tableau.com/current/pro/desktop/nl-nl/whatsnew_desktop.htm#https://help.tableau.com/current/pro/desktop/nl-nl/whatsnew_desktop.htm#relate_data) in Tableau 2020.2 (of later). Om de data in uw privénetwerk actueel te houden, moet u ervoor zorgen dat u de nieuwste versie van de client gebruikt. Zie de pagina [Downloads](https://www.tableau.nl/support/releases/bridge) om de nieuwste client te krijgen.

**Sommige databronnen worden niet vermeld of ontbreken op de client**

Databronnen die gebruikmaken van Bridge-vernieuwingsplanningen of waarvan de planningen zijn gemigreerd naar Bridge-vernieuwingsplanningen, zijn niet zichtbaar vanaf de client. Als sitebeheerder kunt u databronnen via de pagina Taken met Bridge-vernieuwingsplanningen monitoren. Zie [Bridge-vernieuwingsjobs](https://help.tableau.com/current/online/nl-nl/server_backgrounder_job_management.htm#bridge) voor meer informatie.

Databronnen die gebruikmaken van live query's en verouderde Bridge-planningen (waaronder planningen die zijn gemaakt met Bridge 2020.1 en eerder) worden nog steeds weergegeven in de client.

## Bridge zoeken

Als u de Bridge-client of de optie om Bridge te gebruiken niet kunt vinden, probeer dan een of meer van de onderstaande suggesties.

**Kan het Bridge-installatieprogramma niet vinden**

Ga naar de pagina [Downloads](https://www.tableau.nl/support/releases/bridge) op de Tableau-website en klik op de downloadknop om de client te downloaden. Zie het onderwerp [Bridge installeren](https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm) in de Tableau Cloud Help voor meer informatie over het Bridge-installatieprogramma en het installatieproces.

**Kan Bridge niet vinden op mijn computer**

Nadat u de client op uw computer hebt geïnstalleerd, kunt u een van de volgende taken uitvoeren om de client te openen:

- Dubbelklik op de snelkoppeling Bridge (![Een blauw en wit logo met een gestileerd kruissymbool, dat het snelkoppelingspictogram van Tableau Bridge voorstelt.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_shortcut.png)) op uw bureaublad.
- Klik op het bureaublad in het systeemvak van Windows op het pictogram Bridge (![Een wit plusteken met een zwarte omtrek.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_tray.png)).
- Zoek met behulp van Windows Verkenner naar **Tableau Bridge** om de client te vinden.
- Als Tableau Desktop op dezelfde computer als de client is geïnstalleerd, opent u Tableau Desktop en selecteert u Server > Tableau Bridge-client starten.
    
    **Opmerking:** met deze taak wordt de juiste client geopend als u Tableau Desktop 2018.2 en hoger gebruikt. Als u Tableau Desktop 2018.1 en eerder gebruikt, wordt met de optie Tableau Bridge-client starten een oudere versie van de client geopend.

**Kan Bridge niet vinden in het publicatiedialoogvenster**

De reden dat u Bridge mogelijk niet ziet in het publicatiedialoogvenster, hangt af van wat u naar Tableau Cloud publiceert: een databron of een werkmap.

Als u een databron publiceert: 

- De databron is bestandgebaseerd. Daarom wordt de optie om Bridge te gebruiken pas weergegeven _nadat_ u de databron succesvol naar Tableau Cloud hebt gepubliceerd.
    
    Nadat u de databron succesvol hebt gepubliceerd, ziet u het dialoogvenster Publiceren voltooid. Hierin kunt u vernieuwingen voor uw op bestanden gebaseerde databron plannen met behulp van Bridge terwijl u zich in Tableau Cloud bevindt. Voor meer informatie over het plannen van vernieuwingen met Bridge terwijl u zich in Tableau Cloud bevindt, verwijzen wij u naar [Een vernieuwingsschema instellen voor een privénetwerk](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm).
- De databron maakt verbinding met data die Tableau Cloud rechtstreeks kan bereiken.
    
    Als Tableau Cloud de data rechtstreeks kan bereiken, hoeft u Bridge niet te gebruiken om de data actueel te houden. Voor een lijst met connectors waarmee Tableau direct toegang tot de data kan krijgen, verwijzen wij u naar [Liveverbindingen toestaan met data die worden gehost op een cloudplatform](https://help.tableau.com/current/online/nl-nl/to_connect_live_sql.htm#connectors).
- De databron maakt verbinding met data die niet door Bridge worden ondersteund.
    
    Voor een lijst met connectors die Bridge kan ondersteunen, verwijzen wij u naar [Verbindingstypen](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm#connectors).

## Installatieproblemen oplossen

**Op macOS of Linux**

Bridge wordt niet ondersteund op het macOS-besturingssysteem. Om Bridge te kunnen gebruiken, moet u een Windows- of Linux-computer hebben. Zie [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm#reqs) voor meer informatie.

**Lokale beheerder op de computer**

Het Windows-gebruikersaccount waarmee u bent aangemeld, moet lid zijn van de lokale beheerdersgroep. Zie [Voordat u Bridge installeert](https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm#before) voor meer informatie over minimale installatievereisten. Zie [Over de Bridge-client](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm#client-requirements) voor meer informatie over systeemvereisten.

## Problemen met aanmelden oplossen

**Werken met meerdere Tableau Cloud\-sites of Bridge is aangemeld bij de verkeerde site**

Zorg ervoor dat u de juiste gebruikersnaam en het juiste wachtwoord invoert voor de Tableau Cloud\-site waarmee de client verbonden is. Als u vermoedt dat er een onjuiste gebruikersnaam en wachtwoord voor een site zijn opgeslagen of dat de client is aangemeld bij de verkeerde site, gebruik dan de optie Koppeling verwijderen op de client om de koppeling met de site te verwijderen en het wachtwoord te wissen.

## Oorzaken identificeren van problemen met geplande vernieuwingen

Er zijn verschillende symptomen die kunnen aangeven dat geplande vernieuwingen niet naar verwachting verlopen. Symptomen kunnen onder meer zijn:

- Als sitebeheerder of eigenaar van de databron ziet u een waarschuwing op Tableau Cloud dat een geplande vernieuwing niet kon worden voltooid.
- Als sitebeheerder of eigenaar van de databron ontvangt u een e-mailmelding van Tableau met de melding dat het vernieuwen van de Bridge niet kon worden voltooid.
- Als eigenaar van een databron ontvangt u een e-mailmelding van Tableau met de mededeling dat een Bridge-vernieuwing niet volgens planning kon worden gestart omdat de Bridge-client niet actief is.
- U ziet een melding op de client naast de databron waarvan de vernieuwing niet kon worden voltooid.
- Verouderde data in de weergave.

Als een van de bovenstaande symptomen op uw situatie van toepassing is, volg dan de onderstaande procedure. Als de procedure uw probleem niet oplost, probeer dan een of meer van de taken onder de procedure om de oorzaak van het vernieuwingsprobleem te achterhalen.

1. Open de client, klik op de databron en klik vervolgens op Details om de foutmelding te bekijken.
2. Als het foutbericht niet voldoende informatie geeft om het vernieuwingsprobleem op te lossen, ga dan naar de [Tableau Knowledge Base](https://www.tableau.com/nl-nl/support/knowledgebase) en zoek naar het vernieuwingsprobleem.

**Belangrijk:** als u de foutmelding 'Er is een probleem opgetreden en de data-engine kan niet goed worden gestart' ziet en u clientversie 2018.2-2018.3 gebruikt, raadt Tableau ten zeerste aan dat u een upgrade uitvoert naar versie 2019.1 of hoger. Zie het artikel [Fout: Er was een probleem en de data engine kon niet goed worden gestart](https://kb.tableau.nl/articles/Issue/error-there-was-problem-and-the-data-engine-could-not-start-properly-when-refreshing-data-in-tableau-bridge) in de Tableau Knowledge Base voor meer informatie.

Als de Tableau Knowledge Base uw specifieke probleem niet oplost, probeer dan een of meer van de volgende taken:

- **Valideer verificatiedata op de client:** als voor een databron verificatie is vereist, zorg er dan voor dat de juiste databasereferenties door de client worden gebruikt, zelfs als de databasereferenties al in Tableau Cloud zijn opgenomen. Zie [Databasereferenties insluiten of bijwerken](https://help.tableau.com/current/online/nl-nl/to_sync_client_settings.htm#embed-credentials) voor informatie over het insluiten van databasereferenties op de client.
- **Upgrade de client:** voer een upgrade uit naar de nieuwste versie van de client. U kunt de nieuwste versie van de client downloaden op de pagina [Downloads](https://www.tableau.nl/support/releases/bridge) op de Tableau-website. Zie [Bridge installeren](https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm) voor meer informatie over het installeren ervan.  
    **Opmerking:** vanwege een probleem waardoor Bridge 2018.2-2018.3 geen extractvernieuwingen kan uitvoeren, raadt Tableau ten zeerste aan om een upgrade uit te voeren naar Bridge 2019.1 of hoger.
- **Zorg ervoor dat de client het volgende uitvoert:** meld u aan op de computer waarop de client is geïnstalleerd en controleer of de client actief is. Nadat u hebt gecontroleerd of de client actief is, kunt u de databron handmatig vernieuwen of wachten tot de volgende geplande vernieuwing.

- **Controleer of de op bestanden gebaseerde databron het UNC-pad gebruikt:** als u met een op bestanden gebaseerde databron werkt en gebruikmaakt van verouderde Bridge-planningen, moet u ervoor zorgen dat de client naar het UNC-pad verwijst. Zie [Het bestandspad van een databron wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_client_settings.htm#file-path) voor meer informatie.
- **Controleer of aan de vereisten voor de toepassingsmodus of servicemodus is voldaan:** als de client is ingesteld om te worden uitgevoerd in de Toepassingsmodus, moet u zijn aangemeld op de computer waarop de client wordt uitgevoerd, zodat de geplande vernieuwingen kunnen worden voltooid. Als uw client is ingesteld om te worden uitgevoerd in de Servicemodus, hoeft u niet aangemeld te zijn op de computer waarop de client wordt uitgevoerd. Het apparaat moet echter wel aan staan.
- **Controleer of alle verbindingen in de databron door Bridge worden ondersteund:**
    
    Als u een databron met meerdere verbindingen (dat wil zeggen een databron die gebruikmaakt van een databron met meerdere verbindingen) vernieuwt, moet u ervoor zorgen dat alle verbindingen in de databron door Bridge worden ondersteund. Als een of meer verbindingen niet worden ondersteund, kan Bridge de databron niet vernieuwen tot de niet-ondersteunde verbinding is verwijderd. Zie [Verbindingstypen](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm#connectors) voor een lijst met ondersteunde connectors. Als u een verbinding met een databron wilt verwijderen, moet u de databron bewerken in Tableau Desktop. Zie [Een gepubliceerde databron bewerken](https://kb.tableau.nl/articles/HowTo/edit-a-published-data-source) in de Tableau Knowledge Base voor meer informatie.
- **Vernieuw de databron handmatig:** door de databron handmatig te vernieuwen, kunt u bepalen of het probleem wordt veroorzaakt door de client of door een ander onderdeel van de Bridge-workflow, zoals publiceren vanuit Tableau Desktop of de databron zelf.
    
    - **Vanaf de client** - Om te bepalen of het probleem beperkt is tot de specifieke geplande vernieuwing of tot alle geplande vernieuwingen die door de client worden beheerd, moet u een handmatige vernieuwing van de gepubliceerde databron vanaf de client uitvoeren.
        
        1. Open de client.
        2. Beweeg de muis over de databron waarvan de geplande vernieuwing niet werkt en klik op het pictogram Nu uitvoeren (![Het pictogram Nu uitvoeren.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_runnow.png)) om handmatig een vernieuwing te starten.
        
        Als de handmatige vernieuwing succesvol is, beschikt u over een tijdelijke oplossing voor het vernieuwingsprobleem. Als het vernieuwen niet lukt, controleer dan de fout in de client om het probleem op te lossen.
    - **Vanaf Tableau Desktop** - Om te bepalen of het probleem bij de client ligt of bij de gepubliceerde databron, kunt u de databron handmatig vernieuwen vanaf Tableau Desktop.
        
        1. Open Tableau Desktop.
        2. Klik in het deelvenster Verbinding op Tableau Server en maak verbinding met de gepubliceerde databron die niet wordt vernieuwd.
        3. Selecteer de databron in het menu Data en selecteer vervolgens Tableau Data Server > Vernieuwen van bron.
        
        Als het vernieuwen van de bron succesvol is, beschikt u over een tijdelijke oplossing voor het vernieuwingsprobleem. Als het vernieuwen niet lukt en dezelfde fout oplevert die in de client wordt weergegeven, neem dan contact op met [Technische ondersteuning van Tableau](https://www.tableau.com/nl-nl/support/case) op de website van Tableau.
    - **Maak vanuit Tableau Desktop een lokale kopie van de databron** - Om vast te stellen of het probleem niet ligt bij het publicatieproces of bij Tableau Cloud in het algemeen, moet u eerst een lokale kopie maken en vervolgens de gepubliceerde databron handmatig vernieuwen.
        
        1. Open Tableau Desktop.
        2. Klik in het deelvenster Verbinding op Tableau Server en maak verbinding met de gepubliceerde databron die niet wordt vernieuwd.
        3. Selecteer de databron in het menu Data en selecteer vervolgens Lokale kopie maken.
        4. Selecteer de lokale kopie van de databron in het menu Data en selecteer vervolgens Vernieuwen.
        
        Als het vernieuwen van een lokale kopie van de databron succesvol is, hebt u een tijdelijke oplossing voor het vernieuwingsprobleem. Het probleem ligt waarschijnlijk bij het publicatieproces.
- **Vernieuw de databron met behulp van het opdrachtregelprogramma Tableau Extract:** het vernieuwen van de databron met behulp van het opdrachtregelprogramma Tableau Extract is een andere manier om na te gaan of het probleem specifiek is voor de client, voor de databron of voor een ander deel van de Bridge-workflow. Deze methode kan ook een automatische of tijdelijke manier bieden om het extract te vernieuwen. Zie [Extractvernieuwingstaken automatiseren via de opdrachtregel](https://help.tableau.com/current/online/nl-nl/to_refresh_extract_commandline.htm) voor meer informatie over het instellen en gebruiken van het opdrachtregelprogramma Tableau Extract.
    
    Als vernieuwen via het opdrachtregelprogramma lukt, hebt u een tijdelijke oplossing voor het vernieuwingsprobleem. Als vernieuwen niet lukt, neem dan contact op met [Technische ondersteuning van Tableau](https://www.tableau.com/nl-nl/support/case) op de website van Tableau.
- **Geplande vernieuwingen lijken buiten de planning te worden uitgevoerd:**
    
    Na de upgrade van Tableau Cloud naar 2019.2 kan het voorkomen dat een eigenaar van een databron meerdere e-mailmeldingen ontvangt wanneer een geplande vernieuwing niet kan worden gestart omdat de client niet actief is. Omdat een eigenaar van een databron maximaal vijf opeenvolgende e-mailmeldingen per dag kan ontvangen voor maximaal tien databronnen waarvan deze eigenaar is, kan het lijken of de geplande vernieuwingen buiten de geplande tijden worden uitgevoerd. Als eigenaar van een databron ontvangt u de meldingen mogelijk om de volgende redenen:
    
    - **De computer waarop de client wordt uitgevoerd, staat niet aan.** Om meldingen in dit scenario te stoppen, moet u ervoor zorgen dat de computer waarop de client is geïnstalleerd, aan staat en dat de client zelf actief is voordat de volgende geplande vernieuwing plaatsvindt. Als de bron van de extractdata niet regelmatig hoeft te worden vernieuwd, kunt u overwegen om de planning te verwijderen en de extractdata handmatig te vernieuwen vanaf de client wanneer dat nodig is. Zie [Het actueel houden van data via Bridge stoppen](https://help.tableau.com/current/online/nl-nl/to_sync_signout_unlink.htm#remove-schedule) voor meer informatie over het verwijderen van een planning.
    - **Extractdatabronnen blijven gekoppeld aan een client die niet meer wordt gebruikt.** Om meldingen in dit scenario te stoppen, kunt u als sitebeheerder de client van de site verwijderen. Zie [Het actueel houden van data via Bridge stoppen](https://help.tableau.com/current/online/nl-nl/to_sync_signout_unlink.htm#remove-client) voor meer informatie.  
        Als u geen sitebeheerder bent, houd dan rekening met het volgende:
        - Als de extractdatabron niet vernieuwd hoeft te worden, kunt u de databron van de client verwijderen. Zie [Het actueel houden van data via Bridge stoppen](https://help.tableau.com/current/online/nl-nl/to_sync_signout_unlink.htm#remove-ds) voor meer informatie.
        - Als de extractdatabron moet worden vernieuwd, ook al gebeurt dat niet vaak, kunt u de client die aan die extractdatabron is gekoppeld (en de bijbehorende planning) wijzigen. Zie [De Bridge client-instellingen wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm#change-computer) voor meer informatie.

**Vernieuwingen reageren niet meer voor databronnen die JDBC-gebaseerde verbindingen gebruiken**

**Opmerking:** Bridge biedt beperkte ondersteuning voor databronnen die JDBC-stuurprogramma's gebruiken om verbinding te maken met niet-ondersteunde databases. Zie [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm#limited) voor meer informatie.

Vernieuwingen voor extractdatabronnen waarvan de verbindingen afhankelijk zijn van JDBC-gebaseerde stuurprogramma's, kunnen mislukken als gevolg van time-outfouten. Ook kunnen de vernieuwingen zelf stoppen met reageren of vastlopen vanwege CPU- of RAM-pieken. In de meeste gevallen doen deze vernieuwingsproblemen zich voor wanneer er meerdere gelijktijdige vernieuwingen van databronnen plaatsvinden die gebruikmaken van JDBC-verbindingen en die worden afgehandeld door een client op een computer die niet over voldoende hardware beschikt om de resource-intensieve JDBC-verbindingen te ondersteunen. Om dit soort problemen op te lossen, hebben we de volgende suggesties voor u:

- **Als u een sitebeheerder bent die de clients in uw organisatie beheert**, controleer dan de logboekbestanden, _jprotocolserver\_<process\_id>_ en _stdout\_jprotocolserver\_<process\_id>_, in de map Logboeken in de map Mijn Tableau Bridge-opslagplaats. Overweeg vervolgens de volgende opties:
    
    - Verminder het aantal gelijktijdige vernieuwingen dat door de client is toegestaan. Zie [De Bridge client-instellingen wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm#poolcapacity) voor meer informatie.
    - Overweeg om het aantal CPU-cores en RAM op de computer waarop de Bridge-client wordt uitgevoerd, te vergroten om de resource-intensieve JDBC-gebaseerde verbindingen beter te kunnen verwerken.
- **Als u de eigenaar van de databron bent**, werk de databronnen dan bij, zodat deze een ingebouwde Tableau-connector gebruiken. Zie [Ondersteunde connectors](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm) in de Help van Tableau voor meer informatie.

**Problemen met vernieuwen na het wijzigen van het netwerktype in Privénetwerk**

Nadat u het netwerktype hebt bijgewerkt dat aan een databron is gekoppeld, van Tableau Cloud in Privénetwerk of van Privénetwerk in Tableau Cloud, moeten bestaande planningen die aan de databron zijn gekoppeld, opnieuw worden gemaakt. Zie [Over het wisselen van netwerktype](https://help.tableau.com/current/online/nl-nl/to_bridge_vpc.htm#vpc_type_change) voor meer informatie.

**Vernieuwingsproblemen wanneer een gepubliceerde databron meerdere dataverbindingen heeft**

Nadat u een op bestanden gebaseerde online databron naar Tableau Cloud hebt gepubliceerd, kan het vernieuwen van het extract mislukken als de gepubliceerde databron meerdere dataverbindingen heeft. Tableau Cloud maakt standaard gebruik van Bridge wanneer een gepubliceerde databron meerdere dataverbindingen heeft. U kunt het verbindingstype van extractvernieuwingen voor Bridge-vernieuwingsplanningen bewerken, zodat Tableau Cloud wordt gebruikt in plaats van Bridge. Zie [Het verbindingstype van een vernieuwing wijzigen om Tableau Cloud te gebruiken](https://help.tableau.com/current/online/nl-nl/to_sync_signout_unlink.htm#use_cloud) voor meer informatie.

**Problemen met het vernieuwen van op bestanden gebaseerde data die op een Mac vanaf Tableau Desktop zijn gepubliceerd**

Bij gebruik van 1) Tableau Desktop op een Mac, 2) het publiceren van een op bestanden gebaseerde databron vanaf een Windows-netwerkbestandsshare en 3) het vervolgens configureren van een Bridge-planning, zullen de vernieuwingen mislukken. Als deze op bestanden gebaseerde databron een bedrijfskritische bron is voor uw organisatie, kunt u overwegen om in plaats daarvan een verouderde Bridge-planning te configureren. Zie [Een verouderde Bridge-planning instellen](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm#Set) voor meer informatie.

## Oorzaken identificeren voor problemen met livequery's

Problemen met live query's worden meestal veroorzaakt doordat de optie niet is ingeschakeld of doordat Bridge het databrontype niet ondersteunt.

**Livequery's met lange looptijden of time-outs**

Als livequery's onverwacht lang duren of de time-outlimiet van 15 minuten bereiken, vergelijk dan de `Duration`\-statistiek met de `ProcessingTime`\-statistiek in de `LiveQueryMetrics`\-logboekbestanden. De time-outlimiet van 15 minuten die Tableau Cloud hanteert, geldt per aanvraag en omvat ook alle tijd die de query in de wachtrij van de Bridge-client heeft gewacht voordat de verwerking begon. Als `Duration` aanzienlijk hoger is dan `ProcessingTime`, staan query's geruime tijd in de wachtrij op de client vanwege limieten voor gelijktijdigheid.

**Query blijft na een time-out actief in de database**

Als een livequery de limiet van 15 minuten bereikt, ziet de gebruiker een time-outfout. Tableau Cloud stopt met wachten op resultaten, maar annuleert de query op de privédatabase niet. De query blijft actief en gebruikt Bridge-capaciteit totdat deze is voltooid, en Tableau Cloud verwerpt de late reactie.

**Client geeft af en toe Niet verbonden weer tijdens de overdracht van grote resultaten**

Een Bridge-client kan in Tableau Cloud af en toe de status **Verbinding verbroken** weergeven bij het terugsturen van uitzonderlijk grote sets met queryresultaten naar de cloud. Wanneer een client zware payloads overdraagt, kan verzadiging van de netwerkbandbreedte of de socket de periodieke heartbeat-ping van de client naar Tableau Cloud tijdelijk vertragen, waardoor Cloud deze weergeeft als **Verbinding verbroken**. Zodra de overdracht is voltooid, keert de status terug naar **Verbonden**. Als dit vaak gebeurt, kunt u overwegen query's te optimaliseren om een kleiner aantal rijen te retourneren of extra clients aan de pool toe te voegen om de querybelasting te verdelen. Zie [Pools beheren](https://help.tableau.com/current/online/nl-nl/to_bridge_manage.htm) voor meer informatie over het instellen van pools.

**Er worden geen live databronnen in de client vermeld**

Er moeten enkele dingen gebeuren voordat er live databronnen in de client worden weergegeven. Eerst moet de sitebeheerder pooling voor de site inschakelen. Als tweede moet de beheerder van de site minimaal één client aan de pool toevoegen. En tot slot moet de databron met een liveverbinding worden gepubliceerd. Aan alle drie de vereisten moet worden voldaan om live databronnen in de client te kunnen zien.

**De optie om te publiceren met een liveverbinding of de optie 'Verbinding met livedatabron behouden' ontbreekt tijdens het publiceren**

De optie om Bridge te gebruiken ter ondersteuning van live query's voor een privénetwerkdatabron moet door de sitebeheerder van uw Tableau Cloud worden ingeschakeld via pooling. Als deze optie niet beschikbaar is tijdens het publiceren, kunt u contact opnemen met uw sitebeheerder om de optie te laten inschakelen. Als u zelf sitebeheerder bent, verwijzen wij u naar [Pooling-activiteiten configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm).

U wordt gevraagd naar databasereferenties

Als voor de databron verificatie door de database is vereist, moeten de referenties op het moment van publicatie in de databron worden ingesloten. Als de referenties niet in de databron werden ingesloten toen de databron werd gepubliceerd, kunnen de referenties aan de gepubliceerde databron worden toegevoegd op Tableau Cloud.

1. Meld u aan bij Tableau Cloud en navigeer naar de databron.
2. Schakel op de pagina Databron op het tabblad Verbindingen het selectievakje naast de verbinding in.
3. Klik in het menu Acties op Verbindingen bewerken.
4. Selecteer Ingesloten wachtwoord in verbinding en voer de benodigde databasereferenties in.
    
    ![Een venster waarin de gebruiker een dataverbinding kan wijzigen.](/tableau/current/nl-nl/online/nl-nl/Img/to_datasource_live_embedcredentials.png)

**U werkt met een op bestanden gebaseerde of statistische op bestanden gebaseerde databron**

Bridge ondersteunt geen databronnen met liveverbindingen naar op bestanden gebaseerde en statistische bestandsgebaseerde databronnen. Om de data voor dit soort databronnen actueel te houden, kunt u in plaats daarvan extracten publiceren en een vernieuwingsschema voor elke databron instellen. Zie [Verbindingstypen](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm#connectors) voor een lijst met connectors die Bridge ondersteunt. Zie [Een vernieuwingsschema instellen voor een privénetwerk](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm) voor meer informatie over het instellen van een vernieuwingsschema.

**Databron wordt niet als 'live' weergegeven in de client:**

Als de databron niet als 'live' wordt weergegeven in de client, is de databron waarschijnlijk als extract gepubliceerd. Volg de onderstaande stappen om te controleren of de databron als extract is gepubliceerd.

1. Meld u aan bij Tableau Cloud en navigeer naar de databron.
2. Controleer op de pagina met de databron of de databron een tabblad genaamd 'Extractvernieuwingen' of een extractpictogram heeft (![Het pictogram Extractie.](/tableau/current/nl-nl/online/nl-nl/Img/to_ds_extract.png)). Als voor de databron het tabblad wordt weergegeven, is deze als extract gepubliceerd.
    
    ![Een inventarispagina voor een data-extract met het bijbehorende vernieuwingsschema.](/tableau/current/nl-nl/online/nl-nl/Img/to_datasource_extract.png)

Om het probleem op te lossen, publiceert u de databron opnieuw vanaf Tableau Desktop en zorgt u ervoor dat u de optie Verbinding met livedatabron behouden selecteert. Met deze optie zorgt u ervoor dat Bridge een actieve verbinding met uw data houdt.

![Een dialoogvenster voor het publiceren van een databron naar Tableau Online met de optie om live verbinding te maken of een extract te maken.](/tableau/current/nl-nl/online/nl-nl/Img/to_publish_bridge_live.png)

**Client voert de toepassingsmodus uit**

Als u Bridge 2018.2 en hoger gebruikt, worden live query's ondersteund in zowel de toepassingsmodus als de servicemodus nadat de sitebeheerder pooling heeft ingeschakeld. Als de client echter de toepassingsmodus gebruikt, moet u zijn aangemeld om de data actueel te houden.

Als u Bridge 2018.1 en eerder gebruikt, kan Bridge geen live query's in de toepassingsmodus ondersteunen, zelfs niet als live query's door de sitebeheerder zijn ingeschakeld. De client moet in de servicemodus worden uitgevoerd om live query's te ondersteunen.

Zie [Toepassingsmodus versus servicemodus](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm#mode) voor meer informatie over het uitvoeren van de client in de toepassingsmodus of servicemodus.

## Andere veelvoorkomende problemen begrijpen

**Vertraging tot de lijst met databronnen in de client is gevuld**

Er is een korte vertraging, meestal enkele seconden, bij het vullen van de lijst met databronnen op de client. Dit is gedrag dat u mag verwachten. De client maakt verbinding met Tableau Cloud om de lijst met databronnen op te halen voordat die informatie kan worden weergegeven.

**'Geen gekoppelde data gevonden' op de client**

Als de client een groene indicator en de status 'Verbonden' weergeeft, maar ook 'Geen gekoppelde data gevonden', lees dan de onderstaande suggesties op basis van het type databron dat u verwacht te zien.

Als u verwacht dat er een databron wordt geëxtraheerd die gebruikmaakt van een verouderde Bridge-planning op de client, probeer dan het volgende:

- Controleer of de planning voor het vernieuwen van extracten aan de juiste client is toegewezen. Zie [De Bridge client-instellingen wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm#add-computer) voor meer informatie.

Als u verwacht een databron met een liveverbinding te zien of een extractdatabron die gebruikmaakt van Bridge-vernieuwingsplanningen, probeer dan een of meer van de volgende oplossingen:

- Controleer of de databron is gepubliceerd met een liveverbinding.
    
    1. Meld u aan bij Tableau Cloud en navigeer naar de databron.
    2. Controleer op de pagina met de databron of de databron een tabblad genaamd 'Extractvernieuwingen' of een extractpictogram heeft (![Het pictogram Extractie.](/tableau/current/nl-nl/online/nl-nl/Img/to_ds_extract.png)). Als voor de databron het tabblad wordt weergegeven, is deze als extract gepubliceerd.
        
        ![Een inventarispagina voor een data-extract met het bijbehorende vernieuwingsschema.](/tableau/current/nl-nl/online/nl-nl/Img/to_datasource_extract.png)
- Zorg ervoor dat er minimaal één client deel uitmaakt van de pool, zodat databronnen live met elkaar verbonden kunnen worden. Neem hiervoor contact op met uw sitebeheerder. Als u zelf sitebeheerder bent, controleer dan of u pooling voor de site en de client hebt ingeschakeld. Zie [Pooling-activiteiten configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#set-up-bridge-client) voor meer informatie.

**Rode indicator en de status 'Niet verbonden' op de client**

Als de client een rode indicator en de status 'Niet verbonden' weergeeft, probeer dan de volgende taken in de aangegeven volgorde:

1. Klik in het clientmenu op Repareren.
2. Als u met stap 1 het probleem niet oplost, selecteer dan in het vervolgkeuzemenu Modus de optie Toepassing en wacht een paar seconden. Schakel terug naar Service en wacht nog een paar seconden.
3. Als met stap 2 het probleem niet is opgelost, start de computer dan opnieuw op. Controleer of er geen geplande vernieuwingen worden uitgevoerd.

In sommige gevallen wordt op de client een rode indicator en de status 'Niet verbonden' weergegeven als de client op een computer wordt uitgevoerd die 'vergrendeld' is. Dit betekent dat de client beperkt is tot het maken van verbindingen met een minimum aantal domeinen. Zie [Doorstuurproxyfiltering](https://help.tableau.com/current/online/nl-nl/to_bridge_security.htm#domain_filtering) voor een lijst met de minimale reeks domeinen waarmee de client verbinding moet maken om te kunnen werken.

**Ontbrekende abonnementenmails**

Door datavernieuwing geïnitieerde [abonnementen](https://help.tableau.com/current/online/nl-nl/subscribe_user.htm) worden niet ondersteund voor weergaven en werkmappen die afhankelijk zijn van Bridge om data actueel te houden. Dit betekent dat u geen abonnementenmails ontvangt als het volgende waar is: 1) er zijn abonnementen zijn geconfigureerd voor Bij vernieuwing van data en 2) de weergaven of werkmappen waarop u zich abonneert, vertrouwen op extractdatabronnen die worden vernieuwd met behulp van Bridge. Om abonnementen in dit scenario te gebruiken, kunt u overwegen om uw abonnementen zodanig te configureren dat deze in plaats daarvan worden gebruikt Volgens geselecteerde planning. Zie [Problemen met abonnementen oplossen](https://help.tableau.com/current/online/nl-nl/subscribe_trouble.htm#cant-set-subscription-frequency-to-when-data-refreshes) voor meer informatie.

**De knop 'Verbinding testen' ondersteunt geen Bridge-verbindingen**

Verbinding testen biedt alleen ondersteuning voor databronnen die verbinding maken met Tableau Cloud. In plaats van uw verbinding met deze knop te testen, kunt u ook handmatig de verbinding vernieuwen om de verbinding te testen. Zie [Een vernieuwingstaak handmatig starten](https://help.tableau.com/current/online/nl-nl/to_refresh_extract_manual.htm) voor meer informatie over het uitvoeren van een handmatige vernieuwing.

**Dezelfde computer komt meerdere keren voor in een pool (computernaam eindigt op \_1)**

Er wordt meer dan één Bridge-client op dezelfde computer uitgevoerd onder verschillende Windows-gebruikersaccounts. Er wordt slechts één client per computer ondersteund. Houd één client actief in de **servicemodus**. Meld u in de andere Windows-gebruikersprofielen af bij Bridge en sluit de client af. Zie [Uw Bridge-implementatie plannen](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm) voor de vereiste voor één client.

## Veelvoorkomende fouten begrijpen

Tijdens het gebruik van Bridge kunt u een van de volgende fouten tegenkomen.

_"Er is een fout opgetreden tijdens de communicatie met Tableau Server: Tableau Bridge heeft geen client geconfigureerd voor uw site om liveverbindingen af te handelen."_ of _"Kan geen verbinding maken met de database"_

Deze fout kan optreden wanneer u verbinding maakt met een gepubliceerde databron waarvan de nieuwheid van de data via Bridge wordt geregeld. Om deze fouten op te lossen, kunt u de volgende taken in de aangegeven volgorde uitvoeren.

- Zorg ervoor dat de client aan de pool wordt toegevoegd. Neem hiervoor contact op met uw sitebeheerder. Als u sitebeheerder bent, controleer dan of u pooling voor de site en ten minste één client hebt ingeschakeld. Zie [Pooling-activiteiten configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#set-up-bridge-client) voor meer informatie.
- Zorg ervoor dat voor de client een groene indicator en de status 'Verbonden' wordt weergegeven. Zie [Rode indicator en de status 'Niet verbonden' op de client](#disconnected) als de status rood of 'Niet verbonden' is.

_"Voor deze databron is een juist bestandspad vereist"_ of _"Kan de databron niet vernieuwen vanwege een niet-ondersteunde bewerking"_

Als u werkt met een databron op basis van een bestand of een statistisch bestand (dat gebruikmaakt van verouderde Bridge-planningen), ziet u deze foutmelding mogelijk omdat het pad waarnaar de client verwijst, het toegewezen stationspad is in plaats van het UNC-pad. Om dit probleem op te lossen, moet u het pad naar de bestandslocatie op de client bijwerken. Zie [Het bestandspad van een databron wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_client_settings.htm#file-path) voor meer informatie.

Terwijl het uitvoeren van een vernieuwing op Tableau Cloud, ziet u mogelijk de volgende foutmelding:

**"Fout: in wachtrij plaatsen van _n_ taken mislukt"**

Deze fout kan optreden als u ervoor hebt gekozen om de optie Nu uitvoeren op meerdere databronnen te gebruiken en er één of meer databronnen verbinding met bestandsdata maken. De optie Nu uitvoeren kan alleen worden gebruikt voor databronnen die gebruikmaken van Bridge-vernieuwingsplanningen.

### Virtuele verbindingen

Wanneer u een virtuele verbinding probeert te maken, kan een van de volgende fouten optreden: 

- **ONGELDIG\_ARGUMENT**:
    
    "_ONGELDIG\_ARGUMENT: Kan de weergave niet weergeven vanwege instellingen van de Tableau Cloud\-site die van invloed zijn op de databron die door deze weergave wordt gebruikt. Neem contact op met uw sitebeheerder om ten minste één Tableau Bridge-client te verbinden met de site."_
    
    Deze fout kan optreden wanneer er geen Bridge 2021.4-clients in een pool zijn om taken voor het vernieuwen van data uit te voeren voor virtuele verbindingen die verbinding maken met data in een privénetwerk. U kunt deze fout oplossen door contact op te nemen met uw sitebeheerder en ervoor te zorgen dat er versie 2021.4-clients actief zijn en verbonden zijn, en dat de pool is toegewezen aan het domein waar zich de onderliggende data bevinden.
- **ONBEKEND**:
    
    "_ONBEKEND: Onbekende verbindingsfout met de database opgetreden. Het onderstaande foutbericht bevat aanvullende informatie, maar misschien moet u de databasebeheerder vragen om de databaselogboekbestanden te controleren."_
    
    Deze fout kan optreden wanneer het domein waar de onderliggende data van de virtuele verbinding zich bevinden, niet aan een specifieke Bridge-pool is toegewezen. U kunt deze fout oplossen door contact op te nemen met uw sitebeheerder en ervoor te zorgen dat het domein waar zich de onderliggende data bevinden, wordt toegewezen aan een Bridge-pool en dat er ten minste één Bridge 2021.4-client actief is, een verbonden status heeft en is toegewezen aan een pool.

## Logboekbestanden voorbereiden en verzenden naar de technische ondersteuning van Tableau

Als u met de stappen voor probleemoplossing in dit artikel het probleem dat u met Bridge ondervindt niet kunt isoleren of oplossen, kunt u contact opnemen met Tableau om hulp te vragen. Voordat u contact opneemt met Tableau voor hulp, kunt u de onderstaande stappen volgen om de benodigde logboekbestanden van de Bridge-client te verzamelen en te verzenden. Deze bestanden heeft Tableau nodig om het probleem te diagnosticeren en op te lossen.

### Schone logboekbestanden voorbereiden

**Op Windows-client:**

1. Sluit de client op de computer:
    
    - Als uw client de toepassingsmodus gebruikt, selecteert u in het clientmenu de optie Afsluiten.
    - Als uw client de servicemodus gebruikt, wijzigt u de client naar de toepassingsmodus en selecteert u vervolgens in het clientmenu Afsluiten.
2. Ga naar en open de map **Mijn Tableau Bridge-opslagplaats**.
    
    De standaardlocatie van de map Mijn Tableau Bridge-opslagplaats is C:\\Users\\jsmith\\Documents\\My Tableau Bridge Repository.
3. Wijzig de naam van de map **Logboeken** op de locatie Mijn Tableau-opslagplaats. Bijvoorbeeld in Logboeken\_archief. Door de naam van deze map te wijzigen, maakt de client een nieuwe map met de naam 'Logboeken'.
4. Open de opdrachtprompt als beheerder.
5. Ga naar de map bin van Tableau Bridge. Bijvoorbeeld: C:\\Program Files\\Tableau\\Tableau Bridge\\bin.
6. Voer de volgende opdracht uit: `TabBridgeClient.exe -DLogLevel=Debug`
    
    **Opmerking:** de bovenstaande opdracht is hoofdlettergevoelig. Als u de opdracht niet precies zo typt als deze staat weergegeven, wordt het probleem niet in de logboekbestanden vastgelegd met de mate van details die nodig is om het probleem te diagnosticeren.
    
    Na deze stap wordt de client automatisch geopend.

**Op Linux-clients (containers):**

1. Open een shell-terminalsessie als de root-beheerdergebruiker en stel de omgevingsvariabele voor het logboek in:  
    `export TAB_ENV_LOGLEVEL=debug`
    
    Deze opdracht is hoofdlettergevoelig.
2. Start de Bridge-toepassingsservice.

  
export TAB\_ENV\_LOGLEVEL=debug  

### Het probleem reproduceren

Nadat u de client hebt voorbereid om nieuwe logboekbestanden te maken, moet u het probleem dat u met Bridge ondervindt proberen te reproduceren. Door het probleem te reproduceren, kunnen in de nieuwe logboekbestanden specifieke details over het probleem worden vastgelegd. Deze data zijn essentieel voor Tableau om het probleem te kunnen isoleren, diagnosticeren en oplossen.

### Logboekbestand verzenden

1. Nadat het probleem zich heeft voorgedaan, klikt u met de rechtermuisknop op het Bridge-pictogram in het systeemvak van Windows en selecteert u Afsluiten om Bridge te stoppen. Met deze stap worden alle fouten in het logboekbestand vastgelegd.
2. Ga met behulp van Windows Verkenner naar de map **Mijn Tableau Bridge-opslagplaats** en open deze map.
3. Klik met de rechtermuisknop op de map **Logboeken** en selecteer **Verzenden naar** > **Gecomprimeerde (gezipte) map**.
4. Neem contact op met [Technische ondersteuning van Tableau](https://www.tableau.com/nl-nl/support/case) op de website van Tableau.
    
    **Opmerking:** als het .zip-bestand dat u in stap 2 maakt groter is dan 5 MB, raadpleeg dan [Grote bestanden verzenden](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=nl-nl) in de Tableau Knowledge Base.
5. Zoek Bridge en start Bridge. Als de client eerder in de servicemodus werd uitgevoerd, zorg er dan voor dat Service is geselecteerd op de client.

## Problemen met het draining-proces oplossen

### De draining-bewerking wordt niet uitgevoerd

- **Configuratie controleren**: controleer of `enableDraining` actief is in het configuratiebestand dat door het actieve proces wordt gebruikt.
- **Stopmethode verifiëren**: zorg ervoor dat de container correct is gestopt (`docker stop`, `podman stop` en podverwijdering) in plaats van geforceerd beëindigd (`docker kill`, `kill -9` of dat er een respijtperiode is van 0).
- **Respijtperiode controleren**: controleer of de respijtperiode van de orchestrator lang genoeg was om het draining-proces te laten beginnen.

### Vernieuwingen mislukken tijdens het afsluiten van de container

- **Time-out van orchestrator verlengen**: zorg ervoor dat de respijtperiode van uw containerruntime (`--time` of `terminationGracePeriodSeconds`) is ingesteld op een hogere waarde dan `drainingTimeOutInSeconds`.
- **Logboeken inspecteren op time-outbegrenzingen**: controleer de logboeken om te bevestigen dat de effectieve duur van de time-out overeenkomt met de door u geconfigureerde waarde.
- **Specifieke taakfouten bekijken**: controleer de logboeken voor taakuitvoering in Tableau Cloud om te bepalen of de fout het gevolg was van een voortijdige `SIGKILL` of een externe vernieuwingsfout.