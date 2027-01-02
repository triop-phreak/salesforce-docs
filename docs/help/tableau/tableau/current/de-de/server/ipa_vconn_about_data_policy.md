---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9cdd451b1186721436b72f526fe3a9642f3f30214db16aa7e70ef00c5add3c9
title: Über Datenrichtlinien
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/server/de-de/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d75d3a762c25977a4cc0d93d92f59fc9cb8e35fc9b35e409e4e2418c90184d68
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Datenrichtlinien

Verwenden Sie eine Datenrichtlinie, wenn Sie Sicherheit auf Zeilenebene auf eine oder mehrere Tabellen in der Verbindung anwenden möchten. Datenrichtlinien gelten sowohl für Direkt- als auch für Extraktverbindungen.

Eine Datenrichtlinie besteht aus drei Hauptkomponenten:

![Ein Beispiel für die drei Komponenten einer Datenrichtlinie](/tableau/current/de-de/server/de-de/Img/ipa_vconns_policy_components.png)

1. Die entsprechenden Tabellen werden Richtlinientabellen genannt. Dies sind die Tabellen, die gefiltert werden.
2. Die zugeordneten Spalten, die die Beziehungen zwischen Tabellen (z. B. zwischen Berechtigungs- und Faktentabellen) sowie zwischen Tabellenspalten und Richtlinienspalten definieren. Eine Richtlinienspalte ist die Spalte, die zum Filtern von Daten verwendet wird.
3. Die Richtlinienbedingung, bei der es sich um einen Ausdruck handelt, der für jede Zeile zur Abfragezeit ausgewertet wird. Bei TRUE wird die Zeile in der Abfrage angezeigt.

Um zu beginnen, klicken Sie auf ![die Schaltfläche "Neue Richtlinie erstellen"](/tableau/current/de-de/server/de-de/Img/ipa_Create_New_Policy_btn.png).

[Gesamtes Thema lesen](https://help.tableau.com/current/server/de-de/dm_vconn_create_rlspolicy.htm)

## Zugehörige Aufgaben

[Über den Editor für virtuelle Verbindungen](https://help.tableau.com/current/server/de-de/ipa_vconn_about_editor.htm)

[Hinzufügen von Tabellen zu der Verbindung](https://help.tableau.com/current/server/de-de/ipa_vconn_add_tables.htm)

[Erstellen und Testen von Datenrichtlinien](https://help.tableau.com/current/server/de-de/ipa_vconn_create_data_policy.htm)

Sie finden nicht, was Sie suchen?

Sehen Sie sich online die [gesamte Tableau-Hilfe](https://www.tableau.com/de-de/support/help) an.