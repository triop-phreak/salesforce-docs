---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74a633744404a9dd278661c74d4e3800180f64a367cbaaed84434c97708a97fb
title: Planen der Datenquelle
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/datasource_plan.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/datasource_plan.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2c0746e433ec42d8027a5fe5e077a446450bbc7f51b08c6df254cde2f5d17fa
description: Plan a data source and choose how to combine data using relationships, joins, blends, or unions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Planen der Datenquelle

Ihre Daten befinden sich in Tableau. Wie erfolgreich Sie beim Untersuchen von Daten, Beantworten von Fragen und Erstellen von Visualisierungen für sich selbst oder andere sind, um alles zu nutzen, hängt von den zugrunde liegenden Daten ab.

Wenn Sie nur eine schnelle Untersuchung oder Ad-hoc-Analyse wünschen, können Sie eine Verbindung zu den Daten herstellen, mit ein paar Drag-and-Drop-Vorgängen Visualisierungen erstellen und die benötigten Informationen abrufen. Wenn Sie jedoch eine Analyse oder Datenquelle zur regelmäßigen Nutzung erstellen möchten, sollten Sie Ihre Maßnahmen rund um Ihre Datenquelle sorgfältig überdenken und planen.

## Tableau-Datenquellen

Bei einer Tableau-Datenquelle handelt es sich um eine Verknüpfung zwischen Ihren Quelldaten und Tableau. Sie ist im Grunde die Summe Ihrer Daten (als Live-Verbindung oder Extrakt), der Verbindungsinformationen, der Namen der Tabellen oder Blätter, die Daten enthalten, sowie der Semantik, die auf den Daten aufbaut. Zu dieser Semantik gehören z. B. die Kombination der Daten, Berechnungen, umbenannte Felder und Standardformatierungen.

Eine Tableau-_Datenquelle_ kann mehrere _Datenverbindungen_ zu verschiedenen Datenbanken oder Dateien enthalten. Die Verbindungsinformationen umfassen den Speicherort der Daten (z. B. einen Dateipfad oder einen Netzwerkspeicherort) sowie Details zur Verbindung mit Ihren Daten (z. B. Anmeldeinformationen für die Datenbank).

**Hinweis**: Die Begriffe _Datenquelle_ und _Datenverbindung_ wurden in der Vergangenheit beliebig verwendet und sind in vielen Materialien möglicherweise nicht klar voneinander abgegrenzt.  
  
Es ist auch wichtig, den Unterschied zwischen der Tableau-Datenquelle (Tableau-Zugriff auf Ihre Daten und alle möglicherweise beteiligten Anpassungen) und den Quelldaten selbst (z. B. eine Datenbank oder Excel-Tabelle) zu berücksichtigen. Die Planung einer Datenquelle als Bestandteil einer Datenbank wird in diesem Artikel nicht behandelt.

Tableau-Datenquellen können in der Arbeitsmappe eingebettet bleiben, in der sie ursprünglich erstellt wurden, oder sie können separat veröffentlicht werden. Veröffentlichte Datenquellen ermöglichen die Zentralisierung und Skalierung kuratierter Datenquellen. Weitere Informationen finden Sie unter [Bewährte Methoden für veröffentlichte Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources_about.htm).

## Kombinieren von Daten

Wenn Sie eine Einzeltabellendatenquelle haben, können Sie [eine Verbindung mit Ihren Daten herstellen](https://help.tableau.com/current/pro/desktop/de-de/basicconnectoverview.htm), die Tabelle in den Arbeitsbereich ziehen und mit dem Erstellen Ihrer Ansicht beginnen. Wenn Ihre Daten jedoch auf mehrere Tabellen oder über mehrere Datenbanken verteilt sind, müssen Sie sie kombinieren. Das Kombinieren von Daten erfolgt auf der Datenquellenseite.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Einzeldatenbank</td><td>Mehrere Datenbanken</td></tr><tr><td><ol><li value="1">Stellen Sie eine Verbindung zu Ihren Daten her. Dadurch wird eine Datenquelle erstellt.</li><li value="2">Ziehen Sie eine Tabelle oder ein Datenblatt in den Arbeitsbereich.</li><li value="3">Ziehen Sie eine zweite Tabelle oder ein zweites Blatt in den Arbeitsbereich. Entweder bildet sich eine Nudel, die angibt, dass eine automatische Beziehung gebildet wurde, oder das Dialogfeld "Beziehung bearbeiten" wird geöffnet, in dem Sie aufgefordert werden, Tableau mitzuteilen, welches Feld diese Tabellen mit den beiden Tabellen verbindet.</li><li value="4">Setzen Sie das Hinzufügen von Tabellen fort.</li></ol></td><td><ol><li value="1">Stellen Sie eine Verbindung zu Ihren Daten her. Dadurch wird eine Datenquelle erstellt.</li><li value="2">Ziehen Sie eine Tabelle oder ein Datenblatt in den Arbeitsbereich.</li><li value="3">Nachdem Sie die erste Datentabelle angezeigt haben, klicken Sie auf den Link <b>Hinzufügen</b> rechts neben der Überschrift "Verbindungen" im linken Bereich.</li><li value="4">Wechseln Sie im linken Bereich zwischen Datenverbindungen, und ziehen Sie die gewünschte Tabelle in den Arbeitsbereich. Entweder bildet sich eine Nudel, die angibt, dass eine automatische Beziehung gebildet wurde, oder das Dialogfeld "Beziehung bearbeiten" wird geöffnet, in dem Sie aufgefordert werden, Tableau mitzuteilen, welches Feld diese Tabellen mit den beiden Tabellen verbindet.</li><li value="5">Setzen Sie das Hinzufügen von Tabellen fort, und wechseln Sie nach Bedarf zwischen Datenverbindungen.</li></ol></td></tr></tbody></table>

**Hinweis:** Um Tabellen über verschiedene Datenbanken hinweg zu verbinden, müssen sie als **Datenverbindungen** innerhalb derselben Datenquelle und nicht als neue **Datenquelle** hinzugefügt werden. Datenverbindungen werden über den Link "Hinzufügen" im linken Bereich hinzugefügt. Neue Datenquellen können über das Datenmenü oder das Dropdown-Menü über das Symbol neben dem Namen der Datenquelle erstellt werden, wie in dieser Abbildung zu sehen ist:  
  
![Ein Dropdown-Menü mit der Option zum Hinzufügen einer neuen Datenquelle.](/tableau/current/de-de/pro/desktop/de-de/Img/datasource_plan_connection_vs_source.png)

### Methoden zum Kombinieren von Daten

Beziehungen sind die Standardmethode zum Kombinieren von Daten in Tableau. Beziehungen sind eine dynamische, flexible Möglichkeit, Daten aus mehreren Tabellen zur Analyse zu kombinieren. Bei Bedarf können Tabellen auch verbunden oder vereinigt werden. Datenquellen können auch verschmolzen werden. Werfen wir einen Blick auf die Optionen zum Kombinieren von Daten in Tableau und einige der Situationen, in denen jede Methode nützlich ist.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Beziehungen</td><td>Legen das Potenzial für Verknüpfungen zwischen zwei Tabellen basierend auf verknüpften Feldern fest. Sie führen keine Daten zusammen, um eine neue, feste Tabelle zu erstellen. Während der Analyse werden die relevanten Tabellen automatisch mithilfe der kontextabhängigen Verknüpfungen abgefragt, um eine benutzerdefinierte Datentabelle für diese Analyse zu generieren.<p>Behält die entsprechende Detailgenauigkeit bei, verliert keine Daten, behält entsprechende Aggregationen bei und verarbeitet NULL-Werte.</p><p>Kann über mehrere veröffentlichte Datenquellen hinweg verwendet werden.</p></td></tr><tr><td>Verknüpfungen</td><td>Führen zwei Datentabellen basierend auf einer JOIN-Klausel und dem Verknüpfungstyp zusammen, um eine neue, feste Datentabelle zu bilden. Sie werden häufig verwendet, um neue Datenspalten in derselben grundlegenden Zeilenstruktur hinzuzufügen.<p>Kann bei einigen Verknüpfungstypen zu Datenverlust führen, wenn Felder nicht in allen Tabellen vorhanden sind. Es kann zu einer Duplizierung von Daten führen, wenn sich Tabellen auf unterschiedlichen Detailebenen befinden.</p></td></tr><tr><td>Vereinigungen</td><td>Führen zwei oder mehr Datentabellen zusammen, um eine neue, feste Datentabelle zu bilden. Sie werden verwendet, um Daten über dieselbe grundlegende Spaltenstruktur anzuhängen (neue Zeilen von Daten hinzuzufügen).</td></tr><tr><td>Mischungen</td><td>Die Daten bleiben getrennt. Tableau fragt die Datenquellen unabhängig ab und visualisiert auf der Grundlage der für dieses Blatt festgelegten Verknüpfungsfelder die Ergebnisse zusammen in der Ansicht. Imitiert das Verhalten einer linken Verknüpfung und filtert möglicherweise Daten aus sekundären Datenquellen.</td></tr></tbody></table>

**Hinweis**: Es ist auch möglich, Daten mit [benutzerdefinierter SQL](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm) zu kombinieren. Meistens ist es am besten, Daten direkt im Verknüpfungsbereich oder mittels Datenverschmelzung zu kombinieren. Dies ermöglicht Tableau die größte Flexibilität bei der Optimierung. In bestimmten Szenarien kann es jedoch Gründe für die Verwendung von benutzerdefinierter SQL geben. Beachten Sie, dass dies Auswirkungen auf die Leistung haben kann, da Tableau gezwungen ist, die benutzerdefinierte SQL-Anweisung wie geschrieben auszuführen.

### Beziehungen

Beziehungen sind eine Methode zum Arbeiten mit Daten aus mehreren Tabellen, die auf freigegebenen Feldern –Spalten – zwischen diesen Tabellen basieren. Durch das Einrichten einer Beziehung wird Tableau darüber informiert, wie Zeilen zwischen Tabellen verbunden werden können. Tableau speichert diese Informationen, führt die Zeilen jedoch nicht sofort zusammen, wie dies bei einer fest einprogrammierten Verknüpfung der Fall wäre. Stattdessen werden, wenn die Visualisierung erstellt wird, die an der Analyse involvierten Felder über die Beziehung zurückverfolgt und die entsprechenden Verknüpfungen erstellt, um die korrekten Daten zurückgegeben.

Da die Daten niemals zwangsweise in eine einzelne Tabelle außerhalb des Kontexts einer Visualisierung eingebracht werden, sind Beziehungen nützlich, wenn sich die Daten auf unterschiedlichen Detailebenen oder Granularitäten befinden. Ein Beispiel dafür wäre, wenn Sie mit Daten über den täglichen Niederschlag in einer Tabelle arbeiten müssen, aber mit stündlichen Temperaturen in einer anderen.

Weitere Informationen darüber, wie Tabellen mithilfe von Beziehungen kombiniert werden, finden Sie unter [Setzen Sie Ihre Daten in Beziehung](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm).

Weitere Informationen zum Kombinieren von Tabellen mithilfe von Beziehungen finden Sie unter [Setzen Sie Ihre Daten in Beziehung](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm) und in diesen Tableau-Blogbeiträgen:

- [Relationships, Part 1: Introducing New Data Modeling in Tableau](https://www.tableau.com/de-de/blog/relationships-tableau-data-model)
- [Relationships, Part 2: Tips and Tricks](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationships, Part 3: Asking Questions Across Multiple Related Tables](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

**Hinweis**: Ab der Tableau-Version 2024.2 unterstützt das Tableau-Datenmodell Multi-Fakten-Analysen und gemeinsam genutzte Dimensionen per Multi-Fakten-Beziehungen. Weitere Informationen finden Sie unter [Informationen zu Datenmodellen mit Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm), [Wann Sie ein Multi-Fakten-Beziehungsmodell verwenden sollten](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_when_to_use.htm) und [Erstellen eines Datenmodells für Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_build.htm).

### Verknüpfen

Das Verknüpfen ist eine Methode zum Zusammenführen von Tabellen, die über gemeinsame Felder verbunden sind. Das Ergebnis einer Datenzusammenführung mithilfe einer Verknüpfung ist eine Tabelle, die horizontal durch das Hinzufügen von Datenspalten erweitert wird.

![Hell- und dunkelviolette Balken veranschaulichen die Kombination von Daten mithilfe einer Verknüpfung.](/tableau/current/de-de/pro/desktop/de-de/Img/visual_join.png)

Weitere Informationen zum Verknüpfen von Daten in Tableau finden Sie unter [Verknüpfen Ihrer Daten](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.htm).

### Datenverschmelzung

Bei der Datenverschmelzung werden Daten aus einer so genannten primären Datenquelle mit gemeinsamen Feldern aus einer oder mehreren sekundären Datenquellen kombiniert.

Die Datenverschmelzung ist nützlich, wenn:

- Sie die Konfiguration der Datenquelle für jede Arbeitsblatt ändern müssen
- Sie Datenbanken kombinieren möchten, die Beziehungen oder Verknüpfungen nicht zulassen (z. B. Cube-Datenquellen).

Das Ergebnis einer Datenzusammenführung mithilfe einer Datenverschmelzung ist eine virtuelle Tabelle, die horizontal durch das Hinzufügen von Datenspalten erweitert wird. Die Daten aus jeder Datenquelle werden auf eine gemeinsame Ebene aggregiert, bevor sie gemeinsam in der Visualisierung angezeigt werden.

![Violette und blaue Balken veranschaulichen die Kombination von Daten mittels einer Datenmischung.](/tableau/current/de-de/pro/desktop/de-de/Img/visual_blend.png)

Weitere Informationen zur Funktionsweise und Anwendung der Datenverschmelzung in Tableau finden Sie unter [Verschmelzen von Daten](https://help.tableau.com/current/pro/desktop/de-de/multiple_connections.htm).

### Vereinigung

Beim Vereinigen handelt es sich um eine Methode zum Anhängen von Werten (Zeilen) an Tabellen. Sie können Tabellen vereinigen, wenn sie über die gleichen Spalten verfügen. Das Ergebnis einer Datenzusammenführung mithilfe einer Vereinigung ist eine virtuelle Tabelle, die über die gleichen Spalten verfügt, jedoch vertikal durch das Hinzufügen von Datenzeilen erweitert wird.

![Hell- und dunkelviolette Balken veranschaulichen die Kombination von Daten mittels einer Vereinigung.](/tableau/current/de-de/pro/desktop/de-de/Img/visual_union.png)

Sie können Tabellen auf folgende Weise vereinigen: manuell oder über eine Suche mit Platzhaltern. Weitere Informationen zum Vereinigen von Daten mithilfe einer dieser Methoden in Tableau finden Sie unter [Vereinigen von Daten](https://help.tableau.com/current/pro/desktop/de-de/union.htm).

## Hinweise zu Tableau-Datenquellen

Stellen Sie vor allem sicher, dass Sie sich über den Zweck der Datenquelle im Klaren sind. Eine umfassende Datenquelle („Catch-All“) für eine Vielzahl von Benutzern, die unterschiedliche Fragen haben, wird anders aufgebaut als eine für einen spezifischen Zweck konzipierte Datenquelle, die auf Leistung optimiert ist. Es ist wichtig, Ihr Ziel von Anfang an zu kennen.

Unter Berücksichtigung dieses Ziels müssen sie mehrere Elemente berücksichtigen und planen, bevor Sie eine Datenquelle in Tableau erstellen:

- Speicherort und Zugriff
- Form und Reinheit
- Das Datenmodell und die Kombination von Daten
- Semantik und Anpassung
- Skalierbarkeit, Sicherheit und Auffindbarkeit
- Leistung und Aktualität

#### Speicherort und Zugriff

Der Speicherort Ihrer Daten kann ganz simpel sein, wie zum Beispiel eine einzelne Excel-Datei oder eine Google Tabelle, oder überaus komplex, wie zum Beispiel mehrere Datenbanken mit verschiedenen Technologien. Der Zugriff kann auch spezifische Treiber oder Connectoren für eine Datenbank oder Anmeldeinformationen für einen Datenbankserver beinhalten.

**Zu berücksichtigende Fragen:**

- Haben die richtigen Tableau-Benutzer Zugriff und Berechtigungen auf die Daten und auf Tableau?
- Welches Benutzerkonto sollte verwendet werden, um sich bei der Datenbank anzumelden?
- Wird Benutzerfilterung oder [Sicherheit auf Zeilenebene](https://help.tableau.com/current/server/de-de/rls_bestpractices.htm) benötigt?
- Sind die Quelldaten vor Ort oder in der Cloud?
    - Dies kann [Auswirkungen haben, wenn die Daten in Tableau Cloud veröffentlicht werden](https://help.tableau.com/current/online/de-de/to_publish.htm#tableau-online-data-connection-support).
- Gibt es [Verwenden von Connectoren, die von Tableau bereitgestellt werden](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm)?
- Gibt es Einschränkungen für diese Datenbank (unterstützt sie alle Funktionen, die Sie zu verwenden hoffen)?

#### Form und Reinheit

Möglicherweise verfügt Ihre Organisation bereits über gut strukturierte Daten, mit denen Sie eine Verbindung herstellen können, oder über ETL-Prozesse, die Sie verwenden können. Alternativ können Sie Tableau Prep Builder verwenden, um Bereinigungs- und Formatierungsvorgänge durchzuführen, um Ihre Daten in ein brauchbares Format zu konvertieren.

**Zu berücksichtigende Fragen:**

- Sind die Daten für die Verwendung mit Tableau gut strukturiert?
- Sollten [Tableau Prep Builder](https://help.tableau.com/current/prep/de-de/prep_clean.htm) und Tableau Prep Conductor zum Bereinigen und [Automatisieren](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm) von Datenvorbereitungsschemas verwendet werden?
- Welche Berechnungen oder Änderungen sollten nach Möglichkeit nativ in Tableau durchgeführt werden?
- Sind manche dieser Daten nicht erforderlich? Fehlen Daten?

#### Das Datenmodell und die Kombination von Daten

Tableau muss wissen, wie die Daten abgefragt werden, die vom [Das Tableau-Datenmodell](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel.htm) übermittelt werden. Wenn die Daten aus mehreren Tabellen stammen, müssen die Daten kombiniert werden. Zu den Methoden für das Kombinieren von Daten zählen Beziehungen, Verknüpfungen, Vereinigungen und Verschmelzungen.

**Zu berücksichtigende Fragen:**

- Sind die Daten auf mehrere Systeme verteilt?
- Wie können Sie die einzelnen Datentabellen am besten kombinieren?

#### Metadaten und Anpassung

Daten werden oft auf eine Weise gespeichert, die für eine Person nicht einfach zu verwenden ist. Beispielsweise kann es sein, dass Standardfeldnamen unhandlich sind, Definitionen von Abkürzungen oder Codes fehlen oder gängige Berechnungen nicht in den zugrunde liegenden Daten enthalten sind. Das Erstellen einer semantischen Ebene mit diesen Informationen kann das Verständnis und die Verwendung der Daten erheblich vereinfachen.

**Zu berücksichtigende Fragen:**

- Welche Berechnungen sollten hinzugefügt werden?
- Sind die Tabellen- und Feldnamen verständlich?
- Sind die Standardeinstellungen für die Felder nützlich, oder sollten sie angepasst werden?
- Gibt es Anpassungen, die vorgenommen werden sollten, um [Tableau Catalog](https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm#add-or-edit-descriptions) zu unterstützen?  
    _Beachten Sie, dass „Erklär die Daten“ derzeit keine Datenquellen mit mehreren Tabellen unterstützt._

#### Skalierbarkeit, Sicherheit und Auffindbarkeit

Eine Datenquelle kann in der Arbeitsmappe bleiben, in der sie erstellt wurde – eine [eingebettete Datenquelle](https://help.tableau.com/current/server/de-de/permissions.htm#data-access-for-published-tableau-data-sources) –, oder sie kann unabhängig von einer Analyse als eigenständiges Inhaltsobjekt in Tableau Server oder Tableau Cloud veröffentlicht werden. Diese Zentralisierung veröffentlichter Datenquellen hat den zusätzlichen Vorteil von Sicherheit und Skalierung, sodass mehrere Benutzer auf eine konsistente Datenquelle zugreifen können. Veröffentlichte Datenquellen können auch die Vorteile von Tableau Catalog und der Empfehlungen nutzen [und eine zentrale verlässliche Datenquelle](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm) für eine Organisation bereitstellen.

**Zu berücksichtigende Fragen:**

- Soll die Datenquelle in der Arbeitsmappe eingebettet bleiben?

_(Bei den folgenden Fragen wird davon ausgegangen, dass die Datenquelle veröffentlicht wird.)_

- Wo wird die Datenquelle veröffentlicht?
- Wem gehört die Datenquelle?
- Welche [Authentifizierung](https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm) und [Berechtigungen](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_permissions_add.htm) sollte sie aufweisen?
- Wird sie [zertifiziert](https://help.tableau.com/current/server/de-de/datasource_certified.htm)?

#### Leistung und Aktualität

Darüber hinaus können Tableau-Datenquellen Live-Verbindungen zu den Quelldaten sein, oder die Daten können als ein aktualisierbares Extrakt kopiert werden. Extrakte können die Analyseleistung steigern oder Ressourcenabflüsse für Datenbanksysteme verhindern.

**Zu berücksichtigende Fragen:**

- Soll die Datenverbindung live oder ein [Extrakt](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm) sein?
- Wird es einen Aktualisierungszeitplan geben, wenn sie extrahiert wird? ([Tableau Server](https://help.tableau.com/current/server/de-de/data_fresh_section.htm) | [Tableau Cloud](https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm))
- Muss beim Veröffentlichen in Tableau Cloud [Tableau Bridge](https://help.tableau.com/current/online/de-de/qs_refresh_local_data.htm) verwendet werden?

### Erstellen von Qualitätsdatenquellen

Es gibt eine Menge Elemente, die in eine gut gestaltete und leistungsfähige Datenquelle einfließen. Sie müssen Ihren ersten Versuch jedoch nicht veröffentlichen. Wie das Erstellen einer guten Visualisierung kann das Erstellen einer Datenquelle ein fortlaufender Prozess sein. Versuchen Sie Ihr Glück bei der Kombination der Ihres Erachtens nötigen Daten, und prüfen Sie dann, ob Sie die gewünschte Visualisierung erstellen können. Sie können jederzeit zurückgehen und eine neue Berechnung schreiben oder eine andere Datentabelle einbeziehen. Führen Sie einige Benutzertests durch, und fragen Sie einen Kollegen, ob er Ihre Feldnamen herausfinden kann.

Natürlich ist es am besten, nur Datenquellen zu veröffentlichen, auf die Sie vertrauen, und nur die zu zertifizieren, die eine Qualitätsprüfung bestanden haben. Benutzer sollten Ihrer veröffentlichten Datenquelle vertrauen können.

## Andere Artikel in diesem Abschnitt