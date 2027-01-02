---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ab2d8803521eb0be8fccdc8ab3afc654220c2e345d9bc3a5f068843eb9c4cbe
title: Sprache und Gebietsschema
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40c9a97207c770fb987105b770b74992459b6dd29100c5abb23db04ffd9c8393
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Sprache und Gebietsschema

Tableau Desktop steht in mehreren Sprachen zur Verfügung.

Wenn Sie Tableau zum ersten Mal ausführen, stellt die Software das Gebietsschema Ihres Computers fest und verwendet die passende Sprache, sofern diese unterstützt wird.Wenn Sie eine nicht unterstützte Sprache verwenden, wird die Anwendung standardmäßig auf Englisch eingestellt.

## Festlegen einer Sprache

Sie können Tableau so konfigurieren, dass die Benutzeroberfläche (Menüs, Meldungen usw.) durch Auswahl von Hilfe > Sprache auswählen im oberen Menü angezeigt wird.Nachdem Sie diese Einstellung geändert haben, müssen Sie die Anwendung neu starten, damit die Änderungen wirksam werden.Sie müssen diese Einstellung nicht für jede Arbeitsmappe ändern.

![Hilfemenü zur Auswahl der Spracheinstellungen.](/tableau/next/de-de/pro/desktop/de-de/Img/desktop_help_language_menu.png)

## Festlegen eines Gebietsschemas

Zum Konfigurieren der Datums- und Zahlenformate klicken Sie auf Datei > Gebietsschema der Arbeitsmappe.Die Standardeinstellung für das Gebietsschema ist Automatisch. Das heißt, dass das Gebietsschema beim Öffnen der Arbeitsmappe angepasst wird.Dies kann nützlich sein, wenn Sie eine Arbeitsmappe bearbeiten, die in vielen verschiedenen Sprachen angezeigt werden soll und Sie sicherstellen möchten, dass die Datumsangaben und Zahlen entsprechend aktualisiert werden.Wenn Sie ein bestimmtes Gebietsschema auswählen, wird die Arbeitsmappe unabhängig davon, wer sie öffnet, nicht geändert.

Tableau nimmt folgende Prüfung vor, um das Gebietsschema der Arbeitsmappe festzustellen:

1. Gebietsschema der Arbeitsmappe (explizite Einstellung)
2. Windows-Gebietsschema oder Mac-Sprache
3. Tableau-Sprache

Wenn keine der beiden Optionen festgelegt ist, wird das Gebietsschema der Arbeitsmappe standardmäßig auf "Englisch" eingestellt.

## Wochentagsortierung

Sie sollten das Gebietsschema Ihrer Arbeitsmappe festlegen, damit Tableau die Wochentage in der korrekten chronologischen Reihenfolge sortieren kann.Andernfalls sortiert Tableau die Namen der Tage in alphabetischer Reihenfolge.Wenn Gebietsschemas passend eingestellt sind, können Sie die Wochentage manuell sortieren.Informationen finden Sie im Thema über das [Sortieren von Daten in einer Visualisierung](https://help.tableau.com/v0.0/pro/desktop/de-de/sortgroup_sorting_computed_howto.htm).