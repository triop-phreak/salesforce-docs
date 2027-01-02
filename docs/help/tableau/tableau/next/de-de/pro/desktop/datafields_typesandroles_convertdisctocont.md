---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7c66895663797d1a52821bd16b451d53a8ccfb71b83cc0d4e364c2e068064fd
title: Konvertieren von diskreten Feldern in fortlaufende Felder und umgekehrt
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed3d01e070f7bcb0c65643721ef71232492a2a534dcbd9e9a6c95a6f46155d10
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Konvertieren von diskreten Feldern in fortlaufende Felder und umgekehrt

Sie können diskrete Kennzahlen in fortlaufende Kennzahlen konvertieren und umgekehrt. Außerdem lassen sich Datumsdimensionen und andere numerische Dimensionen in diskrete oder fortlaufende Datumsdimensionen konvertieren. Weitere Informationen zu fortlaufenden und diskreten Feldern finden Sie unter [Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/v0.0/pro/desktop/de-de/datafields_typesandroles.htm).

Sie können auch die Funktion [Konvertieren einer Kennzahl in eine Dimension](https://help.tableau.com/v0.0/pro/desktop/de-de/datafields_typesandroles_convertdimtomeas.htm) nutzen.

## Konvertieren von Kennzahlen

Sie können diskrete Kennzahlen in fortlaufende Kennzahlen konvertieren und umgekehrt. Klicken Sie auf das Feld und wählen Sie Diskret oder Fortlaufend. Fortlaufende Felder werden grün dargestellt, diskrete Felder dagegen blau.

Bei Kennzahlen im Datenbereich klicken Sie mit der rechten Maustaste auf das Feld und wählen Sie In diskret konvertieren bzw. In fortlaufend konvertieren. Die Farbe des Felds wird entsprechend angepasst.

## Konvertieren von Datumsfeldern

Sie können Datumsfelder in diskrete oder fortlaufende Felder konvertieren. Diskrete Datumsangaben fungieren als Beschriftungen, und kontinuierliche Datumsangaben haben eine Achse, die einer Kennzahl ähnelt.

Klicken Sie auf ein beliebiges Datumsfeld in der Ansicht und konvertieren Sie das Feld mit der entsprechenden Option im Kontextmenü in ein fortlaufendes bzw. diskretes Feld:

Zum Konvertieren eines Datumsfelds im Datenbereich (womit die Standardeinstellung für das Ziehen dieses Felds in eine Ansicht bestimmt wird) klicken Sie mit der rechten Maustaste auf das Feld und wählen Sie In Diskret konvertieren bzw. In fortlaufend konvertieren.

## Verwenden des Dialogs „Feld ablegen“

In manchen Anwendungsfällen können Sie als Abkürzung ein Feld mit der rechten Maustaste (auf einem Mac bei gedrückter Wahltaste) aus dem Datenbereich in die Ansicht ziehen. Dadurch wird das Dialogfeld „Feld ablegen“ mit verschiedenen Formen des Felds geöffnet. Welche Optionen verfügbar sind, hängt vom Datentyp des gezogenen Felds ab. Der Hauptzweck dieses Dialogfelds besteht in der Auswahl der Aggregation. Es können jedoch auch Optionen zum Ändern einer Dimension in eine Kennzahl oder zur Auswahl zwischen fortlaufend und diskret angeboten werden.

![](/tableau/next/de-de/pro/desktop/de-de/Img/dropfield_string.png "Der Dialog „Feld ablegen“ für eine Zeichenfolgendimension")

Wählen Sie die gewünschte Option aus und klicken Sie auf „OK“, um den Ziehvorgang abzuschließen.