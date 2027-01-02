---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: feb026190eb11831ac95847cabb89adbb35a8b4890635de409db5357d8a6a638
title: Verken uw data met Tableau Agent
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/nl-nl/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: abab81742f2888cf50941943e9e55262f9637243e641daee39f244c76c4cee42
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verken uw data met Tableau Agent

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

Tableau Agent is een generatieve AI-functie waarmee u uw data kunt verkennen, visualisaties kunt maken en inzichten kunt ontdekken met behulp van een gespreksassistent.Maak verbinding met een werkmap of databron en gebruik natuurlijke taal om visuele analyses uit te voeren.Gebruik Tableau Agent en de gebruikersinterface van Tableau samen om sneller inzichten te krijgen.Met Tableau Agent behoort staren naar een leeg canvas tot het verleden.

In de Tableau-authoring-ervaring kunt u het Tableau Agent-gespreksvenster in een werkblad openen.Tableau Agent kan u helpen met taken zoals:

- **Snel een analyse maken**: Tableau Agent kan analytische vragen voorstellen op basis van uw data
- **Een visualisatie maken**: "Hoeveel actiefilms heeft elke regisseur gemaakt?"
- **Het beste grafiektype voor een analyse kiezen**: "Laat mij de verdeling van de cijfers van de studenten zien"
- **Tijdreeksanalyse uitvoeren**: "In welke maand was er sprake van de grootste groei in het aantal donoren vergeleken met de maand ervoor?"
- **Berekende velden maken**: "Maak een veld dat het verschil berekent tussen de datums van het openen en sluiten van kwesties en rond af naar weken"
- **Berekeningen uitleggen**: "Leg de berekening uit van "Dagen tot werkelijke verzending"
- **Data filteren en sorteren**: "Kijk alleen naar zout water en laat mij de vissen zien met de kleinste aquariumopties"

Tableau Agent maakt visualisaties op basis van uw data, net als Laten zien in Tableau.De grafiektypen die Tableau Agent momenteel ondersteunt, zijn onder meer:

- Tekst
- Heatmap
- Staaf
- Gestapelde balk
- Lijn
- Dubbele lijn
- Gebied
- Gantt
- Boxplot
- Spreidingsdiagram
- Histogram
- Symboolkaart
- Gevulde kaart
- Boomkaart
- Taart
- Kogel
- Bel

Zie [Het juiste type kaart kiezen voor uw data](https://help.tableau.com/current/pro/desktop/nl-nl/what_chart_example.htm) voor meer informatie over Tableau-grafiektypen.

**Opmerking**: om deze functie te kunnen gebruiken, moet u zich aanmelden bij een Tableau Cloud-site met Tableau+ en moet AI in Tableau zijn ingeschakeld in uw site-instellingen.Als u Tableau+ niet hebt, maar de functies van Tableau Agent wilt uitproberen, kunt u zich aanmelden voor een gratis proefperiode van Tableau Cloud, waarin Tableau Agent-functies nu zijn opgenomen.Om uw proefversie te starten, vult u dit [formulier](https://www.tableau.com/nl-nl/products/trial) in of neemt u contact op met uw accountmanager.Raadpleeg [AI in Tableau inschakelen voor uw site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor informatie over de gratis proefversie en het configureren van AI in Tableau.  
  
Vanaf versie 2025.3 kunt u Tableau Agent ook gebruiken als u bent aangemeld bij een Tableau Server-site waarin AI in Tableau is ingeschakeld.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.  

## Tableau Agent en vertrouwen

Tableau Agent In Tableau Cloud is gebouwd op de [Einstein Vertrouwenslaag](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust_layer.htm) en neemt alle beveiligings-, beheer- en vertrouwensfuncties van deze laag over.Wanneer u met Tableau Agent communiceert, worden uw data en de gesprekken die naar het Large Language Model (LLM) worden verzonden, niet in het LLM opgeslagen. Bovendien worden er nooit klantdata gebruikt om het model te trainen.

Tableau Agent werkt alleen met de databronnen waaraan uw werkmap is gekoppeld.Er zijn geen andere Tableau-databronnen bekend, dus er kunnen geen relevante inhoudsvoorstellen worden gedaan, vragen over de herkomst van data worden beantwoord of algemene kennisvragen worden beantwoord.Door de gebruiker gedefinieerde beleidsregels voor beveiliging op rij- en kolomniveau worden gerespecteerd.De data waartoe een gebruiker toegang heeft tijdens het gebruik van Tableau Agent, voldoen aan alle beveiligingsbeleidsregels op rij- of kolomniveau die u hebt ingesteld.

Wanneer u Tableau Agent voor het eerst opent, worden uw data geïndexeerd om de context te begrijpen.Hiermee kan Tableau Agent relevante resultaten retourneren op basis van uw vragen en uw databron.De informatie die wordt geïndexeerd bevat veldmetadata, zoals veldbijschriften, veldbeschrijvingen uit opmerkingen (eerste 150 tekens) in Tableau Desktop of uit Tableau Catalog, datarollen en datatypen.Er worden ook monsters uitgevoerd met maximaal 1000 unieke veldwaarden als het datatype tekenreeks (tekst) is.

Tableau Agent gebruikt het veldbijschrift of de alias, niet de oorspronkelijke veldnaam.Als u bijvoorbeeld 'Host' wijzigt in 'Eigenaar', herkent Tableau Agent 'Eigenaar', maar wordt 'Host' mogelijk niet herkend.En als u [een alias aanmaakt](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_fieldproperties_aliases_ex1editing.htm) zoals 'Breakout' voor 'SessieType1', wordt 'Breakout' herkend, maar 'SessieType' niet.Tableau Agent kan veldbeschrijvingen indexeren die als opmerkingen zijn opgenomen.Zie [Standaardopmerkingen toevoegen voor specifieke velden](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields) voor meer informatie over het toevoegen van opmerkingen.

Met de Einstein Vertrouwenslaag kunt u persoonlijk identificeerbare informatie (PII) maskeren voordat deze met behulp van op patronen gebaseerde datamaskering naar de LLM wordt verzonden.Met behulp van machine learning en patroonherkenningstechnieken worden PII in prompts vervangen door generieke tokens en vervolgens ontmaskerd met de oorspronkelijke waarden in het antwoord.Zie [Selecteer welke data u wilt maskeren](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) of [Large Language Model-datamaskering](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) in de Help van Salesforce voor meer informatie over het configureren van datamaskering.

Voor een extra beschermingslaag garandeert de Einstein Vertrouwenslaag dat nadat de vraag en het antwoord door de LLM zijn verwerkt, de LLM zowel de vraag als het antwoord vergeet.

Als u Tableau Agent in Tableau Server (versie 2025.3 en hoger) gebruikt, wordt de Einstein Vertrouwenslaag niet gebruikt.In plaats daarvan maakt u rechtstreeks verbinding met uw LLM-provider (Large Language Model).Zie [AI in Tableau en vertrouwen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm) voor meer informatie.

## Overwegingen rond de facturering van Tableau Agent

**Opmerking:** sinds oktober 2025 verbruikt AI in Tableau geen credits voor Einstein-aanvragen meer voor AI-gebruik.Andere services, zoals Data 360-services, kunnen nog wel andere soorten credits verbruiken.Data 360-credits omvatten Dataservice- en Flex-credits.Het type en het aantal verbruikte credits is afhankelijk van het creditmodel dat u voor uw Salesforce-organisatie hebt gekozen.Zie [Veelgestelde vragen over Einstein-aanvragen en Flex Creditcard-updates](https://help.salesforce.com/s/articleView?id=005197697&type=1) en [Factureringsoverwegingen voor controle en feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) in het Salesforce Helpcentrum voor meer informatie.

Wanneer u generatieve AI-functies gebruikt terwijl u bent verbonden met Tableau Cloud, kunnen hierbij Data 360-credits worden verbruikt als u de Einstein-functie voor dataverzameling en -opslag (ook wel Audittrail genoemd) gebruikt als onderdeel van uw AI in Tableau-configuratie.Zie [Gebruik van AI in Tableau](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage.htm) voor meer informatie.

U kunt uw creditverbruik in uw Salesforce-organisatie bekijken met behulp van vooraf gemaakte dashboards en Digital Wallet. U kunt ook verbinding maken met uw Data 360-data vanuit Tableau en visualisaties maken met behulp van de data uit Digital Wallet-tabellen. Zie [Creditverbruik weergeven](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage_view.htm) voor meer informatie.

## Aan de slag met Tableau Agent

**Opmerking**: Tableau Agent wordt niet ondersteund als u een Salesforce Government Cloud-organisatie gebruikt.

Tableau Agent is beschikbaar via een gespreksdeelvenster in de omgeving voor webauthoring wanneer AI in Tableau is ingeschakeld voor uw site.In Tableau Cloud kunt u dit naar wens inschakelen voor één groep gebruikers of voor alle gebruikers in uw site.Zie [AI in Tableau configureren](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#configure-ai-in-tableau) voor meer informatie.

Tableau Agent gebruiken in:

- Tableau Cloud (Tableau+ vereist)
- Tableau Server (versie 2025.3 en hoger)
- Tableau Desktop (versie 2025.1 en hoger) wanneer u bent aangemeld bij een Tableau Cloud- of Tableau Server-site met AI in Tableau ingeschakeld voor webauthoring

In Tableau Cloud moet u ook de siterol Creator of Explorer hebben om deze functie te kunnen gebruiken.

Tableau Agent is nu ook beschikbaar voor dashboards.Met deze functie kan Tableau Agent:

- Uw dashboards analyseren en snel een samenvatting geven om dashboardgebruikers duidelijk te maken waar het dashboard over gaat
- Inzichten creëren op basis van de grafieken in het dashboard
- U de kans geven om dieper in uw data duiken door vragen te stellen in natuurlijke taal
    
    Zie [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/nl-nl/dashboard_narratives_overview.htm) voor meer informatie.

Vanaf versie 2025.1 ondersteunt Tableau Agent Engels (en\_US) en een subset van andere talen.Als uw Cloud-site, Server-site of Tableau Desktop\-toepassing is ingesteld op een taal die niet wordt ondersteund, worden de reacties van Tableau Agent in het Engels (en\_US) weergegeven.Zie [Door AI in Tableau ondersteunde talen en landinstellingen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm#supported_language) voor meer informatie over ondersteunde talen.

Begin met het maken van een nieuwe werkmap of open een bestaande werkmap.Voor nieuwe werkmappen begint u met het maken van een verbinding met uw data.Voor snellere resultaten raden wij aan Tableau Agent met extracten te gebruiken.U kunt Tableau Agent echter ook gebruiken met live databaseverbindingen en geüploade bestanden in de volgende bestandstypen:

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent ondersteunt geen kubussen.Als u gebruikmaakt van datablending, kan Tableau Agent alleen worden gebruikt met de primaire databron.

### Tableau Agent starten

Ga als volgt te werk om het gespreksvenster van Tableau Agent te openen:

1. Selecteer het Tableau Agent-pictogram op de werkbalk naast Laten zien.
    
    ![Een leeg Tableau-werkblad met de knop Tableau Agent gemarkeerd](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_icon_webauth.png)
2. Wanneer het deelvenster wordt geopend, selecteert u Ik heb het begrepen om de vrijwaringsverklaring te bevestigen en aan de slag te gaan.
    
    ![Een leeg werkblad met het Tableau Agent-gespreksvenster geopend, tekst van de vrijwaringsverklaring en de knop 'Begrepen'](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_gotit.png)

### Een visualisatie bouwen en wijzigen

Tableau Agent is geen oneindige chatbot.De software kan alleen binnen uw dataset werken en een specifieke reeks acties uitvoeren rondom analyses en het maken van visualisaties.Om uw data te begrijpen, begint Tableau Agent met het indexeren van de dataset waarmee u bent verbonden.Als u met meer dan één dataset bent verbonden, wordt er gewerkt met de geselecteerde dataset die in het datavenster wordt weergegeven.Tableau Agent werkt alleen met de primaire databron in een datablend.

**Opmerking**: als u overschakelt naar een andere databron terwijl Tableau Agent uw aanvraag verwerkt, kan dit een fout veroorzaken.Wacht tot Tableau Agent reageert voordat u de databron wijzigt. Dien vervolgens een nieuwe vraag in voor die databron.

Bij het indexeren worden de veldnamen en datatypen (zoals datum-, tekst- of numerieke velden) gescand en worden er 1000 unieke veldwaarden gesampled om een idee te krijgen van het soort data dat zich in dat veld bevindt.Er wordt periodiek opnieuw geïndexeerd wanneer er een wijziging is aangebracht, zoals het wijzigen van de naam van een veld of het maken van een nieuw berekend veld.

Nadat indexering is voltooid, biedt Tableau Agent u enkele suggesties voor vragen die u over uw data kunt stellen om u op weg te helpen. U kunt ook uw eigen vragen in het tekstvak typen en daarbij natuurlijke taal gebruiken om te beschrijven wat u wilt weten.

![Een werkblad met een visualisatie gemaakt door Tableau Agent.Het gespreksvenster is geopend en toont gemarkeerde vragen.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_web_auth_questions.png)

Nadat Tableau Agent de visualisatie heeft gemaakt, kunt u deze raadplegen en wijzigen, net als wanneer een analist een visualisatie voor u heeft gemaakt en met u heeft gedeeld.Stel meer vragen met Tableau Agent om uw data verder te onderzoeken en te verkennen, maak gebruik van Suggesties om nieuwe ideeën op te doen over vragen die u kunt stellen, of neem de touwtjes in handen en ga verder met uw eigen analyse, rechtstreeks in de Tableau-interface.

Als de visualisatie die Tableau Agent heeft gemaakt niet is wat u ervan had verwacht, kunt u aanvullende informatie opgeven door de gewenste informatie in het tekstvak te typen of door Opnieuw proberen met Tableau Agent![Knop met een gebogen pijl om voorgestelde vragen opnieuw te genereren](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_retry_button.png) te selecteren. Tableau Agent zal het LLM opnieuw raadplegen en een nieuw antwoord op uw vraag geven.

### Gebruik suggesties om uw analyse een vliegende start te geven

Of u nu nog met een leeg canvas te maken hebt of al dieper in de analyse zit, Tableau Agent kan u helpen door vragen voor te stellen waarmee u dieper in uw data kunt duiken.Selecteer voordat u begint de knop Suggesties. Tableau Agent genereert dan drie vragen die u kunt stellen over uw databron.Selecteer Opnieuw proberen met Tableau Agent![Knop met een gebogen pijl om voorgestelde vragen opnieuw te genereren](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_retry_button.png) om meer vragen te zien.

Selecteer een vraag en Tableau Agent maakt de bijbehorende visualisatie voor u.

![Een leeg canvas met het Tableau Agent-deelvenster geopend en de knop Suggesties.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_blank_slate.png)

Met suggesties kunt u dieper in uw analyse duiken terwijl u met visualisaties werkt die Tableau Agent heeft gemaakt.

Vanaf versie 2025.1 biedt Tableau Agent bovendien suggesties over hoe u de berekening in uw analyse kunt gebruiken wanneer u Tableau Agent gebruikt om een berekening te maken of te wijzigen en de berekening accepteert.

Selecteer onderaan het bevestigingsantwoord van Tableau Agent de optie Suggesties Klik op de knop en Tableau Agent stelt een aantal acties voor die u kunt ondernemen om meer inzicht te krijgen in uw data.Als u dit doet, wordt de knop Suggesties gewijzigd in de knop Opnieuw maken, zodat u terug kunt gaan en de vorige weergave opnieuw kunt maken, indien nodig.

Selecteer gewoon een optie om de voorgestelde actie toe te passen op uw visualisatie. Als deze suggesties u niet aanspreken, selecteert u gewoon Opnieuw proberen met Tableau Agent![Knop met een gebogen pijl om voorgestelde vragen opnieuw te genereren](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_retry_button.png) om meer opties te zien.

![Een visualisatie met het Tableau Agent-deelvenster geopend, waarin suggesties worden weergegeven voor de volgende stappen van de analyse.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_viz_suggestions.png)

### Berekeningen maken

Het maken van berekeningen in Tableau kan soms lastig zijn.Als u nog niet bekend bent met Tableau, weet u mogelijk niet welke syntaxis u moet gebruiken of hoe u uw berekening correct moet indelen.Tableau Agent kan het zware werk voor u doen en zorgt ervoor dat u aan uw analyses kunt blijven doorwerken.

Vraag Tableau Agent in natuurlijke taal om u te helpen een berekening te maken. Beschrijf wat u wilt doen. Tableau Agent doet het volgende:

- Opent de Berekeningseditor
- Voegt de voorgestelde syntaxis toe
- Noemt de berekening
- Geeft een uitleg van de berekening in het Tableau Agent-deelvenster zodat u de uitleg kunt beoordelen op nauwkeurigheid en u uw vaardigheden kunt vergroten

Controleer de berekening, bewerk deze indien nodig en accepteer deze.Tableau Agent voegt het nieuwe berekende veld toe aan het datavenster en de berekening is dan klaar voor gebruik in uw analyse.

Er zijn twee manieren om hulp te vragen bij berekeningen:

1. **In het gespreksvenster**: vraag Tableau Agent om berekeningen voor u te maken als onderdeel van het gesprek.Beschrijf uw berekening in natuurlijke taal en Tableau Agent doet de rest.
    
    ![Er wordt een werkblad geopend met een staafdiagram en het dialoogvenster Berekeningseditor, waarin een berekening wordt weergegeven die is gemaakt door Tableau Agent.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_calc.png)
2. **In de editor Berekeningen**: open de editor Berekeningen en selecteer het pictogram Tableau Agent![Het pictogram Tableau Agent](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_desktop_agent_icon.png).Hiermee wordt het gespreksvenster geopend, als dit nog niet is geopend.Als het gespreksvenster geopend is, typt u gewoon de beschrijving van uw berekening in het tekstvak. Tableau Agent voegt de voorgestelde syntaxis dan rechtstreeks toe aan de geopende editor Berekeningen.
    
    ![Het dialoogvenster Berekeningseditor met het Einstein-pictogram gemarkeerd](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_calc_editor.png)

#### Tips voor het maken van berekeningen

Om de beste resultaten te krijgen wanneer u Tableau Agent vraagt u te helpen met het maken van een berekening, moet u specifiek zijn.Als u wilt dat Tableau Agent een berekening voor u schrijft, gebruik dan die specifieke taal.Bijvoorbeeld (in het Engels): “Create a calculation…” (Maak een berekening…), “Write a calculation…” (Schrijf een berekening…), “Create a calculated field…” (Maak een berekend veld…) of gewoon “Calculate…” (Bereken…).

Het is ook belangrijk om te voorkomen dat u te algemeen bent.In plaats van bijvoorbeeld te zeggen: “Identify my most profitable products” (Identificeer mijn meest winstgevende producten), kunt u ook zeggen: “Calculate the profit ratio by product name” (Bereken de winstverhouding per productnaam).

Hierdoor begrijpt Tableau Agent wat u bedoelt (het maken van een berekening) en wat u bedoelt met de velden die u wilt berekenen.

#### Beschrijvingen van berekeningen

Begrijpen wat een berekening doet, is net zo belangrijk als het maken van de berekening zelf.Tableau Agent kan u daarbij helpen.

Of het nu gaat om een berekening die Tableau Agent voor u heeft gemaakt of een berekening die deel uitmaakt van uw dataset, u kunt Tableau Agent vragen de berekening uit te leggen.Bijvoorbeeld: “Explain the Business Days Between Order and Ship calculation” (Leg de berekening van het aantal werkdagen tussen bestelling en verzending uit).

Hiermee kunt u niet alleen controleren of de berekening doet wat u nodig hebt, maar kunt u met deze functie ook uw vaardigheden in het gebruik van berekende velden in uw Tableau-analyse verbeteren.

![Gespreksvenster van Tableau Agent met een beschrijving van een berekening.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_calc_description_extended.png)

#### Berekeningen bewerken

U kunt op elk gewenst moment elke berekening bewerken die Tableau Agent voor u heeft gemaakt.U kunt de berekening handmatig bewerken of u kunt Tableau Agent om hulp vragen.

Als u een berekening wilt bewerken, doet u het volgende:

1. Zoek in het gespreksvenster naar de berekening die u wilt bewerken.
2. Klik op Bewerken.
3. Breng uw wijzigingen handmatig aan in de editor Berekeningen en klik op OK of beschrijf de wijzigingen die u wilt aanbrengen in het gespreksvenster van Tableau Agent en laat Tableau Agent de wijzigingen voor u doorvoeren.
    
    ![Er wordt een visualisatie van een staafdiagram met de berekeningseditor en het gespreksvenster van Tableau Agent geopend.In het gespreksvenster is de knop Bewerken gemarkeerd.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_calc_edit.png)

Als u Tableau Agent wilt vragen een bestaande berekening in het deelvenster Data bij te werken, moet u de berekening eerst in de editor Berekeningen openen.

1. Klik met de rechtermuisknop (of Cmd+klikken op macOS) op het veld in het deelvenster Data.
2. Selecteer Bewerken.
3. Breng uw wijzigingen handmatig aan in de editor Berekeningen en klik op OK of beschrijf de wijzigingen die u wilt aanbrengen in het gespreksvenster van Tableau Agent en laat Tableau Agent de wijzigingen voor u doorvoeren.

#### Beperkingen van berekeningen

Bij het maken van berekeningen met Tableau Agent wordt de volgende functionaliteit nog niet ondersteund:

- Bij het maken van een berekening kan Tableau Agent nog geen verduidelijkende vragen stellen.Mogelijk moet u specifiek zijn of uzelf herhalen, zoals opgeven dat u 'het veld VOORNAAM wilt wijzigen in het juiste gebruik van hoofdletters' als er meer dan één veld is met het woord 'naam' in de naam.
- Beschikbare berekeningen kunnen per verbindingstype verschillen.Bepaalde datumfuncties zoals [DATUMPARSE](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_date.htm#dateparse) worden alleen ondersteund door data-extracten en een subset van mogelijke connectors.
    
    Als uw vraag betrekking heeft op een functie die niet wordt ondersteund door uw livedataverbinding, kan Tableau Agent de berekening voor u uitvoeren, maar deze krijgt dan een foutstatus.Om de berekening te kunnen gebruiken, moet u eerst een extract van uw databron maken.In sommige gevallen zijn er alternatieve functies die u kunt opvragen, zoals het gebruik van DATE in plaats van DATEPARSE.Zie [documentatie van functies](https://help.tableau.com/current/pro/desktop/nl-nl/functions_all_categories.htm) voor meer informatie over deze alternatieve benaderingen.
- Tableau Agent kan geen berekening maken en deze vervolgens automatisch gebruiken in de visualisatie. Doe dit in plaats daarvan als een proces in twee stappen.Vraag de berekening op en voeg deze toe aan het datavenster. Vraag vervolgens de visualisatie op en verwijs naar het nieuwe berekende veld met de naam.

### Werken met filters

U kunt Tableau Agent vragen om uw visualisatie te filteren met behulp van natuurlijke taal.Hoewel Tableau Agent zijn best doet om uw vraag te begrijpen en een oplossing te bieden, kan het soms uw hulp nodig hebben om het gewenste antwoord te geven.Als u bijvoorbeeld velden met een hoge kardinaliteit hebt, velden met veel waarden, kan Tableau Agent u vragen om de gewenste waarden te selecteren.

In dergelijke gevallen kunt u Filter toevoegen selecteren in het Tableau Agent-deelvenster. Tableau Agent opent vervolgens het dialoogvenster Filter voor u.Selecteer gewoon de gewenste waarden en selecteer OK om uw filter aan de visualisatie toe te voegen.

![Een visualisatiecanvas met het Tableau Agent-deelvenster waarin wordt beschreven hoe u een filter toevoegt en een dialoogvenster voor het openen van een filter.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_filter.png)

### Gespreksgeschiedenis en opnieuw maken van visualisaties

U communiceert met Tableau Agent in het gespreksvenster.In dit deelvenster biedt Tableau Agent suggesties voor analyses en wordt uw gespreksgeschiedenis voor die sessie bijgehouden.Als u een nieuwe vraag stelt, wordt de visualisatie zelf bijgewerkt, maar het gespreksvenster houdt een geschiedenis bij van al uw vragen en de antwoorden van Tableau Agent.

In het venster staan interactieve elementen zoals Opnieuw proberen met Tableau Agent![Knop met een gebogen pijl om voorgestelde vragen opnieuw te genereren](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_einstein_retry_button.png) om Tableau Agent te vragen de LLM opnieuw te raadplegen met dezelfde vraag en een andere versie van de visualisatie te maken of Opnieuw maken![De knop Opnieuw maken](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_recreate_button.png) om terug te gaan naar een eerdere visualisatie zonder de LLM te raadplegen, waarbij dezelfde resultaten behouden blijven.

Als u het gespreksvenster sluit en opnieuw opent terwijl u nog steeds in dezelfde sessie zit, blijft uw gespreksgeschiedenis behouden.Als u uw werkmap sluit, wordt het gesprek met Tableau Agent gewist.De gespreksgeschiedenis wordt niet opgeslagen en wordt de volgende keer dat u de gepubliceerde of opgeslagen werkmap opent niet weergegeven.

Tableau Agent biedt een ervaring per blad.De software heeft geen besef van andere werkbladen in uw werkmap en gesprekken kunnen niet tussen werkbladen worden gedeeld.Als u naar een nieuw blad gaat, wordt er een nieuw gesprek gestart.

Als u wilt dat Tableau Agent de context van wat u tot nu toe hebt gedaan vergeet, start dan een nieuw werkblad, zodat er geen geschiedenis in het gespreksvenster staat.

## Tips om de beste resultaten met Tableau Agent te behalen

Tableau Agent doet zijn best om uw bedoelingen en uw data te begrijpen.Maar het is nog steeds een leerproces.Volg deze tips om Tableau Agent optimaal te laten presteren en geweldige resultaten te laten leveren.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Tip</th><th>Probleem</th><th>Wat u kunt doen</th></tr><tr><td><b>Maak gebruik van schone data</b></td><td>Rommelige data zijn lastig te analyseren en Tableau Agent weet niet hoe het uw data moet opschonen of voorbereiden.</td><td><ul><li><p>Maak gebruik van <a href="https://help.tableau.com/current/pro/desktop/nl-nl/datasource_recommended.htm" target="_blank">gecertificeerde databronnen</a>.Hoe beter de datakwaliteit, hoe beter de resultaten die Tableau Agent kan leveren.</p></li><li><p>Schoon uw rommelige data op en bereid ze voor voordat u deze analyseert.</p></li><li><p>Zorg ervoor dat veldnamen beschrijvend en uniek zijn.</p></li></ul></td></tr><tr><td><b>Verberg irrelevante velden</b></td><td>Velden met vergelijkbare namen in uw dataset kunnen verwarrend zijn voor Tableau Agent.</td><td>Verberg velden die u niet nodig hebt. Tableau Agent gebruikt verborgen velden niet.</td></tr><tr><td><b>Wees voorzichtig met synoniemen</b></td><td>Tableau Agent begrijpt veelvoorkomende synoniemen goed.De software weet bijvoorbeeld dat 'titels' en 'films' van toepassing kunnen zijn op een vakgebied dat 'bioscoopfilms' heet.Tableau Agent kent echter geen specifieke terminologie of afkortingen die u binnen uw bedrijf gebruikt.</td><td>Raadpleeg de specifieke velden waarin u geïnteresseerd bent om Tableau Agent nauwkeuriger te maken.</td></tr><tr><td><b>Wees expliciet met uw bedoelingen</b></td><td>Tableau Agent doet zijn best om uw bedoelingen te achterhalen, maar dit lukt niet altijd.</td><td>Als u weet dat u wilt dat Tableau Agent een visualisatie genereert, gebruik dan aanwijzingen in uw vraag zoals 'show me' (laat zien), 'create a viz' (maak een visualisatie) of 'build a bar chart' (maak een staafdiagram).Als alternatief, als u wilt dat Tableau Agent een berekening maakt, kunt u proberen uw vraag te beginnen met de zin “Create a calculation that...” (Maak een berekening die...).</td></tr><tr><td><b>Geef aan wat u met ‘top’ bedoelt</b></td><td>Vragen over 'top producten', 'beste verkopers' en 'hoogste kwartaal' kunnen dubbelzinnig zijn voor Tableau Agent. De software weet mogelijk niet wat u precies bedoelt met 'top', 'beste' en 'hoogste'.</td><td>Geef aan hoe die woorden moeten worden gemeten en weergegeven.Probeer Tableau Agent bijvoorbeeld te vragen om u de 'top 10 producten op basis van winst' of de 'top 3 producten op basis van verkoopvolume' te laten zien.</td></tr><tr><td><b>Gebruik specifieke terminologie in uw vragen</b></td><td>Tableau Agent kan uw databron scannen op veldnamen en data in die velden, maar de software begrijpt de data niet echt op dezelfde manier als een mens dat doet.</td><td>Hoe beschrijvender uw vraag is, hoe beter Tableau Agent een relevante visualisatie kan geven.Als u weet dat uw data moeten worden geëvalueerd met een aggregatie van MEDIAN in plaats van AVERAGE, geeft u dat op.</td></tr><tr><td><b>Splits complexe taken op</b></td><td>Tableau Agent kan het datamodel niet bijwerken én een visualisatie genereren als onderdeel van één stap.</td><td><p>Verdeel uw taken in onderdelen en herhaal ze.Bijvoorbeeld:</p><ul><li><p>&lt;Taak 1&gt; "Create a calc called profit" (Maak een berekening genaamd winst)</p></li><li><p>&lt;Taak 2&gt; "Show me how profit has varied over time" (Laat mij zien hoe de winst in de loop van de tijd is veranderd).</p></li></ul></td></tr><tr><td><b>Stel alleen vragen over uw data</b></td><td>Tableau Agent is geen algemene chatbot.De software kan geen antwoord geven op adviesvragen als 'hoe moet ik mijn data analyseren?' of algemene vragen als 'welk kattenras is het beste huisdier?'</td><td>Stel vragen die gericht zijn op het analyseren van uw data en stel vervolgvragen om dieper in te gaan op de visualisatieresultaten.</td></tr></tbody></table>

## Wees de mens in het proces

Zoals bij alle AI is het belangrijk om de resultaten die u krijgt bij het gebruik van Tableau Agent te beoordelen.Tableau Agent doet zijn best om uw data en uw bedoelingen te begrijpen wanneer u vragen stelt, maar het kan zijn dat dit niet altijd lukt.

Tableau Agent probeert bijvoorbeeld een standaardwaarde te kiezen voor zaken als datumgranulariteit (zoals jaar, maand of dag) of aggregatie (zoals mediaan of gemiddelde).Als u weet welke aggregatie u wilt, kunt u dit het beste in uw vraag opgeven.

Als Tableau Agent het fout doet, kunt u uw vraag opnieuw formuleren en verduidelijken wat u wilt, of u kunt rechtstreeks met de visualisatie communiceren. U bevindt zich tenslotte in de standaard werkomgeving en hebt toegang tot alle functionaliteit van Tableau.

Met de knoppen 'duim omhoog' of 'duim omlaag' die bij elk antwoord van Tableau Agent worden weergegeven, kunt u op elk gewenst moment feedback geven op de resultaten.

![Einstein Copilot-gespreksvenster met de feedbackknoppen gemarkeerd](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_feedback1.png)

Als u op de optie 'duim omlaag' klikt, kunt u aanvullende feedback geven om de reacties van Tableau Agent te verbeteren.

![Dialoogvenster met feedbackopties voor Einstein Copilot](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_feedback2.png)

## Beperkingen van Tableau Agent

Tableau biedt krachtige tools voor de menselijke analist en Tableau Agent is daarop geen uitzondering.AI in Tableau is niet bedoeld om analisten en datadeskundigen te vervangen; deze software is er om u te ondersteunen.Uw deelname aan het proces is cruciaal.

### Verschillende vormen van analyses

Tableau Agent kan nog geen adviserende vragen verwerken, zoals 'Hoe moet ik mijn data analyseren?' of 'Is er sprake van seizoensgebondenheid in deze data?'.In plaats daarvan moet u aangeven wat u wilt zien, bijvoorbeeld: 'Wat zijn mijn verkopen in de loop van de tijd?'

### Niet-ondersteunde functies

Tableau Agent heeft nog geen toegang tot alle authoringfuncties van Tableau.Het is momenteel beschikbaar in webauthoring en Tableau Desktop (vanaf versie 2025.1) als u verbonden bent met een Tableau Cloud-site waarop Tableau+ en AI in Tableau zijn ingeschakeld in de site-instellingen, of als u verbonden bent met een Tableau Server-site (versie 2025.3 en hoger) en AI in Tableau is ingeschakeld.

Dingen die Tableau Agent momenteel niet kan, zijn onder meer:

- Een databron voor u kiezen of datamodellering uitvoeren (zoals het maken van joins of relaties)
- Datatypen, veldrollen of bijschriftnamen wijzigen
- Een visualisatie indelen, zoals velden aan de eigenschappen van een markeringskaart toevoegen.Bijvoorbeeld details of knopinfo.
- Referentielijnen toevoegen
- Velden organiseren of aanpassen met behulp van groepen, sets of parameters
- Interactiviteit creëren met elementen zoals filterbesturingen, parameters en acties
- Dashboards maken
- Grote datasets analyseren.Tableau Agent werkt niet zo goed als u honderden of duizenden velden in uw dataset hebt, vooral niet als ze soortgelijke namen hebben.Als u probeert te filteren op velden met een hoge kardinaliteit (veel verschillende waarden voor één veld), moet u in Tableau Agent mogelijk handmatig uw filterbewerkingen uitvoeren.
- Blokindexering vernieuwen na wijzigingen in het datamodel
- Alle talen gebruiken.Tableau Agent ondersteunt Engels (en\_US) en een subset van andere talen.Als de veldnamen en waarden van uw databron niet in dezelfde taal zijn als de taalinstellingen van uw gebruiker of niet overeenkomen met de taal waarin u met Agent communiceert, gebruikt u de exacte veldnamen en waarden in uw aanvragen.Zie [Door AI in Tableau ondersteunde talen en landinstellingen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm#supported_language) voor informatie over de talen die Tableau Agent momenteel ondersteunt.

## Andere artikelen in deze sectie