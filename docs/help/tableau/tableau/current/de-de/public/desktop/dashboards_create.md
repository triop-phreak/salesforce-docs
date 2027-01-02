---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1af16e3a3741076687ce4046457996480d0f74042006b120b434d3a8061ebe26
title: Erstellen eines Dashboards
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dashboards_create.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dashboards_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db8c9d9e7161bb5159c5bf92ce0357f8a59f5f7ad68023e95d362e58d0c06fec
description: Create a dashboard by combining sheets, adding objects, and setting interactivity.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Dashboards

Nachdem Sie eine oder mehrere Ansichten erstellt haben, können Sie sie in ein Dashboard ziehen, Interaktivität hinzufügen und vieles mehr.Für eine schrittweise Demonstration dieses Prozesses sehen Sie sich das Schulungsvideo [Erstellen von Dashboards in Tableau Desktop](https://www.tableau.com/de-de/node/106947) (4 Minuten) an.

**Tipp:** Schlagen Sie für einen schnellen Einstieg unter [Verwenden von Beschleunigern zum schnellen Visualisieren von Daten](https://help.tableau.com/current/public/desktop/de-de/accelerators.htm) nach.

Zugehörige Ressourcen und Videos finden Sie unter [Erstellen von Dashboards in Tableau Desktop](https://www.tableau.com/de-de/node/106947).

## Erstellen Sie ein Dashboard und fügen Sie Blätter hinzu oder ersetzen Sie sie

Sie erstellen ein Dashboard fast genauso wie ein neues Arbeitsblatt.

1. Klicken Sie unten in der Arbeitsmappe auf das Symbol Neues Dashboard:
    
    ![Das Symbol für ein neues Dashboard.](/tableau/current/de-de/public/desktop/de-de/Img/web_author_new_dashboard_icon.png)
2. Ziehen Sie aus der Liste Blätter links die Ansichten in Ihr Dashboard rechts.
    
    ![Visualisierung mit hervorgehobenem Prognoseblatt und einem Pfeil, der anzeigt, dass es in die Ansicht gezogen werden kann.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_create.png)
3. Um ein Blatt zu ersetzen, wählen Sie es im Dashboard rechts aus.Bewegen Sie in der Liste der Blätter links den Mauszeiger über das Austauschblatt und klicken Sie auf die Schaltfläche Blätter austauschen.
    
    ![Option zum Austauschen von Blättern im Tableau-Dashboard.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_swap_sheets.png)
    
    **Hinweis:** Wenn Sie ein Blatt austauschen, behält Tableau alle Füllungen, Rahmen oder Hintergrundfarben bei.Möglicherweise müssen Sie jedoch das Blattformat anpassen, wenn sich der Inhalt erheblich unterscheidet.Möglicherweise müssen Sie auch Dashboard-Elemente löschen, die spezifisch für das vorherige Blatt sind, wie z. B. Filter, für die keine Elemente mehr vorhanden sind.

## Interaktivität hinzufügen  

Sie können Dashboards mit Interaktivität ausstatten, um die Übersichtlichkeit der Daten für die Benutzer zu verbessern.Versuchen Sie diese Techniken:

- Aktivieren Sie in der oberen Ecke des Blattes die Option Als Filter verwenden, um ausgewählte Markierungen im Blatt als Filter für andere Blätter im Dashboard zu verwenden.
    
    ![Eine Karte des Nordostens der Vereinigten Staaten in Tableau Cloud mit blau und orange farbcodierten Staaten und der Option zur Verwendung als Filter.](/tableau/current/de-de/public/desktop/de-de/Img/action_dashboards4_web.png)
- Wenn Sie etwas in Tableau Desktop erstellen, fügen Sie Aktionen hinzu, um mehrere Blätter als Filter zu verwenden, von einem Blatt zu einem anderen zu navigieren, Webseiten anzuzeigen und vieles mehr.Weitere Informationen finden Sie unter [Aktionen und Dashboards](https://help.tableau.com/current/public/desktop/de-de/actions_dashboards.htm).

## Hinzufügen von Dashboard-Objekten und Festlegen der zugehörigen Optionen  

Zusätzlich zu den Blättern können Sie Dashboardobjekte hinzufügen, die für eine ansprechende Optik und Interaktivität sorgen.Hier eine Übersicht über die verschiedenen Typen:

- Horizontal- und Vertikal-Objekte bieten [Layout-Container](https://help.tableau.com/current/public/desktop/de-de/dashboards_refine.htm#Use_a_layout_container), mit denen Sie zusammengehörige Objekte gruppieren und die Größe Ihres Dashboards anpassen können, wenn Benutzer mit ihnen interagieren.
- Text\-Objekte können Überschriften, Erklärungen und andere Informationen bereitstellen.
    
    **Hinweis:** Rich-Text-Formatierungen, die Live-Hyperlinks in einem Textfeld unterstützen, werden nur im Web unterstützt.
- Bild\-Objekte bereichern das optische Erscheinungsbild eines Dashboards und können mit bestimmten Ziel-URLs verknüpft werden.(Webseitenobjekte können auch für Bilder verwendet werden, eignen sich jedoch besser für vollständige Webseiten.Das Bildobjekt bietet bildspezifische Anpassungs-, Verknüpfungs- und Alternativtextoptionen.)
- Web Page\-Objekte zeigen Zielseiten im Kontext Ihres Dashboards an.Lesen Sie hierzu auch die [Informationen zu Websicherheitsoptionen](#Be_security-savvy), und bedenken Sie, dass einige Webseiten wie etwa Google-Seiten nicht eingebettet werden können.
    
    **Hinweis:** Aus Sicherheitsgründen kann der Tableau-Administrator verhindern, dass Webseiten- und Bildobjekte Ziel-URLs anzeigen.
- Abstands\-Objekte helfen Ihnen, den Abstand zwischen den Dashboard-Elementen anzupassen.
- Mit Navigationsobjekten kann Ihre Zielgruppe von einem Dashboard zum nächsten oder zu anderen Blättern oder Storys navigieren.Sie können Text oder ein Bild anzeigen, um Ihren Benutzern das Schaltflächenziel anzugeben, benutzerdefinierte Rand- und Hintergrundfarben festlegen und informative QuickInfos bereitstellen.
- Mit dem Download von Objekten kann Ihre Zielgruppe schnell eine PDF-Datei, eine PowerPoint-Folie oder ein PNG-Bild eines gesamten Dashboards oder einer Kreuztabelle ausgewählter Blätter erstellen.Formatierungsoptionen ähneln Navigationsobjekten.
    
    **Hinweis:** Der Kreuztabellen-Download ist nur nach der Veröffentlichung in Tableau Cloud oder Tableau Server möglich.
- [Erweiterungs](https://help.tableau.com/current/public/desktop/de-de/dashboard_extensions.htm)\-Objekte ermöglichen es Ihnen, Dashboards mit einzigartigen Funktionen zu versehen oder sie mit Anwendungen außerhalb von Tableau zu integrieren.
- [Pulse-Metrik](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#dashboard-object)\-Objekte ermöglichen Ihnen das Einbetten vorhandener Metrikkarten in Ihr Dashboard.Die Metriken, die Sie hinzufügen können, sind mit denselben veröffentlichten Datenquellen verbunden, die von der Arbeitsmappe verwendet werden.

### Hinzufügen eines Objekts

Ziehen Sie aus dem Bereich Objekte auf der linken Seite ein Element in das Dashboard auf der rechten Seite:

![Pfeil, der zeigt, wie eine Webseite zu einem Dashboard hinzugefügt wird.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_object_drag1.png)

### Kopieren von Objekten

Sie können Objekte entweder innerhalb des aktuellen Dashboards oder aus Dashboards in anderen Blättern und Dateien kopieren und einfügen.Sie können sogar Objekte zwischen Tableau Desktop und Tableau in Ihrem Webbrowser kopieren.

Sie können jedoch Folgendes nicht kopieren:

- Blätter in einem Dashboard
- Elemente, die sich auf ein bestimmtes Blatt beziehen, wie z. B. Filter, Parameter und Legenden
- Layoutcontainer, in denen sich etwas befindet, das nicht kopiert werden kann, z. B. ein Blatt oder ein Filter
- Objekte auf einem Gerätelayout
- Dashboardtitel

**Tipp:** Zusätzlich zu den nachfolgend beschriebenen Menübefehlen können Sie zum Kopieren und Einfügen auch die Standardtastenkombinationen Ihres Betriebssystems verwenden.

1. Wählen Sie ein Dashboardobjekt aus und wählen Sie im Objektmenü die Option Dashboardelement kopieren aus.Oder wählen Sie im Hauptmenü Dashboard > Ausgewähltes Dashboard-Element kopieren aus.
    
    ![Erweitertes Kontextmenü des Dashboard-Objekts mit ausgewählter Option „Dashboard-Element kopieren“.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_copy_object.png)
2. Gehen Sie zu dem Dashboard, in das Sie das Objekt einfügen möchten.Wählen Sie dann zum Einfügen in der oberen linken Ecke des Dashboards entweder nichts aus oder wählen Sie ein vorhandenes Element aus, neben dem eingefügt werden soll.
3. Klicken Sie in Tableau Desktop auf Datei > Einfügen.Wählen Sie in einem Browser entweder Bearbeiten > Einfügen aus oder verwenden Sie die Tastenkombination zum Einfügen.
4. Das Objekt wird 10 Pixel unterhalb und rechts von der oberen linken Ecke des Dashboards oder des ausgewählten Objekts eingefügt.Um das eingefügte Objekt zu verschieben, ziehen Sie den Ziehpunkt oben.
    
    ![In einem Dashboard hervorgehobene Leiste kopieren oder verschieben.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_copy_move.png)

**Hinweis:** Kopierte Schaltflächen zum Ein- und Ausblenden können auf das ursprüngliche Objekt ausgerichtet oder deaktiviert werden.Anweisungen zur Behebung dieses Problems finden Sie unter [Ein- und Ausblenden von Objekten durch Anklicken einer Schaltfläche](#Show).

### Optionen für Objekte festlegen

Klicken Sie zur Auswahl auf das Objekt.Klicken Sie dann rechts oben auf den Pfeil, um das Kontextmenü zu öffnen.(Die Optionen dieses Menüs sind objektspezifisch.)

![Viz-Kontextmenü auf einem Dashboard.](/tableau/current/de-de/public/desktop/de-de/Img/ds-editobject.gif)

### Detaillierte Optionen für Bildobjekte

Mit dem Bildobjekt können Sie entweder Bilddateien in Dashboards einfügen oder eine Verknüpfung zu Bildern erstellen, die im Internet veröffentlicht sind.In beiden Fällen können Sie eine URL angeben, die das Bild beim Klicken öffnet. Damit gestalten Sie Ihr Dashboard interaktiver.

**Hinweise:** Bei URLs für webbasierte Bilder ist aus Sicherheitsgründen das HTTPS-Präfix erforderlich.Verwenden Sie für Bild-URLs mit anderen Präfixen das Webseitenobjekt.  
Tableau blockiert aus Sicherheitsgründen das Laden von SVG-Dateien, die Skripte enthalten.Wenn Ihr Bildobjekt ein Skript enthält, entfernen Sie das Skript aus der SVG-Datei, oder speichern Sie das Bild in einem anderen Format (z. B. PNG oder JPEG).

1. Ziehen Sie vom Bereich "Objekte" links ein Bildobjekt auf das Dashboards rechts.Klicken Sie alternativ in einem vorhandenen Bildobjekt in einem Dashboard auf das Popup-Menü in der oberen Ecke und wählen Sie Bild bearbeiten.
2. Klicken Sie entweder auf Bilddatei einfügen, um eine Bilddatei in die Arbeitsmappe einzubetten, oder auf Mit Bild verknüpfen, um eine Verknüpfung zu einem webbasierten Bild herzustellen.
    
    In folgenden Fällen ist eine Verknüpfung mit einem webbasierten Bild empfehlenswert:
    
    - Das Bild ist sehr groß und wird von den Nutzern Ihres Dashboards in einem Browser angezeigt.(Im Gegensatz zu webbasierten Bildern müssen eingefügte Bilder bei jedem Öffnen eines Blatts heruntergeladen werden. Das beeinträchtigt die Leistung.)
    - Das Bild ist eine animierte GIF-Datei.(Eingefügte Bilder unterstützen keine animierten GIFs.)

![Dialogfeld zum Bearbeiten eines Bildobjekts.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_web_image.png)

4. Wenn Sie ein Bild einfügen, klicken Sie auf Auswählen, um die Datei auszuwählen.Wenn Sie eine Verknüpfung zu einem Bild erstellen, geben Sie dessen Web-URL ein.
5. Legen Sie die verbleibenden Optionen für die Bildanpassung, URL-Verknüpfung und Alternativtext fest.(Alternativtext beschreibt das Bild in Bildschirmleseanwendungen für eine bessere Zugänglichkeit.)

### Detaillierte Optionen für Navigations- und Download-Objekte

Navigations- und Download-Objekte verfügen über mehrere eindeutige Optionen, mit denen Sie ein Navigationsziel oder Dateiformat visuell darstellen können.

![Beispiel für eine Dashboard-Textschaltfläche, die eine Karte der Vereinigten Staaten mit dem folgenden Text überlagert: „Öffnen Sie die Visualisierung der Flugverspätungen.“](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_button_text.png)

Eine Navigationsschaltfläche mit Text für den Schaltflächen-Stil

1. Klicken Sie in der oberen Ecke des Objekts auf das Objektmenü, und wählen Sie Schaltfläche bearbeiten aus.
    
    ![Das Schaltflächenmenü wurde erweitert und die Option „Schaltfläche bearbeiten“ ausgewählt.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_button_edit.png)
2. Führen Sie einen der folgenden Schritte aus:
    - Wählen Sie aus dem Menü Navigieren zu ein Blatt außerhalb des aktuellen Dashboards aus.
    - Wählen Sie im Menü Exportieren nach ein Dateiformat aus.
3. Wählen Sie ein Bild oder einen Text für die Option Schaltflächen-Stil, geben Sie das Bild oder den Text an, das/den Sie anzeigen möchten, und legen Sie dann die entsprechenden Formatierungsoptionen fest.
4. Fügen Sie für Tooltip-Text einen erklärenden Text hinzu, der erscheint, wenn der Betrachter mit der Maus über die Schaltfläche fährt.Dieser Text ist optional und wird typischerweise am besten mit Bild-Schaltflächen verwendet.(Sie können z. B. "Open Sales viz" eingeben, um das Ziel für eine Navigationsschaltfläche zu verdeutlichen, die als ein Miniatur-Verkaufschart angezeigt wird.)

**Hinweis:** Wenn Sie ein veröffentlichtes Dashboard anzeigen, werden durch das bloße Anklicken Navigations- oder Exportvorgänge ausgelöst.Beim Erstellen eines Dashboards müssen Sie jedoch auf Alt-Klick (Windows) oder Option-Klick (macOS) klicken.

### Ein- und Ausblenden von Objekten durch Anklicken einer Schaltfläche

Mit den Schaltflächen zum Ein- und Ausblenden können Dashboard-Viewer die Sichtbarkeit von Dashboard-Objekten umschalten und diese nur bei Bedarf anzeigen.

#### Wie versteckte Objekte Layouts beeinflussen

Wenn ein schwebendes Objekt ausgeblendet ist, werden einfach die darunter liegenden Objekte angezeigt.Die Schaltflächen zum Ein-/Ausblenden können besonders hilfreich sein, wenn Sie schwebende Filtergruppen vorübergehend ausblenden möchten, um mehr von einer Visualisierung zu zeigen.

![Ein schwebender Dashboard-Container, der ausgeblendet wird, um mehr von der Visualisierung anzuzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_showhide.png)

Ist ein gekacheltes Objekt ausgeblendet, hängen die Ergebnisse von der Objektebene in der Layouthierarchie ab.

- Häufig empfiehlt es sich, Objekte, die Sie ausblenden möchten, in einem horizontalen oder vertikalen Layoutcontainer zu platzieren, da der Platz von ausgeblendeten Objekten von anderen Objekten im Container eingenommen wird.
- Im gekachelten Layout-Container ganz oben in der Layouthierarchie hingegen hinterlässt ein ausgeblendetes Objekt einen leeren Platz.

#### Hinzufügen und Konfigurieren einer Schaltfläche zum Anzeigen/Ausblenden

1. Wählen Sie ein Dashboard-Objekt aus.
2. Wählen Sie aus dem Popup-Menü in der oberen Ecke des Objekts Schaltfläche Einblenden/Ausblenden hinzufügen.
    
    ![Kontextmenü des Dashboard-Containers mit der Option zum Hinzufügen einer Schaltfläche „Anzeigen/Ausblenden“.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_showhide_add.png)
3. Wählen Sie im Schaltflächenmenü Schaltfläche bearbeiten.
    
    ![Kontextmenü mit der Option, die Schaltfläche zu bearbeiten.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_showhide_edit.png)
4. Stellen Sie diese Optionen ein:

- Das Dashboard-Element zum Ein-/Ausblenden gibt das Zielobjekt an.(Ein Objekt kann immer nur das Ziel einer Schaltfläche zum Ein-/Ausblenden sein.Wählen Sie Keine, wenn Sie sich eine weitere Schaltfläche zum Ein-/Ausblenden auf das Objekt beziehen soll.)
- Schaltflächenstil gibt an, ob für die Schaltfläche Bild oder Text angezeigt wird.
- Aussehen der Schaltfläche gibt an, wie die Schaltfläche aussieht, wenn das Element ein- und ausgeblendet ist.Klicken Sie auf Element angezeigt und Element ausgeblendet, um verschiedene Bilder oder Texte für jeden Zustand auszuwählen.
- Der Tooltip-Text bietet einen erklärenden Text, der angezeigt wird, wenn der Betrachter mit der Maus über die Schaltfläche fährt.(Sie können beispielsweise "Filter ein- oder ausblenden" für einen Container mit Filtermenüs eingeben.)

6. Ziehen Sie die Schaltfläche bei Bedarf an eine andere Position oder ändern Sie die Größe, um sie besser an Ihr Layout anzupassen.

**Hinweis:** Wenn Sie ein veröffentlichtes Dashboard anzeigen, können Sie durch einfaches Klicken auf die Schaltfläche zum Ein-/Ausblenden die Sichtbarkeit des Objekts umschalten.Beim Erstellen eines Dashboards müssen Sie jedoch auf Alt-Klick (Windows) oder Option-Klick (macOS) klicken.

### Sicherheit für Webseitenobjekte

Wenn Sie Webseitenobjekte in Ihr Dashboard aufnehmen, können Sie die Sicherheit optimieren, indem Sie die folgenden Schritte ausführen.

#### Verwenden Sie nach Möglichkeit das HTTPS-Protokoll

Es hat sich bewährt, HTTPS (https://) in Ihren URLs zu verwenden.Dadurch wird sichergestellt, dass die Verbindung von Ihrem Dashboard zur Webseite verschlüsselt ist.Wenn außerdem Tableau Server HTTPS ausführt und Sie HTTP in der URL verwenden, können die Browser der Benutzer die Webseite, auf die die URL verweist, nicht anzeigen.Wenn Sie kein Protokoll angeben, wird von HTTP ausgegangen.

#### Sicherheitsoptionen für Webseitenobjekte (nur Tableau Desktop)

Wählen Sie Hilfe > Einstellungen und Leistung > Sicherheit der Dashboard-Webansicht festlegen und legen Sie die Optionen unten fest.(In einigen Organisationen werden diese Optionen vom Tableau-Administrator für alle Computer gesteuert.)

Hinweis: Alle Änderungen, die Sie an diesen Sicherheitsoptionen vornehmen, gelten sowohl für vorhandene als auch für neu erstellte Webseitenobjekte.

- **Aktivieren von JavaScript** Aktiviert die JavaScript-Unterstützung in der Webansicht.Wenn Sie diese Option nicht auswählen, funktionieren einige Webseiten, die auf JavaScript angewiesen sind, im Dashboard unter Umständen nicht mehr richtig.
- **Aktivieren von Plug-ins** Aktiviert die Plug-ins, die die Webseite verwendet, wie etwa Adobe Flash oder Quick Time Player.
- **Blockieren von Pop-ups** Wenn diese Option ausgewählt ist, werden Pop-ups blockiert.
- **Aktivieren von URL-Mauszeigervorgängen** Aktiviert URL-Mauszeigervorgänge.Weitere Informationen finden Sie unter [URL-Aktionen](https://help.tableau.com/current/public/desktop/de-de/actions_url.htm).
- **Webseitenobjekte und Webbilder aktivieren** Ermöglicht die Anzeige von Ziel-URLs in Webseiten- und Bildobjekten.Wenn Sie die Auswahl dieser Option aufheben, verbleiben Webseitenobjekte und Bildobjekte, die mit dem Internet verknüpft sind, im Dashboard, es wird jedoch kein Inhalt angezeigt.