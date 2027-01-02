---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92fc456383e7e9bafe43c9f0a05ca49d2cc18a73339c425f21d10b8ee5146a0b
title: Datenaggregation in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/calculations_aggregation.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/calculations_aggregation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36ee52c64432bd843e3af15e4210e0d2880a0332f7024efabea71b8c2e5d668a
description: Understand data aggregation in Tableau, change measure aggregations, and disaggregate data.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Datenaggregation in Tableau

In Tableau besteht die Möglichkeit, Kennzahlen oder Dimensionen zu aggregieren, wobei die Aggregation von Kennzahlen häufiger ist. Immer, wenn Sie Ihrer Ansicht eine Kennzahl hinzufügen, wird standardmäßig eine Aggregation auf diese Kennzahl angewendet. Der angewendete Aggregationstyp variiert in Abhängigkeit von der Ansicht.

## Ändern der Aggregation einer Kennzahl in der Ansicht

Wenn Sie der Ansicht eine Kennzahl hinzufügen, aggregiert Tableau deren Werte automatisch. Bei Summe, Durchschnitt und Median handelt es sich um gängige Aggregationen. Eine vollständige Liste finden Sie im Abschnitt [Liste der vordefinierten Aggregationen in Tableau](#AggFuncs).

Die aktuelle Aggregation wird als Bestandteil des Namens der Kennzahl in der Ansicht angezeigt. Umsatz wird beispielsweise zu SUM(Umsatz). Jede Kennzahl hat eine Standardaggregation, die von Tableau festgelegt wird, wenn Sie eine Verbindung zu einer Datenquelle herstellen. Es besteht die Möglichkeit, die Standardaggregation für eine Kennzahl anzuzeigen oder zu ändern. Informationen dazu finden Sie unter [Festlegen der Standardaggregation für eine Kennzahl](#DefaultAgg).

Mit Tableau können Sie nur Kennzahlen für relationale Datenquellen aggregieren. Multidimensionale Datenquellen enthalten Daten, die bereits aggregiert sind. Mehrdimensionale Datenquellen werden von Tableau nur unter Windows unterstützt.

Sie können die Aggregation für eine Kennzahl in der Ansicht über deren Kontextmenü ändern:

![Eine Grafik, die zeigt, wie die Aggregation einer Kennzahl über das Kontextmenü des Felds geändert wird.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg2.png)

## Aggregieren von Dimensionen

Sie können eine Dimension in der Ansicht mit Minimum, Maximum, Anzahl oder Anzahl (eindeutig) aggregieren. Wenn Sie eine Dimension aggregieren, erstellen Sie eine neue temporäre Kennzahlspalte, sodass die Dimension tatsächlich die Eigenschaften einer Kennzahl übernimmt.

![Eine Grafik, die zeigt, wie eine Dimension mithilfe der Optionen im Kontextmenü des Felds aggregiert wird.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg4.png)

Eine andere Möglichkeit, eine Dimension anzuzeigen, besteht darin, sie als Attribut zu behandeln, indem Sie Attribut aus dem Kontextmenü für die Dimension auswählen. Die Aggregation Attribut gestattet mehrere Verwendungen:

- Sie kann beim Verschmelzen mehrerer Datenquellen eine einheitliche Detailgenauigkeit gewährleisten.
- Sie kann eine Möglichkeit bieten, Dimensionen zu aggregieren, wenn Tabellenberechnungen ausgeführt werden, die einen Aggregat-Ausdruck erfordern.
- Sie kann die Abfrageleistung verbessern, da sie berechnet wird

Tableau berechnet "Attribut" mit der folgenden Formel:

`IF MIN([dimension]) = MAX([dimension]) THEN MIN([dimension]) ELSE "*" END`

Die Formel wird in Tableau berechnet, nachdem die Daten von der anfänglichen Abfrage abgerufen wurden. Das Sternchen (\*) stellt einen speziellen Typ von Nullwert dar, der auftritt, wenn mehrere Werte vorhanden sind. Unter [Problembehandlung bei der Datenverschmelzung](https://help.tableau.com/current/pro/desktop/de-de/multipleconnections_troubleshooting.htm) finden Sie weitere Informationen zum Sternsymbol (\*).

Hier ist ein Beispiel für den Einsatz von "Attribut" in einer Tabellenberechnung. In der Tabelle wird der Umsatz nach Markt, Marktgröße und Bundesland/Kanton dargestellt. Angenommen, Sie möchten berechnen, wie sich der Gesamtumsatz im Markt prozentual auf die einzelnen Bundesländer verteilt. Wenn Sie eine schnelle Tabellenberechnung "Prozent der Gesamtsumme" (siehe [Schnelle Tabellenberechnungen](https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations_quick.htm)) bezogen auf "Bundesstaat/Kanton" hinzufügen, dann wird die Berechnung in dem roten Bereich ausgeführt. Dies ist so, weil die Daten nach der Dimension "Marktgröße" partitioniert werden.

![Eine Tabelle zeigt die Umsatzzahlen in Dollar für kleine und große Märkte in mehreren US-Bundesstaaten. Die wichtigsten Märkte der östlichen Region (Florida, Massachusetts und New York) werden zusammen mit ihren Umsatzzahlen hervorgehoben.](/tableau/current/de-de/pro/desktop/de-de/Img/attribute1.png)

Wenn Sie die Marktgröße als Attribut aggregieren, wird die Berechnung im Markt ausgeführt ("Ost" in der folgenden Abbildung), und die Marktgröße wird lediglich als Beschriftung verwendet.

![Eine Tabelle zeigt die Umsatzzahlen in Dollar für kleine und große Märkte in mehreren US-Bundesstaaten. Die großen und kleinen Märkte der östlichen Region werden zusammen mit ihren Umsatzzahlen hervorgehoben.](/tableau/current/de-de/pro/desktop/de-de/Img/attribute2.png)

## Liste der vordefinierten Aggregationen in Tableau

In einigen Fällen kann es hilfreich sein, numerische Daten in aggregierter Form anzuzeigen, z. B. als Summe oder Mittelwert. Die mathematischen Funktionen, mit denen aggregierte Daten produziert werden, werden Aggregationsfunktionen genannt. Bei Aggregationsfunktionen wird für einen Satz von Werten eine Berechnung durchgeführt und ein einzelner Wert als Ergebnis zurückgegeben. Wenn beispielsweise eine Kennzahl, die die Werte 1, 2, 3, 3, 4 enthält, als Summe aggregiert wird, ergibt sich ein einzelner Wert: 13. Wenn Sie beispielsweise über 3.000 Verkaufstransaktionen für 50 Produkte verfügen, möchten Sie unter Umständen die Summe des Umsatzes für jedes Produkt anzeigen, damit Sie entscheiden können, mit welchen Produkten die höchsten Erlöse erzielt werden.

**Hinweis**: Die Verwendung von Gleitkommawerten in Kombination mit Aggregationen kann manchmal zu unerwarteten Ergebnissen führen. Details finden Sie unter [Grundlegendes zu Datentypen in Berechnungen](https://help.tableau.com/current/pro/desktop/de-de/functions_operators.htm#Data).

Tableau stellt eine Reihe vordefinierter Aggregationen bereit, die in der Tabelle aufgeführt werden. Sie können die Standardaggregation für jede Kennzahl festlegen, die kein berechnetes Feld ist, das selbst eine Aggregation (z. B. `AVG([Discount])`) enthält. Informationen finden Sie unter [Festlegen der Standardaggregation für eine Kennzahl](#DefaultAgg). Sie können die Aggregation auch für ein Feld festlegen, das bereits in der Ansicht vorhanden ist. Ausführliche Informationen finden Sie unter [Ändern der Aggregation einer Kennzahl in der Ansicht](#Measures).

<table class="Basic-NoTitle" style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left: none; border-right: none; border-collapse: collapse;"><colgroup><col title="1" style="width: 20%;"><col title="2" style="width: 60%;"><col title="3" style="width: 20%;"></colgroup><thead><tr><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Aggregation</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Beschreibung</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">Ergebnis für Kennzahl mit den Werten 1, 2, 2, 3</th></tr></thead><tbody><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Attribut</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Gibt den Wert des jeweiligen Ausdrucks zurück, falls dieser nur über einen Wert für alle Zeilen der Gruppe verfügt. Andernfalls wird ein Sternchen (*) angezeigt. Null-Werte werden ignoriert. Diese Aggregation ist besonders beim Aggregieren einer Dimension nützlich. Um eine Kennzahl in dieser Ansicht auf diese Aggregation festzulegen, klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf die Kennzahl und wählen Sie <span class="uicontrol">Attribut</span>. Im Feld wird dann der Text "ATTR" angezeigt:</p><p><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/calc_agg_attr.png" alt="Attribut der Umsatzpille."></p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">*&nbsp;</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Dimension</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Gibt alle eindeutigen Werte in einer Kennzahl oder Dimension zurück.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">3 Werte (1, 2, 3)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Summe</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Gibt die Summe der Zahlen einer Kennzahl zurück. Null-Werte werden ignoriert.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 Wert (8)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Mittelwert</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Gibt den arithmetischen Mittelwert der Zahlen einer Maßeinheit zurück. Null-Werte werden ignoriert.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 Wert (2)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Anzahl (eindeutig)</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Gibt die Anzahl eindeutiger Werte einer Kennzahl oder Dimension zurück. Bei Anwendung auf eine Dimension erstellt Tableau eine neue temporäre Spalte, bei der es sich um eine Kennzahl handelt, weil das Ergebnis einer Anzahl eine Zahl ist. Sie können Zahlen, Datumsangaben, boolesche Werte und Zeichenfolgen zählen. Null-Werte werden immer ignoriert.</p><p>Diese Aggregation steht für die folgenden Arbeitsmappentypen nicht zur Verfügung:</p><ul><li>Vor <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 8.2 erstellte Arbeitsmappen, die Microsoft Excel- oder Textdatei-Datenquellen verwenden</li><li>Arbeitsmappen, die ältere Verbindungen verwenden</li><li>Arbeitsmappen, die Microsoft Access-Datenquellen verwenden</li></ul><p>Wenn Sie mit einer Arbeitsmappe verbunden sind, die einen dieser Typen verwendet, steht "Anzahl (eindeutig)" nicht zur Verfügung, und von Tableau wird die Meldung "Extrakt erforderlich" angezeigt. Um diese Aggregation zu verwenden, extrahieren Sie Ihre Daten. Siehe <a href="https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm" class="xref">Extrahieren von Daten</a>.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 Wert (3)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Minimum</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Gibt die kleinste Zahl einer Kennzahl oder fortlaufenden Dimension zurück. Null-Werte werden ignoriert.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 Wert (1)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Maximum</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Gibt die größte Zahl einer Kennzahl oder eines bestimmten Ausdrucks basierend auf einer Beispielpopulation zurück. Null-Werte werden ignoriert. Gibt Null zurück, wenn das Beispiel weniger als zwei Elemente enthält, die nicht Null sind. Verwenden Sie diese Funktion, wenn Ihre Daten eine Stichprobe der Population darstellen.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 Wert (3)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Std. Abw (Pop.)</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Gibt die Standardabweichung aller Werte in einem angegebenen Ausdruck basierend auf einer unausgewogenen Population zurück. Nimmt an, dass die Argumente die gesamte Population umfassen. Verwenden Sie diese Funktion für umfangreiche Stichproben.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 Wert (0,7071)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Varianz</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Gibt die Varianz aller Werte in einem angegebenen Ausdruck basierend auf einem Beispiel zurück. Null-Werte werden ignoriert. Gibt Null zurück, wenn das Beispiel weniger als zwei Elemente enthält, die nicht Null sind. Verwenden Sie diese Funktion, wenn Ihre Daten eine Stichprobe der Population darstellen.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 Wert (0,6667)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Varianz (Pop.)</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Gibt die Varianz aller Werte in einem angegebenen Ausdruck basierend auf einer unausgewogenen Population zurück. Nimmt an, dass die Argumente die gesamte Population umfassen. Verwenden Sie diese Funktion für umfangreiche Stichproben.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 Wert (0,5000)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Disaggregieren</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Gibt alle Datensätze in der zugrunde liegenden Datenquelle zurück. Sie können alle Kennzahlen in der Ansicht disaggregieren, indem Sie <span class="uicontrol">Kennzahlen aggregieren</span> im Menü "Analyse" auswählen (Häkchen löschen).</p><p>Mit Tableau können Sie auch Daten in disaggregierter Form (nur relationale Datenbanken) anzeigen. Wenn Daten disaggregiert sind, können Sie alle einzelnen Zeilen Ihrer Datenquelle anzeigen. Angenommen, Sie haben herausgefunden, dass die Umsatzsumme für Gummibänder 14.600&nbsp;US-Dollar beträgt, und möchten Sie die Verteilung der einzelnen Verkaufstransaktionen anzeigen. Um dies zu tun, müssen Sie eine Ansicht erstellen, in der einzelne Zeilen mit Daten angezeigt werden. Das heißt Sie müssen die Daten disaggregieren (siehe <a href="#DisAggData" class="xref">So disaggregieren Sie Daten</a>). Eine andere Methode, disaggregierte Daten anzuzeigen, besteht darin, die zugrunde liegenden Daten für die gesamte oder nur einen Teil einer Ansicht anzuzeigen. Ausführliche Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/inspectdata_viewdata.htm" class="xref">Anzeigen von zugrunde liegenden Daten</a>.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">4 Werte (1, 2, 2, 3)</td></tr></tbody></table>

Sie haben auch die Möglichkeit, benutzerdefinierte Aggregationen zu definieren. Eine Beschreibung finden Sie unter [Aggregationsfunktionen in Tableau](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_aggregate_create.htm). Beachten Sie, dass Tableau diese Aggregation je nach Typ der erstellten Datenansicht mit der jeweils geeigneten Detailgenauigkeit anwendet. Tableau wendet beispielsweise die Aggregation auf einzelne Dimensionselemente (durchschnittliche Lieferzeit in der Region "Ost"), alle Elemente einer angegebenen Dimension (durchschnittliche Lieferzeit in den Regionen "Ost", "West" und "Mitte") oder Gruppen von Dimensionen (Summe der Umsätze für alle Regionen und Märkte) an.

## Festlegen der Standardaggregation für eine Kennzahl

Sie können die Standardaggregation für jede Kennzahl festlegen, die kein berechnetes Feld ist, das selbst eine Aggregation (z. B. `AVG([Discount])`) enthält. Eine Standardaggregation ist die bevorzugte Berechnung für die Zusammenfassung eines fortlaufenden oder diskreten Felds. Die Standardaggregation wird automatisch verwendet, wenn eine Kennzahl erstmals in einem Container platziert wird.

So ändern Sie die Standardaggregation:

Klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf eine Kennzahl und wählen Sie Standardeigenschaften > Aggregation und dann eine der Aggregationsoptionen.

![Reihe von Kontextmenüauswahlen, die mit der Auswahl der Kennzahl „Budgetmarge“, dann „Standardeigenschaften“, dann „Aggregation“ und „Summe“ beginnt.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg_function.png)

**Hinweis:** Mit Tableau können Sie nur Kennzahlen für relationale Datenquellen aggregieren. Mehrdimensionale Datenquellen enthalten nur aggregierte Daten.  
  
Es ist nicht möglich, Standardaggregationen für veröffentlichte Datenquellen festzulegen. Die Standardaggregation wird bei der ersten Veröffentlichung der Datenquelle festgelegt. [Erstellen Sie eine lokale Kopie](http://kb.tableau.com/articles/howto/edit-a-published-data-source?lang=de-de) der veröffentlichten Datenquelle, um die Standardaggregation anzupassen.

## So disaggregieren Sie Daten

Immer, wenn Sie Ihrer Ansicht eine Kennzahl hinzufügen, wird standardmäßig eine Aggregation auf diese Kennzahl angewendet. Dieser Standardwert wird über die Einstellung Aggregierte Kennzahlen im Menü Analyse gesteuert.

Wenn Sie alle Markierungen in der Ansicht mit der ausführlichsten Granularität anzeigen möchten, können Sie die Ansicht disaggregieren. Disaggregieren bedeutet, dass Tableau eine separate Markierung für jeden Zeilendatenwert in Ihrer Datenquelle anzeigt.

So disaggregieren Sie alle Kennzahlen in der Ansicht:

- Deaktivieren Sie die Option Analyse > Aggregierte Kennzahlen. Wenn die Option bereits ausgewählt ist, klicken Sie einmal auf Aggregierte Kennzahlen, um die Auswahl aufzuheben.
    
    ![Analysemenü mit ausgewählter Option „Kennzahlen aggregieren“.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg3.png)

Wenn Aggregierte Kennzahlen ausgewählt ist, versucht Tableau standardmäßig, die Kennzahlen in der Ansicht zu aggregieren. Einzelne Zeilenwerte aus Ihrer Datenquelle werden auf der Detailebene Ihrer Ansicht zu einem einzelnen Wert (einer einzelnen Markierung) zusammengefasst.

Die verschiedenen, für eine Kennzahl zur Verfügung stehenden Aggregationen bestimmen, wie die einzelnen Werte zusammengefasst werden: Sie können addiert (SUM), gemittelt (AVG) oder als Maximumwert (MAX) oder Minimumwert (MIN) für die einzelnen Zeilenwerte festgelegt werden.

Eine vollständige Liste der verfügbaren Aggregationen finden Sie unter [Liste der vordefinierten Aggregationen in Tableau](#AggFuncs).

Die Detailgenauigkeit wird anhand der Dimensionen in Ihrer Ansicht bestimmt. Informationen zum Konzept der Detailgenauigkeit finden Sie unter [Auswirkung von Dimensionen auf die Detailgenauigkeit in der Ansicht](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm#DimLOD).

Die Disaggregation Ihrer Daten kann hilfreich sein, wenn Sie Kennzahlen analysieren, die Sie in der Ansicht unabhängig und abhängig verwenden möchten. Sie möchten beispielsweise die Ergebnisse einer Umfrage zur Produktzufriedenheit in Bezug auf das Alter der Teilnehmer entlang einer Achse analysieren. Sie können das Feld Alter aggregieren, um das Durchschnittsalter der Teilnehmer zu ermitteln, oder die Daten disaggregieren, um zu bestimmen, welche Altersgruppe die höchste Zufriedenheit mit dem Produkt aufweist.

Das Disaggregieren von Daten kann hilfreich sein, wenn Sie Daten als Streudiagramm anzeigen. Weitere Informationen finden Sie unter [Beispiel: Streudiagramme, Aggregation und Granularität](#ExampleScatter).

**Hinweis:** Wenn Ihre Datenquelle sehr umfangreich ist, kann das Disaggregieren der Daten zu erheblichen Leistungseinbußen führen.

## Beispiel: Streudiagramme, Aggregation und Granularität

Wenn Sie eine Kennzahl im Container Zeilen und eine andere Kennzahl im Container Spalten platzieren, fordern Sie Tableau damit zum Vergleichen von zwei numerischen Werten auf. In der Regel verwendet Tableau in diesen Fällen ein Streudiagramm als Standardvisualisierung. Die Startansicht ist höchstwahrscheinlich eine einzelne Markierung und zeigt die Summe für alle Werte der zwei Kennzahlen an. Dies liegt daran, dass Sie die Detailgenauigkeit in der Ansicht erhöhen müssen.

[Erstellen von Streudiagrammen](#InitialView)

[Verwenden von Dimensionen zum Hinzufügen von Details](#DimOnDetail)

[Hinzufügen weiterer Felder zu den Zeilen- und Spaltencontainern](#RowColOpt2)

[Disaggregation von Daten](#TryDisAgg)

### Erstellen von Streudiagrammen

Es gibt verschiedene Methoden, einem grundlegenden Streudiagramm Details hinzuzufügen: **Sie können Dimensionen verwenden, um Details hinzuzufügen**, Sie können den Zeilen- und Spaltencontainern zusätzliche Kennzahlen bzw. Dimensionen hinzufügen, um in der Ansicht mehrere Streudiagramme mit Einzelmarkierung zu erstellen, oder Sie können **die Daten disaggregieren**. Sie können auch eine beliebige Kombination dieser Optionen verwenden. In diesem Thema werden diese Alternativen unter Verwendung der Datenquelle **Sample-Superstore** behandelt.

Befolgen Sie zum Erstellen der anfänglichen Ansicht die folgenden Schritte:

1. Platzieren Sie die Kennzahl Sales im Container Spalten.
2. Platzieren Sie die Kennzahl Profit im Container Spalten.

Die Kennzahlen werden automatisch als Summen aggregiert. Die Standardaggregation (SUM) wird in den Feldnamen angegeben. Die in der QuickInfo angezeigten Werte zeigen die Summe der Umsätze und den Gewinn aller Zeilen in der Datenquelle.

![Ein Diagramm, das den Zusammenhang zwischen Umsatz und Gewinn anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg10.png)

Befolgen Sie die folgenden Schritte, um Dimensionen zu verwenden, um dadurch Details zur Ansicht hinzuzufügen und um Daten zu disaggregieren.

### Verwenden von Dimensionen zum Hinzufügen von Details

Gehen Sie wie folgt vor, um die bereits erstellte Streudiagrammansicht weiter zu entwickeln, indem Sie Dimensionen zum Anzeigen weiterer Details hinzufügen.

1. Ziehen Sie die Dimension Kategorie auf Farbe auf der Karte "Markierungen".
    
    Hierdurch werden die Daten in drei Markierungen unterteilt (eine für jedes Dimensionselement), und anschließend erhalten die Markierungen eine Farbcodierung.
    
    ![Ein Diagramm, das die Korrelation zwischen Umsatz und Gewinn anzeigt. Wenn der Cursor über einem Datenpunkt schwebt, wird angezeigt, dass dieser Punkt die Kategorie „Bürobedarf“ mit einem Gewinn von 122.491 $ und einem Umsatz von 719.047 $ darstellt.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg11.png)
2. Ziehen Sie die Dimension Bundesstaat auf Detail auf der Karte "Markierungen".
    
    Die Ansicht enthält jetzt zahlreiche weitere Markierungen. Die Anzahl der Markierungen entspricht der Anzahl der unterschiedlichen Bundesstaaten in der Datenquelle, und zwar multipliziert mit der Anzahl der Kategorien.
    
    ![Ein Diagramm, das die Korrelation zwischen Umsatz und Gewinn anzeigt. Dabei bewegt sich der Cursor über einem Datenpunkt, der die Kategorie „Bürobedarf“ im Bundesstaat New York darstellt, mit einem Gewinn von 25.994 $ und einem Umsatz von 90.020 $.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg24.png)

Obwohl mehr Markierungen angezeigt werden, sind die Kennzahlen noch immer aggregiert. Unabhängig davon, ob eine Zeile in der Datenquelle vorliegt, wobei der Bundesstaat North Dakota entspricht und die Kategorie Möbel lautet, oder 100 solcher Zellen vorliegen, ist das Ergebnis somit immer eine einzelne Markierung.

Vielleicht entwickelt dieser Prozess die Sichtweise in eine Richtung, die Sie nützlich finden, oder vielleicht möchten Sie lieber in eine andere Richtung gehen. Sie entscheiden, welche Fragen zu stellen sind.

### Hinzufügen weiterer Felder zu den Zeilen- und Spaltencontainern

Stellen Sie die ursprüngliche Ansicht mit einer Markierung wieder her und führen Sie die folgenden Schritte aus, um die Streudiagrammansicht durch Hinzufügen von Feldern zu den Containern Zeilen und Spalten weiterzuentwickeln.

1. Ziehen Sie die Dimension Bundesstaat auf den Container Spalten.
    
    Falls Sie Continent rechts neben SUMME(Umsatz) ablegen, verschiebt Tableau die Dimension auf die linke Seite von SUMME(Umsatz). Dies geschieht automatisch, da eine Dimension nicht in eine fortlaufende Achse eingefügt werden kann. Stattdessen enthält die Ansicht für jedes Element einer Dimension eine separate Achse.
    
    ![Eine Visualisierung mit „Bundesstaat“ und „Summe (Umsatz)“ im Spaltenregal und „Summe (Gewinn)“ im Zeilen-Container sowie ein Diagramm, das den Umsatz im Vergleich zum Gewinn nach Bundesstaat zeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg26.png)
2. Ziehen Sie die Dimension Segment auf den Container Zeilen.
    
    Die entstehende Ansicht bietet einen Überblick über Umsätze und Gewinn über Bundesstaaten und Kundensegmente hinweg. Sie erhalten unter Umständen interessante Informationen, wenn Sie den Mauszeiger über die Markierungen in der Ansicht ziehen, um QuickInfo für verschiedene Segmente zu sehen:
    
    ![Ein Diagramm, das die Korrelation zwischen Umsatz und Gewinn anzeigt. Dabei bewegt sich der Cursor über einem Datenpunkt, der das Unternehmenssegment in Arizona mit einem Gewinn von -789 $ und einem Umsatz von 11.736 $ darstellt.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg27.png)

### Disaggregation von Daten

Eine andere Möglichkeit zum Ändern des ursprünglichen Streudiagramms mit einer Markierung, sodass es mehrere Markierungen anzeigt, besteht darin, die Daten zu disaggregieren.

Deaktivieren Sie die Option Analyse > Aggregierte Kennzahlen. Wenn die Option bereits ausgewählt ist, klicken Sie einmal auf Aggregierte Kennzahlen, um die Auswahl aufzuheben.

![Analysemenü mit ausgewählter Option „Kennzahlen aggregieren“.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg3.png)

Sie haben die Daten nun eigentlich disaggregiert, da dieser Befehl zum Umschalten der ursprünglichen Auswahl dient (Häkchen vorhanden). Tableau aggregiert die Daten in der Ansicht standardmäßig.

Jetzt werden zahlreiche Markierungen angezeigt, eine für jede Zeile in der ursprünglichen Datenquelle:

![Ein Diagramm, das die Korrelation zwischen Umsatz und Gewinn anzeigt. Dabei befindet sich der Cursor über einem Datenpunkt, der einen Gewinn von 328 $ und einen Umsatz von 8.188 $ darstellt.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_agg25.png)

Wenn Sie Kennzahlen disaggregieren, sehen Sie nicht mehr den Mittelwert oder die Summe der Werte in den Zeilen der Datenquelle. Stattdessen zeigt die Ansicht eine Markierung für jede Zeile in der Datenquelle an. Das Disaggregieren von Daten ist eine Möglichkeit, die gesamte Oberfläche der Daten anzuzeigen. Dies ist eine schnelle Möglichkeit, die Form der Daten zu verstehen und Ausreißer zu erkennen. In diesem Fall zeigen die disaggregierten Daten, dass für viele Zeilen in den Daten eine konsistente Beziehung zwischen dem Umsatz und dem Gewinn besteht. Hierauf weist die Markierungslinie hin, die in einem 45-Grad-Winkel ausgerichtet ist.