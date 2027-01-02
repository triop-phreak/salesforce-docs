---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fda30917f95b1fb5e779879c35046bad62abf7161910fd6275a0344df399a63
title: Formatieren von Text
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/formatting_fonts_beta.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/formatting_fonts_beta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20e4dcb827442749bbee79b636d45b8cde610338ffc8cc8627db18c61c6497cc
description: Format text including fonts, alignment, tooltips, titles, and captions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Formatieren von Text

Die Auswahl einer geeigneten Schrift wirkt sich auf das Gesamtbild Ihrer Visualisierung aus, sprich ob Sie ein gutes oder schlechtes Ergebnis erzielen. Ob Sie die Schriftgröße, Position, Farbe oder Ausrichtung ändern, Tableau bietet zahlreiche Anpassungsoptionen für Text.

Wenn Sie Änderungen an der Formatierung auf dieser Ebene vornehmen, werden diese nur auf die Ansicht angewendet, an der Sie arbeiten. Informationen zu Änderungen, die auf jede Ansicht in Ihrer Arbeitsmappe angewendet werden, finden Sie unter [Formatieren auf Arbeitsmappenebene](https://help.tableau.com/current/public/desktop/de-de/formatting_workbook.htm).

Um auf Arbeitsblattebene auf Formatierungseinstellungen zuzugreifen, wählen Sie das Menü Formatieren und dann den Teil der Ansicht aus, den Sie formatieren möchten, wie beispielsweise Schriftart oder Rahmen.

> [!TIP]
> 
> **Tipp**: Dieser Inhalt bezieht sich nur auf das Formatieren von Text. Informationen zum Bearbeiten des Textinhalts finden Sie unter [Zeichenfolgenfunktionen](https://help.tableau.com//current/pro/desktop/de-de/functions_functions_string.htm "ein Link zu Zeichenfolgenfunktionen in der Tableau-Hilfe").

## Formatieren von Schriftarten

Wenn Sie in Tableau Server oder Tableau Cloud arbeiten, wählen Sie Format und dann das Element, das Sie formatieren möchten, aus dem Menü aus. Sie können den individuellen Titel, die Bildunterschrift, die Legenden, die Filter und Sätze, die Hervorhebungen und die Parameter formatieren. Sie können die Arbeitsblattformatierung auch im Menü "Format" löschen.

Wenn Sie in Tableau Desktop arbeiten, wählen Sie Format > Schriftart aus. Daraufhin öffnet sich das Steuerungsfeld Schrift formatieren. Über dieses Steuerungsfeld haben Sie die Möglichkeit, den Text in der Ansicht anzupassen.

Arbeitsblatt

Wenn Sie die Schrift auf Arbeitsblattebene ändern, werden alle von Ihnen vorgenommenen Änderungen auf alle Textfelder in der Ansicht angewendet, mit Ausnahme der Kopfzeilen- und QuickInfo-Felder.

Hinweis: Tableau betrachtet die Arbeitsblattformatierung als neuen Standard, und Änderungen an anderen Feldern (beispielsweise Titel, Bereich oder Kopfzeile) überschreiben das Arbeitsblattformat.

![Formatieren Sie Schriftarten für das Arbeitsblatt.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_worksheet.gif)

Bereich

Wenn Sie eine Anpassung der Schrift hier vornehmen, wirkt sich dies auf die Bereichsansicht aus, d. h. auf den Bereich, in dem Tableau die Ergebnisse von Visualisierungen darstellt.  
![Formatieren Sie Schriftarten für den Bereich.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_pane-.gif)  

Header

Wählen Sie diese Option, wenn Sie die Schrift für die Kopfzeilen in der Ansicht anpassen möchten. Kopfzeilen werden in den Dimensionen in Ihrer Visualisierung angezeigt.

![Formatieren Sie Schriftarten für die Kopfzeile.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_header.gif)

QuickInfo

Wenn Sie hier die Schrift anpassen, werden die Änderungen auf den gesamten Text in der QuickInfo angewendet, d. h. das Feld, das angezeigt wird, wenn jemand mit der Maus über eine Markierung in der Ansicht fährt. Wenn Sie weitere Steuerungsoptionen für die Felder in der QuickInfo wünschen, finden Sie Informationen dazu unter [Formatieren von Text](#Format_tooltips)

![Formatieren Sie Schriftarten für Tooltips.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_tooltip.gif)

Titel

Wählen Sie diese Formatierungsoption, wenn Sie die Darstellung des Titels kurzfristig anpassen möchten. Weitere Informationen finden Sie unter [Formatieren von Text](#Format_titles,_captions,_and_legend_titles)

![Formatieren Sie Schriftarten für den Titel.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_title.gif)

Gesamtwert Bereich

Wenn Sie die Schrift für Gesamtwerte auf Bereichsebene anpassen, führt das zu einer Änderung der Zwischen- und Gesamtwerte. Informationen zum Einrichten von Gesamtwerten finden Sie unter [Anzeigen von Gesamtsummen in einer Visualisierung.](https://help.tableau.com/current/public/desktop/de-de/calculations_totals_grandtotal_turnon.htm).

![Formatieren Sie Schriftarten für den Gesamtbereich.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_Total_pane.gif)

Gesamtwert Kopfzeile

Wenn Sie die Schrift für Gesamtwerte in der Kopfzeile anpassen, dann führt das zu einer Änderung der Darstellung der Gesamtwerte\- und Gesamtsumme\-Beschriftung in der Ansicht.

![Formatieren Sie Schriftarten für die Gesamtüberschrift.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_total_header.gif)

Gesamtsumme Bereich

Wählen Sie diese Option, um die Schrift für das Gesamtsummenergebnis in Ihrer Ansicht anzupassen.

![Formatieren Sie Schriftarten für den Gesamtsummenbereich.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_grandtotal_pane.gif)

Gesamtsumme Kopfzeile

Wählen Sie diese Option, um die Schrift für die Gesamtsummenbeschriftung in Ihrer Ansicht anzupassen.

![Formatieren Sie die Schriftarten für die Gesamtsummenüberschrift.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_grandtotal_header.gif)

Zeilen- und Spaltentextformatierung

Wenn Sie in den beiden Containern "Zeilen" und "Spalten" über Dimensionen verfügen, können Sie die Schriftart über die Registerkarten Zeilen und Spalten im Formatierungsbereich unabhängig formatieren.

![Dialogfeld zur Schriftformatierung mit Optionen zum Formatieren von Zeilen- und Spaltenschriftarten.](/tableau/current/de-de/public/desktop/de-de/Img/format_fonts_rows_columns.png)

Die Optionen für die Formatierung von Schriften sind beschränkt auf die Auswahl von Kopfzeile, Gesamtwert und Gesamtsumme.

## Formatieren der Textausrichtung

Tableau nutzt bewährte Methoden in Bezug auf die Visualisierung zur Bestimmung, wie Texte in einer Ansicht ausgerichtet werden. Sie können die Textausrichtung jedoch auch anpassen. So können Sie beispielsweise die Ausrichtung des Kopfzeilentexts ändern und ihn waagerecht (Standard) statt senkrecht (aufwärts) anzeigen.

Wenn Sie die Textausrichtung formatieren möchten, wählen Sie die Optionen Formatieren > Ausrichtung, um den Bereich für die Textausrichtung zu öffnen.

![Formatieren der Schriftausrichtung.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_alignment2.gif)  

Sie können für jeden Textbereich die folgenden Ausrichtungsoptionen festlegen:

**Horizontal**: Hiermit legen Sie fest, ob der Text linksbündig, rechtsbündig oder zentriert ausgerichtet werden soll.

**Vertikale Ausrichtung**: Hiermit legen Sie fest, ob der Text oben, in der Mitte oder unten ausgerichtet werden soll.

**Ausrichtung**: Hiermit drehen Sie den Text so, dass er horizontal (normal), von oben nach unten (Standard) oder von unten nach oben (abwärts) verläuft.

**Umbrechen**: Hiermit legen Sie fest, ob lange Kopfzeilentexte in die nächste Zeile umgebrochen oder abgekürzt werden sollen. Darüber werden nicht die Textmarkierungen in der Visualisierung gesteuert.

Hinweis: Wenn Zellen nicht lang genug sind, um mehr als eine Textzeile anzuzeigen, hat das Aktivieren von Umbrüchen keinen sichtbaren Effekt. Wenn dieser Fall eintritt, können Sie mit dem Mauszeiger über eine Zelle zeigen, bis ein doppelseitiger Pfeil angezeigt wird. Klicken Sie dann mit der Maus, und ziehen Sie sie nach unten, um die Zellengröße zu erweitern.

Tableau richtet sich bei der Bestimmung des Anfangs oder Endes von Zeilenumbrüchen nach regionalen Standards.

## Formatieren von QuickInfos

QuickInfos sind Details, die angezeigt werden, wenn Sie in der Ansicht mit dem Mauszeiger auf eine oder mehrere Markierungen zeigen. QuickInfos bieten zudem praktische Tools zum schnellen Filtern oder Entfernen einer Auswahl, Auswählen von Markierungen, die über denselben Wert verfügen, oder zum Anzeigen von zugrunde liegenden Daten. Sie können die QuickInfo so bearbeiten, dass sie sowohl statischen als auch dynamischen Text enthält. Außerdem können Sie ändern, welche Felder in die automatische QuickInfo einbezogen werden.

**So bearbeiten Sie eine QuickInfo:**

1. Wählen Sie Arbeitsblatt > QuickInfo aus. QuickInfos sind blattspezifisch und können über die Formatierungstools am oberen Rand des Dialogfelds "QuickInfo bearbeiten" formatiert werden. Verwenden Sie das Menü Einfügen am oberen Rand des Dialogfelds, um dynamischen Text hinzuzufügen, z. B. Feldwerte, Blatteigenschaften usw.
    
    ![Das Dialogfeld „Quickinfo bearbeiten“.](/tableau/current/de-de/public/desktop/de-de/Img/richtext2.png)
2. Verwenden Sie die Formatierungswerkzeuge am oberen Rand des Dialogfelds "QuickInfo bearbeiten".
3. (Optional) Verwenden Sie die Dropdown-Liste Einfügen am oberen Rand des Dialogfelds, um dynamischen Text, wie z. B. Feldwerte, Blatteigenschaften usw., hinzuzufügen.
    
    Mit der Option Alle Felder im Menü Einfügen fügen Sie alle Feldnamen und Werte hinzu, die in der Ansicht verwendet werden. Das Einfügen des Parameters "Alle Felder" führt dazu, dass die QuickInfo beim Ändern der Ansicht aktualisiert wird. Sie können auch die Option "Alle Felder" verwenden, um Felder auszuschließen.
4. (Optional) Wählen Sie die Option Befehlstasten einbinden aus, um Filter- und Datenanzeigeoptionen in der QuickInfo anzuzeigen. Mit Befehlstasten einbinden werden beispielsweise die Schaltflächen Nur beibehalten, Ausschließen und "Daten anzeigen" unten in der QuickInfo hinzugefügt. Diese Befehlsschaltflächen sind in Tableau Desktop und beim Veröffentlichen der Ansicht im Web oder beim Anzeigen auf einem mobilen Gerät verfügbar.
5. Aktivieren Sie (optional) das Kontrollkästchen Auswahl nach Kategorie zulassen, um Markierungen in einer Ansicht auszuwählen, die denselben Wert aufweisen, indem Sie auf ein diskretes Feld in einer QuickInfo klicken. Weitere Informationen finden Sie unter [QuickInfos](https://help.tableau.com/current/public/desktop/de-de/view_parts.htm#Tooltips).

## Bearbeiten von Titeln, Beschriftungen und Legendentiteln

1. Führen Sie einen der folgenden Schritte aus:
    
    - Doppelklicken Sie in Tableau Server oder Tableau Cloud auf das Element, das Sie ändern möchten.
    - Klicken Sie in Tableau Desktop mit der rechten Maustaste (bzw. bei gedrückter Strg-Taste auf einem Mac-Computer) auf das zu ändernde Element und wählen Sie <Element> bearbeiten, z. B.Titel bearbeiten, aus.
    - Zeigen Sie in einem Arbeitsblatt mit der Maus auf den Titel, klicken Sie auf der rechten Seite auf den Dropdown-Pfeil und wählen Sie im Kontextmenü die Option Titel bearbeiten oder Überschrift bearbeiten aus.
2. Ändern Sie im Dialogfeld "Bearbeiten" den Text und formatieren Sie die Schriftart, die Größe, den Stil, die Farbe und die Ausrichtung. Verwenden Sie das Menü Insert (Einfügen), um dynamischen Text hinzuzufügen, z. B. Blatteigenschaften und Feldwerte. Klicken Sie auf **OK**.
    
    ![Ein Dialogfeld mit der Bezeichnung „Titel bearbeiten“ und einem bearbeitbaren Textfeld für den Blattnamen.](/tableau/current/de-de/public/desktop/de-de/Img/title3.png)
    
    Soll der Titel auf den standardmäßigen Text zurückgesetzt werden, klicken Sie auf Zurücksetzen.