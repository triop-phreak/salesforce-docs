---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60a6fb9f9a4149848a8b09f8954fd7614ae1521e13c27140f3a35831312d7c95
title: Toegang tot Tableau-inhoud in Microsoft 365
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/nl-nl/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93b4226f0228a5ec6209b6a56ef9263b654ab48a58c2b2924a90554dd35e151f
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Toegang tot Tableau-inhoud in Microsoft 365

De Tableau-app voor Microsoft 365 is beschikbaar in Teams, Word en PowerPoint.Met de Teams-app kunt u aan de slag met weergaven (visualisaties) en statistieken, en deze delen via berichten, kanalen en vergaderingen.Met de Word- en PowerPoint-invoegtoepassingen kunt u schermafbeeldingen van weergaven en statistieken toevoegen aan uw documenten en dia's, en deze schermafbeeldingen vernieuwen om ze actueel te houden.Met de Excel-invoegtoepassing kunt u data uit Tableau-weergaven en gepubliceerde databronnen exporteren naar een werkblad, deze op aanvraag vernieuwen en Excel-data terug naar Tableau Cloud publiceren.

Als u de Tableau-app beschikbaar wilt maken in Microsoft 365, moet uw beheerder deze app implementeren en verbinden met uw Tableau-site.Zie [De Tableau-app instellen voor Microsoft 365](https://help.tableau.com/current/online/nl-nl/teams_set_up.htm) voor informatie over het instellen van de Tableau-app.

Opmerking: als u de taal in Tableau of Microsoft 365 hebt ingesteld op een andere ondersteunde Tableau-taal dan Engels (VS), ziet u mogelijk tekst in het Engels die niet is gelokaliseerd.

## De Teams-app gebruiken

Als uw beheerder de app niet vooraf voor u heeft geïnstalleerd, maar deze wel voor uw organisatie heeft uitgerold, kunt u de app zelf installeren.Zie [Een app toevoegen aan Microsoft Teams](https://support.microsoft.com/nl-nl/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77) in de Microsoft Teams-documentatie voor meer informatie.

De Teams-app heeft drie tabbladen: Tableau, Pulse en Configuratie.Het tabblad Tableau bevat de weergaven die u als favorieten hebt toegevoegd.Het tabblad Pulse toont de statistieken die u volgt, plus een samenvatting van de inzichten over die statistieken.Houd er rekening mee dat het tabblad Pulse alleen wordt weergegeven voor Tableau Cloud-sites.Op het tabblad Configuratie kunt u de site instellen die Microsoft Teams controleert wanneer u naar inhoud zoekt. Als u een Tableau-beheerder bent, kunt u siteconfiguraties toevoegen en verwijderen.

Als u geen favoriete weergaven hebt en geen statistieken volgt, wordt er ook geen inhoud weergegeven in de app.Meld u rechtstreeks aan bij uw Tableau-site om weergaven als favorieten toe te voegen en statistieken te volgen.Zie [Favorieten markeren](https://help.tableau.com/current/pro/desktop/nl-nl/favorites.htm) en [Statistieken volgen](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#follow-metrics) voor meer informatie.Hoewel het mogelijk is om andere soorten inhoud als favoriet toe te voegen, wordt uw favoriete inhoud (behalve de weergaven) niet weergegeven in de Tableau-app.Als u alle weergaven in een werkmap wilt zien, moet u elke afzonderlijke weergave toevoegen aan uw favorieten.

### Inhoud in Teams verkennen

Klik op het tabblad Tableau of Pulse op de kaart voor een weergave of statistiek om de volledige interactieve versie te openen.Met de interactieve weergave of statistiek kunt u meer details over de data bekijken en de data filteren op basis van verschillende dimensies of tijdbereiken.

#### Inhoud zoeken

Als u de naam van een weergave of statistiek weet, kunt u ernaar zoeken in de Tableau-app.U kunt ook de URL naar een weergave in de zoekbalk invoeren om toegang te krijgen tot specifieke inhoud of aangepaste weergaven.

1. Selecteer het zoekpictogram op het tabblad Tableau of Pulse.
    
    ![Invoervak voor zoeken in Tableau-app](/tableau/current/nl-nl/online/nl-nl/Img/teams_app_search.png)
2. Voer de naam van de weergave of statistiek in.
3. Selecteer de knop Openen naast de weergave of de statistieknaam om naar de interactieve versie te gaan.

#### Een statistiek volgen

Elke statistiek vertegenwoordigt een unieke set filters.Wanneer u een filter toepast op een bestaande statistiek, wordt een nieuwe statistiek gemaakt als er nog geen statistiek bestaat met die filters.Volg de nieuwe statistiek om deze te bekijken op uw Pulse-tabblad en in uw samenvatting met inzichten.

1. Selecteer het pictogram Volgen bij een statistiek (abonneren op deze statistiek).
    
    ![Pictogram Volgen voor een statistiek](/tableau/current/nl-nl/online/nl-nl/Img/teams_app_follow.png)
    
    U kunt de statistiek ontvolgen door de knop nogmaals te selecteren.

#### Inhoud delen

1. Selecteer het pictogram Delen in een weergave of statistiek.
    
    ![Het pictogram Delen](/tableau/current/nl-nl/online/nl-nl/Img/teams_app_share.png)
2. Selecteer de persoon, de groepschat of het kanaal dat u wilt delen.
3. Selecteer Delen.

#### Overschakelen tussen sites

1. Selecteer de sitenaam in het vervolgmenu (...) op het tabblad Tableau of Pulse.Als er meer dan één site is verbonden met de Tableau-app, wordt een lijst met sites getoond.
    
    ![Opties voor schakelen tussen sites](/tableau/current/nl-nl/online/nl-nl/Img/teams_app_switch_site.png)
2. Selecteer de site waarnaar u wilt omschakelen.

### Tableau-inhoud toevoegen aan kanalen en vergaderingen

#### Inhoud vastzetten op een kanaaltabblad

1. Ga naar het kanaal waar u Tableau-inhoud wilt vastzetten en selecteer het pictogram + om een tabblad toe te voegen.
    
    ![Opties voor het toevoegen van een kanaaltabblad](/tableau/current/nl-nl/online/nl-nl/Img/teams_app_channel_tab.png)
2. Selecteer de Tableau-app in de lijst met apps.
3. Selecteer de inhoud die u wilt vastpinnen.Als u een aangepaste weergave wilt vastzetten, selecteert u de zoekknop en voert u de URL van de weergave in.U kunt één weergave en maximaal vijf statistieken per tabblad vastzetten.Als u meer Tableau-inhoud wilt vastpinnen, moet u een tweede tabblad toevoegen.
    
    ![Tableau-weergaven en -statistieken om vast te zetten](/tableau/current/nl-nl/online/nl-nl/Img/teams_app_pin_content.png)
4. Selecteer Opslaan.
5. Als u de naam van het tabblad wilt wijzigen (optioneel), selecteert u het vervolgkeuzemenu op het tabblad en vervolgens Naam wijzigen..
    
    ![Optie voor het hernoemen van het tabblad Tableau](/tableau/current/nl-nl/online/nl-nl/Img/teams_app_rename_tab.png)

#### Tableau-inhoud toevoegen aan een vergadering

U moet eerst een vergadering maken. Vervolgens kunt u Tableau-inhoud toevoegen.U kunt geen apps van derden toevoegen wanneer u een vergadering maakt.

1. Zoek in de Kalender-app naar de vergadering waaraan u Tableau-inhoud wilt toevoegen en selecteer vervolgens Bewerken.
2. Selecteer Meer opties.
3. Selecteer Apps op de werkbalk.
4. Selecteer de Tableau-app in de lijst met apps.
5. Selecteer de inhoud die u wilt vastpinnen.
6. Selecteer Opslaan.
7. Sla de wijzigingen op naar de vergadering.
8. Nadat u de vergadering hebt gestart, selecteert u het tabblad Tableau.Hiermee wordt de Tableau-inhoud geopend in een deelvenster aan de zijkant dat alleen voor u zichtbaar is.
9. Selecteer de knop 'Delen op podium' in het deelvenster.Hierdoor wordt de inhoud zichtbaar voor andere deelnemers aan de vergadering.Houd er rekening mee dat de inhoud die u deelt, voor anderen precies zo zichtbaar is zoals u deze ziet. Dit is vergelijkbaar met de manier waarop schermdeling werkt.Als er beveiliging op rijniveau op de data is toegepast, kan iedereen in de vergadering uw weergave van de data bekijken.

### Tableau-inhoud delen in berichten

Als u de URL voor een weergave of statistiek kent, kunt u die inhoud snel delen door de URL in een bericht te plakken.De Tableau-uitbreiding voor berichten zet de koppeling om in een kaart waarop de titel van de inhoud en een miniatuur worden weergegeven, met een knop om de volledige interactieve weergave of statistiek te openen.Als u de URL van de inhoud die u wilt verzenden niet weet, kunt u zoeken naar inhoud om te delen.

1. Ga naar een bericht en selecteer het pictogram + (Acties en apps).
2. Selecteer de Tableau-app.
3. Zoek op uw Tableau-site naar de weergave of statistiek die u wilt delen.
4. Selecteer de weergave of statistiek.De kaart wordt gegenereerd. Dit kan even duren.
    
    ![Statistiekkaart in een Teams-bericht](/tableau/current/nl-nl/online/nl-nl/Img/teams_app_metric.png)
5. Verstuur het bericht.

### Tableau Pulse-samenvattingen en -meldingen ontvangen

Als u statistieken in Tableau Pulse volgt, ontvangt u naast samenvattingen over die statistieken ook eventuele meldingen voor die statistieken.Deze samenvattingen en meldingen worden verzonden in chatberichten van de Tableau-app en u ziet deze berichten ook op het tabblad Activiteit in de Tableau-app.

U configureert Tableau Pulse-samenvattingen op uw Tableau Cloud-site, niet in de Teams-app.De configuratie van uw Tableau-site wordt overgedragen naar alle kanalen waar u samenvattingen ontvangt.

- Zie [Uw startpagina en samenvattingen aanpassen](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#Grouping) voor informatie over het sorteren van de statistieken in een samenvatting.
- Zie [Uw Tableau Pulse-samenvatting beheren](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#manage-digest) voor informatie als u de frequentie van de samenvatting wilt aanpassen, alleen favoriete statistieken in een samenvatting wilt weergeven of de samenvatting wilt uitschakelen.
- Zie [Meldingen voor een statistiek uitschakelen](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm#turn-off) voor informatie als u meldingen voor specifieke statistieken wilt uitschakelen.

De samenvatting bevat maximaal 10 van de statistieken die u volgt.Als u meer dan 10 statistieken volgt, gaat u naar het tabblad Pulse in de Tableau-app om al uw statistieken te bekijken.

## De Word- en PowerPoint-invoegtoepassingen gebruiken

De Tableau-invoegtoepassing staat op het tabblad 'Start' in Microsoft Word en PowerPoint.Zie [Aan de slag met uw Office-invoegtoepassing](https://support.microsoft.com/nl-nl/office/start-using-your-office-add-in-82e665c4-6700-4b56-a3f3-ef5441996862) in de Microsoft-documentatie om te leren hoe u kunt gaan werken met een invoegtoepassing.Houd er rekening mee dat uw Microsoft 365-beheerder de Tableau-app eerst moet implementeren en koppelen aan een Tableau-site voordat u de app kunt gebruiken.

### Een visualisatie of statistiek toevoegen aan documenten en presentaties

Met de Tableau-invoegtoepassing kunt u een schermafbeelding van een visualisatie of een statistiek toevoegen aan uw documenten en presentaties.Opmerking: Tableau Pulse-statistieken zijn alleen beschikbaar voor Tableau Cloud.

Deze afbeeldingen tonen het tijdstip waarop ze zijn toegevoegd en de gebruiker die ze heeft toegevoegd. De afbeelding is gekoppeld aan de inhoud in Tableau Cloud of Tableau Server.De afbeelding is voor alle gebruikers hetzelfde. Als er dus beveiliging op rijniveau is toegepast op de data, dan toont afbeelding de dataweergave die specifiek is voor de gebruiker die de afbeelding heeft toegevoegd.Als andere gebruikers de afbeeldingskoppeling openen in Tableau Cloud of Tableau Server, zien zij de interactieve weergave of statistiek met hun eigen referenties.

1. Selecteer de Tableau-invoegtoepassing op het tabblad Start.
2. Selecteer Visualisatieafbeelding invoegen of Pulse-afbeelding invoegen.
    
    ![Voeg visualisatie- of statistiekopties toe voor de Microsoft 365-invoegtoepassing.](/tableau/current/nl-nl/online/nl-nl/Img/microsoft_365_add_in.png)
3. U kunt zoeken naar de naam van de weergave of de statistiek die u wilt toevoegen, of maak een keuze uit uw favoriete statistieken of uit de statistieken die u volgt.
4. Selecteer de optie Afbeelding invoegen in de preview van de weergave of statistiek.

Als u beschikt over de Tableau-site-URL van de inhoud die u wilt toevoegen, kunt u in plaats daarvan kiezen voor Inhoud van URL invoegen.

#### Een aangepaste weergave gebruiken om gefilterde data weer te geven

Als u een gefilterde weergave van de data wilt toevoegen, moet u een aangepaste weergave invoegen.

1. Open de weergave in Tableau Server of Tableau Cloud.
2. Filter de weergave om alleen de data weer te geven die u in de momentopname wilt opnemen en maak vervolgens een aangepaste weergave.Zie [Aangepaste weergaven gebruiken](https://help.tableau.com/current/server/nl-nl/customview.htm) voor meer informatie.
3. Open de Tableau-invoegtoepassing in Word of PowerPoint.
4. Selecteer Inhoud van een URL invoegen en plak vervolgens de URL voor de aangepaste weergave.

### Een visualisatie of statistiek vernieuwen

De afbeelding is een momentopname die is gemaakt op het moment dat u deze toevoegt.Als de afbeelding niet meer de meest recente gegevens toont, moet u deze vernieuwen.

1. Selecteer de Tableau-invoegtoepassing op het tabblad Start.
2. Selecteer Data vernieuwen.De Tableau-invoegtoepassing identificeert alle Tableau-afbeeldingen in uw document of dia's.
3. Selecteer de inhoud die u wilt vernieuwen en selecteer vervolgens Selectie vernieuwen.

## De Excel-invoegtoepassing gebruiken

Met de Tableau-invoegtoepassing voor Microsoft Excel kunt u data verplaatsen tussen Tableau en uw werkmappen.U kunt data uit Tableau-weergaven en gepubliceerde databronnen naar een werkblad halen, deze op aanvraag vernieuwen en Excel-data terug naar Tableau Cloud publiceren.

De invoegtoepassing staat op het tabblad Start in Microsoft Excel en opent in een taakdeelvenster, op dezelfde manier als de Word- en PowerPoint-invoegtoepassingen.

Opmerking: het importeren van data in Excel en het publiceren van Excel-data worden ondersteund in Tableau Cloud.Publiceren naar Tableau Cloud vanuit Excel wordt niet ondersteund op Tableau Server.

Om aan de slag te gaan selecteert u de Tableau-invoegtoepassing op het tabblad Start, kiest u uw Tableau-site en kiest u vervolgens of u data uit Tableau wilt importeren of uw Excel-data naar Tableau Cloud wilt exporteren.

### Data importeren uit Tableau

1. Open Excel en selecteer de Tableau-invoegtoepassing op het tabblad Start om het taakdeelvenster te openen.
2. Kies uw Tableau-site.
3. Selecteer een type databron.

Er zijn twee importpaden:

**Het importeren van gepubliceerde databronnen** biedt een volledige querybuilder met besturingselementen voor veldselectie en aggregatie

**Het importeren van Tableau-weergaven en URL's** levert de data zoals ze zijn, zonder extra filters.

#### Vanuit een werkblad of weergave

1. Zoek op naam of plak een URL.
2. Geef een voorbeeld van de data weer.
3. Kies welke rijen u wilt importeren.

Voor import gelden de standaard limieten voor Excel-werkbladen.Data boven die limiet worden afgekapt.Zie [Excel-specificaties en -limieten](https://support.microsoft.com/nl-nl/excel/excel-specifications-and-limits) voor meer informatie over limieten voor Excel-werkbladen.

Rijopties zijn onder meer:

- Automatisch aanpassen aan capaciteit: vult tot de standaard limieten voor Excel-werkbladen.
- Eerste N-aantal rijen
- Laatste N-aantal rijen

**Opmerking**: bij dashboards is alleen het eerste blad beschikbaar voor import.Als u een specifiek werkblad wilt importeren, navigeert u in plaats daarvan rechtstreeks naar dat werkblad.

#### Vanaf een URL

1. Plak de URL en selecteer Zoeken.
2. Bekijk een voorbeeld van de data en selecteer Data importeren uit Tableau.
3. Selecteer OK om te bevestigen.

#### Vanuit een gepubliceerde databron

1. Bevestig dat de bron is getagd als `Excel`.Alleen getagde bronnen worden weergegeven.
2. Kies de bron en selecteer Nieuwe query samenstellen.
3. Kies velden met de veldkiezer (Alles selecteren of Geen selecteren).
4. Selecteer desgewenst Geaggregeerde data opsplitsen voor details op rijniveau.Dit kan enige tijd duren of een time-out veroorzaken. Zodra aggregatie is toegepast, is desaggregatie niet meer beschikbaar.
5. Pas indien nodig veldtypen en aggregatie aan.
6. Selecteer Import configureren.
7. Bekijk het voorbeeld en selecteer vervolgens Data importeren uit Tableau.

Grote veldsets kunnen een waarschuwing voor afkapping veroorzaken.Als dit gebeurt, maakt u een kleinere gepubliceerde databron die alleen de velden bevat die u nodig hebt.

#### Grote imports beheren

Omdat de standaard limieten van Excel algemeen van toepassing zijn, kunt u uw velden in Tableau filteren, velden bijsnijden of aggregatie gebruiken in plaats van details op rijniveau om binnen de limieten te blijven.

Meetwaarden krijgen standaard aggregaties op basis van uw selecties in de veldkiezer, tenzij u eerst kiest voor desaggregatie.

Grote datasets worden in incrementele segmenten vernieuwd in plaats van via één grote aanvraag, waardoor time-outs worden voorkomen. De voortgang is zichtbaar in het taakdeelvenster.Als het uitvoeren van een query langer dan 30 seconden duurt, verschijnt er een melding en gaat het proces op de achtergrond verder.

### Data vernieuwen

- Kies Data bijwerken in het menu van de invoegtoepassing.
- Selecteer de items die u wilt vernieuwen.
- Selecteer een bestemming voor vernieuwde data.U kunt kiezen voor Vernieuwen in een nieuw blad of Vernieuwen in huidig blad. Bij deze laatste optie worden uw data overschreven.
- Selecteer Data vernieuwen.

Het resultaat van elke vernieuwing (gebruiker, tijdstempel en status) wordt weergegeven in het taakvenster van de invoegtoepassing.

### Excel-data exporteren naar Tableau Cloud

Het exporteren van Excel-data naar Tableau Cloud is afhankelijk van de API 'Verkennen in Tableau' om een webauthoringsessie vooraf te laden met uw werkbladdata.

1. Open de invoegtoepassing in Excel.
2. Kies uw Tableau Cloud-site.
3. Selecteer Data exporteren
4. Selecteer de bladen die u wilt exporteren en selecteer vervolgens Exporteren naar Tableau Cloud.
5. Als laatste stap in het exportproces controleert u de data in Tableau Cloud door Data weergeven op Tableau Cloud te selecteren.
6. Selecteer in Tableau Cloud Publiceren om uw nieuwe werkmap op te slaan.

**Opmerking**: draaitabellen, samengevoegde cellen en afbeeldingen uit Excel zijn niet compatibel met Tableau Cloud.Incompatibele inhoud wordt grijs weergegeven en blokkeert de export totdat u deze inhoud verwijdert.

#### Overwegingen bij het delen

Als u een werkmap deelt die ingesloten Tableau-inhoud bevat, worden Tableau-machtigingen niet overgedragen.Elke gebruiker die Tableau-afbeeldingen wil vernieuwen of data opnieuw wil importeren, moet de juiste machtigingen hebben voor de relevante databron of weergave.De onderliggende Tableau-datamachtigingen zijn altijd van toepassing, ongeacht of de werkmap is gedeeld.