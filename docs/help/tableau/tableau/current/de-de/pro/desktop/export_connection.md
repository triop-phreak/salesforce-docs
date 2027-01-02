---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9975c9f74f27ae589b025467405eff4db06b4a92454ea95668b04eef443d1ed6
title: Speichern von Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/export_connection.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/export_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54cc6f245b0a7b500a1160273e06d471270736da2b898e6a7885df03c715c0ff
description: Save a data source to a .tds or .tdsx file to reuse or share locally.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Speichern von Datenquellen

Wenn Sie eine Datenverbindung erstellt haben, die Sie ggf. mit anderen Arbeitsmappen verwenden oder für Kollegen freigeben möchten, können Sie die Datenquelle in eine Datei exportieren (speichern). Sie können dies auch vornehmen, wenn Sie dem Bereich "Daten" verknüpfte Tabellen, standardmäßige Eigenschaften oder benutzerdefinierte Felder, beispielsweise Gruppen, Sets, berechnete Felder und zusammengefasste Felder, hinzugefügt haben.

**Hinweis:** In diesem Thema wird das Speichern einer Datenquelle beschrieben, die Sie lokal verwenden können, wenn Sie weder in Tableau Server noch Tableau Cloud veröffentlichen. Informationen zum Freigeben von Datenquellen auf einem Server finden Sie unter [Veröffentlichen von Datenquellen und Arbeitsmappen](https://help.tableau.com/current/pro/desktop/de-de/publish_overview.htm).

## Optionen für das Speichern einer lokalen Datenquelle

Sie können eine Datenquelle in einem der folgenden Formate speichern:

![Symbol "Verbindung exportieren".](/tableau/current/de-de/pro/desktop/de-de/Img/export_connection3.png)Datenquelle (.tds): Enthält nur die Informationen, die Sie benötigen, um eine Verbindung zur Datenquelle herzustellen. Dazu zählt Folgendes:

- Datenquellentyp
- Die auf der Datenquellenseite angegebenen Verbindungsinformationen, beispielsweise Datenbankserveradresse, Port, Speicherort der lokalen Dateien, Tabellen
- Gruppen, Sets, berechnete Felder, Partitionen
- Standardmäßige Feldeigenschaften, beispielsweise Zahlenformate, Aggregation und Sortierreihenfolge

Verwenden Sie dieses Format, wenn alle, die die Datenquelle verwenden, Zugriff auf die zugrunde liegende Datei oder Datenbank haben, die in den Verbindungsinformationen definiert ist. Die zugrunde liegende Datei ist beispielsweise eine CSV-Datei auf Ihrem Computer und Sie sind die einzige Person, die sie verwendet, oder die Daten werden in einer Cloud-Plattform gehostet und Ihre Kollegen verfügen allesamt über denselben Zugriff wie Sie.

![Symbol "Verbindung exportieren".](/tableau/current/de-de/pro/desktop/de-de/Img/export_connection4.png)Datenquellenpaket (.tdsx): Enthält alle Informationen in der Datenquellendatei (.tds) sowie eine Kopie von auf einer lokalen Datei basierenden Daten oder Extrakten.

Ein Datenquellenpaket ist eine einzelne ZIP-Datei. Verwenden Sie dieses Format, wenn Sie die Datenquelle für Personen freigeben möchten, die keinen Zugriff auf die zugrunde liegenden Daten haben, die in den Verbindungsinformationen definiert sind.

## Speichern einer Datenquelle

1. Öffnen Sie in Tableau Desktop die Arbeitsmappe, die die Verbindung zu den Daten aufweist, die Sie als eine Datei speichern möchten.
2. Klicken Sie oben im Bereich Daten mit der rechten Maustaste (Ctrl + Mausklick auf einem Mac) auf den Namen der Datenquelle und wählen Sie dann Zu gespeicherten Datenquellen hinzufügen aus.
3. Geben Sie einen Dateinamen ein, wählen Sie den Dateityp aus (.tds oder .tdsx) und klicken Sie dann auf Speichern.

## Herstellen einer Verbindung zur Datenquelle

Tableau speichert TDS- und TDSX-Dateien standardmäßig im Ordner Datasources unter Ihrem Tableau-Repository. Wenn Sie den Standardspeicherort verwenden, können Sie keine Verbindung zur Datenquelle im Bereich Verbinden herstellen.

![Ein Verbindungsmenü mit einer hervorgehobenen Schaltfläche mit der Bezeichnung "Sales Connection" (Vertriebsverbindung).](/tableau/current/de-de/pro/desktop/de-de/Img/export_connection2.png)

Wenn Sie einen anderen Speicherort angegeben haben, können Sie eine Verbindung zur Datenquelle herstellen, indem Sie Datei > Öffnen auswählen und zu ihm navigieren.

## Aktualisieren einer Datenquelle nach der Änderung des zugrunde liegenden Datenspeicherorts

Wenn Sie eine lokale Datendatei verschieben, auf die eine TDS-Datei Bezug nimmt, werden Sie, wenn Sie versuchen, die Datenquelle in Tableau zu öffnen, aufgefordert, die ursprüngliche Datenquelle zu suchen oder zu ersetzen. Wenn Sie die ursprüngliche Datenquelle ersetzen, müssen die Ersatzdaten vom selben Typ sein (beispielsweise Excel oder MySQL). Um zu verhindern, dass ein spezifischer Dateipfad gespeichert wird, speichern Sie die Datenquelle als TDSX-Datei.