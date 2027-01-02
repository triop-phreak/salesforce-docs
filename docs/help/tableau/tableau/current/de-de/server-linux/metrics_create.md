---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe077699d9a10e6643be7b451354d86261edddf11fe681aa8aa243773fee5900
title: Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/metrics_create.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/metrics_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 643c8f97f02c978f111b1959cd7aba4bb9f5c1d14b1c351e8ec0e39f223f909c
description: Create and troubleshoot the retired legacy metrics feature.
products:
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)

## Abschaffung veralteter Metriken

In diesem Artikel geht es um das alte Metrikfeature von Tableau, das in Tableau Cloud im Februar 2024 und in Tableau Server in der Version 2024.2 eingestellt wurde. Im Oktober 2023 hat Tableau die Möglichkeit zum Einbetten von alten Metriken in Tableau Cloud und in Tableau Server in der Version 2023.3 eingestellt.

Tableau Pulse führt eine neue Möglichkeit zum Verfolgen von Metriken ein. Mit Tableau Pulse werden die von Ihnen erstellten Metriken verwendet, um Erkenntnisse über Ihre Daten zu generieren. Diese Dateneinblicke werden direkt an Benutzer gesendet, die die Metriken befolgen, sodass sie sich über Änderungen an ihren Daten in ihrem Arbeitsablauf informieren können. Weitere Informationen finden Sie unter [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm).

Wenn Sie alte Metriken behalten möchten, notieren Sie sich die Datenquelle, das Maß und die Zeitdimension für diese Metriken und erstellen Sie sie in Tableau Pulse neu. Ältere Metriken werden nicht automatisch zu Tableau Pulse migriert.

Metriken bieten Ihnen die Möglichkeit, sich schnell über Ihre Daten auf dem Laufenden zu halten. Da Metriken automatisch aktualisiert werden und ihr aktueller Wert in der Raster- und Listenansicht Ihres Inhalts angezeigt wird, können Sie alle wichtigen Zahlen in Sekundenschnelle überprüfen.

![Raster von Gewinnkennzahlen mit "gutem" und "schlechtem" Status](/tableau/current/de-de/server-linux/de-de/Img/metrics_grid.png)

Auf der allgemeinsten Ebene zeigen Metriken den Wert einer aggregierten Kennzahl an, wie beispielsweise die Summe der Verkäufe. Komplexere Metriken können Zeitleisten, Vergleiche und Statusangaben enthalten, die leicht verständlich zeigen, wo Sie gerade im Vergleich zu einem früheren Zeitpunkt oder einem selbst festgelegten Wert liegen.

Wenn Sie eine Reihe von Dashboards haben, die Sie häufig überprüfen müssen, erstellen Sie Metriken für die Zahlen, die Sie überwachen möchten. Diese können Sie dann an einer einzigen Stelle verfolgen, indem Sie sie zu Ihren Favoriten hinzufügen, oder im selben Projekt erstellen. Auf diese Weise müssen Sie die Dashboards nicht laden und filtern, es sei denn, Sie möchten tiefer in Ihre Daten einsteigen.

## Finden von Metriken in Ihrer Site

Es gibt mehrere Möglichkeiten, Metriken in Ihrer Tableau-Site zu finden. Um alle Metriken zu durchsuchen, für die Sie die Berechtigung zum Anzeigen haben, navigieren Sie auf die Seite "Erkunden" und wählen Sie dann im Menü "Inhaltstyp" den Eintrag Alle Metriken aus.

Wenn Sie nach Metriken suchen, die sich auf eine bestimmte Ansicht oder Arbeitsmappe beziehen, überprüfen Sie die für diesen Inhalt verbundenen Metriken. Um verbundene Metriken für eine Ansicht anzuzeigen, öffnen Sie die Ansicht und klicken Sie dann in der Symbolleiste der Ansicht auf Ansehen > Metriken. Die angezeigten Metriken werden vom neuesten zum ältesten Erstellungsdatum sortiert.

![Ansichtensymbolleiste und mit der Ansicht verbundene Metriken](/tableau/current/de-de/server-linux/de-de/Img/metrics_connected_view.png)

Um verbundene Metriken für alle Ansichten in einer Arbeitsmappe anzuzeigen, navigieren Sie zu der Arbeitsmappe und wählen dann die Registerkarte Verbundene Metriken aus. Zum Sortieren dieser Metriken können Sie das Dialogfeld "Sortieren nach" verwenden.

![Arbeitsmappenseite und mit der Arbeitsmappe verbundene Metriken](/tableau/current/de-de/server-linux/de-de/Img/metrics_connected_workbook.png)

## Komponenten einer Metrik

Die einzigen Daten, die zum Definieren einer Metrik erforderlich sind, ist eine aggregierte Kennzahl. Metriken werden aus einer Markierung in einer Ansicht erstellt, und die dieser Markierung zugeordnete Kennzahl definiert die Metrik. Die Kennzahl muss aggregiert werden, da sich eine nicht aggregierte Markierung im zeitlichen Verlauf nicht ändern würde. Informationen zu Dimensionen und Kennzahlen in Tableau finden Sie unter [Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm).

Eine Metrik kann optional durch eine Datumsdimension definiert werden, und Sie können einen Vergleich und einen Status für Ihre Metrik konfigurieren. Jede dieser Komponenten fügt den auf der Metrikkarte angezeigten Daten Kontext hinzu.

Metriken, die nur von einer Kennzahl definiert werden, werden als einzelne Zahl angezeigt. Diese Zahl wird aktualisiert, wenn die Daten aktualisiert werden, aber auf der Karte wird keine Zeitachse angezeigt.

![Eine Metrik mit einer einzigen Zahl](/tableau/current/de-de/server-linux/de-de/Img/metrics_single_number.png)

### Zeitachse

Wenn Sie eine Markierung auswählen, um eine Metrik zu definieren, und der Markierung eine Datumsdimension zugeordnet ist, wird diese Dimension Teil der Metrikdefinition. Metriken mit einer Datumsdimension zeigen eine Zeitachse an, und Sie können den historischen Vergleich für die Metrik konfigurieren. Standardmäßig erfolgt der historische Vergleich mit der vorherigen Markierung.

Wenn Sie die Detailseite einer Metrik öffnen, zeigt die Zeitachse den Wert der Kennzahl basierend auf der Granularität der Datumsdimension an (z. B. tägliche Verkäufe oder monatliche Benutzer). Bewegen Sie den Mauszeiger über die Punkte in der Zeitachse, um historische Werte anzuzeigen.

![Zeitachse von monatlichen Umsatzwerten](/tableau/current/de-de/server-linux/de-de/Img/metrics_timeline.gif)

### Vergleich

Es gibt zwei Arten von Vergleichen, die Sie für Metriken konfigurieren können: historische Vergleiche und konstante Vergleiche. Einen historischen Vergleich können Sie nur konfigurieren, wenn einer Metrik eine Datumsdimension zugeordnet ist. Konstante Vergleiche dagegen können für jeden beliebigen Typ von Metrik hinzugefügt werden.

Ein historischer Vergleich ist ein relativer Vergleich zwischen dem aktuellen Wert und einer angegebenen Anzahl von Stunden, Tagen oder anderen Zeiteinheiten zuvor. So können Sie beispielsweise einen Vergleich zwischen dem aktuellen Wert für die monatlichen Umsätze und dem Wert von vor 12 Monaten festlegen. Jedes Mal, wenn einer Metrik Daten hinzugefügt werden, wird der historische Vergleich relativ zu dem Datum oder der Uhrzeit der neuen Daten angepasst.

![Metrik, die um 20 % höher als im Vergleichszeitraum liegt](/tableau/current/de-de/server-linux/de-de/Img/metrics_historical_comp.png)

Konstante Vergleiche beziehen sich auf einen einzelnen Wert, der sich nicht ändert, wenn neue Daten hinzugefügt werden. Sie können einen Vergleich festlegen, der einen Schwellenwert darstellt, über dem Sie bleiben müssen (z. B. wenn Sie eine Liefertermintreue von 90 % einhalten müssen). Oder Sie können ein kumulatives Ziel definieren, auf das Sie hinarbeiten (z. B. ein monatliches Verkaufsziel).

![Metrik, die 4.640 $ über dem Vergleichswert liegt](/tableau/current/de-de/server-linux/de-de/Img/metrics_constant_comp.png)

### Status

Bei Metriken mit einem konstanten Vergleich können Sie festlegen, ob es gut, schlecht oder neutral sein soll, wenn der Vergleichswert überschritten, unterschritten oder genau getroffen wird. Bei einer Metrik mit dem Status "Gut" wird neben dem Vergleichswert ein Häkchen angezeigt, und die Metrikkarte wird oben mit einem grünen Balken versehen sein. Bei einer Metrik mit dem Status "Schlecht" wird neben dem Vergleichswert ein X angezeigt und die Metrikkarte wird oben mit einem roten Balken versehen sein. Metriken mit dem Status "Neutral" werden so wie Metriken ohne Statusindikator angezeigt – die Karte wird ohne Symbole oder farbige Balken versehen sein.

![Metriken mit neutralem, schlechtem und gutem Status](/tableau/current/de-de/server-linux/de-de/Img/metrics_status.png)

## Erstellen einer Metrik aus einer Ansicht

Wenn Sie über die Site-spezifische Rolle "Creator" oder "Explorer" (kann veröffentlichen) verfügen und die Funktion zum Erstellen/Aktualisieren von Metriken in der entsprechenden Arbeitsmappe aktiviert ist, können Sie Metriken in Tableau Cloud oder Tableau Server erstellen.

Bevor Sie eine Metrik erstellen, überprüfen Sie die verbundenen Metriken für die Ansicht, um sicherzustellen, dass die Metrik, die Sie erstellen möchten, noch nicht vorhanden ist. Anstatt eine doppelte Metrik zu erstellen, können Sie die vorhandene Metrik öffnen und als Favoriten hinzufügen.

### Wählen Sie die Markierung aus, die Ihre Metrik definieren soll

1. Navigieren Sie zur Ansicht, aus der Sie eine Metrik erstellen möchten.
2. Wählen Sie in der Ansichtssymbolleiste Ansehen > Metriken aus.
    
    ![Ansichtensymbolleiste mit hervorgehobener Schaltfläche "Metriken"](/tableau/current/de-de/server-linux/de-de/Img/metrics_toolbar.png)
    
    Der Metrikbereich wird geöffnet.
3. Wenn im Fenster verbundene Metriken angezeigt werden, wählen Sie die Schaltfläche Erstellen aus, um in den Erstellungsmodus zu gehen.
4. Wählen Sie eine Markierung aus. Informationen zu eventuellen Fehlern finden Sie unter [Wenn Sie keine Metrik erstellen können](#when-you-cant).
    
    ![Auswählen einer Markierung in einer Mehrdiagrammansicht](/tableau/current/de-de/server-linux/de-de/Img/metrics_mark_selection.png)
    
    Die Kennzahl, die dieser Markierung zugeordnet ist, definiert Ihre Metrik. Alle Filter, die Sie auf diese Markierung anwenden, werden auf Ihre Metrik angewendet. Wenn dieser Markierung eine Datumsdimension zugeordnet ist, definiert auch diese Datumsdimension Ihre Metrik, und Ihre Metrik wird eine Zeitachse anzeigen.
    
    Der Metrikbereich zeigt eine Vorschau ihrer Metrik an. Der Wert in der Vorschau ist der neueste Wert für die Metrik – dieser kann ein anderer Wert sein als von Ihnen für die Markierung ausgewählt, falls Sie in der Zeitreihe nicht den neuesten Wert ausgewählt hatten. Die Vorschau wird aktualisiert, wenn Sie verschiedene Konfigurationen ausprobieren.
    
    ![Vorschau von Metrikkonfigurationen](/tableau/current/de-de/server-linux/de-de/Img/metrics_preview.gif)

### Beschreiben und konfigurieren Sie Ihre Metrik

Welche Optionen zum Konfigurieren Ihrer Metrik zur Verfügung stehen, hängt von der ausgewählten Markierung und dem ausgewählten Vergleichstyp ab.

1. Das Feld Name wird basierend auf der von Ihnen ausgewählten Markierung vorab ausgefüllt. Sie können der Metrik einen anderen Namen geben. Eine Metrik muss einen eindeutigen Namen innerhalb des Projekts besitzen, zu dem sie gehört.
2. Geben Sie unter Beschreibung eine optionale Nachricht ein, damit andere Ihre Metrik verstehen. Beschreiben Sie beispielsweise Filter, die auf die Metrik angewendet werden, oder geben Sie die Datenquelle an, die von der Metrik verwendet wird.
3. Wählen Sie für den Datumsbereich (nur für Metriken mit einer Datumsdimension) eine der Standardoptionen aus oder legen Sie einen benutzerdefinierten Bereich fest. Wenn Ihre Metrik über eine große Anzahl von Markierungen verfügt, kann die Begrenzung des Datumsbereichs das Lesen der Zeitachse erleichtern.
4. Wählen Sie den Vergleichstyp für die Metrik aus: "Historisch" oder "Konstant".
5. Für historische Vergleiche:
    
    - Geben Sie ein, wie weit zurück Sie vergleichen möchten. Die Zeiteinheit für den Vergleich entspricht der Granularität Ihrer Daten (z. B. Stunden oder Monate).
    - Wählen Sie Vergleichslinie anzeigen aus, um eine zweite Linie für den Vergleichszeitraum auf der Zeitachse einzufügen.
6. Für konstante Vergleiche:
    
    - Geben Sie den Wert ein, mit dem verglichen werden soll. Verwenden Sie in diesem Feld keine Kommas oder Symbole. Für einen Prozentsatz geben Sie einfach die Zahl ohne das Prozentzeichen ein. Beispiel: Für ein Ziel von 25 % geben Sie "25" anstatt "0,25" ein. Wenn Sie einen gültigen Zielwert eingeben, wird die Vorschau aktualisiert, um anzuzeigen, wie weit der aktuelle Wert über oder unter dem Ziel liegt.
    - Legen Sie den Status für den Vergleich fest, um anzugeben, ob es gut, schlecht oder neutral sein soll, wenn die Metrik über, auf oder unter dem Wert liegt. In der Standardeinstellung ist der Status auf "Neutral" festgelegt. Überprüfen Sie die Metrikvorschau, um zu sehen, wie sich unterschiedliche Status auf Ihre Metrik auswirken.
7. Wählen Sie in der Dropdown-Liste unter Definition > Kennzahl die Kennzahl aus, die für Ihre Definition verwendet werden soll. Diese Option wird nur angezeigt, wenn der ausgewählten Markierung mehr als eine Kennzahl zugeordnet ist.

![Auswählen von Kennzahl aus Dropdown-Liste](/tableau/current/de-de/server-linux/de-de/Img/metrics_disambiguate.png)

### Stellen Sie Ihre Metrik fertig

1. Wählen Sie unter Projekt den Eintrag Speicherort ändern aus, um ein anderes Projekt für die Metrik auszuwählen. Standardmäßig wird Ihre Metrik demselben Projekt hinzugefügt, zu dem die Ansicht gehört.
    
    Jede Metrik in einem Projekt muss einen eindeutigen Namen haben. Da der Name und das Projekt einer Metrik gleich zu Beginn auf Grundlage der von Ihnen ausgewählten Markierung festgelegt werden, kann es beim Speichern Ihrer Metrik zu Konflikten kommen, wenn ein anderer Benutzer bereits eine Metrik aus dieser Markierung erstellt hat. Wählen Sie entweder ein anderes Projekt oder einen anderen Namen für Ihre Metrik aus oder – wenn Sie die vorhandene Metrik überschreiben möchten – konsultieren Sie den Abschnitt [Überschreiben einer Metrik](#overwrite) für weitere Informationen.
2. Klicken Sie auf die Schaltfläche Erstellen.
    
    Es wird eine Meldung mit einem Link zur Metrik in dem Projekt angezeigt, dem Sie diese hinzugefügt haben.
    
    ![Erfolgsmeldung](/tableau/current/de-de/server-linux/de-de/Img/metrics_success.png)
3. Vergewissern Sie sich, dass die Berechtigungen für Ihre Metrik korrekt sind und der Anleitung unter [Festlegen von Berechtigungen](https://help.tableau.com/current/server/de-de/permissions.htm#set-permissions) entsprechen.
    
    Standardmäßig erbt eine Metrik die Berechtigungen des Projekts, in dem sie erstellt wird. Alle Benutzer mit Zugriff auf Ihre Metrik können die Daten der Metrik sehen, auch wenn sie keine Berechtigung zum Zugriff auf die verbundene Ansicht oder Datenquelle haben.

Nachdem Sie nun eine Metrik erstellt haben, können Sie die Metrik auf die gleiche Weise verwalten wie andere unabhängige Teile von Inhalten auf Ihrer Tableau-Site. Obwohl Metriken aus einer Ansicht erstellt werden, existieren sie – im Gegensatz zu Benachrichtigungen oder Subscriptions – unabhängig von dieser Ansicht. Sie können die Metrik in ein anderes Projekt verschieben, ohne die verbundene Ansicht zu verschieben. Informationen zum Verwalten von Inhalten auf Ihrer Tableau-Site finden Sie unter [Verwalten von Webinhalten](https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm).

### Überschreiben einer Metrik

Sobald eine Metrik erstellt wurde, können Sie den Namen, die Beschreibung und die Konfiguration der Metrik ändern, nicht aber, wie die Metrik definiert ist. Wenn Sie die von der Metrik verwendeten Daten ändern möchten, müssen Sie sie überschreiben. Um eine Metrik zu überschreiben, müssen Sie der Metrikbesitzer sein oder über die entsprechende Berechtigungsfunktion verfügen.

1. Erstellen Sie zum Überschreiben eine Metrik mit dem gleichen Namen im selben Projekt wie die Metrik, die Sie überschreiben möchten.
    
    Das Dialogfeld "Metrik überschreiben" wird angezeigt.
2. Klicken Sie auf die Schaltfläche Überschreiben.

Wenn Sie eine Metrik überschreiben, wird die Metrik weiterhin für diejenigen angezeigt, die diese ihren Favoriten hinzugefügt haben, und alle Änderungen an den Berechtigungen für die vorherige Metrik gelten auch für die neue Metrik.

### Wenn Sie keine Metrik erstellen können

Wenn Sie eine Markierung in einem Diagramm auswählen, das Metriken nicht unterstützt, wird eine Fehlermeldung mit einer Erklärung angezeigt, warum Sie keine Metrik erstellen können. Die folgende Tabelle fasst diese Szenarien zusammen.

<table class="table--plain"><colgroup><col style="width: 34%;"><col></colgroup><thead><tr><th>Ursache</th><th>Szenarien</th></tr></thead><tbody><tr><td>Sie verfügen nicht über die erforderlichen Berechtigungen.</td><td><ul><li>Der Besitzer der Arbeitsmappe oder ein Administrator hat die Funktion zum Erstellen/Aktualisieren von Metriken nicht zugelassen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/permissions.htm">Berechtigungen</a>.</li></ul></td></tr><tr><td>Sie können nicht auf die gesamten Daten zugreifen.</td><td><ul><li>Die Sicherheit auf Zeilenebene oder Benutzerfilter begrenzen die anzeigbaren Daten. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters.htm">Beschränken des Zugriffs auf Datenzeilenebene</a>.</li></ul></td></tr><tr><td>Das Kennwort für die Datenquelle der Arbeitsmappe ist nicht eingebettet oder nicht mehr gültig.</td><td><ul><li>Die Arbeitsmappe fordert zur Eingabe eines Kennworts auf. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm">Einrichten von Anmeldeinformationen für den Zugriff auf Ihre veröffentlichten Daten</a>.</li></ul></td></tr><tr><td>Die Daten haben nicht die richtige Granularitätsebene.</td><td><ul><li>Die Daten im Diagramm werden nicht aggregiert. Metriken verwenden Aggregationen, z.&nbsp;B. Summe oder Durchschnitt. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/calculations_aggregation.htm">Datenaggregation in Tableau</a>.</li><li>Es gibt mehrere Werte pro Datenzelle&nbsp;– ein Ergebnis der Datenverschmelzung. Weitere Informationen dazu finden Sie im Abschnitt <a href="https://help.tableau.com/current/pro/desktop/de-de/multipleconnections_troubleshooting.htm">Problembehandlung bei der Datenverschmelzung</a>.</li></ul></td></tr><tr><td>Die Datumsdimension wird nicht unterstützt.</td><td><ul><li>Das Diagramm enthält sowohl Datumsteile als auch Datumswerte. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/dates_levels.htm">Ändern von Datumsebenen</a>.</li><li>Die Datumsdimension verwendet den ISO 8601-Kalender anstelle des Gregorianischen Standardkalenders. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/dates_calendar.htm">ISO-8601 Wochenbasierter Kalender</a>.</li><li>Die Datumsdimension wird auf der benutzerdefinierten Ebene von Monat/Jahr oder Monat/Tag/Jahr aggregiert. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/dates_custom.htm">Benutzerdefinierte Datumsangaben</a>.</li></ul></td></tr></tbody></table>

## Bearbeiten der Konfiguration einer Metrik

Ab 2022.2 können Sie die Konfiguration für eine Metrik ändern. Die Konfiguration einer Metrik umfasst den Vergleich, den Datumsbereich und die Statusanzeige. Die verfügbaren Konfigurationsoptionen hängen von der Art der Metrik ab. Metriken mit einer Zeitachse ermöglichen es Ihnen, einen historischen Vergleich oder einen konstanten Vergleich einzustellen. Metriken für einzelne Zahlen unterstützen nur einen konstanten Vergleich.

Die Konfiguration einer Metrik enthält nicht die Definition der Metrik (die Kennzahl und die Datumsdimension, die den Metrikwert erzeugen). Wenn Sie die Definition ändern möchten, überschreiben Sie die Metrik mit einer neuen Metrik.

Um die Konfiguration einer Metrik zu bearbeiten, müssen Sie diese überschreiben können.

1. Öffnen Sie die Metrikdetailseite für die Metrik, die Sie bearbeiten möchten.
2. Bewegen Sie die Maus über den Konfigurationsbereich. Klicken Sie auf eine beliebige Stelle im Abschnitt, um in den Bearbeitungsmodus zu wechseln.
    
    ![Konfigurationsbereich für Metriken beim Überfahren mit der Maus](/tableau/current/de-de/server-linux/de-de/Img/metrics_edit_config.png)
3. Legen Sie für eine Zeitachsenmetrik den Datumsbereich fest, der auf der Metrikkarte und den Details angezeigt werden soll.
4. Wählen Sie den Vergleichstyp aus. Legen Sie für einen konstanten Vergleich einen Vergleichswert und Status fest. Für einen historischen Vergleich legen Sie fest, mit welchem Zeitraum Sie vergleichen möchten und ob eine Vergleichslinie auf der Zeitachse angezeigt werden soll.
5. Klicken Sie auf Speichern. Ihre Konfigurationsänderungen sind für jeden sichtbar, der die Metrik betrachtet.

## Aktualisierung von Metriken

Wenn eine Metrik aktualisiert wird, überprüft sie die verbundene Ansicht (die Ansicht, in der die Metrik erstellt wurde) auf neue Daten. Eine Aktualisierung aktualisiert nicht unbedingt den Wert einer Metrik, da möglicherweise keine Änderungen an den Daten vorgenommen werden.

Die Metriken werden mit einer Häufigkeit aktualisiert, die entweder auf dem Aktualisierungszeitplan eines Extrakts basiert oder, bei Live-Daten, alle 60 Minuten. Die Uhrzeit der letzten Aktualisierung wird in der Metrik angezeigt.

## Beheben von fehlerhaften Aktualisierungen

Wenn eine Metrik nicht auf die verbundene Ansicht oder die zugrunde liegenden Daten zugreifen kann, schlägt die Aktualisierung fehl. Wenn die Aktualisierung für Ihre Metrik fehlschlägt, erhalten Sie eine Benachrichtigung, in der der Zeitpunkt des Fehlers und die betroffene Metrik angegeben sind.

Metrikaktualisierungen können aus einem der folgenden Gründe fehlschlagen.

- Die verbundene Ansicht wurde gelöscht oder geändert.
- Berechtigungen für die verbundene Ansicht wurden geändert.
- Das Kennwort für die Datenquelle ist nicht mehr eingebettet oder nicht mehr gültig.
- Der Metrikbesitzer verfügt nicht über die erforderliche Site-spezifische Rolle, um die Metrik zu aktualisieren. Eine Site-spezifische Rolle Creator oder Explorer (kann veröffentlichen) ist erforderlich.
- Es lag ein temporäres Verbindungsproblem vor, das sich selbst lösen wird.

Überprüfen Sie zur Ermittlung der Fehlerursache die Metrikdetails. Stellen Sie sicher, dass der Metrikbesitzer über die erforderliche Site-spezifische Rolle zum Aktualisieren der Metrik verfügt. Überprüfen Sie dann die Verbundene Ansicht.

![Mit Metrik verbundene Ansicht unter "Metrikdetails" hervorgehoben](/tableau/current/de-de/server-linux/de-de/Img/metric_details.png)

### Wenn die verbundene Ansicht noch aufgeführt ist

Öffnen Sie die Ansicht, um die Ursache des Fehlers zu untersuchen.

Wenn die Ansicht geladen wird, überprüfen Sie, ob die Kennzahl- und (optional) die Datumsdimension, die die Metrik definieren, noch in der Ansicht vorhanden sind.

- Wenn die Ansicht unverändert erscheint, sind Sie möglicherweise nicht mehr berechtigt, Metriken daraus zu aktualisieren. Der Inhaltsbesitzer oder ein Tableau-Administrator kann die Berechtigungsfunktion zum Erstellen/Aktualisieren von Metriken ändern. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server/de-de/permissions.htm).
- Wenn die Kennzahl nicht mehr vorhanden ist, wurde die Ansicht geändert, sodass die Metrik keine Verbindung mit den Daten herstellen kann, die aktualisiert werden müssen. Der Inhaltsbesitzer oder ein Tableau-Administrator kann das Änderungsverzeichnis überprüfen und frühere Versionen wiederherstellen. Weitere Informationen finden Sie unter [Änderungsverzeichnis anzeigen](https://help.tableau.com/current/pro/desktop/de-de/qs_revision_history.htm#view-revision-history).

Wenn die Ansicht nicht geladen wird, sondern stattdessen nach einem Kennwort gefragt wird oder ein Fehler beim Verbinden mit der Datenquelle angezeigt wird, ist das Kennwort für die Datenquelle nicht eingebettet oder nicht mehr gültig. Der Inhaltsbesitzer oder ein Tableau-Administrator kann die Datenquellenverbindung bearbeiten, um das Kennwort einzubetten. Weitere Informationen finden Sie unter [Bearbeiten von Verbindungen](https://help.tableau.com/current/online/de-de/to_connections_modify.htm).

### Wenn keine verbundene Ansicht aufgeführt ist

Die Ansicht wurde gelöscht oder Sie haben keine Berechtigung mehr für den Zugriff auf die Ansicht. Wenden Sie sich an Ihren Tableau-Administrator, um Unterstützung zu erhalten.

## Fortsetzen angehaltener Aktualisierungen

Wenn eine Aktualisierung zu oft fehlschlägt, wird sie angehalten. Sie erhalten eine Benachrichtigung, wenn die Aktualisierung für Ihre Metrik angehalten wird.

Wenn eine Metrikaktualisierung angehalten wird, versucht Tableau nicht mehr, neue Daten für die Metrik abzurufen. Metriken mit angehaltenen Aktualisierungen stellen weiterhin historische Daten dar.

Wenn die Ursache des Fehlers behoben ist, können Sie die Aktualisierung fortsetzen.

1. Öffnen Sie die betroffene Metrik.
2. Klicken Sie in der Warnmeldung auf Aktualisieren fortsetzen.

Tableau versucht, die Aktualisierung auszuführen. Wenn dieser Versuch erfolgreich ist, erhalten Sie eine Benachrichtigung und die Aktualisierung wird planmäßig fortgesetzt. Wenn der Versuch nicht erfolgreich ist, bleibt die Aktualisierung angehalten.

Versuchen Sie, die Metrik zu überschreiben, wenn die verbundene Ansicht noch verfügbar ist. Für weitere Informationen siehe [Überschreiben einer Metrik](#overwrite). Andernfalls können Sie die Metrik beibehalten, um auf vergangene Daten zu verweisen, oder die Metrik löschen.

**Hinweis:** Wenn die Metrikaktualisierung ausgesetzt wird, weil Sie nicht über die erforderliche Site-spezifische Rolle für die Aktualisierung verfügen, können Sie die Aktualisierung nicht fortsetzen oder die Metrik löschen.

## Metriken werden in Tableau Catalog angezeigt

Ab 2019.3 ist Tableau Catalog mit Datenmanagement in Tableau Cloud und Tableau Server verfügbar. Wenn Tableau Catalog in Ihrer Umgebung aktiviert ist, werden Metriken im Catalog-Verzweigungs-Tool angezeigt. Metriken, die von Datenqualitätswarnungen betroffen sind, zeigen diese Warnungen an. Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.

Wenn Sie Metriken für die Zahlen definiert haben, die Sie überwachen möchten, dann ist es wichtig, zu wissen, ob die Daten, auf die sich die Metriken stützen, in irgendeiner Weise beeinflusst werden. Sie können Catalog auf verschiedene Arten einsetzen, um sich über eine solche Beeinflussung zu informieren. Erstens werden Datenqualitätswarnungen, die für die Grundlagendaten für Ihre Metrik festgelegt sind, für die Metrik angezeigt. Diese Hinweise werden angezeigt, wenn Sie eine Metrik in Tableau Mobile öffnen und wenn Sie in Tableau Server und Tableau Cloud mit dem Mauszeiger über eine Metrik in der Rasteransicht und auf der Seite mit den Metrikinformationen bewegen, wie unten dargestellt:

![Metrik mit Datenqualitätswarnung](/tableau/current/de-de/server-linux/de-de/Img/dm_dqw_metrics.png)

Weitere Informationen finden Sie unter "Festlegen einer Datenqualitätswarnung" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_dqw.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_dqw.htm)\-Hilfe.

Sie können das Verzweigungs-Tool auch in Tableau Catalog verwenden, um die Originalquellen anzuzeigen, auf denen Ihre Metrik basiert. Bei einer Auswirkungsanalyse können Sie sehen, welche Metriken betroffen sind, wenn eine bestimmte Spalte oder Tabelle geändert wird oder veraltet ist oder wenn bestimmte Arbeitsmappen entfernt werden. Wenn Sie Metriken in die Verzweigung einbeziehen, bedeutet das, dass Catalog ein vollständiges Bild der Auswirkungen gibt, die Änderungen auf die Ressourcen in Ihrer Umgebung haben können.

![Auswirkungen auf die Verzweigung bei Filterung nach einem Feld](/tableau/current/de-de/server-linux/de-de/Img/dm_lineage_filter.png)

Weitere Informationen finden Sie unter "Verwenden Sie 'Verzweigung' für die Wirkungsanalyse" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_lineage.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_lineage.htm)\-Hilfe.