---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4cbe0be990eeb54ed1eaff695a370d509ab2eceaee099bdc1936b91951eb442
title: Legendenhervorhebung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 534a2aed5022ec355e3675378641685d88a0490a9354ba6c3b732403319c9a5f
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Legendenhervorhebung

Sie können die Aktion "Legendenhervorhebung" verwenden, um die Aufmerksamkeit Ihrer Benutzer auf bestimmte Markierungen in einer Ansicht zu lenken. Wenn die Legendenhervorhebung aktiviert ist, werden mit den Legendenelementen verknüpfte Markierungen hervorgehoben und die anderen Markierungen abgeblendet dargestellt.

Sie können entweder die einseitige ![Ein Hervorhebungssymbol.](/tableau/current/de-de/public/desktop/de-de/Img/oneway_highlight_icon.png) oder beidseitige ![Zwei-Wege-Hervorhebungssymbol, ein Stift mit einer darunter gezeichneten Linie.](/tableau/current/de-de/public/desktop/de-de/Img/twoway_highlight_icon.png) Hervorhebung aktivieren, um Markierungen in der Ansicht hervorzuheben. Dieses Symbol wird oben in der Legende angezeigt, um den verwendeten Modus anzugeben.

- Die einseitige Hervorhebung ermöglicht es Ihnen, Markierungen anhand der Werte in der Legende hervorzuheben.
- Die beidseitige Hervorhebung ermöglicht es Ihnen, Markierungen entweder über die Legende oder die Ansicht hervorzuheben. Dies ist die Standardeinstellung. Wenn Sie Markierungen in der Ansicht hervorheben, wird das passende Mitglied in der Legende ebenfalls hervorgehoben.

Sie können die Hervorhebung für die Arbeitsmappe oder das Blatt in der Symbolleiste ausschalten. Durch diese Aktion wird das Hervorhebungssymbol in der Legende abgeblendet. Weitere Informationen zur Verwendung der Hervorhebungsoption auf der Symbolleiste finden Sie unter [Symbolleistenschaltfläche "Hervorheben"](https://help.tableau.com/current/public/desktop/de-de/actions_highlight_toolbar.htm).

In diesem Beispiel ist in den Ansichten unten die Beziehung zwischen der Bestellmenge und dem Gewinn für mehrere Produkte dargestellt. In der Ansicht links wird die Standardfunktion für die Farblegende verwendet, bei der alle Markierungen basierend auf ihrem Liefermodus farbig gekennzeichnet sind. In der Ansicht rechts wird die Legendenhervorhebung verwendet, um die Produkte hervorzuheben, die über Second Class ausgeliefert wurden.

<table><tbody><tr><td style="text-align: left;"><b>Normale Farblegende</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>Farblegendenhervorhebung aktiviert</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/legend_highlight3.png" alt="Standardfarblegende in einer Visualisierung mit allen Markierungen, die je nach Versandart eingefärbt sind."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/legend_highlight4.png" alt="Aktivierte Farblegendenhervorhebung einer Legende in einer Visualisierung, die die Aufmerksamkeit auf Produkte lenkt, die per Second-Class-Versand geliefert werden."></td></tr></tbody></table>

Sie können auf einfache Weise zwischen der Legendenhervorhebung und den normalen Modi wechseln, indem Sie das Menü mit den Farblegendenkarten verwenden. Wenn Ihnen bei Farblegenden die Art der Hervorhebung für eine Ansicht zusagt, können Sie die Hervorhebungsfarben der Farbpalette zuweisen. Die alten Farben werden durch die Hervorhebungsfarben ersetzt.

## Aktivieren der Legendenhervorhebung

1. Klicken Sie oben in der Legende auf die Schaltfläche Hervorheben ![Ein Hervorhebungssymbol.](/tableau/current/de-de/public/desktop/de-de/Img/symbol_highlight.png).
    
    Wenn Sie Tableau Desktop verwenden, können Sie die Legendenhervorhebung auch durch Auswahl der Option Markierte Elemente hervorheben im Menü der Legendenkarte aktivieren.
    
    In diesem Beispiel wird die Hervorhebung anhand der Farblegende gezeigt. Die Farblegendenhervorhebung ist standardmäßig aktiviert.
    
    ![Hervorhebungssymbol auf einer Farblegende.](/tableau/current/de-de/public/desktop/de-de/Img/highlight8.png)
2. Wählen Sie in der Farblegende ein Element aus.
    
    Nachdem die Legendenhervorhebung aktiviert wurde, können Sie die Aufmerksamkeit schnell auf bestimmte Daten der Ansicht lenken, indem Sie in der Farblegende unterschiedliche Elemente auswählen. Wenn die Legendenhervorhebung aktiviert ist, wird eine Hervorhebungsaktion erstellt, die Sie im Dialogfeld "Aktionen" bearbeiten können.

## Deaktivieren der Legendenhervorhebung

Klicken Sie oben in der Legende auf die Schaltfläche Hervorheben ![Ein Hervorhebungssymbol.](/tableau/current/de-de/public/desktop/de-de/Img/symbol_highlight.png). Dadurch wird die Hervorhebung zur einseitigen Hervorhebung geändert, und Sie können die Legende verwenden, um passende Markierungen in der Ansicht hervorzuheben.

### Legendenhervorhebung in Tableau Desktop

Wenn Sie Tableau Desktop verwenden, können Sie die Legendenhervorhebung auch durch Auswahl der Option Markierte Elemente hervorheben im Menü der Legendenkarte deaktivieren. Wenn Sie die Legendenhervorhebung deaktivieren, wird die Aktion aus dem Dialogfeld "Aktionen" entfernt.

Falls Ihnen die Art der Hervorhebung in einer Ansicht zusagt und Sie diese für ein bestimmtes Element auch nach dem Deaktivieren des Legendenhervorhebungsmodus beibehalten möchten, können Sie die Hervorhebungsfarben der vorhandenen Farbpalette zuweisen. Die ursprüngliche Farblegende wird verworfen, und die Hervorhebungsfarben werden zur neuen Farbpalette für die Legende.

Wählen Sie für die Zuweisung von Hervorhebungsfarben zur Farbpalette Hervorhebungsfarben der Palette zuweisen auf dem Kartenmenü der Farblegende.

![Kontextmenü mit Option zum Zuweisen von Hervorhebungsfarben zur Palette.](/tableau/current/de-de/public/desktop/de-de/Img/highlight6.png)