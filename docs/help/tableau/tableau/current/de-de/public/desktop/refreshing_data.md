---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fda0dffb54a6b406fd5ca8fe48e59c6436763fdfc542ee68db2cfdd34d9f073
title: Aktualisieren von Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ebf17edeb50556849b25052d7c16b98cc47c04d87884e7657b8fb829ec050a0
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

![Datenquellensymbol.](/tableau/current/de-de/public/desktop/de-de/Img/Menu_Ds.png)

Eine Direktverbindung sendet Abfragen an die Datenbank und aktualisiert die Ansicht je nach Ergebnis. Die abgefragten spezifischen Felder werden jedoch beim ersten Erstellen der Verbindung definiert. Durch das Aktualisieren der Datenquelle werden alle neuen oder geänderten Felder aktualisiert. Weitere Informationen finden Sie unter [Eine Verbindung zu Ihren Daten herstellen](https://help.tableau.com/current/public/desktop/de-de/basicconnectoverview.htm).

### Extrakt

![Symbol zur Extrahieren von Datenquellen.](/tableau/current/de-de/public/desktop/de-de/Img/Menu_Ds_Extract.png)

Durch das Aktualisieren eines Extrakts wird die Datenquelle abgefragt, aus der der Extrakt erstellt wurde, und ein Extrakt neu erstellt. Dieser Vorgang kann, je nach Größe des Extrakts, einige Zeit in Anspruch nehmen.

### Veröffentlichte Datenquelle

![Sternengefunkel-Symbol von Tableau Cloud.](/tableau/current/de-de/public/desktop/de-de/Img/Online_Tableau_Sparkle.png)

Bei einer Verbindung mit einer veröffentlichten Datenquelle kann die Datenquelle entweder eine Direktverbindung oder ein Extrakt sein. Wenn Sie die Registerkarte Datenquelle auswählen, wird angezeigt, ob es sich bei der veröffentlichten Datenquelle um eine Direktverbindung oder um einen Extrakt handelt. Wenn die Datenquelle ein Extrakt ist, werden alle Aktualisierungen des Extrakts von Tableau Server verwaltet und können nur vom Server aktualisiert werden.

## Änderungen an zugrunde liegenden Daten

Wenn Sie ein Feld aus den einer Datenquelle zugrundeliegenden Daten entfernen, das in einem Tableau-Arbeitsblatt verwendet wird, und dann die Datenquelle aktualisieren, wird eine Warnmeldung angezeigt, die angibt, dass das Feld aus der Ansicht entfernt wird, und dass das Arbeitsblatt aufgrund des fehlenden Feldes nicht richtig angezeigt wird.

Wenn sich die zugrunde liegenden Daten ändern, wenn beispielsweise neue Felder oder Zeilen hinzugefügt, Datenwerte oder Feldnamen geändert oder Daten gelöscht werden, spiegeln sich diese Änderungen beim nächsten Herstellen einer Verbindung mit der Datenquelle in Tableau wider. Da Tableau Desktop aber eine Datenquelle abfragt und die Daten nicht importiert, können Sie Tableau sofort aktualisieren, um die Änderungen der Daten zu übernehmen, ohne die Verbindung zu trennen. Dazu müssen die Änderungen jedoch zunächst in den zugrunde liegenden Daten gespeichert werden.