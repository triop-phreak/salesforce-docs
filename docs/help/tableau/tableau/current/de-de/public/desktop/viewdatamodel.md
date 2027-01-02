---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0659f1e51ade8391bd137fb3a96fab26f76669ecc3bcc4e268a22620d75e8ac6
title: Datenmodell anzeigen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ced0c4e545cae2e6ba60dffce79fa0f777604ef7000c0e3bd135e1c200a2bfb
description: Use View Data Model to understand the structure of your data source.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von „Datenmodell anzeigen“, um die Datenquelle zu verstehen

Mithilfe von „Datenmodell anzeigen“ können Sie die Struktur Ihrer Datenquelle im Kontext der Visualisierung sehen. Anstatt zwischen einer Visualisierung und der Registerkarte „Datenquelle“ hin- und herzuschalten, um nachzuschauen, wie Tabellen miteinander verknüpft sind, können Sie ein Dialogfeld öffnen, während Sie sich auf einer Blattregisterkarte befinden. Ähnlich wie im Berechnungs-Editor ermöglicht dieses Dialogfeld es Ihnen, mit der Visualisierung zu interagieren, während diese geöffnet ist.

## Aktivieren von „Datenmodell anzeigen“

Um auf das Dialogfeld „Datenmodell anzeigen“ zuzugreifen, öffnen Sie das Menü Arbeitsblatt, und wählen Sie Datenmodell anzeigen aus.

- Alternativ können Sie die Tastenkombination Strg+Umschalt+I (Windows) oder Befehlstaste+Umschalt+I (Mac) verwenden.

Ein Dialogfeld wird angezeigt, in dem das Datenmodell der aktiven Datenquelle als visuelle Hilfe beim Erstellen von Visualisierungen angezeigt wird.

![Die Tableau-Authoring-Benutzeroberfläche mit dem geöffnetem Dialogfeld „Datenmodell anzeigen“](/tableau/current/de-de/public/desktop/de-de/Img/viewdatamodel.png)

## Verwenden von „Datenmodell anzeigen“

**Ausblenden nicht verwendeter Tabellen**

Wenn die Option Unbenutzte Tabellen ausblenden aktiviert ist, wird beim Hinzufügen und Entfernen von Feldern in der Visualisierung das Diagramm „Datenmodell anzeigen“ automatisch aktualisiert. Dies kann besonders nützlich sein zum [Verstehen der Zuordbarkeit auf Feldebene in Datenquellen mit mehreren Basistabellen](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v).

**Anzeigen, aus welcher Tabelle ein Feld stammt**

Wählen Sie eine Pille in einem Container aus, um das Datenmodell in seiner nativen Tabelle hervorzuheben. In diesem Bild stammt das Feld **Bus Rider** (Busfahrer) im Farb-Container aus der Tabelle **Students** (Studenten), wie das Leuchten um diese Tabelle zeigt.

![](/tableau/current/de-de/public/desktop/de-de/Img/viewdatamodel_indicatedtable.png "Leuchteffekt um die relevante Tabelle im Dialogfeld \"Datenmodell anzeigen\"")

**Schreibgeschützt**

Die Funktion „Datenmodell anzeigen“ ist schreibgeschützt und ermöglicht Ihnen nicht, Details des Datenmodells näher zu untersuchen (z. B. Beziehungsklauseln oder Leistungsoptionseinstellungen für eine Beziehung, oder die zugrunde liegende physische Ebene einer Tabelle). Solche Details sind nur auf der Registerkarte „Datenquelle“ verfügbar.

## Arbeiten mit mehreren Datenquellen

Die Funktion „Datenmodell anzeigen“ zeigt die aktive Datenquelle an. Welche Datenquelle als aktiv gilt, hängt davon ab, ob in der Visualisierung ein Feld vorhanden ist oder nicht.

- **Wenn auf der Blattregisterkarte mindestens ein Feld in Gebrauch ist**, wird diese Datenquelle im Dialogfeld immer angezeigt, unabhängig davon, welche Datenquelle im Datenbereich ausgewählt ist.
    - Für Cube-Datenquellen oder Arbeitsblätter mit aktiver Datenverschmelzung kann das Datenmodell nicht angezeigt werden.
- **Wenn die Blattregisterkarte leer ist**, wird im Dialogfeld „Datenmodell anzeigen“ die Datenquelle angezeigt, die gerade im Datenbereich ausgewählt ist. Sie können zwischen den Datenquellen umschalten, um die einzelnen Datenmodelle der Reihe nach anzuzeigen.
- **Wenn Kartenebenen vorhanden sind**, bei denen mehrere Datenquellen involviert sind, hängt es von der gerade aktiven Kartenebene ab, welche Datenquelle aktiv ist.

## Ausblenden nicht verwendeter Tabellen

Mit dem Umschalter Unbenutzte Tabellen ausblenden können Sie zwischen der Anzeige der gesamten Datenquelle und einer abgespeckten Version wechseln, in der nur Tabellen angezeigt werden, die in der Visualisierung in Gebrauch sind. In diesem Zusammenhang bedeutet _in Gebrauch_, dass die Tabelle entweder:

- ein Feld in der Visualisierung hat,
- (oder) eine Pass-Through-Tabelle ist, die dazu dient, in der Visualisierung verwendete Felder aus Tabellen zu verknüpfen, zwischen denen keine direkte Beziehung besteht.

![Das Dialogfeld „Datenmodell anzeigen“, in dem drei Tabellen angezeigt werden, wenn in der Visualisierung nur zwei Felder in Gebrauch sind](/tableau/current/de-de/public/desktop/de-de/Img/viewdatamodel_passthroughtable.png)

In diesem Fall besteht die Visualisierung aus zwei Feldern – einem aus der Tabelle „Inventar“ und einem aus der Tabelle „Unterkategorie“. Die Tabelle „Produkte“ ist vorhanden, wenn Unbenutzte Tabellen ausblenden aktiviert ist, da sich beide Tabellen (“Inventar“ und „Unterkategorie“) auf „Produkte“ beziehen, jedoch nicht direkt aufeinander. „Produkte“ ist eine Pass-Through-Tabelle und wird im Datenmodelldiagramm benötigt.

**Hinweis**: Bei leeren Arbeitsblättern ist „Unbenutzte Tabellen ausblenden“ nicht verfügbar.