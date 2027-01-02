---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 952130e00ff7ff51189151124ece9cd025821050686577fb32e45e77094d3e7d
title: Benutzerdefinierte Datumsangaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a22103752be038a4e89fcffd4b4a25fd3972cd64af56e8201d2a740078fdd8b
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Benutzerdefinierte Datumsangaben

Benutzerdefinierte Datumsangaben sind nützlich, wenn Sie ein Datum immer auf einer bestimmten Ebene verwenden oder wenn Sie Berechnungen erstellen möchten, die auf einem zusammengefassten oder abgekürztem Datum beruhen.

Sie können ein benutzerdefiniertes Datum im Bereich Daten erstellen oder eine Berechnung mit der Funktion `DATEPART` oder `DATETRUNC` schreiben.

1. Klicken Sie mit der rechten Maustaste (bzw. auf einem Mac mit gedrückter Control-Taste) auf ein Datumsfeld im Bereich Daten und wählen Sie Erstellen > Benutzerdefiniertes Datum erstellen aus.
2. Wählen Sie in der Liste Details die gewünschte Ebene aus.
3. Geben Sie an, ob das benutzerdefinierte Datum diskret (Datumsteile) oder fortlaufend (Datumswerte) sein soll.
    
    ![Schnittstelle zum Erstellen eines benutzerdefinierten Datumsfilters mit Optionen zur Detaillierung nach Quartalen.](/tableau/current/de-de/public/desktop/de-de/Img/customdate1.png)
4. Optional: Geben Sie einen eigenen Namen für das Feld ein.
5. Wenn Sie fertig sind, klicken Sie auf OK.

Benutzerdefinierte Datumsangaben, die auf diese Weise erstellt wurden, werden als neue Felder im Bereich Daten angezeigt.

## Beispiel - Spaltenkopfzeile als Monat, Tag, Jahr formatieren

In diesem Beispiel wird die Datenquelle "Beispiel – Superstore" verwendet.

1. Ziehen Sie Order Date auf den Container Spalten.
2. Ziehen Sie Sales (Umsatz) auf den Container Zeilen.
3. Klicken Sie mit der rechten Maustaste auf \[Bestelldatum\] im Spalten\-Container, und wählen Sie Mehr > Benutzerdefiniert aus.
4. Wählen Sie im Dialogfeld "Benutzerdefiniertes Datum" in der Dropdown-Liste Details die Option Monat/Tag/Jahr aus.

Die Spaltenkopfzeilen in der Ansicht haben nun das richtige Format:

![Ein Liniendiagramm der Verkaufstrends vom 4. Januar 2011 bis 2. Februar 2011.](/tableau/current/de-de/public/desktop/de-de/Img/month_day_year.png)