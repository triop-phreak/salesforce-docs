---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 086d35ebfd9210c43635ee6a23d08eeccc4b8f8172ace6f41c7217c128fa8522
title: "Personalizzare la storia basata sui dati di Tableau: funzioni"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41e4824c0780eb1e41171d7bd95bb274698159198985f90df68855085ee3bbae
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Personalizzare la storia basata sui dati di Tableau: funzioni

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

Se desideri personalizzare la tua Storia basata sui dati di Tableau con una funzione, è utile sapere quali funzioni puoi utilizzare, quale operazione esegue ciascuna funzione e quali dimensioni e misure saranno necessarie per ciascuna funzione.

Scopri come [Aggiungere funzioni](https://help.tableau.com/current/public/desktop/it-it/data_stories_customize.htm#Add) alla tua storia basata sui dati.  
  

Fai clic su una lettera per visualizzare le funzioni che iniziano con quella lettera. Se nessuna funzione inizia con quella lettera, vengono mostrate le funzioni che iniziano con la lettera successiva nell’alfabeto. Puoi inoltre premere CTRL+F (Comando F su Mac) per aprire una casella di ricerca che puoi utilizzare per cercare una specifica funzione nella pagina.

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Average

Descrizione: valore medio della misura data.

Sintassi: Average(dimensione, misura, ValoreDimensioneFiltro)  
  

#### Count

Descrizione: numero di valori della dimensione all’interno di una determinata dimensione.

Sintassi: Count(dimensione)  
  

#### Difference

Descrizione: differenza nei valori della misura tra i due valori di dimensione forniti.

Sintassi: Difference(dimensione, misura, ValorePrimaDimensione, ValoreSecondaDimensione, ValoreDimensioneFiltro)  
  

#### DifferenceFromMean

Descrizione: differenza tra la media e il valore della misura per il valore della dimensione specificato.

Sintassi: DifferenceFromMean(dimensione, misura, ValorePrimaDimensione, ValoreDimensioneFiltro)  
  

#### Direction

Descrizione: testo che descrive la direzione (ad esempio, aumento o diminuzione) tra i valori della misura per i due valori di dimensione forniti.

Sintassi: Direction(dimensione, misura, ValorePrimaDimensione, ValoreSecondaDimensione, ValoreDimensioneFiltro, frase)  
  

#### Ending Label

Descrizione: nome dell’ultimo periodo della serie.

Sintassi: Label(misura)  
  

#### EndingValue

Descrizione: valore dell’ultimo periodo della serie per la misura data.

Sintassi: EndingValue(misura, ValoreDimensioneFiltro)  
  

#### Label

Descrizione: etichetta per la misura data.

Sintassi: Label(misura)  
  

#### LargestNegativeChangeDifference

Descrizione: valore della maggiore differenza negativa periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestNegativeChangeDifference(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativeChangeEndingLabel

Descrizione: nome del periodo finale per la maggiore differenza negativa periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestNegativeChangeEndingLabel(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativeChangeEndingValue

Descrizione: valore finale della maggiore differenza negativa periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestNegativeChangeEndingValue(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativeChangePercentDifference

Descrizione: variazione percentuale della maggiore differenza negativa periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestNegativeChangePercentDifference(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativeChangeStartingLabel

Descrizione: nome del periodo iniziale per la maggiore differenza negativa periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestNegativeChangeStartingLabel(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativeChangeStartingValue

Descrizione: valore iniziale della maggiore differenza negativa periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestNegativeChangeStartingValue(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativePercentChangeDifference

Descrizione: valore della maggiore differenza negativa periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestNegativePercentChangeDifference(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativePercentChangeEndingLabel

Descrizione: nome del periodo finale per la maggiore differenza negativa periodo su periodo, su base percentuale, nella serie specificata.

Sintassi: LargestNegativePercentChangeEndingLabel(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativePercentChangeEndingValue

Descrizione: valore finale della maggiore differenza negativa periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestNegativePercentChangeEndingValue(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativePercentChangePercentDifference

Descrizione: variazione percentuale della maggiore differenza negativa periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestNegativePercentChangePercentDifference(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativePercentChangeStartingLabel

Descrizione: nome del periodo iniziale per la maggiore differenza negativa periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestNegativePercentChangeStartingLabel(misura, ValoreDimensioneFiltro)  
  

#### LargestNegativePercentChangeStartingValue

Descrizione: valore iniziale della maggiore differenza negativa periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestNegativePercentChangeStartingValue(misura, ValoreDimensioneFiltro)  
  

#### LargestPositiveChangeDifference

Descrizione: valore della maggiore differenza positiva periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestPositiveChangeDifference(misura, ValoreDimensioneFiltro)  
  

#### LargestPositiveChangeEndingLabel

Descrizione: nome del periodo finale per la maggiore differenza positiva periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestPositiveChangeEndingLabel(misura, ValoreDimensioneFiltro)  
  

#### LargestPositiveChangeEndingValue

Descrizione: valore finale della maggiore differenza positiva periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestPositiveChangeEndingValue(misura, ValoreDimensioneFiltro)  
  

#### LargestPositiveChangePercentDifference

Descrizione: variazione percentuale della maggiore differenza positiva periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestPositiveChangePercentDifference(misura, ValoreDimensioneFiltro)  
  

#### LargestPositiveChangeStartingLabel

Descrizione: nome del periodo iniziale per la maggiore differenza positiva periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestPositiveChangeStartingLabel(misura, ValoreDimensioneFiltro)  
  

#### LargestPositiveChangeStartingValue

Descrizione: valore iniziale della maggiore differenza positiva periodo su periodo, su base assoluta, nella serie data.

Sintassi: LargestPositiveChangeStartingValue(misura, ValoreDimensioneFiltro)  
  

#### LargestPositivePercentChangeDifference

Descrizione: valore della maggiore differenza positiva periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestPositivePercentChangeDifference(misura, ValoreDimensioneFiltro)  
  

#### LargestPositivePercentChangeEndingLabel

Descrizione: nome del periodo finale per la maggiore differenza positiva periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestPositivePercentChangeEndingLabel(misura, ValoreDimensioneFiltro)  
  

#### LargestPositivePercentChangeEndingValue

Descrizione: valore finale della maggiore differenza positiva periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestPositivePercentChangeEndingValue(misura, ValoreDimensioneFiltro)  
  

#### LargestPositivePercentChangePercentDifference

Descrizione: variazione percentuale della maggiore differenza positiva periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestPositivePercentChangePercentDifference(misura, ValoreDimensioneFiltro)  
  

#### LargestPositivePercentChangeStartingLabel

Descrizione: nome del periodo iniziale per la maggiore differenza positiva periodo su periodo, su base percentuale, nella serie specificata.

Sintassi: LargestPositivePercentChangeStartingLabel(misura, ValoreDimensioneFiltro)  
  

#### LargestPositivePercentChangeStartingValue

Descrizione: valore iniziale della maggiore differenza positiva periodo su periodo, su base percentuale, nella serie data.

Sintassi: LargestPositivePercentChangeStartingValue(misura, ValoreDimensioneFiltro)  
  

#### LongestStreakDifference

Descrizione: differenza rispetto alla serie più lunga di aumenti o diminuzioni consecutive per la serie data.

Sintassi: LongestStreakDifference(misura, ValoreDimensioneFiltro)  
  

#### LongestStreakDirection

Descrizione: direzione (positiva o negativa) della serie più lunga di aumenti o diminuzioni consecutive per la serie data.

Sintassi: LongestStreakDirection(misura, ValoreDimensioneFiltro)  
  

#### LongestStreakEndingLabel

Descrizione: nome del periodo finale per la serie più lunga di aumenti o diminuzioni consecutive per la serie data.

Sintassi: LongestStreakEndingLabel(misura, ValoreDimensioneFiltro)  
  

#### LongestStreakEndingValue

Descrizione: valore finale della serie più lunga di aumenti o diminuzioni consecutive per la serie data.

Sintassi: LongestStreakEndingValue(misura, ValoreDimensioneFiltro)  
  

#### LongestStreakLength

Descrizione: maggior numero di periodi di aumento o diminuzione consecutivi per la serie data.

Sintassi: LongestStreakLength(misura, ValoreDimensioneFiltro)  
  

#### LongestStreakPercentDifference

Descrizione: differenza percentuale rispetto alla serie più lunga di aumenti o diminuzioni consecutive per la serie data.

Sintassi: LongestStreakPercentDifference(misura, ValoreDimensioneFiltro)  
  

#### LongestStreakStartingLabel

Descrizione: nome del periodo iniziale per la serie più lunga di aumenti o diminuzioni consecutive per la serie data.

Sintassi: LongestStreakStartingLabel(misura, ValoreDimensioneFiltro)  
  

#### LongestStreakStartingValue

Descrizione: valore iniziale della serie più lunga di aumenti o diminuzioni consecutive per la serie data.

Sintassi: LongestStreakStartingValue(misura, ValoreDimensioneFiltro)  
  

#### MaxLabel

Descrizione: nome dell’entità con il valore massimo per la misura data.

Sintassi: MaxLabel(dimensione, misura, ValoreDimensioneFiltro)  
  

#### MaxValue

Descrizione: valore massimo per la misura data.

Sintassi: MaxValue(misura)  
  

#### Median

Descrizione: valore mediano per la misura data.

Sintassi: Median(dimensione, misura, ValoreDimensioneFiltro)  
  

#### MinLabel

Descrizione: nome dell’entità con il valore minimo per la misura data. Sintassi: MinLabel(dimensione, misura, ValoreDimensioneFiltro)  
  

#### MinValue

Descrizione: valore minimo per la misura data.

Sintassi: MinValue(dimensione, misura, ValoreDimensioneFiltro)  
  

#### PercentDifference

Descrizione: differenza percentuale nei valori della misura tra i due valori della dimensione forniti.

Sintassi: PercentDifference(dimensione, misura, ValorePrimaDimensione, ValoreSecondaDimensione, ValoreDimensioneFiltro)  
  

#### PercentOfWhole

Descrizione: percentuale dei valori della misura per un determinato valore della dimensione rispetto ai valori totali della misura per tale dimensione.

Sintassi: PercentOfWhole(dimensione, misura, ValoreDimensione, ValoreDimensioneFiltro)  
  

#### PeriodLabel

Descrizione: nome dell’ennesimo periodo della serie, a partire da 1.

Sintassi: PeriodLabel(indice)  
  

#### PeriodLabelNewest

Descrizione: nome dell’ennesimo periodo della serie, a partire dal più recente e procedendo a ritroso.

Sintassi: PeriodLabelNewest(indice)  
  

#### PeriodValue

Descrizione: valore della misura data all’ennesimo periodo della serie, a partire da 1.

Sintassi: PeriodValue(misura, indice, ValoreDimensioneFiltro)  
  

#### PeriodValueNewest

Descrizione: valore della misura data all’ennesimo periodo della serie, a partire dal più recente e procedendo a ritroso.

Sintassi: PeriodValueNewest(misura, indice)  
  

#### Range

Descrizione: differenza tra i valori massimo e minimo per la misura data.

Sintassi: Range(dimensione, misura, ValoreDimensioneFiltro)  
  

#### SortAscendingLabel

Descrizione: nome dell’entità della misura specificata ordinata in ordine decrescente in base alla classificazione specificata (a partire da 1).

Sintassi: SortAscendingLabel(misura, classificazione, dimensione, ValoreDimensioneFiltro)  
  

#### SortAscendingValue

Descrizione: valore della misura data ordinata in ordine crescente in base alla classificazione specificata (a partire da 1).

Sintassi: SortAscendingValue(misura, classificazione, dimensione, ValoreDimensioneFiltro)  
  

#### SortDescendingLabel

Descrizione: nome dell’entità della misura specificata ordinata in ordine decrescente in base alla classificazione specificata (a partire da 1).

Sintassi: SortDescendingLabel(misura, classificazione, dimensione, ValoreDimensioneFiltro)  
  

#### SortDescendingValue

Descrizione: valore della misura data ordinata in ordine decrescente in base alla classificazione specificata (a partire da 1).

Sintassi: SortDescendingValue(misura, classificazione, dimensione, ValoreDimensioneFiltro)  
  

#### StartingLabel

Descrizione: nome del primo periodo della serie.

Sintassi: StartingLabel()  
  

#### StartingValue

Descrizione: valore al primo periodo della serie per la misura data.

Sintassi: StartingValue(misura, ValoreDimensioneFiltro)  
  

#### StartToFinishDifference

Descrizione: differenza tra i valori per il primo e l’ultimo periodo nella serie data.

Sintassi: StartToFinishDifference(misura, ValoreDimensioneFiltro)  
  

#### StartToFinishPercentDifference

Descrizione: differenza percentuale tra i valori per il primo e l’ultimo periodo nella serie data.

Sintassi: StartToFinishPercentDifference(misura, ValoreDimensioneFiltro)  
  

#### StdDev

Descrizione: valore della deviazione standard per la misura data.

Sintassi: StdDev(dimensione, misura, ValoreDimensioneFiltro)  
  

#### Sum

Descrizione: somma dei valori della misura per i due valori di dimensione forniti.

Sintassi: Sum(dimensione, misura, ValorePrimaDimensione, ValoreSecondaDimensione, ValoreDimensioneFiltro)  
  

#### Total

Descrizione: valore totale della somma per la misura data.

Sintassi: Total(dimensione, misura, ValoreDimensioneFiltro)  
  

#### Value

Descrizione: valore della metrica per una dimensione, una misura e un valore della dimensione specifici.

Sintassi: Value(dimensione, misura, valore dimensione, ValoreDimensioneFiltro)  
  

#### Z-Score

Descrizione: punteggio z per la misura data.

Sintassi: Z-Score(dimensione, misura, ValorePrimaDimensione, ValoreDimensioneFiltro)