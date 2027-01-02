---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93601a290ffec482c47e57169c405bc600433210a2c084dd532f7bbb498e679b
title: Verwenden von Feld- und Filterwerten in Namen von Aktionen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 747af493b39ddcf7710b88adc2d7f3733f35e7b4f5a955e2ac25c5d9759bbb10
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Feld- und Filterwerten in Namen von Aktionen

Zusätzlich zur Nutzung von Feld-, Parameter- und Filterwerten in URLs können Sie diese Informationen als Variablen in den Namen von Aktionen verwenden. Der Name der Aktion wird im Kontextmenü angezeigt, wenn eine Aktion über das Menü gestartet wird. Die Nutzung von Feld- und Filtervariablen im Namen ist nützlich, wenn die Aktion speziell der ausgewählten Markierung zugeordnet werden soll. In einer Ansicht, in der Informationen zu Immobilien angezeigt werden, können Sie einer URL-Aktion den Namen „Satellitenbild von <Addresse> anzeigen“ geben. Wenn Sie mit der rechten Maustaste (Ctrl+Klick bei einem Mac) auf eine Markierung klicken, wird das <Address>-Tag durch den Ortswert ersetzt, der dieser Markierung zugeordnet ist.

1. Geben Sie im Dialogfeld "Aktion hinzufügen" die ersten Zeichen des Namens für die Aktion ein.
2. Positionieren Sie den Cursor an der Stelle, an der Sie den Feld- oder Filterwert einfügen möchten.
3. Klicken Sie auf den Pfeil rechts vom Textfeld, und wählen Sie das Feld bzw. den Filter aus, das bzw. den Sie als Variable hinzufügen möchten. Der Name des Felds oder des Filters wird zwischen eckigen Klammern hinzugefügt.
    
    ![Ein Menü, in dem verschiedene Optionen für eine URL-Aktion angezeigt werden, wobei die Option „Versandmodus“ hervorgehoben ist.](/tableau/next/de-de/pro/desktop/de-de/Img/parameter4.png)
    
    Hier ist ein fertiges Beispiel für eine Aktion, die aus einem QuickInfo-Menü ausgeführt wird:
    
    ![Ein Tooltip mit einem hervorgehobenen Hyperlink](/tableau/next/de-de/pro/desktop/de-de/Img/action_name.png)