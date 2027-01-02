---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b71249d1d6066367c44020b47fb3675d96b1a875bba9ab31e53bda61236db853
title: Salesforce-CRM
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffb9bee0042673927aec7f1021dd3bb3abaa8a42a0f614eab2caacd3a3bcf66f
description: Connect Tableau to Salesforce.com CRM data using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Salesforce-CRM

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und Salesforce.com-Daten und das Einrichten einer Datenquelle beschrieben.

**Hinweise**:  
– Mit Tableau Desktop wird OAuth für alle Anmeldungen verwendet.Eine Anmeldung mit Benutzername und Kennwort ist nicht mehr möglich.  
– Tableau Prep Builder unterstützt das Herstellen von Verbindungen zu Salesforce.com-Daten.Allerdings werden nicht alle in diesem Artikel beschriebenen Connector-Optionen unterstützt.Informationen dazu, was von Tableau Prep Builder unterstützt wird, finden Sie im Thema über das [Verbinden mit Salesforce-Daten](https://help.tableau.com/current/prep/de-de/prep_connect.htm#salesforce_data) in der Tableau Prep Builder-Hilfe.  
– Tableau Desktop, Tableau Server und Tableau Cloud sind bei Verwendung des Salesforce CRM-Connectors auf Extrakte beschränkt.  

## Bevor Sie eine Verbindung herstellen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Anmeldeinformationen für die Anmeldung bei der Salesforce-Domäne (entweder Salesforce.com oder eine benutzerdefinierte Domäne) mit OAuth

## Empfehlung

### Einrichtung eines benutzerdefinierten OAuth-Clients zur Verwendung der IT-Richtlinien Ihres Unternehmens

Mit einem benutzerdefinierten OAuth-Client können Sie Ihre OAuth-Konfiguration vollständig nach Ihren eigenen IT-Richtlinien steuern.Außerdem bietet die Verwendung eines eigenen OAuth-Clients einen weiteren Vorteil: Sie sind dann nicht mehr an die Tableau-Versionszyklen und den OAuth-Client-Rotationsplan von Tableau gebunden.Informationen zum Konfigurieren Ihres eigenen OAuth-Clients finden Sie unter [Konfigurieren von benutzerdefiniertem OAuth für eine Site](https://help.tableau.com/current/server/de-de/config_oauth_sfdc.htm#configure-custom-oauth-for-a-site).

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, klicken Sie unter Verbinden \> Mit einem Server auf Mehr... und wählen Sie Salesforce.Gehen Sie dann wie folgt vor:
    
    1. Überprüfen Sie, ob die Instanz-URL korrekt ist.Der Standardwert ist login.salesforce.com.
    2. Klicken Sie auf Anmelden.Sie werden automatisch zur oben angegebenen URL weitergeleitet.
    3. Geben Sie Ihre Anmeldeinformationen für Salesforce.com ein.
    4. Wählen Sie Anmelden aus.
    5. Wählen Sie im Dialogfeld "Zugriff zulassen" die Option Zulassen aus.
        
        Falls die Verbindung nicht hergestellt werden kann, sollten Sie überprüfen, ob die Informationen für die Authentifizierung richtig sind.Treten beim Herstellen der Verbindung weiterhin Fehler auf, hat der Computer Probleme beim Finden des Servers oder Sie verfügen nicht über die Zugriffsberechtigung für die Daten.Wenden Sie sich an Ihren Netzwerkadministrator oder Salesforce-Administrator.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie eine Standardverbindung aus, oder erstellen Sie Ihre eigene benutzerdefinierte Verbindung.
        
        Unter Standardverbindung können Sie eine Auswahl aus einer Liste von vordefinierten Abfragen treffen, die häufig verwendete Objekte darstellen. Anschließend können Sie sie in den Arbeitsbereich ziehen.Alternativ können Sie unter Tabelle eine einzelne Tabelle auswählen, die von Ihrem Unternehmen erstellte benutzerdefinierte Objekte enthält. Anschließend können Sie sie in den Arbeitsbereich ziehen.
    3. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.

### Herstellen einer Verbindung mit einer Sandbox oder benutzerdefinierten Domäne

Sie können auch eine Verbindung zu einer anderen Domäne herstellen, beispielsweise zu einer Sandbox, um neue Funktionen auszuprobieren, oder zu einer benutzerdefinierten Installation, die nicht auf der Salesforce-Hauptdomäne gehostet wird.

1. Klicken Sie auf Anmelden wie oben beschrieben, um zur Seite login.salesforce.com zu gelangen.
2. Klicken Sie auf Benutzerdefinierte Domäne verwenden.
3. Geben Sie Ihre neue Sandbox oder benutzerdefinierte Domäne im Format `[domain]--[sandbox name].sandbox` ein.Beispiel: `mycustomdomain4--qa.sandbox`.

### Arbeiten mit einer Teilmenge von Spalten

Ab Tableau Desktop Version 2020.1 können Sie mit einer Teilmenge von Spalten arbeiten.

Wenn Sie eine Teilmenge von Spalten auswählen möchten, mit denen Sie arbeiten möchten, doppelklicken Sie auf Neue benutzerdefinierte SQL, und verwenden Sie diese Syntax:

`SELECT <_column1_, _column2_, […]_columnN_> FROM <_table_>`

Wenn Sie beispielsweise mit drei Spalten aus der Tabelle "Org" – "Account Rep" (Kundenbetreuer), "Department" (Abteilung) und "Cost Code" (Kostencode) – arbeiten möchten, könnten Sie Folgendes eingeben:

`SELECT AccountRep, Department, CostCode from Org`

Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

### Aktualisieren von Salesforce-Daten

Nachdem Sie die Blattregisterkarten ausgewählt haben, importiert Tableau die Daten durch Erstellen eines Extrakts.

**Hinweis:** Die erste Extraktion kann einige Zeit in Anspruch nehmen, je nach der enthaltenen Datenmenge.

Nach der ersten Extraktion können Sie eine vollständige oder inkrementelle Aktualisierung des Extrakts durchführen.Inkrementelle Aktualisierungen von Salesforce-Daten beinhalten alle Salesforce-Objekte, die seit der letzten inkrementellen Aktualisierung hinzugefügt oder geändert wurden.Die zurückgegebenen Ergebnisse sind auf die letzten 30 Tage begrenzt.

Wählen Sie zur Aktualisierung nacheinander die Optionen Daten \> \[Datenquellenname\] > Extrakt \> Aktualisieren (inkrementell) | Aktualisieren (vollständig) aus.

**Hinweis:** Die Option zur inkrementellen Aktualisierung unterstützt kein benutzerdefiniertes SQL.

## Verwenden von Beschleunigern

Sie können einen Beschleuniger verwenden, um im Handumdrehen informative Dashboard-Designs zu erstellen, die speziell für wichtige Geschäftsmetriken in Tableau Desktop und Tableau Cloud erstellt wurden. Weitere Informationen dazu finden Sie unter [Verwenden von Beschleunigern zum schnellen Visualisieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/accelerators.htm).

## Verwenden von Joins in Salesforce

Wenn Sie die Datenquelle auf der Datenquellenseite einrichten und eine Tabelle in den Arbeitsbereich ziehen, wird die Liste der Tabellen gefiltert, die für Verknüpfungen zur Auswahl stehen.Sie können Verknüpfungen auf beliebigen Zeichenfolgenfeldern und auf Feldern erstellen, die beschränkte Referenzen zwischen Tabellen sind.(Nur Left- und innere Verknüpfungen werden unterstützt.)Sie können Verknüpfungen auch zu einem späteren Zeitpunkt hinzufügen.Weitere Informationen finden Sie im Abschnitt [Verknüpfen Ihrer Daten](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.htm).

Beachten Sie, dass Salesforce-Verbindungen keine Verknüpfungen ohne Gleichheit unterstützen und den Gleichheitsoperator (=) verwenden müssen.

### Einschränkungen für datenbankübergreifende Verknüpfungen mit Salesforce

Salesforce unterstützt unter anderem das Kombinieren von Tabellen aus verschiedenen Datenbanken mithilfe von datenbankübergreifenden Verknüpfungen.Weitere Informationen finden Sie im Abschnitt über das "Kombinieren von Tabellen aus verschiedenen Datenbanken" in [Verknüpfen Ihrer Daten](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.htm).

Wenn eine Datenquelle mit mehreren Verbindungen auch mit Salesforce verbunden ist, bietet sie keine Unterstützung für folgende Funktionen:

- Direktverbindungen
- Extraktfilter
- inkrementelle Updates des Extrakts
- Anzeigen Ihrer Daten im Datenraster

## Problembehebung bei Salesforce-Verbindungen

Tableau nutzt die verschiedenen force.com-APIs zur Herstellung einer Verbindung mit Salesforce.com-, Force.com- und Database.com-Daten.Für diese Services bestehen Beschränkungen bezüglich des Datentyps und der Datenmenge, auf den bzw. die Sie zu einem bestimmten Zeitpunkt zugreifen können.Treten bei der Verbindungsherstellung Probleme auf, finden Sie möglicherweise in der nachfolgenden Liste typischer Beschränkungen eine Lösung.

### Konfiguration von Unternehmenskonto und Benutzerprofil

Damit Tableau eine Verbindung zu Salesforce-Daten herstellen kann, müssen alle der nachfolgenden Elemente sowohl für Ihr Unternehmenskonto als auch Ihr Benutzerprofil aktiviert sein:

- OAuth zum Anmelden
- REST API zum Abrufen von Metadaten
- BULK API zum Herunterladen von Objekten
- REST API zum Herunterladen von Objekten, die von der BULK API nicht unterstützt werden
- Replikations-SOAP APIs zum Abrufen von Datenänderungen

Zur Leistungsoptimierung und um sicherzustellen, dass die APIs für alle Kunden verfügbar sind, führt Salesforce.com einen Lastenausgleich durch Beschränkung der Anzahl an gleichzeitigen API-Anforderungen und der Gesamtanzahl an API-Anforderungen durch.Wenn diese Grenzwerte während einer Verbindung mit Tableau erreicht werden, tritt ein Fehler auf.Weitere Informationen zu diesen Beschränkungen finden Sie in der Salesforce.com-Entwicklerdokumentation.

Hinweis: Bei einigen Salesforce-Versionen ist möglicherweise gar kein API-Zugriff möglich.Wenden Sie sich an Ihren Salesforce-Administrator, um sicherzustellen, dass Ihr Konto Zugriff auf die oben genannten APIs hat.

### Fehler während der Extraktion

Wenn Sie mit Tableau eine Salesforce-Verbindung herstellen, werden die Daten automatisch in eine Tableau-Datenextraktions-Datei extrahiert.Manchmal können bestimmte Felder aufgrund von Zeichenbeschränkungen nicht extrahiert werden.Textfelder, die mehr als 4096 Zeichen umfassen und berechnete Felder sind daher nicht im Extrakt enthalten.Wenn Ihre Daten berechnete Felder enthalten, müssen diese nach der Extraktion in Tableau neu erstellt werden.

Die Force.com-API beschränkt Abfragen zusätzlich auf 10.000 Zeichen gesamt.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

- [5 Methoden zur Maximierung Ihrer Salesforce-Daten](https://www.tableau.com/de-de/learn/whitepapers/5-ways-maximize-your-salesforce-data) – Lesen Sie das Tableau-Whitepaper (Registrierung oder Anmeldung erforderlich).