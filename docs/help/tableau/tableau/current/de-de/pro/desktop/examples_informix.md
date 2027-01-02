---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ca0e8decff9fa76783fdb453b67da7298540122e8731c293a97b52354ebf7aa
title: IBM Informix
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_informix.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_informix.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d11277102c213a1aeff435598d46aadbe99a66a88cc276215cd8fdcaf510779
description: Connect Tableau to an IBM Informix database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# IBM Informix

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer IBM Informix-Datenbank und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten (Hostname), und die Portnummer
- Datenbankname
- Benutzername (Benutzer-ID) und Kennwort
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?

### Port-Einstellungen

Die Portnummer hängt vom Typ des Servers ab, zu dem Sie eine Verbindung herstellen, und davon, ob Sie eine Verbindung zu einem verschlüsselten Port herstellen. Normalerweise können Sie 50.000 für einen nicht verschlüsselten Port und 60.000 für einen verschlüsselten Port verwenden. Es kann sein, dass Ihr Server für die Verwendung eines nicht standardmäßigen Ports konfiguriert ist. Wenden Sie sich an den Administrator, wenn Sie nicht wissen, zu welchem Port Sie die Verbindung herstellen sollen.

### SSL-Anforderungen

Mit diesem Connector können Sie mittels SSL-Authentifizierung eine Verbindung zu Ihrem Server herstellen. Wenn Sie in einer SSL-Umgebung arbeiten, ist Ihr Computer wahrscheinlich bereits so konfiguriert, dass er SSL unterstützt. Wenn Sie Probleme haben, eine SSL-Verbindung mit Tableau herzustellen, sollten Sie sicherstellen, dass die folgende IBM-Software auf Ihrem Computer installiert ist:

- IBM Data Server Runtime Client v10.5fp3 oder höher
- GSK8-SSL-Bibliothek

**Hinweis:** Der IBM Data Server Runtime Client und die GSK8-Bibliothek müssen für dieselbe Bitanzahl ausgelegt sein. Beispiel: Beide müssen entweder für 32 Bit oder für 64 Bit ausgelegt sein. Weitere Informationen finden Sie im Thema über die [Installation der GSK8-SSL-Bibliothek](https://www.ibm.com/support/knowledgecenter/SSEPGG_11.1.0/com.ibm.db2.luw.admin.sec.doc/doc/t0053518.html) auf der IBM-Website.

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, finden Sie Anweisungen auf der Seite [Treiber-Download](https://www.tableau.com/de-de/support/drivers).

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter Verbinden die Option Informix aus. Eine vollständige Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie Folgendes ein: den Namen des Servers, der die Datenbank hostet (Hostname), die Portnummer und den Namen der Datenbank, zu der Sie eine Verbindung herstellen möchten.
    2. Geben Sie Ihren Benutzernamen (Benutzer-ID) und das Kennwort ein.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
    3. Wählen Sie Anmelden aus.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie in der Dropdown-Liste Schema ein Schema aus, oder suchen Sie über das Textfeld ein Schema nach Namen.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.