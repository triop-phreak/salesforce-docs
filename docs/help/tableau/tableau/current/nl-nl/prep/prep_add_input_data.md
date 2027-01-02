---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 634053f238abb600f2136c137d685343b18236bb7d13728d64c6d00b810e08a7
title: Meer data toevoegen in de invoerstap
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_add_input_data.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_add_input_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c0ad4197e9d6f14f2f6825ccbb9423e0d0cddd7ee4fbe4085308c9d1d63f773
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Meer data toevoegen in de invoerstap

**Opmerking**: vanaf versie 2020.4.1 kunt u flows maken en bewerken in Tableau Server en Tableau Cloud. De inhoud van dit onderwerp is van toepassing op alle platforms, tenzij specifiek anders vermeld. Zie **Tableau Prep op het web** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm) voor meer informatie over het maken van flows op het web.

Nadat u verbinding hebt gemaakt met uw databronnen en bent begonnen met het bouwen van uw flow, wilt u mogelijk uw dataverbindingen vernieuwen wanneer er nieuwe data binnenkomen. U kunt ook een join maken van datasets of ze verenigen in de invoerstap om het werken met grotere databronnen efficiënter te maken.

## De invoerstapdata vernieuwen of uw verbinding wijzigen

Als er data in uw invoerbestanden of tabellen veranderen nadat u met uw flow bent gaan werken, kunt u de invoerstap vernieuwen om de nieuwe data binnen te halen. U kunt ook eenvoudig afzonderlijke invoerstapverbindingen wijzigen en bijwerken zonder uw flow te verstoren.

### Uw databron vernieuwen

Tijdens een Tableau Prep-sessie kunt u de data in uw workflow op een aantal manieren vernieuwen. Hoewel de meeste datatypen kunnen worden vernieuwd met de opties die in dit gedeelte worden beschreven, zijn er enkele beperkingen.

- **Bestandsinvoer**: u kunt deze datatypen vernieuwen in Tableau Prep Builder en Tableau Server. U kunt dit datatype niet vernieuwen in Tableau Cloud. In plaats daarvan kunt u de bestandsdata vernieuwen in Tableau Prep Builder en de workflow vervolgens opnieuw publiceren naar Tableau Cloud.
- **Google Drive, OneDrive, Dropbox, Box-invoer:** als u deze typen databron wilt vernieuwen, moet u de verbinding bewerken en vervangen.

#### De databron vernieuwen in het deelvenster Flow

Klik in het deelvenster Flow met de rechtermuisknop op de invoerstap die u wilt vernieuwen en selecteer Vernieuwen in het menu.

![Een keuzemenu met de optie om de selectie te vernieuwen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_refresh_data.png)

#### De databron vernieuwen via het bovenste menu

Vanaf versie 2026.1 kunt u zien wanneer een databron voor het laatst is vernieuwd in een flowsessie. Als de databron niet is vernieuwd in de flowsessie, wordt de vernieuwingsstatus weergegeven als Nooit. Wanneer u de workflow voor het eerst opent, hebben alle databronnen in de lijst de status Nooit. Deze status wordt ook niet bijgewerkt door flows volgens een schema uit te voeren.

![In Tableau Prep wordt de lijst met databronnen weergegeven die in de dataflow zitten, inclusief het tijdstip waarop ze voor het laatst zijn vernieuwd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_refresh_data_list.png)

Selecteer een afzonderlijke databron in de lijst om deze te vernieuwen, of vernieuw alle databronnen in de flow door op de knop Vernieuwen te klikken. Databronnen die niet op deze manier kunnen worden vernieuwd, worden wel weergegeven, maar zijn grijs gemarkeerd.

Als u een databron wilt vernieuwen via het menu Vernieuwen, voert u een van de volgende handelingen uit:

- Klik in het deelvenster Flow in het bovenste menu op de knop Vernieuwen om de data voor alle invoerstappen te vernieuwen. Alleen databronnen die met deze methode kunnen worden vernieuwd, zullen worden vernieuwd.
    
    ![Het pictogram Vernieuwen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_refresh_top_menu.png)
- Als u de databron voor één enkele invoerstap wilt vernieuwen, klikt u op de vervolgkeuzepijl naast de knop Vernieuwen en selecteert u de databron in de lijst.

### Uw databron vervangen

_Geldt voor bestandstypen, databronnen en extracten in Tableau Prep Builder en op het web._

Vernieuw uw databron door afzonderlijke invoerverbindingen te bewerken of afzonderlijke flowdatabronnen te vervangen door een andere databron.

#### De verbinding bewerken

Met deze optie kunt u uw referenties vernieuwen of de databron vervangen door hetzelfde databrontype.

**Opmerking**: Om de prestaties te behouden, neemt Tableau Prep steekproeven van grote datasets. Als er een steekproef is genomen van uw data, ziet u uw nieuwe data mogelijk niet in het deelvenster Profiel. U kunt de instellingen wijzigen voor de manier waarop er een steekproef wordt genomen van uw data in het tabblad Datasteekproef in de invoerstap, maar dit kan van invloed zijn op de prestaties. Zie [Grootte van datasteekproef instellen](https://help.tableau.com/current/prep/nl-nl/prep_configure_dastaset.htm#sample) voor meer informatie over het instellen van het formaat van uw datasteekproef.

1. In het deelvenster Verbindingen klikt u met de rechtermuisknop of Ctrl-klikt u (MacOS) op de databron en selecteert u Bewerken.
    
    ![Contextmenu op een verbinding in het deelvenster Data met de optie Bewerken gehighlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_edit_connection.png)
2. Herstel uw verbinding door u aan te melden bij de database of door het bestand of Tableau-extract opnieuw te selecteren.

#### De invoerverbinding vervangen

Vervang eenvoudig een bestaande databron in uw flow door een nieuwe databron zonder de flowverbinding te verbreken. Afhankelijk van uw Tableau Prep-versie kunt u een nieuwe databron over uw oude databron slepen of handmatig de verbinding met uw databron verbreken en opnieuw tot stand brengen.

**Versleep om de invoerverbinding te vervangen** (versie 20224. en later)

1. Vanuit het deelvenster Verbindingen, sleept u de nieuwe tabel naar het deelvenster Flow boven de invoerstap die u wilt vervangen en zet u deze neer op de optie Vervangen.
    
    ![Vervang een veld in Tableau Prep.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_input_replace.png)
2. Configureer de instellingen opnieuw en los eventuele fouten op.
    
    ![Versleep nieuwe tabellen naar het deelvenster Flow om de invoerverbinding te vervangen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_replace_input_settings.png)

Handmatig een invoerdatabron loskoppelen en opnieuw verbinden (versie 2022.3 en eerder)

1. Klik in het deelvenster Flow met de rechtermuisknop op de invoerstap die u wilt vernieuwen en selecteer Verwijderen in het menu.
    
    ![Contextmenu op een Tableau Prep-flowinvoerstap met de optie Verwijderen gehighlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_refresh1.png)
    
    Hierdoor wordt uw flow tijdelijk in een foutstatus geplaatst.
    
    ![Een flow zonder invoerstap die een foutstatus aangeeft.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_refresh2.png)
2. Maak verbinding met de nieuwe of bijgewerkte databron.
3. Sleep de tabel naar het deelvenster Flow boven op de tweede stap in de flow waaraan u de invoerstap wilt toevoegen. Zet het neer op de optie Toevoegen om het opnieuw te verbinden met de flow.
    
    ![Verbinding die naar het Tableau Prep-canvas wordt gesleept en neergezet om handmatig een invoerstap aan de flow toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_refresh_remove.png)

## Verenigingsbestanden en databasetabellen in de invoerstap

_Invoerverenigingen kunnen alleen worden bewerkt en gemaakt in Tableau Prep Builder, maar kunnen worden gepland voor uitvoering op het web._

Wanneer u met meerdere bestanden of databasetabellen uit één databron werkt, kunt u filters toepassen om naar bestanden te zoeken of een zoekopdracht met jokertekens gebruiken om tabellen te vinden. Vervolgens kunt u de data verenigen, zodat alle bestands- of tabeldata in de invoerstap worden opgenomen. Om bestanden te kunnen verenigen, moeten de bestanden zich in dezelfde directory of subdirectory bevinden.

**Opmerking:** Deze optie is niet beschikbaar voor Tableau-extracten.

Nieuwe bestanden die aan dezelfde map worden toegevoegd en voldoen aan de filtercriteria, worden automatisch opgenomen in de vereniging de volgende keer dat u de flow opent of uitvoert vanaf de opdrachtregel.

Verpakte flowbestanden (.tflx) herkennen nieuwe bestanden niet automatisch, omdat de bestanden al met de flow zijn verpakt. Om nieuwe bestanden voor verpakte flows op te nemen, opent u het flowbestand (.tfl) in Tableau Prep Builder om de nieuwe bestanden op te halen en vervolgens de flow opnieuw te verpakken om de nieuwe bestandsdata op te nemen.

Om databasetabellen te kunnen samenvoegen, moeten de tabellen zich in dezelfde database bevinden en moet de databaseverbinding het gebruik van een zoekopdracht met jokertekens ondersteunen. De volgende databases ondersteunen dit type vereniging:

- Amazon Redshift
- Microsoft SQL Server
- MySQL
- Oracle
- PostgreSQL

Als u bestanden of tabellen toevoegt of verwijdert nadat u de vereniging hebt gemaakt, kunt u de invoerstap vernieuwen om uw flow bij te werken met de nieuwe of gewijzigde data.

Als u data uit verschillende databronnen wilt verenigen, kunt u dat doen met de stap Vereniging. Zie [Uw data verenigen](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm#Union) voor meer informatie over het maken van Vereniging-stappen.

### Verenigingsbestanden

Tableau Prep Builder verenigt standaard alle .csv-bestanden in dezelfde map als het .csv-bestand waarmee u verbinding hebt gemaakt, of alle werkbladen in het Excel-bestand waarmee u verbinding hebt gemaakt.

Als u de standaardvereniging wilt wijzigen, kunt u aanvullende filtercriteria opgeven om de bestanden of werkbladen te vinden die u in de vereniging wilt opnemen.

#### Kernfiltercriteria

In Tableau Prep Builder versie 2022.1.1 en eerder kunt u kiezen uit de volgende criteria:

- Zoeken in: selecteer de map waarin u naar bestanden wilt zoeken. Vink het selectievakje Submappen opnemen aan om bestanden in de submap van de bovenliggende map op te nemen.
- Bestanden: selecteer of u de bestanden die voldoen aan de criteria voor zoeken met jokertekens wilt opnemen of uitsluiten.
- Overeenkomend patroon (xxx\*): voer een zoekpatroon voor jokertekens in om bestanden te vinden waarvan de bestandsnaam die tekens bevat. Als u bijvoorbeeld order\* invoert, worden alle bestanden geretourneerd waarvan de bestandsnaam het woord 'order' bevat. Laat dit veld leeg om alle bestanden in de opgegeven map op te nemen.

#### Extra filters

_Ondersteund in Tableau Prep Builder versie 2022.2.1 en later en voor flows die zijn gepubliceerd naar Tableau Cloud._

**Opmerking**: Als u extra filters in uw flow gebruikt, is flowplanning momenteel alleen beschikbaar via Tableau Cloud. U kunt de flow handmatig uitvoeren in Tableau Prep Builder of via de opdrachtregelinterface. Deze functie is niet compatibel met Tableau Server versie 2022,1 en eerder.

Vanaf Tableau Prep Builder versie 2022.2.1 en later zijn de filteropties bij het zoeken naar bestanden om te verenigen gewijzigd. U kunt nog steeds een directory en subdirectory opgeven waarin u wilt zoeken, maar u kunt nu meerdere filters instellen om een gedetailleerdere zoekopdracht uit te voeren.

Deze filteropties zijn van toepassing op de bestandstypen tekstbestanden, Microsoft Excel-bestanden en statistiekbestanden. U kunt meerdere filters selecteren. Elk filter wordt afzonderlijk toegepast, in de volgorde waarin u ze selecteert, van boven naar beneden. Filters kunnen momenteel niet worden verplaatst nadat ze zijn toegevoegd. U kunt ze echter wel verwijderen en toevoegen als dat nodig is.

![Extra filters in Tableau Prep.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_wildcard_union_filters.png)

U kunt kiezen uit de volgende filters:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Filter</th><th>Beschrijving</th></tr><tr><td>Bestandsnaam</td><td>Selecteer <span class="uicontrol">Overeenkomen</span> of <span class="uicontrol">Niet overeenkomen</span> voor een bestandsnaampatroon. Bijvoorbeeld: orders*.</td></tr><tr><td>Bestandsgrootte</td><td><p>Filter bestanden door <span class="uicontrol">Assortiment aan formaten</span> of <span class="uicontrol">Gerangschikt op grootte</span> te selecteren.</p><p><span class="uicontrol">Assortiment aan formaten</span>: u kunt kiezen uit de volgende opties:</p><ul><li>Geef een waardenbereik op.</li><li>Selecteer een operator van <span class="uicontrol">Minder dan</span>, <span class="uicontrol">Minder dan of gelijk aan</span>, <span class="uicontrol">Groter dan of gelijk aan</span>, of <span class="uicontrol">Groter dan</span> en pas toe op één enkele waarde.</li></ul><p><span class="uicontrol">Gerangschikt op grootte</span>: sluit de N grootste of N kleinste bestanden in of uit.</p></td></tr><tr><td>Datum gemaakt</td><td><p>Filter bestanden door <span class="uicontrol">Datumbereik</span>, <span class="uicontrol">Relatieve datum</span>, of <span class="uicontrol">Gerangschikt op datum</span> te selecteren.</p><p><span class="uicontrol">Datumbereik</span>: u kunt kiezen uit de volgende opties:</p><ul><li>Geef een datum- en tijdsbereik op.</li><li>Selecteer een operator van <span class="uicontrol">Voor</span>, <span class="uicontrol">Voor of gelijk aan</span>, <span class="uicontrol">Na of gelijk aan</span>, of <span class="uicontrol">Na</span> en pas toe op één enkele waarde.</li></ul><p><span class="uicontrol">Relatieve datum</span>: sluit een exact bereik van jaren, kwartalen, maanden, weken of dagen in of uit. U kunt ook een anker configureren ten opzichte van een specifieke datum.</p><p class="note"><b>Opmerking</b>: de 'laatste’ datumperioden omvatten de volledige huidige tijdseenheid, zelfs als sommige datums nog niet hebben plaatsgevonden. Als u bijvoorbeeld de laatste maand selecteert en de huidige datum 7 januari is, geeft Tableau datums van 1 tot en met 31 januari weer.</p><p><span class="uicontrol">Gerangschikt op datum</span>: sluit de N nieuwste of oudste bestanden in of uit.</p></td></tr><tr><td>Datum van wijziging</td><td><p>Filter bestanden door <span class="uicontrol">Datumbereik</span>, <span class="uicontrol">Relatieve datum</span>, of <span class="uicontrol">Gerangschikt op datum</span> te selecteren.</p><p><span class="uicontrol">Datumbereik</span>: u kunt kiezen uit de volgende opties:</p><ul><li>Geef een datum- en tijdsbereik op.</li><li>Selecteer een operator van <span class="uicontrol">Voor</span>, <span class="uicontrol">Voor of gelijk aan</span>, <span class="uicontrol">Na of gelijk aan</span>, of <span class="uicontrol">Na</span> en pas toe op één enkele waarde.</li></ul><p><span class="uicontrol">Relatieve datum</span>: sluit een exact bereik van jaren, kwartalen, maanden, weken of dagen in of uit. U kunt ook een anker configureren ten opzichte van een specifieke datum.</p><p class="note"><b>Opmerking</b>: de 'laatste’ datumperioden omvatten de volledige huidige tijdseenheid, zelfs als sommige datums nog niet hebben plaatsgevonden. Als u bijvoorbeeld de laatste maand selecteert en de huidige datum 7 januari is, geeft Tableau datums van 1 tot en met 31 januari weer.</p><p><span class="uicontrol">Gerangschikt op datum</span>: sluit de N nieuwste of oudste bestanden in of uit.</p></td></tr></tbody></table>

**Opmerking**: De onderstaande instructies variëren afhankelijk van uw Tableau Prep Builder\-versie.

#### Een invoervereniging maken

_Geldt voor Tableau Prep Builder versie 2022.2.1 en later_

1. Klik op de knop Verbinding toevoegen ![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png) en klik onder Verbinden op Tekstbestand voor .csv-bestanden, Microsoft Excel voor Excel-bestanden, of Statistiekbestand voor statistiekbestanden en selecteer vervolgens een bestand om te openen.
2. In het Invoer\-deelvenster selecteert u het Tabellen\-tabblad en selecteert u vervolgens Meerdere tabellen verenigen.
    
    ![Invoertabel met als gekozen bron: Meerdere tabellen verenigen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_inputunion1.png)
3. Selecteer een map waarin u wilt zoeken. U kunt ook alle submappen opnemen die onder een bepaalde directory staan om uw zoekopdracht uit te breiden.
4. Klik op Bestandsfilter toevoegen en selecteer uit de volgende opties:
    
    - Bestandsnaam: voer een naampatroon in om op te zoeken.
    - Bestandsgrootte: zoek op groottebereik of gerangschikt op grootte.
    - Datum gemaakt: zoek op datumbereik, relatieve datum of gerangschikt op datum.
    - Datum van wijziging: zoek op datumbereik, relatieve datum of gerangschikt op datum.
5. Klik op Bestandsfilter toevoegen om meer filters toe te voegen.
    
    Filterresultaten worden weergegeven in de sectie Opgenomen tabellen.
    
    ![Invoertabel met twee meegeleverde tabellen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_inputunion2.png)
6. Klik op Toepassen om de bestanden te verenigen.

Wanneer u een nieuwe stap aan de flow toevoegt, kunt u alle bestanden zien die aan de dataset zijn toegevoegd in het veld Bestandspaden in het deelvenster Profiel. Dit veld wordt automatisch toegevoegd.

![Wanneer u een nieuwe stap aan de flow toevoegt, kunt u alle bestanden zien die aan de dataset zijn toegevoegd in het veld Bestandspaden in het deelvenster Profiel](/tableau/current/nl-nl/prep/nl-nl/Img/prep_inputunion3.png)

Een invoervereniging maken (versie 2022.1.1 en eerder)

1. Klik op de knop Verbinding toevoegen ![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png) en klik onder Verbinden op Tekstbestand voor .csv-bestanden of Microsoft Excel voor Excel-bestanden, en selecteer vervolgens een bestand om te openen.
2. In het Invoer\-deelvenster selecteert u het Meerdere bestanden\-tabblad en selecteert u vervolgens Met jokerteken verenigen.
    
    ![Een invoervereniging die gebruikmaakt van een bijpassend patroon.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_wildcard.png)
    
    Het onderstaande voorbeeld toont een invoervereniging met behulp van een overeenkomend patroon. Het plusteken op het bestandspictogram in de invoerstap Orders\_Central in het deelvenster Flow geeft aan dat deze stap een invoervereniging omvat. De bestanden in de vereniging staan vermeld onder Opgenomen bestanden.
    
    ![Een invoervereniging die gebruikmaakt van een bijpassend patroon.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_wildcard_apply.png)
3. Gebruik de opties zoeken, bestand en overeenkomende patronen om de bestanden te vinden die u wilt verenigen.
4. Klik op Toepassen om de bestanden te verenigen.

Wanneer u een nieuwe stap aan de flow toevoegt, kunt u alle bestanden zien die aan de dataset zijn toegevoegd in het veld Bestandspaden in het deelvenster Profiel. Dit veld wordt automatisch toegevoegd.

![Alle bestanden die aan de dataset zijn toegevoegd in het veld Bestandspaden in het deelvenster Profiel.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_wildcard2.png)

### Databasetabellen verenigen

_Ondersteund in Tableau Prep Builder versie 2018.3.1 en later_

**Opmerking**: De interface voor invoervereniging voor databasetabellen is bijgewerkt in Tableau Prep Builder versie 2022.2.1. Uw opties kunnen er anders uitzien, afhankelijk van uw versie.

1. Klik op de knop Verbinding toevoegen ![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png) en maak onder Verbinden verbinding met een database die invoerverenigingen ondersteunt.
2. Sleep een tabel naar het deelvenster Flow.
3. In het Invoer\-deelvenster selecteert u het Tabellen\-tabblad en selecteert u vervolgens Meerdere tabellen verenigen.
    
    _Selecteer in eerdere versies het Meerdere tabellen\-tabblad en selecteer vervolgens Met jokerteken verenigen._
    
    ![Het tabblad Tabellen in het invoervenster in een Tableau Prep-flow.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_databaseunion_2022.2.png)
4. In het veld Tabellen selecteert u Opnemen of Uitsluiten in de vervolgkeuzelijst. Voer vervolgens een overeenkomend patroon in om de tabellen te vinden die u wilt verenigen.
    
    _Gebruik in eerdere versies zoeken, Tabellen en de opties Overeenkomend patroon._
    
    Alleen tabellen die in het deelvenster Verbindingen in de Tabellen\-sectie worden weergegeven, kunnen worden opgenomen in de vereniging. Bij het zoeken naar invoerverenigingen wordt niet in schema's of in de databaseverbinding gezocht naar tabellen.
5. Klik op Toepassen om de tabeldata te verenigen.
    
    Wanneer u een nieuwe stap aan de flow toevoegt, kunt u alle tabellen zien die aan de dataset zijn toegevoegd in het veld Tabelnamen in het deelvenster Profiel. Dit veld wordt automatisch toegevoegd.
    
    ![Een Tableau Prep-flow waarin het veld Tabelnamen wordt weergegeven dat is toegevoegd na het verenigen van meerdere tabellen in de invoerstap.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_database_tables_2022.2.png)

### Velden samenvoegen na een vereniging

Nadat u een vereniging hebt gemaakt in de invoerstap, wilt u mogelijk velden samenvoegen. U kunt dit in elke volgende stap doen, behalve bij de invoer- of uitvoerstappen. Zie [Extra opties voor velden samenvoegen](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm#merge_fields) voor meer informatie.

## Een join maken van data in de invoerstap

In Tableau Prep Builder (versie 2019.3.1 en later) en op het web kan Tableau Prep, wanneer u verbinding maakt met databases die tabellen met relatiedata bevatten, detecteren en weergeven welke velden in een tabel worden geïdentificeerd als de unieke ID en welke velden worden geïdentificeerd als een gerelateerd veld. Ook worden de gerelateerde tabelnamen voor deze velden weergegeven.

Een nieuwe kolom genaamd Gekoppelde sleutels wordt weergegeven in het invoerdeelvenster en toont de volgende relaties als deze bestaan:

- ![Een pictogram in de vorm van een huissleutel. ](/tableau/current/nl-nl/prep/nl-nl/Img/prep_pirmary_key_icon.png) Unieke ID. Dit veld identificeert elke rij in de tabel op unieke wijze. Er kunnen meerdere unieke ID's in een tabel voorkomen. De waarden in de velden moeten uniek zijn en mogen niet leeg of nul zijn.
- ![Pictogram voor de bijbehorende sleutel.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_related_key_icon.png) Gerelateerde veld. Dit veld koppelt de tabel aan een andere tabel in de database. Er kunnen meerdere gerelateerde velden in een tabel voorkomen.
- ![Een pictogram met twee sleutels en een schakel die staat voor een unieke identificatie in een tabel en die de tabel koppelt aan een andere tabel in de database.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_combo_key_icon.png) Zowel een unieke ID als een gerelateerd veld. Het veld is een unieke identificatie in deze tabel en koppelt de tabel ook aan een andere tabel in de database.

![Beschrijvingen van gekoppelde sleutels in een voorbeeldtabel.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_linked_keys1.png)

U kunt deze relaties gebruiken om snel de gerelateerde tabellen te vinden en toe te voegen aan uw flow, of om joins te maken vanuit de invoerstap. Deze functie is beschikbaar voor elke ondersteunde databaseconnector waarin tabelrelaties zijn gedefinieerd.

1. Maak verbinding met een database (zoals Microsoft SQL Server) die relatiedata voor velden bevat, zoals unieke ID's of gerelateerde velden (vreemde sleutel).
2. Klik in het invoerdeelvenster op een veld dat is gemarkeerd als een ![Pictogram voor de bijbehorende sleutel.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_related_key_icon.png)\-gerelateerd veld of als ![Een pictogram met twee sleutels en een schakel die staat voor een unieke identificatie in een tabel en die de tabel koppelt aan een andere tabel in de database.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_combo_key_icon.png) zowel een unieke ID als een gerelateerd veld.
    
    Er wordt een dialoogvenster geopend met een lijst met gerelateerde tabellen.
3. Wijs de tabel die u wilt toevoegen of waarmee u een join wilt maken aan met de muis en klik op de plusknop om de tabel aan uw flow toe te voegen. U kunt ook op de join-knop klikken om een join te maken met de geselecteerde tabel.
    
    ![Menu-item met de gerelateerde tabellen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_linked_keys2.png)
    
    Als u een join maakt, gebruikt Tableau Prep de gedefinieerde veldrelatie om een join te maken van de tabellen. Ook ziet u een voorbeeld van de JOIN-componenten die worden gebruikt om de join te maken.
    
    ![Een voorbeeld van gekoppelde sleutels uit twee tabellen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_linked_keys3.png)
4. U kunt ook een join maken van gerelateerde tabellen via het menu in het deelvenster Flow. Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png), selecteer vervolgens Een join maken om een lijst met gerelateerde tabellen te bekijken. Tableau Prep maakt de join op basis van de velden die de relatie tussen de twee tabellen vormen.
    
    **Opmerking**: Als er voor uw tabel geen tabelrelaties zijn gedefinieerd, is deze optie niet beschikbaar.
    
    ![Menu-item dat laat zien hoe u een join kunt toevoegen met voorbeeldtabellen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_linked_keys4.png)

Zie [Joins maken van uw data](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm#Join) voor meer informatie over werken met joins.