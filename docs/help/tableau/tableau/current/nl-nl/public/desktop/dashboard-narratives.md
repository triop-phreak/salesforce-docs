---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c350f455b6c26825acf4d39e97e729b197ed01939aa64ef8a0412e736291ecb
title: Uw dashboards verkennen met Tableau Agent
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4521e12be577def48f5c0edc05480a8fdf435ec6cd3753d54b818b87110ce58
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw dashboards verkennen met Tableau Agent

Tableau Agent in dashboards is een AI-assistent waarmee zakelijke gebruikers het volgende kunnen doen:

- Een samenvatting krijgen van waar het dashboard over gaat
- Inzichten krijgen in de visualisaties in het dashboard
- Diepgaande vragen stellen in natuurlijke taal

Als dashboardauteur kunt u elke mogelijkheid in- of uitschakelen op dashboardniveau.U kunt de dashboardinzichten ook zo configureren dat bepaalde werkbladen wel of juist niet worden opgenomen, of dat het zich alleen op bepaalde soorten inzichten richt.

Op dit moment kan Tableau Agent in dashboards u niet helpen bij het maken van een dashboard.

## Aan de slag

Voordat u Tableau Agent in dashboards kunt gebruiken, moet u een paar dingen instellen.

### Algemene vereisten

- Zorg ervoor dat uw databronnen en werkmappen zijn geoptimaliseerd voor AI-verbruik.Zie [Best practices voor Tableau Agent](https://help.tableau.com/current/online/nl-nl/web_author_einstein_best_practice.htm) voor meer informatie.
- Schakel Tableau Agent in Dashboards in voor uw site.
    
    - **Tableau Cloud**: vereist Tableau Cloud+, Tableau+ of een Tableau Cloud-proefsite.Zie [AI inschakelen in uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor meer informatie.
    - **Tableau Server** (versie 2026.3 en later): momenteel in de bètafase.Hiervoor moet u zich aanmelden en over Tableau Server+ beschikken.Als u een aangepaste gateway met OAuth-verificatie gebruikt, is Tableau Agent in Dashboards niet beschikbaar.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.
- Verleen de werkmapmachtigingen AI-toegang en Volledige dataquery aan uw dashboardgebruikers.Zie [Vereisten](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_narratives_overview.htm#prerequisites) voor meer informatie.

### Vereisten voor dashboardgebruikers

Er moet aan de volgende voorwaarde worden voldaan om als gebruiker van een dashboard toegang te krijgen tot Tableau Agent in dashboards:

- U moet zich in een dashboard bevinden.De mogelijkheden van Tableau Agent in Dashboards zijn niet beschikbaar in werkbladen of verhalen.
- U moet aangemeld zijn bij een Tableau Cloud-site met Tableau Cloud+, Tableau+, een Tableau Cloud-proefsite of een Tableau Server-site (versie 2026.3 of hoger) met Tableau Server+.Tableau Agent in Dashboards moet zijn ingeschakeld.
- U moet beschikken over de machtigingen AI-toegang en Volledige dataquery voor elke werkmap waarin u Tableau Agent in dashboards wilt gebruiken.Als u in Tableau Cloud een dashboard opent en geen toegang hebt, kunt u vanaf versie 2026.3.1 toegang aanvragen (als deze optie is ingeschakeld door uw beheerder).Er wordt rechtstreeks een e-mail naar de werkmapauteur verzonden om u toegang te verlenen.
- Het dashboard moet ten minste één visualisatie bevatten en die visualisatie mag niet leeg zijn.

**Opmerkingen**: elke mogelijkheid (Dashboardoverzicht, Dashboardinzichten en Vraag-en-antwoordfunctie voor dashboard) kan door de dashboardauteur worden in- of uitgeschakeld.Welke mogelijkheden zijn ingeschakeld, hangt af van waartoe u toegang hebt op uw dashboard.

## Dashboardgebruikers

Als dashboardgebruiker kunt u deze mogelijkheden gebruiken om een samenvatting van uw dashboards te krijgen, inzichten te krijgen en dieper in de data te duiken door uw eigen vragen te stellen.

### Dashboardoverzicht

De mogelijkheid Dashboardoverzicht helpt u te begrijpen waar het dashboard over gaat.In essentie beantwoordt deze functie de vraag: "Is dit het dashboard dat ik nodig heb voor mijn analysevraag?".

Over het algemeen is deze functie nuttiger voor nieuwe gebruikers van een dashboard, of voor gebruikers die een beknopt overzicht willen van de inhoud van het dashboard.De samenvatting kan veranderen wanneer de onderliggende data worden vernieuwd.

![Een Tableau-dashboard met Tableau Agent geopend, met daarin een overzicht van het dashboard](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_overview_264.1.png)

#### Dashboardoverzicht weergeven

1. Klik in een dashboard op het pictogram Tableau Agent ![Het pictogram Tableau Agent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_desktop_agent_icon.png) om het Tableau Agent-deelvenster te openen en klik vervolgens op Begrepen.
2. Selecteer in dat Tableau Agent-deelvenster Dashboardoverzicht ophalen.Vanaf versie 2026.3.1 kunt u ook om een overzicht vragen door in het tekstvak te typen.
    
    ![Het welkomstscherm van Tableau Agent voor dashboardgebruikers.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Als u uw dashboardoverzicht wilt vernieuwen, klikt u in het tekstvak op de plusknop (+) en selecteert u Dashboardoverzicht ophalen in het menu Acties of vraagt u om een nieuw overzicht door in het tekstvak te typen.
    
    ![Het Tableau Agent-deelvenster met het menu Acties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Dashboardinzichten

De functie Dashboardinzichten helpt u de analyse op een dashboard te begrijpen.Deze functie analyseert de specifieke visualisaties in het dashboard en biedt inzichten in natuurlijke taal op basis van de data voor elke visualisatie. Dashboardinzichten is handig voor gebruikers die meer inzicht willen in het analytische verhaal in het dashboard.Inzichten kunnen veranderen wanneer de onderliggende data worden vernieuwd.

**Opmerking:** Dashboardinzichten heeft alleen toegang tot de data die in het dashboard worden gebruikt (de data die beschikbaar zijn wanneer u het dashboard downloadt).Ongebruikte velden in uw databron zijn niet toegankelijk voor Tableau Agent en worden niet meegenomen in de inzichten die Tableau Agent genereert.

![Een dashboard met Tableau Agent geopend, met daarin een lijst met inzichten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_insights_264.1.png)

#### Dashboardinzichten ophalen

1. Als u het deelvenster Tableau Agent voor het eerst opent, klikt u in een dashboard op het pictogram Tableau Agent ![Het pictogram Tableau Agent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_desktop_agent_icon.png).Klik vervolgens op Begrepen.
2. Selecteer Dashboardinzichten ophalen.Vanaf versie 2026.3.1 kunt u ook om inzichten vragen door in het tekstvak te typen.
    
    ![Het welkomstscherm van Tableau Agent voor dashboardgebruikers.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Voer een van de volgende handelingen uit als u zich op een bestaand dashboard bevindt en al een Dashboardoverzicht hebt aangevraagd:
    
    - Klik op de plusknop (+) en selecteer Dashboardinzichten ophalen in het menu Acties.
    - Vraag om dashboardinzichten door in het tekstvak te typen.
        
        ![Het Tableau Agent-deelvenster met het menu Acties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Vraag-en-antwoordfunctie voor dashboard

Met de vraag-en-antwoordfunctie voor dashboard kunt u dieper duiken in de data op uw dashboard en in de onderliggende databron.U kunt het tekstvak gebruiken om vragen over uw data te stellen in natuurlijke taal.

#### Ondersteunde soorten vragen

Er zijn verschillende hoofdacties beschikbaar in Tableau Agent die vragen en verzoeken van gebruikers ondersteunen, waaronder:

- **Uitsplitsen met dimensies**: "Laat me de uitsplitsing zien van de opnames op de afdeling Spoedeisende hulp op basis van specialisme en triage."
- **Filteren op dimensies of meetwaarden**: "Hoeveel van die bezoeken hadden betrekking op patiënten jonger dan 18 jaar die uiteindelijk werden opgenomen?"
- **Werken met datums**: "Wat was de gemiddelde wachttijd in de eerste week van juni 2025?"
- **Meerdere meetwaarden en dimensies vergelijken**: "Hoe verhouden onze CSAT-scores zich per locatie tot de wachttijden voor mei, juni en juli dit jaar versus vorig jaar?"
- **Door data ondersteunde hypothesen verkrijgen over waarom iets is gebeurd**: "Waar werden de verbeterde CSAT-scores in Meadowbrook in mei door beïnvloed?"
- **Inzoomen op de details**: "Hoeveel van de hoge CSAT-scores hadden betrekking op diensten waarbij een therapiehond aanwezig was?"

Vermijd vragen die betrekking hebben op algemene kennis of over factoren die niet in het dashboard zijn opgenomen.Tableau Agent kan een vraag als 'Wordt mijn winst beïnvloed door de aandelenmarkt?' bijvoorbeeld niet nauwkeurig beantwoorden als uw databron geen data over voorraden bevat.

![Een Tableau-dashboard met Tableau Agent geopend, met daarin tekst- en tabelresultaten als antwoord op een vraag over de data.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_Q_A_264.1.png)

#### Steekproeven van datawaarden

Om reacties te verbeteren, moet Tableau Agent niet alleen de veldnamen van uw dataset begrijpen, maar ook de specifieke tekstwaarden in de desbetreffende velden.Wanneer u Tableau Agent start, wordt vanaf versie 2026.3.1 automatisch een steekproef van uw data uitgevoerd.

**Hoe steekproeven werken**

1. **Automatisch scannen op de achtergrond**: wanneer u Tableau Agent opent in een dashboardsessie, begint Tableau Agent op de achtergrond met het uitvoeren van steekproeven van tekstvelden.Nadat een steekproef van data is uitgevoerd, worden de datawaarden in de cache geplaatst en opnieuw gebruikt voor volgende sessies om de prestaties te optimaliseren. Na 24 uur (of wanneer de structuur van de databron verandert) wordt er automatisch opnieuw gescand.
2. **Statusmeldingen**: Tableau Agent geeft tijdens het scannen een in-line indicatie weer.Deze indicatie verdwijnt automatisch nadat het scannen is voltooid.
3. **Onmiddellijke interactie**: u hoeft niet te wachten tot de steekproef is voltooid voordat u een vraag kunt stellen.Als u echter wacht tot het scannen is voltooid, zijn de antwoorden mogelijk beter.

**Van welke data wordt een steekproef genomen?**

- **Tekstdimensies**: maximaal 50 categorische/tekstdimensies per databron.
- **Waardelimiet**: maximaal 100 verschillende steekproefwaarden per tekstveld.
- **Uitgesloten velden**: verborgen velden, ID-/sleutelkolommen (bijvoorbeeld velden die eindigen op \_id of \_uuid), numerieke meetwaarden en datums worden uitgesloten.
- **Beveiliging en beveiliging op rijniveau**: steekproeven worden strikt uitgevoerd met uw eigen actieve gebruikersreferenties, zodat beveiliging op rijniveau behouden blijft.Niet-geautoriseerde waarden worden nooit in een steekproef opgenomen of zichtbaar gemaakt.

#### Filters

Vanaf versie 2026.3 kan Tableau Agent relevante dashboardfilters voorstellen in de vorm van een Filterchip voor meer context wanneer u een vraag stelt in het tekstvak.

**Wat een filterchip bevat**:

- **Inbegrepen**: filters met een zichtbaar besturingselement op het dashboard (inclusief parameterbesturingselementen die een visualisatiefilter beïnvloeden of aansturen) of filters die worden gedeeld door meerdere dashboardbladen.
- **Uitgesloten**: lokale visualisatiefilters zonder zichtbaar UI-besturingselement of die niet door meerdere bladen worden gedeeld.Lokale visualisatiefilters worden echter nog steeds op de achtergrond als context doorgegeven aan de AI-engine.

**Opmerking**: Tableau Agent gebruikt alle filters in het dashboard bij het maken van dashboardoverzichten of inzichten.

![Het Tableau Agent-deelvenster met de filterchip in het tekstvak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_qa_filter_chip.png)

- Klik in het tekstvak op de Filterchip om de lijst met inbegrepen filters te bekijken.
- U kunt dashboardcontextfilters overschrijven als uw vraag verwijst naar een veld voor die specifieke visualisatie.
- De contextfilters worden vastgelegd op basis van een momentopname van de werkmapstatus op het moment dat de vraag wordt ingediend, de filters worden niet live bijgewerkt.Als u een filter wijzigt nadat u een vraag hebt gesteld, maar voordat u antwoord krijgt, weerspiegelt het antwoord de filterstatus op het moment van indienen en hoort de chip dit aan te geven.
- Klik op de X op de filterchip als u deze filters niet als context voor uw aanvraag wilt opnemen.

#### Vragen stellen over uw data

1. Als u het deelvenster Tableau Agent voor het eerst opent, klikt u in een dashboard op het pictogram Tableau Agent ![Het pictogram Tableau Agent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_desktop_agent_icon.png).Klik vervolgens op Begrepen.
2. Typ uw vraag in natuurlijke taal in het tekstvak.
    
    **Opmerking**: voor de vraag-en-antwoordfunctie voor dashboards moet u beschikken over de machtigingen AI-toegang en Volledige dataquery.Als uw beheerder dit heeft ingeschakeld, kunt u vanaf versie 2026.3.1 rechtstreeks toegang aanvragen in het Tableau Agent-deelvenster.Er wordt automatisch een e-mail naar uw werkmapauteur verzonden om u toegang te verlenen.Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm#DashboardAgent) voor meer informatie.

Tableau Agent retourneert een antwoord in de vorm van een tabel of zelfs een visualisatie (versie 2026.3 en later) die u met de muis kunt aanwijzen om knopinfo voor de markeringen te bekijken.

![Het Tableau Agent-deelvenster met een visualisatie in het antwoordvenster.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Gebruik de optie Pop-out ![Pop-outpictogram van het Tableau Agent-deelvenster.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_qa_popout_icon.png) (versie 2026.3 en later) bovenaan het Tableau Agent-deelvenster om het deelvenster los te koppelen naar een zwevend venster.
    
    ![Tableau Agent-deelvenster weergegeven als losgekoppeld van het deelvenster in een zwevend venster.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_qa_popout.png)
- Als het antwoord te lang duurt, kunt u in het tekstvak op de optie Aanvraag stoppen (versie 2026.3 en hoger) klikken en uw vraag opnieuw stellen.
    
    ![Het Tableau Agent-deelvenster met de optie Aanvraag stoppen in het tekstvak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_qa_stop_request.png)
- Als het antwoord onjuist is en u problemen met het antwoord wilt oplossen, kunt u de technische details kopiëren en naar uw beheerder sturen.Zie [Problemen met Tableau Agent-resultaten oplossen](#Troubleshoot-results) voor meer informatie.

## Dashboardauteurs

**Tip**: optimaliseer uw data voor LLM-verbruik om de beste resultaten uit Tableau Agent te halen.Zie [De kwaliteit van de respons voor de Vraag-en-antwoordfunctie voor dashboard verbeteren](#improve_response) en [Best practices voor Tableau Agent](https://help.tableau.com/current/online/nl-nl/web_author_einstein_best_practice.htm).

Tableau Agent kan u niet helpen om zelf een dashboard te bouwen, deze functie dient gebruikt te worden op een bestaand dashboard.Voor toegang tot Tableau Agent in dashboards navigeert u naar een dashboardtabblad in de ontwerpomgeving van een werkmap en klikt u op het pictogram Tableau Agent ![Het pictogram Tableau Agent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_desktop_agent_icon.png) in de werkbalk.Het deelvenster wordt dan geopend.Accepteer de disclaimer om verder te gaan.

Wanneer het deelvenster Tableau Agent is geopend in een dashboard, hebt u meerdere opties.U kunt:

- Op een knop klikken om het dashboardoverzicht of de inzichten te bekijken
- Vragen om een overzicht of inzichten (versie 2026.3.1 en later) of vragen stellen over uw data met gebruik van het tekstvak
- De Tableau Agent-instellingen configureren

### Tableau Agent in dashboards inschakelen voor gebruikers

Om uw dashboardgebruikers toegang te geven tot Dashboardoverzicht, Dashboardinzichten en Vraag-en-antwoordfunctie voor dashboard, moet u aan hen machtigingen verlenen voor AI-toegang en Volledige dataquery.Door deze machtigingen aan uw gebruikers te verlenen, zijn alle mogelijkheden standaard ingeschakeld en beschikbaar op het dashboard.

Als de beheerder dit heeft ingeschakeld, kunnen gebruikers vanaf versie 2026.3.1 ook rechtstreeks toegang aanvragen in het Tableau Agent-deelvenster in Tableau Cloud.Wanneer ze op de knop Toegang aanvragen klikken, wordt er automatisch een e-mail verzonden naar de dashboardauteur als deze optie voor uw site is geconfigureerd.Zie [AI in Tableau configureren](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#configure-ai-in-tableau) voor meer informatie.

U kunt de mogelijkheden van Tableau Agent per dashboard aanpassen en elke mogelijkheid naar wens in- en uitschakelen.

1. Klik in een dashboard in de ontwerpmodus op het pictogram Tableau Agent ![Het pictogram Tableau Agent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_desktop_agent_icon.png) om Tableau Agent te openen.Als dit de eerste keer is dat u het deelvenster opent, klikt u op Begrepen.
2. Klik onderaan het deelvenster Tableau Agent op Instellingen configureren.
    
    ![Het deelvenster Tableau Agent met het welkomstbericht en de knoppen Dashboardoverzicht ophalen en Dashboardinzichten ophalen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. Selecteer voor elke mogelijkheid de wisselknop naast Tonen op dit dashboard.
    
    ![Het Tableau Agent-deelvenster Instellingen configureren wanneer dit vanuit een dashboard wordt geopend.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_configure_settings_264.1.png)

### De kwaliteit van de respons voor de Vraag-en-antwoordfunctie voor dashboard verbeteren

_Ondersteund in Tableau Cloud (Tableau Cloud+ of Tableau+) versie 2026.2.6 en hoger_

Tableau Agent kan meer nauwkeurige, organisatiespecifieke antwoorden geven tijdens de Vraag-en-antwoordfunctie voor dashboard als u bedrijfsvoorkeuren configureert om de metadata van databronnen te beheren die beschikbaar zijn voor de agent.

Met bedrijfsvoorkeuren kunt u regels, instructies of standaardgedrag opgeven om Tableau Agent te helpen bedrijfsspecifieke vragen over uw databronnen te beantwoorden (zoals 'producten zijn op voorraad wanneer quantity\_on\_hand positief is' of 'jaar standaard instellen op boekjaar').Bedrijfsvoorkeuren leggen uit hoe een bedrijf gebruikmaakt van data.

Bedrijfsvoorkeuren zijn van toepassing op werkmapniveau.Wanneer u bedrijfsvoorkeuren uploadt naar een werkmap, verwijst Tableau Agent naar het document met bedrijfsvoorkeuren voor elk dashboard dat aan die werkmap is gekoppeld.

**Opmerking**: vanaf versie 2026.3.1 kunt u bedrijfsvoorkeuren op werkmapniveau rechtstreeks in uw werkmap uploaden, fouten hierin bekijken en bewerken.

#### Niveaus van bedrijfsvoorkeuren

Vanaf versie 2026.3 kan Tableau Agent in Dashboards integreren met Tableau Knowledge om algemene bedrijfsvoorkeuren op te nemen.Tableau Knowledge is een zakelijke oplossing voor kennisbeheer waarmee AI-agents de data en bedrijfscontext van uw organisatie kunnen begrijpen door Tableau Cloud-inhoud en bedrijfskennis te verbinden in live kennisdiagrammen.Zie [Over Tableau Knowledge](https://help.tableau.com/current/online/nl-nl/tableau_knowledge_about.htm) voor meer informatie.

**Opmerking**: Tableau Knowledge moet zijn ingeschakeld in de site-instellingen om Tableau Agent in Dashboards in staat te stellen algemene bedrijfsvoorkeuren op te nemen die zijn gedefinieerd in Tableau Knowledge.Tableau Knowledge is alleen beschikbaar in Tableau Cloud.Zie [AI inschakelen in uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor meer informatie.

Bedrijfsvoorkeuren kunnen worden toegepast op globaal niveau (via Tableau Knowledge) of op werkmapniveau:

**Algemene bedrijfsvoorkeuren** (Tableau Knowledge):

- Rechtstreeks gemaakt en beheerd in Tableau Knowledge om toe te passen op een volledig kennisdiagram.
- Tableau Agent gebruikt algemene bedrijfsvoorkeuren bij het verwerken en beantwoorden van aanvragen van gebruikers als de werkmap als knooppunt in het kennisdiagram is opgenomen en dat diagram het standaard diagram is.
    
    Algemene voorkeuren die in Tableau Knowledge zijn gedefinieerd, worden door Tableau Agent gebruikt tijdens het routeren en uitvoeren van query's, maar worden niet weergegeven bij het ophalen of bekijken van de lijst met bedrijfsvoorkeuren op werkmapniveau in Tableau.

**Bedrijfsvoorkeuren op werkmapniveau**:

- Rechtstreeks naar een specifieke werkmap geüpload vanuit Tableau Agent in Configuratie-instellingen.
- Tableau Agent gebruikt deze voorkeuren bij het reageren op query's in de dashboards van die werkmap.
- Bedrijfsvoorkeuren voor werkmappen zijn zichtbaar en toegankelijk wanneer u de lijst met voorkeuren in de werkmapinstellingen opvraagt of beheert.
- Wanneer u bedrijfsvoorkeuren uploadt naar een werkmap, verwijst Tableau Agent naar het document met bedrijfsvoorkeuren voor elk dashboard dat aan die werkmap is gekoppeld.
- Als uw site gebruikmaakt van Tableau Knowledge, verwerkt Tableau Knowledge automatisch bedrijfsvoorkeuren op werkmapniveau wanneer de werkmap wordt gepubliceerd en worden deze opgenomen in het werkmapknooppunt als dit deel uitmaakt van het kennisdiagram.

#### Vereisten voor bestanden met bedrijfsvoorkeuren

**Opmerking**: als u een bestand met bedrijfsvoorkeuren wilt uploaden, moet u beschikken over de machtiging AI-toegang voor de werkmap en over schrijf-/bewerkingsmachtigingen voor de onderliggende werkmap of gepubliceerde databron (PDS).

Wanneer u een bestand met bedrijfsvoorkeuren maakt, zorg er dan voor dat het aan de volgende vereisten voldoet:

- **Bestandsindelingen**: de bestandstypen .txt (tekstbestanden) en .md (Markdown-bestanden) worden ondersteund.
    
    **Opmerking**: uploads van globale documenten naar Tableau Knowledge bieden ook ondersteuning voor .pdf-, .docx- en .csv-bestanden.
- **Structuur**: begin elk voorkeursitem op een nieuwe regel die begint met #.Tableau Agent leest dit regelitem als de koptekst.Alle tekst na de koptekst tot de volgende # wordt behandeld als onderdeel van die voorkeur en telt als één voorkeur.
- **Itemlimiet**: ondersteunt maximaal 50 voorkeuren (of maximaal 8000 tekens).
    
    **Opmerking**: de limiet van 8000 tekens begint bij de eerste geldige voorkeurskoptekst en is inclusief witruimte (voorwerk uitgesloten).Als een bestand meer dan 8000 tekens bevat, worden voorkeuren op volgorde geladen tot aan die limiet.Bovendien mag de totale bestandsgrootte (inclusief voorwerk) niet groter zijn dan 500 kB.
- **Metadata van koptekst** (optioneel): u kunt bovenaan het bestand een YAML-blok met voorwerk tussen drie koppeltekens (---) plaatsen waarin u het gebruik beschrijft.Dit blok wordt opgeslagen als onderdeel van het bestand, maar het wordt genegeerd door Tableau Agent.

Om u te helpen bij het maken van een bestand met bedrijfsvoorkeuren, kunt u een voorbeeldbestand downloaden en dit als sjabloon gebruiken door de voorgestelde inhoud te vervangen door uw eigen inhoud.

![Voorbeeld van een Markdown-bestand met voorbeelden van bedrijfsvoorkeuren die door Tableau Agent wordt gebruikt in de Vraag-en-antwoordfunctie voor dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_business_preferences_sample.png)

#### Tips voor het maken van bedrijfsvoorkeuren

Volg deze richtlijnen bij het maken van uw document met bedrijfsvoorkeuren:

- **Houd het kort**: schrijf beknopte, eenvoudige instructies zodat de agent niet in de war raakt.
- **Neem bedrijfsspecifieke kennis op**: definieer domeinspecifieke regels, unieke terminologie of aangepaste statistieken (bijvoorbeeld 'standaardjaar naar boekjaar').
- **Wees expliciet en specifiek**: beschrijf unieke domeinlogica op duidelijke wijze.Verwijs naar exacte veldnamen en geef aan hoe berekeningen worden toegepast, zodat Tableau Agent niet hoeft te raden wat uw schema of semantische model is.
- **Conflicten vermijden**: de agent kan verward raken als u bedrijfsvoorkeuren op werkmapniveau maakt die in strijd zijn met de algemene bedrijfsvoorkeuren die zijn gedefinieerd in Tableau Knowledge.
- **Vermijd dubbelzinnigheid**: verwijder dubbele of overlappende regels.Maak elk regelitem uniek zodat Tableau Agent deze consistent kan toepassen.
- **Splits complexe instructies op**: splits logica met meerdere stappen of ingewikkelde logica op in een lijst afzonderlijke voorkeuren om de nauwkeurigheid van antwoorden te verbeteren.

Zie Bedrijfsvoorkeuren maken in [Best practices voor Tableau Agent](https://help.tableau.com/current/online/nl-nl/web_author_einstein_best_practice.htm#create-business-preferences) voor meer tips en best practices.

#### Overwegingen en beperkingen

- Publiceer de werkmap om het geüploade document met bedrijfsvoorkeuren op te slaan als onderdeel van uw configuratie-instellingen.Als het werkmapknooppunt ook in Tableau Knowledge bestaat, worden de bedrijfsvoorkeuren op werkmapniveau daar eveneens bijgewerkt.Geüploade bestanden worden niet opgeslagen wanneer u een concept sluit.
- Als u vanuit Tableau Desktop een nieuwe update publiceert naar Tableau Cloud, wordt het bestand met bedrijfsvoorkeuren verwijderd.Download eerst het bestand met bedrijfsvoorkeuren voordat u updates publiceert en upload het vervolgens opnieuw.
- Ongedaan maken en Opnieuw uitvoeren worden momenteel niet ondersteund.Als u het verkeerde bestand uploadt, kunt u Ongedaan maken niet gebruiken om de vorige staat te herstellen.U moet uw bewerkingssessie annuleren en deze opnieuw openen om een ander bestand te uploaden.
- Documenten met bedrijfsvoorkeuren zijn momenteel alleen van toepassing op de mogelijkheid Vraag-en-antwoordfunctie voor dashboard.

#### Bedrijfsvoorkeuren uploaden of beheren

1. Klik in een dashboard in de ontwerpmodus op het pictogram Tableau Agent ![Het pictogram Tableau Agent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_desktop_agent_icon.png) om Tableau Agent te openen.Als dit de eerste keer is dat u het deelvenster opent, klikt u op Begrepen.
2. Klik onderaan het deelvenster Tableau Agent op Instellingen configureren.
3. Controleer onder Vraag-en-antwoordfunctie voor dashboard of de instelling Tonen op dit dashboard is ingeschakeld.
    
    ![Het deelvenster Instellingen configureren van Tableau Agent met de configuratieopties voor Bedrijfsvoorkeuren van de Vraag-en-antwoordfunctie voor dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. Klik onder Bedrijfsvoorkeuren configureren op Bewerken.
5. Voer in het dialoogvenster Bedrijfsvoorkeuren voor werkmappen een van de volgende handelingen uit:
    
    - **Een voorbeeld downloaden**: klik op de vervolgkeuzepijl naast Bestand uploaden en selecteer Een voorbeeld downloaden om een sjabloon te downloaden die laat zien hoe u uw voorkeurenbestand kunt structureren.
    - **Een bestand uploaden**: selecteer Bestand uploaden, selecteer uw .txt- of .md-bestand en klik op Openen.
    - **Bestand downloaden**: klik op de vervolgkeuzepijl naast Bestand uploaden en selecteer Bestand downloaden.
    - **Een bestaand bestand vervangen**: klik op Bestand uploaden om het bestaande bestand te vervangen.
    - **Bedrijfsvoorkeuren verwijderen**: klik op het pictogram Verwijderen om het geüploade voorkeurenbestand te verwijderen.
        
        ![Het dialoogvenster Bedrijfsvoorkeuren voor werkmappen met geüploade bedrijfsvoorkeuren met fouten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. Publiceer uw dashboard om het geüploade bestand op te slaan in de werkmap.

### Inzichtinstellingen configureren

Klik op Instellingen configureren onderaan het deelvenster om het deelvenster Configureren te openen en de standaardinstellingen voor Dashboardinzichten aan te passen.

**Werkbladen**

Bij Opgenomen visualisaties ziet u alle werkbladen in het dashboard.Wis het selectievakje voor visualisaties die u niet wilt laten meewegen door de mogelijkheid Dashboardinzichten.

![Het configuratiescherm van Tableau Agent-dashboardinzichten met de sectie met opgenomen visualisaties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**Typen inzichten**

Tableau Agent ondersteunt een aantal typen inzichten.Als Tableau Pulse is ingeschakeld op de Tableau Cloud-site, zijn er extra typen inzichten beschikbaar.Niet alle typen inzichten worden voor alle visualisaties geëvalueerd.Tijdvergelijkingen zijn bijvoorbeeld alleen beschikbaar als er een doorlopende-datumdimensie aanwezig is.

In het gedeelte Typen inzichten wordt aangegeven naar welke beschrijvende analyses Tableau Agent in elke visualisatie zoekt. Als u een specifiek inzicht niet in de uitvoer wilt opnemen, schakelt u het selectievakje voor dat inzichttype uit.Als u een selectievakje uitschakelt, wordt dat type inzicht voor het hele dashboard uitgesloten van beoordeling.U kunt geen inzichttypen configureren voor een specifieke visualisatie.

![Het configuratievenster voor Tableau Agent-dashboardverhalen met de beschikbare inzichttypen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_narratives_config_included_insights.png)

Klik op het informatiepictogram in de gebruikersinterface of raadpleeg het gedeelte Dashboardinzichten in [Tableau Agent in dashboards](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_narratives_overview.htm) voor meer informatie over de werking van elk type inzicht.

### Uw uitvoer testen

Dashboardauteurs kunnen Tableau Agent in dashboards gebruiken in de ontwerpomgeving.Zo kunt u gemakkelijk controleren of een dashboard de verwachte analyse presenteert en een duidelijk dataverhaal vertelt.

Het is ook belangrijk om de uitvoer te testen om er zeker van te zijn dat alles er naar behoren uitziet als u deze functie wilt inschakelen voor uw klanten.

## Tips voor de beste resultaten

- Gebruik de checklist [Best practices voor Tableau Agent](https://help.tableau.com/current/online/nl-nl/web_author_einstein_best_practice.htm) om ervoor te zorgen dat uw databron, werkmappen en dashboard zijn geoptimaliseerd voor Tableau Agent.
- Upload bedrijfsvoorkeuren om de kwaliteit van de antwoorden voor de Vraag-en-antwoordfunctie voor dashboard te verbeteren.
- Vermijd dubbele veldnamen.Dubbele of te veel op elkaar lijkende veldnamen kunnen verwarring veroorzaken bij Tableau Agent, deze weet dan niet welk veld moet worden doorzocht.Zorg ervoor dat veldnamen uniek, onderscheidend en beschrijvend zijn.
- Vermijd bijzonder complexe dashboards.Een eenvoudig rasterontwerp werkt het beste.Als er bijvoorbeeld veel overlappende zwevende objecten zijn, kan Tableau Agent de lay-out van uw dashboard mogelijk niet goed begrijpen.
- Geef alle visualisaties een titel.Tableau Agent zal zijn uiterste best doen om te interpreteren wat het ziet, maar het is beter om expliciet te zijn.
- Relatieve datums: Tableau Agent verwerkt specifieke datumbereiken beter dan naar relatieve datums verwijzende termen (zoals 'vorig kwartaal' of 'dit jaar').Bij het stellen van een vraag gebruikt u bijvoorbeeld "Laat de verkoop van 1 april 2026 tot 30 juni 2026 zien" of "Filter op Q2 2026".
- Grafieken die zijn gemaakt met behulp van manipulaties van de onderliggende data kunnen misleidende informatie naar het LLM sturen.U kunt de impact op dashboardgebruikers verminderen door bijvoorbeeld geen grafieken op te nemen die zijn gemaakt met grafiekspecifieke aanpassingen aan de data.
    - Watervalgrafieken worden bijvoorbeeld gemaakt met een Gantt-markeringstype met een negatieve meetwaarde om een balk van de juiste lengte te maken.Het LLM ontvangt de negatieve meetwaarde en zal de markering daardoor verkeerd interpreteren.

## Wees de mens aan het roer

Zoals bij alle AI is het belangrijk om de resultaten die u krijgt bij het gebruik van Tableau Agent te beoordelen.Tableau Agent doet zijn best om uw data te begrijpen, maar dit lukt niet altijd.Controleer bij het beoordelen van inzichten altijd de nauwkeurigheid van de resultaten.Onthoud dat u de data het beste kent.

Als Tableau Agent een fout maakt, kunt u opnieuw proberen om inzichten te verkrijgen.Met de knoppen 'duim omhoog' of 'duim omlaag' die bij elk antwoord van Tableau Agent worden weergegeven, kunt u op elk gewenst moment feedback geven over de resultaten.

![Tableau Agent met een pictogram Duim omhoog en Duim omlaag waarmee u feedback kunt geven over de reactie van de agent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_feedback_264.1.png)

### Problemen met Tableau Agent-resultaten oplossen

Als Tableau Agent een fout maakt, is het geven van feedback soms niet genoeg.Als u hulp nodig hebt bij het onderzoeken van wat er is misgegaan, kunt u vanaf versie 2026.3.1 met Tableau Agent eenvoudig alle technische details verzamelen die u mogelijk nodig hebt om samen met uw beheerder of een medewerker van Tableau Support het probleem op te lossen.

1. Klik onderaan het antwoord waarvan u de problemen wilt oplossen op het pictogram Details kopiëren![Pictogram Details kopiëren in Tableau Agent in Dashboards om de trace-ID voor een gespreksantwoord te kopiëren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) om de pop-over Details kopiëren te openen.
2. Klik op Details kopiëren.Hiermee kopieert u de trace-ID voor de sessie.De trace-ID kan Tableau helpen bij het oplossen van het probleem.
    
    **Opmerking**: er is geen feedbackbericht dat aangeeft dat u de trace-ID hebt gekopieerd, maar de ID verschijnt wanneer u deze in uw document plakt.
    
    ![Pop-over Details kopiëren in Tableau Agent in Dashboards waarmee u de trace-ID voor een gesprek kunt kopiëren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. Plak de trace-ID in uw document.

## Beperkingen van Tableau Agent in dashboards

Tableau Agent in Dashboards heeft de volgende beperkingen:

- **Meetwaarden op meerdere niveaus**: kan meetwaarden op verschillende detailniveaus niet vergelijken (bijvoorbeeld lokale leningsbedragen rechtstreeks vergelijken met een wereldwijd gemiddelde).
- **Parametergebruik**: het doorgeven van parameterwaarden naar query's wordt momenteel niet ondersteund.
- **Opmaak voor boekjaar**: fiscale datums die zijn ingesteld via standaard datumeigenschappen worden niet automatisch gedetecteerd.
    - _Tijdelijke oplossing_: maak een berekend veld met behulp van een datumafwijking en verberg vervolgens het oorspronkelijke veld of voeg een gedetailleerde beschrijving toe (bijv. _Datumveld fiscale kalender voor omzetvertegenwoordiging_).
- **Filteren op naam**: specifieke query's zoals "klanten met de achternaam \[X\]" mislukken.
    - _Tijdelijke oplossing_: voer query's uit als 'begint met...' of splits volledige namen op in de afzonderlijke velden Voornaam klant en Achternaam klant.
- **Virtuele verbindingen**: Tableau Agent begrijpt momenteel geen veldnamen als een databron gebruikmaakt van een virtuele verbinding.In plaats daarvan wordt de waarde fieldNames geretourneerd als een LUID, waardoor Tableau Agent de verkeerde velden selecteert.
- **Gebruikersfilters**: Tableau Agent respecteert gebruikersfilters die op de databron zijn toegepast, maar als gebruikersfilters op werkmap- of weergaveniveau zijn toegepast, beantwoordt Tableau Agent in dashboards geen vragen teneinde de beveiliging en governance op rijniveau te behouden.
- **Personalisatie ('Mijn data')**: Tableau Agent heeft geen concept van de huidige gebruikersidentiteit.De vraag "Wat is mijn verkoop?" levert geen resultaten op.
    
    - _Tijdelijke oplossing_: vermeld de gebruiker expliciet (bijvoorbeeld: "Wat is de verkoop voor verkoper = John Doe?").
- **Bedrijfsvoorkeuren**: bedrijfsvoorkeuren worden niet ondersteund in het deelvenster Configuratie-instellingen in Tableau Desktop.Als u een werkmap publiceert via Desktop en de bestaande gepubliceerde werkmap in Tableau Cloud bedrijfsvoorkeuren bevat, worden de bestaande bedrijfsvoorkeuren overschreven en verwijderd uit de net uit Desktop gepubliceerde versie.
    
    - _Tijdelijke oplossing_: gebruik webbewerking of download de bedrijfsvoorkeuren en upload deze vervolgens opnieuw voordat u naar Tableau Cloud publiceert.
- **Tableau Desktop**: Tableau Agent in Dashboards is niet beschikbaar als u verbonden bent met Tableau Server.U kunt instellingen voor Tableau Agent in Dashboards configureren wanneer u verbonden bent met een Tableau Cloud-site met Tableau Cloud+, Tableau+ of met een Tableau Cloud-proefsite met Tableau Agent in Dashboards ingeschakeld.De mogelijkheden van Tableau Agent in Dashboards voor het verkrijgen van een overzicht, inzichten of het stellen van vragen met behulp van de Vraag-en-antwoordfunctie voor dashboard worden niet ondersteund.