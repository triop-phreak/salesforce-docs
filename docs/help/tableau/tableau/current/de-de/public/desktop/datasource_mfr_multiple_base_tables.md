---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc8f294c674a4fa091472d48300f9116dd675b4a81fdc2495ade7ea4a15ea177
title: Über Datenmodelle mit Multi-Fakten-Beziehungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/datasource_mfr_multiple_base_tables.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/datasource_mfr_multiple_base_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6543af03298109be3285f70fa984f6d76edcd8382ea5f2e590e729e3c3c8bdb1
description: Understand multi-fact relationship data models that use multiple base tables and relatedness levels.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Über Datenmodelle mit Multi-Fakten-Beziehungen

Multi-Fakten-Beziehungen ermöglichen Ihnen das Erstellen von Datenquellen mit mehr als einer _Basistabelle_. Durch die Verwendung mehrerer Basistabellen in Ihrem Datenmodell können Sie in Tableau Multi-Fakten-Analysen durchführen.

Durch das Aufstellen von _Bäumen_ aus Tabellen, deren Wurzel eine Basistabelle ist, können Sie Datenstrukturen mit unterschiedlichen konzeptionellen Domänen modellieren und deren gemeinsame Merkmale verwenden, um diese zu verbinden. Diese Art der Analyse wird oft als Multi-Fakten-Analyse, gleichlautende oder gemeinsame Dimensionen bezeichnet. In Tableau bezeichnen wir dies als ein Datenmodell mit Multi-Fakten-Beziehungen, weil Sie Beziehungen verwenden, um es zu erstellen. Ein Datenmodell mit Multi-Fakten-Beziehungen enthält immer mehrere Basistabellen. Basistabellen sind die Tabellen, die im Datenmodell ganz links stehen. Wie Sie entscheiden, welche Tabellen als Basistabellen zu verwenden sind, erfahren Sie unter [Wann Sie ein Multi-Fakten-Beziehungsmodell verwenden sollten](https://help.tableau.com/current/public/desktop/de-de/datasource_mfr_when_to_use.htm).

![Ein Modell mit mehreren Basistabellen, wobei ein Baum hervorgehoben ist](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_highlightedtree.png)

Ein Datenmodell mit mehreren Basistabellen, wobei der Baum einer Basistabelle hervorgehoben ist

## Zusammengehörigkeit

Datenmodelle mit mehreren Basistabellen verfügen über eine große Flexibilität hinsichtlich der Art und Weise, wie Teile von Daten sich aufeinander beziehen können (oder nicht).

**Hinweis**: Zusammengehörigkeit auf allen Ebenen ist nur in Datenmodellen mit mehreren Basistabellen relevant. Vor Datenmodellen mit Multi-Fakten-Beziehungen gehörte entweder alles irgendwie zusammen (innerhalb einer einzelnen Datenquelle) oder nichts (Vermischung über mehrere Datenquellen hinweg).

**Zuordbarkeit im Datenmodell**

Tabellen sind entweder verwandt, nicht verwandt oder werden gemeinsam genutzt – je nach der Struktur des Datenmodells. In einer Datenquelle ist der Verwandschaftsgrad von Tabellen eine Konstante. Ein kurzer Überblick dazu: 

- _Verwandte Tabellen_ befinden sich im selben Baum.
    - Vor der Version 2024.2 handelte es sich bei allen Datenquellen um Datenquellen mit einer einzigen Basistabelle, aus einem einzelnen Baum bestehend, und in einer Datenquelle mit einer einzigen Basistabelle sind alle Tabellen miteinander verwandt.
- _Nicht verwandte Tabellen_ befinden in unterschiedlichen Bäumen. Basistabellen sind immer miteinander nicht verwandt (d. h. sie stehen in keiner Beziehung zueinander). Tabellen, die exakt einer Basistabelle nachgelagert sind, sind auch nicht mit Tabellen in anderen Bäumen verwandt.
- _Gemeinsam genutzte Tabellen_ haben mehrere Beziehungen in Eingangsrichtung und gehören zu mehr als einem Baum.
    - Tabellen, die einer Tabelle mit mehreren Beziehungen in Eingangsrichtung nachgelagert sind, werden auch als gemeinsam genutzt betrachtet.

**Zuordbarkeit während der Analyse**

Felder können einander zugeordnet, nicht zugeordnet, noch nicht zugeordnet, mehrdeutig einander zugeordnet sein oder als „zusammengeheftete“ Felder dienen. Die Zuordbarkeit bei einer Gruppe von Feldern wird bei jedem Blatt spezifisch ermittelt, basierend darauf, wie die Struktur des Datenmodells aussieht, welche Felder aktiv in Gebrauch sind (d. h. welche Felder in Containern als Felder dienen) und ob es sich bei diesen Feldern um Dimensionen oder Kennzahlen handelt.

![Eine einfache Visualisierung mit zwei nicht verwandten Feldern, eines in Zeilen und eines in Spalten, und einer unabhängigen Quickinfo, die angezeigt wird](/tableau/current/de-de/public/desktop/de-de/Img/mfr_unrelatedtooltip_example.png)

Um eine Visualisierung mit Feldern aus mehreren Tabellen zu erstellen, muss Tableau im Hintergrund Verknüpfungen durchführen, um die Werte zu berechnen. Die Art der Verknüpfung richtet sich nach der [Zusammengehörigkeit der Felder](#fieldlevel). Ein kurzer Überblick dazu: 

- Wenn _zusammengehörige Felder_ in einer Visualisierung verwendet werden, werden Dimensionen per innerer Verknüpfung verbunden und Kennzahlwerte nach den Dimensionen aufgeschlüsselt.
    - Es ist ein wenig komplizierter als das – hinter den Kulissen könnten weitere Verknüpfungen erforderlich sein, um sicherzustellen, dass [keine Kennzahlwerte weggelassen werden](https://www.tableau.com/de-de/blog/relationships-tableau-data-model). In einer Nur-Dimensionen-Visualisierung jedoch werden zusammengehörige Dimensionen per innerer Verknüpfung verbunden, und das ist hier das Hauptkonzept.
    - Dies ist das gleiche Verhalten wie bei Modellen mit einer einzigen Basistabelle.
- Wenn _nicht zugeordnete Felder_ ![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_icon_unrelated.png "Nicht zugeordnet (Symbol)") in einer Visualisierung verwendet werden, werden Dimensionen per Cross Join („über Kreuz“) verknüpft. Kennzahlwerte sind tabellenbezogen (d. h. sie werden lokal zu einem einzigen Wert für die gesamte Tabelle aggregiert) und wiederholt.
    - Es ist auch möglich, dass Felder _noch nicht_ oder _mehrdeutig_ zugeordnet sind, was bedeutet, dass es für die Kombination aktiver Felder mehr als eine Möglichkeit gibt, die Beziehungen zwischen ihren Tabellen aufzulösen. Wenn Tableau auf Unklarheiten stößt, werden die Felder als nicht zugeordnet behandelt.
- Wenn Felder basierend auf einem gemeinsam genutzten Feld _verbunden_ ![](/tableau/current/de-de/public/desktop/de-de/Img/MFR_icon_related.png "Zusammenheften (Symbol)") sind, werden Dimensionen per äußerer Verknüpfung („Outer Join“) verknüpft. Kennzahlwerte werden auf der Ebene jeglicher Dimensionen aggregiert, nach denen sie aufgeschlüsselt werden können, und können sich dabei auch wiederholen.
    - _Zusammengeheftete Dimensionen_ ähneln dem [Verknüpfen von Feldern beim Verschmelzen von Daten](https://help.tableau.com/current/pro/desktop/de-de/multiple_connections.htm#define-blend-relationships-for-blending). Die Ergebnisse werden für jedes Paar zusammengehöriger Felder berechnet. Anschließend werden die nicht zugeordneten Werte über die gemeinsamen Werte der von ihnen gemeinsam genutzten Dimension hinweg zusammengeheftet.

All diese Konzepte und Definitionen werden später in diesem Thema ausführlicher erläutert.

Eine Randbemerkung zu Dimensionen und Kennzahlen

In Tableau sind _Kennzahlen_ _Aggregationen_ – sie werden gemäß der _Granularität_ aggregiert, die von den _Dimensionen_ in der Ansicht festgelegt sind. Der Wert einer Kennzahl hängt daher von dem Kontext der Dimensionen ab. Beispiel: Die „Anzahl der Müslischachteln“ hängt davon ab, ob wir den gesamten Bestand oder die Anzahl der Schachteln pro Marke meinen.

_Dimensionen_ sind in der Regel kategorische Felder, wie beispielsweise „Land“ oder „Marke“. In Tableau legen Dimensionen die Granularität (die _Detailgenauigkeit_) der Ansicht fest. Meist möchten wir unsere Daten nach einer Kombination von Kategorien in Markierungen gruppieren. Welche Dimensionen wir zum Erstellen der Ansicht verwenden, gibt vor, wie viele Markierungen wir haben.

Wenn eine Kennzahl ohne Dimensionen verwendet wird, wird dies als _tabellenbezogen_ bezeichnet. Dies bedeutet, dass ihr Wert der vollständig aggregierte Wert für die gesamte Tabelle ist. Sobald wir in der Visualisierung eine Dimension (z. B. eine Marke) verwenden, wird die Kennzahl mit einer höheren Granularität (d. h. detaillierter) aufgeschlüsselt. Die Gesamtzahl der Müslipackungen wird jetzt pro Marke berechnet.

_Aggregation_ bezieht sich darauf, wie die Daten kombiniert werden. Die Standardaggregation in Tableau ist SUM. Sie können die Aggregation in andere Optionen ändern, z. B. „Durchschnitt“, „Median“, „Anzahl (eindeutig)", „Minimum“ usw. _Granularität_ gibt an, wie detailliert oder aufgeschlüsselt die Kennzahl ist – was wiederum durch die Dimensionen gesteuert wird. Sofern die Granularität der Kennzahl nicht auf Zeilenebene liegt (was auch als „disaggregiert“ bezeichnet wird), muss ihr Wert aggregiert werden.

#### Beispiel

![Eine Tabelle mit Werten für die Anzahl der Müslipackungen für fünf Marken und drei Packungsgrößen](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_cereal_rawdata.png)

Wie lautet der Wert für die „Anzahl der Müslipackungen“?

Nun, das hängt vom Aggregationstyp und der durch die Dimensionen festgelegten Granularität ab.

- Aggregationen:
    - Summe (oder Gesamtwert)
    - Durchschnitt
- Granularität:
    - Tabellenbezogen / vollständig aggregiert (die blauen Balken im Beispiel)
    - Aufgeschlüsselt nach der Dimension **Marke** (die farbigen Balken im Beispiel)

![Ein Dashboard mit vier Visualisierungen, eine mit der summierten tabellenbezogenen Anzahl der Packungen (54), eine mit der durchschnittlichen tabellenbezogenen Anzahl der Packungen (6) und dann Versionen dieser beiden Visualisierungen, aufgeschlüsselt nach den fünf Marken](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_cereal.png)

## Indikatoren für die Zugehörigkeit auf Feldebene

Es gibt mehrere visuelle Hinweise, die Ihnen dabei helfen können, den Grad der Zugehörigkeit von Feldern zu verstehen, die Sie in einer Analyse verwenden.

### Indikatoren für die Zugehörigkeit auf einem Arbeitsblatt

- Symbol **Nicht zugeordnet**: Tableau verwendet das Symbol ![Nicht zugeordnet (Symbol)](/tableau/current/de-de/public/desktop/de-de/Img/mfr_icon_unrelated.png), um anzuzeigen, dass nicht alles in der Ansicht miteinander in einer Beziehung steht. Wenn Sie in der Ansicht oder im Datenbereich auf einem Feld ein Symbol vom Typ „Nicht zugeordnet“ sehen, können Sie den Mauszeiger über das Symbol bewegen, [um weitere Informationen zu erhalten](https://help.tableau.com/current/pro/desktop/de-de/mfr_relatedness_messages.htm).
    - Das zugehörige Symbol ![](/tableau/current/de-de/public/desktop/de-de/Img/MFR_icon_related.png "Zusammenheften (Symbol)") zeigt an, dass das Feld dazu dient, nicht zugeordnete Felder zusammenzufügen.
- **Hellgraue Feldnamen**: Feldnamen werden im Datenbereich in hellgrauem Text angezeigt, wenn sie mit _keinem_ der in Containern verwendeten Feldern in einer Beziehung stehen. Sie können diese Felder weiterhin für Analysen in dieser Visualisierung verwenden, aber nicht zugeordnete Felder werden in Analysen [anders ausgewertet](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm#joinsbyrelatedness) als Felder, die zugeordnet sind. Wenn Sie mit der Maus auf diese Felder zeigen, wird ein Symbol für „Nicht zugeordnet“ angezeigt.

![Der Datenbereich mit einer Tabelle, die komplett ausgegraut ist, und zwei Feldern, bei denen ein Symbol mit einem durchgestrichenen Auge anzeigt, dass sie ausgeblendet sind](/tableau/current/de-de/public/desktop/de-de/Img/mfr_gray_datapane.png)

**Hinweis**: In früheren Versionen von Tableau bedeuteten hellgraue Feldnamen, dass die Felder ausgeblendet wurden und die Option Ausgeblendete Felder anzeigen aktiviert war. Ausgeblendete Felder werden nun, wenn sie angezeigt werden, mit einem anklickbaren Augensymbol gekennzeichnet. ![Ausgeblendetes Feld (Symbol)](/tableau/current/de-de/public/desktop/de-de/Img/mfr_icon_hidden.png)

### Warndialogfeld „Fehlende Zuordnung“

Wenn nicht zugeordnete Felder gemeinsam in einer Visualisierung verwendet werden, zeigt Tableau ein Warndialogfeld an, um Sie darauf hinzuweisen, dass zwischen den Feldern keine Beziehung besteht. Diese Warnung wird jedes Mal angezeigt, wenn Sie ein nicht zugeordnetes Feld hinzufügen, um versehentliche „Überkreuzverknüpfungen“ (Cross Joins) zu verhindern, die die Leistung beeinträchtigen könnten.

- Wenn Sie nicht zugeordnete Felder verwenden möchten, ohne diese zusammenzuheften, klicken Sie auf Hinzufügen um mit dem Hinzufügen des Feldes zur Visualisierung fortzufahren.
- Wenn Sie nicht zugeordnete Felder zusammenheften möchten, empfiehlt es sich, das für das Zusammenheften verwendete Feld vor einem Feld anzuzeigen, das ansonsten nicht zugeordnet ist. Das Dialogfeld wird nicht angezeigt, wenn das zum Zusammenheften dienende Feld bereits verwendet wird. Weitere Informationen darüber, wie ein Zusammenheften Überkreuzverknüpfungen verhindert, finden Sie unter [So werden Verknüpfungen für die einzelnen Verwandschaftsebenen verwendet](#joinsbyrelatedness).

![Der Warndialog „Fehlende Zuordnung“ mit einer Warnung vor nicht zugeordneten Dimensionen](/tableau/current/de-de/public/desktop/de-de/Img/mfr_unrelated_dialog_simple_v2.png)

Wenn mehrere Felder einer Ansicht hinzugefügt werden oder in der Ansicht bereits vorhanden sind, wird im Dialogfeld der Bereich Details angezeigt. Erweitern Sie den Bereich, um weitere Informationen zu den Beziehungen aller verwendeten Felder anzuzeigen und um festzustellen, woher das Beziehungsproblem kommt.

![Das Warndialogfeld „Fehlende Zuordnung“ mit einer Meldung zu nicht zugeordneten Dimensionen und Kennzahlen, wobei der Detailbereich erweitert ist](/tableau/current/de-de/public/desktop/de-de/Img/mfr_unrelated_dialog_details_v2.png)

Wenn Sie möchten, dass die Warnmeldung nicht mehr ständig eingeblendet wird, aktivieren Sie die Option Nicht noch einmal anzeigen. Sie können diese Warnmeldungen jederzeit wieder aktivieren, indem Sie sie wieder einschalten:

- In Tableau Desktop öffnen Sie das Menü Hilfe > Einstellungen und Leistung > Ignorierte Meldungen zurücksetzen.
- In einem Browser löschen Sie einfach Ihre zwischengespeicherten Daten. Beispiel: In Chrome öffnen Sie das Menü **Einstellungen** und klicken dann auf **Browserdaten löschen...**. Dann wählen Sie **Bilder und Dateien im Cache** aus und klicken anschließend auf die Schaltfläche **Daten löschen**.

## Verwandschaft auf Tabellenebene im Datenmodell

In einem Datenmodell mit mehreren Basistabellen definiert jede Basistabelle eines Satz von Tabellen, die miteinander in Beziehung stehen und einen konzeptionellen _Baum_ bilden. Diese Bäume müssen durch mindestens eine gemeinsam genutzte Tabelle verbunden sein, um sicherzustellen, dass die Gesamtdatenquelle eine einzige Entität bildet.

Was früher möglicherweise zwei Datenquellen waren, die mithilfe von Verknüpfungsfeldern verschmolzen werden konnten, kann jetzt eine einzelne Datenquelle mit zwei Bäumen sein, die durch die gemeinsam genutzten Tabellen verbunden sind, in denen sich deren gemeinsamen Felder befinden.

![Zwei Datenmodelle: Das eine besteht aus zwei verschiedenen Datenquellen und das andere aus den beiden Datenquellen, die auf den gemeinsam verwendeten Tabellen aufsetzen, um eine einzige Datenquelle zu bilden](/tableau/current/de-de/public/desktop/de-de/Img/mfr_blending_comparison.png)

> [!TIP]
> 
> **Tipp**: Die Art und Weise, wie Tabellen in dem Datenmodell zueinander in Beziehung stehen, wirkt sich darauf aus, wie ihre Felder in der Analyse miteinander kombiniert werden können. Es kann hilfreich sein, während der Analyse den Dialog [View Data Model](https://help.tableau.com/current/pro/desktop/de-de/viewdatamodel.htm) (Datenmodell anzeigen) zu verwenden, um zu sehen, wie eine Tabelle in das Gesamtdatenmodell passt.

Lassen Sie uns anhand dieser Beispieldatenquelle durchgehen, welche Tabellen verwandt, nicht verwandt oder gemeinsam genutzt sind. Es gibt zwei Bäume – der eine wird durch die Basistabelle A und der andere durch die Basistabelle B gebildet.

### Nicht verwandte Tabellen

Basistabellen sind grundsätzlich nicht verwandt. Ebenso sind alle Tabellen, die ausschließlich in einem einzigen Baum vorhanden sind, nicht verwandt mit Tabellen in anderen Bäumen.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Tabelle&nbsp;A und Tabelle&nbsp;X sind nicht verwandt</p></td><td><p>Tabelle&nbsp;B und Tabelle&nbsp;X sind nicht verwandt</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_tables_unrelatedbase.png" alt="Ein Datenmodell, bei dem die Basistabellen&nbsp;A und&nbsp;X ihre eigenen Strukturen haben. Beziehungen werden hellgrau dargestellt."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_tables_unrelateddownstream.png" alt="Ein Datenmodell, bei dem die Basistabelle&nbsp;A und die ihr nachgelagerte Tabelle&nbsp;B eine gemeinsame Struktur haben. Basistabelle&nbsp;X hat ihre eigene Struktur. Beziehungen werden hellgrau dargestellt."></td></tr></tbody></table>

### Verwandte Tabellen

Tabellen, die sich im selben Baum befinden, werden als verwandt betrachtet.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Tabelle&nbsp;A und Tabelle&nbsp;S sind verwandt</p></td><td><p>Tabelle&nbsp;B und Tabelle&nbsp;S sind verwandt (über Tabelle&nbsp;A)</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_tables_related1.png" alt="Ein Datenmodell, bei dem die Beziehung der Basistabelle&nbsp;A zu einer nachgelagerten Tabelle hervorgehoben wird"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_tables_related2.png" alt="Ein Datenmodell, bei dem die Beziehung von Tabelle&nbsp;B zu einer anderen Tabelle durch ihre Beziehungen zu der gleichen Basistabelle (A) hervorgehoben wird"></td></tr></tbody></table>

### Gemeinsam verwendete Tabellen

Gemeinsam verwendete Tabellen haben mehrere Beziehungen in Eingangsrichtung. Diese Tabellen gehören zu mehreren Bäumen und werden über diese hinweg gemeinsam verwendet.

Tabelle S und Tabelle T werden gemeinsam genutzt.

![Ein Datenmodell, bei dem die Tabellen S und T beide über mehrere Beziehungen in Eingangsrichtung verfügen. Beide gehören zu dem Baum der Basistabelle A und zu dem Baum der Basistabelle X. ](/tableau/current/de-de/public/desktop/de-de/Img/mfr_relatedness_tables_shared.png)

## Zuordbarkeit auf Feldebene in der Analyse

Die Zuordbarkeit zwischen Feldern wird bei jedem Blatt spezifisch ermittelt, basierend darauf, wie die [Struktur des Datenmodells](https://help.tableau.com/current/pro/desktop/de-de/viewdatamodel.htm) aussieht, welche Felder aktiv in Gebrauch sind (d. h. welche Felder in der Visualisierung als Felder in Containern dienen) und ob es sich bei diesen Feldern um Dimensionen oder Kennzahlen handelt. Wie sich die Feldverwandtschaft auf die Ergebnisse einer Visualisierung auswirkt, wird im [nächsten Abschnitt](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm#joinsbyrelatedness) behandelt.

Lassen Sie uns einige Szenarien unter Verwendung derselben Beispieldatenquelle durchgehen. Der Name jedes Feldes gibt an, aus welcher Tabelle es stammt (so stammt z. B. FeldB aus der Tabelle B). Felder können Dimensionen oder Kennzahlen sein, sofern nicht anders angegeben.

### Verwandte Felder

Ganz allgemein gesagt, Felder sind dann verwandt, wenn Tableau anhand eines Beziehungspfads innerhalb eines einzelnen Baums eindeutig bestimmen kann, wie die Felder zusammen ausgewertet werden.

Beispiel: FieldB (aus der Tabelle B) und FieldS (aus der Tabelle S) sind verwandt.

![FieldB und FieldS sind verwandt.](/tableau/current/de-de/public/desktop/de-de/Img/mfr_relatedness_tables_related2.png)

### Nicht verwandte Felder

Ganz allgemein gesagt, Felder sind unverwandt, wenn sie nicht verwandt sind. Dies kann zum Beispiel daran liegen, dass die Felder aus nicht verwandten Tabellen stammen, wie zum Beispiel, wenn Felder aus zwei Basistabellen verwendet werden. In diesem Fall sind Felder aus unterschiedlichen Basistabellen grundsätzlich nicht verwandt.

Beispiel: FeldA und FeldX sind nicht verwandt.

![FeldA und FeldX sind nicht verwandt.](/tableau/current/de-de/public/desktop/de-de/Img/mfr_relatedness_tables_unrelatedbase.png)

Oder Felder können als zu einem bestimmten Zeitpunkt nicht zugeordnet behandelt werden – etwa in Fällen, in denen sie mehrdeutig oder noch nicht zugeordnet sind. In den meisten Fällen können Sie sich darauf verlassen, dass [Verwandschaftsindikatoren](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_relatedness_messages.htm) Sie warnen, wenn Felder im Kontext einer Visualisierung nicht miteinander verwandt sind.

### Zusammenheftungsdimension

Beim Zusammenheften wertet Tableau während der Analyse Felder aus nicht verwandten Tabellen in einem Multi-Fakten-Datenmodell aus. In einer Visualisierung werden durch die Verwendung einer Dimension aus einer gemeinsam verwendeten Tabelle Felder, die ansonsten nicht verwandt sind, zusammenheftet und können gleichzeitig in derselben Visualisierung ausgewertet werden. Stellen Sie sich das so vor, als würden die Ergebnisse aus zwei Bäumen auf Grundlage einer gemeinsamen Dimension nebeneinander gestellt werden.

Wenn beispielsweise eine Visualisierung mit FeldA und FeldX erstellt wird, sind diese beiden Feldern nicht verwandt. Durch das Hinzufügen von DimensionS wird ein zusammengeheftetes Feld gebildet.

- FieldA und DimensionS werden zusammen ausgewertet.
- FieldX und DimensionS werden zusammen ausgewertet.
- Diese Zwischenergebnisse werden auf Grundlage der Werte von DimensionS zusammengeführt.
- FieldA und FieldX sind jetzt zusammengeheftet.

![Nicht miteinander verwandte Basistabellen A und X, die über ihre gemeinsam verwendete Tabelle S zusammengeheftet sind](/tableau/current/de-de/public/desktop/de-de/Img/mfr_relatedness_fields_stitching.png)

**Tipp**: Eine Best Practice besteht darin, in der Visualisierung ein Zusammenheftungs-Feld zu verwenden, bevor es zu einem nicht verwandten Feld kommt. Ziehen Sie beispielsweise DimensionS zuerst heraus, oder FieldA, dann DimensionS und dann FieldX, anstatt FieldA, dann FieldX und dann DimensionS. Durch Hinzufügen des Zusammenheft-Feldes wird sichergestellt, dass Tableau immer weiß, wie die Beziehungen ausgewertet werden sollen. So werden potenzielle Leistungsprobleme vermieden, die auftreten, wenn nicht zugeordnete Dimensionen per Überkreuzverknüpfung zusammen ausgewertet werden.

Für das Zusammenheften es erforderlich, dass eine Dimension aus einer gemeinsamen Tabelle in der Visualisierung aktiv ist. Felder, die im Filter-Container oder in der Quickinfo-Eigenschaft der Markierungskarte abgelegt sind, gelten im Context des Zusammenheftens nicht als aktiv.

### Noch nicht zugeordnete Felder

Felder könnten auf mehrere verschiedene Weisen einander zugeordnet werden, sie sind es aber noch nicht. Dies kommt vor, wenn es zwischen zwei gemeinsam genutzten Tabellen (oder nachgelagert gemeinsam genutzten Tabellen) mehr als eine mögliche Beziehung gibt.

Betrachten Sie FeldS und FeldT. Deren Tabellen sind sowohl über den von der Basistabelle A definierten Baum als auch über den von der Basistabelle X definierten Baum miteinander verwandt.

In einer Visualisierung, die nur FeldS und FeldT enthält, besteht Unklarheit darüber, welcher Baum verwendet werden soll, um die Tabellen einander zuzuordnen. Ohne zusätzliche Informationen kann Tableau nicht beurteilen, ob diese Felder über den Baum der Basistabelle A oder den Baum der Basistabelle B verknüpft werden sollen.

FeldS und FeldT werden als nicht zugeordnet behandelt, obwohl es mehrere _mögliche_ Beziehungen gibt.

![Möglicherweise zuordbare Felder S und T](/tableau/current/de-de/public/desktop/de-de/Img/mfr_relatedness_fields_not-yet_hyporelated.png)

Solche Felder, die einander zugeordnet sein könnten, es aber noch nicht sind, werden als nicht zugeordnete Felder ausgewertet, da Tableau ihren Zuordbarkeitspfad nicht eindeutig bestimmen kann. Im Gegensatz zu real nicht zugeordneten Feldern, die nur zusammengeheftet werden können, können noch nicht zugeordnete Felder aufgelöst werden und die Felder können direkt einander zugeordnet sein.

### Mehrdeutig verwandte Felder

Felder können auch mehrdeutig verwant sein. Dies kommt vor, wenn es zwischen gemeinsam genutzten Tabellen (oder nachgelagert gemeinsam genutzten Tabellen) mehr als eine aktiv mögliche Beziehung gibt. Im Gegensatz zu noch nicht zugeordneten Feldern, die als unter- oder unzureichend zugeordnet angesehen werden können, sind mehrdeutig zugeordnete Felder hyper- oder überzugeordnet.

Betrachten Sie FeldS und FeldT. Deren Tabellen sind sowohl über den von der Basistabelle A definierten Baum als auch über den von der Basistabelle X definierten Baum miteinander verwandt.

In einer Visualisierung, die FeldA, FeldX, FeldS und FeldT enthält, gibt es zu viele Informationen darüber, welcher Baum verwendet werden soll, um alles einander zuzuordnen. Ohne Informationen wegzulassen, kann Tableau nicht beurteilen, ob diese Felder über den Baum der Basistabelle A oder den Baum der Basistabelle B verknüpft werden sollen.

Obwohl es mehrere _aktive_ Beziehungen gibt, werden FeldS und FeldT als nicht zugeordnet behandelt.

![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_relatedness_fields_ambiguous_hyperrelated.png "Überzugeordnet")

Solche mehrdeutig zugeordneten Felder werden als nicht zugeordnet ausgewertet, da Tableau ihren Beziehungspfad nicht eindeutig bestimmen kann. Im Gegensatz zu real nicht zugeordneten Feldern, die nur zusammengeheftet werden können, können mehrdeutig zugeordnete Felder aufgelöst werden und die Felder können direkt einander zugeordnet sein.

### Mehrdeutige Kennzahl von einer gemeinsam genutzten Tabelle

Wenn eine Dimension aus einer gemeinsam genutzten Tabelle verwendet wird, heften sie Felder aus Tabellen zusammen, die ihr vorgelagert nicht zugeordnet sind. Kennzahlen können allerdings nicht zusammengeheftet werden, und der Wert einer Kennzahl hängt von ihren zugeordneten Dimensionen ab.

In einer Visualisierung mit DimensionA und DimensionX sind diese beiden Dimensionen nicht zugeordnet. Wenn KennzahlS aus TabelleS entnommen wird, ist sie zu der Kombination von DimensionA und DimensionX nicht zugeordnet. Obwohl sie jeder von beiden unabhängig voneinander zugeordnet werden könnte, ist es nicht möglich, sie gleichzeitig beiden in derselben Weise zuzuordnen.

![Nicht miteinander verwandte Basistabellen A und X, die über ihre gemeinsam verwendete Tabelle S zusammengeheftet sind](/tableau/current/de-de/public/desktop/de-de/Img/mfr_relatedness_fields_stitching.png)

Eine gemeinsam genutzte Kennzahl kann als eine Art von Mehrdeutigkeit oder Überzuordbarkeit betrachtet werden und wird auf die gleiche Weise aufgelöst.

### Auflösen unklarer Beziehungen zwischen Feldern

Wenn Unklarheiten darüber bestehen, wie Felder zugeordnet sein könnten, trifft Tableau keine willkürliche Entscheidung, sondern behandelt diese stattdessen als nicht zugeordnet. Es ist oft besser, solche Felder einander zuzuordnen, indem man die Unklarheit ausräumt, welcher Baum verwendet werden soll.

Das Auflösen noch nicht zugeordneter Felder wird vorgenommen, indem ein Feld hinzugefügt wird, um festzulegen, welcher Baum verwendet werden soll. Das Auflösen mehrdeutig verknüpfter Felder wird vorgenommen, indem Felder entfernt werden, sodass klar wird, welcher Baum verwendet werden soll.

_Beispiel:_

**Lösung für noch nicht zugeordnete Elemente**: Fügen Sie ein Feld hinzu.

- Wenn in einer Visualisierung von FeldS und FeldT ein Feld aus Tabelle A, B oder C zur Visualisierung hinzugefügt wird, wird der Baum der Basistabelle A aktiviert und der gewünschte Pfad zwischen FeldS und FeldT wird aufgelöst.
- Alternativ dazu kann durch die Verwendung eines Feldes aus Tabelle X das Problem mit dem gewünschten Pfad zwischen FeldS und FeldT auf Verwendung des Baumes von Basistabelle X gelöst werden.

**Lösung für mehrdeutig zugeordnete Elemente**: Entfernen Sie ein oder mehrere Felder.

- In einer Visualisierung von FeldA, FeldX, FeldS und FeldT wird durch das Entfernen von FeldX bewirkt, dass nur der Baum der Basistabelle A aktiv ist und der gewünschte Pfad zwischen FeldS und FeldT aufgelöst.
- Alternativ wird durch Entfernen von FeldA der gewünschte Pfad zwischen FeldS und FeldT über den Baum der Basistabelle X aufgelöst.

**Lösung für eine gemeinsam genutzte Kennzahl**: Entfernen Sie ein oder mehrere Felder.

- In einer Visualisierung von DimensionA, DimensionX und KennzahlS wird durch Entfernen von DimensionX nur der Baum der Basistabelle A aktiviert und der gewünschte Pfad zwischen DimensionA und KennzahlS aufgelöst.
- Alternativ wird durch Entfernen von DimensionA der gewünschte Pfad zwischen DimensionX und KennzahlS über den Baum der Basistabelle X aufgelöst.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"></colgroup><tbody><tr><td style="text-align: center;" rowspan="2"><b>Noch nicht zugeordnet</b></td><td style="text-align: center;" rowspan="2"><b>Mehrdeutig verwandt</b></td><td colspan="2" style="text-align: center;"><b>Zuordbarkeit zu einem einzigen Baum aufgelöst</b></td></tr><tr><td style="text-align: center;">Verwandt durch Basistabelle&nbsp;A</td><td style="text-align: center;">Verwandt durch Basistabelle&nbsp;X</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_fields_not-yet_hyporelated.png" alt="Nicht genügend verwandt"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_fields_ambiguous_hyperrelated.png" title="Übermäßig zugeordnet" alt=""></td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_fields_context_a.png" alt="Verwandt durch&nbsp;A"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_fields_context_x.png" alt="Verwandt durch&nbsp;X"></td></tr></tbody></table>

Das Beheben von Unklarheiten ähnelt der Verwendung eines FIXED LOD-Ausdrucks (Level of Detail, Detailgenauigkeit). In einem FIXED LOD-Ausdruck teilen Sie Tableau mit, mit welcher Detailgenauigkeit aggregiert werden soll, indem Sie die Dimensionsdeklaration definieren. Unklarheiten werden behoben, indem die Struktur der Visualisierung so geändert wird, dass nur ein Baum aktiv ist. Auf diese Weise wird Tableau mitgeteilt, welche Beziehungspfade beim Durchführen der Analyse zu berücksichtigen sind.

### Vergleich von Zusammenheften und Auflösen von Unklarheiten

Sowohl das Zusammenheften („Stitching“) als auch das Auflösen von Unklarheiten sind Möglichkeiten, mit fehlenden Zusammenhängen umzugehen. Sie führen jedoch zu unterschiedlichen Ergebnissen:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p>Zusammenheftung</p></td><td><p>Auflösen von Unklarheiten</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_fields_stitching.png" alt="Zusammenheften von A und X mit S"><p><span class="caption">Nicht verwandtes FeldA und FeldX per DimensionS zusammengeheftet</span></p></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_relatedness_fields_context_a.png" alt="Auflösen von S und T mit A"><p class="caption">FeldS und FeldT werden anhand des Baumes ausgewertet, der von der Basistabelle&nbsp;A definiert wird.</p></td></tr><tr><td>Stellt nicht verwandte Felder auf Grundlage gemeinsamer Attribute einander gegenüber</td><td>Grenzt ein, welcher Beziehungspfad verwendet werden soll, wenn es mehrere Möglichkeiten (Mehrdeutigkeit oder gemeinsam verwendete Kennzahl) gibt, oder gibt einen Beziehungspfad vor, wenn keiner vorhanden war (noch nicht zugeordnet).</td></tr><tr><td><p>Verwendet eine Logik mit mehreren Basistabellen zur Berechnung von Ergebnissen</p></td><td><p>Verwendet eine Logik mit einer einzigen Basistabelle zur Berechnung von Ergebnissen</p></td></tr><tr><td>Bei einer Analyse sind Tabellen involviert, die nicht gemeinsam verwendet werden</td><td>Bei einer Analyse sind gemeinsam verwendete Tabellen involviert</td></tr></tbody></table>

## So werden Verknüpfungen für die einzelnen Verwandschaftsebenen verwendet

Nachdem die Verwandtschaft auf Feldebene ermittelt wurde, muss Tableau die Ergebnisse auswerten, um die eigentliche Visualisierung zu erstellen. Die zum Berechnen der in einer Visualisierung angezeigten Werte verwendeten Abfragen basieren auf Verknüpfungen. Ob die Felder verwandt, nicht verwandt oder zusammengeheftet sind, hat unterschiedliche Auswirkungen darauf, welche Verknüpfungen durchgeführt werden. Bedenken Sie, dass mehrdeutig zugeordnete Felder und noch nicht zugeordnete Felder in diesem Kontext als nicht zugeordnet behandelt werden.

Um Verwandtschaftsverhältnisse und Verknüpfungen zu erklären, behandelt dieser Abschnitt Tabellen und deren Felder sowie die Werte in diesen Feldern. Betrachten Sie das folgende Datenmodell mit zwei Basistabellen, „Klassen“ und „Kurse“, und einer gemeinsamen Tabelle, „Schüler“.

![Ein Datenmodell mit den zwei Basistabellen „Classes“ (Klassen) und „Clubs“ (Kurse) und der gemeinsamen Tabelle „Students“ (Schüler)](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_model.png)

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col></colgroup><tbody><tr><td><p>Classes</p></td><td><p>Clubs</p></td><td><p>Students</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_ex_birds_table_classes.png" alt="Ansicht mit Daten für die Tabelle „Classes“, wobei die Werte für drei Felder angezeigt werden"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_ex_birds_table_clubs.png" alt="Ansicht mit Daten für die Tabelle „Clubs“, wobei die Werte für drei Felder angezeigt werden"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_ex_birds_table_students.png" alt="Ansicht mit Daten für die Tabelle „Students“, wobei die Werte für drei Felder angezeigt werden"></td></tr><tr><td><p>Felder:</p><ul><li><b>Class</b>, (Klasse), eine Dimension mit den Werten „Grundlagen des Nestbaus“, „Lieder für Fortgeschrittene“, „Fliegen für Jungvögel“ und „Alarmrufe 101“</li><li><b>Length</b> (Länge), eine Kennzahl</li><li><b>Student</b> (Schüler), eine Dimension, über die eine Verknüpfung mit der Schüler-Tabelle hergestellt wird</li></ul></td><td><p>Felder:</p><ul><li><b>Club</b>  (Kurs), eine Dimension mit den Werten „Fotografie“, „Reisen“, „Jonglieren“, „Kunst“ und „Erste Hilfe“</li><li><b>Dues</b> (Gebühren), eine Kennzahl</li><li><b>Student</b>, (Schüler), eine Dimension, über die eine Verknüpfung mit der Schüler-Tabelle hergestellt wird</li></ul></td><td><p>Felder:</p><ul><li><b>Bus-Fahrgast</b> (Bus-Fahrgast), eine Dimension mit den Werten „Ja“ oder „Nein“</li><li><b>Student</b> (Schüler), eine Dimension mit den Werten „Fink“, „Kardinal“, „Spatz“, „Rotkehlchen“ und „Eichelhäher“. Wird verwendet, um eine Verknüpfung zu den anderen beiden Tabellen herzustellen</li><li><b>Age</b> (Alter), eine Kennzahl</li></ul></td></tr></tbody></table>

Dieses sehr einfache Modell zeigt ganz allgemein, wie die Verknüpfungslogik für Datenmodelle mit Multi-Fakten-Beziehungen berechnet wird. Weitere Informationen zu den Grundlagen von Verknüpfungen in Datenmodellen mit einer einzigen Basistabelle, die auf Beziehungen basieren, finden Sie unter [Funktionsweise der Analyse für Datenquellen mit mehreren Tabellen, die Beziehungen verwenden](https://help.tableau.com/current/pro/desktop/de-de/datasource_multitable_analysis_overview.htm).

Soll dieses Beispiel ein Datenmodell mit mehreren Basistabellen sein?

Bei diesem Datenmodell mit drei Tabellen ist es möglicherweise verlockend, es als Modell mit einer einzigen Basistabelle einzurichten („Klassen-Schüler-Kurse“ oder „Kurse-Schüler-Klassen“) oder mit „Schüler“ als eine Basistabelle. In der Regel sind Datenmodelle mit Multi-Fakten-Beziehungen für bestimmte Arten von Datenschemas oder Analyseszenarien vorgesehen. Wenn Ihr Datenmodell [über Merkmale verfügt, die sich am besten für ein Datenmodell mit Multi-Fakten-Beziehungen eignen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_when_to_use.htm), richten Sie es so ein, dass Ihre Basistabellen konzeptionell voneinander getrennt bleiben. Wenn Ihre Daten jedoch diese Art von Struktur nicht erfordern, kann die Verwendung eines Modells mit einer einzelnen Basistabelle einfacher sein.

![Alternative Datenmodellstrukturen für das „Klassen-Kurse-Schüler“-Beispielmodell](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_model_versions.png)

Für diese drei Tabellen könnten Modelle erstellt werden, die wie folgt aussehen: (1) „Klassen“ und „Kurse“ als Basistabellen mit „Schülern“ als gemeinsamer Tabelle, (2) Linear, beginnend mit entweder „Klassen“ oder „Kurse“, und (3) „Schüler“ als einzige Basistabelle mit „Klassen“ und „Kurse“ als nachgelagerte Tabellen.

In diesem konkreten Fall gibt es bei diesen Tabellen, Daten oder diesem Modell nichts, das wirklich mehrere Basistabellen erfordert. Wir verwenden dieses Modell der Einfachheit halber als Beispiel, damit wir uns ganz auf die Verknüpfungslogik konzentrieren können. Sie könnten sich auch vorstellen, dass es eine andere verwandte Tabelle gibt, „Räume“, die wir einfach ignorieren, um die Diskussion nicht unnötig zu verkomplizieren.

![Eine Variante des „Klassen-Kurse-Schüler“-Modells mit einer zusätzlichen gemeinsamen Tabelle, „Räume“](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_model_withroom.png)

Als Best Practice gilt jedoch, dass Sie ein Multi-Fakten-Beziehungsmodell nur dann verwenden sollten, wenn Ihre Daten dies erfordern.

### Verwandte Dimensionen verwenden Inner Joins (innere Verknüpfungen)

Zusammengehörige Dimensionen werden innen verknüpft. Bei inneren Verknüpfungen fallen alle Dimensionswerte weg, die nicht in beiden Tabellen gemeinsam verwendet werden.

- Tableau verwendet zusätzliche Logik, um sicherzustellen, dass keine Kennzahlwerte verloren gehen. In diesem Abschnitt werden Dimensionen nur verwendet, um grundlegend vorzuführen, wie Tableau innere Verknüpfungen auf verwandte Dimensionen anwendet.

Das folgende Beispiel zeigt, wie verwandte Dimensionen nur Zeilen zurückgeben, die in den Daten vorhanden sind. Da es in dem Kurs „Alarmrufe 101“ keine Schüler gibt, ist dieser Kurs auch nicht in den Ergebnissen enthalten. „Kardinal“ und „Eichelhäher“ sind in keinem Kurs vorhanden und tauchen daher auch nicht in den Ergebnissen auf.

![Eine Visualisierung, die eine innere Verknüpfung von „Kurs“ und „Schüler“ zeigt, mit zwei Zeilen für „Fink“ („Gesang für Fortgeschrittene“, „Grundlagen des Nestbaus“), zwei Zeilen für „Rotkehlchen“ („Fliegen für Jungvögel“, „Grundlagen des Nestbaus“) und zwei Zeilen für „Spatz“ („Gesang für Fortgeschrittene“, „Grundlagen des Nestbaus“)](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_relateddims_innerjoin.png)

### Nicht verwandte Dimensionen verwenden Cross Joins (Überkreuzverknüpfungen)

Nicht verwandte Dimensionen (eigenständige, ohne Zusammenheftungs-Dimension) werden über Kreuz („Cross Join“) verknüpft.

Bei einem Cross Join wird jeder Wert einer Dimension mit jedem Wert der anderen Dimension kombiniert, auch wenn eine daraus resultierende Kombination in den Daten eigentlich nicht vorhanden ist. In diesem Beispiel fügt der Cross Join für jede mögliche Kombination aus „Klasse“ und „Kurs“ eine Zeile hinzu.

![Eine Visualisierung, die eine Kreuzverknüpfung von Klasse und Kurs mit Zeilen für jede Kombination aus Liedern für Fortgeschrittene/Alarmrufe 101/Fliegen für Jungvögel/Grundlagen des Nestbaus mit Kunst/Erste Hilfe/Jonglieren/Fotografie zeigt. Auf beiden Dimensions-Feldern im Zeilen-Container wird ein Symbol vom Typ „Nicht verwandt“ angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_unrelateddims_crossjoin.png)

Es ist wichtig zu erkennen, wenn es in Ihrer Analyse zu einem Cross Join kommt. Obwohl in der Ergebnistabelle für den Cross Join eine Zeile für „Gesang für Fortgeschrittene“ plus „Erste Hilfe“ vorhanden ist, gibt es in dieser Kombination von Aktivitäten in Wahrheit keine Schüler (einen Beweis dafür wird im nächsten Abschnitt in dem Beispiel zum Zusammenheften gezeigt).

Warum ist es wichtig zu erkennen, dass nicht alle Ergebnisse eines Cross Joins auf den Daten basieren? Stellen Sie sich vor, Sie möchten einen Stundenplan für Klassen und Kurse erstellen, damit es für keinen Schüler zu Konflikten kommt. Es gibt keine Schüler in den Kursen „Gesang für Fortgeschrittene“ und „Erste Hilfe“, daher können Sie dieses Ergebnis ignorieren und die Klasse und den Kurs gleichzeitig planen. Der Cross Join stellt keine Kombinationen von Werten dar, die in den Daten tatsächlich vorhanden sind.

Darüber hinaus können Cross Joins, wenn es eine hohe Kardinalität gibt (eine großen Anzahl eindeutiger Werte), die Leistung beeinträchtigen. Stellen Sie sich vor, Sie könnten jede einzelne Telefonnummer mit jeder einzelnen E-Mail-Adresse in Ihren Kontakten verknüpfen. Das Ergebnis wäre eine gewaltige Anzahl an Kombinationen, und der ganze Vorgang wäre wahrscheinlich außerordentlich zeit- und ressourcenaufwändig.

### Zusammengeheftete Dimensionen verwenden äußere Verknüpfungen

Nicht verwandte Dimensionen werden – bei Vorhandensein einer Zusammenheftungs-Dimension – per äußerer Verknüpfung verknüpft.

In diesem Beispiel stehen sowohl die Tabelle „Klassen“ als auch die Tabelle „Kurse“ zu der gemeinsam verwendeten Tabelle „Schüler“ in einer Beziehung, jedoch nicht miteinander – daher sind die Felder „Klasse“ und „Kurs“ auch nicht verwandt. Durch das Hinzufügen der Dimension „Schüler“ erkennt Tableau, welche Werte aus „Klasse“ und welche Werte aus „Kurs“ in der Analyse gegenübergestellt werden sollen. Dieses Verhalten einer äußeren Verknüpfung bezeichnen wir als _Zusammenheften_ („Stitching“).

![Eine Visualisierung, die die Ergebnisse einer äußeren Verknüpfung der inneren Verknüpfung „Schüler-Klasse“ und der inneren Verknüpfung „Schüler-Kurs“ zeigt. Auf den Feldern „Klasse“ und „Kurs“ im Zeilen-Container wird ein Symbol vom Typ „Nicht verwandt“ angezeigt. Ein Feld für „Schüler“ befindet sich auf der Eigenschaft „Farbe“ der Markierungskarte und ist nicht mit einem Symbol vom Typ „Nicht verwandt“ versehen. Nicht alle Kombinationen aus Klassen und Kursen sind aufgeführt, und es gibt Zeilen für Schüler und Kursen ohne eine Klasse.](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_stitched_outerjoin.png)

Das Zusammenheften ähnelt einer Datenverschmelzung dahingehend, dass es Zwischenergebnisse gibt, die zusammen zurückgegeben werden, um das Gesamtergebnis zu erhalten. Im Gegensatz zum Verschmelzen handelt es sich beim Zusammenheften allerdings um eine äußere Verknüpfung, nicht um einen Left Join, und es werden auf keiner Seite Werte weggelassen. Wenn es sich um eine einzige Datenquelle handelt, gibt es kein Konzept von primären oder sekundären Datenquellen. Daher wird beiden nicht miteinander in Zusammenhang stehenden Feldern die gleiche Priorität eingeräumt.

#### Zwischenergebnisse werden per äußerer Verknüpfung verbunden

Was geht in die äußere Verknüpfung für zusammengeheftete Felder ein? Für das Zusammenheftungs-Feld und jedes der nicht verwandten Felder wird nacheinander eine vorläufige innere Verknüpfung berechnet. Anschließend werden diese Zwischenergebnisse basierend auf den Werten der Zusammenheftungs-Dimension per äußerer Verknüpfung verbunden.

**Beispiel**

Eine innere Verknüpfung für Schüler und Klasse...

![Eine Ergebnistabelle für drei Werte aus „Schüler“ und drei Werte aus „Klassen“](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_stitched_inner1.png)

... und eine innere Verknüpfung für „Schüler“ und „Kurs“...

![Eine Ergebnistabelle für vier Werte aus „Schüler“ und fünf Werte aus „Kursen“](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_stitched_inner2.png)

...werden dann in „Schüler“ per äußerer Verknüpfung verbunden.

![Eine Ergebnistabelle für vier Werte aus „Schüler“, drei Werte aus „Klassen“ und fünf Werte aus „Kursen“](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_stitched_outerjoin.png)

### Zusätzliche Verknüpfungen, damit Kennzahlen beibehalten werden

Zusätzlich zur Verknüpfungslogik für Dimensionen können Kennzahlen weitere Verknüpfungen mit sich bringen. Als Beziehungen erstmals in Tableau eingeführt wurden, war eines der [Grundprinzipien, dass Kennzahlwerte nicht verloren gehen](https://www.tableau.com/de-de/blog/relationships-tableau-data-model). Dies wird auch in Datenmodellen mit Multi-Fakten-Beziehungen so beibehalten.

Die wichtigsten Details lauten:

- Kennzahlwerte werden nur nach verwandten Dimensionen aufgeschlüsselt.
- Kennzahlwerte werden bei nicht verwandten Dimensionen wiederholt.
- Dimensionswerte, die in Visualisierungen, die nur Dimensionen enthalten, wegfallen würden, können zurückgegeben werden, wenn es relevante Kennzahlwerte gibt, die ihnen zugeordnet sind.

**Hinweis**: Denken Sie daran, dass Kennzahlen Aggregationen sind. Sie werden auf der Detailgenauigkeitsebene (Granularität) berechnet, die durch die Kombination der Dimensionen in der Visualisierung festgelegt wird. Dies wird als eine Kennzahl bezeichnet, die durch eine Dimension _aufgeschlüsselt_ wird. Wenn eine Kennzahl ohne Dimensionen verwendet wird, spricht man von _tabellenbezogen_. Das bedeutet, dass der Wert der Kennzahl der vollständig aggregierte Wert ist. Sobald wir eine Dimension in der Visualisierung verwenden, wird die Kennzahl basierend auf den Dimensionswerten detaillierter aufgeschlüsselt. Der Wert einer Kennzahl in einer Analyse hängt daher vom Kontext der Dimensionen ab.

#### Verwandte Kennzahlen

Betrachten Sie die Teilmenge der Dimensionswerte, die bei einer inneren Verknüpfung der verwandten Dimensionen **Schüler** und **Klasse** zurückgegeben werden. Es gibt _drei_ Schüler-Werte: "Fink", "Rotkehlchen" und "Spatz", und _drei_ Klassen-Werte: "Gesang für Fortgeschrittene", "Grundlagen des Nestbaus" und "Fliegen für Jungvögel".

![Eine Ergebnistabelle für eine innere Verknüpfung zwischen „Schüler“ und „Klasse“](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_inner_student_class.png)

Wenn wir die Kennzahl **Länge** aus der Tabelle "Klasse" hinzufügen, sehen wir, dass alle _vier_ Kurse angezeigt werden und für "Schüler" eine Null steht. Die **Länge** jeder Klasse wird angezeigt, auf der Ebene von **Klasse**.

![Für „Schüler“ wird ein Null-Wert angezeigt, obwohl die Dimensionen per Innerer Verknüpfung verbunden sind.](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_related_measurefrombase.png)

Wenn wir stattdessen die Kennzahl **Alter** aus der Tabelle "Schüler" hinzufügen, sehen wir, dass alle _fünf_ Schüler angezeigt werden und dass es zwei Null-Werte für "Klasse" gibt. In den Ergebnissen sind alle Schüler enthalten, auch wenn sie in keiner Klasse sind. Das **Alter** jedes Schülers wird angezeigt, auf der Ebene von **Schüler**.

![Für Klassen wird ein Null-Wert angezeigt, obwohl die Dimensionen per innerer Verknüpfung verbunden sind.](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_related_measurefromshared.png)

#### Nicht verwandte Kennzahlen

Kennzahlwerte werden bei nicht verwandten Dimensionswerten wiederholt.

Wenn uns die Kennzahl **Länge** aus der Tabelle „Klasse“ und die nicht verwandte Dimension **Kurs** anschauen, ist die Kennzahl tabellenbezogen und wird über alle Dimensionswerte von **Kurs** wiederholt.

![Eine tabellenbezogene Kennzahl, die über nicht verwandte Dimensionswerte hinweg wiederholt wird](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_unrelateddim-measure.png)

Bei Vorhandensein einer Zusammenheftungs-Dimension können Kennzahlen sowohl aufgeschlüsselt als auch wiederholt werden.

Hier kommt die Kennzahl **Alter** aus der Tabelle „Schüler“ und wird auf Ebene von „Schüler“ aufgeschlüsselt. Jedes Mal, wenn ein Schüler basierend auf den Dimensionen für **Klasse** und **Kurs** wiederholt wird, wird der Wert für **Alter** wiederholt.

![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_ex_birds_unrelateddims_sharedmeasure.png)

## Problembehebung

### Aspekte beim Arbeiten mit Datenmodellen mit Multi-Fakten-Beziehungen

**Tabellenbezogene Extraktfilter**

Alle Extraktfilter für einen Extrakt eines Datenmodells mit Multi-Fakten-Beziehungen beziehen sich auf eine bestimmte Tabelle (d. h. sie sind nicht global). Aus diesem Grund können die Filterergebnisse zwischen Direkt- und Extraktverbindung unterschiedlich ausfallen.

**Berechnungen auf Zeilenebene**

Berechnungen auf Zeilenebene können sich nur auf Felder beziehen, die dieselbe vorgelagerte Basistabelle verwenden. Das heißt, dass Berechnungen auf Zeilenebene nicht über mehrere Bäume hinweg durchgeführt werden können.

**Kombinierte Felder**

Alle Felder in einem kombinierten Feld müssen eine vorgelagerte Tabelle gemeinsam verwenden. Das heißt, Sie können ein kombiniertes Feld nicht mit Feldern erstellen, die sich in unterschiedlichen Bäumen befinden.

**Sätze**

Sätze können nur mit einer Definition erstellt werden, die Felder beinhaltet, die dieselbe vorgelagerte Basistabelle verwenden. Allerdings kann in einer Visualisierung die Option „Zum Satz hinzufügen“ von einer Markierung aus verfügbar sein, wenn diese Markierung durch Felder definiert ist, die keinen Bezug zu den zum Feldern haben, die zum Definieren des Satzes verwendet wurden. Wenn Sie „Zum Satz hinzufügen“ auswählen, fügt Tableau der Satzdefinition nur die zugehörigen Felder hinzu. Dies unterscheidet sich vom Verhalten der Option „Zum Satz hinzufügen“ in Datenquellen mit einer einzigen Basistabelle, wo „Zum Satz hinzufügen“ alles hinzufügt, was die Markierung definiert.

**Validieren von Detailgenauigkeitsausdrücken vom Typ INCLUDE**

INCLUDE-LOD-Ausdrücke können nicht über nicht verwandte Felder hinweg ausgewertet werden. Da die Verwandtschaft zwischen Feldern Blatt für Blatt ausgewertet wird, ist es möglich, dass im Datenbereich oder im Berechnungseditor ein gültiger LOD-Ausdruck vorhanden ist, der im Kontext einer bestimmten Visualisierung (bei Vorhandensein einer nicht zugehörigen Dimension) ungültig wird. Wenn dies geschieht, wird das LOD-Feld rot angezeigt. Sie können den LOD-Ausdruck so ändern, dass Konflikte aufgrund nicht zugehöriger Felder beseitigt werden, oder die Struktur der Visualisierung ändern oder den LOD-Ausdruck aus der Visualisierung zu entfernen.

**Aktualisieren veröffentlichter Datenquellen**

Erstellen Sie am Besten eine Kopie einer vorhandenen veröffentlichten Datenquelle, wenn Sie beabsichtigen, diese auf ein Datenmodell mit Multi-Fakten-Beziehungen umzustellen, und nicht alle damit verbundenen Arbeitsmappen das neue Datenmodell benötigen. Die vorhandene Version der Datenquelle sollten Sie nur dann ändern, wenn all ihre Arbeitsmappen die neuen Tabellen benötigen. Veröffentlichen Sie die geänderte Datenquelle als neue Datenquelle und erstellen Sie daraus neue Arbeitsmappen. Dadurch wird verhindert, dass die vorhandenen Arbeitsmappen zur Verwendung von VDS anstelle des Datenservers konvertiert werden, wenn sie die Funktionalität nicht benötigen. Dadurch werden mögliche Leistungseinbußen vermieden.

### Behobene Probleme

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 60%;"><col></colgroup><tbody><tr><td><b>Behobenes Problem</b></td><td><b>Behoben ab</b></td></tr><tr><td><p><b>Extrakte</b></p><p><i>Lokale Datenquelle (in einer Arbeitsmappe):</i> Bei dem Versuch, eine Datenquelle mit Multi-Fakten-Beziehungen zu extrahieren, wird die Fehlermeldung „Keine solche Tabelle vorhanden“ angezeigt.</p><p><i>Veröffentlichte Datenquelle:</i> Das Extrahieren einer veröffentlichten Datenquelle mit Multi-Fakten-Beziehungen scheint erfolgreich zu sein, aber Feldwerte können vertauscht sein.</p></td><td rowspan="3"><ul><li><a href="https://www.tableau.com/de-de/support/releases/online">Tableau Cloud</a>: Ab den Produktaktualisierungen von Mitte Juli behoben. Dies gilt auch für <a href="https://public.tableau.com/app/discover">public.tableau.com</a>.</li><li><a href="https://www.tableau.com/de-de/support/releases"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>: Ab dem Wartungsupdate&nbsp;2024.2.1, veröffentlicht am 24.&nbsp;Juli 2024, behoben.</li><li><a href="https://www.tableau.com/de-de/support/releases/server">Tableau Server</a>: Ab dem Wartungsupdate&nbsp;2024.2.1, veröffentlicht am 24.&nbsp;Juli 2024, behoben.</li></ul><p>Sollten diese Probleme weiterhin in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> oder Tableau Server auftreten, führen Sie ein Update auf eine Version vom 24.&nbsp;Juli 2024 (oder später) durch.</p></td></tr><tr><td><p><b>EXCLUDE-Detailgenauigkeitsausdrücke</b></p><p>Bei Vorhandensein nicht verwandter Felder sollten nur EXCLUDE-Detailgenauigkeitsausdrücke („EXCLUDE-LODs“) validiert werden. Allerdings können EXCLUDE-LODs unter denselben Bedingungen auch fälschlicherweise als ungültig bewertet werden.</p></td></tr><tr><td><p><b>Verschachtelte Benutzerberechnungen</b></p><p>Verschachtelte Benutzerberechnungen sind in veröffentlichten Datenquellen mit einem Datenmodell mit Multi-Fakten-Beziehungen nicht verfügbar.</p></td></tr></tbody></table>

### Bekannte Probleme

**Verwandtschaftsindikatoren mit mehreren Markierungskarten**

Wenn eine Visualisierung mit mehreren Kennzahlen im Zeilen- oder Spalten-Container erstellt wird, erhält jede Kennzahl ihre eigene Markierungskarte. Die Logik, die zur Ermittlung der Zugehörigkeitsindikatoren (das Symbol „Nicht verwandt“, der Text in Quickinfos und das Warndialogfeld „Fehlende Zuordnung“) verwendet wird, liefert möglicherweise nicht die erwarteten Ergebnisse, je nachdem, welche Markierungskarte geöffnet ist. Die Visualisierung selbst wird jedoch basierend auf der Zusammengehörigkeit jedes einzelnen Feldpaares korrekt berechnet. Für dieses Verhalten ist eine Lösung geplant.

**BatchQueryProcessor**

Zur Unterstützung von Datenmodellen mit Multi-Fakten-Beziehungen muss BatchQueryProcessor aktiviert werden. Dies ist ein erwartetes Verhalten und derzeit ist keine Lösung geplant.

**Tableau Pulse**

Tableau Pulse funktioniert möglicherweise nicht mit Datenmodellen mit Multi-Fakten-Beziehungen. Möglicherweise können Sie keine Metrikdefinition erstellen, oder erstellten Metriken sind möglicherweise leer. Dies ist kein erwartetes Verhalten, es ist jedoch derzeit noch keine Lösung geplant.

**Ändern von Dimensionen mit einem Parameter**

Tableau ermöglicht es Ihnen, [Felder mithilfe eines Parameters zu tauschen](https://help.tableau.com/current/pro/desktop/de-de/parameters_swap.htm). Bei Multi-Fakten-Beziehungen jedoch schlägt der Austausch von Dimensionen mit einem Parameter ohne Rückmeldung fehl. Der Parameter und seine Berechnung können erstellt werden, und das Parametersteuerelement kann angezeigt werden, aber das Feld ändert sich nicht, wenn der Parameter geändert wird. Der Grund dafür liegt darin, wann Dimensionen auf Zuordbarkeit hin ausgewertet werden und wann Parameter in der Reihenfolge der Vorgänge ausgewertet werden.

## Andere Artikel in diesem Abschnitt