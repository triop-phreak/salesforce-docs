---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b077c887cb5e29503aa80a186d1ca33a1a55fce3be3494c2aa6dc430a62bbc9
title: Hinzufügen von Daten zu Extrakten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/extracting_addfromfile.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/extracting_addfromfile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fddf142f154ba34a7f7881cb459e129ca7fe6567d9cf3b0464bdd233a93a86d
description: Add new data to an existing extract from a file or another data source.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Daten zu Extrakten

Es bestehen zwei Möglichkeiten, neuen Daten aus einer Date oder einer Datenquelle in einen Extrakt einzufügen. Um jedoch neue Daten hinzufügen zu können, müssen Sie zuerst eine Verbindung zu den Daten herstellen und eine neue Datenquelle erstellen, und die Spalten in der Datei oder der Datenquelle müssen den Spalten im Extrakt entsprechen.

## Hinzufügen von Daten aus Dateien

Einem Extrakt können neue Daten aus einer dateibasierten Datenquelle hinzugefügt werden. Verwenden Sie diese Option, wenn der Dateityp des Extrakts identisch mit dem Dateityp der Daten ist, die Sie hinzufügen möchten. Alternativ können Sie Daten auch aus einer Extraktdatei (.hyper) hinzufügen. Nehmen wir einmal an, Ihnen liegen mehrere Textdateien vor, die für eine täglich ausgeführte Aufgabe erzeugt werden. Um alle Informationen eines Tages in den Extrakt einzufügen, dessen Original-Datenquelle ebenfalls eine Textdatei ist, verwenden Sie den Befehl Daten aus Datei anfügen.

1. Wählen Sie eine Datenquelle im Menü Daten aus, und wählen Sie dann **Extrakt** > Daten aus Datei anfügen aus.
2. Navigieren Sie zu der Datei mit den neuen Daten, und wählen Sie diese aus.
    
    **Hinweis:** Standardmäßig wird das Dateiformat der ursprünglichen Datenquelle des Extrakts verwendet. Zum Hinzufügen von Daten aus einem Tableau-Datenextrakt klicken Sie auf die Dropdown-Liste "Dateiformat" und wählen Sie **Hyper-Extrakte (\*.hyper)** aus.
3. Klicken Sie auf OK, wenn Sie fertig sind.

## Daten aus Datenquelle hinzufügen

Einem Extrakt können neue Daten aus einer anderen Datenquelle hinzugefügt werden, die bereits in der Arbeitsmappe geöffnet ist. Verwenden Sie diese Option, wenn die hinzuzufügenden Daten aus der Datenquelle der Extraktdatenquelle entsprechen, bevor sie extrahiert wurde. Beispiel: Sie möchten einen Extrakt von einer SQL Server-Datenbank erstellen, die Daten aus den letzten zehn Jahren enthält. Die verwaltete Version dieser Daten ist jedoch in einer anderen SQL Server-Datenbank gespeichert. Sie können neue Daten mit dem Befehl Daten aus Datenquelle anfügen zum Extrakt hinzufügen.

**Hinweis:** Verknüpfungen oder benutzerdefinierte SQL sind in der Datenquelle zu definieren, bevor Daten zum Extrakt hinzugefügt werden.

1. Wählen Sie eine Datenquelle im Menü Daten aus, wählen Sie eine Datenquelle aus, und wählen Sie dann Extrakt > Daten aus Datenquelle anfügen aus.
2. Wählen Sie in diesem Dialogfeld die Datenquelle aus, die angefügt werden soll.
3. Klicken Sie auf OK, wenn Sie fertig sind.

Mit beiden Optionen lassen sich Zeilen in den Extrakt einfügen. Sie können eine Zusammenfassung der hinzugefügten Anzahl von Zeilen anzeigen, indem Sie eine Datenquelle im Menü Daten und dann Extrakt > Verlauf auswählen.

**Hinweis:** Wenn Sie diesen Extrakt aktualisieren, werden die Daten durch die Daten der Originaldaten ersetzt.