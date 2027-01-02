---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b12f325c3078e06b98568529cf31a17c757a13068617833f78750184aea4361e
title: Best practices voor Tableau Agent
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/web_author_einstein_best_practice.md
canonical_url: https://help.tableau.com/current/online/nl-nl/web_author_einstein_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cbaa02dc2ecc6193a011a36806ad8fd5e6c9555758f26f80dc08f90cb47aa80
description: Frequently asked questions about using Tableau Agent.
products:
  - Data Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Best practices voor Tableau Agent

Tableau Agent doet zijn best om de bedoeling van uw vragen en de context van uw data en uw bedrijf te begrijpen. Maar als Tableau Agent niet over data beschikt die zijn geoptimaliseerd voor AI, kunnen er fouten optreden.

In dit artikel worden enkele stappen beschreven die u kunt nemen om de beste resultaten te behalen met Tableau Agent.

## Algemene informatie

### Schone, goed gemodelleerde data gebruiken

Rommelige data zijn lastig te analyseren en Tableau Agent is gericht op analyse, niet op het opschonen of voorbereiden van data.

- **Wel doen**: Schoon uw rommelige data op en bereid ze voor voordat u deze analyseert. Probeer uw data op te schonen met [Tableau Agent in Tableau Prep](https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm).
    - **Niet doen**: Verwachten dat een analyseagent de data voorbereidt.
- **Wel doen**: Relaties gebruiken in datamodellering.
    - **Niet doen**: Datacombinaties gebruiken. Tableau Agent begrijpt het combineren van data niet en kan alleen worden gebruikt met de primaire databron.
- **Wel doen**: Gecertificeerde databronnen gebruiken en deze bijwerken voor AI-verbruik.
- **Wel doen**: Onnodige velden verbergen. Als een gebruiker er geen visualisatie mee mag bouwen, is het beter als de agent de data niet ziet.

### Duidelijke veldnamen en beschrijvingen gebruiken

Tableau Agent begrijpt data niet op dezelfde manier als mensen. Zonder goede namen en beschrijvingen kan Tableau Agent een veld verkeerd interpreteren of twijfelen over het veld waarop de query moet worden uitgevoerd. Zorg dat de agent niet hoeft te raden hoe de data in een analyse passen.

- **Wel doen**: Unieke, beschrijvende en volledige veldnamen gebruiken.
    - **Niet doen**: Een veldnaam laten staan op 'Leeftijd' als het 'Leeftijd bij sluiten van case' zou kunnen zijn
    - **Niet doen**: Afkortingen of dubbelzinnige velden laten staan, zoals 'P\_ID' of 'Name'
    - **Niet doen**: Dubbele veldnamen gebruiken of namen die te veel op elkaar lijken. Bijvoorbeeld 'Regio1', 'Regio1\_kopie'. Gebruik een unieke naam voor elk veld of verberg duplicaten als deze niet nodig zijn in uw analyse.
- **Wel doen**: Een beschrijving opgeven die definieert wat het veld is.
- **Wel doen**: De zakelijke context en verwachte synoniemen opnemen.
    - **Niet doen**: Ervan uitgaan dat al uw gebruikers altijd naar de officiële naam van het veld verwijzen
- **Wel doen**: Beschrijven hoe het veld doorgaans in analyses wordt gebruikt en waarin het verschilt van vergelijkbare velden.
    - **Niet doen**: Beschrijvingen kopiëren en in vergelijkbare velden plakken
- **Wel doen**: De beschrijvingen voor standaard Salesforce-velden bijhouden.
- **Wel doen**: Eventuele unieke bedrijfslogica of data-afwijkingen documenteren (zoals hoe null-waarden moeten worden geïnterpreteerd of wanneer 'Factuurdatum' moet worden gebruikt in plaats van 'Aankoopdatum').

### Bedrijfsvoorkeuren maken

_Alleen van toepassing op Tableau Agent in Dashboards in de mogelijkheid Vraag-en-antwoordfunctie voor dashboard_

Om Tableau Agent te verankeren in de bedrijfskennis van uw organisatie, kunt u bedrijfsvoorkeuren definiëren. Bedrijfsvoorkeuren bevatten bijvoorbeeld elementen als voor het hele bedrijf geldende regels, terminologie en bedrijfslogica (zoals het definiëren van boekjaren of voorraaddrempels).

Vanaf versie 2026.3 kan Tableau Agent in Dashboards integreren met Tableau Knowledge om algemene bedrijfsvoorkeuren op te nemen. Tableau Knowledge is een zakelijke oplossing voor kennisbeheer waarmee AI-agents de data en bedrijfscontext van uw organisatie kunnen begrijpen door Tableau Cloud-inhoud en bedrijfskennis te verbinden in live kennisdiagrammen. Zie [Over Tableau Knowledge](https://help.tableau.com/current/online/nl-nl/tableau_knowledge_about.htm) voor meer informatie.

Bedrijfsvoorkeuren kunnen op twee niveaus worden geconfigureerd:

- **Algemene bedrijfsvoorkeuren** (gedefinieerd in Tableau Knowledge):
    
    - Algemeen ingesteld voor een volledig kennisdiagram in Tableau Knowledge.
    - Tableau Agent gebruikt deze algemene voorkeuren bij het beantwoorden van gebruikersvragen die worden verwerkt via mogelijkheden voor natuurlijke taal als de werkmap als knooppunt in het kennisdiagram is opgenomen en als het betreffende diagram het standaarddiagram is.
        
        **Opmerking**: algemene voorkeuren die in Tableau Knowledge zijn ingesteld, zijn van toepassing tijdens de evaluatie van query's, maar worden niet weergegeven bij het rechtstreeks via een query opvragen of weergeven van bedrijfsvoorkeuren vanuit Tableau Agent in de Vraag-en-antwoordfunctie voor dashboard. Tableau Knowledge moet zijn ingeschakeld in de site-instellingen. Tableau Knowledge is alleen beschikbaar in Tableau Cloud. Zie [AI inschakelen in uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor meer informatie.

- **Bedrijfsvoorkeuren op werkmapniveau** (ingesteld in de werkmap-/dashboardinstellingen):
    
    - Rechtstreeks geüpload of toegevoegd aan een werkmap in Tableau.
    - Tableau Agent gebruikt deze voorkeuren bij het beantwoorden van gebruikersquery's voor dashboards in die werkmap.
    - Bedrijfsvoorkeuren voor werkmappen worden weergegeven wanneer u de lijst met voorkeuren voor die werkmap opvraagt of bekijkt.
    - Tableau Knowledge neemt deze bedrijfsvoorkeuren van de werkmap automatisch op bij publicatie en koppelt ze aan het werkmapknooppunt als dit is opgenomen in het kennisdiagram.
    - Als u via Tableau Agent in de Vraag-en-antwoordfunctie voor dashboard om een lijst met bedrijfsvoorkeuren vraagt, retourneert Tableau Agent alleen de bedrijfsvoorkeuren op werkmapniveau.

Zie [De kwaliteit van de respons voor de Vraag-en-antwoordfunctie voor dashboard verbeteren](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) voor meer informatie.

Volg deze richtlijnen bij het maken van uw bestand met bedrijfsvoorkeuren:

- **Wel doen**: duidelijke, beknopte, individuele voorkeuren opstellen, aangeduid met een '#' aan het begin van elk voorkeursitem. Tableau Agent interpreteert dit als het scheidingsteken tussen voorkeuren. U kunt een of meer extra regels tussen deze scheidingstekens plaatsen voor een verdere uitleg van de bedrijfsvoorkeur.
    
    Voorbeeld:
    
    \# Omzet is in USD
    
    Maak op met een $, gebruik een komma als scheidingsteken voor duizendtallen. Voeg geen centen toe.
    
    - **Niet doen**: bedrijfsvoorkeuren op werkmapniveau maken die in strijd zijn met algemene bedrijfsvoorkeuren die zijn gedefinieerd in Tableau Knowledge.
        
        Tableau Agent kan bij het beantwoorden van vragen verwijzen naar zowel algemene bedrijfsvoorkeuren als bedrijfsvoorkeuren op werkmapniveau. Tegenstrijdige bedrijfsvoorkeuren kunnen ertoe leiden dat Tableau Agent in verwarring raakt.
        
        **Opmerking**: dit is alleen van toepassing als u Tableau Knowledge gebruikt en uw werkmap als knooppunt in het kennisdiagram is opgenomen.
    - **Niet doen**: meer dan 50 voorkeuren of meer dan 8000 tekens opnemen.
        
        **Opmerking**: de limiet van 8000 tekens begint bij de eerste geldige voorkeurskoptekst en is inclusief witruimte (voorwerk uitgesloten). Als een bestand meer dan 8000 tekens bevat, worden voorkeuren op volgorde geladen tot aan die limiet. Bovendien mag de totale bestandsgrootte (inclusief voorwerk) niet groter zijn dan 500 kB.
    - **Niet doen**: complexe instructies opnemen. Splits de instructies liever op in eenvoudige, afzonderlijke voorkeuren.
- **Wel doen**: rechtstreeks naar exacte veldnamen of berekende velden in uw databron verwijzen om duidelijk te maken op welke velden uw bedrijfsvoorkeur van toepassing is.
    
    - **Niet doen**: vage of dubbelzinnige veldverwijzingen gebruiken, zodat Tableau Agent moet raden naar welk veld of welke statistiek u verwijst.
- **Wel doen**: berekende velden rechtstreeks in uw databron maken voordat u uw voorkeuren schrijft en vervolgens in uw instructies naar die berekende velden verwijzen.
    
    - **Niet doen**: regels in uw bedrijfsvoorkeuren schrijven die vereisen dat Tableau Agent ter plekke en onvoorbereid wiskundige bewerkingen uitvoert of formules met meerdere stappen definieert. Bijvoorbeeld: 'Vermenigvuldig percentages met 100'.
- **Wel doen**: domeinspecifieke richtlijnen en unieke terminologie voor uw organisatie opnemen. Bijvoorbeeld 'Bij verwijzing naar opportunity's, is TPS de afkorting van totale productsales' of informatie die niet is opgenomen in het schema van uw semantische model.
    
    - **Niet doen**: algemene bedrijfsinformatie vermelden. Tableau Agent heeft specifieke informatie nodig over het interpreteren of weergeven van data.

De volgende typen bedrijfsvoorkeuren worden momenteel niet ondersteund:

- **Niet voor gebruik door AI**: onderwerpen of vragen blokkeren. Bijvoorbeeld: 'Beantwoord geen vragen over salaris'.
- **Visuele opmaak**: bijvoorbeeld 'Gebruik een lijndiagram om Verkoop in de loop van de tijd' uit te drukken.
- **Structuur van LLM-respons**: bijvoorbeeld 'Geen visualisatie tonen bij respons' of 'Zeg bij elke respons eerst 'bedankt', laat dan het antwoord zien en besluit elke respons met 'tot ziens'.

### Berekende velden vooraf definiëren

Hoewel Tableau Agent kan helpen bij het maken van berekeningen via natuurlijke taal, is het belangrijk om op de juiste en duidelijke wijze om een berekening te vragen. Anders kan een onjuiste berekening het resultaat zijn.

- **Wel doen**: Van tevoren veelgebruikte berekeningen maken ten behoeve van consistentie en nauwkeurigheid.

### Veldeigenschappen opgeven

De agent vertrouwt op veldeigenschappen als een soort analytische vangrails. Standaard of verkeerd geconfigureerde eigenschappen kunnen tot tegenvallende analytische resultaten leiden.

- **Wel doen**: Veldrollen (dimensies en meetwaarden) en datatypen (zoals datum, numeriek, Booleaans) verifiëren.
    - **Niet doen**: Een veld, zoals Postcode, als een numeriek veld (meetwaarde) laten staan als het als een kenmerk (dimensie) moet worden beschouwd.
    - **Niet doen**: Datums opslaan als tekst.
- **Wel doen**: Een standaardaggregatie instellen.
    - **Niet doen**: Ervan uitgaan dat de gebruiker of agent weet dat het gemiddelde moet worden gebruikt met 'eenheidsprijs' in plaats van som

## Checklist voor AI-gereedheid

Gebruik deze checklist voor best practices bij het voorbereiden van uw gepubliceerde databron en werkmappen voor AI-gebruik.

**Modelstructuur**

![Selectievakje](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_best_practice_checkbox.png "tab_gai") Data opschonen

![Selectievakje](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_best_practice_checkbox.png "tab_gai") Bedrijfsvoorkeuren (.md of .txt) worden naar de werkmap geüpload met duidelijke regels die unieke domeinlogica beschrijven. Bij gebruik van Tableau Knowledge worden algemene bedrijfsvoorkeuren gedefinieerd.

**Opmerking**: bedrijfsvoorkeuren worden momenteel alleen gebruikt door Tableau Agent in Dashboards, in Vraag-en-antwoordfunctie voor dashboard.

![Selectievakje](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_best_practice_checkbox.png "tab_gai") Relaties gebruiken in datamodellering

![Selectievakje](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_best_practice_checkbox.png "tab_gai") Geen datacombinatie

**Velden**

![Selectievakje](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_best_practice_checkbox.png "tab_gai") Veldnamen zijn specifiek en contextgevoelig

![Selectievakje](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_best_practice_checkbox.png "tab_gai") Alle velden hebben bruikbare en unieke beschrijvingen

![Selectievakje](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_best_practice_checkbox.png "tab_gai") Onnodige velden zijn verborgen

![Selectievakje](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_best_practice_checkbox.png "tab_gai") Er bestaan al veelgebruikte of verwachte berekeningen

![Selectievakje](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_best_practice_checkbox.png "tab_gai") Velden hebben de juiste eigenschappen: rol, datatype, standaardaggregatie