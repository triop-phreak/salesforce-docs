---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf14ba6cc77391f3ac350d07b3d7c2c6b2c2f93dfe576b36d319aedfdb389482
title: Dynamisches Hinzufügen von Webbildern zu Arbeitsblättern
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/image_role.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/image_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10d26051d407d1b2100ac4e36df9712bc59f1c835a425a6dffb219801110b3f9
description: Assign an image role to URL fields to add web images dynamically to worksheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Dynamisches Hinzufügen von Webbildern zu Arbeitsblättern

Wir bei Tableau wissen, dass Bilder ein leistungsstarkes Werkzeug bei der Analyse von Daten sind.Stellen Sie sich vor, Sie sehen sich eine Visualisierung der monatlichen Schuhverkäufe an.Die Daten sagen Ihnen, dass Sie mehr Stöckelschuhe als Keilabsätze verkauft haben, aber Sie können sich den Unterschied zwischen den beiden Schuhtypen nicht verdeutlichen.Hier kommt die Bildrolle ins Spiel. Sie können dynamisch Webbilder zu Ihren Arbeitsblättern hinzufügen und sie in Ihren Kopfzeilen verwenden, um visuelle Details hinzuzufügen.  
  
![Visualisierung mit Bildern von Schuhen zusammen mit dem Schuhtyp und den Verkäufen](/tableau/current/de-de/public/desktop/de-de/Img/imagerole_1.png)  

## Vorbereiten der Datenquelle

Die Bildrolle kann diskreten Dimensionsfeldern zugewiesen werden, die URLs enthalten, die auf Webbilder verweisen.Stellen Sie zum Vorbereiten Ihrer Daten sicher, dass Ihre Bildfelder die von Tableau festgelegten Anforderungen für die Zuweisung einer Bildrolle erfüllen:

- Stellen Sie sicher, dass Ihre URLs zu .png-, .jpeg-, .jpg-, .svg-, .webp-, .jfif-, .ico- oder .gif-Bilddateien führen.
- Stellen Sie sicher, dass jede URL mit http oder https beginnt.Wenn kein Transportprotokoll enthalten ist, geht Tableau von https aus.
- Optimieren Sie die Anzahl der in Ihrem Datensatz verwendeten Bilder.Normalerweise können Sie bis zu 500 Bilder pro Feld laden.
- Stellen Sie sicher, dass jede Bilddatei kleiner als 200 KB ist.

**Hinweis:** Wenn Sie Tableau 23.1 oder früher verwenden, müssen Ihre URLs zu Bilddateien mit den Dateierweiterungen .jpg, .jpeg oder .png führen.  
  
Ab Tableau 23.2 werden GIF-Dateien unterstützt, aber GIF-**Animationen** werden nur in Tableau Cloud und Tableau Server mit clientseitigem Rendering angezeigt.In Tableau Desktop und Tableau Server mit serverseitigem Rendering wird die GIF-Datei als statisches Bild angezeigt.  
  
Abhängig von der Komplexität Ihrer Visualisierung verwendet Tableau möglicherweise standardmäßig ein serverseitiges Rendering, wodurch die Anzahl der Bilder auf 100 pro Feld begrenzt wird.Weitere Informationen zu Komplexitätseinstellungen und serverseitigem Rendering finden Sie unter [Konfigurieren von clientseitigem Rendering](https://help.tableau.com/current/server/de-de/browser_rendering.htm).

### Beispiel- Datensatz:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: -1788px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Produktname</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Produktbild-URL</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Produktverkäufe</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flats</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/flats.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12.118</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Stöckelschuhe</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/highheels.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15.865</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Laufschuhe</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/runningshoes.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14.200</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Keilabsätze</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">https://img.example.com/wedges.png</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">8.665</td></tr></tbody></table>

## Zuweisen einer Bildrolle zu den URLs

Nachdem Sie eine Verbindung zu Ihrer Datenquelle hergestellt haben, können Sie Ihren URLs entweder auf der Seite "Datenquelle" oder im Bereich "Daten" in einem Arbeitsblatt eine Bildrolle zuweisen.

### Von der Datenquellenseite:

1. Suchen Sie die Spalte mit Bild-URLs.
2. Klicken Sie mit der rechten Maustaste (bzw. bei gedrückter Ctrl-Taste bei einem Mac-Computer) auf das Symbol oben links in der Spalte und wählen Sie Bildrolle > URL aus.  
    Das Symbol ändert sich in ein Bildsymbol und Ihre Bilder können verwendet werden.  
      
    ![Datenquellenoption zum Zuweisen einer Bildrolle zu URLs](/tableau/current/de-de/public/desktop/de-de/Img/imagerole_3.png)

### In einem Arbeitsblatt:

1. Öffnen Sie ein neues Arbeitsblatt.
2. Suchen Sie ein diskretes Dimensionsfeld mit Bild-URLs.
3. Klicken Sie mit der rechten Maustaste (bzw. bei gedrückter Ctrl-Taste bei einem Mac-Computer) auf das Dimensionsfeld und wählen Sie Bildrolle > URL aus.  
    Das Symbol ändert sich in ein Bildsymbol und Ihre Bilder können verwendet werden.  
      
    ![Datenbereichsoption zum Zuweisen einer Bildrolle zu Daten](/tableau/current/de-de/public/desktop/de-de/Img/imagerole_2.png)

## Hinzufügen von Bildern zu Ihren Visualisierungen

Ziehen Sie aus Ihrem Arbeitsblatt das Feld "Bildrolle" in den Container "Zeilen" oder "Spalten".Sie können jetzt Bilder zusammen mit den zugehörigen Daten in Ihrer Visualisierung sehen.  
  
![Erstellen einer Bildrolle im Datenbereich.](/tableau/current/de-de/public/desktop/de-de/Img/imagerole_addtoviz2.gif)

## Freigeben Ihrer Visualisierungen

Sie können Ihre Arbeitsmappen mit Bildern exportieren und freigeben.Stellen Sie sicher, dass die in Ihren Visualisierungen verwendeten Bilder für jeden sichtbar sind, mit dem Sie Ihre Visualisierungen teilen.Wenn Sie beispielsweise Bilder verwenden, die auf einem internen Server hinter einer Firewall gehostet werden, stellen Sie sicher, dass jeder, für den Sie die Visualisierung freigeben, über ausreichende Berechtigungen zum Zugriff auf die Bilder verfügt.In diesem Beispiel sollten Benutzer, die die Visualisierung anzeigen, während sie mit demselben Server verbunden sind, keine Probleme haben, die Bilder zu sehen.Aber Benutzer, die die Visualisierung in eine PDF-Datei auf einem Tableau Cloud-Server exportieren, können die Bilder möglicherweise nicht sehen.

Wenn Sie Ihre Arbeitsmappe exportieren und Ihr Viewer versucht, sie in Tableau 2022.3 oder früher zu öffnen, kann Ihr Viewer die Bilder nicht sehen.

**Hinweis:** Als Best Practice wird empfohlen, Felder vom Typ "Bildrolle" immer an einer Textbeschreibung auszurichten, um den Inhalt für Screenreader und andere Barrierefreiheitssoftware zugänglich zu machen.

## Problembehebung bei Bild-Verbindungen

Manchmal werden Bilder nicht angezeigt, wenn Sie die zulässige Anzahl von Bildern pro Feld überschreiten, große Bilddateien in einer komplexen Visualisierung haben oder die Visualisierung auf einem mobilen Gerät anzeigen.Dieser Abschnitt hilft Ihnen bei der Behebung dieser Fehler.

### Keines der Bilder wird in meiner Visualisierung angezeigt

Die Visualisierung enthält zu viele Bilder

Abhängig von der Komplexität Ihrer Visualisierung können Sie normalerweise 500 Bilder pro Feld laden.Wenn Sie eine komplexe Visualisierung haben, wird standardmäßig serverseitig gerendert.Beim serverseitigen Rendern können Sie 100 Bilder pro Feld laden.

Wenn Sie eine Fehlermeldung erhalten, dass zu viele Bilder in der Visualisierung vorhanden sind, filtern Sie Bilder heraus und versuchen Sie es erneut.

Tableau konnte nicht auf die Bilder zugreifen

Wenn Sie anstelle Ihrer Bilder defekte Bildsymbole erhalten, bestätigen Sie zunächst, dass Sie über ausreichende Berechtigungen zum Anzeigen der Bilder verfügen (oder ob sie sich beispielsweise hinter einer Firewall befinden).Tableau muss auf die Bilder zugreifen können und die Bilder dürfen keine separate Authentifizierung erfordern, um sie anzuzeigen.

Wenn Sie sicher sind, dass Sie berechtigt sind, die Bilder anzuzeigen, und sie den Größenanforderungen entsprechen, überprüfen Sie, ob Webbilder auf Ihrer Einstellungsseite aktiviert sind.

In Tableau Desktop:

1. Klicken Sie in Ihrer Arbeitsmappe in der Symbolleiste auf Hilfe .
2. Wählen Sie Einstellungen und Leistung > Sicherheit der Dashboard-Webansicht festlegen aus.
3. Stellen Sie sicher, dass Webseitenobjekte und Webbilder aktivieren aktiviert ist.

In Tableau Cloud:

1. Klicken Sie auf der Homepage auf Einstellungen.
2. Scrollen Sie unter "Allgemein" nach unten und suchen Sie Webseitenobjekte und Webbilder.
3. Stellen Sie sicher, dass Webseitenobjekte und Webbilder aktivieren aktiviert ist.

### Einige der Bilder werden in meiner Visualisierung nicht angezeigt

Die Bilddatei ist zu groß

Jede Bilddatei muss zum Rendern kleiner als 200 KB sein.Überprüfen Sie die Größe Ihrer Bilddatei und versuchen Sie es erneut.

Sie verwenden eine frühere Version von Tableau

Wenn Sie Tableau 23.1 oder früher verwenden, werden nur .png-, .jpeg- und .jpg-Bilddateien unterstützt.Aktualisieren Sie Ihre Tableau-Version oder verwenden Sie einen Dateityp, den die von Ihnen verwendete Tableau-Version unterstützt.

Die Bild-URL muss mit http oder https beginnen.

Jede Bild-URL muss entweder mit http oder https beginnen.Tableau unterstützt derzeit keine FTP/SMTP-Anrufe.Überprüfen Sie Ihr URL-Format und versuchen Sie es erneut.

Die Bilddatei muss eine URL sein.

Eine Bildrolle kann nur URLs zugewiesen werden, die zu .png-, .jpeg- oder .jpg-, .svg-, .webp-, .jfif-, .ico-, .bmp- oder .gif-Bilddateien führen.Überprüfen Sie Ihr URL-Format und versuchen Sie es erneut.

Die Bilddateierweiterung wird nicht unterstützt

Eine Bildrolle kann nur URLs zugewiesen werden, die zu .png-, .jpeg- oder .jpg-, .svg-, .webp-, .jfif-, .ico-, .bmp- oder .gif-Bilddateien führen.Überprüfen Sie Ihr URL-Format und versuchen Sie es erneut.

Wenn Sie Tableau 23.1 oder früher verwenden, werden nur .png-, .jpeg- und .jpg-Bilddateien unterstützt.Aktualisieren Sie Ihre Tableau-Version oder verwenden Sie einen Dateityp, den die von Ihnen verwendete Tableau-Version unterstützt.  
Ab Tableau 23.2 werden GIF-Dateien unterstützt, aber GIF-**Animationen** werden nur in Tableau Cloud und Tableau Server mit clientseitigem Rendering angezeigt.In Tableau Desktop und Tableau Server mit serverseitigem Rendering wird die GIF-Datei als statisches Bild angezeigt.  

Die Bilddatei enthält fehlerhafte Zeichen.

URLs mit den folgenden Zeichen kann keine Bildrolle zugewiesen werden:

< > & \\ ^ '

oder die folgenden Zeichenfolgen:

..\\\\.\\r \\n \\t

Vergewissern Sie sich, dass Ihre URL keine dieser Zeichen oder Zeichenfolgen enthält, und versuchen Sie es erneut.

### Die Bilder werden nicht außerhalb meines Arbeitsblatts angezeigt

Die Bilder werden in der QuickInfo-Visualisierung nicht angezeigt

Die QuickInfo-Visualisierung wird mit serverseitigem Rendering verarbeitet, wodurch Sie bis zu 100 Bilder pro Feld laden können.Stellen Sie sicher, dass Sie weniger als 100 Bilder pro Feld haben, und versuchen Sie es erneut.

Weitere Informationen zum server- und clientseitigen Rendering finden Sie unter [Konfigurieren von clientseitigem Rendering.](https://help.tableau.com/current/server/de-de/browser_rendering.htm)

Weitere Einzelheiten zur QuickInfo-Visualisierung finden Sie unter [Erstellen von Ansichten in QuickInfos (QuickInfo-Visualisierung)](https://help.tableau.com/current/pro/desktop/de-de/viz_in_tooltip.htm).

Die Bilder werden nicht in der Miniaturansicht angezeigt

Die Miniaturansicht wird mit serverseitigem Rendering verarbeitet, sodass Sie bis zu 100 Bilder pro Feld laden können.Stellen Sie sicher, dass Sie weniger als 100 Bilder pro Feld haben, und versuchen Sie es erneut.

Weitere Informationen zum server- und clientseitigen Rendering finden Sie unter [Konfigurieren von clientseitigem Rendering.](https://help.tableau.com/current/server/de-de/browser_rendering.htm)

Die Bilder werden nicht angezeigt, wenn ich meine Arbeitsmappe exportiere.

Alle Exporte und exportbezogenen Funktionen werden mit serverseitigem Rendering verarbeitet, wodurch Sie bis zu 100 Bilder pro Feld laden können.Stellen Sie sicher, dass Sie weniger als 100 Bilder pro Feld haben, und versuchen Sie es erneut.

Die Bilder werden auf einem Mobilgerät nicht angezeigt.

Mobile Geräte haben eine niedrigere Komplexitätsschwelle als Computer, sodass die Verarbeitung durch serverseitiges Rendern abgeschlossen wird, wodurch Sie bis zu 100 Bilder pro Feld laden können.Stellen Sie sicher, dass Sie weniger als 100 Bilder pro Feld haben, und versuchen Sie es erneut.

Sie können die Komplexitätseinstellungen auf Ihrem Mobilgerät ändern.Weitere Informationen zu Komplexitätsschwellenwerten finden Sie unter [Konfigurieren des Komplexitätsschwellenwerts für Computer und Mobilgeräte.](https://help.tableau.com/current/server/de-de/browser_rendering.htm#configure-the-complexity-threshold-for-computers-and-mobile-devices)