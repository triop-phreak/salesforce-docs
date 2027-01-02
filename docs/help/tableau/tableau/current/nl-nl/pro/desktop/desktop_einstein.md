---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52e3beb534039503a2113a583333d3bd126f4ee3be1efeb697b329d34aff4d05
title: Weergaven maken en data verkennen met Tableau Agent
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f95c9c61fd1bd9dc517276645023d8e084797fb3573e7c4b91a3634ea85b656a
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Weergaven maken en data verkennen met Tableau Agent

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

_Ondersteund in Tableau Desktop\-versie 2025.1 en hoger._

Tableau Agent is een generatieve AI-functie die beschikbaar is in Tableau Desktop, Tableau Cloud en Tableau Server (versie 2025.3 en later). Met Tableau Agent kunt u inzichten verkrijgen via een gespreksassistent.

Met Tableau Agent kunt u:

- Uw data verkennen
- Visualisaties maken
- Berekeningen maken en uitleggen
- Instellingen voor Tableau Agent in Dashboards configureren.

Maak verbinding met een werkmap of databron en gebruik natuurlijke taal om visuele analyses uit te voeren.Gebruik Tableau Agent en de gebruikersinterface van Tableau samen om sneller inzichten te krijgen.Met Tableau Agent behoort staren naar een leeg canvas tot het verleden.

![Tableau Desktop-werkblad met het welkomstscherm van Tableau Agent.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/tab_gai_desktop_welcome.png "tabblad")

Tableau Agent kan u helpen met taken zoals:

- **Snel een analyse maken**: Tableau Agent kan analytische vragen voorstellen op basis van uw data
- **Een visualisatie maken**: "Hoeveel actiefilms heeft elke regisseur gemaakt?"
- **Het beste grafiektype voor een analyse kiezen**: "Laat mij de verdeling van de cijfers van de studenten zien"
- **Tijdreeksanalyse uitvoeren**: "In welke maand was er sprake van de grootste groei in het aantal donoren vergeleken met de maand ervoor?"
- **Berekende velden maken**: "Maak een veld dat het verschil berekent tussen de datums van het openen en sluiten van kwesties en rond af naar weken"
- **Berekeningen uitleggen**: "Leg de berekening uit van "Dagen tot werkelijke verzending"
- **Data filteren en sorteren**: "Kijk alleen naar zout water en laat mij de vissen zien met de kleinste aquariumopties"

## Tableau Agent in Dashboards

Met Tableau Agent in Dashboards kunnen dashboardgebruikers een samenvatting van het dashboard krijgen of snel inzichten vinden.Ze kunnen ook diepgaande vragen in natuurlijke taal stellen over hun data.

**Opmerking**: vanaf versie 2026.3 kunt u in Tableau Desktop alleen Tableau Agent in Dashboards-instellingen configureren.U dient verbonden te zijn met een Tableau Cloud-site met Tableau Cloud+, Tableau+ (of een Tableau Cloud-proefsite) met Tableau Agent in Dashboards ingeschakeld om deze mogelijkheid te gebruiken.Tableau Agent in Dashboards is niet beschikbaar als u verbonden bent met een Tableau Server-site.Open uw dashboard op het web om de volledige mogelijkheden van Tableau Agent in Dashboards te kunnen gebruiken.Zie [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_narratives_overview.htm) voor meer informatie.

### Tableau Agent configureren in dashboards

U kunt voor elke mogelijkheid in- of uitschakelen of u dashboardgebruikers toegang wilt geven tot de mogelijkheden van Dashboardoverzicht, Dashboardinzichten en de Vraag-en-antwoordfunctie voor dashboard.

**Opmerking**: u dient hen ook de machtigingen AI-toegang en Query op volledige data te verlenen.Door deze machtigingen aan uw gebruikers te verlenen, zijn alle mogelijkheden standaard ingeschakeld en beschikbaar op het dashboard.Vanaf versie 2026.3.1 kunnen gebruikers ook rechtstreeks in Tableau Agent machtigingen aanvragen.Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm#DashboardAgent) voor meer informatie.

Tableau Agent in Dashboards ondersteunt de volgende mogelijkheden:

- **Vraag-en-antwoordfunctie voor dashboard**: stelt gebruikers in staat om 'welke'- en 'waarom'-vragen te stellen in natuurlijke taal.Bijvoorbeeld: "Welke faciliteiten in Californië die als spoedeisende zorg zijn geclassificeerd, hebben een gemiddelde wachttijd van > 90 minuten?"."Waarom heeft 'Klant A' een hoge negatieve winst?"Met deze mogelijkheid kunnen gebruikers dieper ingaan op de data in het dashboard en in de onderliggende databron als ze over de machtiging Query op volledige data beschikken.
- **Dashboardoverzicht**: scant de visualisaties in een dashboard en retourneert een samenvatting om gebruikers te vertellen waar het dashboard over gaat.Zo krijgen ze snel inzicht in de context van het dashboard en weten ze of het nuttig voor hen is.
- **Dashboardinzichten**: genereert een reeks samenvattende inzichten op basis van de visualisaties in het dashboard.Met Dashboardinzichten kunnen dashboardgebruikers zich snel concentreren op de inzichten die voor hen het belangrijkst zijn, visualisatie per visualisatie
    
    ![Het deelvenster Instellingen configureren in Tableau Agent.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/tab_gai_dashboard_config_desktop_264.png)

Als dashboardauteur kunt u ook de instellingen voor inzichten wijzigen om alleen visualisaties op te nemen waarmee u wilt dat de mogelijkheid Dashboardinzichten rekening houdt.

![Het deelvenster Instellingen configureren van Tableau Agent met de opties om visualisaties op te nemen of uit te sluiten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

Zie Onze dashboards verkennen met Tableau Agent (bèta) voor meer informatie.

## Tableau Agent en vertrouwen

Tableau Agent (in Tableau Cloud) is gebouwd op de [Einstein Vertrouwenslaag](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust_layer.htm) en neemt alle beveiligings-, beheer- en vertrouwensfuncties van deze laag over.Wanneer u met Tableau Agent communiceert, worden data en gesprekken die naar het Large Language Model (LLM) worden verzonden, niet in het LLM opgeslagen.Bovendien worden er nooit klantdata gebruikt om het model te trainen.Zie [AI in Tableau](https://help.tableau.com/current/tableau/nl-nl/about_tableau_gai.htm) voor meer informatie over AI in Tableau, de Einstein Vertrouwenslaag.

In Tableau Agent in Tableau Server (versie 2025.3 en hoger) wordt de Einstein Vertrouwenslaag niet gebruikt.In plaats daarvan maakt u rechtstreeks verbinding met uw LLM-provider (Large Language Model).Zie [AI in Tableau en vertrouwen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm) en [AI inschakelen op uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.

## Overwegingen rond de facturering van Tableau Agent

**Opmerking:** sinds oktober 2025 verbruikt AI in Tableau geen credits voor Einstein-aanvragen meer voor AI-gebruik.Andere services, zoals Data 360-services, kunnen nog wel andere soorten credits verbruiken.Data 360-credits omvatten Dataservice- en Flex-credits.Het type en het aantal verbruikte credits is afhankelijk van het creditmodel dat u voor uw Salesforce-organisatie hebt gekozen.Zie [Veelgestelde vragen over Einstein-aanvragen en Flex Creditcard-updates](https://help.salesforce.com/s/articleView?id=005197697&type=1) en [Factureringsoverwegingen voor controle en feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) in het Salesforce Helpcentrum voor meer informatie.

Wanneer u generatieve AI-functies gebruikt terwijl u bent verbonden met Tableau Cloud, kunnen hierbij Data 360-credits worden verbruikt als u de Einstein-functie voor dataverzameling en -opslag (ook wel Audittrail genoemd) gebruikt als onderdeel van uw AI in Tableau-configuratie.Zie [Gebruik van AI in Tableau](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage.htm) voor meer informatie.

Als u generatieve AI-functies gebruikt wanneer u bent verbonden met Tableau Server, maakt u verbinding met de eigen LLM-provider van uw organisatie.Aanvragen lopen niet via de Einstein Vertrouwenslaag en leiden niet tot bijbehorende facturering.Uw verbruik wordt rechtstreeks gefactureerd, conform uw specifieke LLM-providerovereenkomst.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.

## Aan de slag met Tableau Agent

U kunt Tableau Agent openen door het Agent-pictogram ![Het pictogram Tableau Agent](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/tab_gai_desktop_agent_icon.png) te selecteren in de werkbalk naast Laten zien of in de bovenste balk in de Berekeningseditor.

Het pictogram wordt alleen weergegeven of is alleen actief als aan de volgende voorwaarden is voldaan:

- **Tableau Cloud**: u beschikt over een actieve internetverbinding en bent [aangemeld](https://help.tableau.com/current/pro/desktop/nl-nl/sign_in_server.htm#tableau-cloud) bij een Tableau Cloud-site met Tableau Cloud+ of Tableau+ en AI in Tableau ingeschakeld voor webauthoring.U moet ook machtigingen hebben om toegang te krijgen tot Tableau Agent.Zie [AI in Tableau inschakelen voor uw site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor meer informatie.
    
    - Als u geen Tableau Cloud-site met Tableau Cloud+ of Tableau+ hebt, maar de functies van Tableau Agent wilt uitproberen, kunt u zich aanmelden voor een gratis proefversie van Tableau Cloud, waarin Tableau Agent-functies zijn opgenomen.Om uw proefversie te starten, vult u dit [formulier](https://www.tableau.com/nl-nl/products/trial) in of neemt u contact op met uw accountmanager.
- **Tableau Server** (versie 2025.3 en later) U bent aangemeld bij een Tableau Server-site met AI in Tableau geconfigureerd en ingeschakeld voor webauthoring.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.
- U bevindt zich op een werkbladtabblad en bent verbonden met een databron.
- Tableau Agent is niet beschikbaar voor verhalen.Vanaf versie 2026.3 kunt u, als u verbinding maakt met Tableau Cloud, instellingen voor Tableau Agent in Dashboards configureren, maar zijn er geen andere mogelijkheden beschikbaar.Tableau Agent in Dashboards is niet beschikbaar als u verbonden bent met een Tableau Server-site.Zie [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_narratives_overview.htm) voor meer informatie.

Tableau Agent wordt aanbevolen voor gebruik met data-extracten of op bestanden gebaseerde data voor betere prestaties.Tableau Agent voor het maken van visualisaties werkt ook met liveverbindingen of geüploade bestanden met de extensie .hyper, .csv, .txt en .xlsx.Kubussen worden momenteel niet ondersteund.

Zie [Verken uw data met Tableau Agent](https://help.tableau.com/current/online/nl-nl/web_author_einstein.htm) en [Tableau Agent - Veelgestelde vragen](https://help.tableau.com/current/online/nl-nl/web_author_einstein_faq.htm) voor meer informatie over de mogelijkheden van Tableau Agent en hoe u de beste resultaten behaalt.