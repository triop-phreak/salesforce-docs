---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c6c188c86c78c6e9fc4e74e885d81ccf97e8c4c2568d21614e5c448b86a4474
title: Der Datensatz „Buchhandlung“
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/bookshop_data.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/bookshop_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e709bb4d3fbbc01605d8c8d3cb5dc1a5aa00a2152618967da97e9b95588cef3b
description: Download the Bookshop sample dataset and data dictionary to learn about relationships in Tableau.
---
[Zum Hauptinhalt springen](#main-content)

# Der Datensatz „Buchhandlung“

Der Datensatz „Buchhandlung“ wurde für Tableau Desktop 2020.2 erstellt, um Beziehungen – die neuen Datenmodellierungsfunktionen zum Kombinieren von Daten – vorzuführen.

## Herunterladen von Dateien

Sie können die Rohdaten herunterladen und Ihr eigenes Datenmodell von Grund auf neu zu erstellen. Alternativ dazu können Sie auch eine der vorgefertigten Datenquellen herunterladen, um direkt in die Analyse mit Beziehungen einzusteigen.

- Rohdaten (xlsx)
    - [Bookshop.xlsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.xlsx): Die Rohdaten als XLSX-Datei
    - [BookshopLibraries.xlsx](https://help.tableau.com/samples/en-us/bookshop/BookshopLibraries.xlsx): Weitere Bibliothekstabellen, die n:n-Beziehungen einführen (enthält nur die zusätzlichen Bibliothekstabellen)
- Verpackte Datenquellendateien (tdsx)
    - [Bookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.tdsx): Eine gepackte TDSX-Datei mit der vorab erstellten zugehörigen Datenquelle und einigen hinzugefügten Metadatenanpassungen
    - [MinimalBookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/MinimalBookshop.tdsx): Die gleichen Tabellen wie in Bookshop.tdsx, aber ohne Metadaten oder Bereinigung
    - [Bookshop\_libraries.tdsx](https://help.tableau.com/samples/en-us/bookshop/bookshop_libraries.tdsx): Eine gepackte TDSX-Datei, die die Bibliothekstabellen zu Bookshop.tdsx (die alle Tabellen enthält) hinzufügt.

_So stellen Sie eine Verbindung zu einer heruntergeladenen .tdsx her_

1. Öffnen Sie Tableau Desktop.
2. Wählen Sie im Verbindungsbereich auf der linken Seite die Option **Mehr** unter der Überschrift **Mit einer Datei** aus.
3. Navigieren Sie zu der Stelle, an der Sie die heruntergeladene TDSX-Datei gespeichert haben, und doppelklicken Sie auf die Datei (oder wählen Sie sie aus, und klicken Sie dann auf „Öffnen“).

## Über den Datensatz

Der Datensatz „Buchhandlung“ besteht aus 13 Tabellen, die auf die folgende Weise miteinander in Beziehung stehen:

![Ein Datenbankschema für Buchdaten.](/tableau/current/de-de/public/desktop/de-de/Img/Bookshop_schema.png)

**Hinweis**: Das zentrale Konzept bei diesem Datensatz beruht eher auf einem _Buch_ als auf einer _Ausgabe_. Ein Buch ist ein Konzept mit Attributen wie Autor, Titel und Genre. Eine Ausgabe ist eine physische Version des Buchs mit Attributen wie Format (Hardcover, Taschenbuch), Veröffentlichungsdatum und Seitenanzahl.

### Datenwörterbuch

Einige Felder müssen möglicherweise etwas näher erklärt werden.

- Das Feld **Rating** (Bewertung) in der Tabelle "Ratings" (Bewertungen) verfügt über eine Skala von 1–5, wobei 5 hoch ist.
- Das Feld **Format** ist eine detaillierte Aufschlüsselung des Formats. Alles andere als "Hardcover" könnte als "Paperback" angesehen werden.
- **ISBN** steht für die Internationale Standardbuchnummer. Hierbei handelt es sich um eine eindeutige 13-stellige Kennung, die jeder Ausgabe eines Buchs gegeben wird. Die ISBN ist im Strichcode verschlüsselt und wird in Verbindung mit dem Strichcode für den Preis dargestellt.
- Die Felder **ItemID** und **OrderID** sind hierarchisch. Ein Auftrag kann mehrere Elemente enthalten.
- Das Feld **Staff Comment** (Mitarbeiterkommentar) enthält Zusammenfassungen und Bewertungen für einige der Bücher.

### Beim Erstellen Ihrer eigenen Datenquelle

1. Die Tabellen **Publisher** (Veröffentlicher) und **Sales** (Umsatz) müssen sich auf die Tabelle **Edition** (Ausgabe) beziehen.
2. Die Tabellen **Buch** und **Info** können in der Berechnung `BookID = [BookID1]+[BookID2]` verbunden oder verknüpft werden.
    - Eine innere Verknüpfung wird vorgeschlagen.
    - Die Tabelle **Serie** kann nur verwendet werden, wenn die Tabelle „Informationen“ Bestandteil der Datenquelle ist.

- _optional:_

1. Wir empfehlen, die logische Tabelle von „Buch“ umzubenennen, die mit der Information „Buch“ oder ähnlichem verknüpft ist.
2. Die vier „Umsatz“-Tabellen können unabhängig voneinander analysiert werden. Wenn sie jedoch vereinigt werden, empfiehlt es sich, die Vereinigung „Umsatz“ oder ähnlich umzubenennen.
3. Die meisten zum Erstellen von Beziehungen verwendeten Felder werden für die Analyse nicht benötigt und können ausgeblendet werden, sobald das Datenmodell erstellt wurde.

- Felder, die mit der Zeichenfolge „ID“ enden, können ausgeblendet werden. (Beispiel: „ReviewID“ und „ReviewerID“ aus „Bewertungen“ und „ItemID“ und „OrderID“ aus „Umsatz“.)
- Die ISBN sollte, idealerweise aus der Tabelle "Edition", als ID jeder Edition beibehalten werden. Das ISBN-Feld in der Tabelle für vereinigte Verkäufe kann ausgeblendet werden.
- Das Feld "Titel" in der Tabelle "Award" (Auszeichnung) kann ausgeblendet werden.
- Die Blatt- und Tabellenfelder aus der Vereinigung enthalten ebenfalls keine eindeutigen Informationen und können ausgeblendet werden.

5. Um das Datenmodell zu vereinfachen, lauten die wichtigsten Tabellen **Buch**, **Autor** und **Ausgabe**. Die Tabellen, die am einfachsten weggelassen werden können, wobei die Auswirkungen minimal sind, wären **Ausleihen** und **Bewertungen**, gefolgt von **Auszeichnung**, **Veröffentlicher**, **Umsatz** oder **Info** und **Serie**.

## Bookshop Libraries

Die Datei "BookshopLibraries.xlsx" führt neue Tabellen zu Bibliotheken ein, um n:n-Beziehungen zu unterstützen. Die Tabelle "Katalog" bezieht sich auf die Tabelle "ISBN-Ausgaben". Die Tabelle "Bibliotheksprofile" bezieht sich auf die Tabelle "Katalog" als n:n-Beziehung in "Bibliotheks-ID".

![](/tableau/current/de-de/public/desktop/de-de/Img/bookshop_libraries_schema.png)

### Datenwörterbuch

Bibliotheksprofil

- Das Feld **Bibliothek** ist der Name der Bibliothek.
- Das Feld **Bibliotheks-ID** ist eine ID, die auch in der Tabelle "Katalog" verwendet wird.
- Das Feld **Konsortiumsmitglied** ist ein Ja/Nein-Feld, das angibt, ob die Bibliothek Teil eines größeren Netzwerks von Bibliotheken ist, die Fernleihen anbieten und andere Dienste gemeinsam nutzen.
- Das Feld **Privat** ist ein Ja/Nein-Feld, das angibt, ob es sich um eine Bibliothek nur für Mitglieder oder um eine öffentliche Einrichtung handelt.
- **Mitarbeitertyp** und **Mitarbeiteranzahl** beschreiben zusammen, wie viele Bibliothekare, Bibliotheksassistenten und Bibliothekstechniker für jede Bibliothek arbeiten.

Katalog

- **Leih-ID** ist eine eindeutige Kennung für die Kombination von ISBN und Bibliothek, die verwendet wird, um die **Anzahl der Kopien** in einer Bibliothek nachzuverfolgen. Wenn die Idle Hour-Bibliothek beispielsweise über zwei Taschenbuchkopien und eine Hardcover-Kopie eines Titels verfügt, gibt es zwei "Leih-IDs".
- Das Feld **Bibliotheks-ID** ist eine ID, die auch in der Tabelle "Bibliotheksprofil" verwendet wird.

Struktur der Tabelle "Bibliotheksprofil"

Die Tabelle „Bibliotheksprofil“ wurde ursprünglich als nicht pivotierte Tabelle formatiert, mit einer Spalte für jeden Typ von Mitarbeiter:

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col><col><col></colgroup><tbody><tr><td>Bibliothek</td><td>Bibliotheks-ID</td><td>Konsortiumsmitglied</td><td>Privat</td><td>Bibliothekare</td><td>Bibliothekstechniker</td><td>Bibliotheksassistenten</td></tr><tr><td><p>Idle Hour-Bibliothek</p></td><td>L-IHL</td><td>Ja</td><td>Nein</td><td>53</td><td>61</td><td>16</td></tr><tr><td><p>The Bibliophile’s Shelves</p></td><td>L-BS</td><td>Ja</td><td>Ja</td><td>4</td><td>3</td><td>0</td></tr><tr><td><p>Armchair Athanaeum</p></td><td>L-AA</td><td>Nein</td><td>Ja</td><td>6</td><td>0</td><td>0</td></tr><tr><td>Old Friend Library</td><td>L-OFL</td><td>Ja</td><td>Nein</td><td>3</td><td>5</td><td>17</td></tr><tr><td>Bide Awhile</td><td>L-BA</td><td>Ja</td><td>Nein</td><td>9</td><td>20</td><td>6</td></tr><tr><td>IndieUnBound</td><td>L-IUB</td><td>Ja</td><td>Nein</td><td>7</td><td>2</td><td>47</td></tr><tr><td><p>Page Station Book Exchange</p></td><td>L-PS</td><td>Nein</td><td>Ja</td><td>3</td><td>1</td><td>4</td></tr></tbody></table>

Die Tabelle wurde über die Spalten "Bibliothekare", "Bibliothekstechniker" und "Bibliotheksassistenten" pivotiert. Das endgültige Format enthält eine für "Mitarbeitertyp"- und eine "Anzahl der Mitarbeiter"-Spalte. Dies bedeutet jedoch, dass es mehr als eine Zeile für jede Bibliothek gibt. Die Bibliotheks-ID-Werte sind daher nicht eindeutig, und die pivotierte Version der Tabelle muss n:n mit der Tabelle "Katalog" verknüpft sein.

Dies hat zwar den Vorteil, dass zwischen Katalog und Profil eine n:1-Beziehung möglich ist, aber es ist keine ideale [Struktur für Datenanalysen](https://help.tableau.com/current/pro/desktop/de-de/data_structure_for_analysis.htm).

## Erkunden

Dieser Datensatz ist zwar fiktiv, unterstützt aber verschiedene analytische Szenarien und bietet unzählige Erkundungsmöglichkeiten. Einige Vorschläge:

- Welche Bücher sind am beliebtesten? Am unbeliebtesten? Basiert dies auf Verkäufen, Bewertungen, Ausleihen oder einer anderen Metrik?
- Wer war der jüngste Debütautor? Wer war der älteste?
- Spezialisieren sich einige Verlage in bestimmter Hinsicht?
- Was war die längste Zeit zwischen Editionen desselben Buchs?
- Gibt es saisonale Trends bei den Verkäufen? Wie verhält es sich mit Ausleihen? Haben Titel oder Genres saisonale Schwankungen?
- Gibt es Korrelationen zwischen Ausleihen, Auflagenhöhe, Buchrezensionsbewertungen und Verkaufsvolumen?
- Haben die Autoren, die am meisten Zeit mit dem Schreiben verbringen, die erfolgreichsten Bücher? Haben sie die höchste Seitenanzahl?
- Wann werden die meisten Bücher veröffentlicht? Gibt es Anomalien?
- Gibt es Trends für Genre, Format und Preis?
- Welche Art von Verteilungen haben die Bewertungen? Unterscheiden sich diese Verteilungen je nach Buch? Nach Genre? Scheint es einen Zusammenhang mit Auszeichnungen zu geben?
- Wie würden Sie den Verkaufspreis berechnen angesichts der Tatsache, dass beim Verkauf manchmal (aber nicht immer) ein Rabatt gewährt wird?
- Entspricht der Verkauf dem Paretoprinzip?
- Gibt es Muster bei den Rabatten?
- Weisen insbesondere Tabellen vermeintlich unreine Daten auf?

Wichtige Hinweise zum Datensatz „Buchhandlung“

- _Etaoin Shrdlu_ verweist auf Linotype-Setzmaschinen _Palimpsest_ verweist auf die Manuskriptherstellung.
- Die Autorennamen wurden aus einer Liste berühmter amerikanischer Autoren abgeleitet, deren Vor- und Nachnamen neu gemischt wurden.
- Veröffentlichungstermine sind heute in der Regel dienstags. Dies wurde in den Daten berücksichtigt, da darin angenommen wird, dass dieser Industriestandard bis ins Jahr 2178 hinein gilt.
- Ein Buch weist keine Bewertungen, Ausleihen oder Verkäufe auf.
- Die Ausleihdaten basieren auf tatsächlichen Bibliotheksdaten, wobei BookIDs Titeln zugeordnet sind, sodass die Ausleihtrends real sind.
- Die Bewertungsdaten basieren auf tatsächlichen Buchbewertungsdaten, wobei BookIDs Titeln zugeordnet sind, sodass die Verteilung der Bewertungen für ein bestimmtes Buch real ist.
- Der Anteil der Verkäufe, die sich auf ein einzelnes Buch im Vergleich zu mehreren Büchern beziehen, basiert auf realen Daten aus einer unabhängigen Buchhandlung.
- Die Verkaufsdaten werden vollständig generiert, basieren aber auf den tatsächlichen saisonalen und Wochentagstrends für einen Urlaubsort mit touristisch geprägter Wirtschaft (proportional nach Monat und Wochentag sowie für die Frühlings- und Winterferien). 
    - Die Verkäufe erreichen Spitzenwerte an langen Wochenenden und in den Frühlingsferien.
    - Die Verkäufe sind am Wochenende deutlich höher und an Dienstagen und Donnerstagen auf dem niedrigsten Stand.
    - Die Hauptsaison ist der Sommer zwischen dem 4. Juli und dem ersten Montag im September.
    - Die Verkäufe erreichen Spitzenwerte unmittelbar nach Thanksgiving und in den Wochen vor Weihnachten.
- Die ISBNs im Datensatz sind zwar fiktiv, jedoch nach den folgenden ISBN-13-Prinzipien aufgebaut:
    - Präfix: 989 (wird nicht wirklich verwendet)
    - Gruppennummer: 28
    - Verlagsnummer: unterschiedliche Länge (2–4 Ziffern)
    - Titelnummer: unterschiedliche Länge (3–5 Ziffern, abhängig von der Länge des zu registrierenden Elements)
    - Prüfziffer, erstellt mit der modularen arithmetischen Berechnungsmethode für die ISBN-13-Prüfziffer
- Einer der an diesem Feature beteiligten Entwickler schlug ein Buch ohne Editionen und den Titel _The Deep Grey_ vor, sodass seine "BookID" mit den letzten drei Ziffern seiner Arbeitstelefonnummer endet.
- Es gibt einen (absichtlichen) Fehler in der Tabelle „Ausgabe“, bei dem zwei Ausgaben mit der Buch-ID „PA169“ als „Palimpsest Printing“ (Palimpsest-Druck) ausgewiesen wurden, die ISBN jedoch zeigt, dass sie tatsächlich von „Etaoin Shrdlu Press“ gedruckt wurden.

Die Person, die diesen Datensatz erstellt hat, hatte viel zu viel Spaß dabei und ist eindeutig von Büchern besessen. Sie hofft, dass Ihnen der Datensatz gefällt und dazu beiträgt, dass Sie die Leistung, Eleganz und Schönheit von Beziehungen in Tableau kennen und schätzen lernen.