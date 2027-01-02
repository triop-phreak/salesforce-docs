---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06b69d5d5e306e25065dceddbef00db751923adad00eb488749fe2e6d0d45c45
title: Zusammensetzbare Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/datasource_extend_compose.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/datasource_extend_compose.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 849f424e64967c4031b41fe298119fcd9ccbd6e30a5c42f024eab7cb09096b96
description: Compose and extend published data sources to combine and republish them without altering originals.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Zusammensetzbare Datenquellen

Ab Tableau 2026.2 können Sie veröffentlichte Datenquellen (Published Data Sources, PDS) zusammensetzen und eine veröffentlichte Datenquelle veröffentlichen.

- **Zusammenführen veröffentlichter Datenquellen**: Verknüpfen Sie mehrere veröffentlichte Datenquellen in Ihrem Datenmodell, und verwenden Sie das zusammengeführte Ergebnis als neue, veröffentlichungsfähige Datenquelle, wobei die ursprünglichen Datenquellen intakt bleiben.
- **Veröffentlichen einer erweiterten veröffentlichten Datenquelle**: Stellen Sie eine Verbindung mit einer veröffentlichten Datenquelle her, überschreiben Sie semantische Definitionen (z. B. durch Umbenennen von Feldern oder Erstellen neuer Berechnungen), und veröffentlichen Sie dann die geänderte Version als neue Datenquelle.

## Beispiel: Buchhandlung

Nehmen wir als Beispiel zwei vorhandene PDS: (1) _Buchhandlungsumsätze_ und (2) _Buch, Ausgabe und Verlag_.Stellen Sie sich vor, jeder Buchhändler hat seine eigene Datenquelle _Buchhandlungsumsätze_, und die Datenquelle _Buch, Ausgabe und Verlag_ wird zentral vom Lager verwaltet.

Wenn Sie ein lokaler Buchhändler sind, können Sie eine Verbindung sowohl zur Datenquelle _Buchhandlungsumsätze_ Ihres Geschäfts als auch zu _Buch, Ausgabe und Verlag_ des Lagers herstellen.Auf der Registerkarte „Datenquelle“ werden die einzelnen Datenquellen aus Gründen der Übersichtlichkeit in der Benutzeroberfläche in Containern dargestellt.Sie können eine datenquellenübergreifende Beziehung herstellen, um die neue, zusammengeführte Datenquelle namens _Detaillierte Umsätze_ zu erstellen.

![Ein Datenmodell mit dem Namen „Detaillierte Umsätze“ mit zwei PDS, die durch eine Beziehungsmarkierung („Nudel“) verbunden sind](/tableau/current/de-de/pro/desktop/de-de/Img/pds_detailedsales.png)

Wenn Sie ein Arbeitsblatt öffnen und die Semantik im Datenbereich ändern, **erweitern** Sie die Datenquelle _Detaillierte Umsätze_.Sie könnten beispielsweise ein berechnetes Feld für den **Verkaufspreis** (Sales Price) mit der folgenden Formel `[Price]*(1-[Discount])` erstellen.Der **Preis** (Price) befindet sich in der Tabelle „Ausgabe“ (Edition) von _Buch, Ausgabe und Verlag_, und **Rabatt** (Discount) befindet sich in der Vereinigung „Umsätze“ (Sales) von _Buchhandlungsumsätze_ (Bookshop Sales).

Um Ihre neue Datenquelle für andere in Ihrem Geschäft freizugeben, können Sie Ihre Arbeit als eine eigenständige erweiterte, zusammengeführte Datenquelle veröffentlichen.

## Veröffentlichen einer erweiterten veröffentlichten Datenquelle

Ab Tableau 2026.2 können Sie Ihre semantischen Überschreibungen an einer PDS veröffentlichen, anstatt diese Änderungen in einer Arbeitsmappe als lokale Datenquelle zu speichern.

1. Stellen Sie eine Verbindung zu einer veröffentlichten Datenquelle her.
2. Nehmen Sie Ihre Änderungen vor (z. B. Berechnungen hinzufügen, Sätze erstellen oder Feldnamen und -eigenschaften ändern).Im Zusammenhang mit dem Erweitern von Datenquellen werden diese als **Überschreibungen** bezeichnet.
3. Veröffentlichen Sie Ihre Version der Datenquelle mit einem eindeutigen und beschreibenden Namen.

## Zusammenführen veröffentlichter Datenquellen

Ab Tableau 2026.2 können mehrere veröffentlichte Datenquellen in einer Arbeitsmappe oder im Notizblock einer neuen veröffentlichten Datenquelle miteinander verknüpft werden.Noch besser ist, dass das Datenmodell, das mehrere PDS enthält, als eine neue veröffentlichte Datenquelle veröffentlicht werden kann.

1. Stellen Sie eine Verbindung zu einer veröffentlichten Datenquelle her.
2. Verwenden Sie im Arbeitsbereich auf der Registerkarte „Datenquelle“ die Schaltfläche **Veröffentlichte Datenquelle hinzufügen**, um eine Verbindung zu weiteren veröffentlichten Datenquellen herzustellen.
    
    **Hinweis**: Zusammenführbarkeit wird nur zwischen veröffentlichten Datenquellen unterstützt.Eine lokale Flatfile können Sie nicht direkt in einer veröffentlichten Datenquelle zusammenführen.Veröffentlichen Sie zuerst die Flatfile, und verwenden Sie diese dann als veröffentlichte Datenquelle.
3. Richten Sie eine Beziehung zwischen Tabellen datenquellenübergreifend hinweg ein.
4. (Optional) Erweitern Sie die Datenquellen wie gewünscht (z. B. durch Ändern von Feldnamen oder Erstellen von Berechnungen).
5. (Optional) Veröffentlichen Sie das Ergebnis mit einem eindeutigen und beschreibenden Namen.

## Vererbung und Aktualität der Daten

**Verbindungstyp**

Wenn Sie eine veröffentlichte Datenquelle in einer erweiterten oder zusammengeführten Datenquelle verwenden, überlegen Sie sorgfältig, ob Sie direkt eine Verbindung herstellen oder einen Extrakt anfertigen möchten.

Wenn das Lager aus dem vorherigen Beispiel der Datenquelle _Buch, Ausgabe und Verlag_ neue Titel hinzugefügt hat, hängt es von Ihrem Verbindungstyp ab, wann diese Titel je in der Datenquelle _Detaillierte Umsätze_ angezeigt werden.

- Wenn Sie eine Verbindung direkt hergestellt haben und das Lager seine Datenquelle aktualisiert, gibt _Detaillierte Umsätze_ die neuen Daten erst wieder, wenn sie neu geladen oder aktualisiert wird.
- Wenn Sie einen Extrakt erstellt haben, enthält _Detaillierte Umsätze_ einen Extrakt von _Buch, Ausgabe und Verlag_, und keinen neuen Extrakt der zugrunde liegenden Datenquelle.Berücksichtigen Sie bei der Suche nach neuen Titeln in _Detaillierte Umsätze_, wann _Buch, Ausgabe und Verlag_ aktualisiert wird.

**Überschreibungen**

Wenn Sie eine Datenquelle erweitern, werden Ihre Änderungen auf der zugrunde liegenden PDS draufgelegt, anstatt dass die Quelle direkt geändert wird.Wenn Sie Attribute der zugrunde liegenden Datenquelle überschreiben (z. B. ein Feld umbenennen), werden Ihre Änderungen durch Aktualisieren der zugrunde liegenden Datenquelle nicht rückgängig gemacht.

Sie können jederzeit das Menü für Ihre lokale Datenquelle öffnen und die vorgenommenen Überschreibungen überprüfen.

![Das Dropdown-Menü „Daten“ mit der Menüoption „Überschriebene Elemente überprüfen“](/tableau/current/de-de/pro/desktop/de-de/Img/pds_reviewoverridesmenu.png)

Das Dialogfeld **Überschriebene Elemente überprüfen** zeigt zusammenfassend an, was hinzugefügt, geändert oder anderweitig modifiziert wurde.Sie können mehrere Überschreibungen markieren, um sie mit einem einzigen Klick zurückzusetzen.

![Ein Beispiel für das Dialogfeld „Überschriebene Elemente überprüfen“, in dem hinzugefügte, geänderte und ausgeblendete Überschreibungen angezeigt werden](/tableau/current/de-de/pro/desktop/de-de/Img/pds_reviewoverridesdialog.png)

In Tableau 2026.2 werden im Dialogfeld „Überschriebene Elemente überprüfen“ die folgenden Änderungen nachverfolgt:

- Umbenennen von Feldern
- Erstellen von Berechnungen
- Erstellen von Gruppen
- Erstellen von Partitionen
- Kombinieren von Feldern
- Ausblenden von Feldern

**Hinweis**: Die Roadmap enthält Pläne für weitere Überschreibungen (z. B. das Ändern von Feldbeschreibungen, das Umschalten zwischen diskret/fortlaufend und Kennzahl/Dimension, Änderungen beim Datentyp, Beginn des Geschäftsjahres sowie Standardwerte für Sortierung, Farbe und Form).In den Überschreibungen ab Tableau 2026.2 werden diese jedoch nicht nachverfolgt.

## Terminologiedetails

Eine **veröffentlichte Datenquelle** (Published Data Source, PDS) ist eine Datenquelle, die in Tableau Cloud oder Tableau Server als eigenständiges Asset veröffentlicht ist.Veröffentlichte Datenquellen können im Web erstellt oder in Tableau Desktop veröffentlicht werden.Veröffentlichte Datenquellen können sowohl erweitert als auch zusammengeführt werden.Erweitern bezieht sich auf das Überschreiben (d. h. Hinzufügen oder Ändern) semantischer Definitionen.Beim Verfassen müssen mehrere veröffentlichte Datenquellen kombiniert werden.

Eine lokale Datenquelle ist die Datenquelle, wie sie in einer Arbeitsmappe vorliegt.Eine lokale Datenquelle kann eine Flatfile, eine direkte oder virtuelle Verbindung zu einer Datenbank oder eine Verbindung zu einer veröffentlichten Datenquelle sein.Ein **Erweitern** findet innerhalb der lokalen Datenquelle statt.Das neue Verhalten in Tableau 2026.2 besteht darin, dass die erweiterte Datenquelle veröffentlicht werden kann, anstatt dass die Erweiterungen lokal in der Arbeitsmappe als lokale Datenquelle verbleiben.

Eine **zusammengeführte Datenquelle** ist eine Datenquelle, deren Datenmodell zwei oder mehr veröffentlichte Datenquellen enthält.Vor Tableau 2026.2 war das Kombinieren veröffentlichter Datenquellen nur auf Blattbasis mittels Datenverschmelzung möglich – was dann nur als Arbeitsmappe und nicht als PDS veröffentlicht werden konnte.In Tableau 2026.2 und höher können Sie veröffentlichte Datenquellen miteinander verknüpfen und das Ergebnis als neue Datenquelle veröffentlichen.

## Zugreifen auf Datenquellen

Wenn Sie mit erweiterten oder zusammengeführten Datenquellen arbeiten, müssen Sie über Zugriff auf alle betroffenen Datenquellen verfügen.Es gibt keinen teilweisen Zugriff auf eine zusammengeführte Datenquelle.Das heißt, wenn ein Benutzer nicht über die Berechtigung zum Herstellen einer Verbindung mit der Datenquelle _Buchhandlungsumsätze_ aus dem obigen Beispiel verfügt, kann dieser Benutzer überhaupt nicht auf die zusammengeführte Datenquelle _Detaillierte Umsätze_ zugreifen.

## Einschränkungen bei Abhängigkeiten

Zusammengesetzte oder erweiterte Datenquellen basieren auf anderen veröffentlichten Datenquellen und bilden so eine Kette von Abhängigkeiten.Um Leistung und Zuverlässigkeit zu schützen, schränkt Tableau ein, von wie vielen veröffentlichten Datenquellen eine zusammengesetzte oder erweiterte Datenquelle abhängen kann und wie tief diese verschachtelt sein können.

- **Abhängigkeiten insgesamt**: Die Anzahl der veröffentlichten Datenquellen in der vorgelagerten Verzweigung einer Datenquelle (sie selbst plus jede PDS, auf dem sie aufbaut).
    
    - Wenn dieselbe veröffentlichte Datenquelle mehrmals in der Abhängigkeitskette von veröffentlichten Datenquellen auftaucht, zählt sie Tableau für jede Verwendung ein Mal.Eine Datenquelle, die denselben vorgelagerten PDS an mehreren Stellen erneut verwendet, kann den Grenzwert für die Gesamtanzahl von Abhängigkeiten erreichen, selbst wenn die Anzahl der unterschiedlichen PDS kleiner ist.
- **Verschachtelungstiefe**: Die Länge der längsten Kette von verschachtelten Quellen.Eine Datenquelle, die direkt auf einer veröffentlichten Datenquelle aufbaut, hat eine Tiefe von 1.

<table style="width: 100%;"><colgroup><col><col><col><col></colgroup><tbody><tr><td>Limit</td><td>Standardeinstellung</td><td>Fehlermeldung</td><td>Wird wann überprüft?</td></tr><tr><td>Datenquellen pro zusammengesetzter Datenquelle</td><td>500</td><td>Zu viele Datenquellen in dieser zusammengesetzten Datenquelle.</td><td>Wenn Sie eine zusammengesetzte Datenquelle öffnen oder verwenden, einschließlich des Ladens einer Arbeitsmappe mit der Datenquelle.</td></tr><tr><td>Abhängigkeiten insgesamt</td><td>100</td><td>Das Veröffentlichen einer Datenquelle mit mehr als 100&nbsp;PDS-Abhängigkeiten wird nicht unterstützt.</td><td>Wenn Sie eine zusammengesetzte Datenquelle veröffentlichen.</td></tr><tr><td>Verschachtelungstiefe</td><td>20</td><td>Das Veröffentlichen einer Datenquelle mit mehr als 20 verschachtelten Ebenen wird nicht unterstützt.</td><td>Wenn Sie eine zusammengesetzte Datenquelle veröffentlichen.</td></tr></tbody></table>

Es ist wichtig zu beachten, dass diese Grenzwerte für Abhängigkeiten technische Sicherheitsmaßnahmen sind und die meisten Datenquellen diese niemals erreichen werden.

### Warum Veröffentlichungslimits niedriger als Gesamtlimits sind

Indem die Veröffentlichungslimits (100 / 20) niedriger als das Gesamtlimit (500) gehalten werden, werden Fehler vermieden, wenn eine vorgelagerte Quelle später ihre eigenen Abhängigkeiten hinzufügt.Dieser Puffer hilft, dass Ihre nachgelagerten Quellen auch dann weiter funktionieren, wenn vorgelagerte Komplexitäten auftreten.

### Beschränkungen für zusammengeführte veröffentlichte Datenquellen

**Extrakte**

In Tableau 2026.2 können nur live zusammengeführte Datenquellen als eigenständiges Datenquellen-Asset veröffentlicht werden.Sie können jedoch eine Arbeitsmappe veröffentlichen, die eine extrahierte, zusammengeführte Datenquelle enthält.Der Extrakt muss in Tableau Desktop vorgenommen werden, da ein Extrahieren von zusammengeführten Datenquellen im Web in dieser Version nicht verfügbar ist.Diese Extraktbeschränkungen stehen auf der Roadmap und sollen in zukünftigen Versionen aufgehoben werden.

**Datenverbindungen**

Nicht alle Daten-Connectoren unterstützen zusammengeführte Datenquellen.Zusammengesetzte Datenquellen sind in Cubes oder Verbindungen, die gespeicherte Prozeduren verwenden, nicht verfügbar.Zusätzlich ist es für die Unterstützung zusammensetzbarer Datenquellen erforderlich, dass ein Connector datenbankübergreifende Verknüpfungen, linke Verknüpfungen und Detailgenauigkeitsausdrücke (Level of Detail Expressions, LODs) unterstützt.

Zu inkompatiblen Daten-Connectoren gehören konkret:

- Firebird 3
- Google Analytics
- JSON (da JSON nur als einzelne Tabelle unterstützt wird)
- Microsoft SQL Server Analysis Services
- Odata
- Oracle Essbase
- Salesforce
- SAP NetWeaver Business Warehouse (BW)
- Splunk
- Teradata OLAP-Connector

**Datenbankübergreifende Verknüpfungen in zusammengeführten Datenquellen**

In Tableau 2026.2 werden datenbankübergreifende Verknüpfungen in zusammengeführten Datenquellen in allen Fällen verwendet, auch wenn die veröffentlichten Datenquellen dieselben Verbindungen und Datenbankanmeldeinformationen verwenden.Leistungsoptimierungen, um dieses Verhalten bei identischen Verbindungen zu vermeiden, stehen auf der Roadmap für zukünftige Versionen.

**Eingebettete Anmeldeinformationen**

In der ersten Version von zusammensetzbaren Datenquellen (Juni und Juli 2026) werden eingebettete Anmeldeinformationen für veröffentlichte Datenquellen in zusammengesetzten Datenquellen nicht gespeichert.Stattdessen werden Benutzer zur Eingabe des Benutzernamens und Kennwortes für die Datenbank aufgefordert, auch wenn die eingebetteten Anmeldeinformationen der zugrunde liegenden Datenquelle vorhanden sind.Dieses Problem ist in Tableau Cloud 2026.2.5 und höher sowie im Wartungsupdate für Tableau Server und Tableau Desktop 2026.2.1 und höher behoben.