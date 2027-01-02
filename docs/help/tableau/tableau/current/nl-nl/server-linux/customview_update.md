---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74665ac6dda59e27605679d8203ebf4214a4d548370430564c27ff2b5da68720
title: Inhoud onderhouden met aangepaste weergaven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/customview_update.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/customview_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63debd348fd4c03da58ece80e6c171e6fed941d6cfec6926d53939b96205378c
description: Avoid breaking custom views when editing workbooks or data sources.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Inhoud onderhouden met aangepaste weergaven

Als maken van inhoud is het belangrijk om te begrijpen hoe updates die u aanbrengt in werkmappen en databronnen van invloed kunnen zijn op de eindgebruiker. Aangepaste weergaven zijn een populaire manier om te personaliseren hoe visualisaties worden gebruikt, maar aangepaste weergaven kunnen gaan splitsen als de broninhoud verandert. Breng, voor zover mogelijk, geen wijzigingen aan waarvan bekend is dat ze van invloed zijn op aangepaste weergaven. Als u wijzigingen moet aanbrengen, volgt u de stappen die verderop in dit onderwerp worden beschreven.

Over het algemeen zijn er enkele best practices bij het werken met inhoud die deze aangepaste weergaven gebruikt.

- Adviseer eindgebruikers om alleen aangepaste weergaven te maken van stabiele inhoud
    - Gebruik projecten of naamgevingssystemen om werkmappen te identificeren die worden gewijzigd. Raad gebruikers aan bij deze mappen geen aangepaste weergaven te maken.
- Test wijzigingen in een staging- of ontwikkelomgeving. Test aangepaste weergaven die representatief zijn voor de verwachte filters, gebruikersacties, parameterinstellingen en andere aanpassingen.
- Breng gebruikers op de hoogte van voorgenomen wijzigingen die aangepaste weergaven kunnen verstoren voordat u ze publiceert. U kunt een lijst met alle aangepaste weergaven ophalen die op een werkmap zijn toegepast [met behulp van de aangepaste weergavemethoden in de REST API van Tableau](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_workbooks_and_views.htm#list_custom_views) (in het Engels).

## Wijzigingen die van invloed zijn op aangepaste weergaven

Hoewel het het beste is om eventuele wijzigingen te testen om de impact ervan op aangepaste weergaven te controleren, zijn er enkele updates waarvan bekend is dat ze invloed hebben op aangepaste weergaven.

Deze lijst is niet volledig en is uitsluitend bedoeld als richtlijn.

### Wijzigingen in werkmappen

- **Naamswijziging** Als u de naam van de werkmap – of het blad waaraan de aangepaste weergave is gekoppeld – wijzigt, worden de aangepaste weergaven gesplitst.
- **Parameters** Het toevoegen of verwijderen van een parameter kan ertoe leiden dat een aangepaste weergave wordt onderbroken of niet zoals verwacht wordt bijgewerkt.
    - Als een parameter aan de originele inhoud wordt toegevoegd, kan de aangepaste weergave gaan splitsen.
    - Als een parameterbesturingselement wordt verwijderd, behouden berekende velden die de invoer ervan gebruikten hun laatste waarde. Deze elementen kunnen daarna niet meer worden aangepast.
- **Filters** Als u een filter verwijdert, wordt het filterbesturingselement verwijderd. De data behouden echter de gefilterde status.
    - Over het algemeen blijft een aangepaste weergave werken, als een filter, dat in die weergave wordt gebruikt, uit de oorspronkelijke inhoud wordt verwijderd. De data blijven echter gefilterd zonder dat er een filterbesturingselement aanwezig is. Dit betekent dat gebruikers de filterselectie niet vanuit de aangepaste weergave kunnen wijzigen.
    - Door het filterbesturingselement van schuifregelaar in relatieve datum te wijzigen, wordt het filter niet aangepast om de relatieve datum zoals verwacht en nauwkeurig weer te geven.
    - Als aangepaste weergaven worden gebruikt om filterselecties te beheren, kunt u overwegen om in plaats daarvan filterparameters in een gedeelde URL op te nemen.
- **Bladen verbergen** Door een blad te verbergen worden de aangepaste weergaven op dat blad verbroken, zelfs als het blad later weer zichtbaar wordt gemaakt.
- **Opnieuw publiceren** Als u een werkmap verwijdert en opnieuw publiceert, worden de aangepaste weergaven ervan gesplitst.
- **Standaardwaarden**. Als een aangepaste weergave is gedefinieerd door een standaardwaarde (bijvoorbeeld voor een parameter, set of filter) en de standaardwaarde verandert, dan wordt de aangepaste weergave bijgewerkt met de nieuwe waarde. Als de aangepaste weergave aan een specifieke waarde moet worden gekoppeld, kunt u het best die waarde gebruiken in plaats van te vertrouwen op <standaardwaarde>.

### Databronwijzigingen

- **Databronwijzigingen** Als u een databron vervangt met behulp van de functie Databron vervangen of als u een ingesloten databron vervangt door een gepubliceerde kopie van dezelfde databron, worden de aangepaste weergaven gesplitst.
- **Datatype** Als u het datatype van een veld wijzigt dat relevant is voor de aangepaste weergave, wordt de aangepaste weergave gesplitst.
- **Velden verwijderen** Het verwijderen van velden, berekeningen, groepen of sets waarop aangepaste weergaven zijn gebaseerd, onderbreekt de aangepaste weergave.

## Inhoud veilig bijwerken

Hieronder volgt een aantal best practices om het risico op het opdelen van bestaande aangepaste weergaven te minimaliseren.

- Bewerk de werkmappen en wijzigingen in de databronnen afzonderlijk.
- Publiceer een werkmap met een vervangen databron niet opnieuw.
- Bewerk een lokale versie van de werkmap of databron en publiceer deze opnieuw met dezelfde naam.

### Een werkmap wijzigen

Bij deze stappen wordt ervan uitgegaan dat de werkmap een liveverbinding met een afzonderlijk gepubliceerde databron gebruikt en over bestaande aangepaste weergaven beschikt.

#### Een werkmap wijzigen met webbewerking

Webbewerking is de aangeraden methode voor het wijzigen van een werkmap. Gebruik alleen Tableau Desktop indien nodig.

1. Bewerk een werkmap in de browser en vermijd de eerder genoemde items waarvan bekend is dat ze aangepaste weergaven opdelen.
    - Als u de data moet wijzigen, kunt u dit op een later moment doen. Zie het gedeelte over het wijzigen van een databron.
2. Publiceer de werkmap op dezelfde locatie met dezelfde naam. U overschrijft daarbij de bestaande versie.

#### Een werkmap wijzigen met Tableau Desktop

Wijzig werkmappen indien mogelijk in de browser. Gebruik alleen Tableau Desktop indien nodig.

1. Open een lokale versie van de werkmap (download de werkmap eerst als u hem nog niet hebt).
2. Bewerk de werkmap en vermijd de eerder genoemde items waarvan bekend is dat ze aangepaste weergaven opdelen.
    - Als u de data moet wijzigen, kunt u dit op een later moment doen. Zie het gedeelte over het wijzigen van een databron.
3. Publiceer de werkmap op dezelfde locatie met dezelfde naam. U vervangt daarbij de bestaande versie.
    - Vink de optie "Werkmap bijwerken om de gepubliceerde databron te gebruiken" _niet_ aan.

### Een databron wijzigen

1. Open een lokale versie van de databron in Tableau Desktop door de werkmap te downloaden en een lokale kopie van de databron te maken:
    
    1. Download de werkmap en open deze vervolgens in Tableau Desktop.
    2. Klik met de rechtermuisknop op de databron en selecteer "Een lokale kopie maken".
    3. Klik met de rechtermuisknop op de nieuwe databron en selecteer "Databron vervangen".
    4. Vervang de bestaande verbinding met de gepubliceerde databron door de nieuwe lokale kopie.
    
    **Opmerking**: Het gebruik van een lokale versie in een werkmap heeft de voorkeur, omdat u hiermee wijzigingen in de databron rechtstreeks in de werkmap kunt controleren. Als alternatief kunt u de databron downloaden of een lokaal opgeslagen kopie gebruiken.
2. Bewerk de databron en vermijd de eerder genoemde items waarvan bekend is dat ze aangepaste weergaven opdelen.
3. Publiceer de databron .
    1. Gebruik dezelfde naam en overschrijf de bestaande databron.
    2. Vink de optie "Werkmap bijwerken om de gepubliceerde databron te gebruiken" niet aan.
    3. De werkmap met de gewijzigde databron mag niet worden gepubliceerd. Zie de sectie over het wijzigen van werkmappen als er wijzigingen moeten worden aangebracht in de inhoud van de werkmap.

## Opgedeelde aangepaste weergaven onderzoeken

**Opmerking**: In deze sectie wordt ervan uitgegaan dat u bekend bent met XML en eenvoudige opdrachtregelinteracties.

In een .twb-werkmapbestand bevat de XML van een werkmap identificerende tags voor elementen van de werkmap. Wanneer een aangepaste weergave wordt aangemaakt, wordt er een momentopname gemaakt van de interactieve elementen (zoals filter- of setwaarden, parameters of geselecteerde markeringen) en hun waarden. Wanneer een aangepaste weergave wordt geopend, past Tableau de kenmerkwaarden die in de aangepaste weergave zijn opgeslagen, toe op de relevante element-ID's. Als de element-ID's worden gewijzigd of de kenmerkwaarden niet kunnen worden geladen, wordt de aangepaste weergave opgedeeld.

U kunt achterhalen welke wijziging het opdelen van de aangepaste weergave heeft veroorzaakt door het .twb-bestand van vóór en ná de wijziging te vergelijken.

1. U hebt een .twb-bestand van de werkmap nodig wanneer de aangepaste weergave naar behoren functioneert (sla een kopie van de inhoud op voordat u wijzigingen aanbrengt).
2. Voer in een andere kopie van de werkmap de wijziging door die vermoedelijk veroorzaakt dat de aangepaste weergave wordt opgedeeld en sla deze op als een ander .twb-bestand.
3. Voer in de opdrachtregel de volgende opdracht uit (de bestanden uit stap één worden vervangen met bestand1.twb en uit stap twee met bestand2.twb).
    
    vimdiff file1.twb file2.twb
4. In de resultaten zijn de wijzigingen tussen de bestanden gemarkeerd.

De volgende ID's en kenmerkwaarden (in **\[rechte haken\]**) delen aangepaste weergaven op als ze worden gewijzigd:

```
<datasources>
	<datasource name='[ID]'>

<worksheets>
	<worksheet name='[ID]'>
<table>
<view>
<datasource-dependencies datasource='[ID]'>
<column datatype='[Value]' name='[Value]'>

<dashboards>
	<dashboard name='[ID]'>
```