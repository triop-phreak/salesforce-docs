---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97d1f11ac214aa2d2572c4db95c325349fadfd314308d115a5ddba4476ad2ea3
title: Dynamische Farbbereiche
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/Dynamic_Color_Ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/Dynamic_Color_Ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcf11eba136b1773b76e92ae8caa7fbde6630e18d4f42986a5f67c84931866cc
description: Mit dynamischen Farbbereichen können Sie Farbbereiche mit dem Wert eines Parameters verknüpfen, wodurch Sie Datentrends effektiver visualisieren können
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Dynamische Farbbereiche

Mit dynamischen Farbbereichen können Sie Farbbereiche mit dem Wert eines Parameters verknüpfen, wodurch Sie Datentrends effektiver visualisieren können. Mithilfe von Parameteraktionen können Sie Farbbereiche basierend auf Auswahlen oder Markierungen dynamisch aktualisieren und Start-, Mittel- und Endpunkte des Farbbereichs mit einem Parameter verknüpfen. Dies ermöglicht nicht nur Anpassungen, sondern hilft auch, Ausreißer zu ignorieren, die die Farbpalette verzerren könnten. Sie können auch Bereichswerte über mehrere Visualisierungen hinweg in einem Dashboard synchronisieren, was zu schnelleren Erkenntnissen führt.

## Verwenden unterstützter Feld- und Farbpalettentypen

Sie können einen dynamischen Farbbereich mit fortlaufenden Feldern verwenden, in der Regel Kennzahlen. Sie können auf quantitative Farbpaletten in Tableau angewendet werden, einschließlich sequenzieller und auseinanderlaufender Farbpaletten.

### Sequenzielle Farbpaletten

Üblicherweise zeigt eine sequentielle Palette eine einzelne Farbe mit unterschiedlichen Intensitäten an. Sie müssen zumindest die beiden Endfarben des Farbverlaufs angeben.  
  
![Eine orangefarbene sequenzielle Farbpalettenoption.](/tableau/current/de-de/public/desktop/de-de/Img/dcr_sequential.png)

### Auseinanderlaufende Farbpaletten

Eine auseinanderlaufende Farbpalette ist dasselbe wie zwei aufeinander folgende Paletten, die in der Mitte eine gemeinsame Farbe haben, aber unterschiedliche Endfarben. Eine auseinanderlaufende Palette zeigt zwei Wertebereiche an, wobei durch die Farbintensität die Größenordnung des Zahlenwerts und durch die tatsächliche Farbe der Herkunftsbereich des Zahlenwerts gekennzeichnet wird. In der Regel werden auseinanderlaufende Paletten verwendet, um den Unterschied zwischen positiven und negativen Zahlen aufzuzeigen.  
  
![Eine Option für eine auseinanderlaufende rote und blaue Farbpalette in Tableau.](/tableau/current/de-de/public/desktop/de-de/Img/dcr_divergeng.png)

## Konfigurieren eines dynamischen Farbbereichs basierend auf der Markierungsauswahl

Ab Tableau 25.3 können Sie den Farbbereich basierend auf ausgewählten Markierungen automatisch aktualisieren, sodass keine separaten Parameter- und Parameteraktions-Workflows mehr erforderlich sind.

So konfigurieren Sie die Start-, Mittel- oder Endpunkte Ihres Farbbereichs:

1. Wählen Sie auf der Karte „Markierungen“ die Option „Farbe“ und dann Farben bearbeiten... aus.
2. Wählen Sie im Dropdown-Menü für den gewünschten Bereichspunkt (Start, Mitte oder Ende) die Option Bei Interaktion aktualisieren aus.
3. Kehren Sie zu Ihrer Visualisierung zurück und klicken Sie auf eine Markierung, um den entsprechenden Wert für den ausgewählten Bereichspunkt festzulegen.

Wiederholen Sie diesen Vorgang für alle weiteren Bereichspunkte, die Sie dynamisch aktualisieren möchten.  
  
![Dialogfeld „Farben bearbeiten“ mit der Option zum Festlegen von Start, Mitte und Ende, um diese Punkte bei Interaktion zu aktualisieren.](/tableau/current/de-de/public/desktop/de-de/Img/dynamic_color_selection.png)

## Konfigurieren eines dynamischen Farbbereichs mit einem vorhandenen Parameter

Sie können auch einen dynamischen Farbbereich für jedes quantitative, fortlaufende Feld konfigurieren, das in einem vorhandenen Parameter verwendet wird.

1. Nachdem Ihr Parameter eingerichtet wurde, wählen Sie Farben auf der Karte „Markierungen“ aus.
2. Wählen Sie Farben bearbeiten… aus.
3. Erweitern Sie im Dialogfeld „Farben bearbeiten“ das Dropdown-Menü neben dem Start- und Endpunkt. Sie können Automatisch oder Benutzerdefiniert wählen, oder Sie können einen Parameter verwenden, um den Farbbereich festzulegen, der mit Parameteraktionen dynamisch aktualisiert werden soll.  
      
    ![Konfigurieren Sie im Dialogfeld „Farben bearbeiten“ einen dynamischen Farbbereich.](/tableau/current/de-de/public/desktop/de-de/Img/dcr_edit_colors.png)

## Verbinden eines dynamischen Farbbereichs mit einer Parameteraktion

Sie können jeden beliebigen Wert in ein Parametersteuerelement eingeben, um einen effizienteren Farbkontrast zu erzielen. Für eine interaktivere Lösung können Sie den Parameter so konfigurieren, dass der Farbbereichspunkt an eine Parameteraktion gebunden ist.

1. [Erstellen Sie dazu eine Parameteraktion](https://help.tableau.com/current/pro/desktop/de-de/actions_parameters.htm#Create) mit den folgenden Eigenschaften:
2. Legen Sie als Quellblatt das Arbeitsblatt oder ein Blatt in einem Dashboard fest.
3. Legen Sie als Zielparameter den Parameter fest, der an den dynamischen Farbbereich gebunden werden soll.
4. Legen Sie für das Quellfeld eine fortlaufende Kennzahl fest, die zur Codierung der Farbe verwendet wird.
5. Legen Sie die Aggregation fest:
    
    - Verwenden Sie Minimum oder erstes Quartil für den Beginn des Farbbereichs.
    - Verwenden Sie Maximum oder drittes Quartil für das Ende des Farbbereichs.
6. Stellen Sie sicher, dass Löschen der Auswahl führt zu auf Aktuellen Wert beibehalten festgelegt ist. Dadurch wird sichergestellt, dass Ihre Farbpalettenänderungen zwischen den Interaktionen erhalten bleiben.  
      
    ![Fügen Sie ein Dialogfeld für eine Parameteraktion mit einem dynamischen Farbbereich hinzu, der auf ein fortlaufendes Feld festgelegt ist.](/tableau/current/de-de/public/desktop/de-de/Img/dcr_parameteraction.png)

Mit dieser Parameteraktion wird Ihr Farbbereich dynamisch aktualisiert, wenn Sie mit Markierungen auf der Visualisierung interagieren.

## Einschränkungen und Grenzfälle

Dynamische Farbbereiche werden in [Storys](https://help.tableau.com/current/pro/desktop/de-de/stories.htm) nicht aktualisiert.

Wenn Sie den für den dynamischen Farbbereich verwendeten Parameter löschen, wird der Bereichswert auf den zuletzt verwendeten Parameterwert festgelegt. Wenn Sie die Farbe das nächste Mal bearbeiten, erhalten Sie eine Meldung, in der Sie aufgefordert werden, einen neuen Parameter für den dynamischen Farbbereich auszuwählen.