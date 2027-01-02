---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53a93e528fe1c5ec924fe00a884d9b9930c6429aae61b0fa25c6cd62a37a11fb
title: Informationen zu Quickinfos für Datenmodelle mit Multi-Fakten-Beziehungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/datasource_mfr_relatedness_messages.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/datasource_mfr_relatedness_messages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 698eac8fdefb476ec9563514c3814c7122ebb07af84983d54f43a33dc753607d
description: Interpret field relatedness tooltips in multi-fact relationship data models.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Informationen zu Quickinfos für Datenmodelle mit Multi-Fakten-Beziehungen

**Hinweis**: Bei Datenquellen mit einer einzigen Tabelle oder einer einzigen Basistabelle sind alle Tabellen verknüpft. Die Informationen auf dieser Seite beziehen sich auf Datenquellen mit mehreren Basistabellen.

## Zuordbarkeit auf Feldebene

Datenmodelle mit mehreren Basistabellen bieten große Flexibilität hinsichtlich der Art und Weise, wie die Tabellen miteinander in Beziehung (bzw. nicht in Beziehung) stehen können. Die Beziehung der _Tabellen_ ist eine Konstante, die auf dem Datenmodell basiert. Allerdings hängt die Zuordbarkeit von _Feldern_ in einer Visualisierung davon ab, was für Felder in dieser Visualisierung aktiv sind (d. h., welche Felder in den Arbeitsblattcontainern als Felder verwendet werden). Bei einer einzelnen Visualisierung wertet Tableau aktive Felder paarweise aus, um festzustellen, [wie sie miteinander in Beziehung stehen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm#fieldlevel).

Das Symbol „Nicht zugeordnet“ ![Nicht zugeordnet (Symbol)](/tableau/current/de-de/public/desktop/de-de/Img/mfr_icon_unrelated.png) auf einem Feld bedeutet, dass es mit mindestens einem anderen Feld in der Visualisierung nicht verknüpft ist. Dieses Symbol kann in einem Feld („Pill“) in einem Container oder im Datenbereich angezeigt werden. (In manchen Fällen gibt es ein entsprechendes Symbol ![](/tableau/current/de-de/public/desktop/de-de/Img/MFR_icon_related.png "Zuordbarkeit (Symbol)").) Wenn Sie die Maus über das Symbol bewegen, wird eine Quickinfo mit weiteren Informationen geöffnet. Für unterschiedliche Arten von Feldzuordbarkeiten gibt es unterschiedliche Meldungen, darunter:

- Nicht verknüpfte Dimension-Dimension-Paare
- Nicht verknüpfte Dimension-Kennzahl-Paare
- Zusammenheftungsdimensionen
- Nicht verknüpfte Filter-Paare

> [!TIP]
> 
> **Tipp**: In Tableau fungieren aggregierte Dimensionen – z. B. ATTR(Dimension) oder MIN(Dimension) – als Kennzahlen.

Die Meldungen variieren außerdem leicht, je nachdem, ob das Feld in einem Container oder im Datenbereich verwendet wird.

- **In einem Container**: Die Quickinfo für Felder in Containern stellt Informationen dazu bereit, wie die Felder in der Visualisierung miteinander in Beziehung stehen und welche Auswirkungen dies auf die Berechnung der Ergebnisse durch Tableau hat.
- **Im Datenbereich**: Die Quickinfo für Felder im Datenbereich gibt Auskunft darüber, was geschehen _würde_, wenn dieses Feld zur Visualisierung hinzugefügt werden würde. Felder im Datenbereich können auch durch hellgrauen Text „abgedimmt“ werden, wenn sie keinem Feld in der Visualisierung zugeordnet sind.

Es gibt verschiedene Funktionen, mit denen der Kommentar des Feldes ergänzt werden kann, wie z. B. Tabellenberechnungen und vom Benutzer bereitgestellte Kommentare. Alle diese Informationen werden gemeinsam in einer QuickInfo angezeigt.

![](/tableau/current/de-de/public/desktop/de-de/Img/unified_tooltip.png "QuickInfo für ein Feld mit Informationen zu Beziehungen, Tabellenberechnungen und einem Benutzerkommentar")

### Berücksichtigen Sie Ihr Datenmodell

Wenn Sie ein Datenmodell verwenden, das Multi-Fakten-Beziehungen enthält, ist es hilfreich, das Modell regelmäßig zu konsultieren. Verwenden Sie die Option [Datenmodell anzeigen](https://help.tableau.com/current/pro/desktop/de-de/viewdatamodel.htm) (Arbeitsblatt Menü > Datenmodell anzeigen), um einen Dialog mit dem Datenmodell zu öffnen, auf das Sie verweisen können, während Sie sich auf einer Blattregisterkarte befinden.

Die Beispiele in diesem Abschnitt basieren auf einem Datenmodell mit zwei Basistabellen, „Classes“ (Klassen) und „Clubs“ (Kurse), und zwei gemeinsam verwendeten Tabelle „Students“ (Schüler) und „Rooms“ (Räume).

![Ein Datenmodell mit den zwei Basistabellen „Classes“ (Klassen) und „Clubs“ (Kurse) und der gemeinsamen Tabelle „Students“ (Schüler)](/tableau/current/de-de/public/desktop/de-de/Img/mfr_basic_4table_model.png)

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"></colgroup><tbody><tr><td><p><b>Classes</b></p></td><td><p><b>Clubs</b></p></td><td><p><b>Students</b></p></td><td><b>Zimmer</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_ex_viewdata_classes_r.png" alt="Anzeige von Daten für die Tabelle „Classes“ mit drei Feldern und ihren Werten"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_ex_viewdata_clubs_r.png" alt="Anzeige von Daten für die Tabelle „Clubs“ mit drei Feldern und ihren Werten"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_ex_viewdata_students_r.png" alt="Anzeige von Daten für die Tabelle „Students“ mit drei Feldern und ihren Werten"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_ex_viewdata_rooms_r.png" alt="Anzeige von Daten für die Tabelle „Zimmer“ mit drei Feldern und ihren Werten"></td></tr><tr><td><p>Felder:</p><ul><li><b>Class</b> (Klasse), eine Dimension mit den Werten „Grundlagen des Nestbaus“, „Lieder für Fortgeschrittene“, „Fliegen für Jungvögel“ und „Alarmrufe 101“</li><li><b>Room </b>(Zimmer), eine Dimension, über die eine Verknüpfung mit der Zimmer-Tabelle hergestellt wird</li><li><b>Student</b> (Schüler), eine Dimension, die für das Zuordnen zu der Schüler-Tabelle verwendet wird</li><li><b>Length</b> (Länge), eine Kennzahl</li></ul></td><td><p>Felder:</p><ul><li><b>Club</b> (Kurs), eine Dimension mit den Werten „Fotografie“, „Reisen“, „Jonglieren“, „Kunst“ und „Erste Hilfe“</li><li><b>Room </b>(Zimmer), eine Dimension, über die eine Verknüpfung mit der Zimmer-Tabelle hergestellt wird</li><li><b>Student</b> (Schüler), eine Dimension, die für das Zuordnen zu der Schüler-Tabelle verwendet wird</li><li><b>Dues</b> (Gebühren), eine Kennzahl</li></ul></td><td><p>Felder:</p><ul><li><b>Bus Rider</b> (Bus-Fahrgast), eine Dimension mit den Werten „Ja“ oder „Nein“</li><li><b>Student</b> (Schüler), eine Dimension mit den Werten „Fink“, „Kardinal“, „Spatz“, „Rotkehlchen“ und „Eichelhäher“. Wird für das Zuordnen zu der Basistabelle verwendet</li><li><b>Age</b> (Alter), eine Kennzahl</li></ul></td><td><p>Felder:</p><ul><li><b>Room</b> (Zimmer), eine Dimension mit den Werten Zeder, Erle, Ahorn, Tanne und Erdbeerbaum</li><li><b>Branches</b> (Filialen), eine Kennzahl</li></ul></td></tr></tbody></table>

## Nicht verknüpftes Dimension-Dimension-Paar

Nicht zugeordnete Dimensionen werden per Cross Join („über Kreuz“) verknüpft, was zu Kombinationen von Dimensionswerten kopfzeilenübergreifend hinweg führen kann, wobei diese Kombinationen nicht die tatsächlichen Datenkombinationen in den zugrunde liegenden Tabellen widerspiegeln.

Die Meldung für ein nicht zugeordnetes Dimension-Dimension-Paar lautet:

- **In einem Container**: Unabhängige Dimensionen zeigen alle möglichen Wertekombinationen. Nicht zugeordnet zu: _<Liste mit Dimensionen>_
- **Im Datenbereich**: Wenn verwendet, wird diese Dimension alle möglichen Kombinationen von Werten mit nicht zugeordneten Dimensionen anzeigen: _<Liste mit Dimensionen>_
- **Ausgegraut im Datenbereich**: Diese Dimension ist mit keiner Dimension in der Visualisierung verknüpft. Wenn sie verwendet wird, werden alle möglichen Wertekombinationen mit anderen, nicht verknüpften Dimensionen angezeigt.

Und für einen nicht zugeordneten Filter lautet die Meldung:

- **In der Visualisierung**: Dieses Feld wird von nicht zugeordneten Filtern nicht gefiltert: _<Filter>_
- **Im Datenbereich**: Wenn verwendet, wird dieses Feld von nicht zugeordneten Filtern ignoriert: _<Filter>_

Cross Joins können zu aufwändigen Vorgängen führen, die sich negativ auf die Leistung auswirken. Aus diesem Grund zeigt Tableau auch ein [Warndialogfeld „Fehlende Zuordnung“](https://help.tableau.com/current/public/desktop/de-de/datasource_mfr_multiple_base_tables.htm#Relatedn) an, wenn Sie der Visualisierung eine nicht zugeordnete Dimension hinzufügen.

## Zusammenheftungsdimensionen

Obwohl es analytisch relevante Gründe dafür gibt, nicht zugeordnete Dimensionen eigenständig zu visualisieren, besteht eine gängige Best Practice für Analysen mit mehreren Basistabellen darin, zusätzlich eine Zusammenheftungsdimension („Stitching-Dimension“) zu verwenden. Beim Vorhandensein einer Zusammenheftungsdimension werden die nicht zugeordneten Dimensionen nicht mehr über Kreuz (Cross Join), sondern stattdessen per äußerer Verknüpfung (Outer Join) miteinander verbunden Äußere Verknüpfungen können immer noch zu NULL-Werten führen, aber die Kopfzeilen der Dimensionselemente werden von jeder möglichen Kombination auf nur die Kombinationen reduziert, die für mindestens eine Seite der äußeren Verknüpfung relevant sind. Darüber hinaus besteht bei ihnen nicht die gleiche Gefahr für Leistungseinbußen wie bei Cross Joins. Wenn keine anderen Zuordnungsprobleme vorliegen, die zu einem Symbol vom Typ „Nicht zugeordnet“ führen würden, zeigt eine Zusammenheftungsdimension stattdessen ein Symbol vom Typ „Zugeordnet“ ![](/tableau/current/de-de/public/desktop/de-de/Img/MFR_icon_related.png "Zugeordnet (Symbol)") an.

Die Meldung für eine Zusammenheftungsdimension lautet:

- **In einem Container**: Diese Dimension heftet die folgenden Felder zusammen: _<Liste mit Feldern>_
- **Im Datenbereich**: Wenn verwendet, wird diese Dimension die folgenden Felder zusammenheften: _<Liste mit Feldern>_
- **Im Datenbereich ausgegraut**: _Trifft hier nicht zu, da ein Zusammenheften nur in einer Visualisierung erfolgt_.

Vergleich: Nicht zugeordnete Dimensionen und zusammengeheftete Dimensionen

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Nicht verknüpft: Kreuzverknüpfung</p></td><td><p>Zusammengeheftet: äußere Verknüpfung von Zwischenergebnissen aus inneren Verknüpfungen</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_tt_unrelateddims.png" alt="Eine Kreuzverknüpfung mit einer Zeile für jede Kombination aus Klasse und Kurs"><p><span class="caption">Eine Visualisierung, die eine Kreuzverknüpfung von Klasse und Kurs mit Zeilen für jede Kombination aus Liedern für Fortgeschrittene/Alarmrufe 101/Fliegen für Jungvögel/Grundlagen des Nestbaus mit Kunst/Erste Hilfe/Jonglieren/Fotografie zeigt. </span></p></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_tt_unrelateddimsstitched_252.png" alt="Eine äußere Verknüpfung der Ergebnisse von Schüler-Klasse und Schüler-Kurs"><p><span class="caption">Eine Visualisierung, die die Ergebnisse einer äußeren Verknüpfung der inneren Verknüpfung „Schüler-Klasse“ und der inneren Verknüpfung „Schüler-Kurs“ zeigt. Es sind nicht alle Klassen- und Kurskombinationen dargestellt, und es gibt Zeilen für Schüler und Kurse ohne einer Klasse.</span></p></td></tr></tbody></table>

## Nicht verknüpftes Dimension-Kennzahl-Paar

Informationen zur Berechnung von Kennzahlwerten und zur Bedeutung der Verwandtschaft von Dimensionen finden Sie unter [Eine Randbemerkung dazu, wie Kennzahlwerte berechnet werden](#computemeasures).

Die Meldung für die Kennzahl lautet:

- **In einem Container**: Diese Kennzahl kann nicht nach nicht zugeordneten Dimensionen aufgeschlüsselt werden: _<Liste mit Dimensionen>_.
- **Im Datenbereich**: Wenn verwendet, wird diese Kennzahl nicht nach nicht zugeordneten Dimensionen aufgeschlüsselt: _<Liste mit Dimensionen>_
- **Ausgegraut im Datenbereich**: Diese Kennzahl ist mit keinen Dimensionen in der Visualisierung verknüpft. Bei Verwendung wird sie nicht aufgeschlüsselt.

Die Meldung für die Dimension lautet:

- **In einem Container**: Diese Dimension kann nicht zugeordnete Kennzahlen nicht aufschlüsseln: _<Liste mit Kennzahlen>_
- **Im Datenbereich**: Wenn verwendet, wird diese Dimension nicht zugeordnete Kennzahlen nicht aufschlüsseln: _<Liste mit Kennzahlen>_
- **Ausgegraut im Datenbereich**: Diese Dimension ist mit keinen Kennzahlen in der Visualisierung verknüpft. Bei Verwendung werden die Kennzahlenwerte nicht aufgeschlüsselt.

Und für einen nicht zugeordneten Filter lautet die Meldung:

- **In der Visualisierung**: Dieses Feld wird von nicht zugeordneten Filtern nicht gefiltert: _<Filter>_
- **Im Datenbereich**: Wenn verwendet, wird dieses Feld von nicht zugeordneten Filtern ignoriert: _<Filter>_

Als Ergebnis wird in einer Visualisierung für alle Werte der nicht verknüpften Dimension ein wiederholter Wert für die Kennzahl angezeigt. Dieses Verhalten ähnelt dem, wenn ein LOD-Ausdruck verwendet wird, um die Aggregationsebene für eine Kennzahl auf einer anderen Detailebene als der nativen Granularität der Visualisierung festzulegen. Eine nicht verknüpfte Dimension wird grundsätzlich von der Berechnung des aggregierten Werts der Kennzahl AUSGESCHLOSSEN.

![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_measures_repeated.png "Eine Visualisierung, bei der der Wert für die Mitgliedsbeiträge an den Club gebunden ist und die Clubs für alle Klassen wiederholt werden")

## Noch nicht zugeordnet

Felder mit potenziellen Beziehungen heißen [noch nicht zugeordnet](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm#notyet) und werden in der Visualisierung als nicht zugeordnet ausgewertet. [Lösung](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm#resolve) Das Auflösen von noch nicht zugeordneten Feldern erfolgt anders als das Auflösen von wirklich nicht zugeordneten Feldern (die nur zusammengeheftet werden können). Daher wird im Tooltip angegeben, warum sie als nicht zugeordnet gelten.

Die Meldung für die Dimension hängt davon ab, ob sie noch nicht mit einer anderen Dimension, Kennzahl oder einem Filter verknüpft ist.

- Bei einem Dimensions-Dimensions-Paar lautet die Meldung für die Dimension: 
    - **In einem Container**: Unabhängige Dimensionen zeigen alle möglichen Wertekombinationen. Diese Dimension ist den folgenden Dimensionen noch nicht zugeordnet und wird daher als nicht zugeordnet behandelt: _<Liste mit Dimensionen>_
    - **Im Datenbereich**: Wenn verwendet, wird diese Dimension den folgenden Dimensionen noch nicht zugeordnet sein und daher als nicht zugeordnet zu behandelt: _<Liste mit Dimensionen>_
- Bei einem Dimensions-Kennzahl-Paar lautet die Meldung für die Dimension: 
    - **In einem Container**: Diese Dimension ist den folgenden Kennzahlen noch nicht zugeordnet und kann diese daher auch nicht aufschlüsseln: _<Liste mit Kennzahlen>_
    - **Im Datenbereich**: Wenn verwendet, wird diese Dimension den folgenden Kennzahlen noch nicht zugeordnet sein und diese daher auch nicht aufschlüsseln: _<Liste mit Kennzahlen>_
- Bei einem Dimensionsfilterpaar lautet die Meldung für die Dimension: 
    - **In einem Container**: Dieses Feld ist den folgenden Filtern noch nicht zugeordnet und wird daher von diesen ignoriert: _<Liste mit Filtern>_
    - **Im Datenbereich**: Wenn verwendet, ist dieses Feld den folgenden Filtern noch nicht zugeordnet und wird daher von nicht zugeordneten Filtern ignoriert werden: _<Liste mit Filtern>_

Die Meldung für die Kennzahl hängt davon ab, ob sie schon mit einer Dimension oder einem Filter verknüpft ist oder noch nicht.

- Bei einem Kennzahl-Dimensions-Paar lautet die Meldung für die Kennzahl: 
    - **In einem Container**: Diese Kennzahl ist den folgenden Dimensionen noch nicht zugeordnet und kann daher auch nicht nach diesen aufgeschlüsselt werden: _<Liste mit Dimensionen>_
    - **Im Datenbereich**: Wenn verwendet, wird diese Kennzahl den folgenden Dimensionen noch nicht zugeordnet sein und wird daher auch nicht nach ihnen aufgeschlüsselt: _<Liste mit Dimensionen>_
- Bei einem Kennzahl-Filter-Paar lautet die Meldung für die Kennzahl: 
    - **In einem Container**: Dieses Feld ist den folgenden Filtern noch nicht zugeordnet und wird daher von diesen ignoriert: _<Liste mit Filtern>_
    - **Im Datenbereich**: Wenn verwendet, ist dieses Feld den folgenden Filtern noch nicht zugeordnet und wird daher von nicht zugeordneten Filtern ignoriert werden: _<Liste mit Filtern>_

Informationen zur Berechnung von Kennzahlwerten und zur Bedeutung der Verwandtschaft von Dimensionen finden Sie unter [Eine Randbemerkung dazu, wie Kennzahlwerte berechnet werden](#computemeasures).

## Mehrdeutig verwandt

Felder mit mehr als einer aktiven möglichen Beziehung heißen [mehrdeutig verwandt](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm#ambiguously) und werden in der Visualisierung als nicht verwandt ausgewertet. [Lösung](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm#resolve) Die Auflösung mehrdeutig verknüpfter Felder erfolgt anders als die Auflösung wirklich nicht verknüpfter Felder (die nur zusammengeheftet werden können). Daher wird im Tooltip angegeben, warum sie als nicht verknüpft gelten.

Die Meldung für die Dimension lautet:

- **In einem Container**: Diese Dimension ist den folgenden Kennzahlen mehrdeutig zugeordnet und kann diese daher auch nicht aufschlüsseln: _<Liste mit Kennzahlen>_
- **Im Datenbereich**: Wenn verwendet, wird diese Dimension den folgenden Kennzahlen mehrdeutig zugeordnet sein und wird diese daher auch nicht aufschlüsseln: _<Liste mit Kennzahlen>_

Die Nachricht für die Kennzahl hängt davon ab, ob die Mehrdeutigkeit bei einer Dimension oder einem Filter besteht.

- Bei einem Kennzahl-Dimensions-Paar lautet die Meldung für die Kennzahl: 
    - **In einem Container**: Diese Kennzahl ist den folgenden Dimensionen mehrdeutig zugeordnet und kann daher auch nicht nach ihnen aufgeschlüsselt werden: _<Liste mit Dimensionen>_
    - **Im Datenbereich**: Wenn verwendet, wird diese Kennzahl den folgenden Dimensionen mehrdeutig zugeordnet sein und wird daher auch nicht nach ihnen aufgeschlüsselt: _<Liste mit Dimensionen>_
- Bei einem Kennzahl-Filter-Paar lautet die Meldung für die Kennzahl: 
    - **In einem Container**: Diese Kennzahl ist den folgenden Filtern mehrdeutig zugeordnet und wird daher von diesen ignoriert: _<Liste mit Filtern>_
    - **Im Datenbereich**:Wenn verwendet, wird diese Kennzahl den folgenden Filtern zugeordnet sein und daher von ihnen ignoriert werden: _<Liste mit Filtern>_

Informationen zur Berechnung von Kennzahlwerten und zur Bedeutung der Verwandtschaft von Dimensionen finden Sie unter [Eine Randbemerkung dazu, wie Kennzahlwerte berechnet werden](#computemeasures).

## Kennzahl aus einer gemeinsam genutzten Tabelle

Wenn eine Dimension aus einer gemeinsam genutzten Tabelle (wie „Studenten“) verwendet wird, heftet sie die Dimensionen aus ansonsten nicht zugeordneten Tabellen (wie „Klassen“ und „Clubs“) zusammen. Was aber, wenn Sie anstelle einer Dimension eine Kennzahl aus der Tabelle „Studenten“ verwenden? Kennzahlen können nicht zusammengeheftet werden.

![Ein Datenmodell mit den zwei Basistabellen „Classes“ (Klassen) und „Clubs“ (Kurse) und der gemeinsamen Tabelle „Students“ (Schüler)](/tableau/current/de-de/public/desktop/de-de/Img/mfr_basic_3table_model.png)

Wenn nicht zugeordnete Dimensionen gemeinsam visualisiert werden, kann die Kennzahl nicht gleichzeitig nach diesen Dimensionen aufgeschlüsselt werden. (Informationen zur Berechnung von Kennzahlwerten und zur Bedeutung der Verwandtschaft von Dimensionen finden Sie unter [Eine Randbemerkung dazu, wie Kennzahlwerte berechnet werden](#computemeasures).) In solch einem Fall behandeln wir die Kennzahl so, als wäre sie nicht der Kombination der Dimensionen zugeordnet, auch wenn sie jeder der Dimensionen einzeln zugeordnet wäre.

Um ein solches Problem der Mehrdeutigkeit zu beheben und zu verhindern, dass die Kennzahl auf die Tabelle bezogen wird, könnten die nicht zugeordneten Dimensionen zusammengeheftet oder eine oder mehrere Dimensionen entfernt werden, bis es einen klaren Beziehungspfad für das Aggregieren der Kennzahl gibt.

### Alle Dimensionen sind nie miteinander verwandt (d. h. sie stehen in keiner Beziehung zueinander)

Die Meldung für eine Kennzahl, die über nicht zugeordnete Dimensionen hinweg gemeinsam genutzt wird, lautet:

- **In einem Container**: Diese Kennzahl kann immer nur nach einer dieser Dimensionen auf einmal aufgeschlüsselt werden: _<Aufzählungsliste mit Dimensionen>_
- **Im Datenbereich**: Wenn verwendet, kann diese Kennzahl immer nur nach einer der folgenden Dimensionen auf einmal aufgeschlüsselt werden: _<Aufzählungsliste mit Dimensionen>_

Die Meldung für jede der Dimensionen lautet:

- **In einem Container**: Diese Dimension kann die Kennzahl _<Kennzahl>_ in Kombination mit den folgenden Dimensionen nicht aufschlüsseln: _<Aufzählungsliste mit Dimensionen>_
- **Im Datenbereich**: Wenn verwendet, kann diese Dimension die Kennzahl _<Kennzahl>_ in Kombination mit den folgenden Dimensionen nicht aufschlüsseln: _<Aufzählungsliste mit Dimensionen>_

### Einige Dimensionen stehen miteinander in Beziehung

Wenn einige der Dimensionen miteinander in Beziehung stehen, könnten die zusammen gehörenden Dimensionen die Kennzahl aufschlüsseln, auch ohne dass die nicht zugehörige Dimension vorhanden ist. Es ist nützlich zu wissen, ob eine der Dimensionen mit sich selbst in Beziehung steht. (Beispiel: Wenn eine Visualisierung mit den verwandten Dimensionen Dim1 und Dim2 und einer Dimension DimA erstellt wird, die mit beiden nichts zu tun hat, steht eine Kennzahl aus der gemeinsamen Tabelle mit allen drei Dimensionen gleichermaßen in keiner Beziehung. Dim1 und Dim2 stehen nicht im Konflikt miteinander, aber beide stehen im Konflikt mit DimA. Um das Problem durch Entfernen von Feldern zu lösen, können Sie entweder DimA oder sowohl Dim1 als auch Dim2 entfernen.)

In diesem Fall werden die Dimensionen in der Tooltip-Meldung in Gruppen aufgelistet.

Die Meldung für eine Kennzahl, die über Gruppen nicht zugeordneter Dimensionen hinweg gemeinsam genutzt wird, lautet:

- **In einem Container**: Diese Kennzahl kann immer nur nach einer der folgenden Gruppen von Dimensionen auf einmal aufgeschlüsselt werden: _<Aufzählungsliste mit Dimensionen>_
- **Im Datenbereich**: Wenn verwendet, kann diese Kennzahl immer nur nach einer der folgenden Gruppen von Dimensionen auf einmal aufgeschlüsselt werden: _<Aufzählungsliste mit Dimensionen>_

Die Meldung für jede der Dimensionen lautet:

- **In einem Container**: Diese Dimension kann die Kennzahl _<Kennzahl>_ in Kombination mit den folgenden Gruppen von Dimensionen nicht aufschlüsseln: _<Aufzählungsliste mit Dimensionen>_
- **Im Datenbereich**: Wenn verwendet, kann diese Dimension die Kennzahl _<Kennzahl>_ in Kombination mit den folgenden Gruppen von Dimensionen nicht aufschlüsseln: _<Aufzählungsliste mit Dimensionen>_

## Zugeordnete Kennzahl

Wenn eine Kennzahl einigen Dimensionen in der Visualisierung zugeordnet ist, anderen jedoch nicht, kann in der Quickinfo der Kennzahl eine weitere Meldung angezeigt werden, die erläutert, welchen Dimensionen sie zugeordnet ist. Dies kann helfen zu erklären, wie die Kennzahl aggregiert wird. Diese Meldung wird nur angezeigt, wenn die Kennzahl auch einer Dimension in der Visualisierung nicht zugeordnet ist. Andererseits ist es ein Standardverhalten, dass die Kennzahl auf der Detailebene der ihr zugeordneten Kennzahlen aggregiert wird.

Die Meldung für die Kennzahl lautet:

- **In einem Container**: Diese Kennzahl wird auf der Detailebene von zugeordneten Dimensionen aggregiert: _<Dimensionen in der Visualisierung, denen diese Kennzahl zugeordnet ist>_
- **Im Datenbereich**: Wenn verwendet, wird diese Kennzahl auf der Detailebene von zugeordneten Dimensionen aggregiert: _<Dimensionen in der Visualisierung, denen diese Kennzahl zugeordnet ist>_

Diese Meldung soll helfen, zu erkennen, welche Dimension oder Dimensionen bei der Berechnung des Kennzahlwerts berücksichtigt werden. Informationen zur Berechnung von Kennzahlwerten und zur Bedeutung der Verwandtschaft von Dimensionen finden Sie unter [Eine Randbemerkung dazu, wie Kennzahlwerte berechnet werden](#computemeasures).

## Filter

Beziehungen werden auch für Felder im Filter-Container im Vergleich zu Feldern ausgewertet, die in der Visualisierung anderweitig aktiv sind.

Ein Symbol und eine Quickinfo werden angezeigt, wenn ein Filter mit mindestens einem Feld in der Visualisierung nicht verknüpft ist. Sowohl das Filterfeld als auch das Feld in der Visualisierung weisen eine Quickinfo auf.

Die Meldung für einen Filter lautet: 

- **Nicht zugeordneter Filter**: Dieser Filter wird nicht auf nicht zugeordnete Felder angewendet: _<Felder>_
- **Mehrdeutiger Filter**: Dieser Filter ignoriert die folgenden Kennzahlen, da er in einer mehrdeutigen Beziehung zu ihnen steht: _<Liste mit Kennzahlen>_
- **Noch nicht zugeordneter Filter**: Dieser Filter ignoriert die folgenden Felder, da er ihnen noch nicht zugeordnet ist: _<Liste mit Feldern>_

Das Verhalten von Filtern hängt auch von ihrer Beziehung zu anderen Feldern in der Visualisierung ab. Ein Filter wirkt sich nicht auf die Werte von Feldern aus, mit denen er nicht verknüpft ist. Sofern der Filter nicht auf „Keine Werte“ eingestellt ist (alles wird ausgeschlossen oder nichts eingeschlossen), bleibt die Visualisierung für alle Felder, die nicht mit dem Filter verknüpft sind, unverändert. Wenn Sie jedoch alle Optionen im Filter deaktivieren, wird eine leere Visualisierung zurückgegeben.

![Eine Visualisierung mit einem nicht verknüpften Filter, die zeigt, dass das Deaktivieren von Optionen in der interaktiven Filtersteuerung keine Auswirkungen auf die Visualisierung hat](/tableau/current/de-de/public/desktop/de-de/Img/mfr_tt_unrelatedfilter.png)

Zwei Screenshots einer Visualisierung mit einem nicht verknüpften Filter, die zeigen, dass das Deaktivieren von Optionen in der interaktiven Filtersteuerung keine Auswirkungen auf die Visualisierung hat

Verknüpfte Felder werden erwartungsgemäß gefiltert. In einer komplexeren Visualisierung mit einer Kombination aus verknüpften und nicht verknüpften Feldern (z. B. in einem Zusammenheftungs-Kontext) wirkt sich der Filter nur auf Werte aus, die mit dem Filterfeld verknüpft sind.

## Eine Randbemerkung dazu, wie Kennzahlwerte berechnet werden

Wenn eine Kennzahl einer Dimension nicht zugeordnet ist, kann sie auch nicht nach Elementen dieser Dimension aufgeschlüsselt werden (d. h., Sie können die durchschnittliche Unterrichtsdauer pro Club nicht aufschlüsseln, wenn die Clubs keine Unterrichtsdauer haben). Stattdessen wird die Kennzahl auf einer anderen Ebene als die Kopfzeilen der Dimensionselemente in der Ansicht aggregiert.

Terminologie für Dimensionen und Kennzahlen

In Tableau sind _Kennzahlen_ _Aggregationen_ – sie werden gemäß der _Granularität_ aggregiert, die von den _Dimensionen_ in der Ansicht festgelegt sind. Der Wert einer Kennzahl hängt daher von dem Kontext der Dimensionen ab. Beispiel: Die „Anzahl der Müslipackungen“ hängt davon ab, ob wir den gesamten Bestand oder die Anzahl der Packungen pro Marke meinen.

_Dimensionen_ sind in der Regel kategorische Felder, wie beispielsweise „Land“ oder „Marke“. In Tableau legen Dimensionen die Granularität (die _Detailgenauigkeit_) der Ansicht fest. Meist möchten wir unsere Daten nach einer Kombination von Kategorien in Markierungen gruppieren. Welche Dimensionen wir zum Erstellen der Ansicht verwenden, gibt vor, wie viele Markierungen wir haben.

_Aggregation_ bezieht sich darauf, wie die Daten kombiniert werden. Die Standardaggregation in Tableau ist SUM. Sie können die Aggregation in andere Optionen ändern, z. B. „Durchschnitt“, „Median“, „Anzahl (eindeutig)", „Minimum“ usw. _Granularität_ verweist darauf, wie detailliert oder aufgeschlüsselt die Kennzahl ist – was wiederum durch die zugeordneten Dimensionen gesteuert wird. Sofern die Granularität der Kennzahl nicht auf Zeilenebene liegt (was auch als „disaggregiert“ bezeichnet wird), muss ihr Wert aggregiert werden.

#### Beispiel

![Eine Tabelle mit Werten für die Anzahl der Müslipackungen für fünf Marken und drei Packungsgrößen](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_cereal_rawdata.png)

**Wie lautet der Wert für die „Anzahl der Müslipackungen“?**

Nun, das hängt vom Aggregationstyp und der durch die Dimensionen festgelegten Granularität ab.

- Aggregationen:
    - Summe (oder Gesamtwert)
    - Durchschnitt
- Granularität:
    - Tabellenbezogen / vollständig aggregiert (die blauen Balken im Beispiel)
    - Aufgeschlüsselt nach der Dimension **Marke** (die farbigen Balken im Beispiel)

![Ein Dashboard mit vier Visualisierungen, eine mit der summierten tabellenbezogenen Anzahl der Packungen (54), eine mit der durchschnittlichen tabellenbezogenen Anzahl der Packungen (6) und dann Versionen dieser beiden Visualisierungen, aufgeschlüsselt nach den fünf Marken](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_cereal.png)

### Der Wert einer Kennzahl folgt den Dimensionselementen

Der Wert einer Kennzahl wird durch die Dimensionen bestimmt, denen sie zugeordnet ist. Eine Kennzahl ohne eine zugeordnete Dimension ist tabellenbezogen. Eine Kennzahl mit einer zugeordneten Dimension wird nach den Elementen der zugeordneten Dimension aufgeschlüsselt (d. h., der Wert der Kennzahl wird für jedes Dimensionselement berechnet). Wenn die Elemente einer zugeordneten Dimension aufgrund des Vorhandenseins einer nicht zugeordneten Dimension wiederholt werden, werden die Werte der Kennzahl auf Grundlage ihrer Dimensionselemente wiederholt.

1. Eine Kennzahl ohne Dimension wird tabellenbezogen auf ihren Gesamtwert.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_measures_tablescoped.png)
2. Eine Kennzahl ist, wenn es eine Zusammenheftungsdimension gibt, tabellenbezogen und wird für Elemente der nicht zugeordneten Dimension wiederholt.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_measures_tablescoped_unrelated.png)
3. Eine Kennzahl wird, wenn es eine Zusammenheftungsdimension gibt, detaillierter (d. h. mit einer höheren Granularität) aufgeschlüsselt, und ihr Wert wird pro Element der zugeordneten Dimension berechnet.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_measures_broken_down.png)
4. Eine Kennzahl wird, wenn es eine nicht zugeordnete Dimension und eine zugeordnete Dimension gibt, nach der Dimension aufgeschlüsselt, der sie zugeordnet ist. An jeder Stelle, a der solche zugeordneten Dimensionselemente für nicht zugeordnete Dimensionen wiederholt werden, wird der Kennzahlwert zusammen mit dem ihm zugeordneten Dimensionselement angefügt.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_measures_broken_down_and_repeated.png)
    
    Da die Mitgliedsbeiträge pro Club anfallen, wird der Mitgliedsbeitrag jedes Mal wiederholt, wenn dieser Club wiederholt angezeigt wird.