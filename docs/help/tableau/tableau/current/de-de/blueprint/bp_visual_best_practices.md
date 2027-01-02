---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59412eb661f14f07251eac5df8e0227e47c1699dfeeafa005fcbfca182565258
title: Bewährte Verfahren für Visualisierungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_visual_best_practices.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f6cbfaa1d44fdf6908fcf48731b5b0b261105525e1096defa83564122134289
description: Blueprint visual best practices for chart choice, layout, color, titles, and tooltips that drive action.
---
[Zum Hauptinhalt springen](#main-content)

# Bewährte Verfahren für Visualisierungen

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Best Practices sind der Schlüssel zur Entwicklung informativer Visualisierungen, die Ihre Zielgruppe zum Handeln bringen. Ein Dashboard hat dann seine Aufgabe erfüllt, wenn die Benutzer daraus mühelos Antworten ableiten können. Auch wunderschöne Dashboards mit interessanten Datenquellen können sich als nutzlos erweisen, wenn Ihre Zielgruppe daraus keine Erkenntnisse gewinnt.

Denken Sie nicht nur wie ein Analyst, sondern auch wie ein Designer und Nutzer. Dashboards sollten interaktive Elemente enthalten, die sichtbar und vorhersehbar sind, und einem sinnvollen, logischen Layout mit einem einfachen Design folgen, das komplexe Entscheidungen erleichtert. Denken Sie daran, dass Benutzer in der Regel nicht von vornherein wissen, was für eine klare und effektive Kommunikation mit Daten erforderlich ist. Im Folgenden sind einige Links zu Whitepaper angegeben, die Sie in Ihr Befähigungs-Intranet aufnehmen können:

- [Best Practices für visuelle Analyse: ein Ratgeber](https://www.tableau.com/de-de/learn/whitepapers/tableau-visual-guidebook)
- [Graph, Diagramm oder Chart? Was ist das Richtige für Sie?](https://www.tableau.com/de-de/learn/whitepapers/which-chart-or-graph-is-right-for-you)
- [Von gut genug zu fantastisch: Kurzanleitung für bessere Datenvisualisierungen](https://www.tableau.com/de-de/learn/whitepapers/good-enough-great-quick-guide-better-data-visualizations)
- [So entwerfen Sie effiziente Arbeitsmappen](https://www.tableau.com/de-de/learn/whitepapers/designing-efficient-workbooks)

Im Anhang finden Sie eine Liste mit Büchern von renommierten Datenvisualisierungsexperten. Durch Hinzufügen dieser Whitepaper und Texte zu den Materialien für Ihre Analytics-Community können Sie zu einem tieferen Verständnis und zur quasi selbstverständlichen Anwendung von Best Practices für die Visualisierung beitragen.

## Zielgruppe

Die besten Visualisierungen zeichnen sich durch einen klaren Zweck aus und sind hilfreich für die vorgesehene Zielgruppe. Sie müssen sich deshalb darüber im Klaren sein, was Sie sagen möchten und zu wem Sie es sagen. Ist Ihre Zielgruppe mit diesem Thema sehr gut vertraut, oder ist es neu für sie? Welche Hinweise benötigen sie? Über diese Fragen müssen Sie nachdenken, bevor Sie mit dem Design beginnen, damit ein erfolgreiches Dashboard am Ende steht. Beispielsweise werden Sie für Führungskräfte eher aggregierte Zusammenfassungen von Daten und KPIs anstelle von Transaktionen auf Zeilenebene zur Verfügung stellen.

## Kontext

Achten Sie darauf, dass Ihre Ansichten Kontext bieten. Titel, Beschriftungen, einzelne Einheiten und Kommentare helfen Ihrer Zielgruppe, Ihre Datenansichten besser zu verstehen. Versuchen Sie immer, mit Ihren Daten und Grafiken Storys zu erzählen. Machen Sie sich dabei bewusst, dass gute Storys mehr als nur Daten enthalten und bedenken Sie Folgendes:

- Achten Sie auf Ästhetik und vergegenwärtigen Sie sich stets, dass „ansprechend“ oft mit „wirkungsvoll“ einhergeht. Mit anderen Worten: Eine wirkungsvolle Ansicht kann eine emotionale Reaktion hervorrufen und zu einer echten Kommunikation mit Ihrer Zielgruppe führen.
- Achten Sie darauf, dass Ihre Ansichten stilistisch konsistent und visuell ansprechend sind. Ihre Ansichten repräsentieren Sie und was Ihnen wichtig ist.
- Verwenden Sie interaktive Elemente, damit Ihre Zielgruppe die Daten ändern, Fragen stellen und Antworten auffinden sowie selbst zu Erkenntnissen gelangen kann. Dies fördert das Vertrauen in Ihre Daten.
- Gestalten Sie Ihre Ansichten lebendig und einprägsam. Achten Sie auf Struktur und Kontext.

## Diagrammauswahl

Die [Auswahl des Diagramms](https://www.tableau.com/de-de/learn/whitepapers/which-chart-or-graph-is-right-for-you) sollte sich danach richten, welche Frage Sie beantworten möchten oder was für eine konkrete Erkenntnis Sie vermitteln möchten. Dabei müssen Sie fast immer Kompromisse machen, da jeder Diagrammtyp seine eigenen Vorteile und Nachteile hat. Fragen Sie sich stets, ob Ihr gewählter Diagrammtyp die Botschaft, die Sie mitteilen möchten, am besten vermittelt und intuitiv verständlich für Ihre Zielgruppe ist. In der folgenden Tabelle werden die Diagrammtypen im Bereich „Zeig es mir!“ von Tableau und deren Einsatzmöglichkeiten erläutert. Veröffentlichen Sie diese Tabelle am besten in Ihrem Befähigungs-Intranet zur Information für neue Benutzer.

<table class="table--plain"><thead><tr><th><p>Diagramm</p></th><th><p>Beschreibung</p></th></tr></thead><tbody><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Ein Liniendiagramm mit drei Linien."></p></td><td><p><b>Liniendiagramm</b>: Zum Anzeigen von Trends in Daten im zeitlichen Verlauf.</p><p>Beispiele: Aktienkursänderungen über einen Zeitraum von fünf Jahren, Website-Seitenaufrufe während eines Monats, Umsatzwachstum nach Quartal<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_1.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Ein Balkendiagramm mit vier Balken."></p></td><td><p><b>Balkendiagramm</b>: Zum Vergleichen von Daten nach Kategorien</p><p>Beispiele: Anzahl von Hemden in verschiedenen Größen, Website-Datenverkehr nach Herkunfts-Site, prozentuale Ausgaben nach Abteilung<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_2.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Eine Heatmap mit grünen und orangefarbenen Quadraten verschiedener Größe."></p></td><td><p><b>Heatmap</b>: Zum Aufzeigen der Beziehung zwischen zwei Faktoren.</p><p>Beispiele: Segmentierungsanalyse des Zielmarktes, regionsübergreifende Produkteinführung, Vertriebs-Leads nach den einzelnen Repräsentanten<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_3.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Eine Heatmap mit drei Zeilen und zwei Spalten."></p></td><td><p><b>Hervorhebungstabelle</b>: Zum Bereitstellen detaillierter Informationen für Heatmaps.</p><p>Beispiele: Prozentwerte eines Markts für verschiedene Segmente, Verkaufszahlen in einer bestimmten Region, Einwohnerzahl von Städten in verschiedenen Jahren<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_4.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Eine Heatmap mit blauen und roten Rechtecken verschiedener Größe."></p></td><td><p><b>Baumkarte</b>: Zur Darstellung hierarchischer Daten als Teil eines Ganzen.</p><p>Beispiele: Speichernutzung nach Computern, Verwaltung von Anzahl und Priorität technischer Supportfälle, Vergleich der Haushaltsbudgets zwischen Jahren<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_5.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Ein Raster mit roten und orangefarbenen Rechtecken unterschiedlicher Größe."></p></td><td><p><b>Gantt-Diagramm</b>: Zur Darstellung einer Dauer im zeitlichen Verlauf.</p><p>Beispiele: Projektzeitachsen, Dauer der Nutzung einer Maschine, Verfügbarkeit von Spielern für ein Team<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_6.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Ein Balkendiagramm mit drei Balken."></p></td><td><p><b>Fortschrittsdiagramm</b>: Zum Evaluieren der Leistung einer Metrik in Bezug auf einen Zielwert.</p><p>Beispiele: Verkaufsquotenbeurteilung, tatsächliche Ausgaben im Vergleich zum Budget, Leistungsspektrum (ausgezeichnet/gut/schlecht)<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_7.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Ein Streudiagramm mit kreuz- und kreisförmigen Markierungen."></p></td><td><p><b>Streudiagramm</b>: Zum Untersuchen der Beziehung zwischen verschiedenen Variablen.</p><p>Beispiele: Anfälligkeit von Männern in einem bestimmten Alter für Lungenkrebs im Vergleich zu Frauen, Kaufmuster für Smartphones von Technologie-Frühanwendern und -Nachzüglern, Versandkosten verschiedener Produktkategorien in unterschiedlichen Regionen<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_8.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Ein Balkendiagramm, das eine Glockenkurve zeigt."></p></td><td><p><b>Histogramm</b>: Zum Verständnis der Verteilung Ihrer Daten.</p><p>Beispiele: Anzahl der Kunden nach Unternehmensgröße, studentische Leistung bei Prüfungen, Häufigkeit eines Produktfehlers</p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_9.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Eine Weltkarte mit roten und rosa Markierungen."></p></td><td><p><b>Symbolkarte</b>: Verwenden Sie diese Karten für Gesamtwerte anstatt für Anteile. Gehen Sie dabei sorgfältig vor, da kleine Unterschiede oft kaum zu erkennen sind.</p><p>Beispiele: Anzahl der Kunden in verschiedenen Regionen<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_10.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Eine Gebietskarte mit roten und rosa Regionen."></p></td><td><p><b>Gebietskarte</b>: Verwenden Sie diese Karten für Anteile anstatt für Gesamtwerte. Nutzen Sie sinnvolle Basisregionen.</p><p>Beispiele: Anteil der Internetnutzung in bestimmten Regionen, Häuserpreise in verschiedenen Stadtvierteln<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/de-de/Img/bp_visual_best_practices_11.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Ein Box-Whisker-Diagramm."></p></td><td><p><b>Box-Whisker-Diagramm</b>: Zeigt die Verteilung eines Satzes von Daten.</p><p>Beispiele: Verständnis der Daten auf einen Blick, Darstellung der Datenverzerrung an einem Ende, Ermittlung von Ausreißern in Daten<br></p></td></tr></tbody></table>

## Layout

Wie Ihre Zielgruppe Ihr Dashboard „liest“, ist keine triviale Frage. Ihr Dashboard muss das Auge des Benutzers durch eine Vielzahl von Ansichten leiten und die Story hinter jeder Erkenntnis erzählen. Dafür muss Ihr Dashboard einen sinnvollen „Ablauf“ haben und über ein logisches Layout für die verschiedenen Informationen verfügen. Ein gutes Dashboard-Design zeichnet sich dadurch aus, dass Benutzer feststellen können, was passiert und warum sowie was am wichtigsten ist. Überlegen Sie, wie Sie das Auge des Benutzers durch Ihr Dashboard führen. Weisen Sie den Benutzer darauf hin, wohin er als Nächstes blicken soll?

Aus der Designtheorie können Sie viele Anregungen für erfolgreiche Dashboards übernehmen. Das Layout ist eine Schlüsselkomponente jedes erfolgreichen Dashboard-Designs. Nachfolgend sind einige Konzepte aufgeführt, an die Sie beim Erstellen von Visualisierungen denken sollten:

- Zeitungs- oder Z-Layout – Die wichtigsten Inhalte werden entweder oben oder links in einer Visualisierung platziert, spezifischere Inhalte finden Benutzer rechts unten.
- Leere Bereiche – Verwenden Sie „Negativraum“ (leere Stellen) und Füllungen, um Abschnitte Ihrer Visualisierung abzugrenzen. Verwenden Sie keine dicken „Rasterlinien“ wie in einer Tabelle.
- Größe – Wichtigere Teile von Inhalten (KPIs, zusammenfassende Visualisierungen usw.) sollten größer als andere Elemente dargestellt werden.
- Gerätetyp – Mit gerätespezifischen Dashboards können Sie ein optimales visuelles Erlebnis auf Desktops, Laptops, Tablets und Smartphones erzielen.

## Farbe

Farbe ist eines der ausdrucksstärksten ästhetischen Merkmale, weil sie die Aufmerksamkeit anzieht. Farbe ist das Erste, was ins Auge sticht. Damit können spezielle Erkenntnisse hervorgehoben oder Ausreißer sofort erkennbar gemacht werden. Übertreiben Sie es aber nicht mit den Farben!

Die effektive Verwendung von Farbe spielt für die Erstellung hochwertiger Datenvisualisierungen eine zentrale Rolle. Farbtypen (Warnung vs. Hervorhebung), das Erstellen benutzerdefinierter Farbpaletten und das Achten auf Konsistenz sind wichtige Aspekte, die Sie in Ihren Standards berücksichtigen sollten.

Die richtige Verwendung von Farbe ist entscheidend für die Erstellung stimmiger und wirkungsvoller Datenstorys. Folgende Schlüsselfaktoren sollten Sie für jedes erfolgreiche Dashboard berücksichtigen:

- Farbauswahl – Die Grundfarben, die den größten Teil Ihres Designs ausmachen, sollten neutrale Farben sein. Mit Techniken wie Graustufen können Sie die Möglichkeiten für Kontraste und die Sichtbarkeit Ihrer datengesteuerten Punkte maximieren. Die erweiterten Farben – für Akzente, Hervorhebungen und Warnungen – sollten die Marke widerspiegeln. Verwenden Sie erweiterte Farben sparsam, um die Aufmerksamkeit auf Schlüsselbotschaften in den Daten zu lenken.
- Farbtypen – Überlegen Sie, wann Sie am besten sequenzielle, auseinanderlaufende, kategoriebezogene, hervorhebende oder warnende Farbmotive verwenden.
- [Benutzerdefinierte Farbpaletten](https://help.tableau.com/current/pro/desktop/de-de/formatting_create_custom_colors.htm) – Erstellen Sie Farbpaletten mit firmentypischen Farben, um Homogenität zu schaffen und neuen Benutzern Orientierung zu geben.
- Konsistenz – Überprüfen Sie Ihre Visualisierungen mehrmals, um sicherzustellen, dass eine Farbe (z. B. Rot) keine unterschiedlichen Bedeutungen hat. Gleiche und wiederholt verwendete Farben können eine Beziehung nahelegen, die gar nicht vorhanden ist.
- Barrierefreiheit – Denken Sie beim Design auch an Benutzer mit Farbenblindheit.

## Titel und Untertitel

Titel bieten eine einfache Möglichkeit, Ihr Dashboard für Ihre Zielgruppe verständlicher zu gestalten. Nutzen Sie Untertitel z. B. zur Beschreibung der interaktiven Verwendung des Arbeitsblatts oder Dashboards. Titel und Untertitel sind eine leistungsstarke und einfache Methode, um die Navigation in Dashboards zu erleichtern. Im folgenden Beispiel wird durch die Frage die Aufmerksamkeit der Zielgruppe geweckt und dann erklärt, wie diese Frage mithilfe des Dashboards beantwortet werden kann.

![https://cdns.tblsft.com/sites/default/files/blog/4\_51.png](/tableau/current/de-de/blueprint/de-de/Img/bp_visual_best_practices_12.png)

Effektive Titel und Untertitel

Genauso können Sie durch Änderung des Filtertitels in einen intuitiveren Text den Betrachter durch die Interaktion mit einem Dashboard führen.

![https://cdnl.tblsft.com/sites/default/files/blog/2\_114.png](/tableau/current/de-de/blueprint/de-de/Img/bp_changing_your_filter_215x89.png)

Beispiel für einen Filter

## QuickInfos

QuickInfos unterstützen die Zielgruppe durch die Hervorhebung wichtiger Informationen. Im folgenden Beispiel sind Kreis und Bundesland durch Fettformatierung und Farbwechsel hervorgehoben. Auf diese Weise muss das Streudiagramm nicht weiter unterteilt werden. Die wichtigen zugehörigen Dimensionen und Kennzahlen sind in der QuickInfo angegeben. Dadurch sparen Sie Platz und verhindern eine Überfrachtung des Dashboards, sodass Ihre Betrachter sich auf Erkenntnisse konzentrieren können, anstatt die Visualisierung interpretieren zu müssen.

![https://cdnl.tblsft.com/sites/default/files/blog/7\_25.png](/tableau/current/de-de/blueprint/de-de/Img/bp_changing_your_filter_1.png)

Effektive QuickInfo

Wenn Betrachter etwas Interessantes in der QuickInfo feststellen, können sie die QuickInfo direkt interaktiv nutzen. In der Visualisierung werden dann zugehörige Markierungen und Ausreißer hervorgehoben.

![https://cdnl.tblsft.com/sites/default/files/blog/8\_20.png](/tableau/current/de-de/blueprint/de-de/Img/bp_viewer_notices.png)

## Schriftarten

Typografie ist ein wichtiger Faktor. Es mag verlockend sein, viele Schriftarten und -größen in einem Dashboard zu verwenden. Dies ist aber nicht ratsam. Legen Sie vielmehr eine klare Hierarchie für Ihre Typografie fest. Im folgenden Beispiel wird jeweils eine eigene Schriftart für die obere, mittlere und untere Ebene verwendet. Die Schriftfarbe für die mittlere Ebene ist blau, um die Aufmerksamkeit des Betrachters zu gewinnen. Diese Farbe führt das Auge auf die wichtigste Ebene (die nicht unbedingt die Schriftart für die oberste Ebene sein muss).

![Ein Beispiel für Schriftarten der oberen, mittleren und unteren Ebene.](/tableau/current/de-de/blueprint/de-de/Img/bp_viewer_notices_1_422x279.png)

Schriftarten für die obere, mittlere und untere Ebene (mit freundlicher Genehmigung von „The Big Book of Dashboards“)

Achten Sie darauf, die Schrift so auszuwählen, dass sie die visuelle Hierarchie in Ihren Visualisierungen durch Größe, Fettformatierung, Farbe und Schriftart unterstreicht.

- Größe – Größere Elemente vermitteln Wichtigkeit, weil sie den Blick auf sich ziehen. Nutzen Sie die größten Schriften für KPIs, Titel usw.
- Fettformatierung – Fetter formatierte Elemente vermitteln ebenfalls Wichtigkeit, weil sie den Blick auf sich ziehen. Sie können die Fettformatierung in der Visualisierung in Verbindung mit der Größe auch variieren. Beispielsweise haben Sie die Möglichkeit, für den Titel und die KPIs jeweils eine 24-Punkt-Schriftart zu verwenden. Wenn Sie nun die KPIs zusätzlich fett formatieren, ziehen diese sofort die Aufmerksamkeit Ihrer Zielgruppe auf sich.
- Farbe – Im Allgemeinen ist es sinnvoll, bei Titeln, Texten und KPIs bei Grau- und Schwarztönen zu bleiben. Sie können KPIs auch farbig hervorheben, sollten diese Farbe aber mit den anderen Farben in Ihrer Visualisierung abstimmen. Das Auge wird von dunkleren Farben angezogen, deshalb ist es ratsam, Titel heller darzustellen, damit sie nicht von anderen Elementen ablenken.

## Dashboard-Größe

Standardmäßig sind Tableau-Dashboards auf eine feste Größe eingestellt. Wenn Sie diese Einstellung beibehalten, müssen Sie darauf achten, dass Ihre Visualisierung in der Größe erstellt wird, in der sie angezeigt werden soll. Sie können für „Größe“ auch die Einstellung „Automatisch“ festlegen. Tableau passt dann die Gesamtgröße einer Visualisierung automatisch an die Bildschirmgröße an. Wenn Sie beispielsweise ein Dashboard mit 1.300 x 700 Pixeln erstellen, wird Tableau die Größe des Dashboards für kleinere Displays anpassen, was mitunter dazu führen kann, dass Ansichten oder Bildlaufleisten gestaucht angezeigt werden. Mit dem Feature „Bereich“ für die Größenanpassung lässt sich dies vermeiden.

![Ein Dashboard, in dem Einstellungen für die Mindest- und die Maximalgröße angezeigt werden.](/tableau/current/de-de/blueprint/de-de/Img/bp_viewer_notices_2_163x265.png)

Dashboard-Größenbereich

Wenn Sie Tableau Desktop zum Erstellen von Dashboards verwenden, können Sie das Design auch auf bestimmte Geräte-Layouts ausrichten, sodass Ihr Dashboard beispielsweise einen bestimmten Satz von Ansichten und Objekten für Tablets und einen anderen Satz für Smartphones enthält. Die dafür erforderlichen Schritte finden Sie unter [Erstellen von Dashboard-Layouts für unterschiedliche Gerätetypen](https://help.tableau.com/current/pro/desktop/de-de/dashboards_dsd_create.htm).

## Dashboard-Interaktivität

Beim Erstellen von Dashboards müssen Sie immer Ihre Zielgruppe im Auge behalten und überlegen, wie Sie kommunizieren, dass mit dem Dashboard interaktiv gearbeitet werden kann. Erfahrene Benutzer wissen, dass sie klicken und experimentieren können, neue Benutzer verfügen aber möglicherweise nicht über das entsprechende Wissen oder Selbstvertrauen. Ihre Aufgabe ist es nun, dabei zu helfen, dass solche Entscheidungen bewusst und nicht zufällig getroffen werden.

Für Ihre jeweilige Zielgruppe muss jede Form von Interaktivität erkennbar sein – z. B. durch Untertitel mit Hinweisen, dass durch Klicken auf eine bestimmte Stelle oder durch Zeigen des Mauszeigers darauf weitere Informationen eingeblendet werden können. Mit Filtern, QuickInfos und [Aktionen](https://help.tableau.com/current/pro/desktop/de-de/actions.htm) lassen sich Ihre Daten mit Interaktivität ausstatten. Filter sind die offensichtlichste Art der Interaktion mit einem Dashboard. Benutzer können Visualisierungen auch interaktiv nutzen, indem sie Markierungen auswählen oder den Mauszeiger darauf setzen, um QuickInfos einzublenden. Durch die Aktionen, die Sie festlegen, können Benutzer in der Ansicht navigieren und Änderungen durchführen. In der folgenden Tabelle sind die Möglichkeiten zur Ausstattung von Dashboards mit Interaktivität aufgeführt.

<table class="table--plain"><thead><tr><th><p>Typ</p></th><th><p>Beschreibung</p></th></tr></thead><tbody><tr><td><p>Hervorhebungen und Hervorhebungsaktionen</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Einfaches Auffinden interessanter Daten ohne Änderung des Kontextes</li><li style="list-style-type: disc;">Anzeigen anderer Markierungen mit den gleichen Attributen</li><li style="list-style-type: disc;">Ermitteln zugehöriger Daten in verschiedenen Blättern</li></ul></td></tr><tr><td><p>Filtern und Filteraktionen</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Fokussieren auf die zu analysierenden Daten</li><li style="list-style-type: disc;">Kontrollieren des Datenkontextes</li><li style="list-style-type: disc;">Anzeigen relevanter Daten und Entfernen unnötiger Daten</li></ul></td></tr><tr><td><p>Parameter</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Untersuchen von Was-wäre-wenn-Szenarien</li><li style="list-style-type: disc;">Anpassen von Ansichten</li><li style="list-style-type: disc;">Verbessern der Flexibilität von Dashboards</li></ul></td></tr><tr><td><p>Sätze und Satz-Aktionen</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Dynamisches Aktualisieren der Teile eines Satzes</li><li style="list-style-type: disc;">Vergleichen von Teilen mit einer Gesamtheit</li><li style="list-style-type: disc;">Zum Durchführen von Drilldowns durch Hierarchien.</li><li style="list-style-type: disc;">Aktualisieren einer Berechnung durch interaktive Nutzung von Daten</li></ul></td></tr><tr><td><p>QuickInfos</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Bereitstellen von Details nach Bedarf</li><li style="list-style-type: disc;">Vermeiden der Überfrachtung von Dashboards</li><li style="list-style-type: disc;">Einfügen einer Visualisierung in eine QuickInfo</li></ul></td></tr><tr><td><p>URL-Aktionen</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Einbinden externer Inhalte in ein Dashboard</li><li style="list-style-type: disc;">Bereitstellen ausführlicherer Informationen bei Bedarf</li><li style="list-style-type: disc;">Leiten von Benutzern auf Websites</li></ul></td></tr><tr><td><p>Dashboard-Navigation</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Führen von Benutzern durch Arbeitsmappen</li><li style="list-style-type: disc;">Leiten von Benutzern zu weiteren Inhalten</li></ul></td></tr></tbody></table>

Überlegen Sie beim Erstellen von Dashboards, wie und warum Sie Interaktivität einbinden. Die folgenden Fragen bieten dafür eine Unterstützung:

- Warum muss ein Betrachter das Dashboard interaktiv nutzen?
- Welche zusätzlichen Erkenntnisse können durch Interaktivität gewonnen werden?

## Design zur Sicherstellung der Leistung

[Leistung](https://help.tableau.com/current/pro/desktop/de-de/performance_tips.htm) bedeutet hier die Geschwindigkeit, mit der Sie in Tableau arbeiten können. Das kann etwa die Geschwindigkeit der Datenanalyse betreffen, beispielsweise wenn Sie in Tableau Desktop an einer großen Unternehmensdatenbank arbeiten und es jedes Mal ewig dauert, remote darauf zuzugreifen. Oder der Begriff bezieht sich auf die Dauer des Ladevorgangs für Ansichten oder Dashboards, auf die Sie mit Ihrem Desktop-PC oder mit Tableau Server oder Tableau Cloud zugreifen.

Leistung und Effizienz sollten bereits beim Design berücksichtigt werden – und nicht erst im Nachhinein. Die Schnelligkeit der Reaktion ist dabei ein wichtiger Erfolgsfaktor für Endbenutzer im Zusammenhang mit der Nutzung von Berichten und Dashboards. Wenn Ihre Arbeitsmappen schnell angezeigt werden und auf Änderungen rasch reagiert wird, sorgen Sie für zufriedene Benutzer.

Es gibt diverse Faktoren, die eine Arbeitsmappe „effizient“ machen. Einige dieser Faktoren sind technik- und andere eher benutzerorientiert. Im Allgemeinen sind für eine effiziente Arbeitsmappe folgende Eigenschaften maßgeblich:

- Einfach – Kann die Arbeitsmappe einfach erstellt werden und wird sie in Zukunft einfach zu pflegen sein? Nutzt sie die Prinzipien der visuellen Analyse, um die Botschaft des Autors und der Daten deutlich zu vermitteln?
- Flexibel – Gibt die Arbeitsmappe Antworten auf mehrere Fragen des Benutzers oder nur auf eine? Schafft sie für den Benutzer ein interaktives Erlebnis oder ist es nur ein statischer Bericht?
- Schnell – Reagiert die Arbeitsmappe schnell genug für die Benutzer? Dies kann sich auf die Zeit zum Öffnen oder zum Aktualisieren der Arbeitsmappe oder auf die Reaktion auf eine Interaktion beziehen. Das ist zwar ein eher subjektiver Aspekt, aber im Allgemeinen sollten Arbeitsmappen innerhalb weniger Sekunden eine erste Anzeige von Daten bieten und auf Benutzereingaben reagieren.

Die Leistung eines Dashboards wird durch Folgendes beeinflusst:

- Das visuelle Design sowohl auf der Dashboard- als auch auf der Arbeitsblattebene (z. B. wie viele Elemente oder wie viele Datenpunkte vorhanden sind, wie Filter und Aktionen genutzt werden usw.)
- Die Berechnungen (z. B. welche Art von Berechnung verwendet wird, wo die Berechnung durchgeführt wird usw.)
- Die Abfragen (z. B. wie viele Daten zurückgegeben werden, welche Auswirkungen benutzerdefinierte SQL hat usw.)
- Die Datenverbindungen und die zugrunde liegende Datenquellen.
- Unterschiede zwischen Tableau Desktop und Tableau Server oder Tableau Cloud.
- Sonstige Umgebungsfaktoren, wie etwa Hardwarekonfiguration und Kapazität für Tableau Server.

Weitere Informationen finden Sie im Whitepaper [So entwerfen Sie effiziente Arbeitsmappen](https://www.tableau.com/de-de/learn/whitepapers/designing-efficient-workbooks).

## Barrierefreiheit

Damit möglichst viele Benutzer auf Ihre Ansichten zugreifen können – oder wenn Sie in einer Umgebung arbeiten, die den Anforderungen der US Section 508 oder anderer die Barrierefreiheit regelnden Gesetze und Vorschriften unterliegt – können Sie mit Tableau Datenansichten erstellen, die den Web Content Accessibility Guidelines (WCAG 2.0 AA) genügen. Dazu zählt das Erstellen von Ansichten, die für Benutzer zugänglich sind, die auf einen Screenreader, Braille-Tastaturen, Navigation ausschließlich per Tastatur usw. angewiesen sind. Ausführliche Informationen finden Sie unter [Erstellen von barrierefreien Datenansichten](https://help.tableau.com/current/pro/desktop/de-de/accessibility_overview.htm). Weitere Informationen erhalten Sie im Beitrag [„FAQ: Barrierefreiheit“](https://community.tableau.com/s/question/0D54T00000C6nsjSAB/faq-accessibility) in den Tableau-Community-Foren.