---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef6fd3527c049d961b67f1caa56ca1557e5f2027fb9b9a78869bb9934a78e543
title: Erstellen von benutzerdefinierten Farbpaletten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b9b2baaa83669cf23f610c541c12dbf11d48045139c42c2e8dc8ede3d87a94c
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von benutzerdefinierten Farbpaletten

In Tableau Desktop sind zahlreiche vordefinierte Farbpaletten vorinstalliert, die sich hervorragend dazu eignen, Daten zu visualisieren.Darüber hinaus haben Sie auch die Möglichkeit, eigene benutzerdefinierte Farbpaletten zu erstellen und zu verwenden, die für Ihr Firmen-Branding erforderlich sein könnten.

Ab Tableau Version 2025.3 können Sie benutzerdefinierte Farbpaletten direkt während Ihrer Arbeit in Tableau Desktop erstellen.In früheren Versionen von Tableau Desktop können Sie benutzerdefinierte Farbpaletten erstellen, indem Sie die mit Ihrer Tableau-Version installierte Datei „preferences.tps“ ändern.

Ab Tableau Version 2026.1 können Benutzer auf Tableau Agent-fähigen Sites mithilfe von Beschreibungen in natürlicher Sprache benutzerdefinierte Farbpaletten generieren.Sie können Tableau Agent beispielsweise bitten, eine Palette zu einem bestimmten Thema wie „Sonnenaufgang“ zu erstellen.

Tableau bietet drei Arten von Farbpaletten an:

Kategorisch: Für diskrete Felder ohne systematische Reihenfolge (z. B. Produktnamen und Kategorien): jedem Element wird eine eindeutige Farbe zugewiesen.

Auseinanderlaufend: Verwendet für fortlaufende Felder zwei kontrastierende Farben, die von einem neutralen Mittelpunkt ausgehen (z. B. Weiß oder Hellgrau), um quantitative Daten mit positiven und negativen Werten oder Abweichungen von einem Ausgangswert darzustellen.Je intensiver die Farbe ist, desto höher ist der Wert.

Sequenziell: Verwendet für fortlaufende Felder eine einzelne Farbe mit unterschiedlicher Intensität, um einen quantitativen Wertebereich darzustellen. Dies ist ideal für Daten mit einer natürlichen Progression (z. B. von niedrig zu hoch, alle positiv oder alle negativ).

## Erstellen einer benutzerdefinierten Farbpalette direkt in einer Tableau-Arbeitsmappe (ab Tableau Version 2025.3)

In Tableau Desktop können benutzerdefinierte Farbpaletten auf verschiedene Arten erstellt werden.Am häufigsten erfolgt die Erstellung über das Farbcodierungsfeld auf der Markierungskarte oder über das Menü „Arbeitsmappe formatieren“, auf das über die Symbolleiste zugegriffen wird.

### Öffnen von benutzerdefinierten Farbpaletten über „Farbe“ auf der Markierungskarte

Ziehen Sie in einem Tableau-Arbeitsblatt per Drag-and-Drop ein Feld auf Farbe auf der Markierungskarte.

Wählen Sie auf der Markierungskarte die Option Farbe aus.

Wählen Sie Farben bearbeiten... aus.  
![Bearbeiten Sie die Farboptionen auf der Markierungskarte.](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_EditColors.png)  

Erweitern Sie im Dialogfeld „Farben bearbeiten“ das Dropdown-Menü der Farbpalette, scrollen Sie nach unten, und wählen Sie Benutzerdefinierte Palette erstellen aus.

#### Erstellen einer benutzerdefinierten Farbpalette mit Tableau Agent (ab Tableau Version 2026.1)

Wenn Ihre Site für die Verwendung von Tableau Agent aktiviert ist, können Sie mithilfe von Prompts in natürlicher Sprache benutzerdefinierte Farbpaletten generieren.

Weitere Informationen über das Verbinden Ihrer Site mit Tableau Agent finden Sie unter [Erstellen von Ansichten und Erkunden von Daten mit Tableau Agent](https://help.tableau.com/current/pro/desktop/de-de/desktop_einstein.htm#get-started-with-tableau-agent).

1. Führen Sie diese Schritte aus, um eine benutzerdefinierte Palette zu erstellen.

1. Wählen Sie im Dialogfeld „Benutzerdefinierte Palette erstellen“ die Option Automatisch generieren aus.
2. Beschreiben Sie in natürlicher Sprache die Palette, die Sie hinzufügen möchten,zum Beispiel: „Sonnenaufgang über dem Berg“.
3. Wählen Sie Palette generieren aus.

Tableau generiert automatisch Farbfelder basierend auf der Beschreibung der Palette.Sie können Farbfelder per Drag-and-Drop neu anordnen oder ein Farbfeld aus der Palette entfernen, indem Sie den Mauszeiger darüber bewegen und auf das angezeigte X-Symbol klicken.Wiederholen Sie den in den Schritten 2 bis 4 beschriebenen Vorgang, um an den vorhandenen Farbsatz neue Farbfelder anzufügen.

1. Wenn Sie mit dem Generieren von Farbfeldern fertig sind, wählen Sie Farbfelder hinzufügen aus.  
      
    ![Das Dialogfeld „Farbfelder automatisch generieren“ im Workflow „Benutzerdefinierte Palette erstellen“.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_colorpalette_AI.png)
2. Geben Sie der benutzerdefinierten Farbpalette einen Namen.
3. Klicken Sie auf Speichern.

##### Tipps zum Generieren von Farbpaletten mit Tableau Agent

Befolgen Sie diese Richtlinien, um optimale Ergebnisse beim Erstellen von benutzerdefinierten Paletten mithilfe von Prompts in Tableau Agent zu erhalten:

- **Geben Sie eine konkrete, genaue Beschreibung ein:** Verwenden Sie in Ihrem Prompt anstelle eines einzelnen Worts eine detaillierte Beschreibung eines Motivs oder Farbschemas, um dem Agenten mehr Kontext zu geben.
- **Verwenden Sie bildhafte Beschreibungen**: Verwenden Sie in Ihrem Prompt Begriffe, die sich konkret auf Farben beziehen, und vermeiden Sie unklare oder vage Beschreibungen.
- **Achten Sie auf die Zeichenbegrenzung:** Prompts sind auf maximal 1.024 Zeichen beschränkt.
- **Überprüfen Sie Ihren Zugriff**: Die Funktion „Tableau Agent“ ist nur auf Agent-aktivierten Sites verfügbar, auf denen Sie angemeldet sind. Wenn ein Zugriffsfehler auftritt, wenden Sie sich an Ihren Administrator, um zu überprüfen, ob die Funktion für Ihre Site aktiv ist und Sie korrekt angemeldet sind.

**Wichtiger Hinweis zur Überprüfung:** Überprüfen Sie immer die KI-generierten Paletten, bevor Sie sie hinzufügen.Diese Paletten entsprechen möglicherweise nicht automatisch den Standards für Barrierefreiheit, den Anforderungen an den Farbkontrast oder bestimmten Markenrichtlinien.Stellen Sie sicher, dass die Farbfelder Ihren Anforderungen hinsichtlich Markenidentität und Sichtbarkeit entsprechen.

#### Erstellen einer benutzerdefinierten kategorischen Farbpalette

Eine kategorische Farbpalette enthält mehrere separate Farben, die diskreten Dimensionen zugewiesen werden können.Wenn beispielsweise eine diskrete Dimension wie „Region“ auf der Farbkarte platziert wird, wendet Tableau eine kategorische Farblegende an.  
![Dialog zum Erstellen einer benutzerdefinierten kategorischen Farbpalette.](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_CreateCategorical.png)  

1. Geben Sie der benutzerdefinierten Farbpalette einen Namen.
2. Wählen Sie aus, ob Sie eine Palette basierend auf einer zuvor geladenen Palette oder auf keiner Palette erstellen möchten.
3. Wählen Sie Musterabschnitte einfügen aus, um mehrere Hexadezimalcodes oder RGB-Werte einzugeben, oder wählen Sie Farbfeld hinzufügen aus, um Farben einzeln hinzuzufügen.

Im Dialogfeld „Farbfeld hinzufügen“ haben Sie folgende Möglichkeiten:

- Auswählen von Farben aus der dunklen oder hellen Palette
- Einen Hexadezimalcode eingeben
- Auswählen des Pluszeichens, um Farben aus der Farbauswahl des Systems hinzuzufügen  
      
    ![Hinzufügen eines Farbdialogfelds, das sich öffnet, wenn Sie „Farbfeld hinzufügen“ auswählen.](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_AddColorSwatch.png)

Im Farbauswahl-Dialogfeld können Sie:

- Einen Hexadezimalcode eingeben
- RGB-Werte (Rot/Grün/Blau) und HSV-Werte (Farbton/Sättigung/Wert) eingeben
- Eine Farbe aus der Farbauswahl auswählen  
    ![](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_ColorPicker.png)

1. Wählen Sie OK aus.
2. Fügen Sie weitere Farbfelder hinzu, bis die benutzerdefinierte Farbpalette fertig ist. Speichern Sie danach Ihre Palette.

Im Farbcodierungsfeld auf der Markierungskarte können Sie Feldern in Ihrer Visualisierung Farben aus Ihrer benutzerdefinierten Farbpalette zuweisen.

#### Erstellen einer benutzerdefinierten sequenziellen Farbpalette

Eine sequentielle Palette beinhaltet eine einzige Farbe mit unterschiedlichen Intensitäten.Sie müssen zumindest die beiden Endfarben des Farbverlaufs angeben.Tableau interpoliert die dazwischen liegenden Farbtöne.  
  
![Erstellen Sie ein Dialogfeld für eine benutzerdefinierte sequenzielle Palette.](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_CreateSequential.png)

1. Geben Sie der benutzerdefinierten Farbpalette einen Namen.
2. Wählen Sie aus, ob Sie eine Palette basierend auf einer zuvor geladenen Palette oder auf keiner Palette erstellen möchten.
3. Geben Sie einen Hexadezimalcode (ohne das Zeichen #) in das entsprechende Feld ein, wählen Sie ein leeres Farbfeld aus, um die Farbauswahl zu verwenden, oder wählen Sie Farbfelder einfügen aus, um mehrere Hexadezimalcodes oder RGB-Werte einzugeben.

#### Erstellen einer benutzerdefinierten auseinanderlaufenden Farbpalette

Eine auseinanderlaufende Palette kombiniert zwei sequenzielle Paletten, die eine gemeinsame zentrale Farbe haben, aber an ihren Enden variieren.Bei diesem Palettentyp wird die numerische Stärke durch die Farbintensität (hell oder dunkel) dargestellt, während der Wertebereich durch den spezifische Farbton (z. B. Orange oder Blau) angegeben wird.In der Regel werden auseinanderlaufende Paletten verwendet, um Unterschiede zwischen positiven und negativen Werten darzustellen.  
  
![Erstellen Sie einen benutzerdefinierten Palettendialog für eine auseinanderlaufende Farbpalette.](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_CreateDiverging.png)

1. Geben Sie der benutzerdefinierten Farbpalette einen Namen.
2. Wählen Sie aus, ob Sie eine benutzerdefinierte Palette basierend auf einer vorab geladenen Palette oder keiner Palette erstellen möchten.
3. Geben Sie einen Hexadezimalcode (ohne das Zeichen #) in das entsprechende Feld ein, wählen Sie ein leeres Farbfeld aus, um die Farbauswahl zu verwenden, oder wählen Sie Farbfelder einfügen aus, um mehrere Hexadezimalcodes oder RGB-Werte einzugeben.

#### Einfügen von Farbfeldern

Fügen Sie mehrere durch Kommas getrennte Hexadezimalcodes oder RGB-Werte ein, um mehrere Farbfelder gleichzeitig hinzuzufügen.  
  
![](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_ImportSwatches.png)

### Öffnen von benutzerdefinierten Farbpaletten über das Menü „Formatieren“

1. Wählen Sie im Menü „Formatieren“ die Option Arbeitsmappe aus.
2. Der auf der linken Seite befindliche Bereich „Daten“ wird durch den Bereich „Arbeitsmappe formatieren“ ersetzt. Dieser bietet eine Reihe von Dropdown-Listen, über die Sie die Schriftart, Linienstile und Farbpaletten in einer Arbeitsmappe ändern können.
3. Scrollen Sie zu „Farbpaletten“ und erweitern Sie das Menü neben dem Farbpalettentyp, den Sie hinzufügen möchten: Kategorisch, Auseinanderlaufend oder Sequenziell.  
      
    ![](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_ColorPalettes.png)
4. Scrollen Sie durch alle verfügbaren Farbpaletten, und wählen Sie Benutzerdefinierte Palette erstellen aus.

### Löschen oder Ändern einer benutzerdefinierten Farbpalette

1. Wählen Sie in einem Tableau Arbeitsblatt auf der Markierungskarte die Option „Farbe“ aus.
2. Wählen Sie Farben bearbeiten... aus.
3. Erweitern Sie im Dialogfeld „Farben bearbeiten“ das Farbpaletten-Dropdown-Menü, und wählen Sie die Palette aus, die Sie löschen oder ändern möchten.
4. Wählen Sie für eine kategorische Palette das Bleistiftsymbol aus, um die Palette zu ändern, oder wählen Sie das Papierkorbsymbol aus, um die Palette zu löschen.  
    Erweitern Sie bei einer auseinanderlaufenden oder sequenziellen Palette das Menü rechts neben der ausgewählten Palette und dann Benutzerdefinierte Palette bearbeiten oder Palette löschen aus.  
      
    ![Das vergrößerte Dialogfeld „Farben bearbeiten“ zeigt die Bearbeitungs- und Löschfunktionen für eine kategorische Farbpalette.](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_Categorical.png)  
      
    ![Das Dialogfeld „Farben bearbeiten“ für eine qualitative Palette mit Optionen zum Ändern oder Löschen einer benutzerdefinierten Palette.](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **Vorsicht**: Gelöschte benutzerdefinierte Farbpaletten können nicht wiederhergestellt werden.Sie werden in der Einstellungsdatei für Tableau gespeichert.Wenn Sie eine benutzerdefinierte Farbpalette in Tableau Desktop löschen, wird sie auch aus der Einstellungsdatei gelöscht.

1. Im Dialogfeld „Benutzerdefinierte Palette bearbeiten“ können Sie eine Farbe ändern, indem Sie ein Farbfeld auswählen.Wenn Sie eine Farbe aus der Palette entfernen möchten, wählen Sie das X aus, das erscheint, wenn Sie den Mauszeiger darüber bewegen.  
      
    ![Möglichkeit zum Löschen eines Farbfelds aus einer benutzerdefinierten Farbpalette.](/tableau/current/de-de/public/desktop/de-de/Img/CustomColor_AddSwatch.png)

## Erstellen einer benutzerdefinierten Farbpalette durch Ändern der Einstellungsdatei (Tableau Desktop 2025.2 und früher)

In Tableau Desktop 2025.2 und früheren Versionen können Sie Ihre eigenen benutzerdefinierten Farbpaletten erstellen und verwenden, indem Sie die mit Tableau gelieferte Datei „Preferences.tps“ ändern.

Wenn Sie die Datei „Preferences.tps“ bearbeiten und Farben hinzufügen, verwenden Sie das Standard-HTML-Format für die neuen Farben (hexadezimaler Code #RRGGBB oder Rot-Grün-Blau-Format).Wenn Sie die Arbeitsmappe speichern und Tableau Desktop neu starten, werden die Namen der Farbpaletten, die Sie zur Datei „Preferences.tps“ hinzugefügt haben, in der Dropdown-Liste „Farbpalette auswählen“ angezeigt (im Dialogfeld „Farben bearbeiten“).Sie können eine benutzerdefinierte Palette wie jede andere verwenden.

### Info zur Einstellungsdatei

Sie können der Datei Preferences.tps so viele benutzerdefinierte Paletten mit so vielen Farben hinzufügen, wie Sie möchten.Obwohl es keine Begrenzung gibt, wie viele Farben den einzelnen benutzerdefinierten Paletten hinzugefügt werden können, werden im Dialogfeld "Farben bearbeiten" nur 20 Farben angezeigt.Wenn Sie Datenelementen mehr als 20 Farben manuell zuweisen müssen, sollten Sie mehrere benutzerdefinierte Paletten mit 20 oder weniger Farben in jeder Palette erstellen.

Wenn Sie die Datei Preferences.tps bearbeiten und Farben hinzufügen, verwenden Sie das Standard-HTML-Format für die neuen Farben (hexadezimaler Code #RRGGBB oder Rot-Grün-Blau-Format).Wenn Sie die Arbeitsmappe speichern und Tableau Desktop neu starten, werden die Namen der Farbpaletten, die Sie zur Datei Preferences.tps hinzugefügt haben, in der Dropdown-Liste Farbpalette auswählen angezeigt (im Dialogfeld „Farben bearbeiten“).Sie können eine benutzerdefinierte Palette wie jede andere verwenden.

**Hinweis**: Wenn Sie die Datei Preferences.tps bearbeiten, trennen Sie den Namen und den Typ der Palette unbedingt durch gerade Anführungszeichen (`' '` oder `" "`) ab, und nicht durch typografische Anführungszeichen (‚ ‘ oder „ “).

### Bearbeiten der Einstellungsdatei

Die Datei Einstellungen.tps befindet sich im Ordner „My Tableau Repository“, der bei der Installation von Tableau Desktop erstellt wird und sich wahrscheinlich unter „Documents“ zu finden ist.Bei der Voreinstellungsdatei handelt es sich um eine einfache XML-Datei, die Sie zum Ändern in einem Texteditor öffnen können.Eine nicht bearbeitete Einstellungsdatei sieht wie folgt aus:

![Einstellungsmenü im Editor mit grundlegenden Navigationsoptionen.](/tableau/current/de-de/public/desktop/de-de/Img/custom_color4.png)

**So bearbeiten Sie Ihre Einstellungsdatei:**

1. Gehen Sie zum Ordner „Eigenes Tableau-Repository" im Verzeichnis "Dokumente" und öffnen Sie die Datei **Preferences.tps**.
2. Fügen Sie zwischen dem Öffnungs- und dem Schließ-Tag `workbook` das Öffnungs- und das Schließ-Tag `preferences` ein, sodass es wie folgt aussieht:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **Hinweis**: Wenn Ihre Datei **Preferences.tps** bereits Einstellungs-Tags hat, müssen Sie sie nicht erneut hinzufügen.

1. Folgen Sie einem der nächsten Schritte, um eine benutzerdefinierte Farbpalette zu erstellen, indem Sie Tags namens `color-palette` zwischen den `preferences` \-Tags einfügen.Beispiel:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    Farbpaletten können kategorisch (`type="regular"`), sequentiell (`type="ordered-sequential"`) oder auseinanderlaufend (`type="ordered-diverging"`) sein.
2. Um weitere Paletten hinzuzufügen, fügen Sie einen weiteren Satz von `color-palette`\-Tags ein.
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. Sie müssen Tableau Desktop neu starten, um die neuen Farbpaletten anzuzeigen.

### Erstellen einer kategorischen Palette

Eine kategorische Farbpalette enthält mehrere verschiedene Farben, die diskreten Dimensionselementen zugewiesen werden können.Wenn Sie beispielsweise eine diskrete Dimension wie Region auf der Karte Farbe platzieren, wird die kategorische Farblegende verwendet.

![Die Legende mit vier farbcodierten Regionen.](/tableau/current/de-de/public/desktop/de-de/Img/custom_color12.png)

In der Einstellungsdatei gilt für eine kategorische Palette `type="regular"`.

Erstellen einer benutzerdefinierten kategorischen Farbpalette

Nachfolgend sehen Sie anhand eines Beispiels, was zwischen den `preferences`\-Tags einzufügen ist, um eine kategorische Farbpalette hinzuzufügen.Beachten Sie, dass das Attribut `type` als regulär festgelegt ist, wodurch diese Palette als kategorische Palette identifiziert wird.

**So erstellen Sie eine benutzerdefinierte kategorische Farbpalette:**

1. Fügen Sie in der Datei **Preferences.tps** folgendes zwischen den Tags "preferences" ein:Verwenden Sie zum Einschränken des Palettennamens und -typs unbedingt gerade Anführungszeichen und keine gebogenen Anführungszeichen.
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>  
    <color>#1d437d</color>  
    <color>#e8762b</color>  
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. Speichern Sie die Datei **Preferences.tps**, und starten Sie dann Tableau Desktop neu.
3. Öffnen Sie eine Datenquelle, zum Beispiel die Datenquelle Superstore – Sample.
4. Ziehen Sie eine diskrete Dimension aus dem Bereich Daten, etwa **Region**, in den Bereich **Farbe**.
5. Klicken Sie auf den Menüpfeil der Farblegende, und wählen Sie **Farben bearbeiten** aus.
    
    ![Kontextmenü mit Optionen zum Bearbeiten von Farben, Formatieren von Legenden, Anzeigen und Bearbeiten von Titeln, Hervorheben ausgewählter Elemente, Sortieren und Ausblenden einer Karte.](/tableau/current/de-de/public/desktop/de-de/Img/custom_color9.png)
6. Wählen Sie im Dialogfeld "Farben bearbeiten" die neue benutzerdefinierte Palette aus der Dropdown-Liste der Palette aus.
    
    ![Dialogfeld „Farben bearbeiten“ mit Optionen zum Auswählen von Datenelementen und Zuweisen von Farbpaletten.](/tableau/current/de-de/public/desktop/de-de/Img/custom_color13.png)
7. Klicken Sie auf die Schaltfläche **Palette zuweisen**, um jedem Feld die entsprechende benutzerdefinierte Farbe zuzuweisen.
8. Klicken Sie auf **OK**.
    
    ![Das Dialogfeld „Farben bearbeiten“ für regionale Daten mit Optionen zum Zuweisen und Zurücksetzen von Paletten.](/tableau/current/de-de/public/desktop/de-de/Img/custom_color5.png)

### Erstellen einer sequentiellen Palette

Ein anderer Palettentyp ist die sequenzielle Farbpalette.Dieser Farbpalettentyp wird für fortlaufende Felder, in der Regel Kennzahlen, verwendet.Üblicherweise zeigt eine sequentielle Palette eine einzelne Farbe mit unterschiedlichen Intensitäten an.

Sie müssen zumindest die beiden Endfarben des Farbverlaufs angeben.Tableau interpoliert die dazwischen liegenden Farbtöne.

![Ein Dialog zum Auswählen einer Farbpalette für Verkaufsdaten.](/tableau/current/de-de/public/desktop/de-de/Img/custom_color2.png)

Erstellen einer benutzerdefinierten sequentiellen Farbpalette

Nachfolgend sehen Sie anhand eines Beispiels, was zwischen den `preferences`\-Tags einzufügen ist, um eine sequenzielle Farbpalette hinzuzufügen.Beachten Sie, dass das Attribut `type` als `ordered-sequential` festgelegt ist, wodurch diese Palette als sequenzielle Palette identifiziert wird.

**So erstellen Sie eine benutzerdefinierte sequenzielle Farbpalette:**

1. Fügen Sie in der Datei Preferences.tps zwischen den `preferences`\-Tags das Folgende ein.Verwenden Sie zum Einschränken des Palettennamens und -typs unbedingt gerade Anführungszeichen und keine gebogenen Anführungszeichen.
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
    <color>#eb912b</color>  
    <color>#eb9c42</color>  
    <color>#ebad67</color>  
    <color>#eabb86</color>  
    <color>#eacba8</color>  
    <color>#ebd8c2</color>  
    </color-palette>
2. Speichern Sie die Datei Preferences.tps, und starten Sie dann Tableau Desktop neu.
3. Öffnen Sie eine Datenquelle wie beispielsweise Superstore – Sample.
4. Ziehen Sie eine Kennzahl (z. B. **Umsatz**) aus dem Bereich Daten in den Bereich **Farbe**.
5. Klicken Sie auf den Menüpfeil der Farblegende, und wählen Sie **Farben bearbeiten** aus.
6. Wählen Sie im Dialogfeld "Farben bearbeiten" die benutzerdefinierte Palette aus der Dropdown-Liste der Palette aus.
7. Wenn jede Farbabstufung in einem Feld definiert werden soll, wählen Sie das Kontrollkästchen **Abgestufte Farbe** aus. Geben Sie dann im Textfeld Stufen die Anzahl der Farbabstufungen ein, die im Balken angezeigt werden sollen.
8. Klicken Sie auf die Schaltfläche **Erweitert**.
9. Wählen Sie das Kontrollkästchen **Start** aus, und geben Sie in das Textfeld die untere Endnummer für den Farbbereich (Kontinuum) ein.
10. Klicken Sie auf die Schaltfläche **Übernehmen**, um das Ergebnis anzuzeigen, und nehmen Sie bei Bedarf Änderungen vor.Der Farbbereich reicht von einer hohen zu einer niedrigen Intensität (oder umgekehrt), abhängig von der Reihenfolge, die Sie in der Datei Preferences.tps angeben.Standardmäßig ist bei einer sequenziellen Farbpalette in Tableau das obere Ende des Farbbereichs (Kontinuum) intensiv und das untere Ende blass gefärbt. Wenn Sie jedoch das Kontrollkästchen Reversed (Umgekehrt) auswählen, ist das Gegenteil der Fall.
    
    ![Ein Dialogfeld zur Farbbearbeitung, komplett mit Farbpalette, Schieberegler und Bereichssteuerungseinstellungen sowie dem Texteditor mit den benutzerdefinierten Paletteneinstellungen.](/tableau/current/de-de/public/desktop/de-de/Img/custom_color6_0.png)

### Erstellen einer benutzerdefinierten auseinanderlaufenden Farbpalette

Der dritte Farbpalettentyp ist die auseinanderlaufende Farbpalette.Anstelle eines Farbverlaufs von einem Extrem zum anderen ist eine divergierende Palette wie zwei aufeinanderfolgende Paletten, die in der Mitte eine gemeinsame Farbe haben, aber unterschiedliche Extreme.Eine auseinanderlaufende Palette zeigt zwei Wertebereiche an, wobei durch die Farbintensität die Größenordnung des Zahlenwerts und durch die tatsächliche Farbe der Herkunftsbereich des Zahlenwerts gekennzeichnet wird.In der Regel werden auseinanderlaufende Paletten verwendet, um den Unterschied zwischen positiven und negativen Zahlen aufzuzeigen.

![Eine Farbverlaufsskala zeigt einen Gesamtgewinn von 523.589 $ an](/tableau/current/de-de/public/desktop/de-de/Img/divergent_standard.png)

Erstellen einer benutzerdefinierten auseinanderlaufenden Farbpalette

Nachfolgend sehen Sie anhand eines Beispiels, was zwischen den `preferences`\-Tags einzufügen ist, um eine auseinanderlaufende Farbpalette hinzuzufügen.Beachten Sie, dass das Attribut `type` als „ordered-diverging“ festgelegt ist, wodurch diese Palette als auseinanderlaufende Palette identifiziert wird.

**So erstellen Sie eine benutzerdefinierte auseinanderlaufende Farbpalette:**

1. Fügen Sie in der Datei **Preferences.tps** zwischen den `preferences`\-Tags das Folgende ein.Verwenden Sie zum Einschränken des Palettennamens und -typs unbedingt gerade Anführungszeichen und keine gebogenen Anführungszeichen.
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. Speichern Sie die Datei **Preferences.tps**, und starten Sie dann Tableau Desktop neu.
3. Öffnen Sie eine Datenquelle, zum Beispiel die Datenquelle Superstore – Sample.
4. Klicken Sie auf die Schaltfläche **Palette zuweisen**.Die Farben in der Palette werden entsprechend ihrer Anzeigereihenfolge in der Einstellungsdatei verwendet.

![Der Dialog zum Bearbeiten von Farben zeigt eine abweichende Farbpalette mit bestimmten Währungsbereichen und den Texteditor mit den benutzerdefinierten Paletteneinstellungen.](/tableau/current/de-de/public/desktop/de-de/Img/custom_color7_0.png)

### Verwenden von eingestellten (klassischen) Farbpaletten  

In Version 10.0 von Tableau wurden neue Farbpaletten eingeführt, einige der vorhandenen (wie beispielsweise Tableau 10 und Tableau 20) wurden aktualisiert oder zurückgezogen.Wenn Sie eine zurückgezogene Farbpalette weiterhin verwenden möchten, können Sie die Hexadezimalwerte der Palette in der Datei Preferences.tps hinzufügen.Sie können so viele Farbpaletten hinzufügen, wie Sie möchten.

Hexadezimalwerte für zurückgezogene Farbpaletten

Die folgende Tabelle enthält zurückgezogene Farbpaletten sowie den XML-Code und die Hexadezimalwerte, die Sie in der Datei Preferences.tps hinzufügen können, um die Farbpaletten wiederherzustellen.Wenn Sie den Code wie vorhanden verwenden, fangen Palettennamen mit der Zeichenfolge Classic an, um anzuzeigen, dass sie aus Versionen vor der Version 10.0 stammen.In vielen Fällen sind für zurückgezogene Farbpaletten aktualisierte Versionen vorhanden

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Name der Palette in Version 9.x</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Hexadezimalwerte der Version 9.x</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">Jetzt genannt <b>Tableau Classic 10</b>.</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-10.png" alt="Eine Farbpalette mit zehn Farben."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>Jetzt genannt <b>Tableau Classic Medium</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-10-medium.png" alt="Eine Farbpalette mit zehn Farben."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Light</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-10-light.png" alt="Eine Farbpalette mit zehn Pastellfarben."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>Jetzt genannt <b>Tableau Classic 20</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-20.png" alt="Eine Farbpalette mit zwanzig Farben."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grau 5</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-gray5.png" alt="Eine Farbpalette aus Grautönen"></p><p>Ersetzt durch <span class="uicontrol">Seattle Greys</span> (Seattle-Grau).</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Farbenblind 10</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-color-blind.png" alt="Eine für Farbenblinde zugängliche Farbpalette"></p><p>Geändert zu <span class="uicontrol">Color Blind</span> (Farbenblind).</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Ampel</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-traffic-light.png" alt="Ampel-Farbpalette von Tableau."></p><p>Geändert zu <span class="uicontrol">Traffic Light</span> (Ampel).</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Violett-Grau 6</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-purple_pink_gray_6.png" alt="Eine Farbpalette mit 6 Lila-, Rosa- und Grautönen"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Violett-Grau 12</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-purple_pink_gray_12.png" alt="Eine Farbpalette mit 12 Lila-, Rosa- und Grautönen"></p><p>Geändert zu <span class="uicontrol">Purple-Pink-Gray</span> (Violett-Rosa-Grau).</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grün-Orange 6</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-green-orange-cyan-yellow-6.png" alt="Eine Farbpalette aus 6 Grün-, Orange- und Gelbtönen"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grün-Orange 12</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-green-orange-cyan-yellow-12.png" alt="Eine Farbpalette aus 12 Grün-, Orange- und Gelbtönen"></p><p>Geändert zu <span class="uicontrol">Green-Orange-Teal</span> (Grün-Orange-Türkis).</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blau-Rot 6</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-blue-red-brown-6.png" alt="Eine Farbpalette aus 5 Blau-, Rot- und Brauntönen"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blau-Rot 12</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-blue-red-brown-12.png" alt="Eine Farbpalette mit 12 Rot-, Braun- und Blautönen."></p><p>Geändert zu <span class="uicontrol">Blue-Red-Brown</span> (Blau-Rot-Braun).</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Zyklisch</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-cyclic.png" alt="Eine Farbverlaufspalette"></p><p>Geändert zu <span class="uicontrol">Hue Circle</span> (Farbtonkreis).</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grün</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-green.png" alt="Ein grüner Farbverlauf"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grau</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-gray.png" alt="Ein grauer Farbverlauf"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blau</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-blue.png" alt="Ein blauer Farbverlauf"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rot</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-red.png" alt="Ein roter Farbverlauf"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-orange.png" alt="Ein orangefarbener Farbverlauf"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Bereich Rot</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-area-red.png" alt="Ein roter Farbverlauf"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Bereich Grün</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-area-green.png" alt="Ein grüner Farbverlauf"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Bereich Braun</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-area-brown.png" alt="Ein warmer brauner Farbverlauf"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rot-Grün auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-red-green.png" alt="Ein Farbverlauf von Rot nach Grün."></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rot-Blau auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-red-blue.png" alt="Ein Farbverlauf von Rot nach Blau"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rot-Schwarz auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-red-black.png" alt="Ein Farbverlauf von Rot nach Schwarz"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Bereich Rot-Grün auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-area-red-green.png" alt="Ein Farbverlauf von Rot nach Grün."></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-Blau auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-orange-blue.png" alt="Ein Farbverlauf von Orange nach Blau"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grün-Blau auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-green-blue.png" alt="Ein Farbverlauf von Grün nach Blau"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rot-Weiß-Grün auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-red-white-green.png" alt="Ein Farbverlauf von Rot über Weiß nach Grün"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rot-Weiß-Schwarz auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-red-white-black.png" alt="Ein Farbverlauf von Rot über Weiß nach Schwarz"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-Weiß-Blau auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-orange-white-blue.png" alt="Ein Farbverlauf von Orange über Weiß nach Blau"></p><p>Aktualisiert.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Helles Rot-Weiß-Schwarz</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-red-white-black-light.png" alt="Ein blasser Farbverlauf von Rot über Weiß nach Schwarz"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Helles Orange-Weiß-Blau auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-orange-white-blue-light.png" alt="Ein blasser Farbverlauf von Orange über Weiß nach Blau"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Helles Rot-Weiß-Grün auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-red-white-green-light.png" alt="Ein blasser Farbverlauf von Rot über Weiß nach Grün"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Helles Rot-Grün auseinanderlaufend</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/tableau-red-green-light.png" alt="Ein blasser Farbverlauf von Rot nach Grün"></p><p>Eingestellt.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>