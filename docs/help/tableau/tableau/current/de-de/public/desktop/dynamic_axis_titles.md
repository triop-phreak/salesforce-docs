---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 666f5534043060c761da8e2b5caea33c7955efb79fde6b0d4590f119a53cbe50
title: Verwenden dynamischer Achsentitel
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c15412c68ff418f155fea8e951deb2ded534a29d38023e2b925a6599430a108
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden dynamischer Achsentitel

Dank der Flexibilität von Tableau sind Autoren in der Lage, schnell verschiedene Datensätze zu analysieren und Daten in unterschiedlichen Visualisierungen darzustellen, um eine genauere Analyse vorzunehmen. Doch mit dieser Flexibilität geht auch die Notwendigkeit einher, die in einer Visualisierung verwendeten Daten korrekt anzugeben. So ist es beispielsweise wichtig, die Maßeinheiten zu kommunizieren, die sich je nach Parameterwert ändern können. Stellen Sie sich vor, Sie sehen sich eine Wettervisualisierung an, die eine Vorhersage von 25 Grad anzeigt. In Fahrenheit könnte diese Vorhersage ein herrlicher Skiausflug sein. Doch in Celsius wäre der Strand die bessere Destination.

Als Autor können Sie dynamische Achsentitel verwenden, um Achsentitel je nach Parameterwert oder Einzelwertfeld (z. B. einer LOD-Berechnung) zu aktualisieren. Mit [Parameter tauschen](https://help.tableau.com/current/pro/desktop/de-de/parameters_swap.htm) werden die Achsentitel entsprechend den verwendeten Daten aktualisiert.

## Unterstützte Feldtypen

Damit Felder als dynamische Achsentitel verwendet werden können, müssen sie Folgendes sein:

- Eine Einzelwert- und eine [feste LOD-Berechnung](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_lod_fixed.htm)
- Ein Parameter
- Ein konstantes berechnetes Feld
- Ein Top-1-Satz

## Konfigurieren eines dynamischen Achsentitels

1. Ziehen Sie aus einem Tableau-Blatt ein fortlaufendes Feld in einen Container.
2. Doppelklicken Sie auf die Achse, um das Dialogfeld Achse bearbeiten zu öffnen.
3. Wählen Sie unter dem Abschnitt Achsentitel das Feld aus der Liste aus, das Sie für Ihren Achsentitel verwenden möchten.
4. Schließen Sie das Dialogfenster Achse bearbeiten.

Folgen Sie für einen komplexeren Anwendungsfall zuerst den Schritten in [Beispiel: Austauschen von Kennzahlen mithilfe von Parametern](https://help.tableau.com/current/pro/desktop/de-de/parameters_swap.htm). Führen Sie dann die folgenden Schritte aus:

1. Doppelklicken Sie auf die X-Achse, um das Dialogfeld Achse bearbeiten zu öffnen.
2. Wählen Sie unter dem Abschnitt Achsentitel die Option Parameter und dann die Auswahl „Platzhalter 2“ aus.
3. Schließen Sie das Dialogfenster Achse bearbeiten.
4. Wiederholen Sie diese Schritte für die y-Achse mit Platzhalter 1.

Wenn nun die Parameter geändert werden, werden die Achsentitel entsprechend den angezeigten Daten aktualisiert.

## Einschränkungen und Grenzfälle

Dynamische Achsentitel werden gelöscht, wenn der Visualisierungstyp mit "Zeig es mir!" geändert wird. Wenn Sie Untertitel verwenden, werden auch diese wie bei benutzerdefinierten Titeln nach dem dynamischen Achsentitel angezeigt. Automatische Untertitel werden nur dann ausgefüllt, wenn Sie eine Achse mit fortlaufenden Datumswerten haben, die auf ein einzelnes Jahr mit mindestens zwei Zeiträumen gefiltert wird. Die dynamische Achsentitelfunktion funktioniert nicht, wenn das Arbeitsblatt in [Storys](https://help.tableau.com/current/pro/desktop/de-de/stories.htm) verwendet wird (einer Folge von Visualisierungen, die zusammenarbeiten, um Informationen zu vermitteln).