---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66b1dbe24e86359b9a58ef43a650c2cc2c08a8027ad0a834348e161815f28e57
title: Unbekannte oder mehrdeutige Orte bearbeiten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_editlocation.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_editlocation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31467ae3bd9dfb00f88604a528cd0eb703adf9a45421fdc4ba43d504a7509500
description: Edit unknown or ambiguous locations that Tableau does not recognize on a map.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Unbekannte oder mehrdeutige Orte bearbeiten

Es kann vorkommen, dass Tableau einen Ortsnamen in Ihren Daten nicht erkennt. Wenn dies geschieht, werden diese Werte in der unteren rechten Ecke der Karten-Ansicht als **unbekannt** markiert. Dies kann passieren, wenn eine Position oder Abkürzung vorhanden ist, die von Tableau nicht erkannt wird, oder wenn der Ort mehrdeutig ist und an mehreren Stellen vorhanden ist.

In diesem Fall können Sie der Ansicht zusätzliche Informationen hinzufügen, um Orte zu definieren, oder die unbekannten Ortsnamen so bearbeiten, dass sie den bekannten Orten zugeordnet werden.

## Weitere Felder zum Anzeigen hinzufügen

Wenn Ihr Datensatz mehrdeutige Orte enthält (z. B. "Aberdeen"), die in mehreren Staaten oder Ländern erscheinen könnten, definiert das Hinzufügen eines anderen geografischen Felds in der Ansicht den richtigen Speicherort für diese Daten. Wenn im Datenbereich eine Hierarchie vorhanden ist, verwendet Tableau automatisch die entsprechenden Ebenen der Hierarchie, um die Mehrdeutigkeiten zu lösen.

## Bearbeiten von Orten im Menü "Spezielle Werte"

Manchmal können unbekannte Orte angezeigt werden, da ein Schreibfehler oder ein anderes Problem vorliegt. In diesem Fall können Sie die unbekannten oder mehrdeutigen Orte in den Daten mithilfe des Menüs Spezielle Werte korrigieren. Gehen Sie dazu wie folgt vor: 

1. Klicken Sie in der unteren rechten Ecke der Ansicht auf den Indikator für spezielle Werte, der die Anzahl der unbekannten Orte in der Karte auflistet. Dadurch wird das Dialogfeld "Spezielle Werte" geöffnet.
2. Wählen Sie Orte bearbeiten im Dialogfeld "Spezielle Werte" aus.
    
    ![Eine Karte der Vereinigten Staaten mit blauen Kreisen, die Datenpunkte darstellen, und einer Meldung zu drei nicht identifizierten Standorten.](/tableau/current/de-de/public/desktop/de-de/Img/editlocation1.png)

**Hinweis:** Wenn der Indikator für spezielle Werte nicht sichtbar ist, können Sie Karte > Orte bearbeiten auswählen

Im Dialogfeld "Orte bearbeiten" können Sie für Tableau nicht erkannte und mehrdeutige Werte erläutern.

### Mehrdeutige Orte bearbeiten

Sowohl nicht erkannte als auch mehrdeutige Orte können im Dialogfeld "Orte bearbeiten" aufgelistet werden.

Sie können einige mehrdeutige Orte korrigieren, indem Sie Land/Region und/oder Bundesland/Kanton für jede Stadt in einem bestimmten Feld in den Daten angeben, indem Sie entweder einen Wert angeben, wenn Ihre Daten nur einen Bundesstaat umfassen, oder indem sie sie Tableau mitteilen, das daraufhin die betreffenden Felder referenziert. Diese Option befindet sich im Abschnitt "Geografische Rollen" des Dialogfelds "Orte bearbeiten". Wenn Sie beispielsweise über mehrere mehrdeutige Städte verfügen, können Sie ein Bundesland/Kanton angeben, um dies zu beheben.

![Fenster „Standorte bearbeiten“ mit erweiterter Dropdown-Liste „Bundesstaat/Provinz“, in dem eine Änderung von „Keine“ zum Feld „Von“ (Bundesstaat oder Provinz) angezeigt wird.](/tableau/current/de-de/public/desktop/de-de/Img/editlocation4.png)

Wenn sich in den Registerkarten "Land/Region" oder "Bundesland/Kanton" im Menü "Orte bearbeiten" mehrdeutige Orte befinden, sollten Sie diese zuerst korrigieren. Dies kann Probleme mit mehrdeutigen Orten mit kleineren geografischen Rollen wie Städten lösen.

### Unbekannte Orte bearbeiten

Klicken Sie im Dialogfeld "Orte bearbeiten" auf eine der Zellen vom Typ Nicht erkannt, um einen bekannten Ort mit Ihren unbekannten Daten abzugleichen. Wenn Sie auf eine nicht erkannte Zelle klicken, wird ein Suchfeld angezeigt. Sobald Sie mit der Eingabe in das Suchfeld beginnen, generiert Tableau eine Liste der möglichen Orte. Wählen Sie einen Ort aus der Liste aus.

![Fenster „Standorte bearbeiten“ mit Optionen zum Festlegen geografischer Rollen und einer Dropdown-Liste mit erweiterten Städteoptionen im Abschnitt „Werte mit Standorten abgleichen“.](/tableau/current/de-de/public/desktop/de-de/Img/editlocation2_482x412.png)

Alternativ können Sie Breitengrad und Längengrad eingeben, um den Wert manuell zu einem Ort in der Karte zuzuordnen. Beginnen Sie dazu mit der Eingabe in die nicht erkannte Zelle, und wählen Sie im Dropdown-Menü die Option Breitengrad und Längengrad eingeben aus.

![Rufen Sie den Dialog „Breitengrad und Längengrad“ für nicht erkannte geografische Daten auf.](/tableau/current/de-de/public/desktop/de-de/Img/maps_editlocation.png)

**Hinweis:** Geben Sie den Breiten- und Längengrad als Dezimalwert ein. Beispiel: Addis Ababa ist Breitengrad: 9.033140, Längengrad: 38.750080.

### Beschränken von Orten in der Liste

Standardmäßig werden alle möglichen Orte im Dropdown-Menü aufgelistet. Um die Liste auf Orte zu beschränken, die noch nicht mit Ihren Daten abgeglichen wurden, wählen Sie die Option Nur Orte ohne Übereinstimmung in Dropdown-Liste anzeigen in der unteren linken Ecke des Dialogfelds "Orte bearbeiten" aus.

## Siehe auch:

[Zuweisen geografischer Rollen](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm)

[Von Tableau unterstützte Standortdaten zum Erstellen von Kartenansichten](https://help.tableau.com/current/public/desktop/de-de/maps_data.htm)