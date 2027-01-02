---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c49a2c4f7b41ce1dfae451b4a13fc75d1504fabea4f0a43f17dc1fd79a411890
title: Anpassen der Darstellung der Karte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_options.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3c216e6a2e0910e7efc2abed8eb08329c2270bc1617a23147893cd71bb4e721
description: Customize map appearance using map layers, styles, and U.S. demographic data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Anpassen der Darstellung der Karte

In diesem Artikel wird beschrieben, wie Sie die Darstellung einer Kartenansicht in Tableau anpassen können.

**Hinweis**: Für viele der Aufgaben in diesem Artikel wird der Bereich **Kartenebenen** verwendet. Um diesen Bereich zu öffnen, wählen Sie **Karte** > **Kartenebenen** aus. In älteren Versionen von Tableau müssen Sie Karte > **Kartenoptionen** auswählen.

## Auswählen eines Hintergrundkartenstils von Tableau

Wenn Sie mit der Tableau-Hintergrundkarte verbunden sind, können Sie zwischen sechs integrierten Hintergrundkartenstilen wählen: Normal, Hell, Dunkel, Straßen, Im Freien und Satellit. Sie können diese Stile unten sehen:

<table><tbody><tr><td><span class="uicontrol">Normal</span></td><td><span class="uicontrol">Hell</span></td><td><span class="uicontrol">Dunkel</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/map_options_normal.png" alt="Eine Karte mit dem Kartenstil „Normaler Hintergrund“ in Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/map_options_grey.png" alt="Eine Karte mit dem Kartenstil „Heller Hintergrund“ in Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/map_options_dark.png" alt="Eine Karte mit dem Kartenstil „Dunkler Hintergrund“ in Tableau."></td></tr><tr><td><span class="uicontrol">Straßen</span></td><td><span class="uicontrol">Im Freien</span></td><td><span class="uicontrol">Satellit</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/map_options_streets.png" alt="Eine Karte im Hintergrundkartenstil „Straßen“ in Tableau, die die Straßen der Region zeigt."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/map_options_outdoors.png" alt="Eine Karte im Hintergrundkartenstil „Im Freien“ in Tableau, die die Topografie der Region zeigt."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/map_options_satellite.png" alt="Eine Karte im Hintergrundkartenstil „Satellit“ in Tableau, die die Satellitenansicht der Region zeigt."></td></tr></tbody></table>

**So wählen Sie einen Hintergrundkartenstil von Tableau aus:**

1. Wählen Sie Karte > Kartenebenen aus.
2. Klicken Sie im Bereich "Kartenebenen" auf der linken Seite des Arbeitsbereichs unter "Hintergrund" auf das Dropdown-Menü Stil, und wählen Sie dann einen Hintergrundkartenstil aus.

![Ein Kartenebenenfenster mit Optionen zum Konfigurieren des Hintergrundstils und der angezeigten Ebenen.](/tableau/current/de-de/public/desktop/de-de/Img/layers2.png)

Weitere Informationen zu den integrierten Hintergrundkarten von Tableau finden Sie unter [Hintergrundkarten auswählen](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources.htm).

## Importieren eigener Hintergrundkarten

Wenn Ihnen die integrierten Hintergrundkartenstile von Tableau nicht zusagen, können Sie eigene Hintergrundkarten von einem WMS-Server (Web Map Service) oder eine Mapbox-Karte importieren.

So importieren Sie eigene Hintergrundkarten:

1. Wählen Sie Karte > Hintergrundkarten > Kartendienste aus.
2. Klicken Sie im Dialogfeld "Kartendienste" auf Hinzufügen, und wählen Sie dann WMS-Server oder Mapbox-Karten aus, die hinzugefügt werden sollen.
3. Befolgen Sie die Eingabeaufforderungen, um eine Verbindung zwischen Tableau und dem Kartendienst Ihrer Wahl herzustellen.
    
    Weitere Informationen finden Sie unter [Verwenden von WMS-Servern (Web Map Service)](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_wms.htm) oder unter [Verwenden von Mapbox-Karten](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_mapbox.htm).
4. Klicken Sie auf **Schließen**, wenn Sie den Vorgang abgeschlossen haben.
5. Wählen Sie Karte > Hintergrundkarten und dann die Hintergrundkarte aus, die Sie verwenden möchten.
    
    Die Karte wird aktualisiert und zeigt die ausgewählte Hintergrundkarte an.

## Hinzufügen eines statischen Hintergrundbilds

Neben dem Importieren eigener Hintergrundkarten haben Sie die Möglichkeit, Ihrer Arbeitsmappe ein statisches Hintergrundbild hinzuzufügen und die Daten darauf anzuzeigen. Sie könnten hierfür beispielsweise das Bild einer Karte aus Google Maps verwenden.

Weitere Informationen erhalten Sie unter folgenden Themen:

- [Verwenden von Hintergrundbildern in Ihren Ansichten](https://help.tableau.com/current/public/desktop/de-de/bkimages.htm)
- [Hinzufügen von Google Maps und OpenStreetMap als Hintergrundbilder in Tableau](https://help.tableau.com/current/public/desktop/de-de/bkimages_maps.htm)
- [Ermitteln der Koordinaten von Hintergrundbildern](https://help.tableau.com/current/public/desktop/de-de/bkimages_coordinates.htm)

## Kartenebenen ein- oder ausblenden

Wenn Sie die Hintergrundkarte von Tableau, eine WMS-Karte oder eine Mapbox-Karte verwenden, die benutzerdefinierte Ebenen enthält, können Sie Ebenen hinzufügen oder entfernen, um die Hintergrundelemente anzupassen, die Ihre Geodaten umrahmen. So können Sie z. B. Straßen und Autobahnen oder Landkreisgrenzen auf der Karte einblenden, um Ihre Daten mit Kontext zu versehen.

**So können Sie Kartenebenen hinzufügen oder entfernen:**

1. Wählen Sie Karte > Kartenebenen aus.
2. Wählen Sie im Bereich "Kartenebenen" unter "Kartenebenen" eine oder mehrere Kartenebenen aus.
    
    **Hinweis:** Einige Kartenebenen sind nur bei bestimmten Zoomstufen sichtbar. Wenn eine Kartenebene in der aktuellen Zoomstufe nicht verfügbar ist, wird diese Ebene ausgeblendet (grau dargestellt).  
      
    Sollen nicht verfügbare Ebenen verwendet werden, vergrößern Sie die Ansicht weiter.

![Bereich „Kartenebenen“ mit den ausgewählten Optionen „Basis“, „Bodenbedeckung“, „Länder-/Regionsgrenzen“, „Länder-/Regionsnamen“, „Staats-/Provinzgrenzen“ und „Staats-/Provinznamen“.](/tableau/current/de-de/public/desktop/de-de/Img/buildmap2.png)

Einige Kartenebenen sind so aufgebaut, dass sie mit bestimmten Stilen funktionieren. Im Folgenden werden die verschiedenen verfügbaren Kartenebenen beschrieben. Einige dieser Ebenen sind nur bei Verwendung bestimmter Kartenstile verfügbar.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr class="Head-Header1"><th>Name der Ebene</th><th>Beschreibung</th><th>im Kartenstil präsentieren</th></tr></thead><tbody><tr class="Body-Body1"><td>Basis</td><td>Zeigt die Basiskarte einschließlich Wasser- und Landbereichen an.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Schattiertes Land</td><td>Schattiert unbebaute Gebiete und Parks, um der Karte mehr Tiefe zu verleihen.</td><td>Alle außer Satellit</td></tr><tr class="Body-Body2"><td>Geländebeschaffenheit</td><td>Zeigt ein Relief mit vertikalen Höhenunterschieden an.</td><td>Alle außer Satellit</td></tr><tr class="Body-Body1"><td>Küstenlinien</td><td>Zeigt Küstenlinien an.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body2"><td>Straßen, Autobahnen, Routen</td><td>Markiert Bundesstraßen und Autobahnen sowie Straßen in der Stadt. Diese Ebene enthält auch die Namen der Autobahnen und Straßen.</td><td>Alle</td></tr><tr class="Body-Body1"><td>Hell gedruckte Grenzen von Ländern/Regionen</td><td>Zeigt Grenzen und Namen von Ländern/Regionen als hellgraue Kontur an.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body2"><td>Hell gedruckte Namen von Ländern/Regionen</td><td>Land und Region werden in Hellgrau angezeigt.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body1"><td>Grenzen von Ländern/Regionen</td><td>Hebt Länder- und Regionsgrenzen in einem dunkleren Grau hervor.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Namen von Ländern/Regionen</td><td>Hebt Länder- und Regionsgrenzen in einem dunkleren Grau hervor.</td><td>Alle</td></tr><tr class="Body-Body1"><td>Hell gedruckte Grenzen von Bundesländern/Kantonen</td><td>Zeigt Bundeslandgrenzen und -namen als hellgraue Kontur an.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body2"><td>Hell gedruckte Namen von Bundesländern/Kantonen</td><td>Namen von Bundesländern und Kantonen werden in Hellgrau angezeigt.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body1"><td>Grenzen von Bundesländern/Kantonen</td><td>Hebt die Grenzen von Bundesländern und Kantonen in einem dunkleren Grau hervor.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Namen von Bundesländern/Kantonen</td><td>Hebt die Namen von Bundesländern und Kantonen in einem dunkleren Grau hervor.</td><td>Alle</td></tr><tr class="Body-Body1"><td>Grenzen von Kreisen</td><td>Hebt die Grenzen der zweiten Verwaltungsebene und die Grenzen der US-Bundesstaaten hervor.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body2"><td>Namen von Kreisen</td><td>Hebt Namen der zweiten Verwaltungsebene und Namen von US-Kreisen hervor.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body1"><td>Postleitzahlbereiche</td><td><p>Markiert Postleitzahlen und Postleitzahlengrenzen für die USA und ausgewählte Länder. Sie müssen die Ansicht vergrößern, um diese Ebene anzuzeigen.</p></td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body2"><td>Postleitzahlbeschriftungen</td><td>Zeigt Beschriftungen von Postleitzahlen und Postleitzahlengrenzen für die USA und ausgewählte Länder an. Sie müssen die Ansicht vergrößern, um diese Ebene anzuzeigen.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body1"><td>Ortskennzahlbereiche</td><td>Markiert die Grenzen von US-Ortsvorwahlen. Sie müssen die Ansicht vergrößern, um diese Ebene anzuzeigen.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body2"><td>Ortskennzahlbeschriftungen</td><td>Zeigt Beschriftungen für die Ortsvorwahlen in den USA an. Sie müssen die Ansicht vergrößern, um diese Ebene anzuzeigen.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body1"><td>Grenzen von Großräumen in den USA (CBSA)</td><td>Markiert die Grenzen der statistischen Ballungsräume (Metropolitan Statistical Areas) und Kleinstadtgebiete (Micropolitan Areas) in den USA.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body2"><td>Beschriftungen von Großräumen in den USA (CBSA)</td><td>Zeigt die Beschriftungen der Metropolitan Statistical Areas und der Micropolitan Areas in den USA an.</td><td>Hell, Dunkel, Normal</td></tr><tr class="Body-Body2"><td>Gewässerbeschriftungen</td><td>Zeigt Beschriftungen für Gewässer an.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Städte</td><td>Zeigt Beschriftungen für Städte an.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Sehenswürdigkeiten</td><td>Zeigt Beschriftungen für Sehenswürdigkeiten wie Schulen, Parks, Friedhöfe, Geschäfte und wichtige Gebäude an. Diese Ebene ist von der Zoomstufe abhängig.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Nachbarschaften</td><td>Zeigt Beschriftungen für Nachbarschaften in Städten an. Sie müssen die Ansicht vergrößern, um diese Ebene anzuzeigen.</td><td>Alle</td></tr><tr class="Body-Body2"><td>U-Bahn- und Bahnhöfe</td><td>Zeigt die Namen der U-Bahn- und Bahnhöfe an. Sie müssen die Ansicht vergrößern, um diese Ebene anzuzeigen.</td><td>Alle außer Satellit</td></tr><tr class="Body-Body1"><td>Gebäudegrundrisse</td><td>Zeigt den Umriss von Gebäuden, sofern vorhanden. Sie müssen die Ansicht vergrößern, um diese Ebene anzuzeigen.</td><td>Satellit, Straßen, Im Freien</td></tr><tr class="Body-Body1"><td>Hausnummern</td><td>Zeigt die Hausnummern von Gebäuden mit und ohne Gebäudegrundrisse an. Sie müssen die Ansicht vergrößern, um diese Ebene anzuzeigen.</td><td>Straßen, Im Freien</td></tr><tr class="Body-Body1"><td>Höhenlinien</td><td>Zeigt Linien an, die die vertikale Höhenänderung in Metern zeigen. Diese Ebene ist von der Zoomstufe abhängig.</td><td>Im Freien</td></tr></tbody></table>

## Hinzufügen von Ebenen für demografische Daten aus den USA

Wenn Sie die Hintergrundkarte von Tableau verwenden, können Sie auch verschiedene vordefinierte Datenebenen aktivieren, mit denen US-Zensusinformationen angezeigt werden. Die Daten in diesen Schichten beziehen sich auf demographische Daten, die aus der ACS-Volkszählung in den USA stammen.

**Hinweis:** Kartendatenebenen sind nur für Standorte in den USA verfügbar.  
  
Um Datenebenen für Standorte außerhalb der USA hinzuzufügen, können Sie eine Verbindung zu einem WMS-Server herstellen, der die gewünschten demografischen Informationen enthält. Weitere Informationen finden Sie im Abschnitt [Verwenden von WMS-Servern (Web Map Service)](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_wms.htm).

**So fügen Sie US-Datenebenen zu Ihrer Kartenansicht hinzu:**

1. Wählen Sie Karte > Kartenebenen.
2. Gehen Sie im Bereich Kartenebenen unter **Datenebene** wie folgt vor:
    
    - Klicken Sie auf das Dropdown-Menü **Ebene**, und wählen Sie eine Datenschicht aus.
    - Klicken Sie auf das Dropdown-Menü Nach, um die Daten nach **Bundesstaat**, **Kreis**, **Postleitzahl** oder **Blockgruppe** aufzuschichten.
    - Klicken Sie auf das Dropdown-Menü Mithilfe von, um ein Farbschema auszuwählen.

![Eine Visualisierung, die eine Karte der Vereinigten Staaten mit überlagerten Datenpunkten zeigt, wobei der Bereich „Datenebene“ hervorgehoben ist, um zu zeigen, dass die Datenpunkte auf der Karte die Bevölkerung nach Bundesstaaten in einem blau-grünen Farbspektrum anzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/buildmap4.png)

Sobald Sie eine Datenebene ausgewählt haben, wird sie als Schattierung zur Karte hinzugefügt, und anhand einer Legende werden die Farben der einzelnen Ebenen erläutert. Um diese Legende ein- bzw. auszublenden, wählen Sie Karte > Kartenlegende aus.

## Ändern des Markierungstyps

Wenn Sie der Ansicht ein geografisches Feld hinzufügen, erstellt Tableau standardmäßig eine Punktkarte. Diese können Sie in eine Polygonkarte (gefüllt), eine Linienkarte oder eine Dichtekarte (Heatmap) umwandeln.

**Hinweis**: Gefüllte Karten sind auf Stadt- oder Postleitzahlebene nicht verfügbar.

So wandeln Sie eine Punktkarte in eine gefüllte oder eine Linienkarte um:

- Klicken Sie auf der Markierungskarte auf die Dropdown-Liste „Markierungstyp“, und wählen Sie Karte aus.
    
    ![Das Dropdown-Menü der Markierungskarte mit dem ausgewählten Kartenmarkierungstyp.](/tableau/current/de-de/public/desktop/de-de/Img/maps_marks.png)

So wandeln Sie eine Punktkarte in eine Heatmap (Dichtekarte) um:

- Klicken Sie auf der Markierungskarte auf die Dropdown-Liste „Markierungstyp“, und wählen Sie Dichte aus.
    
    ![Das Dropdown-Menü „Markierungstyp“ mit hervorgehobenem Dichtemarkierungstyp.](/tableau/current/de-de/public/desktop/de-de/Img/density_densitymark.png)

## Hinzufügen von Detailebenen

Bei Karten werden Ihre Daten für jede hinzugefügte Detailebene immer granularer. So können Sie etwa die Fettleibigkeitsraten auf bundesstaatlicher Ebene betrachten, oder Sie können sich die Daten auf Landkreisebene anzeigen lassen (siehe folgende Beispiele). Das Hinzufügen oder Entfernen von Ebenen oder Details verändert die Darstellung Ihrer Karte.

![Eine Karte der Vereinigten Staaten mit Bundesstaaten in verschiedenen Grün- und Gelbtönen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_customize7.png) ![Eine Karte der Vereinigten Staaten mit Bundesstaaten in verschiedenen Grün- und Gelbtönen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_customize8.png)

So fügen Sie Detailebenen zur Ansicht hinzu:

- Ziehen Sie unter "Dimensionen" ein geografisches Feld zu Details auf der Karte "Markierungen".

## Hinzufügen der Farbe

Es gibt zwei Möglichkeiten, um Ihrer Kartenansicht eine Farbe hinzuzufügen: Sie können Standorte nach Kategorien oder nach Mengenangaben einfärben lassen.

**So färben Sie Standorte nach Kategorien ein:**

- Ziehen Sie im Bereich **Daten** eine Dimension auf Farbe auf der Karte "Markierungen".
    
    Das Bild unten zeigt jeden Bundesstaat der USA nach Region eingefärbt: Westen, Mitte, Süden und Osten. Die Dimension "Region" befindet sich im Feld "Farbe" auf der Karte "Markierungen".
    
    ![Eine nach Regionen unterteilte Karte der Vereinigten Staaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_customize3.png)

So färben Sie Standorte nach Mengenangaben ein:

- Ziehen Sie im Bereich **Daten** eine Kennzahl auf Farbe auf der Karte "Markierungen".
    
    Das Bild unten zeigt jeden Bundesstaat der USA nach dem erzielten Umsatz eingefärbt. Die Kennzahl "Umsatz" befindet sich im Feld "Farbe" auf der Karte "Markierungen".
    
    ![Eine gefüllte Karte der Vereinigten Staaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_customize2.png)

Weitere Informationen zu Farben finden Sie unter [Farbpaletten und Effekte](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties_color.htm).

## Hinzufügen von Beschriftungen

Sie können Ihren Standorten Beschriftungen hinzufügen, um weitere Kontextinformationen bereitzustellen. Beispielsweise können Sie Beschriftungen für den Namen und den Umsatz des Standorts hinzufügen.

Ziehen Sie zum Hinzufügen einer Beschriftung zu Ihren Daten im Bereich **Daten** eine Dimension oder Kennzahl auf Beschriftung auf der Karte "Markierungen".

Daraufhin wird im Zentrum Ihres Standorts (bei Polygonen) oder neben Ihrem Standort (bei einem Datenpunkt) eine Beschriftung angezeigt.

Sie können mehrere Beschriftungen hinzufügen.

![Eine Karte mit Ländern und Beschriftungen, die den Ländernamen und den jeweiligen Umsatzanteil angeben.](/tableau/current/de-de/public/desktop/de-de/Img/maps_customize10.png)

## Anpassen der Größe Ihrer Datenpunkte

Sie können die Größe der Datenpunkte für Vergleiche oder Gegenüberstellungen anpassen oder kleine Datenpunkte besser sichtbar machen.

So passen Sie die Größe der Datenpunkte einheitlich an:

- Klicken Sie auf der Karte "Markierungen" auf Größe, und bewegen Sie dann den Schieberegler nach links oder rechts.
    
    ![Schieberegler für die Markierungsgröße.](/tableau/current/de-de/public/desktop/de-de/Img/maps_customize5.png)

So passen Sie die Größe der Datenpunkte entsprechend der Menge an:

- Ziehen Sie unter "Kennzahlen" ein Feld auf Größe auf der Karte "Markierungen".
    
    ![Eine Punktkarte des Mittleren Westens der USA mit Darstellung städtischer Gebiete.](/tableau/current/de-de/public/desktop/de-de/Img/maps_customize4.png)

## Erstellen von benutzerdefinierten QuickInfos

Sie können benutzerdefinierte QuickInfos erstellen, die zusätzliche Informationen zu Ihren Standorten anzeigen, wenn Benutzer den Mauszeiger darüber bewegen oder darauf klicken. Sie können eigene Informationen für alle Markierungen eingeben, oder Sie können ein Feld hinzufügen, das mit entsprechenden Informationen zu jeder Markierung aktualisiert wird.

![Karte der Vereinigten Staaten mit einem Tooltip für Colfaax County, New Mexico.](/tableau/current/de-de/public/desktop/de-de/Img/maps_customize6.png)

**So fügen Sie einer QuickInfo ein Feld hinzu:**

- Ziehen Sie im Bereich "Daten" das Feld auf QuickInfo auf der Karte "Markierungen".

**So bearbeiten Sie eine QuickInfo:**

1. Klicken Sie auf der Karte "Markierungen" auf QuickInfo.
2. Formatieren Sie die QuickInfo im Dialogfeld "QuickInfo bearbeiten", damit sie gemäß Ihren Vorstellungen angezeigt wird.

Weitere Informationen zum Anpassen von QuickInfos finden Sie unter [Formatieren von QuickInfos](https://help.tableau.com/current/public/desktop/de-de/formatting_specific_titlecaption.htm#Format_tooltips) und unter [Hinzufügen von Quickinfos zu Markierungen](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties.htm#TooltipProp).

## Siehe auch:

[Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm)

[Verwenden von WMS-Servern (Web Map Service)](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_wms.htm)

[Verwenden von Mapbox-Karten](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_mapbox.htm)

[Hintergrundkarten auswählen](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources.htm)