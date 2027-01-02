---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09431577c91e42eb92a908284645b906be756c35b6bbfe29029685b2bb0e1547
title: Über Datenmanagement
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5eb97fa023ec547f6b08e0380c50ce5703d5bb22da0db7a257f2ed7df1082a26
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Datenmanagement

**Wichtig:** Ab dem 16. September 2024 ist das Datenmanagement nicht mehr als unabhängige Add-on-Option verfügbar. Datenmanagement-Funktionen sind nur verfügbar, wenn Sie Datenmanagement zuvor erworben haben oder wenn Sie bestimmte Lizenzeditionen erwerben: Tableau Enterprise, Tableau Cloud+, Tableau+ Bundle (für Tableau Cloud verfügbar), oder Tableau Enterprise oder Tableau Server+ (für Tableau Server verfügbar).

Datenmanagement eine Sammlung von Features und Funktionen, die Kunden bei der Verwaltung von Tableau-Inhalten und -Assets in ihrer Tableau Server- oder Tableau Cloud-Umgebung unterstützen.

Ab Tableau Server 2019.1 und Tableau Cloud 2019.3 ist Tableau Prep Conductor verfügbar, um Schemas zu planen und zu überwachen.

Ab Tableau 2019.3 ist Tableau Catalog in Datenmanagement enthalten und stellt Ihnen im eine Vielzahl von zusätzlichen Features im Bereich Datenmanagement zur Verfügung.Sie können Tableau Catalog verwenden, um Daten aufzufinden, Datenbestände zu kuratieren, die Datenqualität zu kommunizieren, Folgeanalysen durchzuführen und die Verzweigung der in Tableau-Inhalten verwendeten Daten zu verfolgen.

Ab Tableau 2021.4 verfügt Datenmanagement über weitere Governance- und Sicherheitsfeatures: virtuelle Verbindungen und Datenrichtlinien.Mit dem Editor für virtuelle Verbindungen können Sie Folgendes erstellen:

- Virtuelle Verbindungen, die einen gemeinsam nutzbaren zentralen Zugangspunkt zu Daten bieten.
- Datenrichtlinien zur Anwendung von Sicherheit auf Zeilenebene auf der Verbindungsebene.

## Features von Datenmanagement

In der folgenden Tabelle sind die Funktionen für Datenmanagement aufgeführt, einschließlich Tableau Catalog, Tableau Prep Conductor, virtueller Verbindungen und Datenrichtlinien.

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>Funktion</strong></th><th colspan="2">Beschreibung</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/de-de/dm_perms_assets.htm#perms" class="xref">Berechtigungen für Metadaten</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> ermöglicht es Ihnen, durch das Festlegen von Berechtigungen zu steuern, wer externe Assets anzeigen und verwalten darf und welche Metadaten durch Verzweigung angezeigt werden.</td></tr><tr><td>Erweiterte Verbindungserfahrung – Data Discovery</td><td colspan="2">Unabhängig davon, ob Sie Dokumente in der Webversion oder in <a href="https://help.tableau.com/current/pro/desktop/de-de/examples_tableauserver.htm" target="_blank">Tableau Desktop</a> erstellen, können Sie jetzt nach den konkreten Datenbanken und Tabellen suchen, die von veröffentlichten Datenquellen und Arbeitsmappen in Ihrer <a href="https://help.tableau.com/current/server/de-de/creator_connect.htm" target="_blank">Tableau Server</a>- oder <a href="https://help.tableau.com/current/online/de-de/creator_connect.htm" target="_blank">Tableau Cloud</a>-Site verwendet werden, und Verbindungen zu diesen Assets herstellen.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/de-de/search.htm">Erweiterte Suche</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> erweitert die Suche um Ergebnisse, die auf Spalten, Datenbanken und Tabellen basieren.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/de-de/tags.htm" target="_blank">Markieren von externen Assets</a></td><td colspan="2">Sie können Elemente in Tableau Server und Tableau Cloud mit Tags kategorisieren, um Benutzern zu helfen, externe Assets (Datenbanken, Dateien, Tabellen und Spalten) zu filtern.</td></tr><tr><td><a href="https://help.tableau.com/current/server/de-de/datasource_certified.htm" target="_blank">Zertifizierung von Datenbanken und Tabellen</a></td><td colspan="2">Helfen Sie Benutzern, vertrauenswürdige Daten zu finden, die den festgelegten Standards entsprechen, indem Sie Datenbanken und Tabellen zertifizieren.</td></tr><tr><td><a href="https://help.tableau.com/current/server/de-de/dm_dqw.htm">Festlegen von Datenqualitätswarnungen</a></td><td colspan="2">Sie können Warnungen festlegen, um die Benutzer auf Probleme mit der Datenqualität hinzuweisen, beispielsweise veraltete oder nicht mehr unterstützte Daten.</td></tr><tr><td><a href="https://help.tableau.com/current/server/de-de/dm_lineage.htm" target="_blank">Datenverlauf und Auswirkungsanalyse</a></td><td colspan="2">Das Verzweigung-Tool verfolgt die Quelle Ihrer Daten.Damit können Sie die Auswirkungen von Änderungen an Ihren Daten analysieren, feststellen, welche Benutzer betroffen sein könnten, und die Besitzer einer Arbeitsmappe, einer Datenquelle oder eines Schemas oder Kontakte für eine Datenbank oder Tabelle über datenbezogene Aktualisierungen <a href="https://help.tableau.com/current/server/de-de/dm_lineage.htm#email" target="_blank">per E-Mail</a> informieren.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/de-de/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">Datendetails</a></td><td colspan="2">Ermöglichen Sie Benutzern, eine veröffentlichte Visualisierung besser zu verstehen, indem Sie Informationen zu den verwendeten Daten anzeigen.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm#add-or-edit-descriptions">Hinzufügen von Beschreibungen zu Assets</a></td><td colspan="2">Helfen Sie Benutzern, die gesuchten Daten zu finden, indem Sie Datenbanken, Tabellen und Spalten Beschreibungen hinzufügen.</td></tr><tr><td rowspan="3">Entwicklerressourcen</td><td><a href="https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_metadata.htm" target="_blank">Metadaten-Methoden der Tableau-REST&nbsp;API</a></td><td>Sie können programmgesteuert externe Ressourcen hinzufügen, aktualisieren und entfernen und Sie können Metadaten zu Tableau-Inhalten und externen Assets wie Beschreibungen hinzufügen.</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/de-de/index.html" target="_blank">Tableau Metadaten-API</a></td><td><p>Fragen Sie Metadaten von den in Tableau Server oder Tableau Cloud veröffentlichten Inhalten programmgesteuert ab.Mit den <a href="https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_metadata.htm" target="_blank">Metadatenmethoden</a> in der Tableau Server REST API können Sie bestimmte Metadaten programmgesteuert aktualisieren.</p><p>(Hinweis: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> erfordert <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>, um auf die Metadaten-API zuzugreifen, aber <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> nicht.Diese Anforderung gilt seit Tableau Cloud Oktober&nbsp;2026.Wenn Sie die Metadaten-API zu diesem Zeitpunkt ohne <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span> verwendet haben, können Sie dies bis Juni&nbsp;2027 weiterhin tun.)</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>Untersuchen und testen Sie Abfragen anhand des Metadaten-API-Schemas mithilfe eines interaktiven Tools namens GraphiQL, das im Browser integriert ist.</p><p>(Hinweis: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> erfordert <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>, um auf GraphiQL zuzugreifen, aber <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> nicht.Diese Anforderung gilt seit Tableau Cloud Oktober&nbsp;2026.Wenn Sie die Metadaten-API zu diesem Zeitpunkt ohne <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span> verwendet haben, können Sie dies bis Juni&nbsp;2027 weiterhin tun.)</p></td></tr></tbody></table>

### Tableau Prep Conductor

| Funktion | Beschreibung |
| --- | --- |
| Planen Sie Flow-Aufgaben im [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_conductor_online_schedule_flow_task.htm) oder [Tableau-Server](https://help.tableau.com/current/server/de-de/prep_conductor_schedule_flow_task.htm) helfen. | Sie können geplante Schemaaufgaben erstellen, um ein Schema zu einer bestimmten Zeit oder auf einer wiederkehrenden Basis auszuführen. |
| [Überwachen des Schemazustands und der Schemaleistung](https://help.tableau.com/current/server-linux/de-de/prep_conductor_monitor_flow.htm) | Richten Sie E-Mail-Benachrichtigungen auf Site- oder Serverebene ein, wenn Schemas fehlschlagen, zeigen Sie ausgesetzte Schemaaufgaben an, und setzen Sie sie fort, und zeigen Sie Fehler und Warnungen an. |
| [Verwaltungsansichten für Schemata](https://help.tableau.com/current/server-linux/de-de/prep_conductor_admin_views.htm) | Verwenden Sie die Verwaltungsansichten, um die schemabezogenen Aktivitäten, den Leistungsverlauf und den auf Server- oder Site-Ebene verwendeten Festplattenplatz zu überwachen. |
| Tableau REST API - [Flow Methods](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_flow.htm) | Planen Sie Schemas programmgesteuert. |

### Virtuelle Verbindungen und Datenrichtlinien

| Funktion | Beschreibung |
| --- | --- |
| [Erstellen einer virtuellen Verbindung](https://help.tableau.com/current/server-linux/de-de/dm_vconn_create_conn.htm) | Ein Tableau-Inhaltstyp, mit dem Sie eine gemeinsam nutzbare, wiederverwendbare Verbindung zu kuratierten Daten erstellen können. |
| [Erstellen einer Datenrichtlinie für Sicherheit auf Zeilenebene](https://help.tableau.com/current/server-linux/de-de/dm_vconn_create_rlspolicy.htm) | Verwenden Sie den Editor für virtuelle Verbindungen, um Datenrichtlinien mit Richtlinienbedingungen zu erstellen, die Sicherheit auf Zeilenebene auf die Daten auf der Verbindungsebene anwenden. |
| [Testen von Sicherheit auf Zeilenebene mit Vorschau als Benutzer](https://help.tableau.com/current/server-linux/de-de/dm_vconn_test_preview.htm) | Testen Sie die Datenrichtlinie mit der Vorschau als Benutzer, um sicherzustellen, dass die Benutzer nur ihre Daten sehen können. |
| [Planen von Extraktaktualisierungen für eine virtuelle Verbindung](https://help.tableau.com/current/server-linux/de-de/dm_vconn_extract.htm) | Erstellen Sie einen Zeitplan für die Extraktaktualisierung für die Tabellen in Ihrer Verbindung, um sicherzustellen, dass die Daten für alle Inhalte, die diese virtuelle Verbindung verwenden, aktuell sind. |

## Andere Artikel in diesem Abschnitt