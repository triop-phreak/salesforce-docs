---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5beed717c51f3f9ba2b15b33da51ff900b6f45fc49e8882deec36140080293de
title: Eine Verbindung zu Ihren Daten herstellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/basicconnectoverview.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/basicconnectoverview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43b8bc0f1e45ec1cd5a32323db72c120474dee211fc97066801942b2812de25c
description: Connect Tableau to data stored in files, databases, cubes, or cloud sources before building views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Eine Verbindung zu Ihren Daten herstellen

Bevor Sie mit der Erstellung einer Ansicht und der Analyse Ihrer Daten beginnen können, müssen Sie eine Verbindung zwischen Tableau Desktop Public und Ihren Daten herstellen.:Tableau Desktop Public unterstützt Verbindungen zu einer Vielzahl von Daten, die an den verschiedensten Stellen gespeichert sind.Ihre Daten können zum Beispiel in einem Tabellenblatt oder einer Textdatei auf Ihrem Computer, in einer Datenbank mit großer Datenmenge (Big Data) oder in einer relationalen oder mehrdimensionalen (Cube-)Datenbank auf einem Server in Ihrem Unternehmen gespeichert sein.Alternativ können Sie auch eine Verbindung zu öffentlich verfügbaren Daten im Internet wie beispielsweise die der US-amerikanischen Statistikbehörde (U.S. Census Bureau) oder zu einer Cloud-Datenbankquelle wie Google Analytics, Amazon Redshift oder Salesforce herstellen.Eine visuelle Anleitung zu diesem Prozess finden Sie in dem Schulungsvideo [Herstellen einer Verbindung zu Daten mit Tableau Desktop](https://www.tableau.com/de-de/learn/tutorials/on-demand/connecting-data-tableau-desktop) (3 Minuten).

Ab 2019.3 ist Tableau Catalog als Teil des Datenmanagement\-Angebots für Tableau Server und Tableau Cloud erhältlich.Wenn Tableau Catalog in Ihrer Umgebung aktiviert ist, können Sie Verbindungen nicht nur mit veröffentlichten Datenquellen, sondern auch mit Datenbanken und Tabellen aus Tableau Server im Bereich Verbinden in Tableau Desktop herstellen.Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.Ab 2021.4 verfügt Datenmanagement über virtuelle Verbindungen, einen zentralen Zugangspunkt zu Daten.Weitere Informationen dazu finden Sie unter "Informationen zu virtuellen Verbindungen und Datenrichtlinien" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_vconn_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm)\-Hilfe.

Zugehörige Ressourcen und Videos finden Sie unter [Herstellen einer Verbindung zu Daten mit Tableau Desktop](https://www.tableau.com/de-de/learn/tutorials/on-demand/connecting-data-tableau-desktop).

## Tableau Desktop und Tableau Studio

In Tableau Studio können Sie direkt über die Symbolleiste eine Verbindung zu Ihren Daten herstellen, indem Sie Verbinden auswählen.Wählen Sie im Menü Verbinden zwischen den folgenden Verbindungsoptionen:

Veröffentlichte Datenquellen: Zeigen Sie Ihre angegebene Tableau Server- oder Tableau Cloud-Site an oder stellen Sie eine Verbindung zu dieser her.

Dateien: Stellen Sie eine Verbindung zu einer lokalen Arbeitsblatt-, Text- oder Datendatei her.Im Dialogfeld Mit einer Datei verbinden können Sie eine Datei per Drag-and-Drop in den Upload-Bereich ziehen oder auf Durchsuchen klicken, um Dateien auf Ihrem Computer zu suchen.

Connectoren: Stellen Sie eine Verbindung zu einem Server, einer Datenbank oder einer Cloud-Anwendung her.Wählen Sie im Dialogfeld Connectoren aus empfohlenen Connectors aus (inkl. Microsoft SQL Server, MySQL, Oracle und Amazon Redshift), oder verwenden Sie die Suchleiste, um einen Connector in der vollständigen Liste der Unternehmens-Cloud- und Datenbankquellen zu finden.

Gespeicherte Datenquellen: Stellen Sie eine Verbindung zu einer gespeicherten Datenquelle her.Im Dialogfeld Gespeicherte Datenquellen verwenden Sie die Suchleiste, um Ihre gespeicherten Verbindungen zu filtern, oder wählen Sie eine Karte aus der Liste aus.

Wenn Sie Tableau Desktop starten, werden die Ihnen zur Verfügung stehenden Daten-Connectoren im **Verbindungsbereich** aufgeführt. Dies ist der linke Bereich auf der **Startseite**.Wählen Sie unter Nach Daten suchen die Option Tableau Server, um Daten über Tableau Server oder Tableau Cloud zu suchen.Als nächstes werden die Dateitypen aufgelistet, dann die gebräuchlichen Servertypen oder Server, mit denen Sie sich kürzlich verbunden haben.Klicken Sie auf **Mehr**, um eine vollständige Liste der Daten-Connectors anzuzeigen, die Sie verwenden können.

Für unterstützte Dateien und Datenbanken bietet Tableau standardmäßige Konnektoren, die für diese Art von Daten entwickelt und optimiert wurden.Wenn Ihr Datei- oder Datenbanktyp unter Verbinden aufgeführt ist, verwenden Sie diesen nativen Connector, um eine Verbindung zu Ihren Daten herzustellen.Sollte Ihr Datei- oder Datenbanktyp nicht aufgeführt sein, haben Sie möglicherweise die Option, eine eigene Verbindung mittels Andere Datenbanken (JDBC), Andere Datenbanken (ODBC), einem Webdaten-Connector oder einem Connector-Plugin, das über das Tableau Connector-SDK erstellt wurde, herzustellen.Tableau bietet begrenzten Support für Verbindungen, die Sie mit diesen Optionen erstellen.

Welche Daten-Connectoren von Ihrer Kopie von Tableau Desktop unterstützt werden, hängt davon ab, welche Version Sie erworben haben.Weitere Informationen finden Sie in der Liste der [Daten-Connectors](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm) auf der Tableau-Website.Nach der Herstellung einer Verbindung zu den Daten können Sie die Verbindungen speichern, damit sie im Abschnitt **Gespeicherte Datenquellen** des Bereichs **Verbinden** angezeigt werden.

Sie müssen für jede herzustellende Datenverbindung unterschiedliche Informationen bereitstellen.Für die meisten Datenverbindungen müssen Sie beispielsweise einen Servernamen und Ihre Anmeldeinformationen angeben.Bei einigen Datenverbindungen können Sie die Anweisungen [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/public/desktop/de-de/connect_basic_initialsql.htm) ausführen, und SSL-fähige Server erfordern, dass Sie das Kontrollkästchen SSL erfordern auswählen, wenn Sie eine Verbindung herstellen.In den folgenden Abschnitten werden die spezifischen Informationen behandelt, die Sie für jeden Datentyp angeben müssen, zu dem Sie eine Verbindung herstellen möchten.

**Tipp:** Sie können schnell und einfach eine Datenquelle in Tableau erstellen, indem Sie die Daten in die Zwischenablage kopieren und von dort einfügen.Weitere Informationen finden Sie unter [Erstellen einer Datenquelle oder Hinzufügen einer neuen Verbindung mit Daten aus der Zwischenablage](https://help.tableau.com/current/public/desktop/de-de/clipboard_datasource.htm).

## Anfordern eines neuen Connectors

Wenn Tableau keinen nativen (eingebauten) Konnektor für Ihre Daten hat, sollten Sie in Erwägung ziehen, einen bei der Tableau-Community anzufordern.Verwenden Sie [Ideas](https://community.tableau.com/community/ideas) in der Community, um nach Ihrem Connector zu suchen und festzustellen, ob er bereits angefordert wurde. Wenn das der Fall ist, stimmen Sie für ihn.Wenn das nicht der Fall ist, fügen Sie ihn hinzu.Tableau sieht sich regelmäßig die Ideen in der Community an, um festzulegen, welche Funktionen dem Produkt hinzugefügt werden sollen.

## Andere Artikel in diesem Abschnitt