---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aafffe7a25c533a8075ec020590208a9edaa78fdea27bdbbfc7fbaebfe827845
title: Erstellen von Filtern vom Typ "Relatives Datum"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36b2670d0af37cdf40a1008bbc27c9b8a71e8622b9b29245c3bb6ebf115a2048
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Filtern vom Typ "Relatives Datum"

Filter vom Typ "Relatives Datum" werden dynamisch aktualisiert, um einen Zeitraum relativ zum Öffnen der Ansicht anzuzeigen, z. B. die aktuelle Woche, das derzeit aktuelle Jahr oder die letzten 10 Tage. Filter vom Typ "Relatives Datum" erleichtern das Erstellen von Ansichten, die immer die neuesten Daten anzeigen.

### Schritt 1: Ziehen eines Datumsfelds in den Container "Filter"

Ziehen Sie ein Datumsfeld aus dem Bereich Daten in den Container "Filter". Wählen Sie im Dialogfeld „Feld filtern“ die Option Relatives Datum und dann Weiter aus.

![Dialogfeld „Feld filtern“ mit Optionen zum Filtern nach relativem Datum oder Datumsbereich.](/tableau/current/de-de/public/desktop/de-de/Img/qs_relative_dates1.png)

### Schritt 2: Auswählen einer Zeiteinheit

Wählen Sie im Dialogfeld „Filter“ die Option Relatives Datum und dann die Zeiteinheit für den Filter aus. Wenn Sie z. B. nur die letzten drei Wochen anzeigen möchten, wählen Sie als Zeiteinheit Wochen aus.

![Ein Dialogfeld mit Optionen zum Filtern von Daten. Sie können nach bestimmten Daten oder relativen Daten filtern, beispielsweise „diese Woche“, „letzte Woche“ oder „nächste Woche“.](/tableau/current/de-de/public/desktop/de-de/Img/qs_relative_dates2.png)

### Schritt 3: Festlegen des Datumsbereichs

Verwenden Sie die Optionen im unteren Bereich des Dialogfelds "Filter" zum Festlegen, welcher Datumsbereich in die Ansicht eingeschlossen werden soll. Beispiel: Wählen Sie zur Anzeige der letzten drei Wochen die Option Letzte aus und geben Sie dann die Zahl 3 ein.

![Ein Dropdown-Menü mit Optionen zum Filtern nach relativen Daten, einschließlich der vorherigen, kommenden oder aktuellen Woche.](/tableau/current/de-de/public/desktop/de-de/Img/qs_relative_dates3.png)

Der von Ihnen ausgewählte Zeitbereich wird oben rechts im Dialogfeld "Filter" angezeigt.

![Eine Visualisierung, gefiltert nach relativen Daten vom 26. April 2015 bis 2. Mai 2015.](/tableau/current/de-de/public/desktop/de-de/Img/qs_relative_dates4.png)

**Hinweis:** Datumsbereiche vom Typ „Letzte“ umfassen die komplette aktuelle Zeiteinheit, auch wenn manche Zeitpunkte noch nicht eingetreten sind. Wenn Sie beispielsweise den letzten Monat auswählen und das aktuelle Datum der 7. Januar ist, zeigt Tableau alle Daten vom 1. bis 31. Januar an.

### Schritt 4: Überwachen der Ansichtsaktualisierung

Die Ansicht wird nun aktualisiert, um immer den von Ihnen ausgewählten relativen Datumsbereich anzuzeigen.

![Ein Liniendiagramm, das die Gewinnentwicklung über das Bestelldatum hinweg anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/qs_relative_dates5.png)

Nach der Erstellung können Sie Filter vom Typ "Relatives Datum" in der Ansicht als Karten anzeigen. Siehe [Anzeigen von interaktiven Filtern in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/filtering.htm#ShowFilter). Um den festgelegten Datumsbereich zu bestätigen, können Benutzer das Menü auf der Schnellfilterkarte auswählen:

![Eine Visualisierung, gefiltert nach relativen Daten vom 1. Januar 2018 bis 31. Dezember 2020.](/tableau/current/de-de/public/desktop/de-de/Img/qs_relative_dates6.png)