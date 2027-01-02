---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6465816d95a5c4c0e092c934c28405bda5989a32a5ed321a2bb5ff2dc87831be
title: Verwenden von Tags
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/tags.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/tags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b7bb5c93a96db85e409be0fd55c38ade27901f45fa66bec55c4fa42685318f2
description: Use tags to categorize and find content on Tableau Server and Tableau Cloud.
products:
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Tags

Tags sind Keywords, die Sie Elementen in Tableau Server und Tableau Cloud hinzufügen können, um sie zu kategorisieren. Tags helfen Benutzern, Tableau-Inhalte (Arbeitsmappen, Ansichten, Metriken, Datenquellen und Schemata) und – mit Tableau Catalog – externe Assets (Datenbanken, Dateien und Tabellen) zu finden und zu filtern. (Das alte Metrikfeature wurde im Februar 2024 für Tableau Cloud und in Tableau Server in der Version 2024.2 eingestellt. Weitere Informationen finden Sie unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm).)

Wenn Sie über die Site-spezifische Rolle "Explorer" oder "Creator" verfügen, können Sie Tags hinzufügen und die hinzugefügten Tags löschen. Autoren können Inhalte auch mit Tags versehen, wenn sie über Tableau Desktop oder Tableau Prep auf einer Tableau-Site veröffentlichen.

**Hinweis:** Sie können keine Projekte, Datenrollen oder "Frag die Daten"-Objektive markieren.

Tableau Catalog ist ein Teil von Datenmanagement für Tableau Server und Tableau Cloud und erforderlich, um externe Assets (Datenbanken, Dateien, Tabellen und Spalten) markieren zu können. Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.

## Anzeigen der Tags für ein Element

Tags werden in den Details für Arbeitsmappen, Metriken und Datenquellen angezeigt. Klicken Sie auf ein Tag, um eine Liste aller Elemente dieses Typs mit dem entsprechenden Tag anzuzeigen.

![Tags für eine Arbeitsmappe](/tableau/current/de-de/pro/desktop/de-de/Img/tags_workbook.png)

Bei Schemas werden Tags unten auf der Übersichtsseite angezeigt.

![Tags für ein Schema](/tableau/current/de-de/pro/desktop/de-de/Img/tags_flow.png)

Wenn Tableau Catalog aktiviert ist, werden Tags für externe Assets im Abschnitt "Über" angezeigt. Tabellen enthalten auch eine Tag-Spalte, die die Tags für jede Spalte in der Tabelle auflistet.

![Tags für externe Assets](/tableau/current/de-de/pro/desktop/de-de/Img/tags_table_with_col.png)

Wenn Sie Inhalte in der Rasteransicht durchsuchen, werden Tags in den QuickInfos angezeigt, die Sie öffnen können, indem Sie den Mauszeiger über Miniaturansichten bewegen. Wenn ein Element keine Tags enthält, wird der Tag-Abschnitt nicht angezeigt. Es gibt keine Rasteransicht für externe Assets.

![QuickInfo mit Tags](/tableau/current/de-de/pro/desktop/de-de/Img/tags_1c.png)

## Suchen nach mit Tags gekennzeichneten Inhalten

Verwenden Sie Tags, um Inhalte per Schnellsuche zu finden.

![Suchergebnisse](/tableau/current/de-de/pro/desktop/de-de/Img/tags_quicksearch.png)

Oder verwenden Sie Filter, um die Tag-Liste zu durchsuchen.

![Tag-Filter](/tableau/current/de-de/pro/desktop/de-de/Img/tags_filter.png)

**Hinweis:** Der Tag-Filter wird nicht angezeigt, wenn Sie mehrere Inhaltstypen in einem Projekt anzeigen. Um innerhalb eines Projekts auf den Tag-Filter zuzugreifen, verwenden Sie zunächst die Inhaltstypauswahl, um einen einzelnen Inhaltstyp anzuzeigen, der mit Tags versehen werden kann, z. B. Arbeitsmappen.

## Wann Tags verwendet werden sollten und wann nicht

Der Zweck von Tags ist es, dem Benutzer das Filtern von Inhalten zu erleichtern, um relevante Elemente zu finden. Da jeder Benutzer Tags hinzufügen kann, werden sie nicht für Szenarien empfohlen, in denen eine strenge Kontrolle über die Kategorisierung von Inhalten erforderlich ist. Verwenden Sie beispielsweise keine Tags, um Entscheidungen darüber zu treffen, ob der Zugriff auf sensible Inhalte gewährt werden soll.

Beispiele für die Verwendung von Tags:

- Fügen Sie das Tag "Vertrieb" zu Inhalten hinzu, die sich in verschiedenen Projekten befinden und die für Vertriebsmitarbeiter relevant sind, damit diese sie leichter finden können.
- Fügen Sie Inhalten, die im Rahmen einer bestimmten Initiative erstellt wurden, ein Tag hinzu, damit diese zusammen angezeigt werden können, unabhängig davon, in welchen Projekten sie sich befinden.

Beispiele für die Vermeidung von Tags:

- Fügen Sie keine Tags mit der Absicht hinzu, sie zu verwenden, um zu entscheiden, wie Berechtigungen für Inhalte festgelegt werden sollen. Jeder Benutzer kann diese Tags zu Inhalten hinzufügen.
- Fügen Sie kein Tag hinzu, das angibt, ob die Daten für die Freigabe an bestimmte Personen freigegeben sind. Ein anderer Benutzer könnte dieses Tag ohne Genehmigung hinzufügen.

## Hinzufügen von Tags

Wenn Sie über die Site-spezifische Rolle "Explorer" oder "Creator" verfügen, können Sie allen Elementen, für die Sie eine Zugriffsberechtigung haben, Tags hinzufügen. Sie müssen nicht der Eigentümer eines Elements sein, um es zu markieren. (Informationen zum Hinzufügen eines Tags zu einer Spalte finden Sie unter [Verwenden von Tags](#column-tag)).

1. Öffnen Sie eine Liste von Elementen.
2. Wählen Sie mindestens ein Element aus, das Sie mit einem Tag versehen möchten, und wählen Sie dann Aktionen > Tag aus.
    
    ![Menü „Aktionen“](/tableau/current/de-de/pro/desktop/de-de/Img/tags_datasource.png)
3. Geben Sie in das Textfeld ein oder mehrere Tags ein und klicken Sie auf Tags speichern.
    
    ![Tag-Liste](/tableau/current/de-de/pro/desktop/de-de/Img/tags_addedit.png)

## Löschen von Tags

Sie können Tags, die Sie hinzugefügt haben, auch wieder löschen.

1. Klicken Sie auf das Menü „Aktionen“ (...) für ein Element und wählen Sie dann Tag.
    
    ![Miniaturbild des Menüs "Aktionen"](/tableau/current/de-de/pro/desktop/de-de/Img/tags_1a.png)
2. Klicken Sie neben dem zu löschenden Tag auf "**x**" und klicken Sie dann auf Tags speichern.
    
    ![X zum Entfernen eines Tags](/tableau/current/de-de/pro/desktop/de-de/Img/tags_1e.png)

## Andere Stellen, an denen Tag-Informationen angezeigt werden

Von Ihnen hinzugefügte Tags sind für andere über die automatische Vervollständigung sichtbar, wenn Benutzer ihre eigenen Tags hinzufügen.

Zusätzlich zum Anzeigen von Tag-Informationen im Produkt ([Anzeigen der Tags für ein Element](#see-tags)) können Sie auch Tag-Informationen mithilfe der REST-API oder der Metadaten-API anzeigen, um verzweigungsbezogene Aufgaben abzufragen. Weitere Informationen zu diesen APIs finden Sie unter [Tableau Metadaten-API](https://help.tableau.com/current/api/metadata_api/de-de/index.html) und Tableau REST API – [Metadatenmethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_metadata.htm).

### Nichtübereinstimmung der Anzahl von Tag-Elementen

Wenn Sie Tags durchsuchen, stellt die für ein Tag angezeigte Elementanzahl die Elemente dar, die Sie anzeigen dürfen. Je nach Konfiguration Ihrer Site kann bei der Anzeige der Verzweigungsdaten die Elementanzahl, die für ein Tag angezeigt wird, unabhängig von Ihren Berechtigungen zur Anzeige der Elemente der Gesamtzahl von Elementen entsprechen. Alle vertraulichen Informationen zu Elementen, die Sie nicht anzeigen dürfen, werden jedoch verschleiert. Informationen zu vertraulichen Verzweigungsdaten finden Sie unter "Zugreifen auf Verzweigungsinformationen" in [Tableau Server](https://help.tableau.com/current/server/de-de/dm_perms_assets.htm#access-lineage-information) oder in der [Tableau Cloud-Hilfe](https://help.tableau.com/current/online/de-de/dm_perms_assets.htm#access-lineage-information).