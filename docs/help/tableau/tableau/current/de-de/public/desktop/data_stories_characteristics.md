---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95d9e34a27153b1718e61258667401eea8c7f176e608fe03abe32ef4f01510fa
title: "Konfigurieren der Tableau-Einstellungen für Datenstorys: Merkmale"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55a08a768af40580272a545470f900c7c36ccecf179634857da989b5d0cfd4e7
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der Tableau-Einstellungen für Datenstorys: Merkmale

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Innerhalb Ihrer Tableau-Datenstory können Sie die Merkmalseinstellungen konfigurieren, um Ihren Daten einen Kontext zu geben, sodass Sie aufschlussreichere Storys erhalten. So können Sie zum Beispiel in der Story angeben, dass im Kontext mit Umsätzen eine höhere Anzahl gut ist. Aber im Kontext mit Kundenbeschwerden ist eine höhere Zahl schlecht.

## Verwenden von Dimensions- und Kennzahlmerkmalen

Ihre Story- und Zahlenformatierung wird basierend auf der Kennzahl angepasst. Standardmäßig schreibt Ihre Story alle Kennzahlwerte als Zahlen, und Ihre Story führt keine zusätzlichen Berechnungen durch oder wendet auch keine speziellen Rendering-Regeln an.

1. [Hinzufügen einer Datenstory zu einem Dashboard](https://help.tableau.com/current/public/desktop/de-de/data_stories_create.htm).
2. Klicken Sie in Ihrem Dashboard auf das Symbol für Einstellungen in der oberen linken Ecke Ihres Datenstory-Objekts.
3. Klicken Sie im Dialogfeld "Datenstory" auf die Registerkarte Merkmale.
4. Konfigurieren Sie Ihre Formatierung (z. B. Zahlentyp, Dezimalstellen und negative Werte).
5. Klicken Sie auf Speichern.

## Mehr Informationen über Kennzahlmerkmale

### Formatierung

Wenn Werte als Prozentsätze formatiert sind, schreibt die Story über Unterschiede bei Prozentpunkten, anstatt über prozentuale Änderungen, wie es eine Story für Zahlenwerte tun würde. Wenn Sie auf der Registerkarte Merkmale eine Zahl als Prozentsatz formatieren, multipliziert die Datenstory den Wert der Zahl mit 100, um den Prozentsatz zu erstellen, der in Ihrer Story angezeigt wird.

Wenn Werte als Währung formatiert sind, können Sie Ihre bevorzugte Währung angeben. Sie können auch angeben, wie große Werte (Zahlen, die größer als eine Million sind) formatiert werden sollen, zum Beispiel 1,3 Millionen $ anstelle von 1.300.000,00 $.

Sowohl für Zahlen als auch für Währung können Sie angeben, wie über große Werte und negative Werte geschrieben werden soll. Wenn Sie festlegen, dass negative Werte in Klammern geschrieben werden sollen, kann es passieren, dass Ihre Story verschachtelte Klammern enthält, wenn ein negativer Wert in einem Satz erwähnt wird, der selbst in Klammern gesetzt ist.

Bei einer Formatierung als Zahl können Sie auch angeben, ob Zahlen kleiner oder gleich 10 in Ihrer Story ausgeschrieben (anstatt als Zahl angegeben) werden sollen.

Bei Dezimalstellen ist Dynamisch die Standardoption. Das bedeutet, dass die Story auf unterschiedliche Dezimalstellen rundet, je nachdem, wie groß oder klein die Zahl ist. Wenn der Prozentwert kleiner als 10 ist, hat die Zahl zwei Dezimalstellen. Wenn der Prozentwert größer als 10 ist, wird die Zahl auf die nächstliegende ganze Zahl gerundet. Sie können auch eine bestimmte Anzahl von Dezimalstellen vorgeben – diese Einstellung wird dann in Ihrer gesamten Story durchgehend verwendet.

### Inhalt

Sie können größeren Werten eine Bedeutung zuweisen. So sind größere Werte beispielsweise bei Umsätzen gut, bei Verlusten jedoch schlecht.

Darüber hinaus können Sie auswählen, wie Werte nach der Summe oder dem Durchschnitt aggregiert werden. Es hat sich bewährt, dieselbe Aggregationsmethode auszuwählen, die Sie in der Visualisierung verwenden. Wählen Sie für Verhältniskennzahlen Durchschnitt aus und definieren Sie dann das Verhältnis, indem Sie die Kennzahlen auswählen, aus denen dieses Verhältnis besteht. Kennzahlen, die Komponenten eines Verhältnisses sind, müssen summierbar sein.

![Das Menü "Einstellungen" wird mit aktivierter Registerkarte "Merkmale" geöffnet, wobei "Aggregat" auf "Durchschnitt" festgelegt ist, "Verhältnis" aktiviert ist und ein Verhältnis für Gewinn und Umsatz erstellt wird.](/tableau/current/de-de/public/desktop/de-de/Img/data_stories_ratio.png)

Für kumulative Kennzahlen (nur für fortlaufende Storys verfügbar) wählen Sie **Summe** aus und geben dann an, dass die Kennzahl bereits kumulativ ist. Fortlaufende Storys schreiben über den Gesamtwert der Kennzahl über die gesamte Datenreihe hinweg.

### Sortierung

Zum Sortieren von Dimensionswerten klicken Sie auf das Symbol mit dem Aufwärts-/Abwärtspfeil, um basierend auf den ältesten oder neuesten Zeitwerten in Ihrer Dimension zu sortieren.

**Hinweis:** Das Sortieren von Dimensionswerten ist nur für fortlaufende Storys verfügbar.