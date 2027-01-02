---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89148386fbabaed4e50f8b15cdd97a20c0fcb8a55ea05f58a0171faa53f221bc
title: Tastaturzugriff für Tableau im Web
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/access_keyboard_navigation.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/access_keyboard_navigation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65202d3df2675728fa8499eace9814f1228772c5fc932c23a4a7471e8998f526
description: Reference of keyboard shortcuts and WAI-ARIA navigation patterns for interacting with web-rendered Tableau views.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Tastaturzugriff für Tableau im Web

## Erstellen von Ansichten und Dashboards

Benutzer können Visualisierungen und Dashboards in Tableau Cloud oder Tableau Server per Tastatur gemäß den breit unterstützten WAI-ARIA-Standards für die Tastaturnavigation erstellen und mit ihnen interagieren.

### Tastenkombinationen für das Erstellen von Visualisierungen

Verwenden Sie die folgenden Tastaturbefehle, um Visualisierungen ohne Maus zu erstellen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Aktion</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tastenkombinationen</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschieben des Fokus vorwärts durch die Elemente einer Visualisierung</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tabulatortaste</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschieben des Fokus rückwärts durch die Elemente einer Visualisierung</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Umschalttaste&nbsp;+&nbsp;Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Auswählen und Öffnen eines Kontextmenüs</p><p>Erweitern oder Reduzieren einer Karte</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Eingabetaste</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Öffnen eines Kontextmenüs</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Eingabetaste</span> oder <span class="uicontrol">Umschalttaste&nbsp;+&nbsp;F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Auswählen oder Aufheben der Auswahl eines Elements im Schema</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Leertaste</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschieben eines Feldes nach links</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Strg&nbsp;+&nbsp;Pfeil-nach-links</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschieben eines Feldes nach rechts</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Strg&nbsp;+&nbsp;Pfeil-nach-rechts</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Abbrechen der Aktion und Rückkehr zur letzten Stelle</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc-Taste</span></td></tr></tbody></table>

### Drag & Drop-Tastenkombinationen

Verwenden Sie die folgenden Tastaturbefehle, um Elemente per Drag & Drop – ohne Maus – zu verschieben.

| Aktion | Tastenkombinationen |
| --- | --- |
| Wechsel in den Drag & Drop-Modus | Drücken Sie die Eingabetaste für ein Ziel (z. B. Spalten) über das Kontextmenü. |
| Vorwärts bewegen | Nach-rechts\- oder Nach-unten\-Pfeiltaste |
| Rückwärts bewegen | Nach-links\- oder Nach-oben\-Taste |
| Element ablegen | Leertaste |
| Abbrechen | Esc-Taste |

### Tastenkombinationen für das Erstellen von Dashboards

Verwenden Sie die folgenden Tastaturbefehle, um Arbeitsblätter zum Dashboard hinzuzufügen und daraus zu entfernen, durch das Dashboard zu navigieren und auf Kontextmenüs in einem Dashboard zuzugreifen.

| Aktion | Tastenkombinationen |
| --- | --- |
| Wechseln zwischen Regionen, Zonen, Ziehpunkt und Zonenmenü | Tab oder Umschalt+Tab |
| Zone auswählen oder Auswahl aufheben, fokussierte Schaltfläche aktivieren | Leertaste |
| In Zoneninhalt wechseln, fokussierte Schaltfläche aktivieren | Eingabetaste |
| Den Zoneninhalt belassen, dann die Auswahl der Zone aufheben | Esc-Taste |
| Innerhalb von Zoneninhalten oder zwischen Zonenmenü-Schaltflächen navigieren | Pfeiltasten |
| Zonenkontextmenü öffnen | Strg+Eingabetaste |

## Interagieren mit Ansichten

Benutzer, die einen Link zu einer WCAG-konformen Visualisierung in Tableau Cloud oder Tableau Server gesendet haben, können mithilfe üblicherweise unterstützter WAI-ARIA-Standards für die Tastaturnavigation interagieren.Die folgende Tastaturnavigation gilt auch für eingebettete Ansichten.

### Alle Komponenten

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Fokus auf nächste Navigationskomponente verschieben | Tabulatortaste |
| Fokus auf vorherige Navigationskomponente verschieben | Umschalt + Tab |
| Schaltflächenaktivierung | Leertaste oder Eingabetaste |

### Navigationsbereich und Symbolleiste

Um das Navigationsfeld und die Symbolleiste zu überspringen, wählen Sie Zu Inhalt wechseln aus.

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Den Fokus auf die nächste Komponente im Navigationsbereich verschieben | Tabulatortaste |
| Den Fokus auf das nächste Element in der Symbolleiste verschieben | Rechts |
| Den Fokus auf das vorherige Element in der Symbolleiste verschieben | Links |
| Die in der Symbolleiste ausgewählte Schaltfläche aktivieren | Eingabetaste |
| Das Fenster mit Symbolleisten-Schaltflächen verlassen | Esc |
| In einem Fenster mit Symbolleisten-Schaltflächen den Fokus zwischen Komponenten wechseln | Tabulatortaste |
| In einem Fenster mit Symbolleisten-Schaltflächen den Fokus für Dropdown-Menüs wechseln | Pfeiltasten |
| Ein neues Menüelement in Dropdown-Menüs auswählen | Eingabetaste |
| In einem Benutzerauswahlfeld den Fokus zwischen Personen oder Gruppen wechseln | Nach-Oben/-Unten-Taste |
| Hinzugefügte Elemente in einem ausgewählten Symbolleistenfenster löschen oder entfernen | Entf-Taste |

### Symbolleistenfenster für benutzerdefinierte Ansichten

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Benutzerdefinierte Ansicht umbenennen | Strg + R |
| Benutzerdefinierte Standardansicht festlegen | Strg + D |
| Sichtbarkeit für andere aktivieren/deaktivieren | Strg + P |
| Ausgewählte benutzerdefinierte Ansicht löschen | Windows: Entf-Taste  
Mac OS: Fn + Löschen |

### Kommentarbereich

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Anwenden eines Kommentar-Snapshots auf die Ansicht | Eingabetaste oder Leertaste |
| Löschen von Kommentaren | Entf- oder Rücktaste |

### Blattregisterkarten

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Fokus auf vorherige Komponente verschieben | Nach links/Nach oben |
| Fokus auf nächste Komponente verschieben | Nach rechts/Nach unten |
| Zur fokussierten Registerkarte wechseln | Eingabetaste |

### Legenden

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Gewünschte Aktion</th><th>Tastenkombinationen</th></tr></thead><tbody><tr><td>Fokus auf vorherige Komponente verschieben</td><td>Nach oben</td></tr><tr><td>Fokus auf nächste Komponente verschieben</td><td>Nach unten</td></tr><tr><td>(Einzelne Spalte) Fokus auf die vorherige Komponente verschieben, (Mehrere Spalten) Fokus nach links verschieben</td><td>Links</td></tr><tr><td>Nach rechts: (Einzelne Spalte) Fokus auf die nächste Komponente verschieben, (Mehrere Spalten) Fokus nach rechts verschieben</td><td>Rechts</td></tr><tr><td>Fokus auf das erste Element verschieben</td><td>Home-Taste</td></tr><tr><td>Fokus auf das letzte Element verschieben</td><td>Ende</td></tr><tr><td>Elementauswahl umschalten</td><td>Leertaste</td></tr><tr><td><p>Hervorhebung ein- und ausschalten</p><p class="note"><b>Hinweis</b>: Dies ist die Tastenkombination für <span class="uicontrol">Ausgewählte Elemente hervorheben</span>.</p></td><td>Eingabetaste</td></tr><tr><td><p>Alle Elementauswahlen aufheben</p><p class="note"><b>Hinweis:</b> Um den Text eines Legendenelements mit einem höheren Kontrast anzuzeigen, wählen Sie das Legendenelement aus und schalten Sie "Hervorheben" ein und aus.</p></td><td>Esc</td></tr></tbody></table>

### Filter

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Fokus auf vorheriges Element verschieben | Nach links/Nach oben |
| Fokus auf nächstes Element verschieben | Nach rechts/Nach unten |
| Fokus auf das erste Element verschieben | Home-Taste |
| Fokus auf das letzte Element verschieben | Ende |
| Auswahl umschalten (Kontrollkästchen aktivieren bzw. deaktivieren, Optionsfelder auswählen bzw. nicht auswählen) | Leertaste |
| Änderungen übernehmen, wenn die Schaltflächen Abbrechen oder Übernehmen verfügbar sind | Eingabetaste |
| Änderungen auf die Standardeinstellungen zurücksetzen | Esc |

### Filtersteuerungen und Suche

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Fokus verschieben vom Filterelement auf Filtersteuerungsschaltflächen (Suche, Einzelwert (Liste)/Mehrere Werte (Liste), Einzelwert (Dropdown)/Mehrere Werte (Dropdown), Werte einschließen/ausschließen).Die Leertaste drücken, um eine Schaltfläche auszuwählen. | Umschalt + Tab |
| Fokus im Dropdown-Menü verschieben | Pfeiltasten |
| Auswählen eines Menüelements | Eingabetaste |
| Die Suchschaltfläche drücken und Suchbegriff eingeben | Leertaste |
| Drücken, um die Sucheingabe zu löschen.Die Esc-Taste erneut drücken, um die Suche zu verwerfen. | Esc |

### Parametersteuerelemente

#### Einzelwert (Liste)

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Fokus auf vorheriges Element verschieben | Nach links/Nach oben |
| Fokus auf nächstes Element verschieben | Nach rechts/Nach unten |
| Auswahl übernehmen und Parameterwert aktualisieren | Leertaste |

#### Einzelner Wert (Dropdown)

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Gewünschte Aktion</th><th>Tastenkombinationen</th></tr></thead><tbody><tr><td><p>Dropdown-Liste eingeklappt: Fokus auf vorheriges Element verschieben und für Wert übernehmen</p><p>Dropdown-Liste geöffnet: Fokus auf vorheriges Element verschieben und für Wert übernehmen, nicht für Wert übernehmen</p></td><td>Nach oben</td></tr><tr><td><p>Dropdown-Liste eingeklappt: Fokus auf nächstes Element verschieben und für Wert übernehmen</p><p>Dropdown-Liste geöffnet: Fokus auf nächstes Element verschieben und für Wert übernehmen, nicht für Wert übernehmen</p></td><td>Nach unten</td></tr><tr><td><p>Dropdown-Liste eingeklappt: Wertebereichsliste öffnen oder schließen</p><p>Dropdown-Liste geöffnet: Auswahl des fokussierten Elements übernehmen</p></td><td>Leertaste</td></tr><tr><td>Dropdown-Liste geöffnet: Wertebereichsliste einklappen, ohne eine Auswahl zu treffen</td><td>Esc</td></tr></tbody></table>

#### Schieberegler

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Vorheriges Element im Wertebereich anzeigen und übernehmen | Nach links/Nach oben |
| Nächstes Element im Wertebereich anzeigen und übernehmen | Nach rechts/Nach unten |

### Fenster "Daten anzeigen"

**Hinweis:** Die Tastenkombinationen für das Fenster "Daten anzeigen" sind in Tableau Cloud, Tableau Server und Tableau Desktop verfügbar.

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Gewünschte Aktion</th><th>Tastenkombinationen</th></tr></thead><tbody><tr><td>Den Fokus auf eine Visualisierung verschieben</td><td>In einem Dashboard oder einer Arbeitsmappe: die Eingabetaste drücken</td></tr><tr><td><p>Mit dem Fokus auf einer Visualisierung das Fenster <span class="uicontrol">Daten anzeigen</span> öffnen</p><p class="note"><b>Hinweis:</b> Möglicherweise muss auf Ihrem Screenreader die Eingabetaste zusammen mit Zusatztasten (Umschalt-, Strg-, Alt-, Cmd-Taste) betätigt werden.Sehen Sie in der Dokumentation für Ihren Screenreader nach.</p></td><td>Umschalttaste + Enter</td></tr><tr><td>Den Fokus auf eine beliebige Zelle im Datenraster setzen</td><td>Pfeiltasten</td></tr><tr><td>Zum Interagieren mit Zellen in einem Raster</td><td>Sie können mit den Pfeiltasten zur Zelle navigieren.Drücken Sie die Eingabetaste, um den Fokus auf ein Element innerhalb einer Zelle zu legen.Interagieren Sie dann mit dem Element mithilfe der Tastaturnavigation, beispielsweise der Eingabe- oder Leertaste.Um zum Navigationsmodus zurückzukehren, drücken Sie Esc.</td></tr><tr><td>Eine Spalte verschieben</td><td>Verwenden Sie im Datenraster die Pfeiltasten, um den Fokus auf eine Zelle in der gewünschten Spalte zu setzen.Drücken Sie die Eingabetaste, wählen Sie mithilfe der Nach-Unten-Taste die Option <span class="uicontrol">Nach links verschieben</span> oder <span class="uicontrol">Nach rechts verschieben</span> aus, und drücken Sie dann die Eingabetaste.</td></tr><tr><td>Nach Spalte sortieren</td><td>Verwenden Sie im Datenraster die Pfeiltasten, um den Fokus auf eine Zelle in der gewünschten Spalte zu setzen.Drücken Sie die Eingabetaste, wählen Sie mithilfe der Nach-Unten-Taste die Option <span class="uicontrol">Aufsteigend sortieren</span> oder <span class="uicontrol">Absteigend sortieren</span> aus, und drücken Sie dann die Eingabetaste.</td></tr><tr><td>Eine Spalte entfernen</td><td>Verwenden Sie im Datenraster die Pfeiltasten, um den Fokus auf eine Zelle in der gewünschten Spalte zu setzen.Drücken Sie die Eingabetaste, wählen Sie mithilfe der Nach-Unten-Taste die Option <span class="uicontrol">Entfernen</span> aus, und drücken Sie dann die Eingabetaste.</td></tr><tr><td>Den Fokus auf eine andere Datentabelle verschieben</td><td>Drücken Sie die Tabulatortaste, um den Fokus auf die Registerkarte <span class="uicontrol">Zusammenfassung</span> zu setzen.Verwenden Sie die Nach-Unten-Taste, um den Fokus auf die gewünschte Datentabelle im Bereich <span class="uicontrol">Registerkarten</span> zu setzen.</td></tr><tr><td>Die Anzahl der Zeilen bearbeiten</td><td>Drücken Sie die Tabulatortaste, um den Fokus auf das Feld "Zeilenanzahl" zu verschieben.Geben Sie die gewünschte Zeilenanzahl ein und drücken Sie dann die Eingabetaste.</td></tr><tr><td>Aliase ein- oder ausblenden</td><td>Drücken Sie die Tabulatortaste, um den Fokus auf die Schaltfläche <span class="uicontrol">Einstellungen</span> zu setzen.Drücken Sie die Eingabetaste, um Aliase anzuzeigen, und drücken Sie die Eingabetaste erneut, um Aliase auszublenden.</td></tr><tr><td>Felder hinzufügen oder entfernen</td><td>Drücken Sie die Tabulatortaste, um den Fokus auf die Schaltfläche <span class="uicontrol">Felder anzeigen</span> zu setzen.Drücken Sie die Eingabetaste, um eine Liste der Felder in der Datenquelle anzuzeigen.Verwenden Sie die Pfeiltasten, um den Fokus zwischen den einzelnen Feldnamen zu wechseln.Drücken Sie die Eingabetaste, um alle unerwünschten Felder aus dem Datenraster zu entfernen.Wenn Sie Felder dem Datenraster wieder hinzufügen möchten, drücken Sie die Eingabetaste auf dem gewünschten Feld, um es erneut auszuwählen.</td></tr><tr><td>Die Daten so herunterladen, wie sie im Fenster <span class="uicontrol">Daten anzeigen</span> angezeigt werden</td><td>Drücken Sie die Tabulatortaste, um den Fokus auf die Schaltfläche <span class="uicontrol">Herunterladen</span> zu setzen, und drücken Sie dann die Eingabetaste.Eine CSV-Datei, die Ihre angepasste Ansicht der Daten enthält, wird in Ihrem Browser heruntergeladen.</td></tr><tr><td>Das Fenster <span class="uicontrol">Daten anzeigen</span> schließen</td><td>Windows: ALT+F4<br>Mac OS: Cmd+W</td></tr></tbody></table>

Das Fenster Daten anzeigen enthält mehrere Registerkarten, auf denen Sie die Daten anpassen können, die angezeigt werden.

![Beispiel für eine Tabelle, die im Fenster "Daten anzeigen" angezeigt wird, inklusive Textboxen, welche die Reihenfolge der Registerkarten angeben](/tableau/current/de-de/pro/desktop/de-de/Img/access_viewdata_tabstops.png)

- **A** – Ausgewählte Zelle innerhalb des Datenrasters
- **B** – Registerkartenbereich, erweitern/reduzieren
- **C** – Registerkartenbereich, aktuelle Auswahl
- **D** – Feld Zeilenanzahl
- **E** – Schaltfläche Einstellungen
- **F** – Schaltfläche Felder anzeigen
- **G** – Schaltfläche Herunterladen

### Kopfzeilen von Visualisierungen

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Gewünschte Aktion</th><th>Tastenkombinationen</th></tr></thead><tbody><tr><td>Den Fokus auf eine Visualisierung verschieben</td><td>In einem Dashboard oder einer Arbeitsmappe: die Eingabetaste drücken</td></tr><tr><td>Mit dem Fokus auf einer Visualisierung: zu der linken, oberen, rechten oder unteren Kopfzeile wechseln</td><td>Pfeiltasten</td></tr><tr><td>In einer Kopfzeile navigieren</td><td>Eingabetaste</td></tr><tr><td><p>Innerhalb einer Kopfzeile oder verschachtelten Kopfzeile navigieren</p></td><td>Pfeiltasten</td></tr><tr><td>Hervorhebung von Kopfzeilen ein-/ausschalten</td><td>Leertaste</td></tr><tr><td>Eine Kopfzeile wieder verlassen</td><td>Esc</td></tr></tbody></table>

### Beispiel: Navigieren in einer Ansicht in Tableau Cloud oder Tableau Server

In diesem Beispiel wird gezeigt, wie Sie über die Tastaturnavigation in einer Ansicht navigieren und mit ihr interagieren können.

1. Drücken Sie die Tabulatortaste, um den Fokus auf die Visualisierung zu setzen.
    
    **Hinweis:** Mithilfe der Schaltfläche Zu Inhalt wechseln können Sie den Navigationsbereich und die Symbolleiste überspringen.Um direkt auf die Ansichtsseite zu gelangen, drücken Sie die Eingabetaste, um Zu Inhalt wechseln auszuwählen.
    
    ![Schaltfläche "Zu Inhalt wechseln"](/tableau/current/de-de/pro/desktop/de-de/Img/Skip_to_content.png)
    
    **Hinweis:** In einer Arbeitsmappe mit mehreren Blattregisterkarten drücken Sie die Tabulatortaste, um den Fokus auf den Bereich Registerkarten zu verschieben, und verwenden Sie dann die Pfeiltasten, um den Fokus zwischen den einzelnen Registerkarten zu wechseln.Drücken Sie anschließend die Eingabetaste oder die Leertaste, um ein bestimmtes Blatt zu öffnen.
    
    ![Ein blauer Rahmen um eine Visualisierung, der angibt, dass sich der Fokus auf der Visualisierung befindet](/tableau/current/de-de/pro/desktop/de-de/Img/access_vizfocus.png)
    
    In dieser Abbildung wird der Visualisierungsbereich in einem Blatt gezeigt.Eine blaue Umgrenzung weist auf den Fokus hin.
2. Navigieren Sie zu Filtern und Legenden in der Ansicht, indem Sie die Tabulatortaste drücken.
    
    Zum Ändern einer Filtereinstellung drücken Sie die Tabulatortaste, um den Fokus auf den Filter zu verschieben, und drücken dann die Pfeiltasten, um zwischen den einzelnen Elementen zu wechseln.
    
    - Drücken Sie die Leertaste, um die Elementauswahl umzuschalten.
    - Bei Dropdown-Filtern: Drücken Sie die Eingabetaste, um Filteränderungen zu übernehmen.Drücken Sie die Esc-Taste, um vorgenommene Änderungen auf die Standardeinstellungen wieder zurückzusetzen.
    
    Zum Hervorheben von Elementen in einer Legende drücken Sie die Tabulatortaste, um den Fokus auf die Legende zu verschieben, und drücken dann die Pfeiltasten, um zwischen den einzelnen Elementen zu wechseln.
    
    - Drücken Sie die Leertaste, um die Elementauswahl umzuschalten.
        
        **Hinweis:** Um den Text eines Legendenelements mit einem höheren Kontrast anzuzeigen, wählen Sie das Legendenelement aus und schalten Sie "Hervorheben" ein und aus.
    - Drücken Sie die Eingabetaste, um die ausgewählten Legendenelemente in der Ansicht hervorzuheben.Drücken Sie die Eingabetaste erneut, um die Markierung aufzuheben.
    - Drücken Sie die Esc-Taste, um alle ausgewählten Elemente wieder aufzuheben.
    
    In der Tabelle der Tastenkombinationen am Anfang dieses Artikels werden die Tastenkombinationen für Legenden und Filter aufgelistet.
3. Um auf die zugrunde liegenden Daten zuzugreifen, die von Ihrem Screenreader gelesen werden können, verschieben Sie den Fokus mithilfe der Tabulatortaste auf den Visualisierungsbereich, und drücken Sie dann die Eingabetaste.
    
    **Hinweis**: Möglicherweise muss auf Ihrem Screenreader die Eingabetaste zusammen mit Zusatztasten (Umschalt-, Strg-, Alt-, Cmd-Taste) betätigt werden.Lesen Sie die Einzelheiten in der Dokumentation zu Ihrem Screenreader nach.
    
    ![Ein blauer Rahmen um eine Visualisierung, der angibt, dass sich der Fokus auf der Visualisierung befindet](/tableau/current/de-de/pro/desktop/de-de/Img/access_viewfocus.png)
    
    Das Fenster **Daten anzeigen** wird in einem neuen Browser-Fenster geöffnet.
    
    ![Beispiel für eine Tabelle, die im Fenster "Daten anzeigen" auf der Registerkarte "Zusammenfassung" angezeigt wird](/tableau/current/de-de/pro/desktop/de-de/Img/access_viewdata_summary.png)
    
    Der Fokus im Fenster "Daten anzeigen" liegt auf der ersten Zelle des Datenrasters.Verwenden Sie die Pfeiltasten, um den Fokus auf eine beliebige Zelle im Datenraster zu verschieben.
    
    Wenn der Fokus auf einer Zelle liegt, drücken Sie die Eingabetaste, um das Kontextmenü zum Verschieben, Sortieren oder Entfernen einer Spalte zu öffnen.
    
    ![Beispiel für eine Tabelle, die auf der Registerkarte "Zusammenfassung" des Fensters "Daten anzeigen" mit eingeblendetem Kontextmenü angezeigt wird](/tableau/current/de-de/pro/desktop/de-de/Img/access_viewdata_columncontext.png)
    
    Um den Fokus auf den Bereich Registerkarten zu verschieben, drücken Sie die Tabulatortaste.Um den Bereich zu erweitern oder zu reduzieren, drücken Sie die Eingabetaste.
    
    Wenn Sie die in der Tabelle angezeigten Daten ändern möchten, drücken Sie die Tabulatortaste, um den Fokus innerhalb des Bereichs Registerkarten zu verschieben.Verwenden Sie die Pfeiltasten, um den Fokus auf eine bestimmte Datentabelle zu setzen, und drücken Sie die Eingabetaste.
    
    Drücken Sie die Tabulatortaste, um den Fokus auf das Feld Zeilenanzahl zu verschieben.Um die Zeilenanzahl zu bearbeiten, geben Sie die gewünschte Zeilennummer ein und drücken Sie die Eingabetaste.
    
    Drücken Sie die Tabulatortaste, um den Fokus auf die Schaltfläche Einstellungen zu setzen.Drücken Sie die Eingabetaste, um Aliase anzuzeigen, und drücken Sie die Eingabetaste erneut, um Aliase auszublenden.
    
    Drücken Sie die Tabulatortaste, um den Fokus auf die Schaltfläche Felder anzeigen zu setzen.Drücken Sie die Eingabetaste, um eine Liste der Felder in der Datenquelle anzuzeigen.Verwenden Sie die Pfeiltasten, um den Fokus zwischen den einzelnen Feldnamen zu wechseln.Drücken Sie die Eingabetaste, um die Auswahl von Feldern im Datenraster umzuschalten.
    
    ![Beispiel für eine Tabelle, die auf der Registerkarte "Zusammenfassung" des Fensters "Daten anzeigen" mit eingeblendetem Menü "Felder anzeigen" angezeigt wird](/tableau/current/de-de/pro/desktop/de-de/Img/access_viewdata_showfields.png)
    
    Drücken Sie die Tabulatortaste, um den Fokus auf die Schaltfläche Herunterladen zu setzen.Drücken Sie die Eingabetaste.Eine CSV-Datei, die Ihre angepassten Daten enthält, wird in Ihrem Browser heruntergeladen.
    
    **Hinweis:** In dem von Ihnen verwendeten Webbrowser ist möglicherweise eine andere Tastenkombination erforderlich, um heruntergeladene Dateien zu öffnen.Genauere Informationen dazu finden Sie in der Dokumentation für Ihren Webbrowser.
    
    Drücken Sie die Tastenkombination ALT+F4 (Windows) bzw. Cmd+W (Mac OS), um das Fenster Daten anzeigen zu schließen.
4. Verschieben Sie zum Zugriff auf die Schaltflächen in der Symbolleiste den Fokus mit der Tabulatortaste auf den Symbolleistenbereich. Verwenden Sie dann die rechte Pfeiltaste, um zur nächsten Schaltfläche der Symbolleiste zu wechseln.
    
    Drücken Sie die Eingabetaste, um die Schaltfläche "Kommentare" in der Symbolleiste zu aktivieren.
    
    Geben Sie Ihren Kommentar in das Feld Kommentar hinzufügen ein.Um Ihrem Kommentar einen Snapshot hinzuzufügen, verwenden Sie die Tabulatortaste, um den Fokus auf die Schaltfläche "Snapshot" zu setzen.Drücken Sie die Eingabetaste, um einen Snapshot hinzuzufügen.Drücken Sie die Tabulatortaste, um den Fokus auf die Schaltfläche Posten zu setzen.Drücken Sie die Eingabetaste, um den Kommentar hinzuzufügen.
    
    Drücken Sie die Tabulatortaste, um zwischen den Optionen in dem Fenster der Schaltflächen zu wechseln, wozu auch das Schließen des Fensters gehört.

## Verwalten von Inhalt

Verwenden Sie die folgenden Tastaturinteraktionen, um Inhalte in Tableau Server oder Tableau Cloud zu verwalten.

### Organisieren Ihrer Favoriten oder Sammlungen

Auf Ihrer Favoritenseite oder in Sammlungen, die Ihnen gehören, können Sie Elemente verschieben, wenn Inhalte in der Rasteransicht angezeigt werden.Die Reihenfolge, in der Sie Elemente anordnen, wird im Menü "Sortieren nach" als benutzerdefinierte Reihenfolge angezeigt.Weitere Informationen finden Sie unter [Markieren von Favoriten](https://help.tableau.com/current/pro/desktop/de-de/favorites.htm).

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Element greifen | Windows: Alt+Nach-Oben-Taste; Mac OS: Option+Nach-Oben-Taste |
| Verschieben des Elements nach links | Links |
| Verschieben des Elements nach rechts | Rechts |
| Bewegung rückgängig machen | Esc-Taste oder Tabulatortaste |
| Element loslassen | Windows: Alt+Nach-Unten-Taste; Mac OS: Option+Nach-Unten-Taste |

## Interagieren mit Tableau Pulse

### Bearbeiten von Tableau Pulse-Definitionen

Beim Erstellen oder Bearbeiten einer Metrikdefinition in Tableau Pulse können Sie mithilfe der Tastatur innerhalb der Schritte navigieren und Schritte überspringen.

![Schritte für eine Tableau Pulse-Definition](/tableau/current/de-de/pro/desktop/de-de/Img/pulse_edit_definition_stepper.png)

| Gewünschte Aktion | Tastenkombinationen |
| --- | --- |
| Zum nächsten Schritt in der Liste der Schritte gehen | Nach rechts/Nach unten |
| Zum vorherigen Schritt in der Liste der Schritte wechseln | Nach links/Nach oben |
| Ausgewählten Schritt öffnen | Eingabetaste |
| Zurück zur Liste der Schritte | Esc |
| Zur Schaltfläche „Speichern“ oder zur nächsten Schaltfläche springen | Windows: Strg+Umschalt+Eingabetaste  
Mac OS: Befehl+Umschalt+Eingabetaste |
| Zur Schaltfläche „Abbrechen“ springen | Windows: Strg+Umschalt+Rücktaste  
Mac OS: Befehl+Umschalt+Entf-Taste |