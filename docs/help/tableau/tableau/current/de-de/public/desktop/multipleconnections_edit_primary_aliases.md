---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c53e0573a6b3dc29b91b37a3bb119171dd6e54c7b38cb30267fdb9c6bfaedee
title: Primäre Aliasse bearbeiten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d525d0582041936fff9e585f05190f7e10c0df864b5c3d0fa710bb2c74234e7
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Durchführen eines Aliasing für Feldwerte mithilfe der Datenverschmelzung

Die Datenverschmelzung ist eine Methode zum Kombinieren von Daten. Bei der Datenverschmelzung werden die Daten in der primären Datenquelle um die Daten in der sekundären Datenquelle ergänzt.

Ein Alias ist ein alternativer Name, den Sie einem Wert oder einem Dimensionsfeld zuweisen können. Sie können Aliasse verwenden, um bestimmte Werte in einer Dimension umzubenennen. Dies kann z. B. hilfreich sein, wenn Sie Dimensionswerte in der Ansicht anzeigen möchten, die relevanter oder aussagekräftiger sind als die, die die Originaldaten bereitstellen.

Sie können die Datenverschmelzung als Methode zum Re-Aliasing von Werten in einer Datenquelle verwenden, indem Sie die Feldwerte von einer anderen Datenquelle nutzen. Dazu muss ein Feld in der sekundären Datenquelle vorhanden sein, das Aliasse für ein Feld in der primären Datenquelle beinhaltet.

Nehmen Sie beispielsweise an, dass Sie eine primäre Datenquelle haben, die Informationen zu Früchten enthält (einschließlich der Fruchtnamen und der Code-Werte, mit denen die Frucht verknüpft ist). Eine sekundäre Datenquelle enthält ein Feld mit aussagekräftigeren Code-Werten.

<table><colgroup></colgroup><tbody><tr><td><b>Primäre Datenquelle</b><table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Frucht</b></td><td><b>Frucht-ID</b></td></tr><tr><td>Apple</td><td>A</td></tr><tr><td>Banane</td><td>B</td></tr></tbody></table></td><td><b>Sekundäre Datenquelle</b><table class="table--plain"><colgroup><col></colgroup><tbody><tr><td><b>Alternative ID</b></td></tr><tr><td>APP</td></tr><tr><td>BAN</td></tr></tbody></table></td></tr></tbody></table>

Wenn Sie ein Re-Aliasing für ein Feld in der primären Datenquelle durchführen, können Sie eine Ansicht erstellen, die die Original-Code-Werte durch aussagekräftigere Code-Werte ersetzt.

**Hinweis:** Nachdem Sie die Aliasse aus der sekundären Datenquelle für die primäre Datenquelle übernommen haben, brauchen Sie die sekundäre Datenquelle nicht mehr. Sie können sie schließen.

### So führen Sie ein Aliasing für Feldwerte durch:

1. Richten Sie die primäre und die sekundäre Datenquelle ein, und stellen Sie eine Beziehung zwischen den Datenquellen her. Weitere Informationen finden Sie unter [Verschmelzen von Daten](https://help.tableau.com/current/public/desktop/de-de/multiple_connections.htm#step4relationships). Die in diesem Beispiel verwendeten Datenquellen sind "Fruit Stand" (Obststand) und "Alternate ID" (Alternative ID).
    
    ![Ein Datenbereich mit ausgewähltem Wert „Fruit Stand“.](/tableau/current/de-de/public/desktop/de-de/Img/blending_editprimaryalias_ex_main.png)
2. Wählen Sie die primäre Datenquelle im Bereich Daten aus, und ziehen Sie dann das Feld, für das Sie ein Aliasing durchführen möchten, in die Ansicht.
    
    Bei diesem Beispiel ist "Fruit Stand" (Obststand) die primäre Datenquelle.
3. Wählen Sie die sekundäre Datenquelle im Bereich Daten aus, und ziehen Sie das Feld, das die Alias-Informationen enthält, in die Ansicht.
    
    Bei diesem Beispiel ist "Alternate ID" (Alternative ID) die sekundäre Datenquelle. **Hinweis:** Das für das Aliasing der Feldwerte in der primären Datenquelle verwendete Feld kann nicht das verknüpfte Feld sein, das zur Verknüpfung der primären und der sekundären Datenquelle verwendet wird.
    
    Bei diesem Beispiel enthält das Feld "Alternate ID" (Alternative ID) in der sekundären Datenquelle die Aliasing-Informationen, die vom Feld "Fruit Stand" (Obststand) in der primären Datenquelle gebraucht werden.
    
    ![Eine Tabelle, die Frucht-IDs und ihre alternativen IDs anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. Klicken Sie mit der rechten Maustaste (bzw. bei gedrückter Strg-Taste auf einem Mac-Computer) auf das Feld aus der sekundären Datenquelle, und wählen Sie die Option Primäre Aliasse bearbeiten aus. Das Dialogfeld "Aliasse bearbeiten" wird geöffnet.
    
    Die Werte in der primären Datenquelle müssen entsprechende Alias-Werte in der sekundären Datenquelle haben. Ein Sternchen unter der Option Hat Alias bestätigt, dass die Datenquelle entsprechende Alias-Werte hat.
    
    ![Ein Dialogfeld zum Bearbeiten von Aliasnamen einer Frucht-ID.](/tableau/current/de-de/public/desktop/de-de/Img/blending_editprimaryalias_ex_dialog.png)

**Hinweis:** Falls keine Sternchen unter der Option Hat Alias angezeigt werden, verfügt die sekundäre Datenquelle nicht über entsprechende Aliasse, die den Feldwerten in der primären Datenquelle entsprechen, oder aber es gibt mehr als ein Feld in der primären Datenquelle, die denselben Alias in der sekundären Datenquelle haben. In Fällen wie diesen ist ein Aliasing von Feldwerten in der primären Datenquelle mit Daten von der sekundären Datenquelle nicht möglich.

6. Klicken Sie auf OK. Die Alias-Werte in der sekundären Datenquelle ersetzen die Feldwerte in der primären Datenquelle. Bei diesem Beispiel ersetzen die aussagekräftigeren Code-Werte aus dem Feld "Alternate ID" (Alternative ID) die Werte im Feld "Fruit ID" (Obst-ID).
    
    ![Ein Dashboard mit Zeilen für Frucht-ID und alternative ID.](/tableau/current/de-de/public/desktop/de-de/Img/blending_editprimaryalias_ex_aliased.png)
7. (Optional) Wählen Sie die sekundäre Datenquelle aus dem Menü Daten und dann die Option Schließen aus.