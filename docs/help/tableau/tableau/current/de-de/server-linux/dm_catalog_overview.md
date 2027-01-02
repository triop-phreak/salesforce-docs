---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 201f772f60789e9ae4b9565d37e54f5959b8f06d26cc3584306bbec20dd629a9
title: Über Tableau Catalog
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dm_catalog_overview.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dm_catalog_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ecc8fe875ec46be7b87abe5d548f57837ef5b962219619c7f41555cc8023c98
description: Overview of Tableau Catalog for data discovery, lineage, and curation across your site.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Tableau Catalog

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Daten nehmen in Bezug auf Volumen, Formate und Bedeutung immer mehr zu, was zu komplexeren Umgebungen führt.Bei dem rasanten Tempo, mit dem sich Daten ändern, kann es schwierig sein, den Überblick über diese Daten zu behalten und darüuber, wie sie in so komplexen Umgebungen verwendet werden.Gleichzeitig müssen immer mehr Benutzer an mehr Stellen auf mehr dieser Daten zugreifen, und es ist für Benutzer schwierig, die richtigen Daten zu finden.Letztlich führt dies zu einem Mangel an Vertrauen in die Daten, da sich die Benutzer fragen, ob sie die richtige Quelle verwenden oder ob diese auf dem neuesten Stand ist.

Tableau Catalog integriert Funktionen wie Verzweigung, Auswirkungsanalyse, Datenwörterbuch, Datenqualitätswarnungen und die Suche in Ihren Tableau-Anwendungen und hilft so, diese Probleme anders zu lösen als in einem eigenständigen Katalog.Im Fokus stehen dabei sowohl die IT als auch der Endbenutzer. Jeder, der Tableau Server oder Tableau Cloud nutzt, hat mehr Vertrauen und Einblick in die Daten und kann auch mehr herausfinden.Tableau Catalog erstellt einen Katalog aus den Tableau-Inhalten, die von Ihrem Unternehmen verwendet werden, und ermöglicht so umfassende Funktionalitäten wie die folgenden:

- **Wirkungsanalyse und Verzweigung**
    - Sie können die Arbeitsmappen und andere Tableau-Inhalte sehen, die von bestimmten Spalten oder Feldern aus von Ihnen verwalteten Tabellen oder Datenquellen abhängen.Wenn Sie Änderungen an Ihren Daten vornehmen müssen, können Sie die betroffenen Tableau-Autoren per E-Mail benachrichtigen.
    - Als Autor der Arbeitsmappe können Sie mit Lineage (Verzweigung) die Felder nachvollziehen, von denen Ihre Arbeitsmappe abhängt.
    - Wenn Sie als Benutzer eine Tableau-Visualisierung verwenden, können Sie sehen, woher die Daten stammen, die für die Erstellung der Ansicht verwendet wurden.
- **Kuration und Vertrauen**.Als Datenverwalter können Sie hilfreiche Metadaten, wie Beschreibungen und Zertifizierungen hinzufügen, damit Benutzer die richtigen Daten finden.Sie können Datenqualitätswarnungen festlegen, Datendetails im Bereich Datendetails anzeigen, Assets zertifizieren und Assets aus dem Katalog entfernen.
- **Datenermittlung**.In Tableau Desktop oder Tableau-Webdokumenterstellung können Sie Tableau Catalog verwenden, um nach Datenbanken, Tabellen, Datenquellen und virtuellen Verbindungen zu suchen, die Sie in Tableau analysieren möchten, und aus den Suchergebnissen heraus eine Verbindung zu diesen herstellen.

Ab 2019.3 ist Tableau Catalog als Bestandteil von Datenmanagement für Tableau Server und Tableau Cloud erhältlich.Wenn der Lizenzschlüssel aktiv und aktiviert ist, werden die oben beschriebenen Katalogfunktionen in das von Ihnen verwendete Produkt integriert, so dass Sie mit den Daten dort arbeiten können, wo Sie sie finden.

## Funktionsweise von Tableau Catalog

Tableau Catalog erkennt und indiziert alle Inhalte auf Ihrer Website – Arbeitsmappen, Datenquellen, Blätter, virtuelle Verbindungen und Abläufe – um Metadaten über den Inhalt zu sammeln.Anhand der Metadaten werden externe Assets (Datenbanken, Tabellen und andere Objekte) identifiziert.Wenn die Beziehungen zwischen dem Inhalt und den externen Assets bekannt ist, kann Tableau die Verzweigung der Inhalte und Assets anzeigen.Tableau Catalog ermöglicht es Benutzern auch, von Tableau Server oder Tableau Cloud aus Verbindungen zu externen Assets herzustellen.

Benutzer auf Ihrer Site können Inhalte veröffentlichen oder löschen, Datenqualitätswarnungen oder Zertifizierungen anhängen oder sonstige Aktionen durchführen, die Inhalte oder deren Metadaten auf der Site ändern – Tableau Catalog wird die Informationen entsprechend aktualisieren.

Informationen dazu, wie Sie Tableau Catalog zur Unterstützung der Datenverwaltung in Ihrer Organisation verwenden können, finden Sie unter [Governance in Tableau](https://help.tableau.com/current/blueprint/de-de/bp_governance_in_tableau.htm) in der Tableau Blueprint-Hilfe.

## Tableau Catalog-Schlüsselbegriffe

- Metadaten: Informationen über die Daten.
- Tableau-Inhalte: In Tableau erstellte Inhalte, wie beispielsweise Arbeitsmappen, virtuelle Verbindungen, Datenquellen und Schemas.
- Externe Assets: Datenbanken (einschließlich Datendateien) und Tabellen (einschließlich tabellenähnlicher Objekte), die von Tableau-Inhalten verwendet und in Tableau Server oder Tableau Cloud veröffentlicht werden.

## Lizenzieren von Tableau Catalog

Tableau Catalog wird durch Datenmanagement lizenziert.Informationen zur Funktionsweise der Datenmanagement\-Lizenzierung finden Sie unter [Lizenzieren von Datenmanagement](https://help.tableau.com/current/server-linux/de-de/dm_license.htm).

## Tableau Catalog aktivieren

Nachdem Tableau Server oder Tableau Cloud mit Datenmanagement\-Funktionen lizenziert worden ist, können Sie Tableau Catalog auf eine der folgenden Weisen aktivieren:

- **Für Tableau Cloud** ist keine Aktion erforderlich, es sei denn, Ihre Site wurde von Standard aus aktualisiert.Tableau Catalog ist standardmäßig eingeschaltet, für die Verwendung abgeleiteter Berechtigungen konfiguriert und einsatzbereit.Wenn Ihre Site von Standard aus aktualisiert wurde, muss ein Site-Administrator zuerst Catalog aktivieren.Weitere Informationen finden Sie unter [Tableau Catalog aktivieren](https://help.tableau.com/current/server-linux/de-de/dm_catalog_enable.htm).Weitere Informationen zu abgeleiteten Berechtigungen finden Sie auf der Themenseite [Berechtigungen für Metadaten](https://help.tableau.com/current/server-linux/de-de/dm_perms_assets.htm#perms) .
- **Für Tableau Server** muss der Server-Administrator zunächst die Tableau Metadaten-API mit dem Befehl `tsm maintenance metadata-services` aktivieren.Weitere Informationen finden Sie unter [Tableau Catalog aktivieren](https://help.tableau.com/current/server-linux/de-de/dm_catalog_enable.htm).
    
    Nachdem die Metadaten-API aktiviert wurde, ist Tableau Catalog standardmäßig eingeschaltet, für die Verwendung abgeleiteter Berechtigungen konfiguriert und einsatzbereit.Weitere Informationen zu abgeleiteten Berechtigungen finden Sie auf der Themenseite [Berechtigungen für Metadaten](https://help.tableau.com/current/server-linux/de-de/dm_perms_assets.htm#perms) .

## Funktionen und Funktionalität

Erfahren Sie mehr über die Funktionen, die Sie mit Tableau Catalog verwenden können, indem Sie die folgenden Hilfe-Artikel lesen:

### Datenerkennung

- Wählen Sie im Bereich Verbindung in Tableau Desktop unter Nach Daten suchen den Eintrag Tableau Server aus, um eine [Verbindung zu Daten über Tableau Server oder Tableau Cloud herzustellen](https://help.tableau.com/current/pro/desktop/de-de/examples_tableauserver.htm).Wenn Tableau Catalog aktiviert ist, können Sie zum Herstellen einer Verbindung nicht nur nach veröffentlichten Datenquellen suchen, sondern auch nach den konkreten Datenbanken, Tabellen und Objekten suchen, die von veröffentlichten Datenquellen und Arbeitsmappen in Ihrer Tableau Server- oder Tableau Cloud-Site verwendet werden.
- Die [Suche](https://help.tableau.com/current/pro/desktop/de-de/search.htm) wird – wenn Tableau Catalog aktiviert ist – so erweitert, dass sie Ergebnisse enthält, die auf Spalten, Datenbanken, Tabellen und anderen Objekten basieren.
- Wenn Sie im Web Dokumente erstellen, können Sie neben veröffentlichten Datenquellen auch eine [Verbindung zu Datenbanken und Tabellen herstellen](https://help.tableau.com/current/pro/desktop/de-de/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets).
- Wenn Sie Tableau Prep im Internet verwenden, können Sie [neue Schemata auf der Grundlage externer Assets erstellen](https://help.tableau.com/current/prep/de-de/prep_startflow.htm#start-a-new-flow), wie Datenbanken und Tabellen.
- Beim [Herstellen einer Verbindung zur Salesforce Data Cloud](https://help.tableau.com/current/pro/desktop/de-de/examples_data_cloud.htm) sehen Sie, dass Unterstützung für native Data Cloud-Objekte in Tableau Catalog integriert ist.Data-Lake-Objekte (DLOs), Datenmodellobjekte (DMOs) und berechnete Statistiken werden auf Such-, Verbindungs- und Verzweigungsseiten klar getrennt voneinander angezeigt, sodass sie leichter gefunden, angebunden und wiederverwendet werden können.

### Kuration und Vertrauen

- [Zertifizieren Sie Ihre Datenbestände](https://help.tableau.com/current/server/de-de/datasource_certified.htm), um Benutzern zu helfen, vertrauenswürdige und empfohlene Daten zu finden.
- Legen Sie [Datenqualitätswarnungen](https://help.tableau.com/current/server/de-de/dm_dqw.htm) fest, um Benutzer auf Datenqualitätsprobleme (z. B. veraltete oder überholte Daten) hinzuweisen.
- Fügen Sie [Sensitivitätskennzeichnungen](https://help.tableau.com/current/server/de-de/dm_labels_sensitivity.htm) hinzu, um Benutzer bei Daten zu warnen, mit denen sorgfältig umgegangen werden muss.
- Fügen Sie [benutzerdefinierte Beschriftungen](https://help.tableau.com/current/server/de-de/dm_labels_custom_categories.htm) hinzu, um Daten so zu klassifizieren, dass sie den Anforderungen Ihres Unternehmens entsprechen.
- [Verwalten Sie Datenbeschriftungen](https://help.tableau.com/current/server/de-de/dm_labels_manage.htm), um die Namen und Kategorien von Beschriftungen zu erweitern, die für Benutzer verfügbar sind.
- Kategorisieren Sie Elemente in Tableau Server und Tableau Cloud mithilfe von [Tags](https://help.tableau.com/current/pro/desktop/de-de/tags.htm), um Benutzern beim Filtern externer Assets zu helfen.
- Verstehen Sie veröffentlichte Visualisierungen besser, indem Sie auf der Registerkarte [Datendetails](https://help.tableau.com/current/pro/desktop/de-de/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) Informationen über die verwendeten Daten anzeigen.
- [Fügen Sie Beschreibungen](https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm#add-or-edit-descriptions) zu Datenbanken, Tabellen und Spalten hinzu, um Benutzern das Auffinden gesuchter Daten zu erleichtern.

### Verzweigung und Auswirkungsanalyse

- Verwenden Sie [Verzweigung](https://help.tableau.com/current/server/de-de/dm_lineage.htm), um die Quelle Ihrer Daten zu verfolgen und die Auswirkungen von Änderungen an Ihren Daten zu analysieren und festzustellen, welche Benutzer betroffen sein könnten.
- [Informieren Sie Eigentümer](https://help.tableau.com/current/server/de-de/dm_lineage.htm#email) einer Arbeitsmappe, Datenquelle oder eines Schemas per E-Mail, wenn es bei relevanten Daten Aktualisierungen gibt.Das gleiche ist auch bei Kontaktpersonen für Datenbanken, Tabellen oder Objekte möglich.

### Entwicklerressourcen

Sie können die Metadatenmethoden in der Tableau REST API verwenden, um bestimmte Metadaten programmgesteuert zu aktualisieren.Weitere Informationen zu Metadatenmethoden finden Sie unter [Metadata Methods](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_metadata.htm) in der Tableau Server REST API.

Zusätzlich zur REST API können Sie die [Tableau Metadaten-API](https://help.tableau.com/current/api/metadata_api/de-de/index.html) verwenden, um programmgesteuert Metadaten von Inhalten abzufragen, die in Tableau Server oder Tableau Cloud veröffentlicht wurden.Die Metadaten-API ist schnell und flexibel und eignet sich am besten, wenn Sie spezifische Informationen über die Beziehung zwischen Metadaten und ihren Strukturen suchen.Untersuchen und testen Sie Abfragen anhand der Metadaten-API mithilfe eines interaktiven Tools namens [GraphiQL](https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql), das im Browser integriert ist.

(Hinweis: Tableau Cloud erfordert Datenmanagement für den Zugriff auf die Metadaten-API und GraphiQL, aber Tableau Server tut das nicht.Diese Anforderung gilt seit Tableau Cloud Oktober 2026.Wenn Sie die Metadaten-API zu diesem Zeitpunkt ohne Datenmanagement verwendet haben, können Sie dies bis Juni 2027 weiterhin tun.)