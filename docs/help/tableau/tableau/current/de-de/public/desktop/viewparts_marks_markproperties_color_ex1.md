---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 641fde631bf00d2ad4a93a6318d3ac54887c7363a10fbcaff5ab2fd12491bd0a
title: Beispiel – Mehrere Felder unter "Farbe"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/viewparts_marks_markproperties_color_ex1.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties_color_ex1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7e616c5c990397ce07e92701cfa6b314ee62f4aa864faca2c80b156d12f2543
description: Example of using multiple fields on color to build a treemap.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Beispiel – Mehrere Felder unter "Farbe"

Wenn Sie ein Feld in den Bereich "Farbe" ziehen und anschließend ein zweites Feld, wird das erste Feld durch das zweite Feld ersetzt. Je nach Diagrammtyp (z. B. Baumkarten und Bullet-Diagramme) können Sie mehrere Felder auf "Farbe" ziehen. Mit einem Feld bestimmen Sie die Farbe und mit dem zweiten die Farbtöne innerhalb dieser Farbe.

So erstellen Sie eine Baumkarte mit der Datenquelle "Beispiel ‒ Superstore" mit zwei Feldern unter "Farbe":

1. Ziehen Sie Kategorie und Unterkategorie auf Spalten.
2. Ziehen Sie das Feld Umsatz auf Größe auf der Karte Markierungen.
3. Klicken Sie in der Symbolleiste auf Zeig es mir!, und wählen Sie den Diagrammtyp "Baumkarte".
    
    ![Zeigen Sie mir eine Vorschau mit hervorgehobener Treemap.](/tableau/current/de-de/public/desktop/de-de/Img/showme_treemap.png)
    
    Tableau überträgt alle Felder auf die Karte Markierungen, wobei SUMME(Umsatz) sowohl unter Größe als auch unter Farbe eingetragen wird und sowohl Kategorie als auch Unterkategorie unter Beschriftung:
    
    ![Eine Treemap stellt den Gesamtumsatz über Kategorien und Unterkategorien hinweg dar.](/tableau/current/de-de/public/desktop/de-de/Img/twocolor_treemap_10.0.png)
4. Klicken Sie auf der Karte Markierungen links neben Kategorie auf das Symbol "Beschriftung", und wählen Sie Farbe:
    
    ![Markierungskarte mit erweiterter Dropdown-Liste „Kategorie“ und ausgewählter Farboption.](/tableau/current/de-de/public/desktop/de-de/Img/twocolor_treemap2_10.0.png)
    
    Kategorie ersetzt SUMME(Umsatz) unter Farbe. Die Markierungen erhalten ihre Größe nach wie vor gemäß der Summe für Sales, ihre Farbe wird jedoch nach Kategorie festgelegt:
    
    ![Eine Treemap mit drei Farben, die die Verkäufe in drei Kategorien und ihren Unterkategorien darstellt.](/tableau/current/de-de/public/desktop/de-de/Img/twocolor_treemap3_10.0.png)
5. Klicken Sie auf der Karte "Markierungen" links neben Unterkategorie auf das Symbol "Beschriftungen", und wählen Sie Farbe.
    
    Tableau verwendet eindeutige Kategoriefarben für das erste Feld (Kategorie) und einen Farbbereich mit sequenziellen Farbtönen, mit denen die Werte für das zweite Feld (Unterkategorie) unterschieden werden:
    
    ![Eine Treemap mit unterschiedlichen Farben, die zur Darstellung der Umsätze in drei Kategorien und deren Unterkategorien ausgewählt wurde.](/tableau/current/de-de/public/desktop/de-de/Img/twocolor_treemap4_10.0.png)
    
    Die Größe der einzelnen Rechtecke wird weiterhin durch Sales nach Kategorie und Unterkategorie dargestellt.
    
    Die beiden Felder unter Farbe (Kategorie und Unterkategorie) hängen innerhalb einer Hierarchie zusammen. Wenn Sie also die Position dieser beiden Felder auf der Karte Markierungen austauschen, sodass Unterkategorie über Kategorie liegt, erzielen Sie denselben Effekt wie wenn Sie Kategorie ganz aus der Ansicht entfernen. In der Baumkarte wird jeweils ein Rechteck mit eindeutiger Farbe für jede Unterkategorie dargestellt:
    
    ![Eine Treemap mit eindeutig gefärbten Rechtecken für jede Unterkategorie.](/tableau/current/de-de/public/desktop/de-de/Img/twocolor_treemap5_10.0.png)
    
    Wenn die beiden Felder unter "Farbe" nicht zu derselben Hierarchie gehören, können Sie die Reihenfolge der Felder auf der Karte "Markierungen" ändern, sodass das Feld, das bislang für Kategoriefarben verwendet wurde, nun für sequenzielle Farbtöne gilt und umgekehrt.
    
    Wenn Sie mit den Farben in Tableau nicht zufrieden sind, können Sie sie nach Wunsch ändern. So öffnen Sie das Dialogfeld "Farben bearbeiten":
    
    - Doppelklicken Sie auf die Farblegende in Tableau Desktop.
    - Klicken Sie in Tableau Server oder Tableau Cloud in der rechten oberen Ecke der Legende auf den Dropdown-Pfeil.
6. Gestalten Sie die Ansicht übersichtlicher, indem Sie die Bereiche Kategorie, Unterkategorie und Umsätze zu Beschriftung hinzufügen. Wenn ein Rechteck zu klein ist, so dass der Text nicht angezeigt werden kann, können die Benutzer standardmäßig mit der Maus auf das Rechteck zeigen und so eine QuickInfo abrufen.
    
    ![Eine Treemap mit eindeutig gefärbten Rechtecken für jede Unterkategorie und Tooltips für jedes Rechteck.](/tableau/current/de-de/public/desktop/de-de/Img/twocolor_treemap6_10.0.png)