---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8da87aff5be0191bd59823845f9031be6c2ff8c90f621225da6ba6eb46a9c334
title: Bezetting van ziekenhuisbedden met Tableau Prep
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_tutorial_hospitalbeds.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_tutorial_hospitalbeds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1753d1f3bb501b556f5e8c495c3bad4e5b47b23ad5b86d0f42329869e202c3b
description: "tutorial: analyze hospital bed usage by restructuring data in Tableau Prep."
---
[Doorgaan naar hoofdinhoud](#main-content)

# Bezetting van ziekenhuisbedden met Tableau Prep

Het bereiken van de maximale capaciteit in een ziekenhuis is een probleem, maar een teveel aan resources ook.Het is belangrijk om ziekenhuisbedden te begrijpen vanuit het perspectief van het bed als resource.Vaak worden data echter opgeslagen vanuit het perspectief van een patiënt.Hoe kunnen we data verzamelen die vastleggen wanneer patiënten in bed liggen, en het bedgebruik bepalen?

**Opmerking**: om de taken in deze zelfstudies te voltooien hebt u een installatie van Tableau Prep en eventueel Tableau Desktop nodig:  
  
Zie de [implementatiegids voor Tableau Desktop en Tableau Prep](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_welcome.htm#) voor informatie over het installeren van Tableau Prep en Tableau Desktop.U kunt ook de gratis proefversie van [Tableau Prep](https://www.tableau.com/nl-nl/products/prep/download) en Tableau Desktop Free Edition downloaden.  
  
U moet ook drie databestanden downloaden.U wordt aangeraden deze op te slaan in de map Mijn Tableau Prep-opslagplaats > Databronnen.  
\- [Bedden.xlsx](https://mkt.tableau.com/PrepTutorials/Beds.xlsx)  
\- [Uren.xlsx](https://mkt.tableau.com/PrepTutorials/Hours.xlsx)  
\- [Patiëntbedden.xlsx](https://mkt.tableau.com/PrepTutorials/Patient%20Beds.xlsx)

## De data

Voor onze vier bedden A, B, C en D houden we bij welke patiënt in welk bed lag en hoe laat deze daar begon en eindigde.De data zien er als volgt uit:

![Voorbeeld van de dataset Patiëntbed](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_patientbeddata.png)

## Voorlopige analyse

Als we deze data importeren in Tableau Desktop, kunnen we een Gantt-diagram maken waarop te zien is wanneer er patiënten in bedden liggen.

![Gantt-diagram in Tableau Desktop van de dataset Patiëntbed](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_originaldatagantt.png)

Dit is een handig visueel hulpmiddel.We zien dat er slechts kleine tussenpozen zijn in het gebruik van bed A en B, maar bed C wordt nauwelijks gebruikt.Voor patiëntbed D is er geen eindtijd, maar met wat berekeningen kunnen we daar wel rekening mee houden.Dit geeft ons een visueel overzicht van hoe de bedden worden gebruikt.

Maar als we nu eens willen tellen gedurende hoeveel uren een bed leeg is?Of als we de tijd dat een bed leeg is, willen vergelijken vóór en ná de invoering van een nieuw beleid?Met de data zoals ze nu zijn gestructureerd, is er geen eenvoudige manier om dat te doen.

## Gewenste datastructuur

Door in Tableau Prep een aantal heel eenvoudige datasets te maken en deze te combineren kunnen we deze dataset aanpassen naar een vorm waarmee we diepgaandere analyses kunnen uitvoeren en nog nuttigere visualisaties kunnen maken.

Voordat we met Tableau Prep beginnen, moeten we even een stap terug doen en bedenken wat we moeten maken om deze vraag te beantwoorden: 'Hoeveel uur stond elk bed leeg?'

We moeten elk bed per uur kunnen bekijken en weten of er een patiënt in dat bed lag.Op dit moment zijn er alleen data van momenten waarop er een patiënt in het bed lag; we hebben Tableau geen informatie gegeven over de uren waarop het bed _leeg_ was.

Om de volledige matrix van alle bedden en alle uren te creëren maken we twee nieuwe datasets.De ene is simpelweg een lijst met bedden (A, B, C, D) en de andere is een lijst met uren (1, 2, 3, …, 23, 24).Door een cross join uit te voeren (een join maken tussen elke rij in de ene dataset en elke rij in de andere dataset) krijgen we alle mogelijke combinaties van bedden en uren.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">De dataset <b>Bedden.xlsx</b> ziet er als volgt uit:</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">De dataset <b>Uren.xlsx</b> ziet er als volgt uit:</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">En de resultaten van de cross join zien er als volgt uit:&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_tutorial_hb_bedsdata.png" alt="Voorbeeld van de dataset Bedden"></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_tutorial_hb_hoursdata.png" alt="Voorbeeld van de dataset Uren"></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1"><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_tutorial_hb_bedhourmatrix.png" alt="Voorbeeld van de matrixdata Bed-Uur"></td></tr></tbody></table>

Vervolgens voegen we de informatie van **Patiëntenbedden** toe, waarbij voor elke bed-uurcombinatie wordt aangegeven of er sprake is van een bepaalde patiënt of niet.We eindigen met een dataset die een rij heeft voor elk beduur, en als een patiënt in het bed lag, het aantal patiënten en de begin- en eindtijd.Nulwaarden geven aan dat het bed niet bezet was.

![Voorbeeld van de Bed-Uur-Patiënt-matrixdata](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_bedhourpatientmatrix.png)

Met de data in deze structuur kunnen we dit soort analyses uitvoeren, waardoor we net zo gemakkelijk de lege bedden als de patiëntbedden kunnen onderzoeken.

![Dashboard met gevormde data die het bedgebruik per uur en per patiënt weergeven](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_shapeddatadashboard.png)

## De data herstructureren

Hoe bereiken we dat nu met Tableau Prep?We bouwen de flow op in twee delen. Eerst maken we de matrix Beduren en vervolgens combineren we deze met de data over patiëntbedden.Zorg ervoor dat u alle drie de Excel-bestanden hebt gedownload (**Bedden.xlsx**, **Uren.xlsx** en **Patiëntbedden.xlsx**) om dit te volgen.

### Matrix Beduren

Eerst maken we verbinding met het bestand **Bedden.xlsx**.

1. Open Tableau Prep.
2. Selecteer Verbinding maken met data op het startscherm.
3. Selecteer in het deelvenster Verbindingen de optie Microsoft Excel.Ga naar de locatie waar u **Bedden.xlsx** hebt opgeslagen en selecteer Openen.
4. Het blad Bedden zou automatisch naar het deelvenster Flow moeten gaan.

**Tip**: zie [Verbinding maken met data](https://help.tableau.com/current/prep/nl-nl/prep_connect.htm) voor meer informatie over verbinding maken met data.

Vervolgens moeten we een veld maken dat om te gebruiken voor de cross join met de dataset **Uren**.We voegen een berekening toe die simpelweg de waarde **1** is.

1. Selecteer in het deelvenster Flow de optie Bedden en selecteer de voorgestelde Opschoningsstap.
2. Met de Opschoningsstap die we zojuist hebben toegevoegd, verschijnt het deelvenster Profiel.Selecteer Berekend veld maken op de werkbalk.
3. Geef het veld de naam **Cross Join** en voer de waarde **1** in.
4. Het Dataraster zou de huidige status van de data moeten weergeven.
    
    ![Een tabel die het resultaat van een cross join weergeeft.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_crossjoinresults.png "Afbeelding van het dataraster met kolommen voor Cross join en Bed")

Nu herhalen we het proces met de dataset Uren.

Uitvouwen voor aanwijzingen

1. Selecteer in het deelvenster Verbindingen de knop Verbinding toevoegen ![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png) om nog een dataverbinding toe te voegen.
2. Kies Microsoft Excel, selecteer het bestand **Uren.xlsx** en klik op Openen.
3. Selecteer in het deelvenster Flow de optie Uren en selecteer de voorgestelde Opschoningsstap om deze aan de flow toe te voegen.
4. Maak vanuit de werkbalk in het deelvenster Profieleen berekend veld met de naam **Cross join** en voer de waarde **1** in.
    
    ![Een tabel die het resultaat van een cross join weergeeft.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_crossjoinresults2.png "Afbeelding van het dataraster met kolommen voor Cross join en Uur")

Beide datasets hebben nu een gedeeld veld, **Cross join**, en er kan een join worden gemaakt.

1. Maak een join van de twee opschoningsstappen door **Opschonen 2** naar **Opschonen 1** te slepen en op de optie Join neer te zetten.
    
    ![Het deelvenster Flow met het Join-neerzetgebied op het moment dat Opschonen 1 naar Opschonen 2 wordt gesleept](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_clean1joinclean2.png)
2. In het profiel Join hieronder zouden de join-configuraties automatisch moeten zijn ingevuld.
    
    - Omdat we beide velden de naam **Cross join** hebben gegeven, identificeert Tableau Prep ze automatisch als het gedeelde veld en maakt de juiste Toegepaste join-componenten.
    - Het standaard Join-type is 'inner', en dat is wat we willen.
    - Deze join zal alle rijen van **Bedden** matchen met alle rijen van **Uren**, zoals we zagen in het Dataraster.
    
    ![Het deelvenster Join-profiel met verschillende elementen die volgens het onderschrift overeenkomen met de lijst erboven](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_join1profile.png)
    
    A. JOIN-component
    
    B. Join-type
    
    C. Datarasterresultaten

**Tip**: zie [Joins maken van uw data](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm#Join) voor meer informatie over het maken van joins.

We hebben de **Cross join**\-velden niet meer nodig, dus die kunnen we verwijderen.

1. Selecteer in het deelvenster Flow de optie **Join 1**, selecteer daarna het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) en voeg een Opschoningsstap toe.
2. Selecteer de velden **Cross join 1** en **Cross join** en selecteer daarna Velden verwijderen.
3. Dubbelklik op het label **Opschonen 3** en wijzig de naam van deze stap in **Matrix Beduren**.

We hebben nu de dataset Matrix Beduren, die alle bedden en uren bevat. Ook hebben we het eerste deel van het opbouwen van de dataset afgerond.

### Gebruik van patiëntbedden

Deel twee gaat over het gebruik van patiëntbedden.Allereerst maken we verbinding met de data.

1. Selecteer in het deelvenster Verbindingen de knop Verbinding toevoegen ![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png) om nog een dataverbinding toe te voegen.
2. Kies Microsoft Excel en selecteer achtereenvolgens het bestand **Patiëntbedden.xlsx** en Openen.
3. Selecteer in het deelvenster Flow de optie **Patiëntbedden** en selecteer dan de voorgestelde Opschoningsstap om deze aan de flow toe te voegen.

Omdat het bestand met de Matrix Beduren is gebaseerd op _uur_, maar Patiëntbedden is gebaseerd op _werkelijke tijd_, moeten we het uur uit de begin- en eindtijd van de patiëntbedden halen.Daarnaast willen we voor de eindtijd, als een patiënt aan het einde van de dag (middernacht, uur 24) nog in het bed ligt, aangeven dat het bed bezet is, ook al staat er geen eindtijd in de dataset.In deze nieuwe stap voegen we een berekend veld toe.

1. Klik in de werkbalk op Berekend veld maken.
2. Geef het veld de naam **Uur begin**.Voer voor de berekening `DATEPART('hour',[Start Time])` in.
3. Hiermee wordt het uur van de begintijd opgehaald.1/1/18 9:35 AM wordt dus gewoon 9.
4. Maak een ander berekend veld met de naam **Uur einde**.Voer voor de berekening `IFNULL(DATEPART('hour',[End Time]), 24)` in.

Het gedeelte `DATEPART` neemt het uur van de eindtijd over.Het gedeelte `IFNULL` wijst aan elke ontbrekende eindtijd de eindtijd 24 (middernacht) toe.

Nu zijn we klaar om een join te maken tussen het gebruik van patiëntbedden en de **Matrix Beduren**.Dit is een iets complexere join dan we eerder hebben uitgevoerd.Een inner join retourneert alleen waarden die in beide datasets aanwezig zijn.Omdat we zeker willen weten dat we alle slots van beduren behouden, ongeacht of er wel of geen patiënt in het bed lag, moeten we een left join maken.Dit gaat een heleboel nullen opleveren, maar dat is niet erg.

We moeten ook rekening houden met het tijdstip waarop een beduurslot door een patiënt (of patiënten) wordt bezet.Behalve met het bed waarin de patiënt ligt, moeten we dus ook rekening houden met de tijd.De dataset Matrix Beduren heeft maar één veld voor **Uur**, en de dataset **Patiëntbedden** heeft **Uur begin** en **Uur einde**.We gebruiken wat basislogica om te bepalen of een patiënt aan een bepaald beduurslot moet worden toegewezen: _Een patiënt wordt geacht in een bed te liggen als zijn/haar beginuur kleiner is dan of gelijk is aan (<=) het beduurslot EN zijn/haar einduur groter is dan of gelijk is aan (>=) het beduurslot._

Daarom zijn er drie join-clausules nodig om deze twee datasets op de juiste manier te matchen.

1. Maak een join tussen de stap **Opschonen 3** en de stap **Matrix Beduren**.
2. In het gebied Toegepaste JOIN-componenten zou de standaard **Uur** = **Uur einde** moeten zijn.Selecteer de JOIN-component om de operator te wijzigen van **\=** in **<=**.
    
    ![Velden met join-operators.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_joinoperator.png "Afbeelding van het wijzigen van de join-operator")
3. Selecteer de plusknop ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addvalueicon.png) rechtsboven in het gebied Toegepaste JOIN-componenten om nog een JOIN-component toe te voegen.Stel dit in op **Uur >= Uur begin.**Voeg een derde JOIN-component toe voor **Bed = Ziekenhuisbed**.
4. Selecteer in de sectie Join-type het niet-gearceerde gebied van de afbeelding naast **Matrix Beduren** om het join-type te wijzigen in een join **Links**.
    
    ![Het deelvenster Join-profiel voor Join 2 met de juiste configuratie](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_join2.png)

**Opmerking**: als u de **Matrix Beduren** naar **Opschonen 3** sleept in plaats van andersom, kan het gewenste resultaat worden verkregen door een right join te gebruiken in plaats van een left join.De volgorde waarin u de stappen sleept, is van belang voor de richting van de verbinding.De JOIN-componenten staan ook in omgekeerde volgorde. Zorg ervoor dat u de juiste logica voor het vergelijken van de uren behoudt.

Op de data is nu een join toegepast, maar we moeten nog wat onvolkomenheden uit de join verwijderen en ervoor zorgen dat de velden netjes zijn.We hebben **Uur begin** en **Uur einde** niet meer nodig.**Ziekenhuisbed** en **Bed** zijn nu ook overbodig.Tot slot betekent de waarde nul in het veld **Patiënt** in feite dat het bed leeg is.

1. Voeg in het deelvenster Flow een opschoningsstap toe, zodat we de join-data kunnen opruimen.
2. Houd Ctrl ingedrukt en klik (Command+klik op Mac) om de velden **Uur einde**, **Uur begin** en **Ziekenhuisbed** gezamenlijk te selecteren en selecteer vervolgens Velden verwijderen op de werkbalk.
3. Dubbelklik op de veldprofielkaart **Patiënt** op de **nul**waarde en typ **Niet bezet**.

We hebben nu een datastructuur met voor elk beduur een rij. Als er tijdens dat uur een patiënt in het bed lag, hebben we ook de patiëntdata.Het enige dat u nog hoeft te doen, is een uitvoerstap toevoegen en de dataset genereren.

1. Selecteer **Opschonen 4** in het deelvenster Flow, klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) en voeg vervolgens een Uitvoerstap toe.
2. Wijzig in het deelvenster Uitvoer het Uitvoertype in .csv en selecteer Bladeren.
3. Geef als naam **Matrix Beduren patiënt** op en kies de gewenste locatie voordat u Accepteren selecteert om op te slaan.
4. Selecteer de knop Flow uitvoeren onderaan het deelvenster om uw uitvoer te genereren.Selecteer Gereed in het statusdialoogvenster om het dialoogvenster te sluiten.

**Tip**: zie [Uw werk opslaan en delen](https://help.tableau.com/current/prep/nl-nl/prep_save_share.htm#Export) voor meer informatie over uitvoer en over het uitvoeren van een flow.

De uiteindelijke flow ziet er ongeveer als volgt uit:

![Het deelvenster Flow met alle voltooide stappen](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_finalflow.png)

## Analyse in Tableau Desktop

Als u Tableau Desktop wilt installeren voordat u verdergaat met deze zelfstudie, kunt u Tableau Desktop Free Edition downloaden.

Nu we de dataset in de gewenste structuur hebben, kunnen we een diepere analyse uitvoeren dan met de oorspronkelijke data.

1. Open Tableau Desktop.Selecteer in het deelvenster Verbinding de optie Tekstbestand, ga naar het bestand **Matrix Beduren patiënt.csv** en selecteer Openen.
2. Op het tabblad Databron zouden de data standaard op het canvas moeten verschijnen.Navigeer naar **Blad 1.**
3. Sleep in het venster Data het **Uur** boven de lijn tussen Meetwaarden en Dimensies, zodat dit een discrete dimensie wordt.
    
    ![Sleep een Meetwaarde-veld naar het gedeelte Dimensie om dit om te zetten in een dimensie.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hospitalbeds_dimmeasure.png)
4. Sleep **Bed** naar de container Rijen en **Uur** naar de container Kolommen.
5. Sleep **Patiënt** naar de container Kleur.

![Basisweergave van vormgegeven data in Tableau Desktop, waarin het bedgebruik per uur wordt weergegeven](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_desktopbasic.png)

Opmaak is optioneel, maar kan de afbeelding wel leesbaarder maken.

1. Selecteer de container Kleur en selecteer Kleuren bewerken.
2. Selecteer in het gebied aan de linkerkant de optie **Niet bezet**.Kies uit de vervolgkeuzelijst aan de rechterkant de het kleurenpalet Seattle-grijs.
3. Selecteer het vierde, lichtste grijs en klik op OK.
4. Selecteer de container Kleur opnieuw en klik vervolgens op de vervolgkeuzelijst Rand.Kies de tweede optie voor grijs, helemaal rechts.
5. Wijzig in de werkbalk in de vervolgkeuzelijst Formaat de optie Standaard in Breedte passend maken.
    
    ![Afbeelding van de locatie van de vervolgkeuzelijst Formaat in de werkbalk](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_desktopfitwidth.png)
6. Selecteer eerst het menu Opmaken en vervolgens Randen.
7. Selecteer voor Scheidingslijn rij de vervolgkeuzelijst Deelvenster en kies een heel lichte grijze kleur.
8. Zet de schuifregelaar Niveau bij het tweede vinkje.
9. Herhaal dit met de Scheidingslijn kolom.Stel de kleur van Deelvenster in op lichtgrijs en zet het Niveau bij het tweede vinkje.
    
    ![Een fragment met het deelvenster Opmaak, met de juiste instellingen voor de randen](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_desktopborders.png)
10. Dubbelklik op het tabblad onderaan en wijzig de naam in **Bedgebruik per uur**.

Met deze weergave kunnen we snel zien wanneer een bepaald bed bezet of vrij is.

![Een weergave van het bedgebruik per uur](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_desktopbeduse.png)

Maar we kunnen nog verder gaan en het aantal uren tellen dat elk bed onbezet was.

1. Selecteer onderaan het pictogram voor een nieuw tabblad ![Het pictogram Nieuw werkblad.](/tableau/current/nl-nl/prep/nl-nl/Img/newsheet.png) om een leeg blad te openen.
2. Sleep **Patiënt** naar Rijen.
3. Sleep **Uur** naar Kolommen.Klik met de rechtermuisknop op het veld Uur om het menu te openen.Kies Meetwaarde \> Aantal.
4. Sleep een ander exemplaar van het veld **Patiënt** van het deelvenster Data naar de container Kleur.
5. Klik met de rechtermuisknop op de as en selecteer As bewerken.Wijzig de titel in **Uren** en sluit het dialoogvenster.
6. Wijzig de naam van het tabblad in **Beduren per patiënt.**

![Een overzicht met de beduren per patiënt](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tutorial_hb_desktoppatientbeds.png)

Met deze weergave kunnen we vaststellen hoeveel onbezette beduren we hadden. Met de oorspronkelijke dataset konden we dat niet.Welke andere grafieken of dashboards kunt u maken? Probeer het nu uit, nu uw data de juiste structuur hebben.  

## Samenvatting en resources

Om deze datastructuur met Tableau Prep te kunnen bouwen moesten we de volgende acties uitvoeren:

1. Een dataset maken voor elk aspect dat we willen analyseren, in dit geval **Bedden** en **Uren**.
2. Een cross join uitvoeren op deze datasets om de dataset **Matrix Beduren** te maken met alle mogelijke combinaties van bedden en uren.
3. Een join uitvoeren op de **Matrix Beduren** met de **Patiëntbed**\-data, en daarbij zorgen dat de join alle beduurslots behield en dat de JOIN-componenten de patiëntbeddata op de juiste manier matchten met de beduurslots.

We hebben de volgende berekeningen gebruikt voor het maken van velden om joins op uit te voeren.Met de tweede en derde berekening wordt het uur uit de oorspronkelijke datum- en tijdvelden gehaald.

- **Cross join** = `1`
    - Hiermee wordt simpelweg de waarde 1 aan elke rij toegewezen
- **Uur begin** = `DATEPART('hour',[Start Time])`
    - Hiermee wordt het uur van de begintijd opgehaald.1/1/18 9:35 AM wordt dus gewoon 9.
- **Eind-uur** = `IFNULL(DATEPART('hour',[End Time]), 24)`
    - We zouden `DATEPART('hour',[End Time])` kunnen gebruiken, zoals we deden voor **Begintijd**.Hiermee wordt het uur van de eindtijd opgehaald.1/1/18 16:34 AM wordt dus gewoon 4.
    - Maar we willen wel aangeven dat het bed van een patiënt dat nog bezet is (geen eindtijd), in gebruik is en niet leeg.Daarvoor moeten we een eindtijd van 24 (middernacht) toewijzen aan elke ontbrekende eindtijd met behulp van de functie `IFNULL`.Als het eerste argument `DATEPART('hour',[End Time])` null is, zal de berekening in plaats daarvan 24 retourneren.

**Opmerking**: wilt u uw werk controleren?Download het ingepakte Tableau Prep-flowbestand ([Ziekenhuisbedden.tflx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.tflx)) en het ingepakte Tableau Desktop\-werkmapbestand ([Ziekenhuisbedden.twbx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.twbx)).

**Resources**: meer training nodig?Volg een [persoonlijke training](https://www.tableau.com/nl-nl/learn/classroom/prep).Benieuwd naar de functies die we hebben besproken?Bekijk de andere onderwerpen in de online Help van Tableau Prep.Op zoek naar meer resources?De blogpost [Tableau Prep leren gebruiken met deze lijst leermiddelen](https://www.tableau.com/nl-nl/about/blog/2018/7/master-tableau-prep-list-learning-resources-92064) is net iets voor jou.