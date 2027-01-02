---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f579ed2b7dd6a8a823479fd3ad6b1253a395980f750519179b11963d1c6c51e
title: Erstellen von Metriken mit Tableau Pulse
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_create_metrics.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6577ba5fba7a3a52993082d224117b5b7d81ca9543f5d670ff8733368f02da91
description: Create metric definitions and metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Metriken mit Tableau Pulse

Tableau Pulse bietet Einblicke in Ihre Daten basierend auf von Ihnen definierten Metriken.Nachdem Sie eine Metrik erstellt haben, können Sie Mitglieder Ihrer Organisation als Follower hinzufügen. Diese erhalten dann regelmäßig eine E-Mail- oder Slack-Zusammenfassung über ihre Daten.Diese Zusammenfassung deckt Trends, Ausreißer und andere Änderungen auf und hält Follower über die für ihre Arbeit relevanten Daten auf dem Laufenden.Um mehr über die Daten zu erfahren, können diese Benutzer eine Metrik in Tableau Cloud untersuchen und sehen, wie verschiedene Faktoren zu Änderungen in den Daten beitragen.Diese Erkenntnisse liefern ihnen die Informationen, die sie benötigen, um datengesteuerte Entscheidungen zu treffen, ohne dass für sie eine komplexe Analyse in Tableau erforderlich ist.

![Pulse-Homepage](/tableau/current/de-de/online/de-de/Img/pulse_home.png)

## Metrikdefinitionen und Metriken

Hinter jeder Metrik in Tableau Pulse steht eine Metrikdefinition.Zuschauer interagieren mit Metriken.Metrikdefinitionen geben die Kernmetadaten für diese Metriken an.

![Eltern-Kind-Beziehung zwischen Definitionen und Metriken](/tableau/current/de-de/online/de-de/Img/pulse_metric_definition_diagram.png)

**Metrikdefinition:** Der Satz von Metadaten, der als einzige Quelle der Wahrheit für alle darauf basierenden Metriken fungiert.Definiert von einem Benutzer mit der Site-spezifischen Rolle „Creator“, „Site-Administrator Explorer“ oder „Explorer (kann veröffentlichen)“.Die folgende Tabelle enthält ein Beispiel für die Metadaten, die von einer Metrikdefinition erfasst werden.

<table class="table--plain"><caption>Metrikdefinition für Superstore-Verkäufe</caption><tbody><tr><th>Definitionsfeld</th><th>Beispielwert</th></tr><tr><td>Name</td><td>Superstore-Verkäufe</td></tr><tr><td>Kennzahl und Aggregation</td><td>Summe der Verkäufe</td></tr><tr><td>Zeitdimension</td><td>Auftragsdatum</td></tr><tr><td>Im Vergleich zu</td><td>Vorheriges Jahr</td></tr><tr><td>Einstellbare Metrikfilter</td><td>Region, Kategorie</td></tr><tr><td>Zahlenformat</td><td>Währung</td></tr><tr><td>Zielmaß für Datenquelle</td><td>Verkaufsziel</td></tr><tr><td>Granularität der Zielmessung</td><td>Täglich</td></tr><tr><td>Wenn der Wert steigt, ist dies</td><td>Günstig</td></tr></tbody></table>

**Metriken** sind die interaktiven Objekte, die sich vor einer Definition befinden.Wird erstellt, wenn Benutzer Filter oder Zeitoptionen anpassen. Dies bedeutet, dass es viele Metriken geben kann, die auf einer Definition basieren.Benutzer verfolgen und erkunden Metriken, um Erkenntnisse zu gewinnen.Die folgenden Tabellen enthalten ein Beispiel für die für Metriken konfigurierten Optionen.Diese Optionen werden zusätzlich zum Kernwert angewendet, der durch die Metrikdefinition angegeben wird.

<table class="table--plain"><caption>Metrik für Superstore-Verkäufe – Technologie</caption><tbody><tr><th>Metrikoption</th><th>Beispielwert</th></tr><tr><td>Zeitraum</td><td>Bisheriges Quartal</td></tr><tr><td>Filter</td><td>Kategorie: Technologie</td></tr><tr><td>Manuelles Ziel</td><td>80K</td></tr></tbody></table>

<table class="table--plain"><caption><p>&nbsp;</p><p>Metrik für Superstore-Verkäufe – Bürobedarf</p></caption><tbody><tr><th>Metrikoption</th><th>Beispielwert</th></tr><tr><td>Zeitraum</td><td>Jahr bis dato</td></tr><tr><td>Filter</td><td>Kategorie: Bürobedarf</td></tr><tr><td>Manuelles Ziel</td><td>200K</td></tr></tbody></table>

Um mit Tableau Pulse zu beginnen, erstellen Sie eine Metrikdefinition, die den Kernwert erfasst, den Sie verfolgen möchten.Auf der grundlegendsten Ebene handelt es sich bei diesem Wert um eine aggregierte Kennzahl, die auf der Grundlage einer Zeitdimension verfolgt wird.Die Definition spezifiziert auch Optionen wie die Dimensionen, nach denen Betrachter filtern können, die Art und Weise, wie der Wert formatiert wird, und die Arten der angezeigten Erkenntnisse.

Wenn Sie diese Definition erstellen, erstellt Tableau automatisch eine erste Metrik und leitet Sie zur Seite dieser Metrik weiter.Auf die für eine Definition erstellte anfängliche Metrik werden keine Filter angewendet, aber jedes Mal, wenn Sie oder ein anderes Mitglied Ihrer Organisation die Metrikfilter oder die Zeitoptionen auf eine neue Weise anpasst, erstellt Tableau Pulse eine zusätzliche Metrik.

Die Menschen in Ihrer Organisation befolgen Metriken, nicht Metrikdefinitionen.Durch die Verfolgung einzelner Kennzahlen erhalten sie spezifische Erkenntnisse zu den für sie wichtigen Dimensionen.Die Definition ist dazu da, dass Sie die Daten für Metriken von einem einzigen, übergeordneten Objekt aus verwalten können.Wenn sich ein Feld in Ihrer Datenquelle ändert, können Sie die Definition aktualisieren, um diese Änderung widerzuspiegeln. Alle auf dieser Definition basierenden Metriken spiegeln die Änderung ebenfalls wider.

Angenommen, Sie sind Mitglied einer Vertriebsorganisation und diese Organisation muss Kennzahlen über verschiedene Gebiete und Produktlinien hinweg verfolgen.In Tableau Pulse würden Sie eine Metrikdefinition erstellen, die den Kernwert der Summe der täglichen Verkäufe mit anpassbaren Metrikfiltern für Region und Produktlinie umfasst.Anschließend erstellen Sie Kennzahlen für jede Region und Produktlinie.Schließlich würden Sie Mitglieder Ihrer Organisation als Follower zu den Kennzahlen hinzufügen, die abdecken, wo und was sie verkaufen.

## Was Tableau Pulse anders macht

Tableau Pulse bietet einen vereinfachten Weg zum Erstellen von Metrikdefinitionen, sodass Sie mit nur wenigen Auswahlmöglichkeiten eine Definition erstellen können, für deren Erstellung in der herkömmlichen Tableau-Visualisierung normalerweise komplexe Berechnungen erforderlich wären.Mitglieder Ihrer Organisation nutzen diese Metrikdefinition als Ausgangspunkt, um Metriken für ihre Bedürfnisse relevant zu machen, indem sie die Daten auf der Grundlage verschiedener Dimensionen oder Zeitoptionen aufteilen.Da Einblicke in diese Kennzahlen direkt an die Follower gesendet werden, erhalten Ihre Kollegen die Daten, die sie für ihren Arbeitsablauf benötigen.

Mit Tableau Pulse haben Benutzer eine einfache Self-Service-Möglichkeit, an der geführten Datenexploration teilzunehmen.Sie können vorgeschlagene Fragen stellen, um zu sehen, wie sich unterschiedliche Dimensionen auf die Daten auswirken.Diese geführte Erkundung ergänzt die freiere Analyse, die mit der traditionellen Visualisierungserstellungserfahrung von Tableau möglich ist, und ermöglicht es Benutzern, die mit der Tableau-Analyse nicht vertraut sind, ihre Daten zu verstehen.

![Fragen und Antworten zu metrischen Daten](/tableau/current/de-de/online/de-de/Img/pulse_qa.png)

Beachten Sie, dass einige Teile von Tableau Pulse zwar anderen Tableau-Funktionen ähneln, Tableau Pulse jedoch Metriken und Erkenntnisse auf vereinfachte Weise zusammenführt.Im Februar 2024, mit der Veröffentlichung von Tableau Pulse, wurden „Frag die Daten“ und die alte Metrikfunktion von Tableau eingestellt.Wie bei „Frag die Daten“ können Sie auch bei Tableau Pulse Fragen zu Ihren Daten stellen, sodass Sie erfahren, wie und warum sich hinter den Zahlen, die Sie sehen, verbirgt.Mit Tableau Pulse können Sie ebenfalls wie mit der alten Metrikenfunktion Metriken erstellen und verfolgen, aber Tableau Pulse-Metriken sind nicht eigenständig.Diese Metriken sind die Quelle für Erkenntnisse über Ihre Daten.

## Datenquellenanforderungen für Metrikdefinitionen

Sie erstellen eine Metrikdefinition, indem Sie eine Verbindung zu einer veröffentlichten Datenquelle herstellen.Informationen zur Strukturierung dieser Datenquelle finden Sie unter [Einrichten Ihrer Daten für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_data_source_requirements.htm) (Einrichten Ihrer Daten für Tableau Pulse-Metrikdefinitionen).

## Konfigurieren der Kerndefinition

Nachdem Sie sichergestellt haben, dass Ihre Datenquelle mit Tableau Pulse funktioniert, können Sie mit der Erstellung Ihrer Definition beginnen.Der Definitionseditor ist für größere Bildschirme optimiert. Sie sollten Ihre Definition daher lieber auf einem Desktop- oder Laptop-Computer als auf einem Mobilgerät erstellen.

Um Metrikdefinitionen zu erstellen, benötigen Sie eine Site-spezifische Rolle als „Creator“, „Site Administrator Explorer“ oder „Explorer (kann veröffentlichen)“ in Tableau Cloud.Wenn Sie über die Site-spezifische Rolle „Betrachter“ verfügen, können Sie Metriken verfolgen und Erkenntnisse gewinnen, aber Sie können keine Metrikdefinitionen erstellen.

1. Wählen Sie auf der Startseite von Tableau Pulse die Option Neue Metrikdefinition aus.
2. Wählen Sie eine Datenquelle aus, mit der eine Verbindung hergestellt werden soll, und wählen Sie dann Verbinden aus.
3. Geben Sie für Name einen Namen ein, der nicht von anderen Metrikdefinitionen verwendet wird.
    
    Dieser Name erscheint in allen Metriken, die auf der Definition basieren. Wählen Sie daher einen Namen, der für andere leicht verständlich ist.
4. Geben Sie als Beschreibung (optional) kurze Details an, um anderen zu helfen, die Daten zu verstehen.
    
    Die Beschreibung erscheint auf der Definitionsseite.Auf der Seite „Erkundung der Einblicke“ für jede Metrik wird die Beschreibung angezeigt, wenn Benutzer das Infosymbol auswählen.
5. Unter Links (optional) können Sie bis zu fünf Links hinzufügen.Diese Links werden auf der Seite „Erkundung der Einblicke“ einer Metrik angezeigt.Die Links müssen mit `https://` beginnen.
6. Fügen Sie für Tags bis zu 10 Tags hinzu.Sie können Tags wiederverwenden, die für andere Tableau-Inhalte vorhanden sind, oder neue Tags erstellen.Diese Tags werden in der Metrikdefinition und in allen Metriken angezeigt, die auf der Definition basieren.Auf der Tableau Pulse-Homepage können Benutzer Metriken, denen sie folgen, sortieren und Metrikdefinitionen nach Tag filtern.

### Definieren des Metrikwerts

1. Wählen Sie für die Kennzahl das zu verfolgende Feld aus.
    
    Sie können eine Kennzahl oder eine Dimension auswählen, Dimensionen müssen jedoch als Anzahl oder Anzahl (eindeutig) aggregiert werden, damit sie zu einer Kennzahl führen, die nachverfolgt werden kann.
2. Wählen Sie für die Aggregation aus, wie Tableau Pulse das von Ihnen verfolgte Feld aggregieren soll.
    
    Wenn Sie eine komplexere Aggregation benötigen, lesen Sie [Erstellen einer erweiterten Definition](#advanced).
3. Wählen Sie für die Zeitlichkeit die Option Im zeitlichen Verlauf oder Letzter Zeitpunkt aus.
    
    Mit der Einstellung „Zeitlichkeit“ wird festgelegt, ob es sich beim Metrikwert und beim Wert der Punkte in einem Metrikdiagramm um einen über den Zeitraum erfassten kumulativen Wert oder einen punktuellen Wert am letzten Datum handelt.Beispielsweise würde eine Metrik mit einem Zeitraum von einem Monat bis heute und der Zeitlichkeit „Im zeitlichen Verlauf“ am 15. Tag des Monats einen kumulativen Wert für die Tage 1–15 anzeigen.Dieselbe Metrik mit einer punktuellen Zeitlichkeit würde einen Wert anzeigen, der die aktuellen Daten am 15. Tag erfasst.
    
    Diese Einstellung wirkt sich auch auf die Optionen aus, die für die Einstellung „Bisherige Sparkline-Werte anzeigen als“ verfügbar sind.Metriken mit einer punktuellen Zeitlichkeit werden immer durch ein nicht kumulatives Diagramm dargestellt.Außerdem bezieht sich bei einer punktuellen Zeitlichkeit jeder Punkt auf dem Metrikdiagramm auf das späteste Datum im Zeitraum, den dieser Punkt abdeckt.Wenn beispielsweise in einem Diagramm jeder Punkt die Daten einer ganzen Woche repräsentiert, bezieht sich der Wert auf das letzte Datum jeder Woche.
4. Wählen Sie für Bisherige Sparkline-Werte anzeigen als aus, ob die Punkte im Metrikdiagramm als laufende Summe oder als nicht kumulierte Werte angezeigt werden sollen.
    
    Diese Einstellung gilt für die Sparkline, das Übersichtsliniendiagramm und anwendbare Erkenntnisse.Der oben in der Metrik angezeigte aktuelle Wert ist immer eine laufende Summe für den von Ihnen verfolgten Zeitraum.
5. Wählen Sie (optional) Werte für die Definitionsfilter aus, um die Metrikdaten einzuschränken.
    
    Definitionsfilter wirken sich auf die Daten für alle auf der Definition basierenden Metriken aus und können vom Betrachter nicht angepasst werden.Als Definitionsfilter hinzugefügte Felder ändern die Bedeutung der Definition.Beispielsweise könnte ein Definitionsfilter zurückgegebene Bestellungen ausschließen, um den Nettoumsatz zu definieren.Wenn Sie lediglich ein Feld zum Segmentieren der Daten verwenden möchten, fügen Sie einen anpassbaren Metrikfilter hinzu, der im Abschnitt „Optionen“ verfügbar ist.Weitere Informationen finden Sie unter [Definieren von metrischen Optionen](#options).
6. Wählen Sie für die Zeitdimension das Feld aus, um die Zeitreihe zu definieren.Im März 2025 wurden die erweiterten Zeiteinstellungen in den Schritt „Zeit“ verschoben.Informationen zum Konfigurieren dieser Optionen finden Sie unter [Konfigurieren der Zeiteinstellungen](#time-settings).

#### So funktionieren Finanzkalender mit Kennzahlen

Wenn Ihre Zeitdimension für die Verwendung eines Finanzkalenders konfiguriert ist, verwendet Tableau Pulse diesen Kalender.Die auf einer Definition mit einem Finanzkalender basierenden Metriken zeigen Geschäftsjahre und Finanzquartale in Diagrammen und Erkenntnissen an.Wenn Sie eine Definition erstellen, wird der Beginnmonat des Geschäftsjahres unter dem Zeitdimensionsfeld aufgeführt, sofern eines festgelegt ist.Sie können den Finanzkalender in Tableau Pulse nicht anpassen.Um ihn zu ändern, bearbeiten Sie die von der Definition verwendete Datenquelle.Weitere Informationen finden Sie unter [Fiskale Datumsangaben](https://help.tableau.com/current/pro/desktop/de-de/dates_fiscal.htm).

#### Erstellen einer erweiterten Definition

Wenn Sie die Flexibilität bevorzugen, in der herkömmlichen Visualisierungserstellungsumgebung von Tableau zu arbeiten, oder wenn Sie berechnete Felder erstellen müssen, verwenden Sie den erweiterten Analyseeditor.Die Verwendung des erweiterten Analyseeditors ist optional.

1. Wählen Sie im Definitionsbereich Erstellen einer erweiterten Definition aus.
2. Fügen Sie Felder zu den Kennzahl-, Zeitdimensions- und Filtercontainern hinzu.
    
    Nur die Felder, einschließlich der berechneten Felder, die Sie diesen Containern hinzufügen, werden vom Editor gespeichert.Im erweiterten Editor vorgenommene Änderungen der Zahlenformatierung, Granularitätsanpassungen oder Tabellenberechnungen werden nicht übernommen.Verwenden Sie stattdessen die Definitionseinstellungen, um eine [minimale Zeitgranularität](#minimum-time) festzulegen oder [das Zahlenformat zu ändern](#number-format).
3. Wählen Sie Übernehmen aus.
    
    Die Felder, die Sie im Editor hinzugefügt haben, ersetzen die entsprechenden Felder im Definitionsbereich.Um diese Felder zu bearbeiten, öffnen Sie den Editor erneut.Sie können die im erweiterten Analyseeditor konfigurierten Felder im Definitionsbereich nicht bearbeiten.

### Definieren von metrischen Optionen

1. Fügen Sie für Einstellbare metrische Filter, mindestens eine Option hinzu.
    
    Diese Filteroptionen werden für Metriken angezeigt und ermöglichen es Benutzern, die Daten entsprechend ihren Anforderungen einzuschränken.Durch Filtern werden zusätzliche Metriken aus einer Definition erstellt.Die ersten 20 Felder, die Sie als anpassbare Metrikfilter hinzufügen, bestimmen auch die Dimensionen, die zum Generieren von Erkenntnissen in die Daten verwendet werden.Wenn Sie mehr als 20 Felder hinzufügen, werden diese Optionen zwar immer noch als Filter angezeigt, sie werden jedoch nicht verwendet, um Erkenntnisse zu generieren und sind auch nicht als Aufschlüsselungsoptionen verfügbar.
2. Für das Zahlenformat können Sie benutzerdefinierte Einheiten angeben, die für den Wert angezeigt werden sollen, oder Sie können festlegen, dass der Wert als Währung oder als Prozentsatz angezeigt wird.
3. Wählen Sie für Dezimalstellen die Anzahl der Dezimalstellen aus, die für metrische Werte angezeigt werden sollen.Standardmäßig bestimmt Tableau Pulse die Anzahl der anzuzeigenden Dezimalstellen automatisch.Je größer die Zahlen werden, desto weniger Dezimalstellen zeigt Tableau Pulse an.

## Konfigurieren der Zeiteinstellungen

Die Zeiteinstellungen sind optional. Mit diesen können Sie die Zeitreihen und Vergleiche für Metriken so anpassen, dass sie zu Ihren Daten passen.

### Festlegen eines Datumsversatzes

Ein Datumsversatz ändert den Endpunkt in der Zeitreihe einer Metrik von „Heute“ auf eine festgelegte Anzahl von Tagen in der Vergangenheit.Ein Versatz ist hilfreich, wenn die Daten in der Datenquelle einer Metrik mit einer Verzögerung aktualisiert werden.Andernfalls, wenn es für den Endpunkt der Zeitreihe keine Daten gibt, zeigt eine Metrik einen Null-Wert an.

Es gibt zwei Typen von Versatz – fixiert und dynamisch.Ein fixierter Versatz verschiebt das Ende der Zeitreihe um eine angegebene Anzahl von Tagen.Eine Metrik mit einem fixierten Versatz von 2 Tagen zeigt anstelle von „Heute“ den Zeitraum „Vor 2 Tagen“ an.

Bei einem dynamischen Datumsversatz wird die Anzeige automatisch so angepasst, dass anstelle von „Heute“ das letzte Datum angezeigt wird, zu dem es Daten gibt.Wenn also die Datenquelle mehrere Tage lang nicht aktualisiert wird, steigt der Versatz kontinuierlich an, sodass das letzte Datum angezeigt wird, zu dem Daten vorliegen.

1. Wählen Sie für den Datumsversatz Fixiert oder Dynamisch aus.
2. Geben Sie für einen fixierten Versatz die Anzahl der Tage ein, um die die Zeitreihe verschoben werden soll.

#### Schreiben von berechneten Feldern, die mit einem dynamischen Versatz funktionieren

Wenn die Kennzahl für eine Metrikdefinition eine Berechnung verwendet, um mehrere Felder zu aggregieren, führt jedes dieser Felder mit einem NULL-Wert für ein Datum dazu, dass der aggregierte Wert für dieses Datum Null ist.Ein dynamischer Versatz überspringt Datumsangaben mit einem NULL-Wert, um das aktuellste Datum zu finden, zu dem Daten vorliegen

Um sicherzustellen, dass Tableau Pulse keine Datumsangaben überspringt, zu denen Daten vorliegen, verwenden Sie in der Berechnung eine IF-Anweisung, um alle Datumsangaben zu identifizieren, die mindestens ein Feld enthalten, das nicht Null ist, und wenden Sie dann die ZN-Funktion („Zero if Null“, d.h. Null, wenn NULL) an.Die ZN-Funktion wandelt die NULL-Werte in Nullen um, sodass sie mit den anderen Feldern aggregiert werden können, die Daten enthalten, und für den dynamischen Versatz ist das Datum dann ein Datum, zu dem Daten vorliegen.Weitere Informationen zu diesen Funktionen finden Sie unter [Zahlenfunktionen (ZN)](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_number.htm#zn) und [Logische Funktionen (IF)](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_logical.htm#if).

### Festlegen der Mindestgranularität

Die Mindestgranularität steuert, welche Zeitoptionen verfügbar sind, wenn Benutzer Metriken filtern.Auf diese Weise können Benutzer keine Optionen auswählen, für die keine Daten vorliegen.

1. Wählen Sie für die Minimale Zeitgranularität eine größere Granularität, wenn kleinere Einheiten wie Tag oder Woche basierend auf Ihren Daten keinen Sinn ergeben.

### Anpassen des Vergleichs

1. Wählen Sie für Zeitvergleich > primär die Option „Vorheriger Zeitraum zum Vergleich mit dem vorherigen Tag, der vorherigen Woche, dem vorherigen Monat, dem vorherigen Quartal oder Jahr“ aus, oder wählen Sie „Vorheriges Jahr zum Vergleich mit dem gleichen Zeitraum vor einem Jahr“ aus.Der primäre Zeitvergleich wird in Zusammenfassungen und Erkenntnissen sowie auf der Metrik-Übersichtskarte angezeigt.
2. Wählen Sie für Zeitvergleich > sekundär die Option „Keine“ aus, wenn Sie nicht möchten, dass die Metriken einen sekundären Vergleich anzeigen.Der sekundäre Vergleich wird zusätzlich zum primären auf der Seite „Erkundung der Erkenntnisse“ einer Metrik angezeigt.

#### Festlegen eines benutzerdefinierten Tagesvergleichs

Mit einem benutzerdefinierten Tagesvergleich können Sie den Standardvergleich für Metriken mit dem Zeitraum „Heute“ oder „Gestern“ überschreiben.Für einen benutzerdefinierten Vergleich sind zwei Felder in Ihrer Datenquelle erforderlich: der benutzerdefinierte Tagesvergleich und das Referenzdatum.Das Referenzdatum legt fest, für welche Daten ein benutzerdefinierter Vergleich angezeigt wird, und der benutzerdefinierte Tagesvergleich liefert die alternativen Daten.Die Felder für das Referenzdatum und den benutzerdefinierten Tagesvergleich müssen zur gleichen Tabelle in der Datenquelle gehören.

Verwenden Sie diese Einstellung, um Ereignisse zu vergleichen, die nicht jedes Jahr auf ein einheitliches Datum fallen.Sie können so beispielsweise den diesjährigen Black Friday mit dem Black Friday vor einem Jahr vergleichen.Ohne benutzerdefinierten Vergleich zeigt eine Metrik, die Daten für den 28. November 2025 anzeigt, einen Vorjahresvergleich bis zum 28. November 2024.Mit einem benutzerdefinierten Vergleich können Sie einen täglichen Vergleich vom 29. November 2024 für das Referenzdatum 28. November 2025 angeben.Auf diese Weise vergleicht Tableau Pulse die Verkaufsdaten für dasselbe Ereignis.

1. Wählen Sie für Benutzerdefinierter Tagesvergleich ein Datumsfeld aus.Dieses Feld enthält die Alternativtermine für den Tagesvergleich.
2. Wählen Sie für Referenzdatum ein Datumsfeld aus.Dieses Feld bestimmt, welche Datumsangaben für einen benutzerdefinierten Vergleich angezeigt werden.Sie können die Zeitdimension aus der Hauptdefinition wiederverwenden, solange sie zur gleichen Datentabelle wie der benutzerdefinierte Tagesvergleich gehört.

### Einrichten eines benutzerdefinierten Kalenders

Der Kalender muss in Ihrer Datenquelle definiert sein, und alle Kalenderfelder müssen aus derselben Tabelle stammen.Weitere Informationen finden Sie unter [Datenquellenanforderungen für Metrikdefinitionen](#ds-requirement-calendar).

1. Wählen Sie unter „Kalender“ die Option Kalender festlegen aus.
2. Wählen Sie die Felder in Ihrer Datenquelle aus, die den benutzerdefinierten Kalender definieren.

- Tag des Jahres (Datentyp: Zahl)
- Woche des Jahres (Datentyp: Zahl)
- Monat des Jahres (Datentyp: Zahl)
- Monatsname (Datentyp: Zeichenfolge)
- Quartal (Datentyp: Zahl)
- Jahr (Datentyp: Zahl)
- Referenzdatum (Datentyp: Datum)

4. Wählen Sie Übernehmen aus.

## Konfigurieren von Datenquellenzielen und -Schwellenwerten

Das Konfigurieren eines Datenquellenziels oder eines Schwellenwerts ist optional.Informationen zum Strukturieren Ihrer Datenquelle für Ziele und Schwellenwerte finden Sie unter [Datenquellenanforderungen für Metrikdefinitionen](#ds-requirement-goals).

Ein Datenquellenziel bzw. ein Schwellenwert verwendet ein Feld aus Ihrer Datenquelle, um dynamische Ziel- oder Schwellenwerte für Metriken anzuzeigen.Für Ziele zeigt Tableau Pulse den Fortschritt einer Metrik zum Zielwert an.Wenn die Erkenntnis „Fortschritt zum Ziel“ aktiviert ist, sehen Sie auch, ob die Metrik das Ziel bis zum Ende des Zeitraums voraussichtlich erreichen wird.Für Schwellenwerte zeigt Tableau Pulse an, wie weit die Metrik vom Schwellenwert entfernt ist.

Datenquellenziele oder -Schwellenwerte werden basierend auf einer Definition in allen Metriken angezeigt.Der Ziel- oder Schwellenwert wird durch die auf eine Metrik angewendeten Filter gefiltert, wenn Daten für diese Detailebene vorhanden sind.Wenn für bestimmte Werte oder Dimensionen keine Daten vorhanden sind, zeigt Tableau Pulse den Ziel- oder Schwellenwert für eine höhere Detailgenauigkeit an, für die Daten vorhanden sind.Dieser übergeordnete Ziel- oder Schwellenwert ist für die gefilterte Metrik möglicherweise nicht relevant. Stellen Sie daher sicher, dass Ihre Datenquelle über Daten mit der entsprechenden Granularität verfügt.

1. Wählen Sie im Ziel- und Schwellenwert-Schritt den Typ aus.Sie können entweder ein Ziel oder einen Schwellenwert konfigurieren, aber nicht beides.
2. Wählen Sie für Kennzahl das Feld in Ihrer Datenquelle aus, das für den Ziel- oder Schwellenwert verwendet werden soll.
3. Datenquellenziele und -Schwellenwerte erben die Definitionsfilter aus der Kerndefinition, sofern diese Filter nicht im erweiterten Editor festgelegt wurden.Wenn die Definitionsfilter nicht vererbt wurden, fügen Sie relevante Filter hinzu.
4. Wählen Sie unter Aggregation aus, wie die Daten für Zeiträume aggregiert werden sollen, die größer als die Zielgranularität sind.
5. Wählen Sie als Zeitdimension das Feld aus, das für die Zeitreihe verwendet werden soll.
6. Wählen Sie für Mindestgranularität die Detailgenauigkeit aus, mit der jede Zeile der Kennzahl dargestellt wird.Für Metriken mit Zeiträumen, die kleiner sind als die Granularität, wird kein Ziel und auch keinen Schwellenwert angezeigt.
7. Wenn Sie einen Schwellenwert festlegen, wählen Sie für den ungünstigen Bereich aus, ob ein Über- oder Unterschreiten des Schwellenwerts ungünstig ist.Der ungünstige Bereich wird im Metrikdiagramm rot schattiert.Wenn der aggregierte Metrikwert in diesen Bereich gelangt, erhalten Follower eine Benachrichtigung.Weitere Informationen finden Sie unter [Erhalten von Tableau Pulse-Benachrichtigungen](https://help.tableau.com/current/online/de-de/pulse_alerts.htm).
8. Um die Beschriftung für das Ziel oder den Schwellenwert zu ändern, geben Sie unter Benutzerdefinierte Ziel-Beschriftung einen Namen ein.Diese benutzerdefinierte Beschriftung wird auf der Zielfortschrittsanzeige, im Diagramm und in den Erkenntnissen angezeigt.

### Erweiterte Ziele und Schwellenwerte

Um ein Datenquellenziel oder einen Datenquellen-Schwellenwert zu konfigurieren, der berechnete Felder verwendet, erstellen Sie ein erweitertes Ziel bzw. einen erweiterten Schwellenwert.Im Editor für die erweiterte Analyse können Sie die übliche Tableau-Visualisierungsumgebung verwenden, um Berechnungen zu erstellen und Ihr Ziel oder Ihren Schwellenwert zu definieren.

Mit dem erweiterten Editor können Sie Berechnungen unter Verwendung von Feldern aus Ihrer Datenquelle erstellen oder Berechnungen erstellen, die statische numerische Werte für Ziele oder Schwellenwerte definieren.Diese statischen Werte werden entsprechend der jeweiligen Definition in allen Metriken angezeigt.Wenn Sie statische Werte definieren, können Sie logische Funktionen verwenden, um festzulegen, wie diese Werte verschiedenen Bedingungen zugeordnet werden.Verwenden Sie beispielsweise if-Anweisungen, um die Ziele oder Schwellenwerte zu definieren, die für bestimmte Filterwerte angezeigt werden sollen.Weitere Informationen zum Erstellen logischer Berechnungen finden Sie unter [Logische Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_logical.htm).

### Manuelle Ziel- und Schwellenwertüberschreibungen

Ein manuelles Ziel bzw. ein manueller Schwellenwert ist eine einzelne Zahl, die jeder Benutzer mit der entsprechenden Berechtigung für einzelne Metriken festlegen kann.Wenn jemand für eine Metrik ein manuelles Ziel bzw. einen manuellen Schwellenwert festlegt, überschreibt dieser Wert das Ziel bzw. den Schwellenwert der Datenquelle.Wenn die manuelle Überschreibung entfernt wird, werden wieder das Ziel bzw. der Schwellenwert Datenquelle angezeigt.Weitere Informationen zu manuellen Zielen und Schwellenwerten finden Sie unter [Festlegen von manuellen Zielen und Schwellenwerten mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_goals.htm).

## Konfigurieren von Erkenntnissen

Auf der Registerkarte Erkenntnisse sind die Felder unter Erkenntnisdimensionen dieselben Felder, die Sie als einstellbare Metrikfilter hinzugefügt haben.Tableau Pulse verwendet diese Dimensionen bei der Überwachung Ihrer Daten, um relevante Erkenntnisse zu gewinnen, wie in der Vorschau der Erkenntnisse gezeigt wird.

### Hinzufügen von Dimensionslinks

Eine Metrikseite zeigt ein Aufschlüsselungsdiagramm für jede Erkenntnisdimension an.Die von Ihnen hinzugefügten Dimensionslinks werden in diesem Aufschlüsselungsdiagramm sowie in den Balkendiagrammen für Metrikerkenntnisse angezeigt.Viewer können Dimensionslinks erkunden, indem sie auf die Balken im Diagramm klicken.

1. Klicken Sie unter Dimensionslinks auf Link hinzufügen.
2. Wählen Sie als Dimension die Dimension aus, der der Link hinzugefügt werden soll.Sie können nur Dimensionen auswählen, die Sie im Schritt „Hauptdefinition“ als anpassbare Metrikfilter hinzugefügt haben.Dies liegt daran, dass die anpassbaren Metrikfilter die Erkenntnisdimensionen für Metriken bestimmen.
3. Geben Sie bei Text die Beschriftung ein, die in dem Diagramm für diesen Link angezeigt werden soll.Dieser Text ist für alle Dimensionselemente gleich. Wählen Sie daher eine Beschriftung, die für jedes Element sinnvoll ist.
4. Geben Sie für den Link eine URL ein, die mit `https://` beginnt.Sie können bis zu drei Dimensionen als Variablen in diese URL einfügen, um den Link dynamisch zu machen.
5. Wählen Sie Übernehmen aus, um den Link hinzuzufügen.Sie können bis zu 20 Dimensionslinks hinzufügen.

### Festlegen des Sentiments

1. Wählen Sie für Wenn der Wert steigt, ist dies aus, ob die Änderung neutral, günstig oder ungünstig ist.Diese Option steuert die Farbe für den Änderungswert: Blau für neutral, Grün für günstig und Rot für ungünstig.Es wirkt sich auch auf die Sprache aus, die in Erkenntnissen verwendet wird, die sich auf die Änderung beziehen.

### Ein- oder Ausschalten von Erkenntnistypen

Sie können auswählen, welche Erkenntnisse für Metriken angezeigt werden sollen, indem Sie diese ein- oder ausschalten.Eine Übersicht über Erkenntnistypen und die Plattform der Erkenntnisse finden Sie unter [Die Erkenntnisse-Plattform und Erkenntnistypen in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_insights_platform_insight_types.htm).

1. Wählen Sie unter „Erkenntnistypen“ die Option Einschalten oder wählen Sie das Menü ... und dann die Option Ausschalten, um die angezeigten Erkenntnistypen anzupassen.Bewegen Sie den Mauszeiger über das Infosymbol, um eine Beschreibung jedes Typs anzuzeigen.

#### Korrelierte Metriken

Wenn diese Erkenntnis aktiviert ist, müssen Sie bis zu fünf Metrikdefinitionen auswählen, die für Korrelation mit der Metrik, die Sie definieren, beachtet werden können.Die Erkenntnis „Korrelierte Metriken“ wird nur für eine Metrik angezeigt, die als Korrelationskandidat festgelegt ist, wenn der Korrelationskoeffizient zwischen zwei Metriken 0,7 oder größer ist.Darüber hinaus muss die Korrelation in dem Zeitraum liegen, den die Metrik abdeckt oder auf den Sie sich im Falle von Tableau Agent in Pulse beziehen.

1. Wählen Sie Kandidaten hinzufügen aus.
2. Wählen Sie im Dialogfeld Korrelationskandidaten verwalten Metrikdefinitionen aus, die Tableau Pulse auf Korrelationen überwachen soll.Versuchen Sie, interessante Metrikdefinitionen auszuwählen, für die noch kein offensichtlicher kausaler Zusammenhang besteht.
3. Klicken Sie zum Abschluss auf Anwenden.

#### Ausreißer auf Datensatzebene

Wenn diese Erkenntnis aktiviert wird, ist eine zusätzliche Konfiguration erforderlich.

1. Für die Datensatzkennung, wählen Sie ein Feld in Ihren Daten aus, das für jeden Datensatz einen eindeutigen Wert hat, z. B. die Bestellnummer.
2. Für die Datensatz-ID-Name (Optional) Wählen Sie in Ihren Daten ein Feld aus, dessen Name der Datensatzkennung entspricht, z. B. „Bestellname“.
3. Für Singular Und Plural (optional) Fügen Sie Namen für die Datensätze hinzu, wie sie im Insights-Text erscheinen sollen, z. B. „Bestellung“ und „Bestellungen“.

## Konfigurieren der Governance

Die Governance-Einstellungen für eine Metrikdefinition sind optional.

### Zertifizieren der Definition

Metriken, die auf zertifizierten Definitionen basieren, werden mit einem Badge angezeigt, das ihren Status als vertrauenswürdig und empfohlen angibt.Zertifizieren Sie eine Metrik, um anderen zu zeigen, dass sie sich bei ihren Geschäftsentscheidungen auf diese Daten verlassen können.

1. Aktivieren Sie unter „Billigung“ den Umschalter Zertifizierte Definition.

Um eine Metrikdefinition zu zertifizieren, müssen Sie für die Datenquelle, mit der die Definition verbunden ist, über die Berechtigung „Metrikdefinitionen erstellen“ verfügen.Die Zertifizierung einer Metrikdefinition ist eine von der Zertifizierung einer Datenquelle getrennte Maßnahme, und die Datenquellenzertifizierung wird in den Metriken nicht angezeigt.Informationen zu zertifizierten Datenquellen finden Sie unter [Verwenden einer Zertifizierung, um Benutzern das Auffinden von vertrauenswürdigen Daten zu erleichtern](https://help.tableau.com/current/online/de-de/datasource_certified.htm).

### Einschränken der Bearbeitungsmöglichkeit von Definitionen und manuellen Zielen und Schwellenwerten

Standardmäßig kann jeder Benutzer mit der entsprechenden Site-spezifischen Rolle eine Metrikdefinition bearbeiten oder löschen.Alle Benutzer können manuelle Ziele oder Schwellenwerte für die auf dieser Definition basierenden Metriken festlegen, bearbeiten oder löschen.Sie können diese Aktionen auf bestimmte Benutzer und Gruppen beschränken.Tableau-Administratoren haben immer die Berechtigung zum Bearbeiten, da sie aufgrund ihrer Site-spezifischen Rolle Zugriff haben.

Benutzer mit der Site-spezifischen Rolle „Creator“, „Site-Admin Explorer“ oder „Explorer (kann veröffentlichen)“ können Metrikdefinitionen bearbeiten.Wenn Sie einem Benutzer mit der Rolle „Viewer“ Zugriff zum Bearbeiten einer Definition gewähren, kann dieser die Definition nicht bearbeiten, da die Site-spezifische Rolle dies nicht zulässt.Die Möglichkeit, manuelle Ziele und Schwellenwerte zu bearbeiten, ist nicht auf die Site-Rolle beschränkt.

1. Wählen Sie unter „Definition bearbeiten“ oder „Manuelle Ziele und Schwellenwerte bearbeiten“ die Option Alle können bearbeiten aus.
2. Wählen Sie den Umschalter Bearbeitung einschränken aus.
3. Geben Sie die Benutzer und Gruppen ein, die als Redakteure hinzugefügt werden sollen.
4. Wählen Sie Hinzufügen aus.
5. Schließen Sie das Dialogfeld „Editoren verwalten“.

### Speichern der Metrikdefinition

1. Stellen Sie sicher, dass die Vorschau der Metriken und Erkenntnisse wie erwartet aussieht, und wählen Sie dann Definition speichern aus.

Tableau Pulse erstellt die Definition zusammen mit der anfänglichen Metrik, die auf dieser Definition basiert und auf die keine anpassbaren Metrikfilter angewendet werden.Sie finden Ihre Definition auf der Tableau Pulse-Homepage auf der Registerkarte „Metriken durchsuchen“.

## Metriken erstellen

Nachdem Sie Ihre Definition erstellt haben, werden Sie zur ersten Metrik für diese Definition weitergeleitet.Diese Seite ist die Seite „Erkundung der Erkenntnisse“ für diese Metrik.Darin können Sie Erkenntnisse basierend auf den von Ihnen ausgewählten Dimensionen sehen und durch Anpassen von Filtern weitere Metriken erstellen.

1. Wählen Sie für eine Metrik für Ihre Definition Filter aus.Die Filterbeschriftungen werden interaktiv.
2. Wählen Sie die Schaltflächen aus, um die Zeit- und Filteroptionen zu ändern.
3. Wählen Sie die Schaltfläche mit dem Häkchen.Wenn noch keine Metrik mit dieser Filterkombination vorhanden ist, erstellt Tableau Pulse eine.

Informationen dazu, wie Zuschauer mit diesen Messwerten interagieren, finden Sie unter [Untersuchen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm).

### Warum ist das Diagramm für eine Metrik unvollständig?

Wenn Sie Metriken mit unterschiedlichen Zeiträumen erstellen, kann dies Probleme mit Ihren Daten aufdecken.Wenn für den Zeitraum, den das Diagramm abdeckt, Daten fehlen, erscheint der Metrikwert oder der erwartete Bereich möglicherweise unvollständig.

#### Der Metrikwert ist unvollständig oder fehlt

Wenn der Metrikwert unvollständig ist, kann dies auf ein Problem mit den Daten hinweisen oder eine normale Folge des Zeitraums sein, den das Diagramm abdeckt.Zu Beginn des Zeitraums für eine Metrik für den Zeitraum bis heute zeigt das Diagramm nur einen einzelnen Datenpunkt an.Wenn Sie stattdessen die Daten der letzten 7, 30 oder 90 Tage anzeigen möchten, filtern Sie, um ein gleitendes Zeitfenster anzuzeigen.Wenn für den aktuellen Zeitraum keine Daten vorhanden sind, wohl aber Daten für frühere Zeiträume, wird die Datenquelle, mit der die Metrik verbunden ist, möglicherweise mit einer Verzögerung aktualisiert.Sie können einen Datumsversatz festlegen, um diese Verzögerung zu berücksichtigen.

#### Der erwartete Bereich ist unvollständig

Der erwartete Bereich wird für Punkte im Diagramm angezeigt, die Daten enthalten.In nicht kumulierten Diagrammen fehlen sowohl der Metrikwert als auch der erwartete Bereich für Punkte ohne Daten.Wenn für Metriken mit laufender Summe Daten für mindestens zwei Punkte im Zeitraum vorliegen, zeigt das Diagramm eine kumulative Linie für den Metrikwert an, aber die Punkte ohne Daten haben keinen erwarteten Bereich.

Bei Metriken mit einem Zeitraum vom laufenden Quartalsdatum kann das Quartal in der Mitte einer Woche beginnen.Wenn die erste Woche eines Quartals eine Teilwoche ist, wird für diese Woche kein erwarteter Bereich angezeigt.

## Verwalten von Followern

Informationen zum Hinzufügen und Entfernen von Followern zu Metriken finden Sie unter [Verfolgen von Metriken und Verwalten von Followern in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_manage_followers.htm) (Verwalten von Followern für Tableau Pulse-Metriken).

## Bearbeiten einer Metrikdefinition

Wenn sich Ihre Datenquelle ändert und die darauf basierenden Metriken fehlerhaft sind, bearbeiten Sie die Metrikdefinition, um diese Änderungen zu berücksichtigen.Alle Änderungen, die Sie an der Definition vornehmen, wirken sich auf alle darauf basierenden Metriken aus.

1. Öffnen Sie eine Metrik für die Definition, die Sie bearbeiten möchten.
2. Wählen Sie das Menü „Aktionen“ und dann Definition bearbeiten aus.
    
    ![Schaltfläche „Definition bearbeiten“.](/tableau/current/de-de/online/de-de/Img/pulse_edit_definition.png)

### Auswirkungen des Bearbeitens einer Definition auf Metriken und Ziele

Wenn Sie eine Definition bearbeiten, können Ihre Änderungen Auswirkungen auf die auf der Definition basierenden Metriken und die auf diesen Metriken basierenden Ziele haben.

<table class="table--plain"><tbody><tr><th>Geändertes Feld</th><th>Betroffene Funktion</th><th>Auswirkung</th></tr><tr><td>Definitionsfilter, anpassbare metrische Filter</td><td>Metriken</td><td>Wenn Sie einen einstellbaren Metrikfilter entfernen oder einen Definitionsfilter hinzufügen, der einen in einem metrischen Filter verwendeten Wert ausschließt, werden Metriken, die diesen Filter verwenden, nicht gelöscht.Vorhandene Follower einer betroffenen Metrik haben die Möglichkeit, den Filter anzupassen und weitere Follower hinzuzufügen.Benutzer, die noch keine Follower sind, können dieser Metrik jedoch nicht selbst folgen.<p>Um sicherzustellen, dass Benutzern keine Messwerte mehr angezeigt werden, die auf entfernten Filtern basieren, entfernen Sie die Follower aus diesen Messwerten.Wenn Sie alternativ alle Metriken für eine Definition loswerden möchten, können Sie die Definition auch löschen.</p></td></tr></tbody></table>

## Klonen einer Metrikdefinition

Wenn Sie mehrere ähnliche Metrikdefinitionen erstellen müssen, klonen Sie eine vorhandene Definition.Beim Klonen einer Metrikdefinition wird die gesamte Konfiguration aus der ursprünglichen Definition mit Ausnahme des Governance-Schritts kopiert.Da in Tableau Pulse nicht zwei identische Metrikdefinitionen vorhanden sein dürfen, müssen Sie die geklonte Definition anpassen, bevor Sie sie speichern.

1. Wählen Sie auf der Definitionsseite einer Metrik die Option Definition klonen aus.Sie können „Definition klonen“ auch im Aktionsmenü (...) auf der Seite „Untersuchung der Erkenntnisse“ einer Metrik auswählen.
2. Ändern Sie im Schritt „Hauptdefinition“ für die geklonte Definition mindestens einen der Filter für Kennzahl, Aggregation, Zeitdimension oder anpassbare Metrik.
3. Überprüfen Sie die anderen Schritte, und nehmen Sie bei Bedarf Anpassungen vor.
4. Wählen Sie Speichern aus.Eine geklonte Definition bleibt erst dann erhalten, wenn Sie sie speichern.

## Löschen einer Metrikdefinition

Durch das Löschen einer Metrikdefinition werden auch alle darauf basierenden Metriken gelöscht.

1. Wählen Sie auf der Startseite von Tableau Pulse die Registerkarte Metriken durchsuchen aus.
2. Wählen Sie in der Metrikdefinition, die Sie löschen möchten, die Aktionen aus dem Menü (...) und wählen Sie dann Löschen aus.

## Hinzufügen von Metriken zu Dashboards und Erstellen von Metriken aus Dashboards

Informationen zum Dashboard-Objekt „Pulse-Metrik“ und Empfehlungen zu Metriken, die auf Dashboard-Daten basieren, finden Sie unter [Arbeiten mit Tableau Pulse-Metriken und -Dashboards](https://help.tableau.com/current/online/de-de/pulse_dashboard.htm).

## Metriken einbetten

Sie können die Einbettungs-API verwenden, um Tableau Pulse-Metriken in Webseiten einzubetten.Weitere Informationen erhalten Sie unter [Einbetten von Tableau Pulse](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_pulse.html).