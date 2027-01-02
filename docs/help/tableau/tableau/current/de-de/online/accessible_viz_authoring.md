---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e25ab9f52e3fda113e9cb8be0aae39777ff73128ba7531e53995952aea665d01
title: Erstellen von Visualisierungen mit unterstützenden Technologien
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/accessible_viz_authoring.md
canonical_url: https://help.tableau.com/current/online/de-de/accessible_viz_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 013c4cdef7f3caecd1b1a747b001b3edfbfee31c3de02efbc98b0bb1d9cf67d9
description: Author and edit Tableau visualizations using only a keyboard with assistive technologies and screen readers.
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Visualisierungen mit unterstützenden Technologien

Ab Tableau 2026.1 können Sie Visualisierungen in Tableau Cloud und Tableau Public nur per Tastatur erstellen und bearbeiten. Diese Beschränkung auf nur die Tastatur ermöglicht es Benutzern, Inhalte ohne Maus zu erstellen, und bietet Verbrauchern, die Screenreader verwenden oder lieber per Tastatur navigieren, ein konsistentes Erlebnis. Tableau stellt während der Navigation Ansagen bereit, damit Sie verstehen, auf welcher Seite der Benutzeroberfläche der Schwerpunkt liegt.

## Erstellen einer Ansicht mithilfe der Tastatur

Sie können mithilfe standardmäßiger Tastatureingaben im Datenbereich navigieren, der Visualisierung Felder hinzufügen und Elemente in Containern neu anordnen.

### Hinzufügen von Feldern zum Arbeitsblatt aus dem Datenbereich

1. Mit der Tabulatortaste können Sie den Fokus auf den Datenbereich verschieben.
2. Verwenden Sie die Pfeil-nach-oben\- und die Pfeil-nach-unten\-Taste, um durch die Liste der Felder zu blättern.
3. Um ein Feld auszuwählen oder die Auswahl aufzuheben, drücken Sie die Leertaste. Um ein Feld auszuwählen und das zugehörige Kontextmenü zu öffnen, drücken Sie die Eingabetaste.

Das Kontextmenü bietet Ihnen die Möglichkeit, das Feld in der Visualisierung genau dort zu platzieren, wo Sie es haben möchten.

1. Wählen Sie im Kontextmenü den Eintrag Hinzufügen zu aus.
2. Verwenden Sie die Pfeiltasten, um die Stelle auszuwählen, an der Sie das Feld platzieren möchten. Während Sie mit den Pfeiltasten durch die möglichen Stellen navigieren, wird der aktive Zielbereich (z. B. ein Spalten-Container oder die Karte „Seiten“) mit einem orangen Fokusindikator markiert.
3. Drücken Sie die Leertaste, um das Element an der angegebenen Stelle abzulegen. Tableau fügt das Feld zur Ansicht hinzu und aktualisiert die Visualisierung sofort.

Wenn das Feld an der angegebenen Stelle abgelegt wurde, wird der Fokus wieder zurück auf den Datenbereich gesetzt.

Wenn Sie eine Aktion abbrechen oder das Kontextmenü schließen möchten, ohne eine Auswahl zu treffen, drücken Sie die Esc\-Taste. Dadurch wird der Fokus wieder auf das Feld im Datenbereich gesetzt.

Sie können auch eine Visualisierung per Tastatur erstellen, indem Sie mit dem Bereich „Zeig es mir!“ interagieren. Weitere Informationen zum Erstellen einer Ansicht mit „Zeig es mir!“ finden Sie unter [Verwenden von „Zeig es mir!“ zum Starten einer Ansicht](https://help.tableau.com/current/pro/desktop/de-de/buildauto_showme.htm).

### Konfigurieren von Optionen für Filter- und Markierungskarten

Wenn Sie ein Feld auf der Karte „Filter“ oder auf der Markierungskarte ablegen, müssen Sie einige weitere Schritte ausführen.

#### Für die Karte „Filter“:

1. Legen Sie das Feld auf der Karte Filter ab. Das Dialogfeld „Filterkonfiguration“ wird geöffnet.
2. Verwenden Sie die Tabulatortaste , um zwischen den Abschnitten im Filterdialogfeld zu wechseln (z. B. die Abschnitte „Allgemein“ oder „Bedingung“).
3. Drücken Sie die Eingabetaste, um einen Abschnitt oder eine Liste mit Optionen zu öffnen.
4. Navigieren Sie mit den Pfeiltasten durch die verfügbaren Optionen.
5. Drücken Sie erneut die Eingabetaste, um die Elemente auszuwählen, die Sie filtern möchten.
6. Nachdem der Filter konfiguriert wurde, drücken Sie die Tabulatortaste , bis Sie zu der Schaltfläche mit der gewünschten Aktion gelangen (z. B. „Zurücksetzen“, „Übernehmen“, „Abbrechen“ oder „OK“).
7. Drücken Sie dann zur Bestätigung die Eingabetaste, um die gewählte Aktion zu veranlassen. Der Filter wird gespeichert, und das Dialogfeld wird automatisch geschlossen.

#### Für die Markierungskarte:

1. Legen Sie das gewünschte Feld auf der Markierungskarte ab.
2. Verwenden Sie die Pfeiltasten, um eine bestimmte visuelle Eigenschaft (z. B. „Farbe“, „Größe“, „Beschriftung“) für die Kodierung auszuwählen.
3. Drücken Sie die Leertaste, um das Feld in diesem Kodierungskasten zu platzieren.

##### So konfigurieren Sie Einstellungen für ein vorhandenes Feld auf der Markierungskarte:

1. Vergewissern Sie sich, dass der Fokus auf der betreffenden Karte bzw. dem betreffenden Feld liegt, und drücken Sie dann die Eingabetaste, um das Kontextmenü mit weiteren Visualisierungsoptionen zu öffnen.
2. Verwenden Sie die Tabulatortaste, um durch die verschiedenen Einstellungen innerhalb des Menüs zu navigieren (Beispiel: Auf der Karte „Farbe“ können Sie zwischen den Optionen „Farben bearbeiten“, „Opazität“, „Rahmen“ und „Markierungs-Halo“ navigieren).
3. Wenn der Fokus auf der gewünschten Einstellung liegt, passen Sie den Wert mithilfe der Pfeiltasten an. Beispiel: Wenn der Fokus auf der Option „Opazität“ liegt, verwenden Sie die Pfeil-nach-links\- oder die Pfeil-nach-unten\-Taste, um die Deckkraft zu verringern, und die Pfeil-nach-rechts\- oder die Pfeil-nach-oben\-Taste, um sie zu erhöhen.

### Interagieren mit Feldern in der Visualisierung mithilfe einer Tastatur

Ein Feld, das in einer Visualisierung abgelegt wurde, wird oft als „Pill“ (Feld) bezeichnet. Sie können es an eine andere Stelle verschieben oder kopieren und es aus der Visualisierung entfernen. Die Tastaturbefehle dafür unterscheiden sich jedoch geringfügig.

1. Mit der Tabulatortaste können Sie durch das Arbeitsblatt navigieren, bis der Fokus auf dem Feld liegt, mit dem Sie interagieren möchten.
2. Drücken Sie die Eingabetaste, um das Kontextmenü des Feldes zu öffnen.
3. Navigieren Sie mit den Pfeiltasten zu der gewünschten Aktion (z. B. Verschieben nach oder Kopieren nach), und drücken Sie erneut die Eingabetaste.
4. Wenn Sie das Feld verschieben oder kopieren möchten, verwenden Sie die Pfeiltasten, um die Stelle auszuwählen, an der Sie das Feld platzieren möchten. Während Sie die möglichen Positionen per Pfeiltasten durchgehen, wird der entsprechende Zielbereich mit einem orangefarbenen Fokusindikator markiert.
5. Drücken Sie die Leertaste, um das Element an die neue Position zu verschieben oder zu kopieren.
6. Wenn Sie ein Feld aus der Visualisierung entfernen, navigieren Sie mithilfe der Pfeiltasten zu Entfernen, und drücken Sie dann die Eingabetaste.

Der Fokus verändert sich dabei nicht. Wenn Sie beispielsweise ein Feld in den Zeilen-Container kopiert haben, bleibt der Fokus weiter auf dem Zeilen-Container.

## Tastaturbefehle für das Erstellen

### Tastenkombinationen für das Erstellen von Visualisierungen

Verwenden Sie die folgenden Tastaturbefehle, um Visualisierungen ohne Maus zu erstellen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Aktion</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tastenkombinationen</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschieben des Fokus vorwärts durch die Elemente einer Visualisierung</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tabulatortaste</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschieben des Fokus rückwärts durch die Elemente einer Visualisierung</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Umschalttaste&nbsp;+&nbsp;Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Auswählen und Öffnen eines Kontextmenüs</p><p>Erweitern oder Reduzieren einer Karte</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Eingabetaste </span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Öffnen eines Kontextmenüs</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Eingabetaste</span> oder <span class="uicontrol">Umschalttaste&nbsp;+&nbsp;F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Auswählen oder Aufheben der Auswahl eines Elements im Schema</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Leertaste</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschieben eines Feldes nach links</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Strg&nbsp;+&nbsp;Pfeil-nach-links</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschieben eines Feldes nach rechts</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Strg&nbsp;+&nbsp;Pfeil-nach-rechts</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Abbrechen der Aktion und Rückkehr zur letzten Stelle</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc-Taste</span></td></tr></tbody></table>

### Drag & Drop-Tastenkombinationen

Verwenden Sie die folgenden Tastaturbefehle, um Elemente per Drag & Drop – ohne Maus – zu verschieben.

| Aktion | Tastenkombinationen |
| --- | --- |
| Wechsel in den Drag & Drop-Modus | Drücken Sie die Eingabetaste für ein Ziel (z. B. Spalten) über das Kontextmenü. |
| Vorwärts bewegen | Nach-rechts\- oder Nach-unten\-Pfeiltaste |
| Rückwärts bewegen | Nach-links\- oder Nach-oben\-Taste |
| Element ablegen | Leertaste |
| Abbrechen | Esc-Taste |

### Anleitung: Hinzufügen eines Feldes zum Arbeitsblatt mithilfe einer Tastatur in drei Schritten

**Schritt 1:** Navigieren Sie im Datenbereich mithilfe der Pfeiltasten zu einem Feld, und drücken Sie dann die Eingabetaste, um es auszuwählen und das Kontextmenü zu öffnen.  
![Der Tableau-Datenbereich, in dem eine Dimension namens „Genre“ ausgewählt ist.](/tableau/current/de-de/online/de-de/Img/accessible_authoring_step1.png)  

**Schritt 2:** Navigieren Sie mithilfe der Pfeiltasten durch die Optionen, und drücken Sie dann die Eingabetaste. Beispiel: Verschieben Sie die Auswahl auf Hinzufügen zu, und drücken Sie die Eingabetaste.  
  
![Der Tableau-Datenbereich, in dem „Genre“ ausgewählt ist. Das Kontextmenü von „Genre“ ist geöffnet, und der Fokus liegt auf „Blatt (automatisch)“.](/tableau/current/de-de/online/de-de/Img/accessible_authoring_step2.png)

**Schritt 3**: Verwenden Sie die Pfeiltasten, um zu der gewünschten Stelle für das Feld zu navigieren (z. B. Blatt (automatisch)), und drücken Sie dann die Eingabetaste.  
  
![Der Tableau-Arbeitsbereich, in dem nun eine Tabelle erstellt ist, nachdem die Schritte zum Erstellen einer Visualisierung ausgeführt wurden.](/tableau/current/de-de/online/de-de/Img/accessible_authoring_step3.png)

Tableau erstellt automatisch eine Visualisierung mit dem Feld, das basierend auf dem Datentyp und der aktuellen Ansicht an der logischsten Stelle abgelegt wird.

## Erstellen eines Dashboards mithilfe der Tastatur

Sie können Arbeitsblätter zum Dashboard hinzufügen und daraus entfernen, durch das Dashboard navigieren und auf Kontextmenüs in einem Dashboard zugreifen. Alles mithilfe standardmäßiger Tastatureingaben.

### Funktionsweise des Tastaturfokus auf dem Dashboard

Mit Tab und Umschalt+Tab wechseln Sie in der Lesereihenfolge zwischen den Hauptregionen des Dashboards:

1. Symbolleiste
2. Linker Bereich (Datenbereich, Analysebereich oder Dashboard-Bereich)
3. Dashboard-Arbeitsbereich oder auf einem Arbeitsblatt die Container und die Markierungskarte
4. Blattregisterkarten

Jede Hauptregion fungiert als einzelner Tab-Stopp. Sobald sich der Fokus innerhalb einer Region befindet, navigieren Sie mit den Pfeiltasten durch deren Optionen — wie Schaltflächen der Symbolleiste. Mit der Eingabetaste oder der Leertaste wird die hervorgehobene Option aktiviert oder ausgewählt, während Sie mit der Esc-Taste zur vorherigen Navigationsebene zurückkehren können.

### Auswählen und Erkunden von Zonen auf einem Dashboard

Jedes Element in einem Dashboard, (z. B. ein Blatt, ein Filter, eine Legende oder ein Container) ist eine Zone. Zonensteuerelemente werden erst angezeigt, nachdem Sie die Zone ausgewählt haben.

1. Drücken Sie die Tabulatortaste, um den Fokus auf eine Zone zu verschieben. Zonen werden in der Reihenfolge gewechselt, in der sie im Layout stehen, wobei Container vor den darin enthaltenen Elementen stehen.
2. Drücken Sie die Leertaste, um die Zone auszuwählen. Die Zonenmenüschaltfläche und ein Ziehpunkt werden angezeigt.
3. Drücken Sie die Tabulatortaste, um von der Zone zu ihrem Ziehpunkt und dann zu ihrer Zonenmenüschaltfläche zu wechseln. Verwenden Sie die Pfeiltasten, um zwischen den Schaltflächen des Zonenmenüs zu wechseln.
4. Drücken Sie die Eingabetaste, um in die Zone zu wechseln und mit deren Inhalten (z. B. einem Filtersteuerelement) zu arbeiten. Verwenden Sie die Pfeiltasten, um darin zu navigieren.
5. Drücken Sie die Esc\-Taste, um den Zoneninhalt zu verlassen. Drücken Sie die Esc\-Taste erneut, um die Auswahl der Zone aufzuheben.
6. Um in der Zone das Kontextmenü der Zone zu öffnen, drücken Sie Strg+Eingabetaste.

### Hinzufügen eines Blattes oder Objekts zu einem Dashboard

1. Navigieren Sie im linken Bereich mithilfe der Pfeiltasten zu einem Blatt oder Dashboard-Objekt, und drücken Sie die Eingabetaste, um dessen Menü zu öffnen.
2. Navigieren Sie mit den Pfeiltasten Nach oben und Nach unten zu der Option Hinzufügen zu, wählen Sie diese dann aus, und drücken Sie die Eingabetaste.
3. Wählen Sie ein Ziel aus:
    
    Dashboard (Automatisch) platziert das Element mithilfe der automatischen Platzierung von Tableau.
    
    Nebeneinander liegende Dashboard-Zonen platziert das Arbeitsblatt an einem bestimmten, von Ihnen ausgewählten Ziel.
4. Wenn Sie ein bestimmtes Ziel ausgewählt haben, verwenden Sie die Pfeiltasten, um zwischen gültigen Ablegepositionen zu wechseln. Nach links oder Nach oben navigiert rückwärts, und Nach rechts oder Nach unten navigiert vorwärts. Die Bewegung erfolgt nicht in einer Schleife, und Tableau benachrichtigt Sie beim Erreichen der Start- oder Endposition.
5. Drücken Sie die Leertaste oder die Eingabetaste, um abzulegen, oder drücken Sie die Esc\-Taste, um den Vorgang abzubrechen.

Während Sie sich bewegen, sagt Tableau jede Position an, zum Beispiel: „B3 zu C5. In vertikalem Layout-Container. Links neben dem Umsatzdiagramm. Oberhalb der Gewinntabelle.“ Die Position ist eine Zelle in einem über dem Dashboard liegenden 26 × 26-Raster. Nach dem Ablegen gibt Tableau zugehörige Legenden oder Steuerelemente bekannt, die hinzugefügt wurden, z. B. „Filtersteuerelement für Versandmodus zur Doppelachse hinzugefügt“.

Der Fokus kehrt zu dem Element zurück, von dem aus Sie gezogen haben, oder zu dem Element, das Sie verschoben haben, nachdem Sie es abgelegt oder den Vorgang abgebrochen haben.

### Tastenkombinationen für das Erstellen von Dashboards

| Aktion | Tastenkombinationen |
| --- | --- |
| Wechseln zwischen Regionen, Zonen, Ziehpunkt und Zonenmenü | Tab oder Umschalt+Tab |
| Zone auswählen oder Auswahl aufheben, fokussierte Schaltfläche aktivieren | Leertaste |
| In Zoneninhalt wechseln, fokussierte Schaltfläche aktivieren | Eingabetaste |
| Den Zoneninhalt belassen, dann die Auswahl der Zone aufheben | Esc-Taste |
| Innerhalb von Zoneninhalten oder zwischen Zonenmenü-Schaltflächen navigieren | Pfeiltasten |
| Zonenkontextmenü öffnen | Strg+Eingabetaste |

### Anleitung: Hinzufügen eines Arbeitsblattes zu einem Dashboard mithilfe einer Tastatur in drei Schritten

**Schritt 1:** Navigieren Sie im Datenbereich mithilfe der Pfeiltasten zu einem Arbeitsblatt, und drücken Sie dann die Eingabetaste, um es auszuwählen und sein Kontextmenü zu öffnen.  
  
![Eine Dashboard-Benutzeroberfläche, die ein Blatt-Kontextmenü anzeigt.](/tableau/current/de-de/online/de-de/Img/dashboard_auth_step1_489x314.png)

**Schritt 2**: Navigieren Sie mit den Pfeiltasten zu Hinzufügen zu, und drücken Sie die Eingabetaste.  
  
![Eine Dashboard-Benutzeroberfläche, die erweiterte Optionen für automatisch und nebeneinander platzierte Zonen anzeigt.](/tableau/current/de-de/online/de-de/Img/dashboard_auth_step2_489x288.png)

**Schritt 3**: Wählen Sie mithilfe der Pfeiltasten eine Zielplatzierung aus (z. B. Dashboard (automatisch)), und drücken Sie dann die Eingabetaste.  
  
![Ein Dashboard, auf dem nun ein Arbeitsblatt angezeigt wird.](/tableau/current/de-de/online/de-de/Img/dashboard_auth_step3_494x339.png)

Tableau fügt das Arbeitsblatt automatisch zu dem Dashboard hinzu und legt es an der logischsten Stelle ab.