---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e34dfb3bfa3c4ae77432aa02e9c02103a9d2aea5255fe2243b2e27bbab2bbf82
title: Parameter-Aktionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/actions_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/actions_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ce4dd82b9621a59feaccaa38b827f1667814996ad53577bb46ac9492cf7593a
description: Configure parameter actions so users change parameter values by selecting marks in a viz.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Parameter-Aktionen

Verwenden Sie Parameter-Aktionen, um zuzulassen, dass Ihre Zielgruppe einen Parameterwert durch direkte Interaktion mit einer Visualisierung ändert, z. B. durch Klicken oder Markieren einer Marke. Sie können Parameter-Aktionen mit Referenzlinien, Berechnungen, Filtern und SQL-Abfragen verwenden und zum anpassen, wie Sie Daten in Ihren Visualisierungen anzeigen.

Parameter-Aktionen eröffnen neue Möglichkeiten, Summenwerte und Statistiken ohne Berechnungen zu erstellen. Sie können Parameter-Aktionen konfigurieren, damit Benutzer mehrere Markierungen auswählen können, die automatisch zu einem einzigen Parameterwert zusammengefasst werden. Eine Parameter-Aktion könnte beispielsweise die AVG(Sales) (Durchschnitt der Verkäufe) oder COUNTD(Orders) (Anzahl der Bestellungen) für aktuell ausgewählte Markierungen anzeigen.

Beispiele für die Verwendung von Parameter-Aktionen finden Sie unter [Beispiele für Parameter-Aktionen](#Examples).

![Eine Parameter-Aktion zeigt AVG(Sales) (Durchschnitt der Verkäufe) oder COUNTD(Orders) (Anzahl der Bestellungen) für aktuell ausgewählte Markierungen an.](/tableau/current/de-de/public/desktop/de-de/Img/parameter_actions_overview.gif)

Sie können Parameteraktionen in Tableau Desktop, Tableau Cloud und Tableau Server erstellen.

Wenn Sie eine Parameter-Aktion definieren, muss sie Folgendes beinhalten:

- ein oder mehrere Quellblätter, für die sie gilt.
- das Benutzerverhalten, durch das die Aktion ausgeführt wird (mit der Maus auf etwas zeigen, Auswählen oder Menü).
- den Zielparameter, das Quellfeld und die jeweilige Aggregation (falls anwendbar).

Der in der Aktion referenzierte Parameter muss auch in einem Teil der Visualisierung referenziert werden. Sie können dies auf verschiedene Weise tun, z.B. mit Bezug auf den Parameter in einem berechneten Feld oder einer Referenzlinie, die im Viz verwendet wird, oder Sie können eine Ansicht erstellen, die ein Quellfeld verwendet, auf das in der Parameter-Aktion verwiesen wird.

## Allgemeine Schritte zum Erstellen von Parameter-Aktionen

1. Erstellen Sie einen oder mehrere Parameter. Weitere Informationen finden Sie unter [Erstellen von Parametern](https://help.tableau.com/current/public/desktop/de-de/parameters_create.htm).
2. **Optional**: Je nachdem, welches Verhalten Sie den Benutzern für ihre Analyse zur Verfügung stellen möchten, können Sie ein berechnetes Feld erstellen, das den Parameter verwendet. Einzelheiten zum Erstellen berechneter Felder finden Sie unter [Erstellen eines berechneten Felds](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_create.htm#Create).
3. Erstellen Sie eine Visualisierung, die Parameter-Aktionen nutzt.
    
    Wenn Sie beispielsweise ein berechnetes Feld erstellt haben, das den Parameter verwendet, bauen Sie die Ansicht mit diesem berechneten Feld auf. Oder ziehen Sie ein Feld, das Sie mit dem Parameter verknüpfen möchten, in die Ansicht.
4. Erstellen Sie eine [Parameter-Aktionen](#Create), die einen Parameter verwendet. Sie können mehrere Parameter-Aktionen für verschiedene Zwecke erstellen. Die Parameter-Aktionen muss sich auf den Blattnamen der Visualisierung, den Parameternamen und das Quellfeld beziehen, dem der Parameter zugeordnet werden soll.
5. Testen Sie die Parameter-Aktionen und passen Sie ihre Einstellungen oder andere verwandte Elemente in Ihrer Visualisierung nach Bedarf an, um das Verhalten zu erreichen, das Ihr Publikum erleben soll.

**Hinweis**: Es ist hilfreich zu verstehen, wie Sie Parameter in Tableau verwenden können, bevor Sie sie in Parameter-Aktionen verwenden. Weitere Informationen finden Sie unter:

- Lesen Sie das Hilfethema [Erstellen von Parametern](https://help.tableau.com/current/public/desktop/de-de/parameters_create.htm) und die zugehörigen Parameterthemen.
- Siehe [Verwenden von Parametern zum Hinzufügen mehrerer Ansichten zu Ihrer Visualisierung](http://www.tableau.com/de-de/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) in dem Tableau-[Blog](https://www.tableau.com/de-de/about/blog) und diverse praktische Themen über die Verwendung von Parametern auf der [Data School](https://www.thedataschool.co.uk/)\-Website, wie zum Beispiel [Vier Schritte zum Erstellen eines Parameters](https://www.thedataschool.co.uk/tom-prowse/4-steps-to-creating-a-parameter/).
- Eine ausführliche Präsentation finden Sie unter [Parameter | Oh, the places you'll go!](https://youtu.be/Xk9HnpmWtsU) (Was Sie alles erleben werden). (45 Minuten).

## Erstellen einer Parameter-Aktionen

1. Wählen Sie in einem Arbeitsblatt Arbeitsblatt > Aktionen aus. Wählen Sie in einem Dashboard Dashboard > Aktionen aus.
2. Klicken Sie im Dialogfeld "Aktionen" auf Aktion hinzufügen und wählen Sie Parameter ändern.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameter_add.png)
3. Geben Sie im Dialogfeld Aktionen einen aussagekräftigen Namen für die Aktion an.
4. Wählen Sie ein Quellblatt oder eine Datenquelle aus. Standardmäßig ist das aktuelle Blatt ausgewählt. Wenn Sie eine Datenquelle oder ein Dashboard auswählen, können Sie darin einzelne Blätter auswählen.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/parameter-action-update3.png)
5. Legen Sie fest, wie Benutzer die Aktion ausführen sollen.
    
    - Darauf zeigen – Wird ausgeführt, wenn ein Benutzer mit dem Mauszeiger auf eine Markierung in der Ansicht zeigt. Zeigt auch eine Option für die Aktion im Tooltip der Markierung an.
    - Auswählen – Wird ausgeführt, wenn ein Benutzer auf eine Markierung klickt oder mehrere Markierungen in der Ansicht auswählt.
    - Menü – Wird ausgeführt, wenn ein Benutzer mit der rechten Maustaste (macOS: Control+Klick) auf eine ausgewählte Markierung in der Ansicht klickt und dann eine Option aus dem Kontextmenü wählt. Zeigt auch eine Option für die Aktion im Tooltip der Markierung an.
6. Geben Sie unter Ziel den Zielparameter und ein Quellfeld an. Alle Parameter in der Arbeitsmappe sind in der Liste der Parameter verfügbar.
    
    Damit Ihre Benutzer mehrere Markierungen auswählen können, die zu einem einzigen Parameterwert zusammengefasst werden, wählen Sie einen Aggregationstyp aus.
    
    **Hinweis**: Wenn Ihre Benutzer mehrere Markierungen auswählen können sollen, müssen Sie eine Aggregation auswählen. Wenn Aggregation auf Keinegesetzt ist und mehrere Markierungen ausgewählt sind, die unterschiedliche Werte für das Quellfeld enthalten, wird die Parameter-Aktionen nicht ausgeführt.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/parameter-action-update1.png)
    
    Die Aggregation, die Sie für die Parameter-Aktionen wählen, kann sich von der Aggregation unterscheiden, die für dieses Feld in der Ansicht verwendet wird. Sie können beispielsweise eine Ansicht erstellen, die eine Summe SUM(Sales) verwendet, aber das Feld Bezugsquelle, auf das in der Parameter-Aktion verwiesen wird, so einstellen, dass für die Aggregation Average (Durchschnitt) verwendet wird. Beachten Sie, dass Sie, wenn Sie dann die Aggregation des Feldes Verkäufe in der Ansicht von Summe auf Durchschnitt AVG(Verkäufe) ändern, die Parameter-Aktion aktualisieren müssen, um erneut auf das Feld Verkäufe zu verweisen.
7. Legen Sie fest, welche Aktion ausgeführt werden soll, wenn die Auswahl aufgehoben wird.
    
    - Festgelegten Wert beibehalten – der aktuelle Parameterwert verbleibt in der Ansicht.
    - Wert festlegen auf – der Wert für den Parameter wird auf den angegebenen Wert zurückgesetzt.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/parameter-action-update2.png)
8. Klicken Sie auf OK, um die Änderungen zu speichern und zu der Ansicht zurückzukehren.
9. Testen Sie die Parameter-Aktion durch Interaktion mit der Visualisierung. Verfeinern Sie einige der Einstellungen für die Aktion, um das Verhalten nach Bedarf anzupassen.

## Beispiele für Parameter-Aktionen

Die folgenden Beispiele zeigen, wie Sie Parameter-Aktionen verwenden können, aber dies ist erst der Anfang dessen, was möglich ist. Um dies zu erreichen, hilft es, mit dem Erstellen und Verwenden von Parametern und berechneten Feldern vertraut zu sein. Weitere Informationen finden Sie unter [Erstellen von Parametern](https://help.tableau.com/current/public/desktop/de-de/parameters_create.htm) und [Erstellen eines berechneten Felds](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_create.htm#Create).

Weitere Beispiele, wie Sie Parameter-Aktionen verwenden können, finden Sie unter:

- [Wie und wann man Parameter-Aktionen verwendet](https://www.tableau.com/de-de/about/blog/2019/5/parameter-actions-extend-interactivity)
- [Parameter-Aktionen: KPI-Navigator](https://medium.com/@flymperopoulos/parameter-actions-kpi-navigator-8457b397be25)
- [Parameter-Aktionen: Vorjahresvergleich](https://medium.com/@flymperopoulos/parameter-actions-year-over-year-comparison-320a9a896553)
- [Parameter-Aktionen: Schichtenanalyse](https://medium.com/@flymperopoulos/parameter-actions-layered-analysis-5f274728523e)
- [Parameter-Aktionen: Verkettung](https://medium.com/@flymperopoulos/parameter-actions-concatenation-e0c9ec82a34e)
- [3 Creative Ways To Use Tableau Parameter Actions](https://playfairdata.com/3-creative-ways-to-use-tableau-parameter-actions/) (3 kreative Methoden zur Verwendung von Tableau-Parameter-Aktionen) vom Tableau Visionary Ryan Sleeper auf der [PlayfairData](https://playfairdata.com/)\-Website.
- [Tableau Parameter Actions Sneak Peek](https://vizpainter.com/parameter-actions-in-tableau-2019-2-sneak-peek/) (Ein kleiner Ausblick auf Tableau Parameter-Aktionen) vom Tableau Visionary Joshua Milligan auf der [VizPainter](https://vizpainter.com/)\-Website.

### Referenzlinien dynamisch machen

Dieses Beispiel zeigt, wie Sie mit einer Parameter-Aktion eine Referenzlinie interaktiv aktualisieren können, ohne eine Berechnung zu verwenden.

Referenzlinien bieten eine komfortable Möglichkeit, Werte in einer Visualisierung zu vergleichen. Mit Hilfe von Parameter-Aktionen können Sie dann Referenzlinien dynamisch gestalten. Sie können die Referenzlinie einem Parameter zuordnen und dann mit einer Parameter-Aktion den Parameter interaktiv machen. Wenn Ihre Benutzer mit der Ansicht interagieren, werden die Referenzlinien automatisch aktualisiert, um den Daten mehr Kontext zu verleihen.

![Aktualisieren einer Parameteraktion in einer Visualisierung.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_reflineupdate.gif)

Die folgenden Felder werden in dieser Ansicht verwendet.

![Ein Zeitreihen-Liniendiagramm zeigt den Verkaufswert über sechs Monate für Äpfel, Zitrusfrüchte und Birnen in vier verschiedenen Märkten.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_fields.png)

Beispieldetails für dynamische Referenzlinien

1. Erstellen Sie den Parameter. Der Parameter trägt den Namen _Schwellenwert_. Der Datentyp ist auf Float gesetzt.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_reflineparam.png)
2. Erstellen Sie eine Referenzlinie, die den Parameter Schwellenwert verwendet. Die Beschriftung wird auf Wert gesetzt. Die Option zur Farbausfüllung ist auf eine hellgraue Farbe eingestellt.

![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_referenceline.png)

4. Erstellen einer Parameter-Aktion Diese Aktion bezieht sich auf den Parameter Schwellenwert und das Feld Werte. Die Aktion wird beim Darüberfahren mit der Maus ausgeführt.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_reflineaction.png)
5. Testen Sie die Parameter-Aktion auf dem Blatt. Wenn Sie mit der Maus über eine Markierung in der Ansicht fahren, wird die Referenzlinie aktualisiert, um zu sehen, wie dieser Wert im Kontext mit den anderen Datenkategorien erscheint.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/parameter_actions_reflinetest.gif)

### Anzeigen einer selektiven Hierarchie

Dieses Beispiel zeigt, wie Sie eine Parameter-Aktion verwenden könnten, die von einem berechneten Feld referenziert wird, damit Ihr Publikum steuern kann, welche Informationen in einer Ansicht angezeigt werden.

![Eine Parameter-Aktion zeigt AVG(Sales) (Durchschnitt der Verkäufe) oder COUNTD(Orders) (Anzahl der Bestellungen) für aktuell ausgewählte Markierungen an.](/tableau/current/de-de/public/desktop/de-de/Img/parameter_actions_overview.gif)

Eine häufige Verwendung für Parameter ist die Verwendung eines Parameters zum Ändern des Eingangswerts in einer Berechnung. In diesem Beispiel wird ein Parameter _ChooseAType_ für die Art der Frucht und ein berechnetes Feld _Sorten_ verwendet, das die Sorten für die Art der Frucht zurückgibt. Das berechnete Feld wurde der Ansicht anstelle des ursprünglichen Feldes _Obstsorte_hinzugefügt. Der Benutzer kann eine Fruchtart über eine Parametersteuerung auswählen, um die angezeigte Fruchtart und die angezeigten Sorten zu ändern.

![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameter_example_display1.png)

Verwendung eines Parameters mit einer Berechnung und einer Parametersteuerung zum interaktiven Ändern eines Parameterwertes

Dies ist eine Möglichkeit, Ihren Benutzern zu ermöglichen, die Daten in der Ansicht zu erkunden. Parameter-Aktionen ermöglichen das gleiche Szenario, jedoch mit zusätzlichen Funktionen und Vorteilen. Wenn Sie eine Parameter-Aktion erstellen, die den Wert des Parameters basierend auf der Interaktion eines Benutzers mit den Markierungen in der Ansicht aktualisiert:

- Die Benutzerinteraktion mit der Viz ist natürlicher. Ihre Benutzer können im Fluss der Datenerkundung bleiben. Anstatt mit einem Parametersteuerelement interagieren zu müssen, können Ihre Benutzer mit der Maus über die Viz fahren oder darauf klicken, um den Parameterwert zu aktualisieren.
- Wenn die Datenquelle irgendwann in der Zukunft aktualisiert wird und weitere Fruchttypen- und Obstsortenwerte hinzugefügt werden, werden diese Werte automatisch in der Viz angezeigt und stehen dem Parameter automatisch zur Verfügung.

Um Parameter-Aktionen zu integrieren, verwendet dieses Beispiel ein zweites Blatt (_Fruchttyp_), das aus den Namen der Fruchttypen besteht. Die beiden Blätter (_Fruchttyp_ und _Sorten_) werden zu einem Dashboard (_Früchte_) zusammengefasst.

Beispieldetails zur selektiven Hierarchie

1. Die in der obigen Abbildung dargestellte Arbeitsmappe verwendet den Parameter _ChooseAType_ und das berechnete Feld _Sorten_.
    
    Der _TypWählen_\-Parameter ist so eingestellt, dass er _alle Werte_zulässt.
    
    ![Dialogfeld „Parameter bearbeiten“ mit Feldern für Name, Datentyp, aktuellen Wert, Anzeigeformat und zulässige Werte.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameter_display5.png)
    
    Das berechnete Feld _Sorten_ referenziert den _ChooseAType_\-Parameter, um die Werte aus dem Feld _Obstsorte_ basierend auf dem aktuellen Wert für _Fruchttyp_anzuzeigen.
    
    ![Das Dialogfeld zum Erstellen eines berechneten Felds.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameter_display6.png)
2. Die Arbeitsmappe verwendet eine Parameter-Aktion namens _Frucht auswählen_. Um die Parameter-Aktion zu erstellen, klickte der Autor auf ein Blatt und wählte dann Arbeitsblatt > Aktionen > Aktion hinzufügen > Parameter ändern.
    
    Die Aktion verwendet die Datenquelle Obst. Da sowohl der Parameter als auch die Berechnung das Feld _Fruchttyp_ kennen müssen, um zu funktionieren, müssen sowohl die Blätter _Fruchttyp_ als auch _Sorten_ ausgewählt werden.
    
    ![Dialogfeld „Parameteraktion bearbeiten“ mit Optionen zum Benennen, Auswählen des Quellblatts und Ausführen von Aktionen.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameter_display3.png)
    
    Der Parameter _ChooseAType_ ist mit dem Feld _Fruchttyp_ verknüpft. Die Parameter-Aktion wird ausgeführt, wenn ein Benutzer mit der Maus über den Text des Fruchttyps im _Früchte_\-Dashboard oder im Blatt _Fruchttyp_ fährt.
    
    Im Blatt _Sorten_ befindet sich das Feld _Fruchttyp_ im Zeilen-Container, aber die Option "Überschrift anzeigen" ist für dieses Feld nicht markiert, um die Beschriftung des Fruchttyps aus dieser Ansicht zu entfernen.
    
    ![Ein Liniendiagramm zeigt das wöchentliche Verkaufsvolumen für jede Obstsorte.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameter_display4.png)
3. Testen Sie die Parameter-Aktion im Früchte-Dashboard. Wenn Sie mit der Maus über den Fruchttyp fahren, wird die Ansicht aktualisiert, um die Sorten dieser Frucht anzuzeigen.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/parameter_actions_display7.gif)

### Anzeige von zusammenfassenden Daten für ausgewählte Marken

Zusammenfassende Statistiken für eine Teilmenge von Daten zu erhalten, ist ein wertvolles Analyseinstrument. Dieses Beispiel zeigt, wie Sie aggregierte Parameter-Aktionen für ausgewählte Marken verwenden können, um automatisch zusammenfassende Daten zu erzeugen.

Diese Ansicht eines Blattes mit dem Namen Optionen zeigt Fruchtsorten und deren vorgesehene Märkte.

![Ein Formdiagramm veranschaulicht den Durchschnittspreis verschiedener Früchte an unterschiedlichen Verkaufsstellen.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_summarydata1.png)

Das Feld SUM(Werte) muss auf beiden Blättern vorhanden sein, damit der Parameter funktioniert. SUM(Werte) wird in dieser Ansicht auf Detail in der Markierungskarte platziert.

Die vorherige Optionsansicht fungiert als Auswahlschalter für diese zweite Ansicht, ein Streudiagramm, das die gleichen Markierungen gegen ihren Gesamtwert und ihre Menge aufträgt. SUM(Werte) wird in dieser Ansicht in Zeilen platziert.

![Ein Streudiagramm, das die Beziehung zwischen dem Wert und der Menge des verkauften Obstes zeigt, mit Farbcodierung für Obstsorte und Markt.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_summarydata2.png)

Eine Parameter-Aktion wird verwendet, um die beiden Ansichten in einem Dashboard zusammenwirken zu lassen.

![Eine Parameter-Aktion, die verwendet wird, um die beiden Ansichten in einem Dashboard zusammenwirken zu lassen.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_summarydata_dashboard.gif)

Beispieldetails für zusammenfassende Daten

1. Erstellen Sie den Parameter. Dieser Parameter wird _Durchschnittswert_ genannt. Der Datentyp ist auf Float gesetzt.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_summary_parameter.png)
2. Erstellen Sie eine Referenzlinie, die den Parameter Durchschnittswert verwendet. Die Beschriftung wird auf Benutzerdefiniert mit dem Text "Durchschnittswert: <Value>" gesetzt. Die Option der Linie ist auf eine braune Farbe eingestellt.

![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_summary_refline.png)

4. Die beiden Blätter sind in einem Dashboard zusammengefasst. Um die Parameter-Aktion zu erstellen, klicken Sie auf die Registerkarte Dashboard, und wählen Sie dann Dashboard > Aktionen > Aktion hinzufügen > Parameter ändern.

Die Aktion wird _Durchschnittswert_ genannt. Der Zielparameter bezieht sich auf den Parameter Durchschnittswert. Das Quellfeld ist auf SUM(Werte) (Obst) gesetzt.

Die Einstellung für die Aggregation ist der Ort, an dem die zusammengefassten statistischen Informationen ins Spiel kommen. Mit der Wahl von Average, Median, Count usw. stellen Sie den zu aktualisierenden Parameter mit der von Ihnen gewählten Statistik ein.

Die Aggregation wird auf Average (Durchschnitt) gesetzt. Beachten Sie auch, dass sich die Aggregation für das Quellfeld in der Ansicht von der Aggregation unterscheiden kann, die Sie für die Parameteraktion verwenden.

![](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_summarydata_createaction.png)

Optional können Sie auch eine Aktion zur Hervorhebung von Markierungen erstellen, die in der Ansicht Optionen ausgewählt wurden.

![](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_summarydata_highlightaction.png)

11. Testen Sie die Parameteraktion im Dashboard. Wenn Sie Überschriften und Markierungen auswählen, aktualisiert sich die Referenzlinie dynamisch und zeigt den Durchschnitt der Werte an.
    
    ![Beispiel für Parameter-Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/actions_parameters_summarydata_test.gif)