---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d6866b3e52fd75e23887546bc9ea145dbaae07bb0e9a774ef62f5f69f80f481
title: Einstein Discovery-voorspellingen aan een flow toevoegen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_predictions.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 854ac499ec3bee7ecdac2af0868b8638c1ad2d770aec968cd5fcbd9aaa26ce82
description: Add Einstein Discovery predictions to a Tableau Prep flow.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Einstein Discovery-voorspellingen aan een flow toevoegen

_Ondersteund in Tableau Prep Builder versie 2021.1.3 en later, en op het web in Tableau Cloud en Tableau Server versie 2021.2.0 en later._

Gebruik modellen op basis van Einstein Discovery om voorspellingen te doen voor de data in uw flow. Met voorspellingen kunt u beter onderbouwde beslissingen nemen en maatregelen treffen om uw bedrijfsresultaten te verbeteren.

Wanneer u deze modellen toepast, wordt er automatisch een nieuw veld voor voorspelde uitkomsten (in de vorm van waarschijnlijkheidscores of geschatte gemiddelden) aan uw flow toegevoegd. U kunt ook de velden 'Beste predictors' en 'Beste verbeteringen' toevoegen aan uw flowdata door deze opties te selecteren bij het toepassen van uw model. De beste predictors laten zien welke factoren het meest significant hebben bijgedragen aan de voorspelling. De beste verbeteringen tonen de voorgestelde acties waarmee u de voorspelde resultaten kunt verbeteren.

Om bijvoorbeeld het personeelsbehoud te voorspellen, kunt u in Einstein Discovery een model bouwen met historische data (waarvan u de uitkomst al kent). Vervolgens kunt u dat model toepassen op de dataset in uw flow en de voorspelde uitkomst genereren. De voorspellingsresultaten worden op rijniveau toegepast, zodat u dieper in uw analyse in Tableau kunt duiken.

Als u meerdere modellen op uw dataset wilt toepassen, kunt u meerdere voorspellingsstappen in uw flow opnemen. Bij elke voorspellingsstap wordt één enkel voorspellingsmodel op de flow toegepast. Vanaf versie 2021.2 kunt u zich in één flow aanmelden bij meerdere Einstein Discovery-servers om de modellen te kiezen die u nodig hebt. Bij eerdere versies bent u beperkt tot één Einstein Discovery-server per flow.

**Opmerking**: u moet over een Salesforce-licentie en een gebruikersaccount beschikken dat is geconfigureerd voor toegang tot Einstein Discovery om deze functie te kunnen gebruiken. Zie [Vereisten](#Prerequisites) voor meer informatie.

## Wat is Einstein Discovery?

Einstein Discovery breidt al uw bedrijfsinformatie en -kennis uit met statistische modellen en machine learning technologie onder toezicht. Zo kunnen inzichten in uw bedrijfsdata worden geïdentificeerd, aan het licht gebracht en gevisualiseerd. Deze tool doorzoekt snel miljoenen rijen data om belangrijke correlaties te vinden, resultaten te voorspellen en manieren voor te stellen om de voorspelde resultaten te verbeteren.

Zie [Aan de slag met Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) en [Uitleggen, voorspellen en actie ondernemen met Einstein Discovery](https://help.tableau.com/current/prep/nl-nl/%3Chttp://Explain, Predict, and Take Action with Einstein Discovery in Salesforce>) in de hulpsectie van Salesforce voor meer informatie over Einstein Discovery. U kunt uw kennis ook uitbreiden met het pad [Inzicht krijgen met Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home).

**Opmerking**: Einstein Discovery in Tableau wordt aangestuurd door [salesforce.com](https://www.salesforce.com/). Bekijk uw overeenkomst met [salesforce.com](https://www.salesforce.com/) voor de toepasselijke voorwaarden.

## Vereisten

Om Einstein Discovery-voorspellingen in uw flow te configureren en te gebruiken, hebt u bepaalde licenties, toegang en machtigingen in Salesforce en Tableau nodig.

#### Salesforce-vereisten

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">vereiste</th><th class="table--plain" style="text-align: left;">beschrijving</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Salesforce-licentie</b></p></td><td class="table--plain"><p>Een van de volgende licenties:</p><ul><li>Licentie voor Einstein Discovery in Tableau</li><li>Licentie voor Tableau CRM Plus</li><li>Licentie voor Einstein-voorspellingen</li></ul><p>Deze licenties zijn tegen extra kosten verkrijgbaar.</p></td></tr><tr><td class="table--plain"><p><b>Salesforce-gebruikersaccount</b></p></td><td class="table--plain"><p>Account dat is geconfigureerd voor toegang tot Einstein Discovery.</p><p>Als u de licentie voor Einstein Discovery in Tableau gebruikt, moet uw gebruikersaccount de systeemmachtiging hebben die aan <b>Einstein Discovery-aanbevelingen bekijken via de Connect API</b> is toegewezen.</p><p>Als u de licentie voor Tableau CRM Plus of Einstein-voorspellingen gebruikt:</p><ul><li>Om voorspellingen te krijgen met behulp van reeds geïmplementeerde Einstein Discovery-modellen, moet het account de systeemmachtiging hebben die aan <b>Einstein Discovery-aanbevelingen bekijken</b> is toegewezen.</li><li>Om voorspellingen in Einstein Discovery te kunnen opbouwen, implementeren en beheren, moet het account de machtiging hebben die aan <b>Machtiging Einstein Discovery beheren</b> is toegewezen.</li></ul><p>Zie <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Koppeling naar het Help-onderwerp Einstein Discovery instellen in de Help-functie van Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Einstein Discovery instellen</a> in de Help-functie van Salesforce voor het configureren van gebruikersaccounts.</p></td></tr><tr><td class="table--plain"><p><b>Beheerdersinstellingen</b></p></td><td class="table--plain"><p>Salesforce-beheerders moeten het volgende doen:</p><ul><li><b>Tableau Prep-uitbreidingen</b>: configureer Salesforce om <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">een externe client-app te maken</a> (aanbevolen) of om <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">een verbonden app te maken</a> (verouderd) voor Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">basis</a>). Alleen vereist voor Tableau Server.</li></ul></td></tr></tbody></table>

#### Tableau Prep-vereisten

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">vereiste</th><th class="table--plain" style="text-align: left;">beschrijving</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Tableau Prep-licentie en -machtigingen</b></p></td><td class="table--plain"><p>Creator-licentie.</p><p>Als creator moet u zich kunnen aanmelden bij het Salesforce-organisatieaccount om toegang te krijgen tot voorspellingsdefinities en modellen aan uw flow toe te voegen.</p></td></tr><tr><td class="table--plain"><p><b>Tableau-gebruikersaccount</b></p></td><td class="table--plain"><p>In Tableau Server en Tableau Cloud-versie 2021.2 en hoger kunnen gebruikers de referenties van hun Salesforce-gebruikersaccount opslaan samen met hun Tableau-gebruikersaccount.</p><p>Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_connect.htm#salesforce_data" class="xref">Verbinding maken met SalesForce-data</a> voor meer informatie over het verbinden met Salesforce-data.</p></td></tr><tr><td class="table--plain"><b>Beheerdersinstellingen</b></td><td class="table--plain"><p>Tableau Server-beheerders moeten Tableau Server configureren voor integratie met Einstein Discovery voor Tableau Prep. Zie <a href="https://help.tableau.com/current/server/nl-nl/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">Einstein Discovery-integratie configureren</a> in Help bij Tableau Server voor meer informatie.</p></td></tr></tbody></table>

## Voorspellende data toevoegen aan uw flow

**Opmerking**: In versie 2021.1.4 en eerder kunnen flows met voorspellende stappen alleen handmatig worden uitgevoerd in Tableau Prep Builder.

Om Einstein Discovery-voorspellingen op uw flow toe te passen, hebt u het volgende nodig:

- Toegang tot een Salesforce-organisatie.
- Toegang tot Tableau Prep Builder-versie 2021.1.3 en hoger.
- Als u flows op het web maakt of uitvoert, hebt u toegang nodig tot Tableau Cloud of Tableau Server-versie 2021.2 of later. Deze versie moet zijn ingeschakeld voor Einstein Discovery-voorspellingen.
- Einstein Discovery-voorspellingsmodellen die zijn geïmplementeerd in Salesforce.
- Brondata in Tableau Prep met velden die overeenkomen met de modelvelden die vereist zijn door het Einstein Discovery-voorspellingsmodel.

1. Open Tableau Prep en maak verbinding met een databron.
2. Voer indien nodig opschoningsbewerkingen uit.
3. Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) en selecteer Voorspelling in het menu Toevoegen.
    
    ![Er is een Tableau Prep-flowlijnmenu geopend en de optie Voorspelling is geselecteerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_predictions_menu.png)
4. Ga in het deelvenster Voorspelling naar het tabblad Instellingen en voer een van de volgende handelingen uit, afhankelijk van uw versie:
    
    - **Versie 2021.2 en later**: Open de vervolgkeuzelijst Verbinding en maak verbinding met uw Salesforce-server, of selecteer uw Salesforce-server in de lijst als u al een verbinding tot stand hebt gebracht.
        
        ![Het tabblad Instellingen is geselecteerd en het menu Verbinding is geopend. Salesforce is geselecteerd.](/tableau/current/nl-nl/prep/nl-nl/Img/Prep_predictions_select_connection.png)
    - **Versie 2021.1.4 en eerder**: Klik op Verbinding maken met Einstein Discovery.
        
        ![Er wordt een foutmelding weergegeven waarin u wordt gevraagd om Salesforce-aanmeldingsgegevens in te voeren om verbinding te maken met Einstein Discovery.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_predictions_signin.png)
    
    Wanneer u voor het eerst verbinding maakt, wordt er een webpagina geopend waarin u wordt gevraagd om u aan te melden bij uw Salesforce-account met uw Salesforce-referenties. Nadat u zich hebt aangemeld, wordt er een webpagina geopend met de vraag of u Tableau toegang wilt geven tot uw Salesforce-data. Klik op **Toestaan** om door te gaan en sluit vervolgens het tabblad in uw browser.
5. Klik op Selecteer voorspellingsdefinitie. Hiermee opent u de lijst met geïmplementeerde modellen waartoe u toegang hebt. De modellen worden gebouwd en geïmplementeerd in Salesforce met behulp van Einstein Discovery. Zie [Over modellen](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) in de Help-functie van Salesforce voor meer informatie over voorspellende modellen.
    
    ![Het scherm Voorspelling met het tabblad Instellingen. De knop Voorspellingsdefinitie selecteren is geselecteerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_predictions_definition1.png)
6. Selecteer in het dialoogvenster Voorspellingsdefinities de definitie die overeenkomt met uw dataset. Om voorspelde resultaten te genereren met behulp van uw flowdata, moeten alle velden in het model worden toegewezen aan een overeenkomstig flowveld.
    
    ![In het dialoogvenster Voorspellingsdefinities wordt een tabel met definities weergegeven. Voorspelling van werknemersbehoud is geselecteerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_predictions_definition2.png)
7. Selecteer in het gedeelte Opties maximaal de 3 beste predictors en verbeteringen die u in uw flowdata wilt opnemen. Dit zijn aanvullende data die u aan uw flow kunt toevoegen.
    
    - De beste predictors geven aan welke factoren het meest bijdragen aan de voorspelde uitkomst.
    - De beste verbeteringen bieden voorgestelde acties om de voorspelde resultaten te verbeteren.
    
    ![Op het tabblad Instellingen zijn de selectievakjes voor Topvoorspellers en Topverbeteringen ingeschakeld onder de kop Opties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_predictions_options.png)
8. In het gedeelte Velden toewijzen kunt u flowvelden toewijzen aan uw modelvelden.
    
    - Alle modelvelden moeten worden toegewezen aan een overeenkomstig flowveld.
    - Veldnamen die exact overeenkomen, worden automatisch toegewezen.
    - U kunt hetzelfde flowveld niet toewijzen aan meerdere modelvelden.
    - De datatypen van het model en het flowveld moeten overeenkomen.
        
        Als uw flowveld is toegewezen aan een ander datatype, moet u dit wijzigen, zodat het overeenkomt met het datatype dat is toegewezen aan het modelveld.
        
        Om het datatype te wijzigen gaat u naar het gedeelte Velden toewijzen en klikt u eenvoudigweg op het datatype voor het flowveld. Selecteer vervolgens het nieuwe datatype in het menu. In een volgende opschoningsstap kunt u het datatype vervolgens weer wijzigen.
        
        Zie [De datatypen bekijken die aan uw data zijn toegewezen](https://help.tableau.com/current/prep/nl-nl/prep_explore.htm#reviewdatatypes) voor meer informatie over het wijzigen van datatypen.
    
    ![Opties voor kaartvelden, waaronder dimensies en meetwaarden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_predictions_map_fields.png)
9. Klik op Toepassen om uw instellingen toe te passen en het model op uw data uit te voeren. De voorspellingsresultaten worden weergegeven in het deelvenster Profiel en het dataraster.
    
    Als u instellingen mocht wijzigen, klikt u op Toepassen om het model opnieuw uit te voeren met uw wijzigingen. Als u de stap Voorspelling verlaat voordat u klik op Toepassen, wordt het model niet uitgevoerd en gaan uw wijzigingen verloren.
    
    ![De Tableau Prep Builder-flow toont een voorspelling die aan de flow is toegevoegd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_predictions_results.png)

### Uw resultaten bekijken

Nadat u het voorspellende model op uw flowdata hebt toegepast, kunt u de flowuitvoer genereren en de nieuwe databron gebruiken om de voorspelde resultaten op rijniveau in Tableau te analyseren. Laten we voorbeeld bekijken voor meer inzicht in de resultaten van het voorspellingsmodel.

In dit onderwerp hebben we het ERP-model (Employee Retention Prediction) toegepast op onze werknemersgegevens in Tableau Prep om een waarschijnlijkheidsscore te verkrijgen dat een werknemer bij het bedrijf zal blijven.

Dit leverde de volgende resultaten op:

![Een tabel met een veld geselecteerd in de kolom Werknemers-ID.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_predictions_results2.png)

Laten we eens kijken wat deze resultaten ons vertellen voor werknemer 2:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vraag</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Voorspelling</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Waar is dit?</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hoe groot is de kans dat deze werknemer blijft?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einstein Discovery voorspelt dat er een kans is van 81,38% dat ze blijven.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Voorspellingsveld</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Welke factoren beïnvloeden dit resultaat?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Het aantal jaren bij de huidige manager verkleint de kans dat deze werknemer blijft met 2,2%.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Veld met Predictor 1 (grootste predictor)</p><p>Invloed van Predictor 1 (invloedspercentage van de grootste predictor)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Wat kan deze voorspelde uitkomst verbeteren?</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Als u het maandloon van de werknemer verhoogt van 4923 naar 5725, is de kans dat de werknemer blijft 3,86% groter.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Veld met Verbetering 1 (grootste verbetering)</p><p>Invloed van Verbetering 1 (invloedspercentage bij het doorvoeren van de voorgestelde wijziging)</p></td></tr></tbody></table>