---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a35fe066c7305718285edbed1ab0b1b0971f2ce6996f54dd4264af432b91c8a7
title: IBM DB2
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_db2.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_db2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18c51f5c7d0bd39d1604c716be6661527405cbd98435a4450a0275786aab7364
description: In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer IBM DB2-Datenbank und das Einrichten der Datenquelle beschrieben
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# IBM DB2

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer IBM DB2-Datenbank und das Einrichten der Datenquelle beschrieben. Sie können diesen Connector auch zum Herstellen einer Verbindung zu einem IBM DB2 für die z/OS-Datenbank verwenden. In den [Technischen Daten](http://www.tableau.com/de-de/products/techspecs) können Sie nachlesen, welche DB2-Datenbanken unterstützt werden.

**Hinweis:** Tableau unterstützt alle Versionen der IBM-Betriebssystemplattformen mit Ausnahme der "i"-Serie.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten (Hostname), und die Portnummer
- Datenbankname
- Benutzername (Benutzer-ID) und Kennwort
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

Dieser Connector ist für Tableau Desktop auf einem Windows-Computer vorgesehen.

### Port-Einstellungen

Die Portnummer hängt vom Typ des Servers ab, zu dem Sie eine Verbindung herstellen, und davon, ob Sie eine Verbindung zu einem verschlüsselten Port herstellen. Normalerweise können Sie 50.000 für einen nicht verschlüsselten Port und 60.000 für einen verschlüsselten Port verwenden. Es kann sein, dass Ihr Server für die Verwendung eines nicht standardmäßigen Ports konfiguriert ist. Wenden Sie sich an den Administrator, wenn Sie nicht wissen, zu welchem Port Sie die Verbindung herstellen sollen.

### SSL-Anforderungen

Mit diesem Connector können Sie mittels SSL-Authentifizierung eine Verbindung zu Ihrem Server herstellen. Wenn Sie in einer SSL-Umgebung arbeiten, ist Ihr Computer wahrscheinlich bereits so konfiguriert, dass er SSL unterstützt. Wenn Sie Probleme haben, eine SSL-Verbindung mit Tableau herzustellen, sollten Sie sicherstellen, dass die folgende IBM-Software auf Ihrem Computer installiert ist:

- IBM Data Server Runtime Client v10.5fp3 oder höher

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option IBM DB2 aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie Folgendes ein: den Namen des Servers, der die Datenbank hostet (Hostname), die Portnummer und den Namen der Datenbank, zu der Sie eine Verbindung herstellen möchten.
    2. Geben Sie Ihren Benutzernamen (Benutzer-ID) und das Kennwort ein.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
    3. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    4. Wählen Sie Anmelden aus.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie in der Dropdown-Liste Schema ein Schema aus, oder suchen Sie über das Textfeld ein Schema nach Namen.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

**Hinweis:** Der DECFLOAT-Datentyp wird von Tableau nicht unterstützt.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

[Herstellen einer Verbindung zwischen Tableau und einer Db2-Datenbank](https://www.ibm.com/support/knowledgecenter/SS6NHC/com.ibm.swg.im.dashdb.doc/connecting/connect_connecting_tableau.html) – Lesen Sie die Anweisungen zum Herstellen einer Verbindung auf der IBM-Website.