---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 424be2f82154bac0384ae4d5a07ca9d6df38a7b766e993a8ad805919dddb2b0b
title: Auswahl des richtigen Storytyps für Ihre Tableau-Datenstory
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_stories_story_types.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_stories_story_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea63ffbfc453c4f5ef78986b6fb234abe5963d8bae79b0cd0f35399770fc2311
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Auswahl des richtigen Storytyps für Ihre Tableau Desktop-Datenstory

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Wenn Sie [Hinzufügen einer Datenstory zu einem Dashboard](https://help.tableau.com/current/public/desktop/de-de/data_stories_create.htm), ist es wichtig, den richtigen Typ von Story für Ihre Daten auszuwählen. Möchten Sie, dass es in Ihrer Story über Trends im zeitlichen Verlauf geht? Oder sollen in Ihrer Story zwei Werte miteinander vergleichen werden? Um Ihnen bei der Auswahl der richtigen Story zu helfen, beschreibt dieses Thema die verschiedenen Typen von Storys und führt zu jedem Storytyp ein Beispiel an.

## Fortlaufend

Fortlaufende Storys eignen sich am besten für die Analyse von Trends oder Fortschritten im zeitlichen Verlauf.

Wenn Sie eine fortlaufende Story erstellen, enthält diese Inhalte für Leistung, Segmente, Volatilität und Trendlinien. Außerdem beinhaltet die Story auch Beitragsanalyse und Korrelation für Storys, die mehr als eine Dimension verwenden. Um eine fortlaufende Story zu verwenden, muss Ihr Arbeitsblatt Folgendes enthalten:

- 1 Dimension mit 1–10 Kennzahlen
- 2 Dimensionen und bis zu 3 Kennzahlen

Das folgende Beispiel zeigt eine fortlaufende Story für ein Liniendiagramm mit einer einzigen Dimension und mehreren Kennzahlen:

![Beispiel: Drei Liniendiagramme mit einer fortlaufenden Story](/tableau/current/de-de/public/desktop/de-de/Img/data_stories_continuous.png)

## Diskret

Einzelstorys eignen sich am besten, um Werte zu vergleichen und die Verteilung von Daten in jedem Wert zu verstehen. Wenn Sie eine Einzelstory erstellen, enthält die Story Inhalte über die Verteilung und Gruppierungen oder Cluster über die Daten hinweg. Und die Story beinhaltet eine Beitragsanalyse für Arbeitsblätter, die mehrere Dimensionen verwenden.

Die Verwendung einer Einzelstory sollten Sie in Betracht ziehen, wenn Sie:

- Verstehen möchten, was die Driver Ihrer KPIs (Key Performance Indicators) in Verkaufsberichten sind.
- Ausreißer während der Datenermittlung schnell identifizieren und verstehen möchten.
- Trends identifizieren möchten, die beim Durchsehen einer Visualisierung nicht leicht erkennbar sind.
- Bei geografischen Analysen komplexe Einblicke in die Auslastung schnell erhalten möchten.
- Wichtige Zusammenhänge (z. B. zwischen dem Umsatz und dem Gewinn) auffinden und aufzeigen möchten.

Um eine Einzelstory zu verwenden, muss Ihr Arbeitsblatt Folgendes enthalten:

- 1 Dimension mit 1–10 Kennzahlen
- 2 Dimensionen und bis zu 3 Kennzahlen

Das folgende Beispiel zeigt eine Einzelstory für ein Balkendiagramm mit einer einzigen Dimension und zwei Kennzahlen:

![Beispiel: Ein Balkendiagramm mit einer Einzelstory](/tableau/current/de-de/public/desktop/de-de/Img/data_stories_discrete.png)

## Prozent vom Ganzen

Storys vom Typ "Prozent vom Ganzen" eignen sich am besten für Tortendiagramme. Um eine Story vom Typ "Prozent vom Ganzen" zu verwenden, muss Ihr Arbeitsblatt Folgendes enthalten:

- 1 Dimension
- 1 Kennzahl

Das folgende Beispiel zeigt eine Story vom Typ "Prozent vom Ganzen", die ein Tortendiagramm mit einer einzelnen Dimension und einer einzelnen Kennzahl verwendet:

![Beispiel: Ein Tortendiagramm mit einer Story vom Typ "Prozent vom Ganzen"](/tableau/current/de-de/public/desktop/de-de/Img/data_stories_percent.png)

## Streudiagramm

Streudiagramm-Storys eignen sich am besten, um die Beziehung zwischen zwei Kennzahlen zu verstehen. Wenn Sie eine Streudiagramm-Story erstellen, enthält die Story Inhalte über die Beziehung (Regression) zwischen zwei Kennzahlen. Und die Story enthält Inhalte über Gruppen (Cluster) in den Daten, sofern vorhanden.

Die Verwendung einer Streudiagramm-Story sollten Sie in Betracht ziehen, wenn Sie:

- Beziehungen zwischen zwei Kennzahlen anzeigen möchten, um Auswirkungen zu identifizieren (Regressionsanalyse).
- Ausreißer, die über oder unter definierten Schwellenwerten liegen, identifizieren und verstehen möchten.
- Analysieren möchten, wie Ihre Daten verteilt sind.

Um eine Streudiagramm-Story zu verwenden, muss Ihr Arbeitsblatt Folgendes enthalten:

- 1 Dimension
- 2 oder 3 Kennzahlen

**Hinweis:** Wenn Sie Ihre Streudiagramm-Story erstellen, wird die erste ausgewählte Kennzahl als die unabhängige Variable und die zweite Kennzahl als die abhängige Variable behandelt.

Das folgende Beispiel zeigt eine Streudiagramm-Story, die ein Streudiagramm mit einer einzigen Dimension und zwei Kennzahlen verwendet:

![Beispiel: Ein Streudiagramm mit einer Streudiagramm-Story](/tableau/current/de-de/public/desktop/de-de/Img/data_stories_scatter.png)