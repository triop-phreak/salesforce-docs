---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43878f4631a7aede2a4f6c2b5ae0be549a34e794e50915b32308cf0134ee5df3
title: Bewährte Verfahren für interessante Storys
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25fac3b22a24b3cb974b9b00d57af49d12f4d941ba084b5ca303f0edd1e7256d
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Bewährte Verfahren für interessante Storys

In einer guten Story werden Daten und Fakten zum Leben erweckt. In diesem Abschnitt finden Sie Tipps zu den bewährten Methoden, wenn Sie die Story Point-Funktion in Tableau nutzen.

## Welchen Zweck verfolgen Sie mit Ihrer Story?

Bevor Sie mit dem Erstellen einer Story beginnen, sollten Sie genau überlegen, welchen Zweck Sie damit verfolgen und welche Erfahrungen Benutzer mit Ihrer Story machen sollen. Soll Sie als Handlungsaufforderung dienen, erzählt sie einfach nur eine Geschichte oder möchten Sie einen Fall vorstellen?

Wenn Sie einen Fall vorstellen, sollten Sie entscheiden, ob Sie Datenpunkte implementieren möchten, die am Ende zu einer Entscheidung führen, oder ob Sie mit der Entscheidung beginnen und dann die zugrunde liegenden Datenpunkte aufführen. Der zweite Ansatz ist insbesondere für die Benutzer geeignet, die beschäftigt sind und wenig Zeit haben.

Wenn Ihre Überlegungen abgeschlossen sind, ist es hilfreich, die Story erst einmal auf Papier oder einem Whiteboard zu skizzieren. So können Sie schnell erkennen, wo die Darstellung Probleme aufweist.

## Es gibt sieben unterschiedliche Daten-Story-Typen

Wenn Sie die Story-Funktion verwenden, erstellen Sie eine Reihe an Punkten. Jeder Punkt kann eine Ansicht, ein Dashboard oder einfach nur Text enthalten. In manchen Storys wird die ganze Zeit über die gleiche Ansicht angezeigt, es werden für unterschiedliche Punkte jedoch Anmerkungen in Textform oder unterschiedliche Filter hinzugefügt bzw. angewendet, um die gewünschte Geschichte zu erzählen.

In der folgenden Tabelle werden sieben unterschiedliche Ansätze für Daten-Storys beschrieben, die zur Verfügung stehen. Für jeden Ansatz wird jeweils ein Beispiel gegeben. Jeder Daten-Story-Typ wird außerdem in der [Arbeitsmappe mit Beispielen für Daten-Storys](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes) auf Tableau Public erläutert. Sie können für eine einzelne Story auch mehrere Ansätze nutzen. Informationen hierzu finden Sie unter [Beispiel – Eine Story zur Veranschaulichung einer Entwicklung](https://help.tableau.com/current/pro/desktop/de-de/story_example.htm).

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>Daten-Story-Typ</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Beschreibung</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/story_best_practices_changeovertime.png" alt="Ein Datenstory-Typ, der sich im Laufe der Zeit ändert."></p><p style="text-align: center;">Zeitabhängige Veränderung</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funktionsweise</b>: Stellt eine Entwicklung chronologisch dar.</p><p><b>Diskussionen, die entstehen</b>: Aus welchem Grund ist etwas passiert oder aus welchem Grund passiert etwas weiterhin? Was können wir tun, um dies zu verhindern oder herbeizuführen?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/story_best_practices_drilldown.png" alt="Ein Drilldown-Datenstorytyp."></p><p style="text-align: center;">Drilldown</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funktionsweise</b>: Stellt Kontext bereit, sodass Benutzer besser verstehen können, was in einer bestimmten Kategorie passiert.</p><p><b>Diskussionen, die entstehen</b>: Warum ist diese Person, dieser Platz oder diese Sache anders? Wie lässt sich die Leistung dieser Person, dieses Platzes oder dieser Sache vergleichen?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/story_best_practices_zoomout.png" alt="Ein herauszoomender Datenstory-Typ."></p><p style="text-align: center;">Auszoomen</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funktionsweise</b>: Beschreibt die Beziehung, die zwischen dem Gesamtbild und einer Sache besteht, die Ihrer Zielgruppe wichtig ist.</p><p><b>Anfang der Diskussion</b>: Wie lässt sich etwas, das Ihnen wichtig ist, in das Gesamtbild einordnen? Welche Auswirkungen hat ein Bereich auf das Gesamtbild?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/story_best_practices_contrast.png" alt="Eine Datenstory, die den Kontrast zwischen zwei Themen zeigt."></p><p style="text-align: center;">Kontrast</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funktionsweise</b>: Stellt den Unterschied zwischen zwei oder mehr Themenbereichen dar.</p><p><b>Diskussionen, die entstehen</b>: Warum unterscheiden sich diese Elemente? Wie erreichen wir es, dass A die gleiche Leistung erbringt wie B? Auf welchen Bereich müssen wir uns konzentrieren und in welchem Bereich läuft alles erwartungsgemäß?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/story_best_practices_intersections.png" alt="Ein Datenstory-Typ mit Schnittpunkten."></p><p style="text-align: center;">Schnittpunkte</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funktionsweise</b>: Dient der Hervorhebung wichtiger Verschiebungen, wenn eine Kategorie mit einer anderen gleichzieht.</p><p><b>Diskussionen, die entstehen</b>: Was führt zu diesen Verschiebungen? Sind diese Verschiebungen positiv oder negativ? Wie wirken sich diese Verschiebungen auf andere Aspekte unseres Plans aus?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/story_best_practices_factors.png" alt="Ein Datenstorytyp mit Faktoren."></p><p style="text-align: center;">Faktoren</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funktionsweise</b>: Erklärt einen Themenbereich, indem dieser in Typen oder Kategorien untergliedert wird.</p><p><b>Diskussionen, die entstehen</b>: Gibt es eine bestimmte Kategorie, auf die wir uns stärker konzentrieren sollten? In welchem Maße wirken sich diese Elemente auf die Metrik aus, um die es uns geht?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/story_best_practices_outliers.png" alt="Ein Datenstorytyp mit Ausreißern."></p><p style="text-align: center;">Ausreißer</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>Funktionsweise</b>: Zeigt Anomalien oder Bereiche mit außerordentlichen Abweichungen.</p><p><b>Diskussionen, die entstehen</b>: Warum ist dieses Element anders?</p></td></tr></tbody></table>

## Halten Sie es einfach

Ein häufiger Fehler ist der Versuch, zu viele Ansichten und Dashboards in eine einzige Story zu zwängen. Als Ergebnis erhält der Benutzer zu viele Punkte zum Betrachten.

Es ist auch wichtig, die Eindeutigkeit jedes Story Points zu wahren. Nehmen Sie sich Zeit und betrachten Sie Ihre Story mit den Augen eines Benutzer, für den die Story neu ist. Jedes Element sollte einem Zweck dienen. Wenn Überschriften, Titel, Legenden oder Rasterlinien nicht erforderlich sind, entfernen Sie sie!

<table class="table--plain"><tbody><tr><th style="text-align: center;">Vor</th><th style="text-align: center;">Danach</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/story_best_practices_declutter_before.png" alt="Eine unübersichtliche Datengeschichte."></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/story_best_practices_declutter_after.png" alt="Eine entrümpelte Datengeschichte."></td></tr></tbody></table>

## Verwenden der Option 'Anpassen' in Dashboards

In Tableau-Storys kommen häufig Dashboards zum Einsatz. Sie können für Dashboards, die Sie in einer Story verwenden möchten, die Option Anpassen unter Größe im Dashboard-Bereich verwenden. Über diese Option wird die Größe des Dashboards so angepasst, dass sie für Ihre Story geeignet ist.

![Ein Dropdown-Menü, das feste Größen für die Anzeige Ihres Dashboards auflistet.](/tableau/current/de-de/pro/desktop/de-de/Img/story_fit_to_story.png)

## Planen für schnelle Ladezeiten

Jedoch hat auch die schönste Story der Welt keine Aussagekraft, wenn es nach ihrer Veröffentlichung zu lange dauert, sie zu laden. Die meisten Benutzer empfinden lange Wartezeiten als frustrierend.

Beispielsweise Filtervorgänge verursachen häufig lange Ladezeiten. Filter sind zwar eine gute Option, um die Anzahl der zu analysierenden Daten zu verringern, sie beeinträchtigen jedoch auch die Abfrageleistung. Filter vom Typ Ausschließen sind beispielsweise meist langsamer als Filter vom Typ Nur beibehalten. Das liegt daran, dass Filter vom Typ Ausschließen alle Daten für eine Dimension laden und nicht nur die Daten, die Sie behalten möchten. Kürzere Ladezeiten können Sie auch erreichen, indem Sie die Tipps aus dem Abschnitt [Reihenfolge der Vorgänge in Tableau](https://help.tableau.com/current/pro/desktop/de-de/order_of_operations.htm) beherzigen.

Einige der im Hinblick auf die Leistung besonders kritischen Entscheidungen treffen Sie als Autor nicht erst beim Erstellen der ersten Ansicht oder Story, sondern bereits zuvor in der Phase der Datenvorbereitung. Nehmen Sie sich die Zeit und machen sich mit den Daten vertraut, mit denen Sie arbeiten. In den Abschnitten [Know Your Data at the Database Level](https://help.tableau.com/current/pro/desktop/de-de/perf_data.htm) und [Testen der Daten und Verwenden von Extrakten](https://help.tableau.com/current/pro/desktop/de-de/perf_extracts.htm) der Tableau Desktop\-Onlinehilfe finden Sie Informationen und Tipps dazu, wonach Sie suchen müssen, sowie clevere Optionen für die Arbeit mit Ihren Daten.