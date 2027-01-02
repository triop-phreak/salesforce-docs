---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0423d23335d3ee6cd7d76cf21148149aeda943e1a8f35fa6b49e230fe421bde
title: Anzeigen von Datenquellenattributen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9cf8a74792f98174fb8a56b86e7500caf27eb631d3e7ffeaa637383c04c0d3b
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[Zum Hauptinhalt springen](#main-content)

# Anzeigen von Datenquellenattributen

Die Ansicht im Bereich Inhalt der Webdokument-Erstellungsumgebung von Tableau Server kann nach Datenquellen oder nach Verbindungen und deren Attributen gefiltert werden.

## Anzeigen von Datenquellen anhand des Namens

Für einen Filter nach Datenquellennamen wählen Sie unter Untersuchen die Option Datenquellen aus.

![](/tableau/next/de-de/server-linux/de-de/Img/ds_connect1.png)

Folgende Attribute befinden sich in der Namensliste der Datenquelle:

- **Typ**: Das Symbol neben dem Datenquellennamen gibt an, ob die Datenquelle als Live-Verbindung (![](/tableau/next/de-de/server-linux/de-de/Img/datasource_icon_published.png)), als Extraktverbindung (![](/tableau/next/de-de/server-linux/de-de/Img/datasource_icon_extract.png)) oder in eine Arbeitsmappe eingebettet (![](/tableau/next/de-de/server-linux/de-de/Img/datasource_icon_embedded.png)) veröffentlicht ist.
    
    - Wählen Sie den Namen der veröffentlichten Datenquelle, um ihre Datenquellenseite zu öffnen, mit Registerkarten für die Anzeige von Verbindungen und Arbeitsmappen, mit denen eine Verbindung hergestellt wird.
    - Wählen Sie den Namen einer eingebetteten Datenquelle, um die damit verbundene Arbeitsmappe zu öffnen, sowie die Registerkarten zum Anzeigen anderer Daten, mit denen eine Verbindung hergestellt wird.
- Verbindung herstellen mit: Gibt den Namen des Datenbankservers oder der Datendatei an. Dies könnte eine Datenbank außerhalb von Tableau Server, ein Extrakt oder eine veröffentlichte Datenquelle sein.
- Live- oder letztes Extrakt – Anhand dieser Spalte erfahren Sie, ob die Verbindung zu den Daten live ist oder, sofern es sich um eine Verbindung zu einem Extrakt handelt, wann der Extrakt das letzte Mal aktualisiert wurde.

## Anzeigen einer Verbindungsliste

Um anhand des Verbindungstyps zu filtern, wählen Sie in der Liste Ansicht die Option Verbindungen.

![Dropdown-Menü "Anzeigen als" mit Optionen zum Anzeigen als Datenquellen oder Verbindungen.](/tableau/next/de-de/server-linux/de-de/Img/ds_connect2.png)

Verbindungsattribute enthalten Folgendes:

- Verbindung herstellen mit: Gibt den Namen des Datenbankservers oder der Datendatei an. Dies könnte eine Datenbank außerhalb von Tableau Server, ein Extrakt oder eine veröffentlichte Datenquelle sein.
- Verbindungstyp: Zeigt den Datentyp an. **Tableau Server** gibt an, dass sich die Verbindung auf eine Datenquelle bezieht, die auf der Site veröffentlicht ist. Tableau-Daten-Engine bedeutet, dass die Datenquelle über ein Extrakt verfügt, das auf dem Tableau-Datenserver gespeichert ist.