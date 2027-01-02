---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5047ed5cfd55a7a3501687002f165164f690e167073583682894c4bd648e8f56
title: Datenquellenseite
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b3d40c3b3e8658d01cb185c01341306fedb286e4a46b757b0600587d514767c
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Datenquellenseite

Während Ihrer Analyse in Tableau können Sie die Datenquelle flexibel ändern. Dies kann auf der Datenquellenseite erfolgen, zu der Sie von Tableau weitergeleitet werden, nachdem Sie erstmals eine Verbindung zu Ihren Daten hergestellt haben. Zusätzlich können Sie auch auf die Seite „Datenquelle“ zugreifen, indem Sie von einer beliebigen Stelle der Arbeitsmappe aus auf die Registerkarte **Datenquelle** auswählen.

Die Datenquellenseite setzt sich aus den folgenden vier Hauptbereichen zusammen: linker Bereich, Arbeitsbereich, Datenraster und Metadaten- oder Semantikraster.

![Die Seite "Datenquelle" mit den vier Hauptbereichen: linker Bereich, Verknüpfungsbereich, Datenraster und Metadatenraster.](/tableau/current/de-de/pro/desktop/de-de/Img/environ_workspace_datasource_page.png)

**A.** [Linker Bereich](#Left): Zeigt die verbundene Datenquelle und andere Details zu Ihren Daten an.

**B.** [Arbeitsbereich](#Canvas): Logische Ebene – Der Arbeitsbereich wird mit der logischen Ebene geöffnet, auf der Sie Beziehungen zwischen logischen Tabellen erstellen können.

**C.** [Arbeitsbereich](#Canvas): Physische Ebene – Doppelklicken Sie auf eine Tabelle in der logischen Ebene, um auf die physische Ebene zu wechseln, auf der Sie Verknüpfungen und Vereinigungen zwischen Tabellen hinzufügen können.

**D.** [Datenraster](#Data): Zeigt die ersten 1.000 Zeilen der Daten an, die in der Tableau-Datenquelle enthalten sind.

**E.** [Metadatenraster](#Metadata): Zeigt die Felder in Ihrer Datenquelle in Form von Zeilen an.

[Zurück zum Anfang](#top)

* * *

## Linker Bereich

Im linken Bereich der Datenquellenseite werden Details zu Ihren Daten angezeigt. Das sind die Daten, mit denen Tableau Desktop verbunden ist. Sie können den linken Bereich auch zum Hinzufügen weiterer Verbindungen zur Datenquelle verwenden, um datenbankübergreifende Verknüpfungen zu erstellen.

- Bei dateibasierten Daten werden im linken Bereich der Dateiname und die Arbeitsblätter in der Datei angezeigt.
- Bei relationalen Daten werden im linken Bereich der Server, die Datenbank oder das Schema sowie die Tabellen in der Datenbank angezeigt.
- Bei Cube-Daten (mehrdimensionale Daten) wird der linke Bereich nicht angezeigt.

## Arbeitsbereich

Wenn Sie in Tableau eine Verbindung zu relationalen und dateibasierten Datenquellen herstellen, können Sie Tabellen in den Verknüpfungsbereich ziehen, um mit der Einrichtung Ihrer Datenquelle zu beginnen. Der Arbeitsbereich ist in zwei konzeptionelle Ebenen aufgeteilt: einer logischen und einer physischen Ebene. Standardmäßig wird die logische Ebene angezeigt. In ihr werden die Beziehungen zwischen logischen Tabellen veranschaulicht. Um zu der physischen Ebene zu wechseln, doppelklicken Sie auf eine logische Tabelle, und fangen Sie an, Verknüpfungen und Vereinigungen zwischen Tabellen auf der physischen Ebene zu erstellen.

Logische Tabellen können Beschreibungen haben, die in ihren Quickinfos angezeigt werden. Diese Quickinfos werden nur auf der Registerkarte „Datenquelle“ angezeigt.

Um eine Beschreibung hinzuzufügen, wählen Sie eine Tabelle im Arbeitsbereich aus, und klicken Sie im unteren Bereich auf das Bearbeitungssymbol (Bleistift) neben der Beschreibung.

![Die Quickinfo einer Tabelle mit einer Beschreibung des Feldes und einer Hervorhebung um den Abschnitt „Beschreibung“ im unteren Bereich](/tableau/current/de-de/pro/desktop/de-de/Img/environ_workspace_datasource_tabledescriptions.png)

In der Webdokumenterstellung sind alle Links in einer Beschreibung live und können angeklickt werden, sodass sie sich direkt öffnen.

**Cubes**

Wenn Sie mit Cube-Datenquellen arbeiten, werden im oberen Abschnitt der Datenquellenseite die verfügbaren Kataloge, Abfragen und Cubes angezeigt, die Sie verwenden können. Dies ermöglicht es Ihnen, problemlos eine Verbindung zu Cube-Quellen herzustellen und Daten aus Cube-Quellen in Tableau zu analysieren.

### Datenquelle aktualisieren

Sie können sich ändernde Daten aktualisieren. Dieser Vorgang hängt davon ab, mit welchem Datentyp Sie verbunden sind. Wenn Sie beispielsweise mit einem Datenextrakt verbunden sind, können Sie ihn über die Schaltfläche **Aktualisieren**, der sich auf der linken Seite des Bereichs neben dem Bereich „Verbindung“ befindet, aktualisieren.

Für weitere Informationen zu Aktualisierungs-Optionen, siehe [Aktualisieren von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/refreshing_data.htm).

Für weitere Informationen zur Aktualisierung von Datenextrakten, siehe [Aktualisieren von Extrakten](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm).

## Datenraster

Verwenden Sie das Datenraster, um die Felder und die ersten Datenzeilen in der Tableau-Datenquelle zu analysieren. Das Datenraster ermöglicht semantische Änderungen an der Tableau-Datenquelle (z. B. das Sortieren oder Ausblenden von Feldern, das Umbenennen von Feldern, das Erstellen von Berechnungen, das Hinzufügen von Aliasnamen). Wenn Sie die logische Ebene verwenden, werden die Daten für die ausgewählte Tabelle angezeigt.

Auf der physischen Ebene werden zusammengeführte Daten angezeigt, die sich aus Verknüpfungen und Vereinigungen ergeben. Für Webdaten-Connector-, dateibasierte und relationale Datenquellen im Extraktmodus bietet das Raster Zugriff auf Extraktdaten, einschließlich rein extraktbasierter Berechnungen.

- Wenn Sie sich auf der logischen Ebene befinden, werden die Daten für die ausgewählte Tabelle angezeigt.
- Auf der physischen Ebene werden die zusammengeführten Daten basierend auf den Verknüpfungen und Vereinigungen angezeigt.

Auswählen von Feldern

Um mehrere Felder im Raster auszuwählen, wählen Sie eine Spalte aus, und ziehen Sie dann die Maus, um zusätzliche Spalten auszuwählen.

Um alle Felder auszuwählen, klicken Sie auf den Bereich in der oberen linken Ecke des Rasters, wie im folgenden Beispiel gezeigt.

![Ein Diagramm, in dem gezeigt wird, wo Sie in der oberen linken Ecke des Rasters klicken müssen, um alle Felder auszuwählen.](/tableau/current/de-de/pro/desktop/de-de/Img/environ_workspace_datasource_preview_click.png)

**Hinweis:** Bei Cube-Daten (mehrdimensionale Daten) wird das Raster nicht angezeigt.

## Metadatenraster

Im Metadatenraster werden die Felder in Ihrer Datenquelle als Zeilen angezeigt, was es Ihnen erlaubt, die Semantik zu analysieren und Aufgaben wie das Umbenennen und Ausblenden von mehreren Feldern durchzuführen. Wenn Sie mit Cube- oder einigen Nur-Extrakt-Daten verbunden sind, wird das Metadatenraster standardmäßig angezeigt.