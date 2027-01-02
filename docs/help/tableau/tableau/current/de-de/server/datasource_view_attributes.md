---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97c9bb9af943f85f7564b1e5d02f298a62a5e832166ee3c5585664a0927177f4
title: Anzeigen von Datenquellenattributen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/datasource_view_attributes.md
canonical_url: https://help.tableau.com/current/server/de-de/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9a70cec6f8fe7e7f80ffa1e26bd926faaa291fa312750a15a86e3bf712475b7
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[Zum Hauptinhalt springen](#main-content)

# Anzeigen von Datenquellenattributen

Die Ansicht im Bereich Inhalt der Webdokument-Erstellungsumgebung von Tableau Server kann nach Datenquellen oder nach Verbindungen und deren Attributen gefiltert werden.

## Anzeigen von Datenquellen anhand des Namens

Für einen Filter nach Datenquellennamen wählen Sie unter Untersuchen die Option Datenquellen aus.

![](/tableau/current/de-de/server/de-de/Img/ds_connect1.png)

Folgende Attribute befinden sich in der Namensliste der Datenquelle:

- **Typ**: Das Symbol neben dem Datenquellennamen gibt an, ob die Datenquelle als Live-Verbindung (![](/tableau/current/de-de/server/de-de/Img/datasource_icon_published.png)), als Extraktverbindung (![](/tableau/current/de-de/server/de-de/Img/datasource_icon_extract.png)) oder in eine Arbeitsmappe eingebettet (![](/tableau/current/de-de/server/de-de/Img/datasource_icon_embedded.png)) veröffentlicht ist.
    
    - Wählen Sie den Namen der veröffentlichten Datenquelle, um ihre Datenquellenseite zu öffnen, mit Registerkarten für die Anzeige von Verbindungen und Arbeitsmappen, mit denen eine Verbindung hergestellt wird.
    - Wählen Sie den Namen einer eingebetteten Datenquelle, um die damit verbundene Arbeitsmappe zu öffnen, sowie die Registerkarten zum Anzeigen anderer Daten, mit denen eine Verbindung hergestellt wird.
- Verbindung herstellen mit: Gibt den Namen des Datenbankservers oder der Datendatei an. Dies könnte eine Datenbank außerhalb von Tableau Server, ein Extrakt oder eine veröffentlichte Datenquelle sein.
- Live- oder letztes Extrakt – Anhand dieser Spalte erfahren Sie, ob die Verbindung zu den Daten live ist oder, sofern es sich um eine Verbindung zu einem Extrakt handelt, wann der Extrakt das letzte Mal aktualisiert wurde.

## Anzeigen einer Verbindungsliste

Um anhand des Verbindungstyps zu filtern, wählen Sie in der Liste Ansicht die Option Verbindungen.

![Dropdown-Menü "Anzeigen als" mit Optionen zum Anzeigen als Datenquellen oder Verbindungen.](/tableau/current/de-de/server/de-de/Img/ds_connect2.png)

Verbindungsattribute enthalten Folgendes:

- Verbindung herstellen mit: Gibt den Namen des Datenbankservers oder der Datendatei an. Dies könnte eine Datenbank außerhalb von Tableau Server, ein Extrakt oder eine veröffentlichte Datenquelle sein.
- Verbindungstyp: Zeigt den Datentyp an. **Tableau Server** gibt an, dass sich die Verbindung auf eine Datenquelle bezieht, die auf der Site veröffentlicht ist. Tableau-Daten-Engine bedeutet, dass die Datenquelle über ein Extrakt verfügt, das auf dem Tableau-Datenserver gespeichert ist.