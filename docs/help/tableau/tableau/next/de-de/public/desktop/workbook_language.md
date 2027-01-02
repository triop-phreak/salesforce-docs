---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6627c643fb5a065b7012e1c89f4cd3e6d195ccadb8c73f8231b98e441a16d8d0
title: Sprache und Gebietsschema
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/de-de/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e18464933deb91a76b92868207fa27916d2c33674201959b90659fab12901be3
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Sprache und Gebietsschema

Zum Konfigurieren der Datums- und Zahlenformate klicken Sie auf Datei > Gebietsschema der Arbeitsmappe.Die Standardeinstellung für das Gebietsschema ist Automatisch. Das heißt, dass das Gebietsschema beim Öffnen der Arbeitsmappe angepasst wird.Dies kann nützlich sein, wenn Sie eine Arbeitsmappe bearbeiten, die in vielen verschiedenen Sprachen angezeigt werden soll und Sie sicherstellen möchten, dass die Datumsangaben und Zahlen entsprechend aktualisiert werden.Wenn Sie ein bestimmtes Gebietsschema auswählen, wird die Arbeitsmappe unabhängig davon, wer sie öffnet, nicht geändert.

Tableau nimmt folgende Prüfung vor, um das Gebietsschema der Arbeitsmappe festzustellen:

1. Gebietsschema der Arbeitsmappe (explizite Einstellung)
2. Windows-Gebietsschema oder Mac-Sprache
3. Tableau-Sprache

Wenn keine der beiden Optionen festgelegt ist, wird das Gebietsschema der Arbeitsmappe standardmäßig auf "Englisch" eingestellt.

## Wochentagsortierung

Sie sollten das Gebietsschema Ihrer Arbeitsmappe festlegen, damit Tableau die Wochentage in der korrekten chronologischen Reihenfolge sortieren kann.Andernfalls sortiert Tableau die Namen der Tage in alphabetischer Reihenfolge.Wenn Gebietsschemas passend eingestellt sind, können Sie die Wochentage manuell sortieren.Informationen finden Sie im Thema über das [Sortieren von Daten in einer Visualisierung](https://help.tableau.com/v0.0/public/desktop/de-de/sortgroup_sorting_computed_howto.htm).