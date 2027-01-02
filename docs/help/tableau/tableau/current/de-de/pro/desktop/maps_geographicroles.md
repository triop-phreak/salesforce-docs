---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f6c223c0490dc0c1f36ee24ba5056442bada009cb8a4839ed4f216bcfe8bd0c
title: Formatieren geografischer Felder in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 830d4d01bcd27b09dafb224e060ef9fbcf376b8fa56045b5851bd62076ac680b
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Zuweisen geografischer Rollen

In diesem Artikel wird beschrieben, wie Sie einem Feld in Tableau eine geografische Rolle zuweisen, sodass Sie es zum Erstellen einer Kartenansicht verwenden können.

Eine _geografische Rolle_ ordnet jedem Wert eines Felds einen Breitengrad und einen Längengrad zu. Wenn Sie einem Feld eine geografische Rolle zuweisen, weist Tableau jedem Standort innerhalb der Daten auf Grundlage von bereits im Tableau-Kartenserver integrierten Daten einen Breitengrad und einen Längengrad zu.

## Zuweisung einer geografischen Rolle zu einem Feld

Die Zuweisung einer geografischen Rolle aufgrund des Typs eines Standorts (z. B. Bundesland oder Postleitzahl) sorgt dafür, dass Ihre Daten in Ihrer Kartenansicht richtig eingezeichnet werden. So können Sie beispielsweise einem Feld, das eine Liste von Stadtnamen enthält, die geografische Rolle „Stadt" zuweisen.

Wenn einem Feld eine geografische Rolle zugewiesen ist, erstellt Tableau eine Kartenansicht, sobald Sie das Feld in den Bereich **Detail** der Karte **Markierungen** ziehen. Mit anderen Worten: Tableau _geocodiert_ die Daten in diesem Feld.

**So weisen Sie einem Feld eine geografische Rolle zu:**

- Klicken Sie im Bereich "Daten" auf das Datentyp-Symbol neben dem Feld, wählen Sie Geografische Rolle und dann die geografische Rolle aus, die dem Feld zugewiesen werden soll.

![Menü „Geografische Rollen“ zur Auswahl des geografischen Rollentyps.](/tableau/current/de-de/pro/desktop/de-de/Img/georoles1.png)

Wenn Sie einem Feld eine geografische Rolle zuweisen, fügt Tableau dem Bereich für Kennzahlen des Datenbereichs zwei Felder hinzu: Breitengrad (generiert) und Längengrad (generiert).

Diese Felder enthalten Breiten- und Längengrade, ihnen werden die geografischen Rollen "Breitengrad" und "Längengrad" zugewiesen. Wenn Sie auf eines dieser Felder doppelklicken, werden sie von Tableau den Containern "Spalten" und "Zeilen" hinzugefügt, und es wird mithilfe der Tableau-Hintergrundkarte eine Kartenansicht erstellt.  
![Von Tableau generierte Breiten- und Längengradmaße.](/tableau/current/de-de/pro/desktop/de-de/Img/georoles2.png)

## Typen von geografischen Rollen in Tableau

In der folgenden Tabelle werden die in Tableau verfügbaren geografischen Rollen beschrieben. Zahlreiche Rollen gelten international, einige jedoch nur in den USA.

Basierend auf dem Typ der enthaltenen geografischen Daten können Sie Feldern geografische Rollen zuweisen. So können Sie beispielsweise einem Feld, das Codes der International Air Transport Association (IATA) enthält, die geografische Rolle "Flughafen" zuweisen.

Wenn Ihre Daten zu keiner dieser Rollen passen, müssen Sie möglicherweise eine benutzerdefinierte Geocodierung importieren, um die Daten auf einer Karte zu plotten. Weitere Informationen finden Sie unter [Geokodieren von Orten, die Tableau nicht erkennt, und Darstellen dieser Standorte auf einer Karte.](https://help.tableau.com/current/pro/desktop/de-de/custom_geocoding.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Geografische Rolle</b></td><td class="BodyD-Column1-Body1"><b>Feldinhalt</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Flughafen</td><td class="BodyD-Column1-Body2">Flughafencodes der International Air Transport Association (IATA) oder der Internationalen Zivilluftfahrtorganisation (ICAO)</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Ortskennzahl (USA)</td><td class="BodyD-Column1-Body1">Telefonische Ortskennzahl in den USA, nur Ziffern.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA (USA)</td><td class="BodyD-Column1-Body2">Core Based Statistical Areas in den USA (CBSA), einschließlich Metropolitan Statistical Areas (MSA), entsprechend der Definition des U.S. Office of Management and Budget. CBSA/MSA-Codes und Namen werden erkannt.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Stadt</td><td class="BodyD-Column1-Body1">Städte weltweit mit mehr als 15.000 Einwohnern. Die Namen werden auf Englisch (Großbritannien oder USA), Französisch, Deutsch, Spanisch, Brasilianischem Portugiesisch, Japanisch, Koreanisch und Chinesisch (vereinfacht und traditionell) angegeben.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Kongressbezirk (USA)</td><td class="BodyD-Column1-Body2">Congressional Districts in den USA.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Land/Region</td><td class="BodyD-Column1-Body1">Länder, Regionen und Territorien weltweit. Die Namen sind auf Englisch (Vereinigtes Königreich oder USA), Französisch (Kanada und Frankreich), Deutsch, Spanisch, Brasilianisch-Portugiesisch, Japanisch, Koreanisch und Chinesisch (vereinfacht und traditionell), Schwedisch und Thai. Tableau erkennt außerdem FIPS 10, ISO 3166-1 Alpha 2 und ISO 3166-1 Alpha 3. Die Namen werden auf unterschiedliche Weise angegeben (lang, kurz und in verschiedenen Abkürzungen).</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Kreis</td><td class="BodyD-Column1-Body2">Verwaltungseinheiten der zweiten Ebene für ausgewählte Länder. Beispielsweise Counties in den USA, Départements in Frankreich, Kreise in Deutschland usw.<br><br><b>Hinweis:</b> Die Definitionen für die Verwaltungseinheiten der zweiten Ebene sind von Land zu Land unterschiedlich. In Tableau werden alle Verwaltungseinheiten der zweiten Ebene mit der geografischen Rolle "Landkreis" (County) geocodiert. Weitere Informationen finden Sie im Abschnitt <a href="https://help.tableau.com/current/pro/desktop/de-de/maps_data.htm#Counties" class="xref">Von Tableau unterstützte Standortdaten zum Erstellen von Kartenansichten</a>.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">NUTS Europa</td><td class="BodyD-Column1-Body1">NUTS-Codes (Nomenclature of Territorial Units for Statistics) der Ebenen 1–3. Codes und Namen, einschließlich Synonymen, werden unterstützt.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Breitengrad</td><td class="BodyD-Column1-Body2">Breitengrad in Dezimalgraden. Nur für numerische Felder verfügbar.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Längengrad</td><td class="BodyD-Column1-Body1">Längengrad in Dezimalgraden. Nur für numerische Felder verfügbar.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Bundesland/Kanton</td><td class="BodyD-Column1-Body2">Bundesländer/Kantone, Provinzen und andere Verwaltungseinheiten der höchsten Ebene weltweit. Die Namen werden auf Englisch (Großbritannien oder USA), Französisch, Deutsch, Spanisch, Brasilianischem Portugiesisch, Japanisch, Koreanisch und Chinesisch (vereinfacht und traditionell) angegeben. <b>Hinweis:</b> Einige Namen sind unter Umständen nur in der vor Ort verwendeten Namensform verfügbar.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Postleitzahl</td><td class="BodyA-Column1-Body1">Postleitzahlen für ausgewählte Länder Beispiel: fünfstellige Postleitzahlen in den USA, vierstellige Postleitzahlen in Australien, fünfstellige Postleitzahlen in Deutschland usw. Weitere Information finden Sie im Abschnitt <a href="https://help.tableau.com/current/pro/desktop/de-de/maps_data.htm#ZIP" target="_blank" class="xref">Von Tableau unterstützte Standortdaten zum Erstellen von Kartenansichten</a>.</td></tr></tbody></table>

## Siehe auch:

[Von Tableau unterstützte Standortdaten zum Erstellen von Kartenansichten](https://help.tableau.com/current/pro/desktop/de-de/maps_data.htm)

[Geokodieren von Orten, die Tableau nicht erkennt, und Darstellen dieser Standorte auf einer Karte.](https://help.tableau.com/current/pro/desktop/de-de/custom_geocoding.htm)

[Verschmelzen von geografischen Daten](https://help.tableau.com/current/pro/desktop/de-de/maps_customgeocode_ex_datablend.htm)

[Erstellen von Tableau-Karten aus räumlichen Dateien](https://help.tableau.com/current/pro/desktop/de-de/maps_shapefiles.htm)

[Unbekannte oder mehrdeutige Orte bearbeiten](https://help.tableau.com/current/pro/desktop/de-de/maps_editlocation.htm)