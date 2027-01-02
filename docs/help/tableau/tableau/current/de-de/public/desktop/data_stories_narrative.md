---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76b892800bdfae254aa75da3c995bff0ec563f7d4072dd01f6a443f1a8b8fb33
title: "Konfigurieren der Tableau-Einstellungen für Datengeschichten: Narrativ"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 834a8614edaa5f512ecb97e486721bf52298af73b82e38800a982c1e395c9c85
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der Tableau-Einstellungen für Datengeschichten: Narrativ

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Sie können die narrativen Einstellungen Ihrer Tableau-Datenstory anpassen. Sie können insbesondere die Ausführlichkeit und den Detaillierungsgrad der Analyse in Ihrem Bericht festlegen und Begriffe hinzufügen, die für Ihre Daten spezifisch sind. Diese Einstellungen helfen Ihnen, eine Geschichte zu schreiben, die die richtige Ausdrucksweise und den richtigen Detaillierungsgrad für Ihr Dashboard aufweist.

## Festlegen der Ausführlichkeit

Die Ausführlichkeit gibt die Länge und die analytischen Details Ihrer Geschichte an. Wenn Sie sich für eine hohe Ausführlichkeit entscheiden, enthält Ihre Geschichte ausführlichere Erkenntnisse mit mehr Analysen. Wenn Sie niedrige Ausführlichkeit wählen, ist Ihre Geschichte prägnanter mit weniger Details.

Wenn Sie den Betrachtern erlauben, die Ausführlichkeit zu ändern, können die Betrachter veröffentlichter Dashboards die Ausführlichkeitsstufe im Datengeschichteobjekt ändern. Dies ist hilfreich, wenn Ihr Dashboard von unterschiedlichen Personen genutzt wird, die unterschiedlich viele Details von Ihrer Geschichte erwarten.

## Festlegen von Drilldowns

Ein Drilldown umfasst zwei Dimensionen und Drilldowns beschreiben Kennzahlen, die jeder Dimension Ihres Dashboards zugeordnet sind.

Nehmen wir an, Sie haben ein Dashboard mit den monatlichen Umsätzen nach Produktkategorie. Ihre Geschichte ist so konfiguriert, dass sie sowohl über die Dimension **Zeit** als auch über die Dimension **Kategorie** schreibt. In diesem Fall enthält diese Geschichte eine Erkenntnis für jede Kategorie, die ihre Leistung in und über die Dimension **Zeit** beschreibt.

Indem Sie die maximale Anzahl von Drilldowns festlegen, können Sie steuern, wie viele Erkenntnisse in Ihrer Geschichte enthalten sind. Drilldown-Erkenntnisse werden auch auf der Grundlage der den Kennzahlenmerkmalen zugewiesenen Bedeutung eingestuft. Bei der Reduzierung der Anzahl der Drilldowns werden die Kennzahlen mit der geringsten Leistung (Kennzahlen, denen eine schlechte Bedeutung zugewiesen wurde) eliminiert.

## Hinzufügen von Dimensionsbegriffen

Durch das Hinzufügen von Begriffen können Sie festlegen, wie die einzelnen Kennzahlen und Dimensionen in Ihrer Geschichte bezeichnet und referenziert werden.

1. [Hinzufügen einer Datenstory zu einem Dashboard](https://help.tableau.com/current/public/desktop/de-de/data_stories_create.htm).
2. Klicken Sie in Ihrem Dashboard auf das Symbol für Einstellungen in der oberen linken Ecke Ihres Datenstory-Objekts.
3. Klicken Sie im Dialogfeld "Datengeschichte" auf die Registerkarte Narrativ.
4. Erweitern Sie die Dimension, um zu sehen, wie darüber im Singular und Plural geschrieben wird.
5. Klicken Sie auf Begriff hinzufügen, um eine weitere Variante für Ihre Geschichte hinzuzufügen, mit der Sie Ihre Dimension beschreiben können.
6. Klicken Sie auf Speichern.

In Ihrer Geschichte werden (zufällig) die Begriffe verwendet, die Sie beim Schreiben über eine Dimension hinzugefügt haben.

## Verwalten von Kennzahlbeschriftungen

Ähnlich wie bei Dimensionen können Sie Beschriftungen verwalten, die für Kennzahlen in Ihrer Geschichte verwendet werden.

1. Erweitern Sie auf der Registerkarte Narrativ die Kennzahl, um ihre Beschriftung anzuzeigen.
2. Geben Sie die neue Beschriftung ein, die Sie für Ihre Kennzahl verwenden möchten.
3. Klicken Sie auf Speichern.