---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c01b286c17b6d47e990262d36aeb99d61d61dd60d15551c111108ce0f5c22282
title: "Uw Tableau-dataverhaal aanpassen: Functies"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45da5606eb6999d2ccf29ddc35ee9bf2e4f1a94ecd63d21fa271cef1436dd01f
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw Tableau-dataverhaal aanpassen: Functies

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Om uw Tableau-dataverhaal aan te passen met een functie, helpt het om te weten welke functies u kunt gebruiken, wat elke functie doet en welke dimensies en meetwaarden u nodig hebt voor elke functie.

Meer informatie over [Functies toevoegen](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_customize.htm#Add) aan uw Dataverhaal.  
  

Klik op een letter om functies te zien die met die letter beginnen. Als er geen functies met die letter beginnen, worden de functies getoond die beginnen met de volgende letter in het alfabet. U kunt ook op Ctrl + F (Command + F op een Mac) drukken om een zoekveld te openen waarmee u op de pagina naar een specifieke functie kunt zoeken.

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Gemiddeld

Beschrijving: De gemiddelde waarde van de opgegeven meetwaarde.

Syntaxis: Average(dimension, measure, filterDimensionValue)  
  

#### Aantal

Beschrijving: Het aantal dimensiewaarden binnen een bepaalde dimensie.

Syntaxis: Count(dimension)  
  

#### Verschil

Beschrijving: Het verschil in meetwaarden tussen de twee opgegeven dimensiewaarden.

Syntaxis: Difference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### DifferenceFromMean

Beschrijving: Het verschil tussen het gemiddelde en de meetwaarde voor de opgegeven dimensiewaarde.

Syntaxis: DifferenceFromMean(dimension, measure, firstDimensionValue, filterDimensionValue)  
  

#### Richting

Beschrijving: Taal die de richting beschrijft (bijvoorbeeld toename of afname) tussen meetwaarden voor de twee opgegeven dimensiewaarden.

Syntaxis: Direction(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue, phrase)  
  

#### Eindlabel

Beschrijving: De naam van de laatste periode in de reeks.

Syntaxis: Label(measure)  
  

#### EndingValue

Beschrijving: De waarde in de laatste periode in de reeks voor de opgegeven meetwaarde.

Syntaxis: EndingValue(measure, filterDimensionValue)  
  

#### Label

Beschrijving: Het label voor de gegeven meetwaarde.

Syntaxis: Label(measure)  
  

#### LargestNegativeChangeDifference

Beschrijving: De waarde van het grootste negatieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestNegativeChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingLabel

Beschrijving: De naam van de eindperiode voor het grootste negatieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestNegativeChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingValue

Beschrijving: De eindwaarde van het grootste negatieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestNegativeChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativeChangePercentDifference

Beschrijving: De procentuele wijziging van het grootste negatieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestNegativeChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingLabel

Beschrijving: De naam van de beginperiode voor het grootste negatieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestNegativeChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingValue

Beschrijving: De startwaarde van het grootste negatieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestNegativeChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeDifference

Beschrijving: De waarde van het grootste negatieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestNegativePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingLabel

Beschrijving: De naam van de eindperiode voor het grootste negatieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestNegativePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingValue

Beschrijving: De eindwaarde van het grootste negatieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestNegativePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangePercentDifference

Beschrijving: De procentuele wijziging van het grootste negatieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestNegativePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingLabel

Beschrijving: De naam van de beginperiode voor het grootste negatieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestNegativePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingValue

Beschrijving: De startwaarde van het grootste negatieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestNegativePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangeDifference

Beschrijving: De waarde van het grootste positieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestPositiveChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingLabel

Beschrijving: De naam van de eindperiode voor het grootste positieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestPositiveChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingValue

Beschrijving: De eindwaarde van het grootste positieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestPositiveChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangePercentDifference

Beschrijving: De procentuele wijziging van het grootste positieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestPositiveChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingLabel

Beschrijving: De naam van de startperiode voor het grootste positieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestPositiveChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingValue

Beschrijving: De startwaarde van het grootste positieve verschil periode-na-periode, op absolute basis, in de opgegeven reeks.

Syntaxis: LargestPositiveChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeDifference

Beschrijving: De waarde van het grootste positieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestPositivePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingLabel

Beschrijving: De naam van de eindperiode voor het grootste positieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestPositivePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingValue

Beschrijving: De eindwaarde van het grootste positieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestPositivePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangePercentDifference

Beschrijving: De procentuele wijziging van het grootste positieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestPositivePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingLabel

Beschrijving: De naam van de startperiode voor het grootste positieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestPositivePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingValue

Beschrijving: De startwaarde van het grootste positieve verschil periode-na-periode, op procentuele basis, in de opgegeven reeks.

Syntaxis: LargestPositivePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LongestStreakDifference

Beschrijving: Het verschil over de langste reeks opeenvolgende stijgingen of dalingen voor de opgegeven reeks.

Syntaxis: LongestStreakDifference(measure, filterDimensionValue)  
  

#### LongestStreakDirection

Beschrijving: De richting (positief of negatief) van de langste reeks opeenvolgende stijgingen of dalingen voor de opgegeven reeks.

Syntaxis: LongestStreakDirection(measure, filterDimensionValue)  
  

#### LongestStreakEndingLabel

Beschrijving: De naam van de eindperiode voor de langste reeks opeenvolgende stijgingen of dalingen voor de opgegeven reeks.

Syntaxis: LongestStreakEndingLabel(measure, filterDimensionValue)  
  

#### LongestStreakEndingValue

Beschrijving: De eindwaarde van de langste reeks opeenvolgende stijgingen of dalingen voor de opgegeven reeks.

Syntaxis: LongestStreakEndingValue(measure, filterDimensionValue)  
  

#### LongestStreakLength

Beschrijving: Het grootste aantal perioden van opeenvolgende stijgingen of dalingen voor de opgegeven reeks.

Syntaxis: LongestStreakLength(measure, filterDimensionValue)  
  

#### LongestStreakPercentDifference

Beschrijving: Het procentuele verschil over de langste reeks opeenvolgende stijgingen of dalingen voor de opgegeven reeks.

Syntaxis: LongestStreakPercentDifference(measure, filterDimensionValue)  
  

#### LongestStreakStartingLabel

Beschrijving: De naam van de startperiode voor de langste reeks opeenvolgende stijgingen of dalingen voor de opgegeven reeks.

Syntaxis: LongestStreakStartingLabel(measure, filterDimensionValue)  
  

#### LongestStreakStartingValue

Beschrijving: De startwaarde van de langste reeks opeenvolgende stijgingen of dalingen voor de opgegeven reeks.

Syntaxis: LongestStreakStartingValue(measure, filterDimensionValue)  
  

#### MaxLabel

Beschrijving: De naam van de entiteit met de maximumwaarde voor de opgegeven meetwaarde.

Syntaxis: MaxLabel(dimension, measure, filterDimensionValue)  
  

#### MaxValue

Beschrijving: De maximumwaarde voor de opgegeven meetwaarde.

Syntaxis: MaxValue(measure)  
  

#### Mediaan

Beschrijving: De mediaanwaarde voor de opgegeven meetwaarde.

Syntaxis: Median(dimension, measure, filterDimensionValue)  
  

#### MinLabel

Beschrijving: De naam van de entiteit met de minimumwaarde voor de opgegeven meetwaarde. Syntaxis: MinLabel(dimension, measure, filterDimensionValue)  
  

#### MinValue

Beschrijving: De minimumwaarde voor de opgegeven meetwaarde.

Syntaxis: MinValue(dimension, measure, filterDimensionValue)  
  

#### PercentDifference

Beschrijving: Het procentuele verschil in meetwaarden tussen de twee opgegeven dimensiewaarden.

Syntaxis: PercentDifference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### PercentOfWhole

Beschrijving: Het percentage meetwaarden voor een bepaalde dimensiewaarde ten opzichte van de totale meetwaarden voor die dimensie.

Syntaxis: PercentOfWhole(dimension, measure, dimensionvalue, filterDimensionValue)  
  

#### PeriodLabel

Beschrijving: De naam van de zoveelste periode in de reeks, beginnend bij 1.

Syntaxis: PeriodLabel(index)  
  

#### PeriodLabelNewest

Beschrijving: De naam van de zoveelste periode in de reeks, beginnend bij de nieuwste en terugtellend.

Syntaxis: PeriodLabelNewest(index)  
  

#### PeriodValue

Beschrijving: De waarde van de opgegeven meetwaarde in de zoveelste periode in de reeks, beginnend bij 1.

Syntaxis: PeriodValue(measure, index, filterDimensionValue)  
  

#### PeriodValueNewest

Beschrijving: De waarde van de opgegeven meetwaarde in de zoveelste periode in de reeks, beginnend bij de nieuwste en terugtellend.

Syntaxis: PeriodValueNewest(measure, index)  
  

#### Bereik

Beschrijving: Het verschil tussen de maximum- en minimumwaarden voor de opgegeven meetwaarde.

Syntaxis: Range(dimension, measure, filterDimensionValue)  
  

#### SortAscendingLabel

Beschrijving: De entiteitsnaam van de opgegeven meetwaarde, gesorteerd in aflopende volgorde op de opgegeven rangschikking (beginnend bij 1).

Syntaxis: SortAscendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortAscendingValue

Beschrijving: De waarde van de opgegeven meetwaarde, gesorteerd in oplopende volgorde op de opgegeven rangschikking (beginnend bij 1).

Syntaxis: SortAscendingValue(measure, rank, dimension, filterDimensionValue)  
  

#### SortDescendingLabel

Beschrijving: De entiteitsnaam van de opgegeven meetwaarde, gesorteerd in aflopende volgorde op de opgegeven rangschikking (beginnend bij 1).

Syntaxis: SortDescendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortDescendingValue

Beschrijving: De waarde van de opgegeven meetwaarde, gesorteerd in aflopende volgorde op de opgegeven rangschikking (beginnend bij 1).

Syntaxis: SortDescendingValue(measure, rank, dimension, filterDimensionValue)  
  

#### StartingLabel

Beschrijving: De naam van de eerste periode in de reeks.

Syntaxis: StartingLabel()  
  

#### StartingValue

Beschrijving: De waarde in de eerste periode in de reeks voor de opgegeven meetwaarde.

Syntaxis: StartingValue(measure, filterDimensionValue)  
  

#### StartToFinishDifference

Beschrijving: Het verschil tussen de waarden voor de eerste en de laatste periode in de opgegeven reeks.

Syntaxis: StartToFinishDifference(measure, filterDimensionValue)  
  

#### StartToFinishPercentDifference

Beschrijving: Het procentuele verschil tussen de waarden voor de eerste en laatste periode in de opgegeven reeks.

Syntaxis: StartToFinishPercentDifference(measure, filterDimensionValue)  
  

#### StdDev

Beschrijving: De standaardafwijkingswaarde voor de opgegeven meetwaarde.

Syntaxis: StdDev(dimension, measure, filterDimensionValue)  
  

#### Som

Beschrijving: De som van de meetwaarden voor de twee opgegeven dimensiewaarden.

Syntaxis: Sum(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### Totaal

Beschrijving: De som van de totale waarde voor de opgegeven meetwaarde.

Syntaxis: Total(dimension, measure, filterDimensionValue)  
  

#### Waarde

Beschrijving: De statistiekwaarde voor een bepaalde dimensie, meetwaarde en dimensiewaarde.

Syntaxis: Value(dimension, measure, dimension value, filterDimensionValue)  
  

#### Z-score

Beschrijving: De z-score voor de opgegeven meetwaarde.

Syntaxis: Z-Score(dimension, measure, firstDimensionValue, filterDimensionValue)