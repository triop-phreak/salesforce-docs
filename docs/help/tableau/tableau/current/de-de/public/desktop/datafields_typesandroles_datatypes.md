---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04c71575d620ac095abc0161b35118c9a76087041d78e968a114c433f2d9fe13
title: Datentypen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 500eeb5d8b3c37a698960e2d84dce91fbd4e5c232c1dd972e39be6545a964f70
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Datentypen

Alle Felder in einer Datenquelle haben einen Datentyp. Der Datentyp berücksichtigt die Art der in diesem Feld gespeicherten Informationen, beispielsweise Ganzzahlen (410), Datumsangaben (23.1.2025) und Zeichenfolgen ("Belgien"). Der Datentyp eines Felds wird im **Datenbereich** mit einem der unten aufgeführten Symbole identifiziert.

## Symbole für Datentypen in Tableau

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Symbol</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Datentyp</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/symbol_text.png" style="text-align: center;" alt="Textwerte oder Zeichenfolgenwerte."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Textwerte (Zeichenfolge)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/symbol_date.png" style="text-align: center;" alt="Symbol für Datumswerte."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Datumswerte</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/symbol_datetime.png" alt="Datums- und Uhrzeitwerte."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Datums- und Uhrzeitwerte</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/symbol_number.png" style="text-align: center;" alt="Numerische Werte."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Numerische Werte (Ganzzahl oder Dezimalzahl)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/symbol_bool.png" style="text-align: center;" alt="Boolesches Symbol „true“."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Boolesche Werte (nur relational)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/geoicon.png" style="text-align: center;" alt="Globussymbol, das darauf hinweist, dass auf das Feld eine geografische Rolle angewendet wurde."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Geografische Werte (Verwendung mit Karten)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Bildrolle (wird mit Bildlink-URLs verwendet)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="Symbol für die Schema Viewer-Gruppencluster."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Cluster-Gruppe (verwendet mit <a href="https://help.tableau.com/current/public/desktop/de-de/clustering.htm" target="_blank" class="xref">Suchen von Clustern in Daten</a>)</td></tr></tbody></table>

Sie können den Datentyp eines Felds auf der Seite **Datenquelle** oder im Bereich **Daten** ändern.

## Ändern des Datentyps eines Felds auf der Seite "Datenquelle"

Manchmal interpretiert Tableau den Datentyp eines Felds falsch. Tableau könnte möglicherweise ein Feld, das Datumsangaben enthält, als Datentyp "Ganzzahl" und nicht als Datentyp "Datum" interpretieren.

Sie können den Datentyp eines Felds, das Teil der ursprünglichen Datenquelle war (im Gegensatz zu einem in Tableau erstellten Feld), auf der Seite **Datenquelle** ändern.

1. Klicken Sie auf das Symbol für den Datentyp des Feldes (wie in der Tabelle oben dargestellt).
2. Wählen Sie aus der Dropdown-Liste einen neuen Datentyp aus:
    
    ![Dropdown-Liste „Datentyp“ mit ausgewählten Zeichenfolgen und Standardoptionen.](/tableau/current/de-de/public/desktop/de-de/Img/datatype0.png)

**Tipp**: Ändern Sie Datentypen unbedingt, bevor Sie einen Extrakt erstellen. Andernfalls sind Ihre Daten möglicherweise nicht genau. Wenn beispielsweise ein Gleitkommafeld in der ursprünglichen Datenquelle von Tableau als eine Ganzzahl interpretiert wird und Sie Ihren Extrakt erstellen, bevor Sie den Datentyp des Felds ändern, werden die Werte im resultierenden Gleitkommafeld in Tableau abgeschnitten und somit ungenauer.

Informationen über das Ändern von Datentypen auf der Seite Datenquelle finden Sie auf der [Datenquellenseite](https://help.tableau.com/current/public/desktop/de-de/environment_datasource_page.htm).

## Ändern des Datentyps eines Felds im Datenbereich

Klicken Sie zum Ändern des Datentyps eines Felds im Bereich Daten links neben den Feldnamen und wählen Sie aus der Dropdown-Liste einen neuen Datentyp aus.

![In einem Dropdown-Menü werden die Datentypen für ein Feld angezeigt, wobei „Zeichenfolge“ ausgewählt ist.](/tableau/current/de-de/public/desktop/de-de/Img/datatype2.png)

## Ändern des Datentyps eines Felds in der Ansicht

Klicken Sie zum Ändern des Datentyps in einer Ansicht mit der rechten Maustaste (Ctrl+Mausklick auf einem Mac) auf das Feld im Bereich Daten, wählen Sie Datentyp ändern aus und wählen Sie dann den entsprechenden Datentyp aus der Dropdown-Liste aus.

![Dropdown-Menü mit ausgewählter Option „Datentyp ändern“ und ausgewählten Unteroptionen „Zeichenfolge“ und „Standard“.](/tableau/current/de-de/public/desktop/de-de/Img/datatype1.png)

**Hinweis:** Es kann auch der Fall sein, dass die Daten in Ihrer Datenbank über eine so hohe Genauigkeit verfügen, dass diese von Tableau nicht modelliert werden kann. Wenn Sie diese Werte der Ansicht hinzufügen, wird rechts in der Statusleiste eine Genauigkeitswarnung angezeigt. Informationen hierzu finden Sie unter [Statusleisteninformationen](https://help.tableau.com/current/public/desktop/de-de/environment_workspace.htm#StatusBar).

## Gemischte Datentypen in Daten aus Dateien

Die meisten Spalten in Microsoft Excel, Microsoft Access oder CSV (Kommas als Trennzeichen) enthalten Werte vom gleichen Datentyp (Boolesche Werte, Datumsangaben, Zahlen oder Text). Wenn Sie eine Verbindung zu der Datei herstellen, erstellt Tableau im entsprechenden Teil des Datenbereichs für jede Spalte ein Feld. Datumsangaben und Textwerte sind Dimensionen, und Zahlen sind Kennzahlen.

Dateien, mit denen Sie eine Verbindung herstellen, können jedoch eine Mischung von Datentypen enthalten, z. B. Zahlen und Text oder Zahlen und Datumsangaben. Wenn Sie eine Verbindung zur Datei herstellen, wird die Spalte mit den gemischten Werten in Tableau einem Feld mit einem einzelnen Datentyp zugeordnet. Daher kann eine Spalte, die Zahlen und Datumsangaben enthält, einem numerischen Datentyp (dadurch wird sie zu einer Kennzahl) oder einem Datumsdatentyp zugeordnet werden (in diesem Falle behandelt sie Tableau als Dimension).

Tableau bestimmt die Zuordnung von Spalten mit gemischten Werten bei einer Excel-Datenquelle aus den Datentypen der ersten 10.000 Zeilen und bei einer CSV-Datenquelle aus den Datentypen der ersten 1.024 Zeilen. Wenn es sich z. B. bei den meisten der ersten 10.000 Zeilen um Textwerte handelt, wird der ganzen Spalte der Datentyp "Text" zugeordnet.

**Hinweis:** Leere Zellen führen auch zur Erstellung von Spalten mit gemischten Werten, weil sich ihre Formatierung von Text, Datumsangaben oder Zahlen unterscheidet.

Wenn Tableau einen Datentyp für jedes Feld bestimmt und die Werte in einem Feld diesem Datentyp nicht entsprechen, behandelt Tableau das Feld je nach Datentyp auf eine von mehreren verschiedenen Weisen. Tableau füllt solche Felder beispielsweise manchmal mit Null-Werten wie in der folgenden Tabelle:

| Zugeordneter Datentyp | Behandlung anderer Datentypen im Feld |
| --- | --- |
| Text | Datumsangaben und Zahlen werden als Text behandelt. Es werden keine Nullwerte erstellt. |
| Datumsangaben | Text wird als Nullwert behandelt. Eine Zahl wird als Tag in numerischer Reihenfolge ab dem 01.01.1900 behandelt. |
| Zahlen | Text wird als Nullwert behandelt. Ein Datum wird als Anzahl an Tagen seit dem 01.01.1900 behandelt. |
| Boolesch | Text, Datumsangaben und Zahlen werden als Null behandelt. |

Falls es beim Verwenden von Feldern, die auf Spalten mit gemischten Werten basieren, bei der Datenanalyse zu Problemen kommt, können Sie wie folgt vorgehen:

- Formatieren Sie leere Zellen in der zugrunde liegenden Datenquelle, damit diese mit dem Datentyp der Spalte übereinstimmen.
- Erstellen Sie eine neue Spalte, die keine gemischten Werte enthält.