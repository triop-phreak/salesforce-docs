---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 013e0d75c63cfabfe1cb61e0711e4fa4b664cc95e390ee0844bdc1aff5a2bdc3
title: Verwenden von Beziehungen für die Datenanalyse mit mehreren Tabellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9075ac31806b82b21b5c7eacca6d735207b1fc5e932f9996b5db4d78b05e12e
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Beziehungen für die Datenanalyse mit mehreren Tabellen

Tabellen, die Sie in den Arbeitsbereich der Registerkarte „Datenquelle“ ziehen, verwenden Beziehungen. Beziehungen biete eine flexible Möglichkeit, um in Tableau Daten für Analysezwecke zu kombinieren.

Stellen Sie sich eine Beziehung als Vertrag zwischen zwei Tabellen vor. Wenn Sie eine Visualisierung mit Feldern aus diesen Tabellen erstellen, macht Tableau Daten gemäß diesem Vertrag verfügbar, um eine Abfrage mit den entsprechenden Verknüpfungen zu erstellen.

Wir empfehlen, Beziehungen als ersten Ansatz für die Kombination Ihrer Daten zu verwenden, da dies die Datenvorbereitung und -analyse einfacher und intuitiver gestaltet. [Verwenden Sie Verknüpfungen nur, wenn Sie unbedingt müssen.](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables) Erfahren Sie in diesem 5-minütigen Video mehr über die Grundlagen zum Erstellen von Beziehungen.

**Hinweis**: Die in diesem Video gezeigte Oberfläche zum Bearbeiten von Beziehungen weicht geringfügig von der aktuellen Version ab, hat aber die gleiche Funktionalität.

Weitere Informationen zur Funktionsweise von Beziehungen finden Sie in diesen Tableau-Blogbeiträgen:

- [Relationships, Part 1: Introducing New Data Modeling in Tableau](https://www.tableau.com/de-de/blog/relationships-tableau-data-model)
- [Relationships, Part 2: Tips and Tricks](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationships, Part 3: Asking Questions Across Multiple Related Tables](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Sehen Sie sich auch Video-Podcasts zu Beziehungen von [Action Analytics](https://action-analytics.com/library/) an, z. B. [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/). Klicken Sie in der [Bibliothek](https://action-analytics.com/library/) auf "Video-Podcast", um mehr Inhalte anzuzeigen.

In Tableau Version 2024.2 und höher unterstützt das Tableau-Datenmodell Multi-Fakten-Analysen und gemeinsame Dimensionen durch Multi-Fakten-Beziehungen. Weitere Informationen finden Sie unter [Informationen zu Datenmodellen mit Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm), [Wann Sie ein Multi-Fakten-Beziehungsmodell verwenden sollten](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_when_to_use.htm) und [Erstellen eines Datenmodells für Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_build.htm).

Erstellen Sie eine neue Datenquelle und Arbeitsmappe?

Ziehen Sie eine Tabelle in den Datenquellenseiten-Verknüpfungsbereich, um mit dem Erstellen der Datenquelle zu beginnen.

Eine Datenquelle kann aus einer einzelnen Tabelle bestehen, die alle für die Analyse benötigten Dimensions- und Kennzahlfelder enthält …

![Datenmodell mit einer Einzeltabellenanalyse.](/tableau/current/de-de/server-linux/de-de/Img/data_model_singletableanalysis.gif)

Sie können jedoch auch eine Datenquelle mit mehreren Tabellen erstellen, indem Sie weitere Tabellen herausziehen und deren Beziehungen definieren …

![Erstellen einer Datenbeziehung im Datenquellenbereich.](/tableau/current/de-de/server-linux/de-de/Img/data_model_createrelationship.gif)

Sehen Sie sich dieses 1-minütige Video über die ersten Schritte bei der Verwendung von Beziehungen an.

**Hinweis**: Die in diesem Video gezeigte Oberfläche zum Bearbeiten von Beziehungen weicht geringfügig von der aktuellen Version ab, hat aber die gleiche Funktionalität.

Weitere Informationen zur Verwendung von Beziehungen finden Sie unter [Setzen Sie Ihre Daten in Beziehung](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm), [Unterschiede zwischen Beziehungen und Verknüpfungen](https://help.tableau.com/current/server-linux/de-de/datasource_relationships_learnmorepage.htm), [Das Tableau-Datenmodell](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel.htm) und [Erstellen und Definieren von Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm#erstellen-und-definieren-von-beziehungen).

Weitere Informationen finden Sie unter [Was sich bei Datenquellen und Analysen geändert hat](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel_whatschanged.htm) und [Fragen zu Beziehungen, zum Datenmodell und zu Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel_faq.htm).

Öffnen Sie eine ältere Arbeitsmappe oder Datenquelle?

Wenn Sie eine vor 2020.2 erstellte Arbeitsmappe oder Datenquelle in 2020.2 öffnen, wird die Datenquelle als einzelne logische Tabelle mit dem Namen "Migrierte Daten" oder dem ursprünglichen Tabellennamen im Verknüpfungsbereich angezeigt. Ihre Daten werden beibehalten, und Sie können die Arbeitsmappe weiterhin wie zuvor verwenden.

![Wenn Ihre Datenquelle mehrere verknüpfte oder vereinigte Tabellen enthielt, wird die einzelne logische Tabelle mit dem Namen "Migrierte Daten" angezeigt.](/tableau/current/de-de/server-linux/de-de/Img/data_model_migrated_data.gif)

Wenn Sie die physischen Tabellen anzeigen möchten, aus denen die einzelne logische Tabelle besteht, doppelklicken Sie auf diese logische Tabelle, um sie auf der physischen Ebene zu öffnen. Sie sehen die zugrunde liegenden physischen Tabellen, darunter Verknüpfungen und Vereinigungen.

Weitere Informationen finden Sie unter [Was sich bei Datenquellen und Analysen geändert hat](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel_whatschanged.htm) und [Fragen zu Beziehungen, zum Datenmodell und zu Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel_faq.htm).

## Andere Artikel in diesem Abschnitt