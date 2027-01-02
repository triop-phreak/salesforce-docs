---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24ce87f30a87cbdc2c92c1642209e3f4c2f927b16411f1c461b44bcee94922b6
title: Erstellen eines Datenmodells für Multi-Fakten-Beziehungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/datasource_mfr_build.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/datasource_mfr_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f276c5e0e43b32bf0fa79b473cfe1519c4147cd203195d4a26a2f731354527e
description: Build a multi-fact relationship data model using multiple base tables connected by shared tables.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Datenmodells für Multi-Fakten-Beziehungen

Bei der Analyse geht es oft darum, Datentabellen zusammenzuführen, die zwar keine direkte Beziehung zueinander haben, sich aber beide auf dieselben, gemeinsamen Informationen wie beispielsweise ein Datum oder einen Ort beziehen. Diese Art der Analyse wird manchmal als Multi-Fakten-Analyse mit gemeinsamen Dimensionen bezeichnet.

Um diese Art von Analysen in Tableau durchzuführen, müssen Sie eine Datenquelle erstellen, die mehrere Basistabellen verwendet, welche durch gemeinsam genutzte Tabellen verbunden sind.

- _Basistabellen_ sind die Tabellen ganz links im Datenmodell auf der Registerkarte „Datenquelle“. Wie Sie entscheiden, welche Tabellen als Basistabellen zu verwenden sind, erfahren Sie unter [Wann Sie ein Multi-Fakten-Beziehungsmodell verwenden sollten](https://help.tableau.com/current/public/desktop/de-de/datasource_mfr_when_to_use.htm).
- _Gemeinsam genutzte Tabellen_ sind nachgelagerte Tabellen mit mehreren eingehenden Beziehungen. Diese Tabellen enthalten Felder, die nicht miteinander verbundene Felder während der Analyse in einer Visualisierung verbinden können. Beispiele für Tabellen, die für gewöhnlich gemeinsam verwendet werden, wären Datum und Ort.

## Erstellen des Modells

Das Erstellen eines Datenmodells mit Multi-Fakten-Beziehungen entspricht im Wesentlichen dem Erstellen jeder anderen Datenquelle, die Beziehungen verwendet, umfasst jedoch zwei zusätzliche Teile: zusätzliche Basistabellen und mehrere eingehende Beziehungen zu gemeinsam genutzten Tabellen.

1. [Stellen Sie eine Verbindung zu Ihren Daten her](https://help.tableau.com/current/pro/desktop/de-de/basicconnectoverview.htm). Sie können [Mehrere Datenverbindungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_plan.htm#tableau-data-sources) verwenden, wenn sich Ihre Tabellen nicht alle in derselben Datenbank befinden.
2. Ziehen Sie eine Tabelle auf die Arbeitsfläche, um die erste Basistabelle zu erstellen.
3. Ziehen Sie eine weitere Tabelle aus dem linken Bereich in den Ablagebereich Neue Basistabelle.
    
    ![die Arbeitsfläche zur Datenmodellierung mit einer vorhandenen Basistabelle und einem Ablagebereich für eine neue Basistabelle](/tableau/current/de-de/public/desktop/de-de/Img/mfr_new_base_table.png)
    
    Tableau zeigt eine Warnung an, dass Sie ein Datenmodell mit mehreren Basistabellen erstellen. Wir empfehlen, nur dann ein Modell mit mehreren Basistabellen einzurichten, wenn Ihre Daten dies erfordern. Andernfalls verwenden Sie ein Modell mit einer einzigen Basistabelle, um die Komplexität zu vermeiden, die ein Modell mit mehreren Basistabellen mit sich bringt.
    
    ![ein Datenmodell mit zwei Basistabellen, eine mit einer Warnung für mehrere Basistabellen](/tableau/current/de-de/public/desktop/de-de/Img/mfr_multi_base_table_warning.png)
4. Ziehen Sie ein weiteres Feld auf die Arbeitsfläche und verknüpfen Sie es mit einer der Basistabellen. [Konfigurieren Sie bei Bedarf jede Beziehung](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm#erstellen-und-definieren-von-beziehungen).
    
    ![eine nachgelagerte Tabelle wird zum Datenmodell hinzugefügt](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_downstream.png)
5. Zeigen Sie mit der Maus auf die noch nicht verknüpfte Basistabelle, damit ein Pluszeichen (liebevoll „Fleischbällchen“ genannt) eingebelndet wird.
    
    ![die Clubs-Basistabelle mit einem Cursor darüber und dem Pluszeichen „Fleischbällchen“](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_meatball_base.png)
6. Ziehen Sie das Pluszeichen-Symbol auf die freigegebene Tabelle, um eine neue eingehende Beziehung (auch „Nudel“ genannt) zu erstellen.
    
    ![ein Fleischbällchen, das eine neue Nudel zu einem vorhandenen nachgelagerten Tisch zieht](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_meatball.png)
7. _Optional:_ Fügen Sie weitere Downstream-Tabellen und Basistabellen hinzu. Klicken und ziehen Sie das Pluszeichen-Symbol, um nach Bedarf gemeinsame Tabellen zu erstellen.

**Hinweis**: Anstatt mit den Basistabellen zu beginnen, können Sie auch zuerst ein Modell mit einer einzelnen Basistabelle erstellen und später weitere Basistabellen hinzufügen.

## Erkunden Sie das Modell

Ein Datenmodell mit mehreren Basistabellen wird mit Beziehungen erstellt, aber nicht alle Tabellen sind im gleichen Maße miteinander verknüpft. Jede Basistabelle definiert eine _Baum_, die alle Tabellen enthält, die mit dieser Basistabelle in Zusammenhang stehen, entweder direkt oder nachgelagert zu einer verwandten Tabelle. Gemeinsam genutzte Tabellen sind in mehreren Bäumen vorhanden. Weitere Informationen zu Verwandtschaftsgraden finden Sie unter [Über Datenmodelle mit Multi-Fakten-Beziehungen](https://help.tableau.com/current/public/desktop/de-de/datasource_mfr_multiple_base_tables.htm).

Wenn Sie ein Modell mit mehreren Basistabellen anzeigen, stehen Ihnen verschiedene Optionen zum Erkunden und Verwalten des Datenmodells zur Verfügung. Diese Optionen sind besonders nützlich, wenn ein Datenmodell komplex ist.

![ein Datenmodell mit vier Basistabellen und mehreren gemeinsam genutzten Tabellen sowie nicht gemeinsam genutzten nachgelagerten Tabellen](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_complex_model.png)

Ein Beispiel für ein komplexes Datenmodell mit vier Basistabellen, mehreren gemeinsam genutzten Tabellen und nachgelagerten Tabellen. Die nachgelagerten Tabellen werden von den Basistabellen sowohl gemeinsam als auch nicht gemeinsam genutzt.

Mit 2024.2 wurden einige neue Layoutdetails für das Datenmodell eingeführt. In einem Datenmodell mit Multi-Fakten-Beziehungen werden Beziehungen gebündelt, damit sich besser verfolgen lässt, über wie viele eingehende Beziehungen eine Tabelle verfügt. Gemeinsam genutzte Tabellen (und nachgelagerte gemeinsam genutzte Tabellen) werden mit einer dickeren Umrandung als nicht gemeinsam genutzte Tabellen dargestellt.

### Terminologie

Tabellen in einem Datenmodell mit mehreren Basistabellen haben bestimmte Rollen. Basistabellen und gemeinsam genutzte Tabellen sind die einzigen Tabellen, die in einem Datenmodell mit Multi-Fakten-Beziehungen vorhanden sein müssen. (Ohne mehrere Basistabellen ist es kein Datenmodell mit Multi-Fakten-Beziehungen. Ohne eine gemeinsam genutzte Tabelle, die die Basistabellen verbindet, ist es kein gültiges Datenmodell.)

Aufgrund der oftmals komplexen Natur dieser Modelle ist es nützlich, über eine gemeinsame Terminologie zu verfügen:

- _Basistabellen_ befinden sich ganz links und haben keine eingehenden Beziehungen.
    - In diesem Beispiel sind „Inventar“, „Marketing“, „Umsatz“ und „Support“ die Basistabellen.
- _Unterbasistabellen_ liegen zwischen einer Basistabelle und einer gemeinsam genutzten Tabelle.
    - In dem Beispiel wäre „Teile“ eine Unterbasistabelle.
- _Gemeinsam genutzte Tabellen_ verfügen über mehrere eingehende Beziehung.
    - In dem Beispiel sind „Produkte“, „Termine“, „Kunde“ und „Lieferant“ gemeinsam genutzte Tabellen.
- _Nachgelagert gemeinsam genutzte Tabellen_ haben genau eine eingehende Beziehung und irgendwo vorgelagert eine gemeinsam genutzte Tabelle.
    - In dem Beispiel sind „Unterkategorie“ und „Kategorie“ gemeinsam genutzte Tabellen in nachgelagerter Richtung.
- _Nachgelagert nicht gemeinsam genutzte Tabellen_ haben genau eine eingehende Beziehung und keine gemeinsam genutzten Tabellen in vorgelagerter Richtung.
    - In dem Beispiel gibt es keine gemeinsam genutzten Tabellen in nachgelagerter Richtung.

![Ein Datenmodell, das die Begriffe „Basistabelle“, „Unterbasistabelle“, „Nachgelagert nicht gemeinsam genutzte Tabelle“, „Gemeinsam genutzte Tabelle“ und „Nachgelagert gemeinsam genutzte Tabelle“ darlegt.](/tableau/current/de-de/public/desktop/de-de/Img/mfr_terminology.png)

Testen Sie Ihr Verständnis: Identifizieren Sie die Tabellentypen in der Beispieldatenquelle

![ein Datenmodell mit vier Basistabellen und mehreren gemeinsam genutzten Tabellen sowie nicht gemeinsam genutzten nachgelagerten Tabellen](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_complex_model.png)

- **Basistabellen**: Inventar, Marketing, Umsatz und Support
- **Unterbasistabelle:** Teile
- **Gemeinsam genutzte Tabellen:** Produkte, Termine, Kunde und Lieferant
- **Nachgelagert gemeinsam genutzte Tabellen:** Unterkategorie und Kategorie
- **Nachgelagert nicht gemeinsam genutzte Tabellen:** Keine

### Einen Beziehungsbaum identifizieren

Bewegen Sie den Mauszeiger über eine Tabelle, um die zugehörigen Tabellen hervorzuheben. Tableau hebt den Baum für diese Tabelle hervor und macht nicht verwandte Tabellen blasser.

![das komplexe Modell, wobei der Baum einer Basistabelle hervorgehoben und die anderen Tabellen abgeblendet sind](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_highlightedtree.png)

Der Baum mit der Basistabelle „Marketing“ besteht aus zwei gemeinsam genutzten Tabellen, „Termine“ und „Produkte“, sowie den nachgelagerten gemeinsam genutzten Tabellen „Unterkategorie“ und „Kategorie“.

### Beziehungsdetails anzeigen

Bewegen Sie den Mauszeiger über eine Beziehung oder ein Bündel von Beziehungen, um die Details in einer QuickInfo anzuzeigen.

![Ein dreifaches Nudel-Bündel mit einem Tooltip, der eine Zeile für die Details jeder Beziehung enthält](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_noodle_bundle.png)

Die eingehenden Beziehungen zur Produkttabelle umfassen drei einzelne Beziehungen zu den Basistabellen „Inventar“, „Marketing“ und „Verkauf“.

### Eine Beziehung auswählen

Wenn eine Beziehung ausgewählt ist, wird sie im Arbeitsbereich blau hervorgehoben, und ihre Details werden im Bereich „Tabellendetails“ angezeigt. Im Bereich „Tabellendetails“ können Sie [die Beziehungsklausel prüfen oder ändern](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm#create-a-relationship).

Es gibt mehrere Möglichkeiten, eine Beziehung auszuwählen.

- Klicken Sie auf der Arbeitsfläche auf eine Beziehungslinie („Nudel“). Jede Beziehung hat eine anklickbare Zone, die nur diese Nudel auswählt.
- Klicken Sie mit der rechten Maustaste oder bei gedrückter Ctrl-Taste auf eine Tabelle auf der Arbeitsfläche, um das Menü zu öffnen. Wählen Sie die Option Beziehung auswählen, und wählen Sie dann die gewünschte Tabellenbeziehung aus.
- Klicken Sie im Arbeitsbereich auf ein Bündel von Beziehungen, um eine permanente Quickinfo anzuzeigen. (Zeigen Sie mit der Maus auf ein Bündel, damit die Quickinfo eingeblendet wird, und klicken Sie, damit sie dauerhaft angezeigt wird.). Wählen Sie dann eine Zeile in den Tooltip-Details aus, um diese Beziehung im Modell hervorzuheben.
- Öffnen Sie das Menü in der Symbolleiste des Bereichs „Tabellendetails“ und wählen Sie die gewünschte Beziehung aus. Sie können dieses Menü auch verwenden, um eine bestimmte Tabelle auszuwählen und deren Vorschau im Bereich anzuzeigen.
    
    ![das Menü im Bereich „Tabellendetails“](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_table_details_menu.png)

### Mit Basistabelle vertauschen

Zwischentabellen in einer Beziehung zwischen einer Basistabelle und gemeinsam genutzten Tabellen bieten Ihnen die Möglichkeit, die nachgelagerte Tabelle mit der Basistabelle zu vertauschen. Dies ist eine rein visuelle Änderung, die das konzeptionelle Verständnis erleichtern soll, und ändert nicht die Struktur des Datenmodells.

Klicken Sie mit der rechten Maustaste oder bei gedrückter Ctrl-Taste auf eine nachgelagerte Tabelle und wählen Sie Mit Basistabelle (Tabellenname) vertauschen. Die Option zum Vertauschen ist außerdem nur in der nachgelagerten Tabelle vorhanden, nicht jedoch in der Basistabelle.

Die Option zum Vertauschen ist nicht für Tabellen verfügbar, bei denen sich das Datenmodell durch Vertauschen ändern würde (wie zum Beispiel gemeinsam genutzte Tabellen oder nachgelagerte gemeinsam genutzte Tabellen). Nur Tabellen, die nachgelagert nicht gemeinsam genutzt werden, oder Unterbasistabellen können mit Basistabellen ausgetauscht werden.

#### _Beispiel_

In diesem Beispiel können die Tabellen **Saloninfo** und **Eisverkauf** ausgetauscht werden, ohne die grundlegende Struktur des Datenmodells zu ändern. Ein Tausch mit anderen Tabellen ist nicht möglich.

- Der Eisverkauf hängt sowohl mit den Saloninformationen als auch mit der gemeinsamen Datumstabelle zusammen.
- Die Saloninformationen beziehen sich sowohl auf den Eisverkauf als auch auf die gemeinsam genutzte Standorttabelle.
- Das Wetter hängt mit den beiden gemeinsamen Tabellen „Datum“ und „Ort“ zusammen.

Diese beiden Modelle sind konzeptionell gleichwertig:

![zwei Versionen äquivalenter Datenmodelle, bei denen eine Basistabelle und ihre nachgelagerte, nicht gemeinsam genutzte Tabelle vertauscht werden](/tableau/current/de-de/public/desktop/de-de/Img/mfr_swapbase_icecream.png)

### Ausblenden einer Basistabelle

Sie können einen Beziehungspfad oder -baum auch auf nur seine Basistabelle reduzieren, um die Ansicht des Datenmodells vorübergehend zu vereinfachen.

Klicken Sie auf die Schaltflächen „Reduzieren“ ![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_icon_collapse.png) oder „Erweitern“ ![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_icon_expand.png) in einer Basistabelle, um den gesamten Baum auszublenden bzw. zu erweitern. Alternativ können Sie mit der rechten Maustaste oder bei gedrückter Ctrl-Taste auf eine nachgelagerte Tabelle klicken und Diesen Pfad ausblenden oder Andere Pfade ausblenden wählen. Diese Option ist für gemeinsam genutzte Tabellen oder für Tabellen, die gemeinsam genutzten Tabellen nachgelagert sind, nicht verfügbar.

Das Reduzieren eines Baums auf seine Basistabelle ist rein visuell und löst keine Warnung „Nicht verknüpfte Tabellen“ aus. Ein reduzierter Pfad wird durch eine Basistabelle mit einer gestapelten Tabelle und einer Schaltfläche „Erweitern“ angezeigt. Das Reduzieren wirkt sich auf alle Tabellen und Beziehungen aus, die nur für diesen Baum relevant sind. Daher werden Tabellen, die mit einem nicht reduzierten Pfad gemeinsam genutzt werden, auch nicht ausgeblendet.

Verwenden Sie die Schaltfläche „Erweitern“ ![](/tableau/current/de-de/public/desktop/de-de/Img/mfr_icon_expand.png), um die Basistabelle und alles im Baum erneut zu öffnen.

![der Baum der Support-Basistabelle wird ein- und ausgeblendet](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_collapsetree_gif.gif)

## Problembehebung

### Erstellen einer einzelnen Datenquelle

Alle Tabellen müssen in irgendeiner Weise mit der gesamten Datenquelle verknüpft sein. Wenn Tabellen vorhanden sind, die nicht mit dem Gesamtdatenmodell in Zusammenhang stehen, wird eine Warnung angezeigt. Die Warnung bleibt so lange bestehen, bis keine Tabellen oder Bäume mehr vollständig vom Rest des Datenmodells getrennt sind. Wenn die Warnung aktiv ist, kann die Datenquelle nicht veröffentlicht werden und Sie können die Datenquelle nicht in einer Analyse verwenden.

Sie können die Benachrichtigung öffnen und Nicht zugeordnete Tabellen visuell trennen festlegen, um festzustellen, welche Tabellen die Benachrichtigung ausgelöst haben. Diese Option ist nützlich, wenn Sie ein komplexes Modell haben und ermitteln müssen, welche Tabelle oder Tabellen noch nicht mit dem Rest des Datenmodells verknüpft sind.

#### _Beispiel_

In den unter [Ein Modell bauen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_build.htm#Build) aufgeführten Schritten wird in Schritt 4 eine Benachrichtigung angezeigt, bevor eine Beziehung zum Verbinden der zweiten Basistabelle hinzugefügt wird.

![Eine Warnmeldung wegen einer nicht zugehörigen Tabelle](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_unrelated_alert.png)

Bei Festlegen von Nicht verknüpfte Tabellen optisch trennen auf „Ein“ wird die Tabelle **Vereine** unterhalb der Linie Nicht verknüpfte Tabellen verschoben. Durch Verknüpfen von **Vereine** mit **Studenten** wird die Warnmeldung aufgelöst.

![Ein Datenmodell mit einer nicht verknüpften Tabelle unter einer gepunkteten roten Linie mit der Beschriftung „Nicht verknüpfte Tabellen“](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_visuallyseparate.png)

#### Einen Zyklus auflösen

Auch wenn einige Tabellen nicht direkt miteinander in Beziehung stehen, muss das gesamte Datenmodell ein stimmiges Ganzes bilden. In diesem Beispiel definiert jede Basistabelle einen Baum, es gibt jedoch keine gemeinsam genutzte Tabelle, die sie alle verbindet. Dies ist kein gültiges Modell für die Analyse.

![Ein Datenmodell mit zwei Basistabellen, deren jeweilige Bäume sich nicht überschneiden](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_unrelated1.png)

Die beiden Gruppen verwandter Tabellen müssen über eine gemeinsame Tabelle kombiniert werden …

![Dasselbe Datenmodell, jetzt verbunden mit einer gemeinsamen Tabelle](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_unrelated2.png)

... oder das Datenmodell muss als zwei separate Datenquellen erstellt werden.

![Dasselbe Datenmodell, aufgeteilt in zwei Datenquellen](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_unrelated3.png)

### Einschränkungen des Datenmodells

Einige Beziehungspfade zwischen Tabellen werden in einem mehrbasigen Tabellenmodell nicht unterstützt. Wenn Sie beim Versuch, eine zweite eingehende Beziehung für eine Tabelle zu erstellen, das „Fleischbällchen“ nicht löschen können, stellen Sie sicher, dass die Struktur, die Sie erstellen möchten, in Tableau unterstützt wird. Beispiele für nicht unterstützte Modelle:

#### Zyklen

Zyklen, bei denen es mehr als einen Beziehungspfad von einer vorgelagerten Tabelle zur gleichen nachgelagerten Tabelle gibt, werden nicht unterstützt. Diese nicht unterstützte Struktur wird manchmal als „Fliege“ bezeichnet. Um diese Art von Beziehung zwischen Tabellen in Tableau zu modellieren, verwenden Sie mehrere Basistabellen anstelle einer Bowtie, indem Sie die nachgelagerte Tabelle in eine andere Basistabelle konvertieren.

![Ein Bowtie-Diagramm („Fliegen-Struktur“) und ein weiteres Diagramm, bei dem die nachgelagerte Tabelle in eine zusätzliche Basistabelle geändert wurde](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_bowtie_tableauified.png)

Das Datenmodell muss ein _gerichteter azyklischer Graph_ sein. Dies bedeutet, dass jede eingehende Beziehung zu einer Tabelle bis zu einer anderen Basistabelle nachvollziehbar sein muss.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col></colgroup><tbody><tr><td><b>Wird nicht unterstützt.</b> Tabelle X weist zwei eingehende Beziehungen auf, die beide aus Tabellen stammen, die der Basistabelle A nachgelagert sind.</td><td><b>Wird unterstützt</b>. Die Tabellen S und T haben beide mehrere eingehende Beziehungen, aber stammen aus verschiedenen Basistabellen.</td><td><b>Wird unterstützt</b>. Obwohl es optisch so aussehen mag, als ob ein Zyklus vorliegt, können die eingehenden Beziehungen sowohl für Tabelle S als auch für Tabelle T auf unterschiedliche Basistabellen zurückgeführt werden.</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_build_cycle1.png" alt="nicht unterstütztes Datenmodell aufgrund eines Zyklus"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_build_cycle2.png" alt="unterstütztes Datenmodell mit einer „Fliege“, die in eine zweite Basistabelle konvertiert wurde"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/mfr_build_cycle3.png" alt="ein unterstütztes Datenmodell mit eingehenden Beziehungen zu gemeinsam genutzten Tabellen, die auf verschiedene Basistabellen zurückführbar sind"></td></tr></tbody></table>

#### Verschachtelte gemeinsam genutzte Tabellen

Verschachtelte gemeinsam genutzte Tabellen werden nicht unterstützt. Alle Tabellen, die einer gemeinsam genutzten Tabelle (einer Tabelle mit mehreren eingehenden Beziehungen) nachgelagert sind, können nur eine eingehende Beziehung haben.

![nicht unterstütztes Modell mit einer gemeinsam genutzten, verschachtelten Tabelle](/tableau/current/de-de/public/desktop/de-de/Img/mfr_build_nestedshared.png)

Wird nicht unterstützt. Tabelle T ist einer gemeinsam genutzten Tabelle nachgelagert und kann keine weitere eingehende Beziehung empfangen.