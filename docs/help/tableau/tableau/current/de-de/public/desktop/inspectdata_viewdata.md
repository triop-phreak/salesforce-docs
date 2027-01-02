---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c107856954bce8302019363194a89920388e76e4a637519fdd95e34eb679cc94
title: Anzeigen von zugrunde liegenden Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/inspectdata_viewdata.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/inspectdata_viewdata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d2f6b05bab86a82f717ecc56a8aa90ae66d03b5c40c5e476544b99614466192
description: Use the View Data window to see the underlying data behind marks and views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Anzeigen von zugrunde liegenden Daten

Wenn Sie eine Tableau-Visualisierung sehen, fragen Sie sich, welche Daten den einzelnen Markierungen oder sogar der gesamten Visualisierung zugrunde liegen?Eine typische Visualisierung enthält aggregierte Kennzahlen, die auf der Struktur der Dimensionen in der Ansicht basieren.Jeder Markierung, die Sie in einer Visualisierung sehen, liegen Spalten- und Zeilendaten zugrunde.Das Fenster für die Datenansicht zeigt diese Daten in einem Tabellenformat an, das sich auf die aktuelle Auswahl oder die aktuelle Ansicht bezieht.

Wenn Sie über die erforderlichen Berechtigungen verfügen, können Sie die zugrunde liegenden Daten in einem Arbeitsblatt, in Blättern eines Dashboards oder auf der Seite "Datenquelle" anzeigen.Im Arbeitsblatt können Sie das Fenster für die Datenansicht [anpassen](#CustomizeView) und diese angepasste Ansicht im CSV-Format [herunterladen](#DownloadAll).

**Hinweis**: Beachten Sie, dass die benutzerdefinierten Sortierergebnisse nicht in den heruntergeladenen Daten enthalten sind.

Standardmäßig zeigt das Fenster für die Datenansicht bis zu 10.000 Datenzeilen in Tableau Desktop und bis zu 200 Datenzeilen in Tableau Cloud und Tableau Server an.

**Hinweis**: Spalten werden im Fenster „Daten anzeigen“ möglicherweise unterschiedlich angezeigt, und die Spaltenreihenfolge kann anders ausfallen, wenn Sie sie in das CSV-Format exportieren.In Tableau, Version 2022.1, und höheren Versionen können Sie die Spaltenreihenfolge manuell anpassen, bevor Sie die Daten exportieren.  
  
Diese Änderung der Art und Weise, wie die Spaltenreihenfolge im Fenster "Daten anzeigen" behandelt wird, ist erforderlich, um Beziehungen und logische Tabellen zu unterstützen.Wenn Sie Skripts verwenden, die von einer benutzerdefinierten Spaltenreihenfolge abhängen, empfehlen wir die Verwendung der Tableau-Erweiterungs-API für "Daten anzeigen", um zugrunde liegende Daten im CSV-Format herunterzuladen.

## Hier können Sie das Fenster für die Datenansicht öffnen

Die Daten, die im Fenster für die Datenansicht angezeigt werden, variieren je nach Kontext, in dem Sie das Fenster öffnen.

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 280px;"></colgroup><thead><tr><th>Kontext</th><th>Bereich</th><th>Wie?</th></tr></thead><tbody><tr><td><p><b>Arbeitsblatt: Ausgewählte Markierung oder Markierungen</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Wenn Sie in einem Arbeitsblatt eine oder mehrere Markierungen auswählen und dann "Daten anzeigen" aus dem QuickInfo-Menü wählen, werden die zugrunde liegenden Daten angezeigt, die sich auf die einzelne Markierung oder eine Gruppe von Markierungen beziehen.</p><p><b>Hinweis</b>: Die Option <span class="uicontrol">Befehlsschaltflächen einbeziehen</span> muss für QuickInfos ausgewählt sein, damit die Schaltfläche "Daten anzeigen" verfügbar ist.</p><p>Diese Ansicht kann angepasst und heruntergeladen werden.</p></td><td><p>Wählen Sie eine oder mehrere Markierungen in der Ansicht aus und wählen Sie dann im QuickInfo-Menü <span class="uicontrol">Daten anzeigen</span> aus.</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_commandbutton.png" alt="Auf einer Visualisierung wird eine Markierung ausgewählt, wodurch ein Menü geöffnet wird.Das Symbol zum Anzeigen von Daten (eine Tabelle) ist hervorgehoben."></p></td></tr><tr><td><p><b>Datenquellenseite: Pro Tabelle</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Auf der Seite "Datenquelle" können Sie für jede in der Datenquelle aufgeführte Tabelle (linker Bereich) die Datenansicht öffnen.</p><p>Sie können Spalten in dieser Ansicht verschieben und sortieren, aber Sie können die Daten nicht herunterladen.</p></td><td><p>Wählen Sie "Daten anzeigen" neben einer Tabelle im linken Bereich der Seite "Datenquelle" aus.</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_datasource.png" alt="Buch ist ausgewählt, das Symbol „Daten anzeigen“ (eine Tabelle) ist hervorgehoben."></p><p>Sie können das Fenster für die Datenansicht für benutzerdefinierte SQL auch anzeigen, indem Sie im Dialogfeld "Benutzerdefiniertes SQL" auf <span class="uicontrol">Ergebnisvorschau</span> klicken.</p></td></tr><tr><td><p><b>Arbeitsblatt: Schaltfläche "Herunterladen" in der Symbolleiste</b></p><p>Tableau Cloud und Tableau Server</p></td><td><p>Wenn Sie in einem Arbeitsblatt (im Anzeige- oder Bearbeitungsmodus) Daten aus dem Menü der Schaltfläche "Herunterladen" auswählen, werden alle zugrunde liegenden Daten angezeigt, die in einer Visualisierung verwendet werden.</p><p>In einem Dashboard können die zugrunde liegenden Daten auf der Grundlage des ausgewählten Arbeitsblatts angezeigt werden.Wählen Sie ein Blatt im Dashboard aus, bevor Sie auf die Schaltfläche "Herunterladen" klicken, damit die Option "Daten" verfügbar ist.</p><p>Diese Ansicht kann angepasst und heruntergeladen werden.</p></td><td><p>Wählen Sie im Menü der Schaltfläche "Herunterladen" die Option <span class="uicontrol">Daten</span> aus.</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_open_web.png" alt="Ein Cursor wählt „Daten“ aus dem Dropdown-Menü „Download“ aus."></p></td></tr><tr><td><p><b>Arbeitsblatt: Datenbereich</b></p><p>Nur <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Wenn Sie in einem Arbeitsblatt oben im Datenbereich die Option "Daten anzeigen" auswählen, werden tabellarische Daten für jedes Feld in der Datenquelle, aufgelistet nach Tabellen, angezeigt.</p><p>Diese Ansicht kann angepasst und heruntergeladen werden.</p></td><td><p>Klicken Sie im Datenbereich neben dem Suchfeld auf die Schaltfläche "Daten anzeigen".</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_datapane_open.png" alt="Das Symbol „Daten anzeigen“ (eine Tabelle) neben der Suchleiste und dem Filtersymbol."></p></td></tr><tr><td><p><b>Arbeitsblatt: Menü "Analyse"</b></p><p>Nur <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Wenn Sie in einem Arbeitsblatt die Option "Daten anzeigen" aus dem Menü "Analyse" auswählen, werden alle zugrunde liegenden Daten angezeigt, die in einer Visualisierung verwendet werden. Die entsprechende(n) Tabelle(n) für die in der Visualisierung verwendeten Kennzahlen sind im Bereich "Registerkarten" aufgeführt.</p><p>Diese Ansicht kann angepasst und heruntergeladen werden.</p></td><td><p>Wählen Sie im Menü "Analyse" die Option <span class="uicontrol">Daten anzeigen</span> aus.</p><p>Bei Visualisierungen, die keine Texttabellen sind, können Sie auch mit der rechten Maustaste auf die Ansicht klicken und dann <span class="uicontrol">Daten anzeigen</span> auswählen.</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_rtclk.png" alt="Im Menü „Analyse“ ist „Daten anzeigen“ hervorgehoben."></p></td></tr><tr><td><b>Dashboard: Menü „Analyse“</b><p>Nur <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Wenn Sie auf einem Dashboard im Menü „Analyse“ die Option „Daten anzeigen“ auswählen, werden alle zugrunde liegenden Daten angezeigt, die von dem aktuell ausgewählten Blatt verwendet werden.Wenn aktuell kein Blatt aktiv ist, werden die Daten des standardmäßigen Blattes angezeigt.Die zugehörigen Tabellen für in der Visualisierung verwendete Kennzahlen sind im Bereich „Registerkarten“ aufgelistet.</p><p>Diese Ansicht kann angepasst und heruntergeladen werden.</p></td><td><p>Wählen Sie im Menü "Analyse" die Option <span class="uicontrol">Daten anzeigen</span> aus.</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_dashboard.png" alt="Das Dialogfeld „Daten anzeigen“ überlagert ein Dashboard, und das ausgewählte Blatt entspricht den Daten, die im Dialogfeld angezeigt werden"></p><p>Beachten Sie den dunkleren Rand um das Blatt <b>Bestelldetails</b>, der darauf hinweist, dass das Blatt im Dashboard ausgewählt wurde, und im Dialogfeld „Daten anzeigen“ wird es als <b>Bestelldetails</b> angezeigt.</p></td></tr></tbody></table>

## Öffnen von "Daten anzeigen" in einem Arbeitsblatt

Wenn Sie die Datenansicht in einem Arbeitsblatt öffnen, können Sie die Anzeige des Fensters für die Datenansicht anpassen und diese angepasste Ansicht herunterladen.

Das Fenster für die Datenansicht zeigt mehrere Registerkarten auf der linken Seite des Fensters an.Die Anzahl der Registerkarten und die Art der Registerkarten hängen vom aktuellen Bereich ab.

- Auf der Registerkarte Zusammenfassung werden die Dimensionen angezeigt, die die Ansicht definieren, sowie die aggregierte(n) Kennzahl(en), die die Markierung bildet bzw. bilden.  
    Wenn mehr als ein kontinuierliches Datumsfeld in einer Ansicht verwendet wird, werden die Zeilen für Feldwerte nicht in den Zusammenfassungsdaten zusammengeführt.Dieses Verhalten gilt im Allgemeinen für kontinuierliche Dimensionen, tritt jedoch am häufigsten bei Datumsfeldern auf.
- Eine Registerkarte für jede Tabelle, aus der eine Kennzahl in der Ansicht vorhanden ist, auf der alle Felder aus dieser Tabelle angezeigt werden.Die Registerkarte Vollständige Daten wird für einzelne Tabellendatenquellen angezeigt.  
    Um alle Felder anzuzeigen, wählen Sie (Alle) unter Felder anzeigen aus.Wenn (Alle) ausgewählt ist, werden auf jeder Registerkarte auch alle Dimensionen angezeigt, welche die Ansicht definieren, unabhängig davon, aus welcher Tabelle sie stammen.
- Feldnamen werden als Spaltenüberschriften angezeigt.Bewegen Sie den Mauszeiger in die Nähe des oberen Rands einer Spalte, um das Dropdown-Menü und die Schaltfläche "Sortieren" anzuzeigen.Sie können auch irgendwo in eine Spaltenüberschrift klicken, um das Dropdown-Menü anzuzeigen.
- Einige in der Ansicht verwendete Berechnungen können auch auf Registerkarten angezeigt werden:
    - Nicht zu einer Tabelle im Datenbereich gehörende Berechnungen, etwa aggregierte Berechnungen oder Berechnungen, die Tabellen umfassen.
    - LOD-Berechnungen (nur `FIXED` oder `INCLUDE`), auch wenn sie sich in einer Tabelle im Datenbereich befinden.Ad-hoc-LOD-Berechnungen werden in "Daten anzeigen" nicht angezeigt.
    - Neben dem Wert der Berechnung an sich werden alle in der Berechnung verwendeten relevanten Felder angezeigt, unabhängig von der zugehörigen ursprünglichen Tabelle.

### Öffnen von "Daten anzeigen" in einer Visualisierung für eine oder mehrere Markierungen

Klicken Sie auf eine Markierung, um ihre QuickInfo anzuzeigen.Klicken Sie im QuickInfo-Menü auf das Symbol "Daten anzeigen" ![Das Symbol „Daten anzeigen“ (eine vereinfachte Darstellung einer Tabelle).](/tableau/current/de-de/public/desktop/de-de/Img/viewdata_icon_solo.png).Sie können auch mehrere Markierungen gleichzeitig auswählen und dann im QuickInfo-Menü auf "Daten anzeigen" klicken, um die kombinierten Ergebnisse von "Daten anzeigen" anzuzeigen.

![Auf einer Visualisierung wird eine Markierung ausgewählt, wodurch ein Menü geöffnet wird.Das Symbol zum Anzeigen von Daten (eine Tabelle) ist hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/viewdata_commandbutton.png)

**Hinweis**: Die Option Befehlsschaltflächen einbeziehen muss für QuickInfos in der Visualisierung ausgewählt sein, damit die Schaltfläche "Daten anzeigen" verfügbar ist.

### Öffnen von "Daten anzeigen" für die gesamte Ansicht

#### Tableau Cloud und Tableau Server

Um die zugrunde liegenden Daten für die gesamte Ansicht im Anzeige- oder Bearbeitungsmodus anzuzeigen, klicken Sie in der Symbolleiste auf die Schaltfläche Herunterladen und wählen Sie dann Daten aus.Stellen Sie sicher, dass in der Ansicht keine Markierungen ausgewählt sind, andernfalls werden die Daten auf Ihre Auswahl beschränkt.

In einem Dashboard können die zugrunde liegenden Daten auf der Grundlage des ausgewählten Arbeitsblatts angezeigt werden.Wählen Sie ein Blatt im Dashboard aus, bevor Sie auf die Schaltfläche "Herunterladen" klicken, damit die Option "Daten" verfügbar ist.

![Ein Cursor wählt „Daten“ aus dem Dropdown-Menü „Download“ aus.](/tableau/current/de-de/public/desktop/de-de/Img/viewdata_open_web.png)

#### Tableau Desktop

Um die zugrunde liegenden Daten für die gesamte Ansicht anzuzeigen, wählen Sie Daten anzeigen im Menü Analyse aus.Das Fenster "Daten anzeigen" wird mit ähnlichen Ergebnissen für die Anzeige von Daten für eine Markierung angezeigt, aber stattdessen zeigt es alle Daten an, die in der Ansicht verwendet werden.

### Öffnen von "Daten anzeigen" für den Datenbereich

Um die zugrundeliegenden Daten für jedes Feld in der Datenquelle, aufgelistet nach Tabellen, anzuzeigen, klicken Sie auf das Symbol "Daten anzeigen" ![Das Symbol „Daten anzeigen“ (eine vereinfachte Darstellung einer Tabelle).](/tableau/current/de-de/public/desktop/de-de/Img/viewdata_icon_solo.png) oben im Datenbereich neben dem Suchfeld.

![Das Symbol „Daten anzeigen“ (eine Tabelle) neben der Suchleiste und dem Filtersymbol.](/tableau/current/de-de/public/desktop/de-de/Img/viewdata_datapane_open.png)

Sie können „Daten anzeigen“ für den Datenbereich nur in Tableau Desktop öffnen.

## Öffnen von "Daten anzeigen" auf der Datenquellenseite

Das Fenster "Daten anzeigen" kann pro Tabelle für die Datenquelle geöffnet werden.Das Anzeigen von Daten für die Datenquelle vor oder während der Analyse kann nützlich sein, um Ihnen einen Eindruck vom Umfang der einzelnen Tabellen, ihren Feldern und deren Werten sowie einen allgemeinen Eindruck von den Daten zu vermitteln.

Wenn Sie "Daten anzeigen" auf der Datenquellenseite öffnen, können Sie die Feldspalten im Fenster "Daten anzeigen" verschieben und sortieren, aber Sie können die Daten nicht herunterladen.

Zeigen Sie auf der Datenquellenseite mit der Maus auf eine Tabelle oder ein Blatt im linken Bereich, um das Symbol "Daten anzeigen" ![Das Symbol „Daten anzeigen“ (eine vereinfachte Darstellung einer Tabelle).](/tableau/current/de-de/public/desktop/de-de/Img/viewdata_icon_solo.png) anzuzeigen. Klicken Sie dann auf das Symbol.

![Buch ist ausgewählt, das Symbol „Daten anzeigen“ (eine Tabelle) ist hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/viewdata_datasource.png)

Im Fenster "Daten anzeigen" werden die Daten für diese Tabelle angezeigt.

## Anpassen des Fensters "Daten anzeigen"

Alle Anpassungsoptionen sind verfügbar, wenn Sie "Daten anzeigen" in einem Arbeitsblatt öffnen und werden für heruntergeladene Daten verwendet.

Die von Ihnen vorgenommenen Anpassungen bleiben bestehen, bis Sie das Fenster "Daten anzeigen" schließen.Durch Schließen des Fensters "Daten anzeigen" werden alle Anpassungen verworfen.

**Hinweis**: Auf der Datenquellenseite sind die Sortierung und das Verschieben von Feldern die einzigen verfügbaren Optionen für "Daten anzeigen".

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><thead><tr><th>Option</th><th>Wie?</th><th>Hierbei gilt</th></tr></thead><tbody><tr><td><p><b>Feldspalten ein- oder ausblenden</b></p></td><td><p>Klicken Sie auf <span class="uicontrol">Felder anzeigen</span> und aktivieren oder deaktivieren Sie einen Feldnamen.Um alle Felder anzuzeigen, wählen Sie <span class="uicontrol">(Alle)</span>.</p><p>Felder werden rechts neben den aktuell angezeigten Feldern hinzugefügt.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_showfields.png" alt="Die Schaltfläche „Felder anzeigen“ ist ausgewählt und Werte werden aufgelistet.Einige Felder sind markiert."></p></td></tr><tr><td><p><b>Feldspalten verschieben</b></p></td><td><p>Wählen Sie eine oder mehrere Feldspalten aus und klicken Sie dann auf den Rechts- oder Linkspfeil oben im Fenster.Oder wählen Sie das Dropdown-Menü aus und klicken Sie auf <span class="uicontrol">Nach rechts verschieben</span> und <span class="uicontrol">Nach links verschieben</span>.</p><p class="note"><b>Tipp</b>: Um nicht benachbarte Spalten zu gruppieren, drücken Sie die Strg-Taste, während Sie die Spalten markieren, und verschieben Sie dann die markierten Spalten nach links oder rechts.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_move.png" alt="Eine Tabellenspalte ist ausgewählt.Ein Dropdown-Menüpfeil ist hervorgehoben und Symbole zum Verschieben von Spalten sind hervorgehoben.Es gibt auch ein Textmenü mit Optionen zum Verschieben von Spalten."></p></td></tr><tr><td><p><b>Feldspalten entfernen</b></p></td><td><p>Markieren Sie eine Feldspalte und wählen Sie dann aus dem Dropdown-Menü <span class="uicontrol">Entfernen</span> aus.Oder klicken Sie auf <span class="uicontrol">Felder anzeigen</span> und deaktivieren Sie das Feld, um seine Spalte zu entfernen.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_remove.png" alt="Eine Spalte ist ausgewählt und das Dropdown-Menü ist hervorgehoben.Die Option „Entfernen“ ist hervorgehoben."></p></td></tr><tr><td><p><b>Sortieren von Daten</b></p></td><td><p>Bewegen Sie den Mauszeiger in die Nähe des oberen Rands einer Spalte, um die Schaltfläche "Sortieren" anzuzeigen.Klicken Sie auf die Schaltfläche "Sortieren", um die Sortierung zu ändern.</p><p>Klicken Sie optional auf das Dropdown-Menü und wählen Sie <span class="uicontrol">Aufsteigend sortieren</span> oder <span class="uicontrol">Absteigend sortieren</span> aus.</p><p class="note"><b>Hinweis</b>: Beachten Sie, dass die benutzerdefinierten Sortierergebnisse nicht in den heruntergeladenen Daten enthalten sind.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_sort.png" alt="Es wird eine Tabelle mit Autorendaten angezeigt.Oben in der Spalte „Geburtstag des Autors“ ist das Sortiersymbol hervorgehoben."></p></td></tr><tr><td><p><b>Die maximale Anzahl angezeigter Zeilen bearbeiten</b></p></td><td><p>Standardmäßig werden im Fenster „Daten anzeigen“ maximal die ersten 10.000 Datenzeilen in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> und die ersten 200 Datenzeilen in Tableau Cloud und Tableau Server angezeigt.</p><p>Sie können die maximale Anzahl der im Fenster "Daten anzeigen" angezeigten Zeilen erhöhen oder verringern.Diese Einstellung hat keine Auswirkung auf die Anzahl der exportierten Zeilen, wenn Sie auf die Schaltfläche <span class="uicontrol">Herunterladen</span> klicken.</p><p>Klicken Sie in das Feld für die Anzahl der Zeilen, um es zu bearbeiten.Klicken Sie auf die Pfeilschaltfläche oder drücken Sie die Eingabetaste auf Ihrer Tastatur, um die Änderung zu übernehmen.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_numrows.png" alt="Im Feld zur Bearbeitung der maximalen Zeilenanzahl wird ein Wert von 12.000 angezeigt."></p></td></tr><tr><td><p><b>Aliase anzeigen</b></p></td><td><p>Klicken Sie auf die Schaltfläche <span class="uicontrol">Einstellungen</span>, um Aliase für alle Feldnamen ein- oder auszublenden.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/viewdata_aliases.png" alt="Ein Cursor schwebt über einem Zahnradsymbol für die Einstellungen.„Aliasse anzeigen“ ist aktiviert."></p></td></tr></tbody></table>

## Herunterladen von Daten aus dem Fenster "Daten anzeigen"

Um alle Daten für die ausgewählte Registerkarte zu exportieren, klicken Sie auf die Schaltfläche Herunterladen rechts oben im Fenster.

Die Daten werden in eine CSV-Datei exportiert, wobei die aktuelle Konfiguration des Fensters "Daten anzeigen" verwendet wird und keine Beschränkung auf die Anzahl der derzeit im Fenster "Daten anzeigen" angezeigten Zeilen besteht.

Nullwerte werden als leere Zeichenfolgen heruntergeladen.Benutzerdefinierte Sortierergebnisse sind in den heruntergeladenen Daten nicht enthalten.

![„Datenansicht für Buchhandlung“ wird angezeigt.Die Schaltfläche „Herunterladen“ ist hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/viewdata_download_all.png)

> [!TIP]
> 
> **Tipp**: Wenn Sie der Autor einer Arbeitsmappe sind und sicherstellen möchten, dass Ihre Zielgruppe die zugrunde liegenden Daten nicht kopieren oder herunterladen kann, sollten Sie ggf. die [Befehlsschaltflächen in den Quickinfos deaktivieren](https://help.tableau.com/current/pro/desktop/de-de/view_parts.htm#disable-tooltip-commands) oder Arbeitsmappen[berechtigungen](https://help.tableau.com/current/server/de-de/permissions.htm#capabilities) zum Herunterladen zusammengefasster oder sämtlicher Daten verweigern.

### Konfigurieren von Downloadeinstellungen

Wenn Sie die Einstellungen in den heruntergeladenen Daten konfigurieren müssen, klicken Sie auf das Zahnradsymbol neben der Schaltfläche „Herunterladen“.In dem Dropdown-Menü können Sie auswählen, ob Aliase angezeigt werden sollen, wie das Listentrennzeichen lauten soll und welche Kodierung verwendet werden soll.

![Das Menü „Download-Einstellungen“ mit Abschnitten für Aliase, Listentrennzeichen und Kodierung](/tableau/current/de-de/public/desktop/de-de/Img/viewdata_download_settings.png)

**Aliasse**

Wenn „Aliasse anzeigen“ aktiviert ist, werden die Werte aus der Visualisierung und nicht die zugrunde liegenden Daten heruntergeladen.Wird diese Option deaktiviert, bleiben die Werte in den Originaldaten erhalten, und die Ergebnisse können von dem abweichen, was in der Visualisierung angezeigt wird.

Weitere Informationen finden Sie unter [Erstellen von Aliassen zur Umbenennung von Elementen in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/datafields_fieldproperties_aliases_ex1editing.htm).

**Listentrennzeichen für einen Download**

Das Listentrennzeichen, das auch als Trennzeichen bezeichnet wird, trennt Werte, die zu verschiedenen Feldern gehören.Wenn das Listentrennzeichen in den Daten enthalten ist, wird diese Zeichenfolge in Anführungszeichen gesetzt.Beispiel:

TH143, "Elephant House, The", nonfiction, Palimpsest Printing, "Spanogle, John W.", hardcover

Zu den Optionen für Listentrennzeichen für einen Download gehören Komma (`,`), Semikolon (`;`), Leerzeichen (), Tabulator (`⇥`) und senkrechter Strich (`|`), der auch als „pipe-Zeichen“ bezeichnet wird.

Welches Listentrennzeichen der Standardwert ist, hängt von den Gebietsschema- und den Computereinstellungen ab.Auch wenn Kommas am gebräuchlichsten sind, verwenden einige Betriebssysteme die Tabulatortaste als standardmäßiges Trennzeichen für Listen.Und im Deutschen beispielsweise werden Kommas als Dezimaltrennzeichen verwendet, weshalb beim Download ein Semikolon als Listentrennzeichen verwendet wird.

Informationen zu Gebietsschema- und Spracheinstellungen finden Sie in den folgenden Ressourcen:

- Tableau Desktop: [Sprache und Gebietsschema](https://help.tableau.com/current/pro/desktop/de-de/workbook_language.htm#set-a-locale)
- Tableau Cloud: [Ändern der Sprache und des Gebietsschemas](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm#change-language-and-locale)
- Tableau Server: [Sprache und Gebietsschema](https://help.tableau.com/current/server/de-de/lang_intro.htm)

**Kodierung**

Die Unicode-Kodierung definiert, wie Zeichen in die Datei geschrieben werden.Tableau exportiert in UTF-8 und UTF-16LE (Little Endian).

### Kopieren von Daten aus dem Fenster "Daten anzeigen"

Sie können Teile der Daten im Fenster "Daten anzeigen" kopieren, um sie in einem Arbeitsblatt oder in einer anderen Tableau-Arbeitsmappe (wirklich überall, wo Sie Text einfügen können) zu verwenden.NULL-Werte werden als leere Zeichenfolgen kopiert.

- Wählen Sie die gewünschten Zellen aus und drücken Sie Strg+C (Windows) bzw. Befehlstaste+C (Mac) und fügen Sie die Daten dann in ein Arbeitsblatt, eine andere Tableau-Arbeitsmappe oder ein anderes Ziel Ihrer Wahl ein.

**Hinweis**: Wenn Sie sämtliche Werte in den zugrunde liegenden Daten herunterladen möchten, klicken Sie auf die Schaltfläche Herunterladen.Beim Auswählen und Kopieren einer Spalte werden nur Werte kopiert, die derzeit im Fenster "Daten anzeigen" geladen sind, und möglicherweise sind dann nicht alle Werte in den zugrunde liegenden Daten enthalten.

## Warum kann das Symbol "Daten anzeigen" nicht angezeigt werden? 

Wenn Sie das Symbol "Daten anzeigen" für eine Markierung nicht finden können, überprüfen Sie, ob QuickInfos und Schaltflächen für das QuickInfo-Menü aktiviert sind.Insbesondere müssen die Optionen QuickInfos anzeigen und Befehlsschaltflächen einbeziehen für QuickInfos in der Visualisierung ausgewählt sein, damit die Schaltfläche "Daten anzeigen" in einer QuickInfo verfügbar ist.Klicken Sie alternativ mit der rechten Maustaste auf eine Markierung und wählen Sie Daten anzeigen aus dem Dropdown-Menü aus.Diese Methode funktioniert, wenn QuickInfos oder Befehlsschaltflächen nicht aktiviert sind.

Es gibt mehrere Gründe, warum das Symbol "Daten anzeigen" für eine Markierung möglicherweise nicht in einer veröffentlichten Visualisierung angezeigt wird:

- QuickInfos sind nicht aktiviert.
- QuickInfo-Befehlsschaltflächen wurden deaktiviert.
- Möglicherweise verfügen Sie nicht über die erforderlichen Berechtigungen zum Anzeigen von Daten.