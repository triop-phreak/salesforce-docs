---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9d93829ab19727a936f60daf4535633e1f28f55c9c6748596b1c52be3a41ba1
title: Werken met Tableau Pulse-statistieken en -dashboards
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/nl-nl/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46b6267bae5b78c14074232168f9c168e5bc3954e91700f1f2d64ec3c1799ac1
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werken met Tableau Pulse-statistieken en -dashboards

Integreer Tableau Pulse-statistieken in dashboards met het Pulse-dashboardobject en maak aanbevolen statistieken op basis van de data die in een dashboard worden gebruikt.

## Statistieken toevoegen aan een dashboard

Als u statistieken samen met andere inhoud in een dashboard wilt weergeven, voegt u het Pulse Metric-object toe. De statistieken die u aan een dashboard kunt toevoegen, zijn statistieken die zijn gekoppeld aan dezelfde gepubliceerde databronnen die door de werkmap worden gebruikt. Zie [Dashboardobjecten toevoegen en hun opties instellen](https://help.tableau.com/current/pro/desktop/nl-nl/dashboards_create.htm#add-dashboard-objects-and-set-their-options) voor meer informatie over dashboardobjecten.

1. Op een dashboard, vanuit het gedeelte Objecten, sleept u het object Pulse-statistiek naar het dashboard.
2. Selecteer een statistiekdefinitie om de lijst met statistieken te bekijken die zijn gebaseerd op die definitie. Als er geen statistiekdefinities worden weergegeven, maakt u er een in Tableau Pulse.
3. Selecteer een statistiek.
4. Kies of u de volledige of een compacte kaart wilt weergeven om de statistiek te tonen.
5. Als u de statistiek een bepaalde stijl wilt geven, zoals de kaarten op de startpagina van Tableau Pulse, schakelt u de optie Tableau Pulse-stijl gebruiken in. De Tableau Pulse-stijl voegt afgeronde hoeken en een verhoogde rand toe. Zonder deze stijloptie lijken de statistieken op het dashboard op andere dashboardobjecten zonder rand.
6. Als u wilt dat de statistiek wordt gefilterd wanneer gebruikers dashboardfilters selecteren, schakelt u de optie Reageren op filterselectie in. Voor inzicht in welke filters van toepassing zijn op Pulse-statistieken, raadpleegt u [Hoe dashboardfilters van invloed zijn op Pulse-statistieken](#filters).
7. Als u de statistiekkaart wilt koppelen aan de Tableau Pulse-pagina voor inzichtenanalyse, schakelt u de optie Link naar Tableau Pulse in. Deze link wordt op een nieuw tabblad geopend.
8. Selecteer Toevoegen aan dashboard.

Nadat u een Pulse Metric-object hebt toegevoegd, kunt u de statistiek wijzigen of de instellingen aanpassen. Selecteer hiervoor Configureren vanuit het contextmenu van het object.

![Contextmenu van dashboardobject](/tableau/current/nl-nl/online/nl-nl/Img/pulse_dashboard_object_configure.png)

### Hoe dashboardfilters van invloed zijn op Pulse-statistieken

Om een Pulse-statistiek te laten reageren op een dashboardfilter, moet het filter aan bepaalde voorwaarden voldoen.

- Het filter is afkomstig uit dezelfde databron als die waarmee de statistiekdefinitie is verbonden.
- Het filter is een instelbaar statistiekfilter in de statistiekdefinitie.
- Het filter is een dimensie. Tijd- en meetwaardenfilters uit een dashboard filteren geen Pulse-statistieken.
- Het filter wordt toegepast via een weergegeven filter (zie [Interactieve filters weergeven in de weergave](https://help.tableau.com/current/pro/desktop/nl-nl/filtering.htm#ShowFilter)) of door Alleen behouden of Uitsluiten te selecteren bij een markering of koptekst (zie [Selecteren of u datapunten in uw weergave wilt behouden of uitsluiten](https://help.tableau.com/current/pro/desktop/nl-nl/filtering.htm#SelectData)). Met filteracties die informatie tussen bladen verzenden (zie [Filteracties](https://help.tableau.com/current/pro/desktop/nl-nl/actions_filter.htm)), kunnen geen Pulse-data worden gefilterd.

Als er meerdere filters zijn voor dezelfde dimensie op een dashboard, reageren Pulse-statistieken op de combinatie van filters op basis van deze regels.

- Als beide filters waarden opnemen of waarden uitsluiten, gebruikt de statistiek de gecombineerde geselecteerde waarden. Dus als filter 1 de waarden A en B opneemt, en filter 2 de waarden B en C opneemt, dan worden filters voor A, B en C toegepast op de statistiek.
- Als filter 1 een reeks waarden opneemt en filter 2 diezelfde reeks waarden uitsluit, heffen de filters elkaar op en worden er geen filters op de statistiek toegepast.
- Als filter 1 waarden opneemt en filter 2 waarden uitsluit, en de waarden niet hetzelfde zijn, dan worden de waarden die elkaar niet opheffen toegepast op de statistiek. Als filter 1 dus A, B en C opneemt, en filter 2 A en B uitsluit, dan is C de enige waarde die wordt opgenomen.
- Als alle waarden voor filter 1 zijn geselecteerd, om op te nemen of om uit te sluiten, dan wordt dat op dezelfde manier behandeld als geen filter. Dus alleen filter 2, waarin selecties zijn gemaakt, wordt toegepast op de statistiek.

## Aanbevolen statistieken voor een dashboard bekijken

Om een voorsprong te krijgen bij het maken van een statistiekdefinitie, kunt u er een maken vanuit de lijst met aanbevolen statistiekdata die voor dashboards wordt weergegeven.

1. Terwijl u het dashboard bekijkt waarvan u een statistiekdefinitie wilt maken, selecteert u de knop Datagids in de werkbalk.
2. Selecteer in het dashboard de visualisatie met de data die u wilt gebruiken.
    
    Datagids toont aanbevolen statistieken voor deze visualisatie. Afhankelijk van hoe goed de data in de visualisatie voldoet aan de vereisten voor een statistiek, ziet u mogelijk geen aanbevolen statistieken. Als Datagids geen volledige statistiek kan aanbevelen, worden mogelijk aanbevolen meetwaarden of dimensies weergegeven of de primaire databron waarmee u verbinding maakt.  
      
    ![Het deelvenster Datagids met aanbevolen statistieken](/tableau/current/nl-nl/online/nl-nl/Img/pulse_data_guide_bootstrapping.png)
3. Selecteer een aanbeveling om deze te configureren in Tableau Pulse.
4. De aanbeveling is vooraf ingevuld in de definitie-editor van Tableau Pulse. Zie [De kerndefinitie configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#create) om het instellen van uw definitie af te ronden.