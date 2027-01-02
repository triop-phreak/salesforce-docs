---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10a45c2f0e2996e65e8e6fb5391cec9ff2b78ec0d9052a781f34ae047d242877
title: Herunterladen von Ansichten und Arbeitsmappen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 801bc0cd5fe902910298399bac706b533682f9a2abcc762472a3da094d0d0704
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Herunterladen von Ansichten und Arbeitsmappen

**Hinweis:** Lesen Sie [Link zu einer PNG-, PDF- oder CSV-Datei einer Ansicht](https://help.tableau.com/current/pro/desktop/de-de/link_view.htm), wenn Sie Ansichten in anderen Formaten verlinken möchten, anstatt sie herunterzuladen.Wenn Sie Tableau Desktop verwenden, finden Sie weitere Informationen unter [Exportieren von Ansichten](https://help.tableau.com/current/pro/desktop/de-de/save_export_image.htm) und [Exportieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/save_export_data.htm).

1. Klicken Sie oben in einer Ansicht in Tableau Cloud oder Tableau Server auf Herunterladen.Sie können auch auf der Seite auf die Download-Schaltfläche ![Download-Symbol, dargestellt durch ein Rechteck mit einem nach unten zeigenden Pfeil.](/tableau/current/de-de/pro/desktop/de-de/Img/download_icon.png) klicken.
    
    ![Download-Symbol mit der Option, ein Format zum Herunterladen auszuwählen.](/tableau/current/de-de/pro/desktop/de-de/Img/export1_92.png)
2. Wählen Sie ein Downloadformat aus:
    
    **Hinweis:** Die Downloadformate, die Ihnen zur Verfügung stehen, hängen von Berechtigungen ab, die Ihnen Besitzer von Inhalten bei Tableau und Seitenadministratoren gewähren.
    
    ![Download-Kontextmenü mit der hervorgehobenen Option zum Herunterladen eines PowerPoint.](/tableau/current/de-de/pro/desktop/de-de/Img/export_pp_online2.png)
    
    - **Bild**: Laden Sie ein Bild der Ansicht im .png-Format herunter.Alle Filter, Parameter oder Auswahlen, die derzeit im Tableau angewendet werden, werden im heruntergeladenen Bild wiedergegeben.Ansichten, die Erweiterungen oder Pulse-Objekte enthalten, finden Sie unter [Exportieren von Ansichten mit Erweiterungen und Pulse-Objekten](#Exportin).
    - **Daten**: Öffnet eine neue Registerkarte im Browserfenster und zeigt die Daten der Ansicht zusammengefasst und im Detail an.Sie können die Daten anschließend als eine CSV-Datei herunterladen.
        
        Klicken Sie beim Herunterladen über ein Dashboard zunächst auf das gewünschte Datenblatt.
    - **Kreuztabellen**: Öffnet ein Dialogfeld, um Download-Optionen auszuwählen.Wenn Sie ein Dashboard anzeigen, wählen Sie ein Blatt aus dem Dashboard aus, das heruntergeladen werden soll.Wählen Sie unter "Format auswählen" die Option ".csv" oder "Microsoft Excel .xlsx" aus.
        
        Bei Dashboards werden alle Blätter aufgelistet, einschließlich ausgeblendeter Blätter.
        
        Alle Filter, Parameter oder Auswahlen, die derzeit in Tableau angewendet werden, werden in der heruntergeladenen Kreuztabelle wiedergegeben.
    - **PDF**: Öffnet ein Dialogfeld, um Download-Optionen auszuwählen.Wählen Sie unter **Einbeziehen** den Teil der Arbeitsmappe aus, den Sie herunterladen möchten.Wählen Sie diese Ansicht, bestimmte Blätter aus einer Arbeitsmappe oder einem Dashboard aus, oder wählen Sie alle aus.Wählen Sie "Skalierung", um die Anzeige des Bilds in der PDF zu bestimmen.Wählen Sie ein Papierformat und eine Ausrichtung aus.
        
        Wenn Sie ein Dashboard im PDF-Format herunterladen, werden Webseitenobjekte nicht eingeschlossen.
    - **PowerPoint**: Lädt ausgewählte Blätter als Bilder auf einzelnen Folien in eine PowerPoint-Präsentation herunter.Für Ansichten ohne Registerkarten können Sie nur aktuell sichtbaren Inhalt auswählen.Ausgeblendete Blätter, die in einem Dashboard angezeigt werden, können jedoch ausgewählt werden, wenn Sie Bestimmte Blätter aus dieser Arbeitsmappe auswählen.Wenn Sie ein Story-Sheet auswählen, werden alle Story-Punkte als separate Folien exportiert.
        
        Alle Filter, Parameter oder Auswahlen, die derzeit im Tableau angewendet werden, werden in der exportierten Präsentation wiedergegeben.Die generierte PowerPoint-Datei enthält eine Titelfolie mit dem Namen Ihrer Arbeitsmappe und dem Datum, an dem die Datei erstellt wurde.Der Titel ist ein Hyperlink, der die Arbeitsmappe in Tableau Cloud oder Tableau Server öffnet.
    - **Tableau-Arbeitsmappe**: Lädt eine Arbeitsmappe herunter, die Sie mit Tableau Desktop öffnen können(Alternativ können Sie Server > Arbeitsmappe öffnen in Tableau Desktop auswählen.)
        
        Sie haben die Möglichkeit, die Arbeitsmappe in verschiedene Versionen von Tableau herunterzuladen oder die Arbeitsmappe in ihrer aktuellen Version beizubehalten.Wenn die Arbeitsmappe beispielsweise in Tableau Desktop2022.2 geöffnet werden muss, wählen Sie "Tableau 2022.2" aus.Informationen zur Versionskompatibilität finden Sie unter [Erreichen der Kompatibilität von Arbeitsmappen mit älteren Versionen](https://help.tableau.com/current/pro/desktop/de-de/publish_version_compatibility.htm).
        
        Beim Herunterladen von Arbeitsmappen und Ansichten wird der Inhalt der .twb- oder .twbx-Datei im Klartext gespeichert.Alle Daten, einschließlich Filterwerte, die semantische Hinweise auf die Daten geben können, sind für jeden lesbar, der die Datei öffnet.

## Exportieren von Ansichten mit Erweiterungen und Pulse-Objekten

Ab Tableau-Version 2026.1 unterstützen Bildexporte in Tableau Cloud Visualisierungs-Erweiterungen, Dashboarderweiterungen und Pulse-Dashboard-Objekte bei Bilddownloads, Subscriptions und REST API-Exporten.PDF- und PowerPoint-Exporte unterstützen diese Objekte nicht und werden möglicherweise leer angezeigt.

### Was exportiert wird

- **Tableau Cloud:** Nur vertrauenswürdige Tableau-Erweiterungen und Pulse-Objekte werden in Exporte einbezogen.Netzwerkfähige Erweiterungen werden nicht gerendert.
- **Tableau Server:** Exporte umfassen Inhalte, die über den Webinhalts-Snapshot-Dienst gemäß den Netzwerkrichtlinien Ihrer Organisation zugänglich sind, einschließlich netzwerkfähiger Erweiterungen, Webseitenobjekte und Webbildobjekte.Pulse-Objekte werden nicht unterstützt.
- Tableau Desktop: Bildexporte unterstützen Dashboarderweiterungen, aber keine Visualisierungs-Erweiterungen.

### Renderstatus und Erstellung

- Exporte spiegeln den veröffentlichten Zustand oder eine gespeicherte benutzerdefinierte Ansicht wider.Manuell ausgewählte Elemente oder temporäre Hervorhebungen werden nicht beibehalten.
- In der Webdokumenterstellung müssen Sie die Arbeitsmappe speichern, damit diese Objekte in einem Download angezeigt werden.

### Verbesserte Bildexporte für Tableau Server

Ab Tableau-Version 2026.3.1 enthält Tableau Server sowohl unter Windows als auch unter Linux den Webinhalts-Snapshot-Dienst für Bildexporte von Ansichten, die im Web gerenderte Inhalte enthalten.

- **Und so funktioniert‘s:** Wenn eine Ansicht im Web gerenderte Inhalte enthält, die eine ältere Exportfunktion nicht erfassen kann, lädt der Dienst die Ansicht mit einem Server-Client und generiert ein Snapshot-Bild (PNG).
- **Netzwerkgrenzen:** In Tableau Server folgt der Dienst den Netzwerkrichtlinien und Firewall-Einstellungen Ihrer Organisation.
- **TSM-Steuerelemente:** Eine Instanz wird standardmäßig ausgeführt.Sie können über mehrere Knoten skalieren oder den Dienst deaktivieren, um nur ältere Exporte zu verwenden.

**Hinweis:** Das Herunterladen von extrem großen Datenmengen kann sich auf die Serverleistung auswirken und wird möglicherweise nicht erfolgreich abgeschlossen.Wenn Sie Massenexportaufträge ausführen oder Exporte aus komplexen Ansichten generieren, sollten Sie die Ausgabe überprüfen.