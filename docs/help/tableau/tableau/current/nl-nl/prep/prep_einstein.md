---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6dcfd1ad6ad38c0975cd1e06933dd29aaaec8c9f61411c0f1f3c12a09e45cb7a
title: Tableau Prep-flows maken met Tableau Agent
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_einstein.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e447e076b2d3ea1e2b3d22480a5e219a3e1c6d84d148a80a81f5a0ef52c2eae8
description: Build Tableau Prep flows using Tableau Agent generative AI.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Prep-flows maken met Tableau Agent

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

_Ondersteund in Tableau Prep Builder en Tableau Prep-webauthoring in Tableau Cloud (versie 2025.2 en later) en in Tableau Server (versie 2025.3 en later)._

Tableau Agent in Tableau Prep is een generatieve AI-functie waarmee u uw data kunt opschonen en transformeren.In eerdere releases kon u Tableau Agent gebruiken om berekende velden te maken bij het maken van uw flow.Vanaf versie 2025.2 kunt u Tableau Agent gebruiken om uw data op te schonen en uw flow te maken, en hulp krijgen bij het maken van berekende velden.Deze functie is beschikbaar in Tableau Prep Builder en Tableau Prep-webauthoring in Tableau Cloud en Tableau Server (versie 2025.3 en later).

Om Tableau Agent te gebruiken, beschrijft u gewoon in natuurlijke taal wat u wilt doen, bijvoorbeeld: 'Splits het veld Vluchtgegevens op in afzonderlijke velden voor vlucht, datum, klasse en prijs' of 'Verander de waarden in het veld Besteldatum in maand'.Tableau Agent retourneert vervolgens een samenvatting van hoe u de taak kunt uitvoeren en stelt een aantal stappen voor die u op uw flow kunt toepassen. Het kan zo nodig zelfs berekeningen maken.

![Tableau Agent in Tableau Prep met een plan voor het opschonen van data in een flow.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_plan_superstore.png)

Als de mens aan het roer kunt u de voorgestelde stappen bekijken en elke stap afzonderlijk of alle stappen in het plan tegelijk toepassen.Tableau Agent voert de stappen voor u uit, bouwt uw flow op en voegt de wijzigingen toe aan het deelvenster Wijzigingen.U kunt handmatig werken met de wijzigingen die Tableau Agent aanbrengt, zoals een berekening bewerken of Ongedaan maken of Opnieuw gebruiken, zodat u altijd controle hebt over uw flow.

![Tableau Agent in Tableau Prep met toegepaste stappen en wijzigingen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_plan_superstore_applied.png)

Tableau Agent kan één actie uitvoeren, bijvoorbeeld het maken van een berekend veld, of complexere acties waarvoor meerdere stappen nodig zijn.Afhankelijk van de acties die nodig zijn om de taak te voltooien, toont Tableau Agent u de enige actie die u kunt bekijken en toepassen, of een plan wanneer complexere acties en meerdere stappen nodig zijn.Voor Tableau Agent geldt een maximum van tien stappen.Als voor de actie meer dan tien stappen nodig zijn, splits uw aanvraag dan op in meerdere vragen.

Tableau Agent ondersteunt Engels (en\_US) en een subset van andere talen.Bij het gebruik van Tableau Agent in Tableau Cloud of Tableau Server (versie 2025.3 en later) is de taal die wordt gebruikt in de generatieve AI-respons gebaseerd op de Taal in uw Mijn accountinstellingen.Als de instelling in uw Mijn accountinstellingen is ingesteld op Niet gespecificeerd wordt de taalinstelling van de browser gebruikt.

Bij het gebruik van Tableau Agent in Tableau Desktop en Tableau Prep Builder is de taal die wordt gebruikt in de generatieve AI-respons gebaseerd op de taal die is geselecteerd in het menu Help > Taal kiezen.Zie [Door AI in Tableau ondersteunde talen en landinstellingen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm#supported_language) voor meer informatie over ondersteunde talen.

## Tableau Agent en vertrouwen

Tableau Agent in Tableau Cloud is gebouwd op de [Einstein Vertrouwenslaag](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust_layer.htm) en neemt alle beveiligings-, beheer- en vertrouwensfuncties van deze laag over.Wanneer u met Tableau Agent communiceert, worden uw data en de gesprekken die naar het Large Language Model (LLM) worden verzonden, niet in het LLM opgeslagen. Bovendien worden er nooit klantdata gebruikt om het model te trainen.Wanneer u een aanvraag indient in Tableau Prep, wordt de aanvraag verzonden naar een promptsjabloon die door Tableau is gemaakt.Met de promptsjabloon wordt het LLM gevraagd een plan of een reeks stappen te maken om uw taak uit te voeren. Zo kunt u de voorgestelde stappen die Tableau Agent retourneert bekijken voordat u ze op uw flow toepast.

Tableau Agent werkt alleen met de databronnen waarmee uw flow verbonden is. Voor Tableau Prep geldt dat alleen de tabeldata voor de geselecteerde stap naar de prompt en het LLM worden verzonden, en niet alle data in uw flow.

Er zijn geen andere Tableau-databronnen bekend, dus er kunnen geen relevante inhoudsvoorstellen worden gedaan, vragen over de herkomst van data worden beantwoord of algemene kennisvragen worden beantwoord.Door de gebruiker gedefinieerde beleidsregels voor beveiliging op rij- en kolomniveau worden gerespecteerd.De data waartoe een gebruiker toegang heeft tijdens het gebruik van Tableau Agent, voldoen aan alle beveiligingsbeleidsregels op rij- of kolomniveau die u hebt ingesteld.

Wanneer u Tableau Agent voor het eerst opent, worden uw data geïndexeerd om de context te begrijpen.Hiermee kan Tableau Agent relevante resultaten retourneren op basis van uw vragen en uw databron.De informatie die wordt geïndexeerd, omvat kolomnamen, datatypen en vijf voorbeeldrijen uit de tabel waarnaar wordt verwezen in de flowstap.

Met de Einstein Vertrouwenslaag kunt u persoonlijk identificeerbare informatie (PII) maskeren voordat deze met behulp van op patronen gebaseerde datamaskering naar het LLM wordt verzonden.Met behulp van machine learning en patroonherkenningstechnieken worden PII in aanvragen vervangen door generieke tokens en vervolgens ontmaskerd met de oorspronkelijke waarden in het antwoord.Zie [Selecteer welke data u wilt maskeren](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) in de Help van Salesforce voor meer informatie over het configureren van datamaskering.Voor een extra beschermingslaag garandeert de Einstein Vertrouwenslaag dat nadat de aanvraag en het antwoord door het LLM zijn verwerkt, het LLM zowel de aanvraag als het antwoord vergeet.

Als u Tableau Agent in Tableau Server (versie 2025.3 en hoger) gebruikt, wordt de Einstein Vertrouwenslaag niet gebruikt.In plaats daarvan maakt u rechtstreeks verbinding met uw LLM-provider (Large Language Model).Zie [AI in Tableau en vertrouwen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm) voor meer informatie.

## Overwegingen rond de facturering van Tableau Agent

**Opmerking:** sinds oktober 2025 verbruikt AI in Tableau geen credits voor Einstein-aanvragen meer voor AI-gebruik.Andere services, zoals Data 360-services, kunnen nog wel andere soorten credits verbruiken.Data 360-credits omvatten Dataservice- en Flex-credits.Het type en het aantal verbruikte credits is afhankelijk van het creditmodel dat u voor uw Salesforce-organisatie hebt gekozen.Zie [Veelgestelde vragen over Einstein-aanvragen en Flex Creditcard-updates](https://help.salesforce.com/s/articleView?id=005197697&type=1) en [Factureringsoverwegingen voor controle en feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) in het Salesforce Helpcentrum voor meer informatie.

Wanneer u generatieve AI-functies gebruikt terwijl u bent verbonden met Tableau Cloud, kunnen hierbij Data 360-credits worden verbruikt als u de Einstein-functie voor dataverzameling en -opslag (ook wel Audittrail genoemd) gebruikt als onderdeel van uw AI in Tableau-configuratie.Zie [Gebruik van AI in Tableau](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage.htm) voor meer informatie.

U kunt uw creditverbruik in uw Salesforce-organisatie bekijken met behulp van vooraf gemaakte dashboards en Digital Wallet. U kunt ook verbinding maken met uw Data 360-data vanuit Tableau en visualisaties maken met behulp van de data uit Digital Wallet-tabellen. Zie [Creditverbruik weergeven](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage_view.htm) voor meer informatie.

## In Tableau Prep ondersteunde acties voor Tableau Agent

Hoewel Tableau Agent nog geen toegang heeft tot alle functies van Tableau Prep, kunt u wel met uw flow werken om deze acties handmatig uit te voeren.Tableau Agent kan bijvoorbeeld op dit moment een flow alleen lineair opbouwen.Als u uw flow wilt vertakken, moet u dit daarom handmatig doen.

Hieronder vindt u de lijst met transformatieacties die Tableau Agent momenteel kan ondersteunen.Zie [Beperkingen van Tableau Agent voor Tableau Prep](#Tableau) verderop in dit onderwerp voor informatie over de beperkingen van Tableau Agent.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><th>Transformatieactie</th><th>Ondersteund door Tableau Agent</th></tr><tr><td><p><a href="https://help.tableau.com/current/prep/nl-nl/prep_explore.htm" class="xref">Uw data onderzoeken</a></p></td><td><ul><li><p>Data filteren</p><ul><li><p>Filterberekeningen maken (als onderdeel van een flowplan)</p></li><li><p>Null-waarden filteren</p></li><li><p>Waarden filteren op Datum/Tijd-bereik</p></li><li><p>Waarden filteren op relatieve-datumfilter</p></li></ul></li><li><p>Velden verwijderen</p></li><li><p>Datatypen wijzigen</p></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/nl-nl/prep_clean.htm" class="xref">Data opschonen en vormgeven</a></td><td><ul><li><p>Snelle opschoonbewerkingen</p><ul><li><p>Hoofdletters maken</p></li><li><p>Kleine letters maken</p></li><li><p>Titlecase maken</p></li><li><p>Alle spaties verwijderen</p></li><li><p>Extra spaties verwijderen</p></li><li><p>Letters verwijderen</p></li><li><p>Getallen verwijderen</p></li><li><p>Alle leestekens verwijderen</p></li><li><p>Spaties verwijderen</p></li></ul></li><li><p>Berekeningen maken (afzonderlijk of als onderdeel van een flowplan)</p></li><li><p>Veldnamen wijzigen</p></li><li><p>Datumopmaak converteren</p></li><li><p>Waarden splitsen</p></li><li><p>Dubbele rijen identificeren</p></li><li><p>Hiaten in sequentiële data opvullen</p><ul><li><p>Stap <span class="uicontrol">Nieuwe rijen</span> maken om de ontbrekende rijen te genereren en configuratieopties in te stellen</p></li></ul></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/nl-nl/prep_pivot.htm" class="xref">Uw data draaien</a></td><td><ul><li><p>Kolommen draaien naar rijen</p></li><li><p>Rijen draaien naar kolommen</p></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/nl-nl/prep_combine.htm" class="xref">Data aggregeren, joins maken van data of data verenigen</a></td><td><ul><li><p>Aggregatiestappen maken</p></li><li><p>Waarden aggregeren en groeperen als onderdeel van de aggregatiestap</p></li></ul></td></tr></tbody></table>

## Aan de slag met Tableau Agent

Tableau Agent is beschikbaar via een gespreksvenster in de webauthoring-omgeving van een Tableau Cloud-site of Tableau Server-site (vanaf versie 2025.3) of in Tableau Prep Builder wanneer u bent aangemeld bij een Tableau Cloud-site of Tableau Server-site die is geconfigureerd om Tableau Agent in te schakelen.

Voor toegang tot Tableau Agent:

- **Tableau Cloud**: Meld u aan bij een Tableau Cloud-site waarbij Tableau+ en een verbinding met een Salesforce-organisatie met de generatieve AI-functie van Einstein zijn ingesteld om Tableau Agent in Tableau Prep te kunnen gebruiken.U moet ook machtigingen hebben om toegang te krijgen tot Tableau Agent.Zie [AI in Tableau inschakelen voor uw site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor meer informatie.
    
    - Als u Tableau+ niet hebt, maar Tableau Agent wilt uitproberen, kunt u zich [aanmelden](https://www.tableau.com/nl-nl/products/trial) voor een gratis proefperiode van Tableau Cloud, waarin Tableau Agent-functies nu zijn opgenomen.
- **Tableau Server** (versie 2025.3 en later): Meld u aan bij een Tableau Server-site waarop AI in Tableau is geconfigureerd en ingeschakeld voor Tableau Prep.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.
    
    **Opmerking**: als Tableau Server verbinding maakt met een LLM-provider via een aangepaste gateway en OAuth-verificatie gebruikt, moet u vanaf versie 2026.3 eerst een Tableau-werkmap openen op het web waarbij Tableau Agent is ingeschakeld. Start dan Tableau Agent en volg de prompts om u aan te melden bij uw LLM-gateway.Vervolgens kunt u weer naar Tableau Prep navigeren om Tableau Agent te gebruiken.
- **Tableau Prep Builder**: Meld u aan bij een Tableau Cloud-site met Tableau+ of bij een Tableau Server-site.AI in Tableau moet ook ingeschakeld zijn voor Tableau Prep.

Tableau Agent kan geen verbinding maken met uw databronnen, geen extra data voor u ophalen, geen steekproeven optimaliseren en geen invoerstappen maken.Begin daarom door verbinding te maken met uw data en de tabellen waarmee u wilt werken op het Flow-canvas te plaatsen.

### Tableau Agent gratis uitproberen in Tableau Prep

_Ondersteund in Tableau Prep Builder en Tableau Prep-webauthoring in Tableau Cloud versie 2026.3.1 en later._

Als u Tableau+ niet hebt, maar wel een bestaande Tableau Cloud-site hebt, kunt u Tableau Agent gratis uitproberen in Tableau Prep.AI uitproberen is een gratis proefversie van 60 dagen waarmee u het bouwen van flows en het transformeren van uw data in Tableau Cloud kunt verkennen met alle functies die beschikbaar zijn voor niet-proefgebruikers en die in dit onderwerp worden beschreven.

Standaard is Tableau Agent in Tableau Prep beschikbaar voor alle gebruikers op uw site.Als u wilt dat slechts een deel van uw gebruikers Tableau Agent in Tableau Prep kan testen, kunt u de toegang beperken tot specifieke gebruikersgroepen.

Buiten de proefversie is voor Tableau Agent in Tableau Prep een Tableau+-licentie vereist.Nadat de proefversie is verlopen, neemt u contact op met uw verkoopvertegenwoordiger om een Tableau+-licentie aan te schaffen en toegang te behouden.

AI uitproberen is de enige manier om Tableau Agent in Tableau Prep te testen op een bestaande Tableau-site.AI uitproberen biedt geen toegang tot andere AI in Tableau-functies, zoals Tableau Agent in webauthoring of Tableau Agent in Dashboards.De enige manier om die AI in Tableau-functies te testen, is met een proefversie van een nieuwe Tableau Cloud-site.Zie [AI in Tableau inschakelen met een Tableau Cloud-proefversie voor een nieuwe site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#GenAI_trial) voor meer informatie.

Zie [Tableau Agent uitproberen op een bestaande site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#try-tableau-agent--on-an-existing-site) voor meer informatie over het inschakelen van AI uitproberen voor Tableau Prep.

![Tableau Prep-flow met Tableau Agent en de banner voor de gratis proefversie die de resterende tijd van de proefversie aangeeft.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_tab_agent_try_AI.png)

### Tableau Agent starten

U kunt Tableau Agent starten op de werkbalk in Tableau Prep Builder of Tableau Prep-webauthoring in Tableau Cloud of Tableau Server (versie 2025.3 en hoger), of in het berekeningsdialoogvenster.Zie [Berekende velden maken met Tableau Agent](#Create) verderop in dit onderwerp voor meer informatie over het starten van Tableau Agent in het berekeningsdialoogvenster.

1. Selecteer in het deelvenster Flow het Tableau Agent-pictogram op de werkbalk naast Meldingen.
    
    **Opmerking**: Als u het pictogram niet ziet, controleer dan of u bent aangemeld bij een Tableau Cloud-site (Server > Aanmelden in Tableau Prep Builder) of een Tableau Server-site en AI in Tableau voor Tableau Prep ingeschakeld.Voor Tableau Cloud hebt u Tableau+ nodig. Daarnaast hebt u machtigingen nodig om Tableau Agent te gebruiken.
    
    ![Het deelvenster Flow in Tableau Prep met het Tableau Agent-pictogram](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_tab_agent_icon.png)
2. Wanneer het deelvenster wordt geopend, selecteert u Ik heb het begrepen om de vrijwaringsverklaring te bevestigen en aan de slag te gaan.Mogelijk moet u naar beneden scrollen om de knop te zien.
    
    ![De pagina Flow in Tableau Prep met het Tableau Agent-deelvenster.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_tab_agent_launch.png)

### Data opschonen en voorbereiden met Tableau Agent

_In het voorbeeld in dit gedeelte worden data gebruikt uit een uitdaging van [Preppin Data](https://www.preppindata.com/challenges)._

Tableau Agent is geen oneindige chatbot.Dit werkt alleen binnen uw dataset. Er wordt een specifieke reeks acties uitgevoerd rondom het opschonen en transformeren van de data in uw flow.Tableau Agent kan u bijvoorbeeld helpen bij het splitsen van velden, het draaien van data of het aggregeren van data, maar het kan geen open vragen beantwoorden zoals 'Vertel me meer over deze flow' of 'Vertel me meer over de tabel Orders'.

**Opmerking**: Tableau Agent kan momenteel de flow niet uitvoeren of het uitvoeren ervan plannen, geen uitvoerstappen maken of helpen met bepaalde soorten stappen, zoals stappen voor Een join maken, Verenigen, Script of Voorspelling.Zie [Beperkingen van Tableau Agent voor Tableau Prep](#Tableau) voor meer informatie.

1. Selecteer in het deelvenster Flow de stap waarin u Tableau Agent de opschoonactie wilt laten toepassen.Selecteer een invoer-, opschoon- of ander ondersteund staptype.
    
    Tableau Agent werkt momenteel op een stapspecifieke basis, dus u moet eerst de stap selecteren waarin u een actie wilt uitvoeren.Als u opschoonbewerkingen wilt uitvoeren op tabellen in afzonderlijke stappen, moet u dit stap voor stap doen.
2. Beschrijf in het deelvenster Tableau Agent de actie waarbij u door Tableau Agent wilt worden geholpen.
    
    ![Een Tableau Prep-flow met het deelvenster Tableau Agent geopend, waarin een gevraagde actie wordt weergegeven.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_request.png)
    
    > [!TIP]
    > 
    > Om de beste resultaten met Tableau Agent te behalen, moet u specifiek zijn in uw aanvraag en zoveel mogelijk details opgeven, zodat Tableau Agent de context beter kan begrijpen.In dit voorbeeld gebruikt onze veldwaarde twee verschillende scheidingstekens.Door de informatie '**Kun je het veld Vluchtgegevens splitsen zodat ik aparte velden heb voor Datum, Vluchtnummer, Van, Naar, Klasse en Prijs?in het veld Vluchtgegevens, worden de data 'van' en 'naar' weergegeven met een streepje.Bijvoorbeeld 'Tokio-New York'.'**in de aanvraag op te nemen, kan Tableau Agent de aanvraag beter begrijpen en de juiste acties voorstellen.
3. Wanneer uw aanvraag klaar is, klikt u op het pijltje in het tekstvak om de aanvraag door te geven aan Tableau Agent.Tableau Agent indexeert de data in de door u geselecteerde stap om uw aanvraag aan de hand van de data te evalueren.Vervolgens wordt de aanvraag doorgegeven aan een promptsjabloon, die daarna wordt doorgegeven aan het LLM waar deze wordt verwerkt, zodat een plan kan worden geretourneerd.
4. Bekijk de stappen in het plan door elke stap uit te vouwen.
    
    ![Tableau Prep-flow met daarin het deelvenster Tableau Agent met een plan voor het splitsen van een veld.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_plan.png)
5. Klik Toepassen om elke stap afzonderlijk toe te passen, of klik op Alles toepassen om Tableau Agent alle stappen in het plan te laten toepassen.
    
    ![Een Tableau Prep-flow met het Tableau Agent-deelvenster geopend, met daarin alle stappen van het plan toegepast.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_plan_apply_all.png)
6. Evalueer de uitvoer om er zeker van te zijn dat Tableau Agent heeft gedaan wat u verwachtte.Er verschijnt een groen vinkje naast elke stap die succesvol is voltooid.U kunt alle wijzigingen die worden weergegeven in het deelvenster Wijzigingen evalueren en aanpassen, en de beschrijving bijwerken die aan de stap in het deelvenster Flow is toegevoegd.
7. Blijf Tableau Agent om hulp vragen bij het opschonen van uw data, en voeg daarna een Uitvoer\-stap toe om uw flow te voltooien.
    
    ![Een Tableau Prep-flow met Tableau Agent geopend, met daarin de volgende aanvraag en actie/reactie.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_plan_next_request.png)

## Berekende velden maken met Tableau Agent

_Ondersteund in Tableau Prep-webauthoring in Tableau Cloud, Tableau Server (versie 2025.3 en hoger) en Tableau Prep Builder versie 2025.2 en hoger._

Berekende velden maken is eenvoudiger dan ooit met Tableau Agent.Start Tableau Agent in het berekeningsdialoogvenster. Beschrijf daarna gewoon een berekening en Tableau Agent maakt de formule, zodat u met één klik krachtige berekende velden aan uw Prep-flows kunt toevoegen.Voorheen was voor het maken van formules voor berekende velden kennis nodig van objecten en velden, beschikbare functies en verschillende beperkingen op basis van datatypen, formuletypen en meer.

Met Tableau Agent wordt het een stuk makkelijker om aangepaste functies te maken.Nu kunnen zowel technische als niet-technische gebruikers eenvoudig berekeningen uitvoeren in begrijpelijke taal.Dankzij de mogelijkheid om snel en efficiënt formulevelden op rijniveau en voor samenvattingen te maken op basis van beschrijvingen in natuurlijke taal, kunt u data voorbereiden. Hierdoor kunt u data eenvoudiger en sneller combineren, vormgeven en opschonen voor analyse.

## Berekende velden maken

**Opmerking**: Vanaf 2025.2 wordt er, wanneer u Tableau Agent om hulp vraagt bij een berekening, een gespreksvenster geopend waarin u vragen kunt stellen, in plaats van dat u uw vragen rechtstreeks in het berekeningsdialoogvenster kunt stellen.

1. Klik op een opschoningsstap stap in het deelvenster Flow.
2. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken of klik in een profielkaart of dataraster op het menu Meer opties![](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png). Selecteer dan Berekend veld maken > Aangepaste berekening.
    
    ![Het dialoogvenster Tableau Prep-berekening met de knop Maken met Tableau Agent.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_calc_agent_256.png)
3. Klik op Maken met Tableau Agent.Het berekeningsdialoogvenster wordt gesloten en het deelvenster Tableau Agent wordt geopend.
4. Selecteer Begrepen in het gespreksvenster om de vrijwaringsverklaring te bevestigen en aan de slag te gaan.
    
    ![De pagina Tableau Prep-flow met het Tableau Agent-deelvenster en het welkomstbericht.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_calc_pane_welcome.png)
5. Omdat u Tableau Agent vanuit het berekeningsdialoogvenster hebt geopend, zijn uw bedoelingen al ingevuld.Geef in het tekstvak van Tableau Agent een beschrijving van de berekening die u wilt uitvoeren.Geef zoveel mogelijk details om de beste resultaten te krijgen.
    
    ![Tableau Prep-flow met de Tableau Agent en een aanvraag voor een berekening.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_calc_dialog_request.png)
6. Wanneer uw aanvraag klaar is, klikt u op het pijltje in het tekstvak om de aanvraag door te geven aan Tableau Agent.
    
    ![Tableau Prep-flow met Tableau Agent met een reactie op een berekeningsaanvraag.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_calc_dialog_response.png)
    
    **Opmerking**: Als Tableau Agent geen geldige berekening kan geven, kunt u feedback geven.
7. Evalueer de uitkomst om er zeker van te zijn dat het is wat u wilt.Klik op Bewerken om het berekeningsdialoogvenster te openen en de berekening handmatig aan te passen en toe te passen. U kunt ook klikken op Toepassen; Tableau Agent voegt dan de berekening toe aan uw flow.
    
    ![Tableau Prep-flow met Tableau Agent die een nieuw berekend veld toepast.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_calc_dialog_applied.png)

### Voorbeeldberekeningen

**Opmerking**: Soms laat Tableau Agent u de voorgestelde berekening zien in het deelvenster Tableau Agent, zodat u deze kunt bekijken en toepassen, en soms wordt er alleen een samenvattende beschrijving weergegeven die u kunt toepassen en vervolgens kunt bekijken en bewerken in het deelvenster Wijzigingen.

#### Voorbeeldberekening 1:

Prompt: _Schrijf een berekening om de naam van de maand te vinden voor bestellingen in het veld Order Date._

![Het deelvenster Tableau Agent met een voorgestelde berekening om de naam van de maand uit het veld met de besteldatum te extraheren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_calc_ex1.png)

![Het berekeningsdialoogvenster met de resulterende berekening uit Tableau Agent.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_calc_dialog_result_ex1.png)

![](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_calc_month.png)

#### Voorbeeldberekening 2:

Prompt: _Schrijf een berekening om de waarden in het veld Quantity te beperken tot een maximumwaarde van 10._

![Tableau Agent met een voorgestelde berekening om de waarden in het veld Hoeveelheid te beperken tot maximaal 10.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_calc_ex2.png)

In dit voorbeeld wordt een extra prompt toegevoegd om de berekeningen te verfijnen en waarden boven de drempelwaarde te behouden.

Prompt: _Als de hoeveelheid boven de 10 ligt, vervangt deze dan door de tekst 'Boven drempelwaarde' en behoud de oorspronkelijke waarden._

![Tableau Agent met een iteratie van de prompt om de berekeningsresultaten te verfijnen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_calc_ex3.png)

![Het resultaat uit Tableau Agent waarbij de verfijnde berekening voor beperkte hoeveelheid is toegepast.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_agent_calc_result_ex3.png)

## Tips voor de beste resultaten

Tableau Agent doet zijn best om uw bedoelingen en uw data te begrijpen.Maar het is nog steeds een leerproces.Volg deze tips om Tableau Agent optimaal te laten presteren en geweldige resultaten te laten leveren.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Tip</th><th>Probleem</th><th>Wat u kunt doen</th></tr><tr><td><b>Wees expliciet met uw bedoelingen</b></td><td>Tableau Agent doet zijn best om uw bedoelingen te achterhalen, maar dit lukt niet altijd.</td><td>Als u weet dat u Tableau Agent een veld wilt laten splitsen, geef dan aan welke velden het moet maken.Als alternatief, als u wilt dat Tableau Agent een berekening maakt, kunt u proberen uw vraag te beginnen met de zin “Create a calculation that...” (Maak een berekening die...).</td></tr><tr><td><b>Verberg irrelevante velden</b></td><td>Velden met vergelijkbare namen in uw dataset kunnen verwarrend zijn voor Tableau Agent.</td><td>Verberg velden die u niet nodig hebt. Tableau Agent gebruikt verborgen velden niet.</td></tr><tr><td><b>Wees voorzichtig met synoniemen</b></td><td>Tableau Agent begrijpt veelvoorkomende synoniemen goed.De software weet bijvoorbeeld dat 'titels' en 'films' van toepassing kunnen zijn op een vakgebied dat 'bioscoopfilms' heet.Tableau Agent kent echter geen specifieke terminologie of afkortingen die u binnen uw bedrijf gebruikt.</td><td>Raadpleeg de specifieke velden waarin u geïnteresseerd bent om Tableau Agent nauwkeuriger te maken.</td></tr><tr><td><b>Gebruik specifieke terminologie in uw vragen</b></td><td>Tableau Agent kan uw databron scannen op veldnamen en data in die velden, maar de software begrijpt de data niet echt op dezelfde manier als een mens dat doet.</td><td>Hoe beschrijvender uw vraag is, hoe beter Tableau Agent het juiste antwoord kan geven.</td></tr><tr><td><b>Splits complexe taken op</b></td><td>Met Tableau Agent kunt u een stappenplan maken, maar het kan lastig zijn om meerdere complexe taken in één groot plan uit te voeren.</td><td><p>Verdeel uw taken in onderdelen en herhaal ze.Bijvoorbeeld:</p><ul><li><p>&lt;Taak 1&gt; 'Splits het veld Vluchtgegevens' op in 'Vlucht', 'Datum', 'Prijs' en 'Bestemming'.</p></li><li><p>&lt;Taak 2&gt; 'Verander het datatype voor 'Prijs' in decimaal en het veld 'Datum' in 'Datum en tijd'</p></li></ul></td></tr><tr><td><b>Stel alleen vragen over uw data</b></td><td>Tableau Agent is geen algemene chatbot.De software kan geen antwoord geven op vragen om advies, zoals 'hoe moet ik mijn data opschonen?' of op algemene vragen zoals 'welk soort kat is het beste huisdier?'</td><td>Stel vragen die gericht zijn op het uitvoeren van specifieke opschoonacties voor uw data en het itereren van de resultaten.</td></tr></tbody></table>

## Help mee om Tableau Agent te verbeteren

Tableau Agent is nog steeds een leerproces.Sommige berekeningen van Tableau Agent worden bijvoorbeeld niet op de manier geschreven die u verwacht.Wanneer dit gebeurt, helpt uw feedback over wat er mis is met de berekening Tableau Agent om steeds beter te worden en steeds nauwkeurigere berekeningen te maken.

![](/tableau/current/nl-nl/prep/nl-nl/Img/prep_en_calc_feedback.png)

## Beperkingen van Tableau Agent voor Tableau Prep

Tableau biedt krachtige tools voor de menselijke analist en Tableau Agent is daarop geen uitzondering.AI in Tableau is niet bedoeld om analisten en datadeskundigen te vervangen; deze software is er om u te ondersteunen.Uw deelname aan het proces is cruciaal.

### Verschillende vormen van analyses

Tableau Agent kan nog geen adviserende vragen verwerken, zoals 'Wat doet deze flow?' of 'Kun je deze berekening uitleggen?', en kan ook niet helpen bij het oplossen van problemen met uw flow, zoals 'Hoe los ik deze fout op?'.Vraag Tableau Agent in plaats daarvan om u te helpen met specifieke opschoontaken, zoals 'Extraheer de bankcode uit de transactiecode ' of 'Som de transacties per bank per maand op'.

### Niet-ondersteunde functies

Momenteel ondersteunt Tableau Agent een groot aantal veelvoorkomende opschoonbewerkingen die u nodig hebt.Maar we staan nog maar aan het begin.Hieronder staan enkele bewerkingen die nog niet ondersteund worden.U kunt echter altijd met de flow werken en deze taken handmatig uitvoeren.

- Een databron voor u kiezen of data toevoegen aan de flow, zoals invoerverenigingen.
- Datamodellering uitvoeren, zoals joins en verenigingen.
- Bepaalde staptypen uitvoeren, zoals voorspellingen, scripts en uitvoerstappen.
- Een antwoord geven waarvoor meer dan één stap in de flow moet worden geanalyseerd.
- De flow vertakken.Tableau Agent kan momenteel alleen lineaire stappen maken.
- Uw flow optimaliseren (helpen bij datasteekproeven of prestaties).
- Bepaalde functies uitvoeren (parameters, aanbevelingen, draaien met een zoekopdracht met jokertekens, enz.).
- Uw flow uitvoeren of plannen.
- Alle talen gebruiken.Tableau Agent ondersteunt Engels (en\_US) en een subset van andere talen.Als de veldnamen en waarden van uw databron niet in dezelfde taal zijn als de taalinstellingen van uw gebruiker of niet overeenkomen met de taal waarin u met Agent communiceert, gebruikt u de exacte veldnamen en waarden in uw aanvragen.Zie [Door AI in Tableau ondersteunde talen en landinstellingen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm#supported_language) voor informatie over de talen die Tableau Agent momenteel ondersteunt.