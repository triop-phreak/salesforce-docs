---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ac0424a42ef5ef5e13792c61d2fb5d5390ee389e95b3e1cf93871f24fa24eb2
title: Tableau Next – Übersicht
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/de-de/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bc01abcb5151747097e37740c795aa083c3ffb94415d07ef793a3ce1007f26a
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Next – Übersicht

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Tableau Next ist eine flexible, API-orientierte Analyseplattform, die auf einer einheitlichen Datenebene und vertrauenswürdiger Semantik basiert und Salesforce mit Agentforce integriert. Möchten Sie wissen, wie Tableau Next zu Tableau passt? Informieren Sie sich über die [Produkte und Funktionen von Tableau](https://help.tableau.com/current/tableau-next/de-de/tableau_next_tableau_product_overview.htm).

**Tipp:** Nähere Informationen zu Tableau Next finden Sie in der [Dokumentation zu Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5) im Salesforce Help Center.

Tableau Next basiert auf dem Konzept von [Arbeitsbereichen](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5) als Organisationseinheiten für [Assets](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5). Assets sind die „Teile“, die in Analysen verwendet werden. Es wird mit Daten begonnen, die mit Semantik angereichert, dann mit Visualisierungen und Metriken analysiert und schließlich in Dashboards dargestellt werden.

Arten von Assets, wo sie erstellt werden und wo sie sich befinden:

- **[Daten](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)** sind immer ein Data 360-Objekt: eine DMO, DLO, CIO oder CSV, die als DLO gespeichert ist. Weitere Informationen finden Sie unter [Grundlegende Datenbegriffe und -konzepte](https://help.tableau.com/current/tableau-next/de-de/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).
- Diese **[semantischen Modelle](https://help.salesforce.com/de-de/s/articleView?id=analytics.semantics.htm&type=5)** können in Data 360 oder Tableau Next erstellt werden. Sie werden mit dem Semantic Model Builder erstellt.
- **[Metriken](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)** werden aus einem semantischen Modell erstellt, entweder in Data 360 oder in Tableau Next.
- **[Visualisierungen](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** werden in Tableau Next erstellt. Visualisierungen werden mit dem Visualisierungs-Builder erstellt.
- **[Dashboards](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)** werden in Tableau Next erstellt. Dashboards werden mit dem Dashboard Builder erstellt.

![](/tableau/current/de-de/tableau-next/de-de/Img/tab_next_data.png)

Analysen sind erst dann nützlich, wenn sie angesehen und umgesetzt wurden. Das [Teilen und Einbetten](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5) von Tableau Next\-Assets erfolgt im Rahmen des Arbeitsablaufs, einschließlich in [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm). Und mit dem integrierten [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5) steht Ihnen ein Agent zur Verfügung, mit dem Sie Analysen erstellen oder nutzen können.

## Arbeitsbereiche zum Organisieren, Erstellen und Freigeben Ihrer Analyse-Ressourcen

Arbeitsbereiche können diese Assets direkt enthalten oder aber Verweise auf ein Asset enthalten. Assets können sich im Arbeitsbereich selbst, in einem anderen Arbeitsbereich oder in Data 360 befinden. Ein Verweis auf ein Asset ist ein Link zu einem Asset, das sich außerhalb des Arbeitsbereichs befindet. Die Liste der Assets in einem Arbeitsbereich ist eine Liste mit möglichen Teilen, die zusammen für eine Analyse verwendet werden können.

![Ein Arbeitsbereich, der die verschiedenen Asset-Typen zeigt](/tableau/current/de-de/tableau-next/de-de/Img/tableau_next_workspace.png)

Im Allgemeinen sollten Sie immer dann einen neuen Arbeitsbereich erstellen, wenn Sie an einem separaten Projekt arbeiten, für das eine eigene Sammlung von Elementen erforderlich ist. Wenn dieselben Assets für verwandte Analysen benötigt werden, kann derselbe Arbeitsbereich verwendet werden. Wenn die Analysefrage eine andere ist, kann es sinnvoll sein, einen anderen Arbeitsbereich zu erstellen, auch wenn möglicherweise einige der gleichen Assets relevant sind.

Assets müssen sich in einem einzigen Arbeitsbereich befinden. Sie können in mehreren Arbeitsbereichen verwendet werden, indem ein Verweis auf ein vorhandenes Asset hinzugefügt wird. Wenn ein Asset als Verweis hinzugefügt wird, wird es nicht in den anderen Arbeitsbereich kopiert, sondern dort lediglich als Lesezeichen gespeichert, um den Zugriff zu erleichtern.

## Arten von Assets in Arbeitsbereichen

**Daten** können sich in Data 360 oder extern befinden und von einem Data 360-Objekt referenziert werden. Ein Tableau Next\-Arbeitsbereich enthält lediglich die Verbindungsinformationen zu den Daten.

- Tableau Next kann Verbindungen zu Datenmodellobjekten (Data Model Objects, DMOs), Data Lake-Objekten (Data Lake Objects, DLOs) und berechneten Erkenntnisobjekten (Calculated Insight Objects, CIOs) in Data 360 herstellen.
- Eine CSV-Datei kann mit einem Tableau Next\-Arbeitsbereich verbunden werden, und die Daten werden in Data 360 hochgeladen und als DLO gespeichert.

Ausführlichere Informationen zu Daten im Kontext von Tableau und Tableau Next finden Sie unter [Grundlegende Datenbegriffe und -konzepte](https://help.tableau.com/current/tableau-next/de-de/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).

**Semantische Modelle** bilden die semantische Ebene und bestehen aus einem Datenmodell (welche DMOs verwendet werden sollen und wie sie miteinander in Beziehung stehen) und Geschäftsdefinitionen für die Daten (Feldnamen, Aggregationen, Berechnungen usw.). Im Kern fügt die Semantik den Rohdaten durch die Vermittlung von Kontext zusätzliche Bedeutung hinzu. Semantische Modelle werden mit dem Semantic Model Builder erstellt, der in Tableau Next und Data 360 enthalten ist. Die Technologie hinter den semantischen Modellen ist Tableau Semantics, die auch die für die Analyse erforderlichen Abfragen steuert.

Einen tieferen Blick auf semantische Modelle im Kontext von Tableau und Tableau Next finden Sie unter [Grundlagen der Datensemantik](https://help.tableau.com/current/tableau-next/de-de/tableau_next_sf_datacloud_terms.htm#semantics-essentials).

**Metriken** basieren auf semantischen Modellen in Tableau Next oder [Data 360](https://help.salesforce.com/de-de/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) und bieten eine optimierte Möglichkeit, Veränderungen einer Kennzahl im Zeitverlauf zu verfolgen. Metriken können nach verschiedenen Dimensionen gruppiert und gefiltert werden. Im Gegensatz zu Visualisierungen haben Metriken ein einheitliches Format, um auf einen Blick Einblicke in wichtige Datentrends zu geben.

**Visualisierungen** sind die Einheiten der Analyse. Eine Visualisierung ist ein einzelnes Diagramm oder eine Grafik, das bzw. die per Drag-and-Drop mit einem Visualisierungs-Builder erstellt wurde. Dies können beispielsweise Balkendiagramme, Liniendiagramme oder Streudiagramme sein.

**Dashboards** können Metriken aus Tableau Next oder Data 360, Visualisierungen aus Tableau Next und Dashboard-spezifische Widgets (z. B. Text, Filter und Schaltflächen) enthalten. Dashboards können auch Aktionen einbeziehen, die von Salesforce Flows gesteuert werden. Da Sie ein Dashboard formatieren und mehr Kontext hinzufügen können als bei einer Visualisierung, sollten die meisten Analysen, die von Geschäftsanwendern genutzt werden, Dashboards und keine Visualisierungen sein.

## Arbeiten mit Tableau Next

### Ihre Daten und Semantik dort, wo Sie sich befinden

Im Zuge der immer stärkeren Integration von [Tableau Next und Tableau](https://help.tableau.com/current/online/de-de/tableau_next_tableau_product_overview.htm) fügen wir die Fähigkeit hinzu, Analysen dort durchzuführen, wo Sie möchten, unabhängig davon, wo sich Ihre Daten befinden.

Warum sollten Sie die Daten an einem Ort haben und die Analyse an einem anderen Ort durchführen wollen? Möglicherweise möchten Sie die Analyse aus verschiedenen Gründen in einer anderen Umgebung durchführen als der, in der sich Ihre Daten befinden:

- Sie möchten in einer vertrauteren Umgebung arbeiten.
- Sie müssen Funktionen verwenden, die nur auf einer bestimmten Plattform verfügbar sind.
- Sie möchten die Analyse dort durchführen, wo sich Ihre Kunden befinden.

### Interoperabilität

Tableau Cloud, Tableau Server und Tableau Desktop verfügen über einen [Tableau Semantics-Connector](https://help.tableau.com/current/pro/desktop/de-de/examples_tableau_semantics.htm) für den Zugriff auf und die Verwendung von semantischen Modellen aus Tableau Semantics.

Tableau Next bietet die Möglichkeit, auf einer Tableau Cloud-Site ein [semantisches Modell aus einer veröffentlichten Datenquelle (PDS)](https://help.salesforce.com/de-de/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) zu erstellen.

- **Hinweis**: Um ein semantisches Modell aus einer veröffentlichten Datenquelle zu erstellen, muss eine Verknüpfung zwischen dem Salesforce-Benutzer und einem Tableau Cloud-Benutzer bestehen. Weitere Informationen finden Sie in der Salesforce-Hilfe unter [Set Up Trust Between Salesforce and Tableau](https://help.salesforce.com/de-de/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5) (Einrichten der Vertrauensstellung zwischen Salesforce und Tableau).

### Agentforce für Analytics

Agentforce ist ein integraler Bestandteil von Tableau Next. Mit [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5) können Sie mit Data Pro, Concierge und Inspector Daten schneller in Erkenntnisse umwandeln.

### Einrichtung von Tableau Next für den Site-Administrator

Tableau Next ist tief in Data 360 integriert. Um Analysten und Analytics-Anwender in Tableau Next einzuführen, sind mehrere Schritte erforderlich:

1. Einrichten von Data 360 für Tableau Next
2. Einrichten von Tableau Semantics
3. Erstellen des Tableau Next\-Administrators
4. Aktivieren von Tableau Next
5. Zuweisen des Berechtigungssatzes „Tableau Next“ an einen Benutzer

Weitere Informationen finden Sie unter [Admin: Set Up Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) (Administrator: Einrichten von Tableau Next) in der Tableau Next\-Hilfe oder im [Tableau Next-Setuphandbuch](https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide.htm) in der Tableau-Hilfe.