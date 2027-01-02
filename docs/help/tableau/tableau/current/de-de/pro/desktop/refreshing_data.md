---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd9dd694db5c9e11d48b132572126b918af66a2a2c2255f489ae66aa3fcf028c
title: Aktualisieren von Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 232fead5811529c1910dfc78a122e3ff0a61f62646a30d632903e717b3e34926
description: Refresh live, extract, and published data sources in Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Datenquellen

Wenn eine Verbindung zu einer Datenquelle besteht, die geändert wurde, können Sie Tableau Desktop sofort mit den Änderungen aktualisieren, indem Sie eine Datenquelle im Menü Daten auswählen und anschließend Aktualisieren wählen.

Nicht jede Verbindung verhält sich auf dieselbe Weise. Es gibt drei primäre Verbindungstypen: Direktverbindung, Extrakt und veröffentlichte Datenquelle. Der Verbindungstyp wird vom Symbol neben der Datenquelle im Datenbereich angezeigt.

### Direktverbindung

![Datenquellensymbol.](/tableau/current/de-de/pro/desktop/de-de/Img/Menu_Ds.png)

Eine Direktverbindung sendet Abfragen an die Datenbank und aktualisiert die Ansicht je nach Ergebnis. Die abgefragten spezifischen Felder werden jedoch beim ersten Erstellen der Verbindung definiert. Durch das Aktualisieren der Datenquelle werden alle neuen oder geänderten Felder aktualisiert. Weitere Informationen finden Sie unter [Eine Verbindung zu Ihren Daten herstellen](https://help.tableau.com/current/pro/desktop/de-de/basicconnectoverview.htm).

### Extrakt

![Symbol zur Extrahieren von Datenquellen.](/tableau/current/de-de/pro/desktop/de-de/Img/Menu_Ds_Extract.png)

Durch das Aktualisieren eines Extrakts wird die Datenquelle abgefragt, aus der der Extrakt erstellt wurde, und ein Extrakt neu erstellt. Dieser Vorgang kann, je nach Größe des Extrakts, einige Zeit in Anspruch nehmen.

Weitere Informationen finden Sie unter [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm).

### Veröffentlichte Datenquelle

![Sternengefunkel-Symbol von Tableau Cloud.](/tableau/current/de-de/pro/desktop/de-de/Img/Online_Tableau_Sparkle.png)

Bei einer Verbindung mit einer veröffentlichten Datenquelle kann die Datenquelle entweder eine Direktverbindung oder ein Extrakt sein. Wenn Sie die Registerkarte Datenquelle auswählen, wird angezeigt, ob es sich bei der veröffentlichten Datenquelle um eine Direktverbindung oder um einen Extrakt handelt. Wenn die Datenquelle ein Extrakt ist, werden alle Aktualisierungen des Extrakts von Tableau Server verwaltet und können nur vom Server aktualisiert werden.

Informationen finden Sie unter [Bewährte Methoden für veröffentlichte Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources_about.htm).

## Änderungen an zugrunde liegenden Daten

Wenn Sie ein Feld aus den einer Datenquelle zugrundeliegenden Daten entfernen, das in einem Tableau-Arbeitsblatt verwendet wird, und dann die Datenquelle aktualisieren, wird eine Warnmeldung angezeigt, die angibt, dass das Feld aus der Ansicht entfernt wird, und dass das Arbeitsblatt aufgrund des fehlenden Feldes nicht richtig angezeigt wird.

Wenn sich die zugrunde liegenden Daten ändern, wenn beispielsweise neue Felder oder Zeilen hinzugefügt, Datenwerte oder Feldnamen geändert oder Daten gelöscht werden, spiegeln sich diese Änderungen beim nächsten Herstellen einer Verbindung mit der Datenquelle in Tableau wider. Da Tableau Desktop aber eine Datenquelle abfragt und die Daten nicht importiert, können Sie Tableau sofort aktualisieren, um die Änderungen der Daten zu übernehmen, ohne die Verbindung zu trennen. Dazu müssen die Änderungen jedoch zunächst in den zugrunde liegenden Daten gespeichert werden.

**Hinweis zur Webdokumenterstellung (Tableau Cloud und Tableau Server):** Wenn Sie direkt in Tableau Cloud oder Tableau Server eine Verbindung zu einer veröffentlichten **Flatfile** (Excel- oder Textdatei) herstellen, werden diese Daten nicht aktualisiert. Dies ist auch dann der Fall, wenn sie geändert werden. Wenn sich Ihre Daten auf einem **lokalen Server** befinden und über Tableau Desktop im Internet veröffentlicht werden, erfolgt das Rendern als Extrakt, und sie werden nicht aktualisiert. Wenn Sie über Tableau Desktop veröffentlichte Daten im Internet auf dem neuesten Stand halten möchten, können Sie Tableau Bridge verwenden. Weitere Informationen zu diesen Anforderungen finden Sie unter [Daten auf dem aktuellen Stand halten](https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm) und [Verwenden von Bridge, um Daten auf dem neuesten Stand zu halten](https://help.tableau.com/current/pro/desktop/de-de/qs_refresh_local_data.htm).