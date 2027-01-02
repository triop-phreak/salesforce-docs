---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2326eca36f318090475048b234e503788d0cf337a4c7156dce2a1f4f942bad80
title: Problemen met joins oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/joins_troubleshoot.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/joins_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3bff9c2e6cfb350307eb985afe452988a553ebf906407a8cd133b8de2d4fbfd
description: Troubleshoot join issues like over-counting, duplicated data, and broken joins.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met joins oplossen

**Opmerking**: Als uw join data verkeerd telt, kan dit een teken zijn dat u in plaats daarvan een relatie moet gebruiken.Zie [Uw data relateren](https://help.tableau.com/current/pro/desktop/nl-nl/relate_tables.htm) voor meer informatie over relaties.Zie [Kardinaliteit en referentiële integriteit](https://help.tableau.com/current/pro/desktop/nl-nl/cardinality_and_ri.htm) voor informatie over hoe Tableau omgaat met het combineren van data uit verschillende detailniveaus (zoals veel-op-veel-relaties),

## Overmatige telling van waarden of dubbele data

Wanneer u verbinding maakt met meerdere tabellen en er join van maakt, stelt u een _gedenormaliseerde_ versie van de data op.In sommige gevallen behandelt Tableau meerdere tabellen als één tabel.Wanneer meerdere tabellen als één tabel worden behandeld, nadat een join is gemaakt van de tabellen, worden op _alle_ tabellen query's uitgevoerd.Hierdoor kunnen er te veel waarden worden geteld.

Stel dat u bijvoorbeeld twee tabellen hebt. De eerste tabel bevat werknemersdata, zoals de werknemers-ID en het salaris.De tweede tabel bevat organisatorische informatie, zoals afdelingsnamen.

<table><colgroup></colgroup><tbody><tr><td><p><b>Tabel 1</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Werknemers-ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Naam</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Salaris</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20106</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kim, Michelle</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">63000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wilson, Henry</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">61000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20108</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Smith, John</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">65000</td></tr></tbody></table></td><td><p><b>Tabel 2</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Afdeling</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Indiensttredingsdatum</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Werknemers-ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Organisatie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ontwikkeling</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16-6-2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20289</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Strategie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ondersteuning</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28-7-2015</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Activiteiten</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ondersteuning</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5-8-2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20299</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Activiteiten</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Verkoop</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">25-8-2016</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Activiteiten</td></tr></tbody></table></td></tr></tbody></table>

Als u een join van deze tabellen maakt op **Werknemers-ID**, wordt het salaris van een werknemer meer dan één keer meegerekend, omdat de werknemer aan meerdere afdelingen is gekoppeld.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Werknemers-ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Naam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Salaris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Afdeling</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Indiensttredingsdatum</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Organisatie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wilson, Henry</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">61000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ondersteuning</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28-7-2015</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Activiteiten</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Wilson, Henry</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">61000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Verkoop</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">25-8-2016</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Activiteiten</td></tr></tbody></table>

Dit is een voorbeeld van een-op-veel-kardinaliteit (één werknemers-ID in Tabel 1 heeft meerdere resultaten in Tabel 2).Zie [Relatiequery's optimaliseren met prestatieopties](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_relationships_perfoptions.htm) voor meer informatie over kardinaliteit tussen tabellen.

Om dit probleem op te lossen, kunt u het volgende doen:

- **De data relateren:** In plaats van een join te maken, waardoor uw data mogelijk worden gedupliceerd, kunt u relaties gebruiken.Zie [Uw data relateren](https://help.tableau.com/current/pro/desktop/nl-nl/relate_tables.htm) voor meer informatie.
    
    **De aggregatie wijzigen:** Afhankelijk van uw analyse kunt u de MIN\- of **AVG**\-aggregatie gebruiken om overtelling te voorkomen.
    
    Als u bijvoorbeeld de aggregatie van **Salaris** wijzigt van SUM naar MIN of van SUM naar AVG.
- **Een berekend veld maken dat de dubbele waarden verwijdert:** U kunt een berekening maken waarmee u de som van het veld dat wordt gedupliceerd, deelt door het aantal instanties van het veld dat de duplicatie veroorzaakt.
    
    De waarden voor Salaris worden bijvoorbeeld gedupliceerd door het aantal instanties van Werknemers-ID voor Wilson, Henry.Vervang in dit geval Salaris in de weergave door een berekend veld dat de volgende formule gebruikt: `SUM ([Salary])/ COUNT ([Employee ID])`.
    
    U kunt ook een LOD-expressie gebruiken om dubbele data te verwijderen.Zie [Dubbele data verwijderen met LOD-berekeningen](http://kb.tableau.com/articles/howto/removing-duplicate-data-with-lod-calculations?lang=nl-nl) in de Tableau-knowledgebase voor meer informatie.
- **Aangepaste SQL gebruiken:** Tableau ondersteunt het gebruik van aangepaste SQL voor verbinding met meerdere tabellen in een databron.U kunt de tabellen vooraf aggregeren voordat u er een join van maakt met een GROUP BY-clausule.Voor deze optie is enige kennis van het schrijven van SQL-query's vereist en indien mogelijk hulp van een database-expert.Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie over hoe u verbinding kunt maken met een aangepaste SQL-query vanuit Tableau.

## Gebroken tabeljoins en joins op basis van meerdere databases

Voordat u joins maakt van tabellen (uit dezelfde databron of via een join op basis van meerdere databases), moet u controleren of de datatypen van de join-sleutels overeenkomen.Als de datatypen van de join-sleutels niet overeenkomen, zal de join niet meer werken. Dit wordt aangegeven met een rood uitroepteken en de foutmelding 'Type mismatch tussen joinvelden'.Om een gebroken join te herstellen, kunt u een van de volgende suggesties gebruiken:

- U kunt de opmaak van een veld (inclusief het datatype) in het dialoogvenster Een join maken wijzigen om ervoor te zorgen dat de join-sleutels overeenkomen door een joinberekening te maken.Een joinberekening ondersteunt een subset van berekeningen waarmee u de opmaak van de join-sleutel in een of meer tabellen die u wilt combineren, kunt wijzigen.Om een joinberekening te maken, klikt u op het pictogram Een join maken tussen de tabellen met een gebroken join, klikt u op het veld waarvan de opmaak moet worden gewijzigd en selecteert u vervolgens Joinberekening maken.Zie [Problemen met joins oplossen](#joinoncalcs) voor meer informatie.
- Voor tekst- of Excel-data wijzigt u het datatype van een van de tekst- of Excel-velden in de join-sleutel met behulp van het menu Datatype in het dataraster.
- **Alleen Tableau Desktop**: voor de meeste verbindingen kunt u de optie Naar aangepaste SQL converteren gebruiken om het datatype van een van de velden in de join-sleutel te wijzigen met behulp van een functie zoals CAST ().De optie Naar aangepaste SQL converteren is alleen beschikbaar als de databron slechts één verbinding bevat.Verwijder in dit geval de tweede verbinding en selecteer vervolgens Data > Naar aangepaste SQL converteren.