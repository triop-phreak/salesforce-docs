---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca0541fae8bfe003ac78bc0c467e81298c2ddd48c63faacc201c22f1be00c7c2
title: Aan de slag met Data uitleggen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/explain_data_basics.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/explain_data_basics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5932f1918e66603f9220559aa69e013708f5bd166a4e0c7fdadbf0460d396457
description: Get started running Explain Data on a dashboard, sheet, or mark.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aan de slag met Data uitleggen

Gebruik Data uitleggen in uw analyseflow terwijl u de markeringen in een visualisatie verkent. Data uitleggen wordt automatisch uitgevoerd wanneer het venster Datagids is geopend en wordt bijgewerkt op basis van de huidige selectie (dashboard, blad of markering).

<table style="margin-left: 0; margin-right: auto; width: 100%"><colgroup><col style="width: 350px;"><col style="width: 350px;"></colgroup><tbody><tr><td class="table--plain"><p style="font-weight: bold;">Data uitleggen gebruiken</p><ul><li><a href="#RunExD" class="xref">Data uitleggen uitvoeren op een dashboard, blad of markering</a></li><li><a href="#Drill" class="xref">Dieper ingaan op uitleg</a></li><li><a href="#ViewFields" class="xref">Geanalyseerde velden weergeven</a></li><li><a href="#TermsToKnow" class="xref">Termen en concepten in uitleg</a></li><li><a href="https://help.tableau.com/current/public/desktop/nl-nl/explain_data_explanation_types.htm">Uitlegtypen</a></li></ul></td><td class="table--plain"><p style="font-weight: bold;">Werkmappen maken en toegang beheren</p><ul><li><a href="https://help.tableau.com/current/public/desktop/nl-nl/explain_data_requirements.htm" target="_blank">Vereisten en overwegingen voor het gebruik van Data uitleggen</a></li><li><a href="https://help.tableau.com/current/public/desktop/nl-nl/explain_data_control_access.htm" target="_blank">Data-instellingen uitleggen wijzigen (alleen voor auteurs)</a></li><li><a href="https://help.tableau.com/current/public/desktop/nl-nl/explain_data_control_access.htm" class="xref">Toegang tot Data uitleggen beheren</a></li><li><a href="https://help.tableau.com/current/public/desktop/nl-nl/explain_data_enable.htm" class="xref">Data uitleggen voor een site in- of uitschakelen</a></li><li><a href="https://help.tableau.com/current/public/desktop/nl-nl/explain_data_explained.htm" class="xref">Hoe Data uitleggen werkt</a></li></ul></td></tr></tbody></table>

## Data uitleggen uitvoeren op een dashboard, blad of markering

Dit zijn de basisstappen voor het uitvoeren van Data uitleggen in Tableau Desktop, Tableau Cloud en Tableau Server:

1. Open een dashboard of blad in een werkmap.
2. Selecteer in de weergavewerkbalk Datagids ![Pictogram Datagids](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_guide_icon.png) om het venster Datagids te openen.
3. Als u een dashboard opent, analyseert Data uitleggen het op uitschieters.  
      
    ![Gedetecteerde uitschieters die worden weergegeven in de Datagids voor een dashboard](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_dg_dashboard.png)  
      
    Als u een blad in het dashboard selecteert, analyseert Data uitleggen de markeringen in dat blad op uitschieters.  
      
    ![In Data uitleggen wordt een gedetailleerde uitleg voor een geselecteerd werkblad gegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_dg_sheet.png)  
      
    Als u een markering in het dashboard selecteert, analyseert Data uitleggen specifiek die markering op uitleg.  
      
    ![In Data uitleggen wordt een gedetailleerde uitleg voor een geselecteerd merk gegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_dg_mark.png)  
      
    De markeringen die worden uitgelegd, worden gehighlight in de visualisatie wanneer u de bijbehorende uitleg selecteert.

Optioneel kunt u ook een markering in een visualisatie selecteren en de cursor over de markering bewegen. Selecteer in het knopinfomenu **Datagids** ![Pictogram Datagids](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_guide_icon.png).  
  
![Afbeelding van de markeringsknopinfo met het pictogram Datagids geselecteerd](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_tooltip_dg2.png)

Selecteer in Tableau Public het lampje in het knopinfomenu om Data uitleggen uit te voeren.  
  
![Klik op het lamppictogram in het knopinfomenu van een markering om Data uitleggen uit te voeren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_tooltip_button.png)  
  
Een mogelijke uitleg voor de waarde van de geanalyseerde markering wordt weergegeven in het venster Datagids. Selecteer verschillende uitlegnamen om de details uit te breiden en begin met verkennen.

### Machtigingen voor Data uitleggen vereist om uitleg te zien

Als u Gedetecteerde uitschieters ziet met de opmerking om contact op te nemen met de eigenaar van de visualisatie, betekent dit dat u toestemming nodig hebt om deze typen uitleg te zien. Selecteer de naam van de eigenaar om naar de Tableau-inhoudspagina met zijn of haar e-mailadres te gaan. Neem contact op met de eigenaar en vraag of deze u toestemming kan geven voor Data uitleggen voor de werkmap of weergave.

Als u de eigenaar van de werkmap bent, kunt u voor meer informatie over het instellen van machtigingen terecht op [Beheren wie Data uitleggen mag gebruiken en wat ze mogen zien](https://help.tableau.com/current/public/desktop/nl-nl/explain_data_control_access.htm#Control).

### Tips voor het gebruik van Data uitleggen

- Het is niet mogelijk om meerdere markeringen te selecteren om met elkaar te vergelijken.
- De weergave moet markeringen bevatten die zijn geaggregeerd met behulp van SUM, AVG, COUNT, COUNTD of AGG (een berekend veld).
- Wanneer Data uitleggen het geselecteerde type markering niet kan analyseren, wordt er een bericht weergegeven waarin de reden hiervoor wordt aangegeven. Zie [Situaties waarin Data uitleggen niet beschikbaar is](https://help.tableau.com/current/public/desktop/nl-nl/explain_data_requirements.htm#NotAvailable) voor meer informatie.
- De data die u analyseert, moet afkomstig zijn uit één primaire databron. Data uitleggen werkt niet met gemengde of kubusdatabronnen.
- Zie [Vereisten en overwegingen voor het gebruik van Data uitleggen](https://help.tableau.com/current/public/desktop/nl-nl/explain_data_requirements.htm) voor informatie over welke kenmerken een databron interessanter maken voor gebruik met Data uitleggen.

## Dieper ingaan op uitleg

1. Selecteer in het venster Datagids een uitlegnaam om meer details te bekijken.
    
    Selecteer een uitleg om de details ervan uit te vouwen of op te vouwen.
2. Scrol naar beneden om meer uitlegdetails te zien.
3. Wijs met de muis de grafieken aan in de uitleg om details over verschillende datapunten te bekijken. Selecteer het pictogram Openen ![Het pictogram Weergave openen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_openviewicon.png) om een grotere versie van de visualisatie te zien.
    
    Creators of Explorers die de weergave openen voor bewerking, kunnen op het pictogram Openen ![Het pictogram Weergave openen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_openviewicon.png) klikken om de visualisatie als een nieuw werkblad te openen en de data verder te verkennen.
    
    **Opmerking**: Creators en Explorers met bewerkingsmachtigingen kunnen ook de instellingen voor Data uitleggen beheren. Zie [Toegang tot Data uitleggen beheren](https://help.tableau.com/current/public/desktop/nl-nl/explain_data_control_access.htm) voor meer informatie.
4. Wijs met de muis het Hulp-pictogram ![Help-pictogram Data uitleggen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_helpicon.png) aan om de knopinfohulp te bekijken voor een uitleg. Selecteer het Hulp-pictogram ![Help-pictogram Data uitleggen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_helpicon.png) om de knopinfo open te houden. Selecteer een link **Meer informatie** om het gerelateerde Hulp-onderwerp te openen.

## Geanalyseerde velden weergeven

1. [Data uitleggen uitvoeren op een dashboard, blad of markering](#RunExD).
2. Selecteer in het venster Datagids onder **Onderliggende waarden verkennen voor** een doelmeetwaardenaam.  
    ![Details van Data uitleggen voor een geanalyseerde markering, met gehighlighte tekst die een hogere dan verwachte som voor de reisafstand beschrijft, namelijk 8800.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_viewfields1.png)
3. Selecteer de link _aantal-velden_ onderaan het venster.  
    ![Details van Data uitleggen voor een geanalyseerde markering, met de tekst '14 van de 23 velden' gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_viewfields2.png)

Auteurs kunnen Data-instellingen uitleggen openen om te bepalen welke velden in de analyse worden opgenomen. Zie [Velden wijzigen die worden gebruikt voor statistische analyse](https://help.tableau.com/current/public/desktop/nl-nl/explain_data_lm_status.htm#IncludeExcludeFields) voor meer informatie.

## Termen en concepten in uitleg

De volgende termen en concepten komen vaak voor in uitleg. Het kan nuttig zijn om vertrouwd te raken met de betekenis ervan in de context van het gebruik van Data uitleggen.

Wat is een markering?

Een markering is een selecteerbaar datapunt dat een aantal onderliggende recordwaarden in uw data samenvat. Een markering kan bestaan uit één enkel record of uit meerdere records die zijn geaggregeerd. Markeringen in Tableau kunnen op veel verschillende manieren worden weergegeven, bijvoorbeeld als lijnen, vormen, balken en celtekst.

Tableau haalt de records op die de markering vormen op basis van de kruising van de velden in de weergave.

De **geanalyseerde markering** verwijst naar een markering in een dashboard of blad die door Data uitleggen is geanalyseerd.

Zie [Markeringen](https://help.tableau.com/current/pro/desktop/nl-nl/view_parts.htm#Marks) voor meer informatie over markeringen.

Wat betekent verwacht?

De verwachte waarde voor een markering is de mediaanwaarde in het verwachte bereik van waarden in de onderliggende data in uw visualisatie. Het verwachte bereik is het bereik van waarden tussen het 15e en 85e percentiel dat het statistische model voorspelt voor de geanalyseerde markering. Tableau bepaalt het verwachte bereik telkens wanneer een statistische analyse op een geselecteerde markering wordt uitgevoerd.

Als een samenvatting van de verwachte waarde aangeeft dat de markering _lager dan verwacht_ of _hoger dan verwacht_ is, betekent dit dat de geaggregeerde markeringswaarde buiten het bereik van waarden ligt dat een statistisch model voor de markering voorspelt. Als een samenvatting van de verwachte waarde aangeeft dat de markering _iets lager_ of _iets hoger_ is dan verwacht of _binnen het bereik van de natuurlijke variatie_ ligt, betekent dit dat de geaggregeerde markeringswaarde binnen het bereik van de voorspelde markeringswaarden ligt, maar lager of hoger is dan de mediaan.

Zie [Wat is een verwacht bereik?](https://help.tableau.com/current/pro/desktop/nl-nl/explain_data_explained.htm#ExpectedRangeLM) voor meer informatie.

Wat zijn dimensies en meetwaarden?

Elke kolomnaam in een database is een veld. De velden Productnaam en Verkoop zijn bijvoorbeeld allebei een veld. In Tableau worden velden die data categoriseren, zoals Productnaam, dimensies genoemd. Velden met kwantificeerbare data, zoals Verkoop, worden meetwaarden genoemd. Tableau aggregeert standaard meetwaarden wanneer u ze naar een weergave sleept.

In sommige verklaringen wordt beschreven hoe de onderliggende recordwaarden en de aggregaties van die waarden kunnen bijdragen aan de waarde van de geanalyseerde markering. Andere verklaringen kunnen betrekking hebben op de distributie van waarden over een dimensie voor de geanalyseerde markering.

Wanneer u Data uitleggen uitvoert op een markering, houdt de analyse rekening met dimensies en meetwaarden in de databron die niet in de weergave worden weergegeven. Deze velden worden niet-gevisualiseerde dimensies en niet-gevisualiseerde meetwaarden genoemd.

Zie [Dimensies en meetwaarden](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie over dimensies en meetwaarden.

Wat is een aggregaat of aggregatie?

Een aggregaat is een waarde die een samenvatting of totaal is. Tableau past automatisch aggregaties zoals SUM of AVG toe wanneer u een meetwaarde naar Rijen, Kolommen, een optie kaart Markeringen of de weergave sleept. Meetwaarden worden bijvoorbeeld weergegeven als SUM(Sales) of AVG(Sales) om aan te geven hoe de meetwaarde wordt geaggregeerd.

Om Data uitleggen te kunnen gebruiken, moet uw visualisatie een meetwaarde gebruiken die is geaggregeerd met SUM, AVG, COUNT, COUNTD of AGG.

Zie [Data-aggregatie in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_aggregation.htm) voor meer informatie over aggregatie.

Wat is een recordwaarde?

Een record is een rij in een databasetabel. Een rij bevat waarden die overeenkomen met elk veld. In dit voorbeeld zijn Categorie, Productnaam en Verkoop velden (of kolommen). De waarden zijn Meubilair, Staande lamp en $ 96.

<table class="table--plain" style="width: 360px"><colgroup><col style="width: 120px;"><col style="width: 120px;"><col style="width: 120px;"></colgroup><tbody><tr><td style="font-weight: bold;">Categorie</td><td style="font-weight: bold;">Productnaam</td><td style="font-weight: bold;">Verkoop</td></tr><tr><td>Meubilair</td><td>Staande lamp</td><td>$&nbsp;96,00</td></tr></tbody></table>

Wat is een distributie?

Een distributie is een lijst met alle mogelijke waarden (of intervallen) van de data. Deze geeft ook aan hoe vaak elke waarde voorkomt (frequentie).