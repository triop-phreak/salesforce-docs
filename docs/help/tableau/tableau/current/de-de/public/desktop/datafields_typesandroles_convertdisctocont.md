---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac31e887da9adffcd6da19c96516ed6b32faee0738bb3bc03985e7086afb5658
title: Konvertieren von diskreten Feldern in fortlaufende Felder und umgekehrt
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4840ba775fffd5e19816c169f12c5e275604380e1b0c94c563dfa39bb6c09fb5
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Konvertieren von diskreten Feldern in fortlaufende Felder und umgekehrt

Sie können diskrete Kennzahlen in fortlaufende Kennzahlen konvertieren und umgekehrt. Außerdem lassen sich Datumsdimensionen und andere numerische Dimensionen in diskrete oder fortlaufende Datumsdimensionen konvertieren. Weitere Informationen zu fortlaufenden und diskreten Feldern finden Sie unter [Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles.htm).

Sie können auch die Funktion [Konvertieren einer Kennzahl in eine Dimension](https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles_convertdimtomeas.htm) nutzen.

## Konvertieren von Kennzahlen

Sie können diskrete Kennzahlen in fortlaufende Kennzahlen konvertieren und umgekehrt. Klicken Sie auf das Feld und wählen Sie Diskret oder Fortlaufend. Fortlaufende Felder werden grün dargestellt, diskrete Felder dagegen blau.

Bei Kennzahlen im Datenbereich klicken Sie mit der rechten Maustaste auf das Feld und wählen Sie In diskret konvertieren bzw. In fortlaufend konvertieren. Die Farbe des Felds wird entsprechend angepasst.

## Konvertieren von Datumsfeldern

Sie können Datumsfelder in diskrete oder fortlaufende Felder konvertieren. Diskrete Datumsangaben fungieren als Beschriftungen, und kontinuierliche Datumsangaben haben eine Achse, die einer Kennzahl ähnelt.

Klicken Sie auf ein beliebiges Datumsfeld in der Ansicht und konvertieren Sie das Feld mit der entsprechenden Option im Kontextmenü in ein fortlaufendes bzw. diskretes Feld:

Zum Konvertieren eines Datumsfelds im Datenbereich (womit die Standardeinstellung für das Ziehen dieses Felds in eine Ansicht bestimmt wird) klicken Sie mit der rechten Maustaste auf das Feld und wählen Sie In Diskret konvertieren bzw. In fortlaufend konvertieren.

## Verwenden des Dialogs „Feld ablegen“

In manchen Anwendungsfällen können Sie als Abkürzung ein Feld mit der rechten Maustaste (auf einem Mac bei gedrückter Wahltaste) aus dem Datenbereich in die Ansicht ziehen. Dadurch wird das Dialogfeld „Feld ablegen“ mit verschiedenen Formen des Felds geöffnet. Welche Optionen verfügbar sind, hängt vom Datentyp des gezogenen Felds ab. Der Hauptzweck dieses Dialogfelds besteht in der Auswahl der Aggregation. Es können jedoch auch Optionen zum Ändern einer Dimension in eine Kennzahl oder zur Auswahl zwischen fortlaufend und diskret angeboten werden.

![](/tableau/current/de-de/public/desktop/de-de/Img/dropfield_string.png "Der Dialog „Feld ablegen“ für eine Zeichenfolgendimension")

Wählen Sie die gewünschte Option aus und klicken Sie auf „OK“, um den Ziehvorgang abzuschließen.