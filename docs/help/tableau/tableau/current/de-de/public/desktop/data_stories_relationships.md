---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89c25c28c18da639cd6eb3213effb834233aa5a315892e6a3e6816464ce1b61b
title: "Konfigurieren der Tableau-Einstellungen für Datenstorys: Beziehungen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0eba553401d6fef6e0409eaeaec2c804eab74a1f755e9012f07911bc547d6a9a
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der Tableau-Einstellungen für Datenstorys: Beziehungen

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Mit der Einstellung Beziehungen können Sie Beziehungen zwischen Kennzahlen in einer Tableau-Datenstory mit mehreren Kennzahlen zuweisen. Um Beziehungen zu konfigurieren, muss Ihre Story eine Dimension und mehrere Kennzahlen aufweisen. Weitere Informationen finden Sie unter [Erstellen von Beziehungen mit benutzerdefinierten Kennzahlen in Ihrer Tableau-Datenstory](https://help.tableau.com/current/public/desktop/de-de/data_stories_relationship_story.htm).

Es gibt zwei Arten von Beziehungen:

- Tatsächlich gegenüber Benchmark
- Aktuelle/Neueste gegenüber vorherige Periode

Verwenden Sie Tatsächlich gegenüber Benchmark, wenn Sie wissen möchten, ob Sie über oder unter Ihren Leistungsbenchmarks liegen, z. B. bei der Erstellung von Quotenberichten. Diese Art von Beziehung ist auch hilfreich, um Datenpunkte zu identifizieren, die eine zusätzliche Analyse erfordern, weil sie deutlich über oder unter Ihrem Benchmark liegen. Um Tatsächlich gegenüber Benchmark zu verwenden, müssen die zu vergleichenden Kennzahlen denselben Werttyp haben.

Verwenden Sie Aktuelle/Neueste gegenüber vorherige Periode, wenn Sie sehen möchten, ob Ihre Key Performance Indicators (KPIs) im Laufe der Zeit steigen, sinken oder konstant bleiben. Für die Verwendung von Aktuelle/Neueste gegenüber vorherige Periode müssen Sie einen diskreten Geschichtstyp verwenden. Weitere Informationen finden Sie unter [Auswahl des richtigen Storytyps für Ihre Tableau Desktop-Datenstory](https://help.tableau.com/current/public/desktop/de-de/data_stories_story_types.htm).

Darüber hinaus können Sie die Beziehungen Tatsächlich gegenüber Benchmark und Aktuelle/Neueste gegenüber vorherige Periode gleichzeitig verwenden. Kennzahlen in Ihrer Visualisierung, die nicht Teil der konfigurierten Beziehungen sind, werden in separaten Absätzen beschrieben.

## Erstellen einer "Tatsächlich gegenüber Benchmark"-Beziehung für kontinuierliche oder diskrete Storys

Verwenden Sie die Beziehung Tatsächlich gegenüber Benchmark, wenn eine Kennzahl als Benchmark für andere Kennzahlen dient. Sie könnten zum Beispiel die tatsächlichen Umsätze mit einem Umsatzziel vergleichen, so dass Ihr Bericht Aufschluss darüber gibt, ob Sie Ihr Ziel über- oder unterschritten haben. Wenn Sie diese Art von Beziehung verwenden, entfernt die Story unnötige Inhalte und konzentriert sich auf das Wesentliche: den Vergleich einer Metrik mit dem zugehörigen Benchmark.

1. [Hinzufügen einer Datenstory zu einem Dashboard](https://help.tableau.com/current/public/desktop/de-de/data_stories_create.htm).
2. Klicken Sie in Ihrem Dashboard auf das Symbol für Einstellungen in der oberen linken Ecke Ihres Datenstory-Objekts.
3. Klicken Sie im Dialogfeld „Datenstory“ auf die Registerkarte Beziehungen.
4. Aktivieren Sie das Kontrollkästchen Tatsächlich gegenüber Benchmark.
5. Wählen Sie zunächst die Kennzahl aus, die den Benchmark darstellt.
6. Wählen Sie dann die Kennzahl aus, die Sie mit dem Benchmark vergleichen möchten.
7. Klicken Sie auf Speichern.

## Erstellen einer Beziehung "Aktuelle/Neueste gegenüber vorherige Periode"

Verwenden Sie die Beziehung Aktuelle/Neueste gegenüber vorherige Periode, um die Leistung zweier Kennzahlen über einen Zeitraum zu vergleichen. Sie können beispielsweise zwei Produkte vergleichen, um zu sehen, welches Produkt im letzten Jahr den meisten Umsatz generiert hat.

1. [Hinzufügen einer Datenstory zu einem Dashboard](https://help.tableau.com/current/public/desktop/de-de/data_stories_create.htm).
2. Klicken Sie in Ihrem Dashboard auf das Symbol für Einstellungen in der oberen linken Ecke Ihres Datenstory-Objekts.
3. Klicken Sie im Dialogfeld „Datenstory“ auf die Registerkarte Beziehungen.
4. Aktivieren Sie das Kontrollkästchen Aktuelle/Neueste gegenüber vorherige Periode.
5. Wählen Sie zunächst die Kennzahl für die vorherige Periode aus.
6. Wählen Sie dann die Kennzahl für die aktuelle Periode aus.
7. Geben Sie die Beschriftung für den zu messenden Zeitraum ein, z. B. Jahr.
8. Wählen Sie die Anzahl der zu messenden Perioden aus.
9. Klicken Sie auf Speichern.