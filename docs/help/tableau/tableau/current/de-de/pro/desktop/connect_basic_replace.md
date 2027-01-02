---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e012e8b891ab5cb64d401e65ab03a85963e56665e2919941a97b49442d416a07
title: Ersetzen von Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 281965c47abc0a6cbe52e25afcc286e900db7d35be96fbf2d44105ed9257be09
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Ersetzen von Datenquellen

**Hinweis:** Das Ersetzen einer Datenquelle wird von Tableau Cloud oder Tableau Server nicht unterstützt und muss in Tableau Desktop vorgenommen werden.

Benutzer können eine Arbeitsmappe oder ein Blatt mit einer anderen Datenquelle aktualisieren. Beim Ersetzen einer Datenquelle findet weder eine Zusammenführung noch eine Bearbeitung von Datenquellen statt. Es werden Felder im Arbeitsblatt entsprechenden Feldern in der neuen Datenquelle neu zugeordnet. Alle Felder, die der Benutzer in der _ursprünglichen_ Datenquelle erstellt, werden in die neue Datenquelle kopiert. Felder, die in der ursprünglichen Datenquelle nicht enthalten sind, müssen manuell kopiert und in die _neue_ Datenquelle eingefügt werden, bevor die alte Datenquelle ersetzt wird. Wenn Sie eine Datenquelle ersetzen, werden die Ordnerstrukturen nicht kopiert.

Die zwei Datenquellen müssen nicht identisch sein, alle etwaigen Unterschiede zwischen den Datenquellen wirken sich auf die Blätter in der Arbeitsmappe und die Felder in der Ansicht aus. Alle Felder, Gruppen, Sätze und berechneten Felder, die in der neuen Datenquelle nicht vorhanden sind (oder einen anderen Namen haben), werden aus dem Datenbereich entfernt. Weitere Informationen über die Ersetzung von Feldreferenzen zur Korrektur ungültiger Felder finden Sie unter [Bearbeiten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/howto_connect.htm).

### Ersetzen einer Datenquelle

Führen Sie die folgenden Schritte aus, um eine Datenquelle zu ersetzen.

1. Öffnen Sie eine Arbeitsmappe, die mit der _ursprünglichen_ Datenquelle verbunden ist.
2. Wählen Sie Daten > Neue Datenquelle aus und stellen Sie dann eine Verbindung zu der _neuen_ Datenquelle her.
3. Ziehen Sie auf der Seite "Datenquelle" eine Tabelle auf den Arbeitsbereich, um diese Datenquelle einzurichten (falls dies nicht automatisch geschieht).
4. Wechseln Sie zur Blattregisterkarte und wählen Sie Data (Daten) > Replace Data Source (Datenquelle ersetzen) aus.
    
    **Hinweis:** Die Ansicht muss mindestens ein Feld enthalten, damit die Option Replace Data Source (Datenquelle ersetzen) verfügbar ist.
    
    ![Ein Dropdown-Menü mit Optionen zum Verwalten von Datenquellen.](/tableau/current/de-de/pro/desktop/de-de/Img/connect_basic_replace1.png)
5. Wählen Sie im Dialogfeld Datenquelle ersetzen die aktuelle Datenquelle und die Ersatz\-Datenquelle aus.
6. (optional) Aktivieren Sie das Kontrollkästchen unter dem Feld **Aktuell**, um nur das aktuelle Arbeitsblatt zu ersetzen.
7. Klicken Sie auf OK, wenn Sie fertig sind.

Alle Arbeitsblätter, Dashboards und Storys, die die _ursprüngliche_ Datenquelle verwendet haben, werden aktualisiert und verwenden danach die _neue_ Datenquelle. Klicken Sie in der Symbolleiste auf Rückgängig, um die Änderung rückgängig zu machen und zur ursprünglichen Datenquelle zurückzukehren.

**Hinweis:** Sie können eine Datenquelle nur dann durch eine andere ersetzen, wenn es sich bei beiden Datenquellen um relationale oder (multidimensionale) Cube-Datenquellen handelt. Mehrdimensionale Datenquellen werden von Tableau nur unter Windows unterstützt.

### Ersetzen der Datenquelle für ein einzelnes Blatt

Wenn Sie die Datenquelle für ein einzelnes Blatt ersetzen möchten, aktivieren Sie das Kontrollkästchen für Nur aktuelles Arbeitsblatt ersetzen.

![](/tableau/current/de-de/pro/desktop/de-de/Img/replace_datasource.png "Das Dialogfeld „Datenquelle ersetzen“ mit aktiviertem Kontrollkästchen, damit nur das aktuelle Arbeitsblatt ersetzt wird")

## Veröffentlichte Datenquellen

Wenn Benutzer eine Datenquelle von einer Arbeitsmappe veröffentlichen, stellt die aktuelle Arbeitsmappe in Tableau Desktop automatisch eine Verbindung zu der veröffentlichten Datenquelle her. Die lokale Datenquelle wird geschlossen. Weitere Informationen zum Veröffentlichen von Datenquellen finden Sie unter [Veröffentlichen einer Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm).