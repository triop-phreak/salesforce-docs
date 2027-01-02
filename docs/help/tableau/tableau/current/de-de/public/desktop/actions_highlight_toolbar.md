---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd73cde754965cf06800e2d63b86f8ecaa1ed107212d5cc20574da77ab785b6e
title: Symbolleistenschaltfläche "Hervorheben"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/actions_highlight_toolbar.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/actions_highlight_toolbar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cd985b3eaa80564f861c7d4837db3c5b4ed4fb6cf18e80732fdf6efecc308bf
description: Use the toolbar highlight button to emphasize related marks across a view by selected fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Symbolleistenschaltfläche "Hervorheben"

Sie können eine Hervorhebungsaktion auch über die Schaltfläche "Hervorheben" in der Symbolleiste hinzufügen. Ähnlich der Legendenhervorhebung können Sie über die Symbolleistenschaltfläche eine Reihe von verwandten Markierungen in der Ansicht hervorheben. Dies funktioniert genauso wie die beidseitige Hervorhebung. Wählen Sie zum Aktivieren der Hervorhebung die Felder, die Sie zum Hervorheben verwenden möchten, über das Symbolleistenmenü aus. In der Dropdown-Liste sind die aktiven Felder in der Ansicht zu sehen. Wählen Sie in der Ansicht anschließend eine Markierung aus, um die verwandten Daten anzuzeigen.

![Das über die Symbolleiste zugängliche Hervorhebungsmenü.](/tableau/current/de-de/public/desktop/de-de/Img/highlightaction10.png)

Beispiel: In der Ansicht unten ist der Umsatz im Vergleich zum Gewinn nach Region. Wenn Sie die Hervorhebung für die Versandart aktivieren, wenn eine Markierung ausgewählt ist, werden alle anderen Markierungen, die über die Versandart dieser Markierung versendet wurden, hervorgehoben. In diesem Beispiel sehen Sie schnell alle Produkte aus den USA, die über Second Class versandt wurden.

![Mit dem Highlighter werden alle per Second-Class versendeten Produkte in einer Visualisierung angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/highlightaction11.png)

Über das Symbolleistenmenü können Sie hervorzuhebende Elemente auch nach Alle Felder oder Datumsangaben und Uhrzeiten auswählen. Bei der Option Alle Felder werden beim Ermitteln der übereinstimmenden Datensätze alle anderen Felder berücksichtigt; bei Datumsangaben und Uhrzeiten werden alle Felder mit Datumsangaben und Uhrzeiten berücksichtigt.

Wenn Sie die Symbolleisten-Schaltfläche "Hervorheben" in Tableau Desktopverwenden, wird eine Aktion im Dialogfeld "Aktionen" erstellt. Sie können die Aktion ändern, um ein anspruchsvolleres Hervorhebungsverhalten zu erstellen. Weitere Informationen zum Bearbeiten von Aktionen finden Sie unter [Erstellen erweiterter Hervorhebungsaktionen](https://help.tableau.com/current/public/desktop/de-de/actions_highlight_advanced.htm).

Außerdem können Sie mit der Symbolleistenschaltfläche die Hervorhebung für die gesamte Arbeitsmappe oder nur für das aktive Blatt deaktivieren. Diese Optionen deaktivieren nur die Hervorhebung für Legenden. Sie deaktivieren nicht die Fähigkeit zum manuellen Hervorheben von Markierungen oder zur Verwendung der Steuerung über die Hervorhebungsoption.

Wenn Sie die Hervorhebung über die Symbolleistenschaltfläche deaktivieren, wird das Hervorhebungssymbol in der Legende abgeblendet, und die Menüoption Ausgewählte Elemente hervorheben wird im Kontextmenü für die Legende ausgegraut.

![Option zum Deaktivieren der Hervorhebung in der Symbolleiste.](/tableau/current/de-de/public/desktop/de-de/Img/highlightaction12.png)