---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fa6da633e9f7c9dd9aa4e53ecd5edbaee0300fd2ce59ae79252917db063ff41
title: "Anpassen Ihrer Tableau-Datenstory: Funktionen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b07419309f8bba0c7d81a23232c661356869ffea464a828d5d87db7e2f31289c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Anpassen Ihrer Tableau-Datenstory: Funktionen

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Wenn Sie Ihre Tableau-Datenstory mit einer Funktion anpassen möchten, ist es hilfreich zu wissen, welche Funktionen Sie verwenden können, was jede Funktion tut und was für Dimensionen und Kennzahlen Sie für jede Funktion benötigen.

Erfahren Sie, wie Sie Ihrer Datenstory [Hinzufügen von Funktionen](https://help.tableau.com/current/public/desktop/de-de/data_stories_customize.htm#Add).  
  

Klicken Sie auf einen Buchstaben, damit Funktionen angezeigt werden, die mit diesem Buchstaben beginnen. Gibt es keine Funktion mit diesem Anfangsbuchstaben, werden die Funktionen angezeigt, die mit dem nächsten Buchstaben im Alphabet beginnen. Sie können auch die Tastenkombination Strg+F (Command-F bei einem Mac-Computer) drücken, um ein Suchfeld zu öffnen, das Sie für die Suche nach einer bestimmten Funktion auf der Seite nutzen können.

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Average (Durchschnitt)

Beschreibung: Gibt den durchschnittlichen Wert der angegebenen Kennzahl zurück.

Syntax: Average(Dimension, Kennzahl, filterDimensionValue)  
  

#### Count (Anzahl)

Beschreibung: Die Anzahl der Dimensionswerte innerhalb einer angegebenen Dimension.

Syntax: Count(Dimension)  
  

#### Difference (Differenz)

Beschreibung: Die Differenz der Kennzahlwerte zwischen den beiden angegebenen Dimensionswerten.

Syntax: Difference(Dimension, Kennzahl, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### DifferenceFromMean (Differenz vom Mittelwert)

Beschreibung: Die Differenz zwischen dem Mittelwert und dem Kennzahlwert für den angegebenen Dimensionswert.

Syntax: DifferenceFromMean(Dimension, Kennzahl, firstDimensionValue, filterDimensionValue)  
  

#### Direction (Richtung)

Beschreibung: Ausdruck, der die Richtung (z. B. Zunahme oder Abnahme) zwischen Kennzahlwerten für die zwei angegebenen Dimensionswerte beschreibt.

Syntax: Direction(Dimension, Kennzahl, firstDimensionValue, secondDimensionValue, filterDimensionValue, Ausdruck)  
  

#### EndingLabel (EndName)

Beschreibung: Der Name des letzten Zeitraums in der Reihe.

Syntax: Label(Kennzahl)  
  

#### EndingValue (EndWert)

Beschreibung: Der Wert im letzten Zeitraum in der Reihe für die angegebene Kennzahl.

Syntax: EndingValue(Kennzahl, FilterDimensionWert)  
  

#### Label (Beschriftung)

Beschreibung: Die Beschriftung für die angegebene Kennzahl.

Syntax: Label(Kennzahl)  
  

#### LargestNegativeChangeDifference (GrößteNegativeÄnderungDifferenz)

Beschreibung: Der Wert der größten negativen Differenz zwischen zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestNegativeChangeDifference(Kennzahl, filterDimensionValue)  
  

#### LargestNegativeChangeEndingLabel (GrößteNegativeVeränderungEndeBeschriftung)

Beschreibung: Der Name des Endzeitraums für die größte negative Differenz zwischen zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestNegativeChangeEndingLabel(Kennzahl, FilterDimensionValue)  
  

#### LargestNegativeChangeEndingValue (GrößteNegativeVeränderungEndWert)

Beschreibung: Der Endwert der größten negativen Differenz in zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestNegativeChangeEndingValue(Kennzahl, FilterDimensionValue)  
  

#### LargestNegativeChangePercentDifference (GrößteNegativeVeränderungProzentDifferenz)

Beschreibung: Die prozentuale Veränderung der größten negativen Differenz in zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestNegativeChangePercentDifference(Kennzahl, filterDimensionValue)  
  

#### LargestNegativeChangeStartingLabel (GrößteNegativeVeränderungStartBeschriftung)

Beschreibung: Der Name des Anfangszeitraums für die größte negative Differenz zwischen zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestNegativeChangeStartingLabel(Kennzahl, filterDimensionValue)  
  

#### LargestNegativeChangeStartingValue (GrößteNegativeVeränderungStartWert)

Beschreibung: Der Anfangswert der größten negativen Differenz zwischen zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestNegativeChangeStartingValue(Kennzahl, filterDimensionValue)  
  

#### LargestNegativePercentChangeDifference (GrößteNegativeProzentualeVeränderungDifferenz)

Beschreibung: Der Wert der größten negativen Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestNegativePercentChangeDifference(Kennzahl, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingLabel (GrößteNegativeProzentualeVeränderungEndeBeschriftung)

Beschreibung: Der Name des Endzeitraums für die größte negative Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestNegativePercentChangeEndingLabel(Kennzahl, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingValue (GrößteNegativeProzentualeVeränderungEndWert)

Beschreibung: Der Endwert der größten negativen Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestNegativePercentChangeEndingValue(Kennzahl, filterDimensionValue)  
  

#### LargestNegativePercentChangePercentDifference (GrößteNegativeProzentualeVeränderungProzentDifferenz)

Beschreibung: Die prozentuale Veränderung der größten negativen Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestNegativePercentChangePercentDifference(Kennzahl, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingLabel (GrößteNegativeProzentualeVeränderungStartBeschriftung)

Beschreibung: Der Name des Anfangszeitraums für die größte negative Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestNegativePercentChangeStartingLabel(Kennzahl, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingValue (GrößteNegativeProzentualeVeränderungStartWert)

Beschreibung: Der Startwert der größten negativen Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestNegativePercentChangeStartingValue(Kennzahl, filterDimensionValue)  
  

#### LargestPositiveChangeDifference (GrößtePositiveVeränderungDifferenz)

Beschreibung: Der Wert der größten positiven Differenz zwischen zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestPositiveChangeDifference(Kennzahl, filterDimensionValue)  
  

#### LargestPositiveChangeEndingLabel (GrößtePositiveVeränderungEndeBeschriftung)

Beschreibung: Der Name des Endzeitraums für die größte positive Differenz zwischen zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestPositiveChangeEndingLabel(Kennzahl, filterDimensionValue)  
  

#### LargestPositiveChangeEndingValue (GrößtePositiveVeränderungEndWert)

Beschreibung: Der Endwert der größten positiven Differenz zwischen zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestPositiveChangeEndingValue(Kennzahl, filterDimensionValue)  
  

#### LargestPositiveChangePercentDifference (GrößtePositiveVeränderungProzentDifferenz)

Beschreibung: Die prozentuale Veränderung der größten positiven Differenz in zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestPositiveChangePercentDifference(Kennzahl, filterDimensionValue)  
  

#### LargestPositiveChangeStartingLabel (GrößtePositiveVeränderungStartBeschriftung)

Beschreibung: Der Name des Anfangszeitraums für die größte positive Differenz zwischen zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestPositiveChangeStartingLabel(Kennzahl, filterDimensionValue)  
  

#### LargestPositiveChangeStartingValue (GrößtePositiveVeränderungStartWert)

Beschreibung: Der Startwert der größten positiven Differenz zwischen zwei Zeiträumen (auf absoluter Basis) in der angegebenen Reihe.

Syntax: LargestPositiveChangeStartingValue(Kennzahl, filterDimensionValue)  
  

#### LargestPositivePercentChangeDifference (GrößtePositiveProzentualeVeränderungDifferenz)

Beschreibung: Der Wert der größten positiven Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestPositivePercentChangeDifference(Kennzahl, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingLabel (GrößtePositiveProzentualeVeränderungEndeBeschriftung)

Beschreibung: Der Name des Endzeitraums für die größte positive Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestPositivePercentChangeEndingLabel(Kennzahl, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingValue (GrößtePositiveProzentualeVeränderungEndWert)

Beschreibung: Der Endwert der größten positiven Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestPositivePercentChangeEndingValue(Kennzahl, filterDimensionValue)  
  

#### LargestPositivePercentChangePercentDifference (GrößtePositiveProzentualeVeränderungProzentDifferenz)

Beschreibung: Die prozentuale Veränderung der größten positiven Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestPositivePercentChangePercentDifference(Kennzahl, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingLabel (GrößtePositiveProzentualeVeränderungStartBeschriftung)

Beschreibung: Der Name des Anfangszeitraums für die größte positive Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestPositivePercentChangeStartingLabel(Kennzahl, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingValue (GrößtePositiveProzentualeVeränderungStartWert)

Beschreibung: Der Startwert der größten positiven Differenz zwischen zwei Zeiträumen (auf prozentualer Basis) in der angegebenen Reihe.

Syntax: LargestPositivePercentChangeStartingValue(Kennzahl, filterDimensionValue)  
  

#### LongestStreakDifference (LängsteSerieDifferenz)

Beschreibung: Die Differenz über die längste Serie aufeinander folgender Zu- oder Abnahmen für die angegebene Reihe.

Syntax: LongestStreakDifference(Kennzahl, filterDimensionValue)  
  

#### LongestStreakDirection (LängsteSerieRichtung)

Beschreibung: Die Richtung (positiv oder negativ) der längsten Serie aufeinander folgender Zu- oder Abnahmen für die angegebene Reihe.

Syntax: LongestStreakDirection(Kennzahl, filterDimensionValue)  
  

#### LongestStreakEndingLabel (LängsteSerieEndeBeschriftung)

Beschreibung: Der Name des Endzeitraums für die längste Serie aufeinander folgender Zu- oder Abnahmen für die angegebene Reihe.

Syntax: LongestStreakEndingLabel(Kennzahl, filterDimensionValue)  
  

#### LongestStreakEndingValue (LängsteSerieEndWert)

Beschreibung: Der Endwert der längsten Serie aufeinander folgender Zu- oder Abnahmen für die angegebene Reihe.

Syntax: LongestStreakEndingValue(Kennzahl, filterDimensionValue)  
  

#### LongestStreakLength (LängsteSerieLänge)

Beschreibung: Die größte Anzahl von Zeiträumen aufeinander folgender Zu- oder Abnahmen für die angegebene Reihe.

Syntax: LongestStreakLength(Kennzahl, filterDimensionValue)  
  

#### LongestStreakPercentDifference (LängsteSerieProzentDifferenz)

Beschreibung: Die prozentuale Differenz über die längste Serie aufeinander folgender Zu- oder Abnahmen für die angegebene Reihe.

Syntax: LongestStreakPercentDifference(Kennzahl, filterDimensionValue)  
  

#### LongestStreakStartingLabel (LängsteSerieStartBeschriftung)

Beschreibung: Der Name des Anfangszeitraums für die längste Serie aufeinander folgender Zu- oder Abnahmen für die angegebene Reihe.

Syntax: LongestStreakStartingLabel(Kennzahl, filterDimensionValue)  
  

#### LongestStreakStartingValue (LängsteSerieStartWert)

Beschreibung: Der Startwert der längsten Serie aufeinander folgender Zu- oder Abnahmen für die angegebene Reihe.

Syntax: LongestStreakStartingValue(Kennzahl, filterDimensionValue)  
  

#### MaxLabel (MaxBeschriftung)

Beschreibung: Der Name der Entität mit dem Maximalwert für die angegebene Kennzahl.

Syntax: MaxLabel(Dimension, Kennzahl, filterDimensionValue)  
  

#### MaxValue (MaxWert)

Beschreibung: Der Maximalwert für die angegebene Kennzahl.

Syntax: MaxValue(Kennzahl)  
  

#### Median

Beschreibung: Der Medianwert für die angegebene Kennzahl.

Syntax: Median(Dimension, Kennzahl, filterDimensionValue)  
  

#### MinLabel (MinBeschriftung)

Beschreibung: Der Name der Entität mit dem Mindestwert für die angegebene Kennzahl. Syntax: MinLabel(Dimension, Kennzahl, filterDimensionValue)  
  

#### MinValue (MinWert)

Beschreibung: Der Mindestwert für die angegebene Kennzahl.

Syntax: MinValue(Dimension, Kennzahl, FilterDimensionValue)  
  

#### PercentDifference (ProzentDifferenz)

Beschreibung: Die prozentuale Differenz in Kennzahlwerten zwischen den beiden angegebenen Dimensionswerten.

Syntax: PercentDifference(Dimension, Kennzahl, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### PercentOfWhole (ProzentVomGanzen)

Beschreibung: Der prozentuale Anteil in Kennzahlwerten für einen angegebenen Dimensionswert über den gesamten Kennzahlwerten für diese Dimension.

Syntax: PercentOfWhole(Dimension, Kennzahl, dimensionvalue, FilterDimensionValue)  
  

#### PeriodLabel (ZeitraumBeschriftung)

Beschreibung: Der Name des n-ten Zeitraums in der Reihe, beginnend bei 1.

Syntax: PeriodLabel(Index)  
  

#### PeriodLabelNewest (ZeitraumBeschriftungNeuester)

Beschreibung: Der Name des n-ten Zeitraums in der Reihe, beginnend beim neuesten und rückwärts gezählt.

Syntax: PeriodLabelNewest(Index)  
  

#### PeriodValue (ZeitraumWert)

Beschreibung: Der Wert der angegebenen Kennzahl im n-ten Zeitraum in der Reihe, beginnend bei 1.

Syntax: PeriodValue(Kennzahl, Index, filterDimensionValue)  
  

#### PeriodValueNewest (ZeitraumWertNeuester)

Beschreibung: Der Wert der angegebenen Kennzahl im n-ten Zeitraum in der Reihe, beginnend mit dem neuesten und rückwärts gezählt.

Syntax: PeriodValueNewest(Kennzahl, Index)  
  

#### Range (Bereich)

Beschreibung: Die Differenz zwischen den Maximal- und Mindestwerten für die angegebene Kennzahl.

Syntax: Range(Dimension, Kennzahl, filterDimensionValue)  
  

#### SortAscendingLabel (SortierungAufsteigendBeschriftung)

Beschreibung: Der Entitätsname der angegebenen Kennzahl, sortiert in absteigender Reihenfolge, an der angegebenen Rangposition (beginnend bei 1).

Syntax: SortAscendingLabel(Kennzahl, Rang, Dimension, filterDimensionValue)  
  

#### SortAscendingValue (SortierungAufsteigendWert)

Beschreibung: Der Wert der angegebenen Kennzahl, sortiert in aufsteigender Reihenfolge, an der angegebenen Rangposition (beginnend bei 1).

Syntax: SortAscendingValue(Kennzahl, Rang, Dimension, filterDimensionValue)  
  

#### SortDescendingLabel (SortierungAbsteigendBeschriftung)

Beschreibung: Der Entitätsname der angegebenen Kennzahl, sortiert in absteigender Reihenfolge, an der angegebenen Rangposition (beginnend bei 1).

Syntax: SortDescendingLabel(Kennzahl, Rang, Dimension, filterDimensionValue)  
  

#### SortDescendingValue (SortierungAbsteigendWert)

Beschreibung: Der Wert der angegebenen Kennzahl, sortiert in absteigender Reihenfolge, an der angegebenen Rangposition (beginnend bei 1).

Syntax: SortDescendingValue(Kennzahl, Rang, Dimension, filterDimensionValue)  
  

#### StartingLabel (StartBeschriftung)

Beschreibung: Der Name des ersten Zeitraums in der Reihe.

Syntax: StartingLabel()  
  

#### StartingValue (StartWert)

Beschreibung: Der Wert in dem ersten Zeitraum in der Reihe für die angegebene Kennzahl.

Syntax: StartingValue(Kennzahl, filterDimensionValue)  
  

#### StartToFinishDifference (AnfangBisEndeDifferenz)

Beschreibung: Die Differenz zwischen den Werten für den ersten und den letzten Zeitraum in der angegebenen Reihe.

Syntax: StartToFinishDifference(Kennzahl, filterDimensionValue)  
  

#### StartToFinishPercentDifference (AnfangBisEndeProzentDifferenz)

Beschreibung: Die prozentuale Differenz zwischen den Werten für den ersten und den letzten Zeitraum in der angegebenen Reihe.

Syntax: StartToFinishPercentDifference(Kennzahl, FilterDimensionValue)  
  

#### StdDev (StandardAbweichung)

Beschreibung: Der Standardabweichungswert für die angegebene Kennzahl.

Syntax: StdDev(Dimension, Kennzahl, filterDimensionValue)  
  

#### Sum (Summe)

Beschreibung: Die Summe von Kennzahlwerten für die beiden angegebenen Dimensionswerte.

Syntax: Sum(Dimension, Kennzahl, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### Total (Gesamtwert)

Beschreibung: Der Gesamtwert für die angegebene Kennzahl.

Syntax: Total(Dimension, Kennzahl, filterDimensionValue)  
  

#### Value (Wert)

Beschreibung: Der Metrikwert für eine angegebene Dimension, Kennzahl und einen angegebenen Dimensionswert.

Syntax: Value(Dimension, Kennzahl, Dimensionswert, filterDimensionValue)  
  

#### Z-Score (Z-Wert)

Beschreibung: Der Z-Wert für die angegebene Kennzahl.

Syntax: Z-Score(Dimension, Kennzahl, firstDimensionValue, filterDimensionValue)