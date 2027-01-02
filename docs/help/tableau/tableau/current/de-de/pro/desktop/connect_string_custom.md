---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ce128d265632c5ead76d659ef9bdf70bca001f257ff3fff3e96e4ea0488ecd7
title: Anpassen der Verbindungszeichenfolge für native Connectoren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/connect_string_custom.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/connect_string_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81b45fb79ed1d2c8a79f4a2d20ff6bc9da4c92fdcae6ac2d5b45008b3c97dbd9
description: Customize a native connector's connection string using a TDC file and odbc-connect-string-extras.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Anpassen der Verbindungszeichenfolge für native Connectoren

Es kann vorkommen, dass Sie die Verbindung ändern möchten, die mit einem nativen Connector hergestellt wird. Sie können dies durchführen, indem Sie eine TDC-Datei (Tableau Datasource Customization) erstellen, die Konfigurationsänderungen mithilfe der Anpassung „odbc-connect-string-extras“ an die Verbindung übergibt.

Dieser Artikel gilt für Connectoren, die einen ODBC-Treiber verwenden.

> [!IMPORTANT]
> 
> **Wichtig**: TDC-Dateien können verwendet werden, um die Funktionalität einer Verbindung anzupassen oder um Probleme im Zusammenhang mit der Verbindung zu Ihren Daten zu diagnostizieren und zu lösen. Tableau ist nicht in der Lage, alle möglichen Änderungen, die Sie mit diesen Dateien vornehmen, gründlich zu testen. Das Erstellen und Verwenden von TDC-Dateien erfordert eine manuelle Bearbeitung. Deshalb ist es außerordentlich wichtig, sie gründlich zu testen, bevor sie in einer Produktionsumgebung eingesetzt werden.

## Ändern der Verbindungszeichenfolge

Wenn Tableau eine Verbindung über einen ODBC-Treiber herstellt, erstellt und übergibt es eine Verbindungszeichenfolge an den Treibermanager. Die Verbindungszeichenfolge identifiziert den Treiber und enthält sämtliche Parameter für den Treiber.

Eine Verbindungszeichenfolge kann zum Beispiel wie folgt aussehen:

DRIVER=BagelDB Driver;SERVER=bageldb.lan;UID=creamcheese;PWD=bagel;

Angenommen, Sie möchten den DRIVER-Wert „BagelDB Driver“ mit der Version 2 des Treibers „BagelDB Driver 2.0“ überschreiben und eine Portnummer hinzufügen. Die an den Treibermanager übergebene Verbindungszeichenfolge müsste wie folgt geändert werden:

DRIVER=BagelDB Driver 2.0;SERVER=bageldb.lan;UID=creamcheese;PWD=bagel;PORT=54321

Sie können die Parameter der Verbindungszeichenfolge ändern, indem Sie eine TDC-Datei und das Tag **odbc-connect-string-extras** verwenden. In der Regel ist DRIVER der einzige Parameter, der überschrieben werden kann. Andere Parameter werden an das Ende der Verbindungszeichenfolge angefügt. Mehr dazu erfahren Sie weiter unten, unter „Verwenden einer TDC-Datei“.

**Hinweis**: Aufgrund von Sicherheitseinschränkungen gibt es für die Anpassung **odbc-connect-string-extras** auf Tableau Online nur begrenzte Unterstützung. Einige Parameter werden möglicherweise nicht unterstützt.

### Verwenden einer Zulassungsliste, um Sicherheitsrisiken zu senken

> [!IMPORTANT]
> 
> **Wichtig**: Das folgende Verfahren muss von einem Tableau Server-Administrator in Tableau Server durchgeführt werden und sollte von Ihrer IT-Abteilung auf Einhaltung der Sicherheitsrichtlinien Ihres Unternehmens hin geprüft werden.

Die Anpassung **odbc-connect-string-extras** kann ein Sicherheitsrisiko darstellen. Ihr Tableau Server-Administrator kann dieses Risiko durch Angabe einer Zulassungsliste (die auch als „Sicherheitsliste“ bezeichnet wird) verwalten, in der genehmigte Parameter aufgeführt sind:

- Alle Parameter, die von „odbc-connect-string-extras“ angegeben werden, in der Liste jedoch nicht aufgeführt sind, werden herausgefiltert.
- Wenn in der Liste keine Parameter angegeben sind, sind alle Parameter erlaubt.

Die Zulassungsliste ist Liste, in der die Einträge durch Kommas getrennt werden, und zwischen den Einträgen befinden sich keine Leerzeichen.

Beispiel: Um der Zulassungsliste die Parameter **UseDeclareFetch** und **App** hinzuzufügen, führen Sie die folgenden Befehle aus:

tsm configuration set -k native\_api.ODBCConnectStringSecurityList -v UseDeclareFetch,App --force-keys

tsm pending-changes apply

Informationen über das Ausführen von tsm-Befehlen finden Sie in der [tsm-Befehlszeilenreferenz](https://help.tableau.com/current/server/de-de/tsm.htm) in der Tableau Server-Hilfe.

### Verwenden einer TDC-Datei

Eine TDC-Datei ist eine XML-Datei, die einen Anbieternamen („vendor name“), einen Treibernamen („driver name“) und einen Abschnitt namens `<connection-customization>` enthält, der mehrere Arten von Anpassungen enthalten kann (sowohl Anpassungen an der Connector-Zeichenfolge als auch an der Verbindungsfunktionalität). Bei einem nativen Connector müssen der Anbietername und der Treibername mit dem Klassennamen des Connectors übereinstimmen. Werte dazu finden Sie weiter unten in der „Liste nativer Connector-Klassen“. Vorhandene Arbeitsmappen oder Datenquellendateien, in denen der Anpassungsabschnitt bereits aktiviert ist, werden nur die eingebetteten Anpassungen verwenden, nicht die TDC-Datei.

Nachdem Sie eine TDC-Datei erstellt haben, müssen Sie diese im Ordner `Datasources` speichern, damit sie von Ihrer Verbindung verwendet werden kann. Wenn Sie eine Arbeitsmappe erstellen, die Sie in Tableau Server veröffentlichen möchten, oder wenn Sie Tableau Prep oder Tableau Bridge verwenden, müssen Sie die TDC-Datei außerdem auch in den `Datasources`\-Verzeichnissen für diese Produkte speichern. Weitere Informationen finden Sie unter [Installieren von TDC- und PROPERTIES-Dateien](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm#Publishing).

**Hinweis**: Wenn Sie eine Datenquelle oder Arbeitsmappe mit angepassten „odbc-extras“ erstellen, werden die Informationen in die Verbindungsattribute eingebettet. Aus diesem Grund können Sie eine Arbeitsmappe oder Datenquelle in Tableau Server veröffentlichen, ohne die TDC-Datei in Tableau Server installieren zu müssen.

In der TDC-Datei können Sie die Anpassung **odbc-connect-string-extras** verwenden, um Attribute an die Verbindungszeichenfolge anzufügen oder um das DRIVER-Attribut dort zu überschreiben.

### Erstellen einer TDC-Datei

1. Öffnen Sie einen Texteditor, wie zum Beispiel Notepad oder Notepad++.
2. Kopieren Sie die Informationen aus dem nachfolgend angegebenen Beispiel, fügen Sie sie in Ihre Textdatei ein, und geben Sie dann die Werte für Klasse, Anbietername und Treibername an. Verwenden Sie bei nativen Tableau-Connectoren denselben Wert für Klasse, Anbietername und Treibername.
3. Speichern Sie die Datei mit der Erweiterung „.tdc“ (z. B. `mybagel.tdc`) in dem Ordner `Datasources` für jedes Tableau-Produkt. Weitere Informationen finden Sie unter [Installieren von TDC- und PROPERTIES-Dateien](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm#Publishing).
4. Geben Sie die Anpassungen ein, die Sie an der Verbindung vornehmen möchten.

<connection-customization class='bagelDB' enabled='true' version='19.1'>  
<vendor name='bagelDB' />  
<driver name='bagelDB' />  
 <customizations>  
   <customization name='odbc-connect-string-extras' value='DRIVER=BagelDB Driver 2.0;PORT=54321' />  
 </customizations>  
</connection-customization>

## Liste der nativen Connector-Klassen

Suchen Sie in der folgenden Liste (im Format <Connector>:<Klasse>) Ihren Connector, um den Klassenwert zu erhalten, den Sie zum Anpassen der TDC-Datei benötigen.

- Actian Matrix: paraccel
- Actian Vector: vectorwise
- Amazon Aurora: aurora
- Amazon EMR (Hive): awshadoophive
- Amazon Redshift: redshift
- Spark SQL: spark
- Aster Database: asterncluster
- Azure SQL Data Warehouse: azure\_sql\_dw
- Cloudera Hadoop: hadoophive
- Denodo: denodo
- Exasol : exasolution
- Firebird : firebird
- Google BigQuery JDBC: googlebigquery
- Google Cloud SQL: googlecloudsql
- Hortonworks Hadoop Hive: hortonworkshadoophive
- IBM: BigInsights bigsql
- IBM DB2: db2
- IBM PDA (Netezza): netezza
- Kognitio: kognitio
- MapR Hadoop Hive: maprhadoophive
- MariaDB: mariadb
- MarkLogic: marklogic
- MemSQL: memsql
- Microsoft SQL Server: sqlserver
- MonetDB: monetdb
- MongoDB BI Connector: mongodb
- MySQL: mysql
- Oracle Essbase: essbase
- Other Databases (ODBC): genericodbc
- Pivotal Greenplum Database: greenplum
- PostgreSQL: postgres
- Presto: presto
- Progress OpenEdge: progressopenedge
- SAP HANA: saphana
- SAP Sybase ASE: sybasease
- SAP Sybase IQ: sybaseiq
- Snowflake: snowflake
- Splunk: splunk
- Teradata: teradata
- Tibco Data Virtualization: composite
- Vertica: vertica

### Siehe auch

[Weitere Datenbanken (ODBC)](https://help.tableau.com/current/pro/desktop/de-de/examples_otherdatabases.htm) – Hier wird beschrieben, wie Sie mithilfe des ODBC-Connectors eine Verbindung zu Ihren Daten herstellen.

[Beispiel: Anpassen einer ODBC-Verbindung](https://help.tableau.com/current/pro/desktop/de-de/odbc_customize.htm) – Enthält eine schrittweise Anleitung zur Anpassung von Funktionalitäten und ODBC-Verbindungszeichenfolgen.

[Tableau und ODBC](https://help.tableau.com/current/pro/desktop/de-de/odbc_tableau.htm) – Dieses Thema bietet Hintergrundinformationen zu ODBC, beschreibt, wie Tableau die Funktion eines ODBC-Treibers ermittelt, und enthält eine Liste häufig gestellter Fragen.

[Referenz für Anpassungen an Tableau-Funktionen](https://help.tableau.com/current/pro/desktop/de-de/odbc_capabilities.htm) – Hier werden Anpassungen aufgeführt, mit deren Hilfe Sie festlegen können, welche Tableau-Funktionen von der Datenquelle unterstützt werden.

[ODBC-/SQL-Anpassungsreferenz](https://help.tableau.com/current/pro/desktop/de-de/odbc_sql.htm) – Enthält eine Liste von Anpassungen, die die Teile der ODBC- und SQL-Standards darstellen, die von dem ODBC-Treiber unterstützt werden.