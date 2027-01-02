---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4ba8ec89e4ab1327095e95afc46ac33f20c35eeb994ca6b54939e68bde8a4c9
title: Tableau Agent in Dashboards
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b4ff60f1d6a8f9d693efbf83c2a89ab4247078c3714768231d76720d2acacf5
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Agent in Dashboards

**Opmerking**: Tableau Agent in Dashboards is beschikbaar in Tableau Server-versie 2026.3 en later.Als u verbinding met uw LLM-provider maakt via een aangepaste gateway met OAuth-verificatie, wordt Tableau Agent in Dashboards niet ondersteund.Als u Tableau Agent in Dashboards met Tableau Server wilt gebruiken, moet u zich aanmelden voor de bètaversie.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.

Data-analisten proberen dashboards samen te stellen waarmee zakelijke gebruikers snel data-inzichten kunnen opdoen, zodat ze op de belangrijkste punten tot actie over kunnen gaan.Het kan echter even duren voordat deze gebruikers de juiste inzichten vinden, voordat ze in het dashboard de juiste data hebben gevonden waarop ze zich moeten concentreren of zelfs voordat ze weten of dit dashboard wel voor hen bedoeld is.

Daarnaast kunnen ze vragen hebben of willen ze ergens dieper in duiken om bepaalde datapunten te begrijpen.Dit kan resulteren in extra werk voor u, de auteur.

Maak kennis met Tableau Agent in dashboards, een AI-assistent voor uw dashboardgebruikers.Tableau Agent kan een overzicht van de data in een dashboard bieden en snel relevante inzichten ophalen met een simpele klik op een knop.Gebruikers kunnen meer diepgaande vragen stellen over de onderliggende data door hun vraag eenvoudigweg in natuurlijke taal in een tekstvak te typen.

Tableau Agent kan u niet helpen bij het maken van een dashboard.Het kan echter wel een korte samenvatting over het dashboard bieden, inzichten op basis van diagrammen weergeven en vragen beantwoorden met tekst en tabellen.

![Tableau-dashboard met het deelvenster Tableau Agent geopend, waarin een overzicht, inzichten en antwoorden op vragen worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_all_264.1.png)

## Wat is inbegrepen?

Tableau Agent in dashboards biedt drie mogelijkheden:

- Dashboardoverzicht
- Dashboardinzichten
- Vraag-en-antwoordfunctie voor dashboard

Al deze functies letten op uw beveiliging door al uw bestaande Tableau-machtigingen, toegangscontroles en beveiliging op rijniveau in acht te nemen.Gebruikers hebben alleen toegang tot de data waartoe u hen toegang wilt geven.Om al deze mogelijkheden volledig te kunnen gebruiken, moeten gebruikers beschikken over de machtigingen AI-toegang en Volledige dataquery.Zie [Vereisten](#Prerequisites) voor meer informatie.

### Dashboardoverzicht

_Ondersteund in Tableau Cloud (met Tableau Cloud+ of Tableau+) en Tableau Server-versie 2026.3 en hoger (met Tableau Server+)_

Dashboardoverzicht scant de visualisaties in een dashboard en retourneert een samenvatting om gebruikers te vertellen waar het dashboard over gaat.Hierdoor krijgen dashboardgebruikers context over het dashboard, kunnen ze snel aan de slag en weten ze dat het dashboard geschikt is voor hen.

Als dashboardauteur kunt u deze mogelijkheid voor elk dashboard in- of uitschakelen.De optie om de mogelijkheden van Tableau Agent in Dashboards te configureren is beschikbaar in Tableau Desktop en op het web in Tableau Cloud en Tableau Server.

![Tableau-dashboard met Tableau Agent geopend, waarin een dashboardsamenvatting wordt weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_overview_264.1.png)

### Dashboardinzichten

_Ondersteund in Tableau Cloud (met Tableau Cloud+ of Tableau+) en Tableau Server-versie 2026.3 en hoger (met Tableau Server+)_

Dashboardinzichten genereert een reeks samenvattende inzichten op basis van de visualisaties in het dashboard.Het opent geen ongebruikte velden in uw databron en neemt deze ook niet op in de inzichten die het genereert.Met Dashboardinzichten kunnen dashboardgebruikers zich snel concentreren op de inzichten die voor hen het belangrijkst zijn, visualisatie per visualisatie.

Auteurs kunnen Dashboardverhalen voor consumenten per dashboard in- of uitschakelen.U kunt het dashboardverhaal ook zo configureren dat bepaalde werkbladen wel of juist niet worden opgenomen, of dat het zich alleen op bepaalde soorten inzichten richt.

De optie om de mogelijkheden van Tableau Agent in Dashboards te configureren is beschikbaar in Tableau Desktop en op het web in Tableau Cloud en Tableau Server.

![Tableau-dashboard met Tableau Agent geopend, en inzichten per visualisatie weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent kan de volgende soorten inzichten creëren:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>Inzichttype</b></td><td><b>Definitie</b></td></tr><tr><td>Geconcentreerde bijdrage</td><td>Wordt weergegeven wanneer een klein aantal dimensieleden een meerderheid (50% of meer) van de bijdrage aan een statistiek vormt.</td></tr><tr><td>Belangrijkste drivers</td><td>Toont waarden voor dimensieleden die het meest zijn veranderd in dezelfde richting als de waargenomen verandering in de statistiek.</td></tr><tr><td>Huidige trend</td><td>Toont huidige trends om de mate van verandering, de richting en fluctuaties voor de statistiekwaarde te communiceren.</td></tr><tr><td>Trendwijziging</td><td>Toont nieuwe trends die aanzienlijk afwijken van de huidige trend.Dit inzicht communiceert de mate van verandering, de richting en fluctuaties voor de statistiekwaarde.</td></tr><tr><td>Minst bijdragende</td><td>Toont de laagste waarden in een dimensie voor een statistiek in een gegeven tijdsbereik.</td></tr><tr><td>Belangrijkste detractors</td><td>Geeft waarden weer voor dimensieleden die het meest zijn gewijzigd in de tegenovergestelde richting van de waargenomen wijziging in de statistiek.</td></tr><tr><td>Onverwachte waarden (uitschieters)</td><td>Geeft aan of de waarde van een statistiek voor een bepaald tijdsbereik hoger of lager is dan het verwachte bereik op basis van historische observaties van de statistiek.</td></tr></tbody></table>

### Vraag-en-antwoordfunctie voor dashboard

Ondersteund in Tableau Cloud (met Tableau Cloud+ of Tableau+) en Tableau Server-versie 2026.3 en hoger (met Tableau Server+)

Wanneer u een vraag hebt over uw dashboard of gewoon dieper in de data wilt duiken, dan is de vraag-en-antwoordfunctie voor dashboards precies wat u nodig hebt.Als ze de juiste machtigingen hebben, kunnen zelfs Viewers een vraag over hun data invoeren en Tableau Agent zal vervolgens een query op de onderliggende databron uitvoeren.

Met de vraag-en-antwoordfunctie voor dashboard kunt u 'welke'- en 'waarom'-vragen stellen in natuurlijke taal.Bijvoorbeeld: "Welke faciliteiten in Californië die als spoedeisende zorg zijn geclassificeerd, hebben een gemiddelde wachttijd van > 90 minuten?"."Waarom heeft 'Klant A' een hoge negatieve winst?".

Tableau Agent kan deze vragen beantwoorden met behulp van de databron van de werkmap, of deze nu is gepubliceerd of ingesloten.

Tableau Agent kan reageren met tekst en tabellen of zelfs een visualisatie, en u kunt dieper ingaan op het antwoord om te zien hoe het antwoord is gevonden.De vraag-en-antwoordfunctie voor dashboards toont alle redeneringsstappen die Tableau Agent heeft genomen om het antwoord te vinden, en een samenvatting van de gebruikte data, zodat u erop kunt vertrouwen dat het antwoord correct is.

Als dashboardauteur kunt u deze mogelijkheid voor elk dashboard in- of uitschakelen.De optie om de mogelijkheden van Tableau Agent in Dashboards te configureren is beschikbaar in Tableau Desktop en op het web in Tableau Cloud en Tableau Server.

U kunt de responskwaliteit voor Tableau Agent ook verbeteren door bedrijfsvoorkeuren voor uw organisatie te uploaden, zoals hoe uw bedrijf specifieke data gebruikt of specifieke terminologie voor uw bedrijf.Het uploaden van bedrijfsvoorkeuren wordt momenteel alleen ondersteund in Tableau Cloud.

Als uw organisatie Tableau Knowledge gebruikt, maakt Tableau Agent in de vraag-en-antwoordfunctie voor dashboard bovendien rechtstreeks verbinding met uw kennisdiagram.Het evalueert globale bedrijfsvoorkeuren die in het hele diagram zijn gedefinieerd als leidraad voor de antwoorden en verwerkt automatisch alle bedrijfsvoorkeuren op werkmapniveau die u uploadt.Zie [De kwaliteit van de respons voor de Vraag-en-antwoordfunctie voor dashboard verbeteren](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) en [Over Tableau Knowledge](https://help.tableau.com/current/online/nl-nl/tableau_knowledge_about.htm) voor meer informatie.

**Opmerking**: Tableau Knowledge wordt momenteel ondersteund in Tableau Cloud en is niet beschikbaar wanneer u verbinding maakt met Tableau Server.

![Tableau-dashboard met een antwoord van Tableau Agent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent en vertrouwen

_Dit is alleen van toepassing op Tableau Cloud_

Tableau Agent is gebouwd op de [Einstein Vertrouwenslaag](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust_layer.htm) en neemt alle beveiligings-, beheer- en vertrouwensfuncties van deze laag over.Wanneer u met Tableau Agent communiceert, worden uw data die naar het Large Language Model (LLM) worden verzonden niet in het LLM opgeslagen. Bovendien worden er nooit klantdata gebruikt om het model te trainen.

Met de Einstein Vertrouwenslaag kunt u persoonlijk identificeerbare informatie (PII) maskeren voordat deze met behulp van op patronen gebaseerde datamaskering naar de LLM wordt verzonden.Met behulp van machine learning en patroonherkenningstechnieken worden PII in prompts vervangen door generieke tokens en vervolgens ontmaskerd met de oorspronkelijke waarden in het antwoord.Zie [Selecteer welke data u wilt maskeren](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) in de Help van Salesforce voor meer informatie over het configureren van datamaskering.Voor een extra beschermingslaag garandeert de Einstein Vertrouwenslaag dat nadat de vraag en het antwoord door de LLM zijn verwerkt, de LLM zowel de vraag als het antwoord vergeet.

### Tableau Server (versie 2026.3 en hoger)

Wanneer de AI in Tableau-functies zijn verbonden met Tableau Server, passeren ze de Einstein Vertrouwenslaag niet.In plaats daarvan worden uw aanvragen verzonden naar uw eigen LLM-provider, hetzij rechtstreeks of via een aangepaste gateway.Dit omvat PII-maskering voor verschillende talen.U bent ervoor verantwoordelijk dat PII-data in de talen die Tableau Agent ondersteunt, effectief kunnen worden gedetecteerd en beschermd door hun service en uw overeenkomst.

## Overwegingen rond de facturering van Tableau Agent

**Opmerking:** sinds oktober 2025 verbruikt AI in Tableau geen credits voor Einstein-aanvragen meer voor AI-gebruik.Andere services, zoals Data 360-services, kunnen nog wel andere soorten credits verbruiken.Data 360-credits omvatten Dataservice- en Flex-credits.Het type en het aantal verbruikte credits is afhankelijk van het creditmodel dat u voor uw Salesforce-organisatie hebt gekozen.Zie [Veelgestelde vragen over Einstein-aanvragen en Flex Creditcard-updates](https://help.salesforce.com/s/articleView?id=005197697&type=1) en [Factureringsoverwegingen voor controle en feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) in het Salesforce Helpcentrum voor meer informatie.

Wanneer u generatieve AI-functies gebruikt terwijl u bent verbonden met Tableau Cloud, kunnen hierbij Data 360-credits worden verbruikt als u de Einstein-functie voor dataverzameling en -opslag (ook wel Audittrail genoemd) gebruikt als onderdeel van uw AI in Tableau-configuratie.Zie [Gebruik van AI in Tableau](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage.htm) voor meer informatie.

U kunt uw creditverbruik in uw Salesforce-organisatie bekijken met behulp van vooraf gemaakte dashboards en Digital Wallet. U kunt ook verbinding maken met uw Data 360-data vanuit Tableau en visualisaties maken met behulp van de data uit Digital Wallet-tabellen. Zie [Creditverbruik weergeven](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage_view.htm) voor meer informatie.

Wanneer u verbinding maakt met Tableau Agent in Tableau Server, gebruikt u uw eigen LLM-providerinstantie.Uw data worden verzonden via deze toegewijde verbinding en niet via de Einstein Vertrouwenslaag. Daarom worden hiervoor geen kosten in rekening gebracht.Uw verbruik wordt rechtstreeks gefactureerd, conform uw specifieke LLM-providerovereenkomst.

## Vereisten

Voordat u Tableau Agent in Tableau-dashboards kunt gebruiken, moet u aan de volgende vereisten voldoen:

- Maak verbinding met een Tableau Cloud-site met Tableau Cloud+ of Tableau+, een Tableau Cloud-proefsite of Tableau Server (versie 2026.3 en hoger) met Server+.
- (Beheerder) Zorg ervoor dat de site-instelling AI in Tableau voor Tableau Agent in Dashboards is ingeschakeld.Zie [AI inschakelen in uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor meer informatie.
- (Beheerder, projectleider of eigenaar van inhoud) Verleen de werkmapmachtigingen AI-toegang en Volledige dataquery voor uw dashboardgebruikers.Als dit is ingeschakeld kunnen Tableau Cloud-gebruikers ook rechtstreeks vanuit Tableau Agent in de werkmap toegang aanvragen.Zie [AI in Tableau configureren](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#configure-ai-in-tableau) en [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm#DashboardAgent) voor meer informatie.
- (Auteur) Gebruik de [Checklist voor best practices](https://help.tableau.com/current/online/nl-nl/web_author_einstein_best_practice.htm) van Tableau Agent om ervoor te zorgen dat uw databron, werkmappen en dashboard zijn geoptimaliseerd voor Tableau Agent.
- (Auteur) Maak een .txt- of .md-bestand met bedrijfsvoorkeuren, zodat Tableau Agent een beter inzicht krijgt in uw bedrijfsdata, werkwijzen en terminologie.Zie [De kwaliteit van de respons voor de Vraag-en-antwoordfunctie voor dashboard verbeteren](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) voor meer informatie.

## Wie kan dit doen?

Uw siterol bepaalt wat u met Tableau Agent in dashboards kunt doen.

- **Creator** en **Sitebeheerder Creator**: Tableau Agent in Dashboards in de ontwerp- en weergavemodus zien en gebruiken.Configureer de instellingen in de ontwerpmodus.
- **Explorer (kan publiceren)** en **Sitebeheerder Explorer**: Tableau Agent in dashboards in de ontwerp- en weergavemodus zien en gebruiken.Configureer de instellingen in de ontwerpmodus.
- **Explorer**: Tableau Agent in dashboards in de weergavemodus zien en gebruiken.
- **Viewer**: Tableau Agent in dashboards in de weergavemodus zien en gebruiken.De werkmapmachtigingen AI-toegang en Volledige dataquery zijn vereist.

## Andere artikelen in deze sectie