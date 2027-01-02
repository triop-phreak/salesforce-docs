---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd4ea92156d5dd9701f9f0089454733fc4db93bf4fcd436f33c7d178e5ee929f
title: Vernieuwingen in Tableau Cloud plannen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/schedule_add.md
canonical_url: https://help.tableau.com/current/online/nl-nl/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b28316b9a6a80a23a3d41599d1e6066c75feb1d7d86b402d1a33f7b85d957d4a
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Vernieuwingen in Tableau Cloud plannen

U kunt vernieuwingstaken rechtstreeks in Tableau Cloud plannen voor extracten van in de cloud gehoste data.Te denken valt aan extracten van de volgende soorten data:

- Salesforce.com of Google Analytics.
- Google BigQuery of Amazon Redshift als u geen live verbinding wilt gebruiken.Voor on-premises Redshift moet u Tableau Bridge gebruiken.
- Op SQL gebaseerde of andere data die worden gehost op cloudplatforms, zoals Amazon RDS, Microsoft Azure of Google Cloud Platform, als u geen live verbinding wilt gebruiken of als een live verbinding niet wordt ondersteund voor die databron.
    
    Zie [Liveverbindingen toestaan met data die worden gehost op een cloudplatform](https://help.tableau.com/current/online/nl-nl/to_connect_live_sql.htm) voor een lijst met ondersteunde databronnen.

Planningen zijn ook beschikbaar bij het maken van extractvernieuwingen met Tableau Bridge.Zie [Een vernieuwingsschema instellen voor een privénetwerk](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm) voor meer informatie.

**Opmerkingen:**

- Zie [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm) voor informatie over het vernieuwen van extracten van Microsoft Excel, SQL Server of andere data die Tableau Cloud niet rechtstreeks kan bereiken.
- Uw Tableau Cloud-site heeft de capaciteit om aan alle analysebehoeften van uw gebruikers te voldoen.De capaciteit van een site bestaat uit opslagcapaciteit, en taken die op de site moeten worden uitgevoerd bestaan uit extracten.Zie [Tableau Cloud-capaciteit](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm) voor meer informatie.

## Een vernieuwingsschema maken

Belangrijk!

- De optie **Nu uitvoeren** is niet langer beschikbaar in het dialoogvenster **Een extract vernieuwen**.De optie **Nu uitvoeren** staat nu vermeld in het vervolgkeuzemenu **Acties**.
- U kunt taken niet zodanig configureren dat ze achter elkaar worden uitgevoerd.In plaats daarvan kunt u ervoor kiezen om de starttijd voor het vernieuwen van de extracten te spreiden, zodat de taken wel één voor één worden uitgevoerd.
- Als u uw bestaande taken migreert naar aangepaste planningen, houd er dan rekening mee dat deze taken tegelijk worden uitgevoerd, tenzij u de starttijden voor deze taken wijzigt. Dit is mogelijk niet wenselijk.
- Als u meer dan één extractvernieuwing plant voor dezelfde werkmap of gepubliceerde databron, worden de taken achter elkaar uitgevoerd, waarbij de ene taak wacht tot de vorige is voltooid.

1. Wanneer u bent aangemeld bij Tableau Cloud, selecteert u Verkennen in het linkernavigatiedeelvenster en selecteert u vervolgens, afhankelijk van het type inhoud dat u wilt vernieuwen, Alle werkmappen of Alle databronnen in het vervolgkeuzemenu.
2. Schakel het selectievakje in voor de werkmap of databron die u wilt vernieuwen en selecteer vervolgens **Acties > Extracten vernieuwen**.
3. Selecteer in het dialoogvenster Extracten vernieuwen de optie Een vernieuwing inplannen en voer de volgende stappen uit:
    
    ![Een formulier om datavernieuwing in te stellen, met opties om de frequentie, tijd en dag te configureren.](/tableau/current/nl-nl/online/nl-nl/Img/online-custom-extract-refresh-dialog.png)
    
    - **Type vernieuwing:** selecteer het type vernieuwing dat u wilt.Standaard wordt een volledige vernieuwing uitgevoerd.Incrementele vernieuwing is alleen beschikbaar als u dit in Tableau Desktop of Webauthoring in Tableau Cloud hebt geconfigureerd voordat u het extract publiceerde.Als u een of meerdere werkmappen of databronnen selecteert die zijn ingesteld om volledige vernieuwingen uit te voeren, is de optie om incrementele vernieuwing te selecteren uitgeschakeld.Zie [Extracten vernieuwen in Tableau Help](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm) voor meer informatie.
    - **Frequentie voor vernieuwingen:** stel de frequentie in waarmee de extractvernieuwingen moeten worden uitgevoerd.U kunt de frequentie instellen op elk uur, elke dag, elke week of elke maand.De tijd- en dagintervallen zijn afhankelijk van de herhalingsfrequentie die u selecteert, zoals hieronder beschreven:
        
        - **Per uur**: de beschikbare frequentie is elk uur van een specifieke tijd tot een specifieke tijd.Dit betekent dat de taak elk uur gedurende de opgegeven tijd wordt uitgevoerd.
        - **Dagelijks**: de beschikbare frequenties zijn elke twee, vier, zes, acht of twaalf uur, of slechts één keer per dag.U kunt naast de begin- en eindtijd ook één of meerdere dagen van de week kiezen.Dit betekent dat u een taak op alle of bepaalde dagen van de week kunt uitvoeren, met specifieke tussenpozen van een uur of eenmaal per dag.
        - **Wekelijks**: de beschikbare frequentie is één dag van de week op een specifiek tijdstip.Dit betekent dat u de taak op een bepaalde dag van de week, eenmaal per week op een bepaald tijdstip kunt uitvoeren.
        - **Maandelijks**: u kunt dit op twee manieren instellen:
            
            1. U kunt **Dag** selecteren als frequentie-interval, waarna u specifieke datums van de maand kunt selecteren.U kunt bijvoorbeeld selecteren dat de taak op de 2e, 15e en 28e van elke maand om 14:45 uur wordt uitgevoerd.
            2. U kunt ook de eerste, tweede, derde, vierde, vijfde en laatste dag van de week op een specifiek tijdstip kiezen.U kunt er bijvoorbeeld voor kiezen om de taak elke tweede woensdag van de maand om 14:45 uur uit te voeren.

## Een bestaande planning bijwerken

Wanneer u wijzigingen aanbrengt in een bestaande planning, kiest u niet langer in een lijst met bestaande planningen, maar wijzigt u de herhaling rechtstreeks in de planning.

## Tijdlimiet voor extractvernieuwingen

Om ervoor te zorgen dat langlopende vernieuwingstaken niet alle systeembronnen in beslag nemen en de vernieuwing van andere extracten op uw site niet hinderen, , hanteert Tableau Cloud een tijdslimiet, ook wel time-outlimiet genoemd, van 7200 seconden (120 minuten of twee uur) voor vernieuwingstaken.De time-outlimiet is de langst toegestane tijd voor één enkel extract om een vernieuwing te voltooien voordat deze wordt geannuleerd.De time-outlimiet kan niet worden geconfigureerd.

### Binnen de time-outlimiet blijven

Hoewel het niet vaak voorkomt dat de time-outlimiet wordt bereikt, kunt u, als u in een omgeving werkt waarin veel wordt geëxtraheerd, een aantal aanpassingen aanbrengen voor uw extracties om te voorkomen dat de time-outlimiet wordt bereikt.

- [Vernieuwingen in Tableau Cloud plannen](#hyper)
- [Incrementeel vernieuwen instellen](#incremental)
- [De omvang van extracten verkleinen](#size)
- [Een andere methode hanteren om extracten te vernieuwen](#altmethod)
- [Vernieuwingen op een ander tijdstip inplannen](#difftime)

#### Incrementeel vernieuwen instellen

Overweeg om uw extracten zodanig te configureren dat deze stapsgewijs worden vernieuwd in plaats van volledig worden vernieuwd wanneer er een vernieuwingstaak wordt uitgevoerd.

Standaard worden extracten zodanig ingesteld om dat deze volledig worden vernieuwd.Hoewel u bij een volledige vernieuwing een exacte kopie van de data krijgt, kan het lang duren voordat de volledige vernieuwing is voltooid.Om de tijd die nodig is om een extract te vernieuwen te verkorten, kunt u overwegen om in plaats daarvan voor incrementele vernieuwingen van uw extracten te kiezen.Zie [Incrementele extractvernieuwing configureren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm#incremental) in Tableau Help voor meer informatie.

**Opmerking:** u moet de incrementele vernieuwing instellen voordat u het extract publiceert naar Tableau Cloud.Nadat u het bestand hebt gepubliceerd, kunt u de optie Incrementele vernieuwing selecteren in het dialoogvenster Extractvernieuwing maken.

#### De omvang van extracten verkleinen

U kunt taken sneller vernieuwen door de omvang van uw extracten te verkleinen.

Er zijn twee veelgebruikte methoden om de omvang van extracten te verkleinen: alle ongebruikte velden verbergen en databronfilters gebruiken.

- **Alle niet-gebruikte velden verbergen:** velden die u in uw databron verbergt, worden uitgesloten wanneer het extract wordt gemaakt.Zie [Een extract maken](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm#extract) in Tableau Help om velden te verbergen tijdens het maken van het extract.
- **Databronfilters toevoegen:** u kunt het aantal rijen in uw extract verminderen door een databronfilter toe te voegen.Zie [Data uit databronnen filteren](https://help.tableau.com/current/pro/desktop/nl-nl/filtering_datasource.htm) in Tableau Help voor meer informatie.

**Opmerking:** u moet alle ongebruikte velden verbergen of filters voor databronnen toevoegen voordat u het extract publiceert naar Tableau Cloud.

#### Een andere methode hanteren om extracten te vernieuwen

Overweeg indien mogelijk om uw extracten buiten Tableau Cloud om te vernieuwen.

- **Tableau Desktop:** u kunt gepubliceerde extracten handmatig vernieuwen vanuit Tableau Desktop.Zie [Gepubliceerde extracten vernieuwen vanuit Tableau Desktop](https://help.tableau.com/current/online/nl-nl/to_refresh_desktop.htm) voor meer informatie.
- **Tableau Bridge:** afhankelijk van de databron kunt u gepubliceerde extracten volgens een planning instellen en vernieuwen in Tableau Bridge.Zie [Bridge gebruiken om data actueel te houden](https://help.tableau.com/current/online/nl-nl/qs_refresh_local_data.htm) voor meer informatie.
- **Tableau-opdrachtregelhulpprogramma voor data-extractie (verouderd):** afhankelijk van de databron kunt u het opdrachtregelprogramma van Tableau Desktop gebruiken om gepubliceerde extracten programmatisch te vernieuwen.Zie [Extractvernieuwingstaken automatiseren via de opdrachtregel](https://help.tableau.com/current/online/nl-nl/to_refresh_extract_commandline.htm) voor meer informatie.
    
    **Verouderd sinds oktober 2022:** dit hulpprogramma is niet beschikbaar in latere releases.Als u databronnen of virtuele verbindingen wilt vernieuwen waar Tableau Cloud niet rechtstreeks bij kan, kunt u in plaats daarvan [Tableau Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm) gebruiken.Om vernieuwingstaken te starten met behulp van een script, gebruikt u tabcmd [refreshextracts](https://help.tableau.com/current/server/nl-nl/tabcmd_cmd.htm#refreshextracten-workbookname-or-datasourcename) of REST API [Extractvernieuwingstaak uitvoeren](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#run_extract_refresh_task).

#### Vernieuwingen op een ander tijdstip inplannen

U kunt wijzigen wanneer de vernieuwingstaken plaatsvinden.Zie [Taken beheren](https://help.tableau.com/current/online/nl-nl/task.htm) voor meer informatie.

### Fouten wanneer vernieuwingstaken de time-outlimiet bereiken

Als een vernieuwingstaak de time-outlimiet bereikt, zien u of anderen mogelijk een van de onderstaande fouten.Als u het extract hebt gepubliceerd of als u de eigenaar van het extract bent, ziet u mogelijk een van deze fouten in een e-mailmelding.Als u sitebeheerder bent, ziet u mogelijk een van deze fouten in het beheerdersoverzicht over [Achtergrondtaken voor extracten](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd.htm).

- _De resourcelimiet voor de querytijd (7200 seconden) is overschreden._
- _com.tableau.nativeapi.dll.TableauCancelException: Bewerking geannuleerd._
- _De resourcelimiet voor de querytijd (8100 seconden) is overschreden._

Om deze fouten in de toekomst op te lossen en te voorkomen, verwijzen wij u naar het bovenstaande gedeelte, [Binnen de time-outlimiet blijven](#timeout_avoid).