---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e67212e25ea4ccdb6d7d5336ac6e28f3bf846ce54711658d2553e101df8f4ed5
title: Optimieren von Beziehungsabfragen mithilfe von Leistungsoptionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/datasource_relationships_perfoptions.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/datasource_relationships_perfoptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1db734d3cb83811dc6fac75f1ebdaf78fac23e8ed54c926d2933c43e4544bd5
description: Optimize relationship queries using cardinality and referential integrity performance options.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Optimieren von Beziehungsabfragen mithilfe von Leistungsoptionen

Leistungsoptionen sind optionale Einstellungen, welche die Kardinalität (Eindeutigkeit) und die referenzielle Integrität (übereinstimmende Datensätze) zwischen den beiden Tabellen in einer Beziehung definieren. Diese Einstellungen helfen Tableau bei der Optimierung von Abfragen während der Analyse.

- **Wenn Sie nicht sicher sind, was Sie auswählen sollen**, verwenden Sie die empfohlenen, von Tableau angegebenen Standardeinstellungen. Die Verwendung der Standardeinstellungen ist sicher und generiert während der Analyse automatisch korrekte Aggregationen und Verknüpfungen. Wenn Sie die Kardinalität oder referenzielle Integrität nicht kennen, müssen Sie diese Einstellungen nicht ändern.
- **Wenn Sie die Form Ihrer Daten kennen**, können Sie diese Einstellungen optional ändern, um die Eindeutigkeit und Übereinstimmung zwischen den Datensätzen in den beiden Tabellen darzustellen.

In vielen analytischen Szenarien erhalten Sie mit den Standardeinstellungen für eine Beziehung alle Daten, die Sie für die Analyse benötigen. In manchen Szenarien möchten Sie möglicherweise die Einstellungen für die Leistungsoptionen anpassen, um Ihre Daten genauer zu beschreiben. Weitere Informationen zur Verwendung von Beziehungen zur Kombination und Analyse von Daten finden Sie unter [Setzen Sie Ihre Daten in Beziehung](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm) sowie in diesem Tableau-Blogbeitrag: [Relationships, Part 1: Introducing New Analysieren Data Modeling in Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model).

## Was die Einstellungen für Kardinalität und referenzielle Integrität bedeuten

![Leistungsoptionseinstellungen zum Bearbeiten einer Beziehung, einschließlich Kardinalität und referenzieller Integrität.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_perfoptions.png)

### Kardinalitätsoptionen

Kardinalitätseinstellungen legen fest, ob Tableau Tabellendaten vor oder nach dem automatischen Verknüpfen der Daten während der Analyse aggregiert.

- Wählen Sie **Viele** aus, wenn die Feldwerte nicht eindeutig sind oder Sie nicht wissen, ob sie es sind. Tableau aggregiert die entsprechenden Daten, bevor Verknüpfungen während der Analyse gebildet werden.
- Wählen Sie **Eine** aus, wenn Feldwerte eindeutig sind. Während der Analyse werden die relevanten Daten vor der Aggregation verknüpft. Durch die korrekte Einstellung dieser Option werden Abfragen in der Arbeitsmappe optimiert, wenn die Feldwerte in der Beziehung eindeutig sind. Wird jedoch **Eine** bei nicht eindeutigen Feldwerten ausgewählt, kann dies dazu führen, dass in der Ansicht doppelte aggregierte Werte angezeigt werden.

> [!TIP]
> 
> **Hinweis**: Wenn Sie **Einen** auswählen, werden die Datensätze so behandelt, als ob jeder Schlüsselwert eindeutig ist und höchstens eine Zeile mit einem Nullwert vorhanden ist.

### Optionen für die referenzielle Integrität

Die Einstellungen für die referenzielle Integrität bestimmen die Arten von Verknüpfungen, die verwendet werden, um während der Analyse die Dimensionswerte für eine Kennzahl abzurufen.

- Wählen Sie **Einige Datensätze stimmen überein** aus, wenn einige Werte im Feld keine Übereinstimmung in der anderen Tabelle aufweisen oder Sie nicht wissen, ob dies der Fall ist. Während der Analyse verwendet Tableau äußere Verknüpfungen, um die Dimensionswerte für eine Kennzahl abzurufen. Alle Messwerte werden in der Ansicht angezeigt, auch nicht übereinstimmende Kennzahlen.
- Wählen Sie **Alle Datensätze stimmen überein** aus, wenn für die Werte in dem Feld eine Übereinstimmung in der anderen Tabelle garantiert ist. Diese Einstellung erzeugt weniger und einfachere Verknüpfungen während der Analyse und optimiert die Abfragen. Möglicherweise werden während der Analyse inkonsistente Ergebnisse angezeigt (nicht übereinstimmende Werte wurden entfernt oder fehlen in der Ansicht), wenn diese Tabelle nicht übereinstimmende Werte enthält.

**Hinweise**: Durch Auswahl von **Alle Datensätze stimmen überein** werden Datensätze so behandelt, als ob in den für die Beziehung verwendeten Feldern keine NULL-Werte vorhanden wären. Während der Analyse verwendet Tableau innere Verknüpfungen, um die Dimensionswerte für eine Kennzahl abzurufen. Standardmäßig wird Tableau niemals Nullschlüssel verknüpfen.

Weitere Informationen zu Kardinalität und referenzieller Integrität als Konzepte finden Sie unter [Cardinality and Referential Integrity](https://help.tableau.com/current/pro/desktop/de-de/cardinality_and_ri.htm).

## Wo sind die Verknüpfungen hin?

Sie können weiterhin Verknüpfungen zwischen Tabellen auf der physischen Ebene einer Datenquelle angeben. Doppelklicken Sie auf eine logische Tabelle, um zum Verknüpfungs-Canvas zu gelangen.

Jede logische Tabelle der obersten Ebene enthält mindestens eine physische Tabelle. Öffnen Sie eine logische Tabelle, um Verknüpfungen zwischen den physischen Tabellen anzuzeigen, zu bearbeiten oder zu erstellen. Klicken Sie mit der rechten Maustaste auf eine logische Tabelle, und klicken Sie dann auf Öffnen. Oder doppelklicken Sie einfach auf die Tabelle, um sie zu öffnen.

![Datenmodell mit zwei Verknüpfungen.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_singletable_joins.gif)

Wenn Sie eine Datenquelle erstellen, hat sie zwei Ebenen. Die oberste Ebene ist die logische Ebene der Datenquelle. Sie kombinieren Daten zwischen Tabellen in der logischen Ebene mithilfe von Beziehungen.

Die nächste Ebene ist die physische Ebene der Datenquelle. Sie kombinieren Daten zwischen Tabellen auf der physischen Ebene mithilfe von Verknüpfungen. Weitere Informationen finden Sie unter [Logische und physische Tabellen im Datenmodell](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel.htm#dm_log_phys).

![Ein Datenmodelldiagramm zeigt eine logische Ebene mit zwei durch eine Beziehung verknüpften Tabellen und eine physische Ebene, die veranschaulicht, wie die logischen Tabellen aus physischen Tabellen erstellt werden.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_layers_sm.png)

## Tipps zur Verwendung von Leistungsoptionen

Wenn Sie die Form Ihrer Daten kennen, können Sie die optionalen Einstellungen in den Leistungsoptionen verwenden, um die Kardinalität der Tabellen füreinander festzulegen (One-to-one, One-to-many, Many-to-many), und die referenzielle Integrität angeben (Werte aus einer Tabelle werden immer eine Übereinstimmung in der anderen Tabelle haben).

Stellen Sie sich die Einstellungen in den Leistungsoptionen nicht als "Ja" und "Nein" vor, sondern als "Ja" und "Ich weiß nicht". Wenn Sie sicher sind, dass die Werte einer Tabelle eindeutig sind, wählen Sie **Einen** aus. Wenn Sie sicher sind, dass jeder Datensatz in einer Tabelle mit einem oder mehreren Datensätzen in der anderen Tabelle übereinstimmt, wählen Sie **Alle Datensätze stimmen überein** aus. Andernfalls behalten Sie die Standardeinstellungen bei.

Wenn Sie sich nicht sicher sind, wie Ihre Daten geformt sind, verwenden Sie die Standardeinstellungen. Wenn Tableau diese Einstellungen in Ihren Daten nicht erkennen kann, lauten die Standardeinstellungen folgendermaßen:

- Kardinalität: n:n
- Referenzielle Integrität: Einige Datensätze stimmen überein

Wenn Tableau Schlüsselbeziehungen oder referenzielle Integrität in Ihren Daten erkennt, werden diese Einstellungen verwendet und als "erkannt" gekennzeichnet.

Um die Standardeinstellungen erneut anzuwenden, klicken Sie auf Auf Standard zurücksetzen.

### Begriffe definiert

_Kardinalität_ bezieht sich auf die Eindeutigkeit der in einem Feld (Spalte) oder in kombinierten Feldern enthaltenen Daten. Wenn die zu analysierenden Tabellen viele Datenzeilen enthalten, können Abfragen sehr viel Zeit in Anspruch nehmen (und die Leistung der Datenquelle kann insgesamt betroffen sein). Daher empfehlen wir, dass Sie eine der Methoden zum Zusammenführen von Daten auf Grundlage der Kardinalität der verbundenen Spalten zwischen Tabellen auswählen.

- Niedrige Kardinalität: wenn verbundene Spalten viele sich wiederholende Daten aufweisen. Eine Tabelle mit dem Namen "Produkte" kann beispielsweise eine Kategoriespalte enthalten, die drei Werte enthält: "Möbel", "Bürobedarf" und "Technologie".
- Hohe Kardinalität: wenn verbundene Spalten einen großen Anteil an eindeutigen Daten aufweisen. Beispielsweise könnte eine Tabelle mit dem Namen "Bestellungen" eine Spalte "Bestell-ID" enthalten, die einen eindeutigen Wert für jede Produktbestellung enthält.

_Referenzielle Integrität_ bedeutet, dass für eine Tabelle immer eine übereinstimmende Zeile in der anderen Tabelle enthalten ist. Für die Tabelle "Umsatz" ist beispielsweise immer eine übereinstimmende Zeile in der Tabelle "Produktkatalog" vorhanden.

## Andere Artikel in diesem Abschnitt