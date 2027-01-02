---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fd2ef6e3d2cecdc572bd8f29c753ebe3cc6e8711548f9e2673c38697b5c07f6
title: Snowflake
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_snowflake.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6181e77a65e00c6c3b314669c9805739292c4fc3e71a664cf61e95b67fb7ab2f
description: Connect Tableau to a Snowflake data warehouse and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Snowflake

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einem Snowflake Data Warehouse und das Einrichten der Datenquelle beschrieben.

## Hinweise zur Verwendung: Schlüsselpaar-Authentifizierung mit Snowflake

- Um die Verwendung der Schlüsselpaar-Authentifizierung mit Snowflake zu unterstützen, müssen Sie einen ODBC-Treiber von Snowflake mit der Version 3.4.0 oder höher installieren.
- Die Schlüsselpaar-Authentifizierung ist für Tableau Desktop, Tableau Prep und Tableau Cloud seit Version 2024.3 und in Tableau Server in Version 2025.1 verfügbar.
- Ihre gespeicherten Anmeldeinformationen müssen genau übereinstimmen (einschließlich der Rolle), damit die Option „spezifischer Benutzername“ verfügbar ist, wenn eine Arbeitsmappe mit einer eingebetteten Snowflake OAuth-Verbindung in Tableau Server veröffentlicht wird. Wenn Sie eine Arbeitsmappe mit einer Verbindung entwickeln, die eine Rolle enthält, die gespeicherten Anmeldeinformationen auf Tableau Server die Rolle jedoch nicht enthalten, ist die Option „spezifischer Benutzername“ nicht verfügbar.
- Das Veröffentlichen und Bearbeiten von Arbeitsmappen und Datenquellen mit Snowflake-Schlüsselpaar-Authentifizierung wird in der Webdokumenterstellung nicht unterstützt. Sie müssen Tableau Desktop verwenden, um die Arbeitsmappen oder Datenquellen zu erstellen und zu bearbeiten, die dann auf Ihrer Site veröffentlicht werden können.

**Hinweis:** Snowflake hat die Verwendung von Single-Faktor-Authentifizierung (Benutzername und Kennwort) seit Mai 2025 eingestellt.  
– Weitere Informationen finden Sie hier: [Requiring MFA ahead of schedule](https://docs.snowflake.com/en/user-guide/security-mfa-rollout#requiring-mfa-ahead-of-schedule "Link zu Snowflake-Benutzerdokumenten für MFA") (Vorzeitige Voraussetzung von MFA).  
– Lesen Sie diesen Artikel der Tableau-Knowledgebase-Artikel, um Maßnahmen zu ergreifen und sicherzustellen, dass Ihre Snowflake-Verbindungen in Tableau nicht unterbrochen werden: [Auslauf von Single-Faktor-Authentifizierung in Snowflake](https://help.salesforce.com/s/articleView?id=004810953&type=1 "Link zum Knowledgebase-Artikel ")

**Wichtig:** In bestimmten Fällen kann ein Fehler angezeigt werden:  
\[Snowflake\]\[Support\] (40470) Konvertierungsfehler in Spalte... Numerischer Wert liegt außerhalb des zulässigen Bereichs. Fehlercode: A3E43C3B  
– Lesen Sie diesen Artikel der Tableau-Knowledgebase-Artikel, um Maßnahmen zu ergreifen und sicherzustellen, dass Ihre Snowflake-Verbindungen in Tableau nicht unterbrochen werden: [Auslauf von Single-Faktor-Authentifizierung in Snowflake](https://help.salesforce.com/s/articleView?id=004810953&type=1 "Link zum Knowledgebase-Artikel ")

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, zu dem Sie eine Verbindung herstellen möchten
- Authentifizierungsmethode:
    
    - **OAuth**: Verwenden Sie diese Methode, wenn Sie den Verbund von einem Identitätsanbieter aus aktivieren möchten.
    - **OAuth-Client-Anmeldeinformationen**: Verwenden Sie eine Client-ID und ein Geheimnis, um Anwendungsfälle vom Typ „Maschinen-zu-Maschine“ zu ermöglichen. Weitere Informationen zu Snowflake-Client-Anmeldeinformationen finden Sie unter [Konfigurieren von externem OAuth für Snowflake: Flow für Client-Anmeldeinformationen](https://help.tableau.com/current/pro/desktop/de-de/config_oauth_snowflake_client_creds.htm) (Konfigurieren von externem OAuth für Snowflake: Client Credentials Flow). **Hinweis:** Diese Option wurde mit Version 2026.2 hinzugefügt.
    - **Benutzername und Kennwort**: Verwenden Sie diese Methode, wenn Sie Benutzeranmeldeinformationen in Snowflake speichern möchten.
    - **Okta-Benutzername und -Kennwort**: Verwenden Sie diese Methode, wenn Sie Okta zur Verwaltung Ihrer Authentifizierung verwenden möchten.
    - Schlüsselpaar-Authentifizierung: Verwenden Sie öffentliche und private Schlüsselpaar-Anmeldeinformationen für eine sicherere Verbindung.
    - Programmgesteuertes Zugriffstoken: Sehen Sie nach unter den [Voraussetzungen](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#prerequisites "Snowflake-Voraussetzungen für die Verwendung von programmgesteuerten Zugriffstoken zur Authentifizierung") von Snowflake, um Informationen darüber zu erhalten, ob das von Ihnen verwendete Snowflake-Konto alle dokumentierten Anforderungen für die Verwendung von programmgesteuerten Zugriffstoken erfüllt. Weitere Informationen zum Erstellen eines programmgesteuerten Snowflake-Zugriffstokens finden Sie unter [Erstellen eines programmgesteuerten Zugriffstokens](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#generating-a-programmatic-access-token "Erstellen eines programmgesteuerten Zugriffstokens in Snowflake").

- Die Anmeldeinformationen, die für die von Ihnen gewählte Authentifizierungsmethode erforderlich sind.
    
    **Hinweis**: Wenn Sie die Schlüsselpaar-Authentifizierung verwenden, müssen Sie zum Erstellen der Schlüssel OpenSSL Version 3.x oder höher verwenden.
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt
- (Optional) Alle benutzerdefinierten Treiberparameter oder eine neue Standard-VARCHAR-Größe zur Verwendung mit dieser Verbindung.

**Hinweis**: Um Tableau Cloud oder Tableau Server mit Schlüsselpaar-Authentifizierung zu verwenden, müssen Sie die Anmeldeinformationen auch in Tableau Cloud oder Tableau Server speichern, bevor Sie Arbeitsmappen zum Teilen veröffentlichen können. Weitere Informationen finden Sie unter [Konfigurieren von Tableau für Snowflake Schlüsselpaar-Authentifizierung](https://help.tableau.com/current/pro/desktop/de-de/snowflake_key_pair_auth.htm).

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

**Hinweis:** Um die Verwendung der Schlüsselpaar-Authentifizierung mit Snowflake zu unterstützen, müssen Sie einen ODBC-Treiber von Snowflake mit der Version 3.4.0 oder neuer installieren.

## Herstellen der Verbindung und Einrichten der Datenquelle

Nachdem Sie Snowflake als Ihre Verbindung ausgewählt haben, wird ein Dialogfeld mit drei Registerkarten angezeigt. Verwenden Sie die Registerkarte Allgemein, um Server, Warehouse und Authentifizierungstyp auszuwählen. Sie können auch die Registerkarte Initiale SQL-Befehle auswählen, wenn Sie einen SQL-Befehl am Anfang jeder Verbindung ausführen möchten. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm). Schließlich können Sie auf der Registerkarte Erweitert optional benutzerdefinierte Treiberparameter und eine VARCHAR-Standardgröße hinzuzufügen.

Informationen zum Konfigurieren von OAuth für Verbindungen zwischen Tableau und Snowflake finden Sie unter [Konfigurieren von OAuth für Snowflake-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/snowflake_oauth.htm) und [Externes OAuth für Snowflake](https://help.tableau.com/current/pro/desktop/de-de/snowflake_oauth_idp.htm).

### Tableau mit Ihren Daten verbinden

1. Wählen Sie auf dem Bildschirm Verbinden unter Mit einem Server die Option Mehr und dann Snowflake aus.
2. Geben Sie auf der Registerkarte Allgemein den Namen des Servers ein, zu dem Sie eine Verbindung herstellen möchten.
3. (Optional) Geben Sie die Rolle und das Warehouse ein.
4. Wählen Sie die zu verwendende Authentifizierungsmethode aus: Anmelden mit OAuth, Benutzername und Kennwort, Okta-Benutzername und -Kennwort oder Mit Schlüsselpaar anmelden.
5. (optional) Wählen Sie Initiale SQL-Befehle aus, wenn Sie einen SQL-Befehl am Anfang jeder Verbindung ausführen möchten. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
6. (Optional) Geben Sie für Tableau Desktop und Server auf der Registerkarte Erweitert alle benutzerdefinierten Parameter ein, die Sie für diese Verbindung verwenden möchten. (In Tableau Cloud nicht verfügbar)
7. Führen Sie die Anmeldeschritte für die ausgewählte Authentifizierungsmethode aus:
    - Mit OAuth anmelden:
        
        1. Klicken Sie auf Anmelden.
        2. Melden Sie sich auf der daraufhin geöffneten Webseite bei Snowflake an, indem Sie Ihren Benutzernamen und Ihr Kennwort eingeben und „Anmelden“ auswählen. Alternativ können Sie Single Sign-On auswählen, wenn Snowflake für die Unterstützung von SSO konfiguriert ist.
        3. Klicken Sie auf OK , um die Autorisierung für den Zugriff auf Ihre Snowflake-Daten zu bestätigen.
    - Melden Sie sich mit OAuth-Client-Anmeldeinformationen an (dies ist eine Option ab 2026.2):
        
        1. Geben Sie als Benutzernamen die Client-ID und als Kennwort das Client-Geheimnis ein.
        2. Geben Sie die URL für die OAuth-Tokenanforderung und den OAuth-Gültigkeitsbereich ein (in den meisten Fällen sind diese erforderlich).
        3. Klicken Sie auf Sign In (Anmelden).
    - Benutzername und Kennwort:
        
        1. Geben Sie den Benutzernamen und das optionale Kennwort ein.
        2. Klicken Sie auf Sign In (Anmelden).
    - Benutzername und Kennwort (mit programmgesteuertem Zugriffstoken):
        
        1. Geben Sie den mit dem Token verknüpften Benutzernamen und die Tokenzeichenfolge in das Feld „Kennwort“ ein.
        2. Klicken Sie auf Sign In (Anmelden).
    - Okta-Benutzername und -Kennwort:
        
        1. Geben Sie den Benutzernamen und das optionale Kennwort ein.
        2. Geben Sie den optionalen SAML-IdP ein (die URL für Ihren Okta-Server).
        3. Klicken Sie auf Anmelden.
    - Mit Schlüsselpaar anmelden:
        
        1. Geben Sie in Server die Snowflake-Serveradresse ein.
        2. Geben Sie das Warehouse und optional die Rolle ein.
        3. Wählen Sie unter Authentifizierung die Option Mit Schlüsselpaar anmelden aus.
        4. Geben Sie den Benutzernamen ein, der mit diesen Schlüsseln verknüpft ist.
        5. Navigieren Sie in Private Schlüsseldatei zu der P8-Datei, die Ihren privaten Schlüssel enthält.
        6. (Optional) Geben Sie des Kennwort der privaten Schlüsseldatei, falls sie durch eines geschützt ist.
8. Befolgen Sie als Nächstes die Anweisungen unter „Einrichten der Datenquelle“.

Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.

### Timeout des Zugriffstokens: Zugriffstoken-TDC immer validieren

Der Snowflake-Zugriffstoken läuft nach 10 Minuten ab. Bei bestimmten Extrakt-Aktualisierungsprozessen werden zu einem späteren Zeitpunkt im Auftrag neue Verbindungen hergestellt, wenn der Zugriffstoken abgelaufen ist. Um dieses Problem zu beheben, haben wir eine neue Funktion hinzugefügt, die seit Tableau 2024.2 standardmäßig aktiviert ist. Um diese Funktion in älteren Versionen zu aktivieren, können Sie den folgenden TDC-Datei verwenden.

```
<connection-customization class='snowflake' enabled='true' version='10.0'>    <vendor name='snowflake' />    <driver name='snowflake' />    <customizations>        <customization name='CAP_OAUTH_VALIDATE_ALWAYS' value='yes'/>    </customizations></connection-customization>
```

Dieses TDC kann mit Tableau Desktop oder Tableau Server verwendet werden, indem es in den Datenquellenordner des Tableau-Repositorys aufgenommen wird. Für Tableau Cloud können Sie Bridge verwenden und einen benutzerdefinierten TDC konfigurieren, indem Sie dort eine Verbindung herstellen. Weitere Informationen finden Sie unter [Anpassen und Optimieren einer Verbindung](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm).

**Hinweis:** Eingebettete TDC-Dateien werden mit Schemata nicht unterstützt.

### Anpassen der Verbindung mithilfe von Treiberparametern

Sie können die mit dem Snowflake-Connector vorgenommene Verbindung ändern, indem Sie in der Registerkarte Erweitert Treiberparameter an die Verbindungszeichenfolge anhängen.

**Hinweis:** Sie können die von Tableau generierten Treiberparameter nicht ändern; Sie können lediglich die Parameter anhängen.

Diese Syntax gibt beispielsweise einen Proxyserver an, der verwendet werden soll, wenn die `no_proxy`\-Werte nicht erfüllt sind und Hostnamen den Proxyserver umgehen dürfen:

Proxy=http://proxyserver.company:80;no\_proxy=.trustedserver.com;

Ein weiteres Beispiel für benutzerdefinierte Treiberparameter finden Sie unter [Verwenden eines Proxys für Snowflake](#Use).

Sie können auch eine alternative Größe für VARCHAR in das Feld Standardmäßige VARCHAR-Größe (Bytes) eingeben. Weitere Einzelheiten zur Verwendung dieses Felds und den Auswirkungen auf die Leistung finden Sie in der Snowflake ODBC-Dokumentation.

**Hinweis:** Wenn Sie Anpassungen wünschen, ohne sie in die Datenquelle einzubetten, können Sie unter Windows Parameter in der Registrierung konfigurieren (nur Parameter, die als "Konfigurationsparameter" gekennzeichnet sind, sind verfügbar). Einzelheiten zu Treiberparametern finden Sie unter [ODBC-Konfigurations- und Verbindungsparameter](https://docs.snowflake.com/de/user-guide/odbc-parameters.html) auf der Snowflake-Website.

### Einrichten der Datenquelle

Gehen Sie auf der Datenquellenseite wie folgt vor:

1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
2. Wählen Sie in der Dropdown-Liste Warehouse ein Warehouse aus, oder suchen Sie im Textfeld anhand des Namens nach einem Warehouse.
    
    **Hinweis:** Wenn Sie dieses Feld leer lassen und kein Warehouse auswählen, verwendet Tableau Ihr virtuelles Warehouse in Snowflake.
    
    Weitere Informationen finden Sie unter [Standardmäßige virtuelle Warehouses in Snowflake](#Default).
3. Wählen Sie in der Dropdown-Liste Datenbank eine Datenbank aus, oder suchen Sie mithilfe des Textfeldes nach einer Datenbank anhand ihres Namens.
4. Wählen Sie in der Dropdown-Liste Schema ein Schema aus, oder suchen Sie mithilfe des Textfeldes ein Schema anhand seines Namens.
5. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
6. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.

**Hinweis**: Wenn Sie Ihre Arbeitsmappen mit der Schlüsselpaar-Authentifizierung veröffentlichen, achten Sie darauf, dass Sie den richtigen Authentifizierungstyp im Abschnitt **Datenquellen verwalten** des Fensters **Arbeitsmappe veröffentlichen** auswählen.

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Standardmäßige virtuelle Warehouses in Snowflake

Wenn Sie eine Snowflake-Datenquelle erstellen, erstellen Sie sowohl ein Snowflake-Warehouse (für Rechenressourcen) als auch Snowflake-Datenbanken (für Datenressourcen). Sowohl Warehouses als auch Datenbanken benötigen Berechtigungen für den Zugriff. Sie können verschiedene Warehouses verwenden, um auf dieselbe Datenbank zuzugreifen, je nach erforderlicher Rechenleistung, vorausgesetzt, Sie verfügen über Berechtigungen für jedes Warehouse und jede Datenbank.

Wenn Sie eine Datenquelle anlegen, haben Sie die Möglichkeit, ein Warehouse aus einer Dropdownliste auszuwählen. Wenn Sie dieses Feld leer lassen und kein Warehouse auswählen, verwendet Tableau Ihr standardmäßiges virtuelles Snowflake-Warehouse. Wenn Sie diese Datenquelle oder Arbeitsmappe anschließend veröffentlichen, verwendet Tableau bei der Verbindung eines Benutzers das standardmäßige virtuelle Snowflake-Warehouse dieser Person.

Jedem Benutzer sollte ein Standard-Warehouse zugewiesen werden, damit Tableau dieses als Standard verwenden kann, um eine Arbeitsmappe aus einer Snowflake-Datenquelle zu öffnen.

## Verwenden eines Proxys für Snowflake

Sie können von Tableau aus über einen Proxy eine Verbindung zu Snowflake herstellen. Wenn Sie Tableau ab Version 2019.4 oder höher verwenden, können Sie dies im Dialogfeld „Connector“ konfigurieren, indem Sie die erforderlichen Parameter auf der Registerkarte **Erweitert** eingeben.

Beispiel:

`proxy=http://proxyserver.company:80`

Informationen zu den Parametern, die verwendet werden sollten, finden Sie in der [Snowflake-Dokumentation](https://docs.snowflake.net/manuals/user-guide/odbc-parameters.html).

**Hinweis:** Tableau verwendet keinen DSN, um eine Verbindung mit Snowflake herzustellen. Daher können Sie die Anweisungen in der Snowflake-Dokumentation zur Verwendung eines DSN ignorieren.

Wenn Sie eine Version von Tableau vor 2019.4 verwenden, können Sie dies konfigurieren, indem Sie die Parameter in eine TDC-Datei unter Verwendung von `odbc-connect-string-extras` eingeben.

Beispiel:

Kopieren

```
<connection-customization class='snowflake' enabled='true' version='19.1'>        <vendor name='snowflake' />            <driver name='snowflake' />                <customizations>                <customization name='odbc-connect-string-extras' value='proxy=http://proxyserver.company:80' />                </customizations></connection-customization>
```

Weitere Informationen finden Sie unter [Anpassen der Verbindungszeichenfolge für native Connectoren](https://help.tableau.com/current/pro/desktop/de-de/connect_string_custom.htm).

## Problembehebung

Eine gute Ressource ist [Best Practices for Using Tableau with Snowflake](https://resources.snowflake.com/ebooks/best-practices-for-using-tableau-with-snowflake) (Best Practices für die Verwendung von Tableau mit Snowflake) auf der Snowflake-Website (Registrierung erforderlich).

### Leistung und Abrufgröße

Um die beste Leistung zu erzielen, insbesondere für Auszüge, muss Tableau eine optimale Abrufgröße ermitteln. Dies kann durch das Festlegen von Grenzwerten für Felder mit variabler Länge verbessert werden.

Darüber hinaus fügt Tableau weiterhin Leistungsverbesserungen mit der Abrufgröße für Snowflake-Verbindungen hinzu, beginnend mit Tableau Desktop und Tableau Server in 2024.3 und Tableau Cloud ab 2025.1.

#### Ermitteln der aktuellen Abrufgröße

Die verwendete Abrufgröße wird in den Tabprotosrv-Protokollen protokolliert. Tabprotosrv ist der Sandbox-Prozess des Treibers. Nachfolgend finden Sie ein Beispiel:

ODBCRowsetSource::ODBCRowsetSource: Versuch, die Zeilenabrufgröße auf 4128 Zeilen mit 254 Bytes pro Zeile festzulegen

#### Längenbeschränkungen für variable Felder

Bei Verwendung unbegrenzter VARCHAR- oder VARBINARY-Felder gibt der Treiber eine Feldgröße von 16 MB zurück. Dies führt dazu, dass Tableau Speicher basierend auf der angegebenen maximalen Länge und nicht auf Grundlage der tatsächlichen Datengröße zuweist. Das hat zur Folge, dass Tableau eine kleine Abrufgröße verwendet, um innerhalb der Speichergrenzen zu bleiben, was zu erheblichen Leistungs- und Speicherproblemen führt.

Hierfür gibt es mehrere Lösungsmöglichkeiten:

- Fügen Sie der Spaltendefinition in der Datenbank eine Begrenzung hinzu, beispielsweise VARCHAR(256), oder schließen Sie die Tabelle in eine Ansicht ein, die dasselbe tut.
- Verwenden Sie das Feld „Standard-VARCHAR-Größe (Byte)“ auf der Registerkarte Erweitert, wenn in Tableau Desktop eine Verbindung mit Snowflake hergestellt wird. Dies wurde in Tableau 2024.3 von „Maximale VARCHAR-Größe“ umbenannt, hat aber die gleiche Funktion. Es legt den Parameter `default_varchar_size parameter` für den ODBC-Treiber fest, der die Feldgröße begrenzt, die an Tableau zurückgegeben wird. Weitere Informationen finden Sie unter [Konfigurations- und Verbindungsparameter für ODBC](https://docs.snowflake.com/de/developer-guide/odbc/odbc-parameters "Externer Link zu Snowflake-Dokumenten") in der Snowflake-Dokumentation.

### Fehler: \[Snowflake\]\[Support\] (40470) Konvertierungsfehler in Spalte... Numerischer Wert liegt außerhalb des zulässigen Bereichs. Fehlercode: A3E43C3B

Dieser Fehler wurde hinzugefügt, um Kunden zu warnen, wenn eine Snowflake-Datenquelle das Datentypfeld `NUMERIC` beinhaltet, das einen Zahlenwert enthält, der außerhalb des von Tableau unterstützten zulässigen Bereichs `Number (Whole)` liegt.

In Snowflake-Verbindungen mit Tableau werden Datentypfelder vom Typ `NUMERIC` als `SQL_C_SBIGINT`\-Felder abgerufen, wenn `Number (Whole)` verwendet wird. Der `Number (Whole)`\-Bereich reicht von den Werten `-9,223,372,036,854,775,808` bis `9,223,372,036,854,775,807`. `NUMERIC`\-Datentypen haben eine maximale Präzision von 38 Digits.

Um dieses Problem zu beheben, ändern Sie den Datentyp des bzw. der Problemfeld(er) von `Number (Whole)` in `Number (Decimal)` oder `String`.

- Untersuchen Sie gemeinsam mit Ihrem Datenbankadministrator, welches Feld einen Wert enthalten könnte, der außerhalb des zulässigen Bereichs liegt.
- Alternativ können Sie einzeln alle `Number (Whole)`\-Datentypen in Ihrer Datenverbindung in `Number (Decimal)` oder `String` ändern, bis der Fehler nicht mehr angezeigt wird.

Informationen zum Ändern von Felddatentypen finden Sie unter [Datentypen](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles_datatypes.htm "Ändern von Feldtypen in Tableau").

### Fehler: PROGRAMMATIC\_ACCESS\_TOKEN NO 390422 INCOMING\_REQUEST\_BLOCKED

Beim Öffnen von Inhalten, die mit einem eingebetteten programmgesteuerten Zugriffstoken eine Verbindung zu Snowflake herstellen, zeigt diese Fehlermeldung an, dass die Client-IP-Adresse nicht in der Zulassungsliste aufgeführt ist.

Um dieses Problem zu beheben, stellen Sie sicher, dass die in der Fehlermeldung aufgeführte Client-IP zur Snowflake-Zulassungsliste hinzugefügt wird. Weitere Informationen finden Sie in der Snowflake-Dokumentation unter [Verwendung von programmgesteuerten Zugriffstoken für die Authentifizierung](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#label-pat-prerequisites-network).

## Häufig gestellte Fragen

Ich habe die Fehlermeldung „Dieses Feld XXX existiert nicht.“ erhalten. Was soll ich tun?

Dieser Fehler tritt auf, wenn Sie ein berechnetes Feld verwenden, zum Arbeitsblatt hinzufügen und die Datenquelle durch die Snowflake-Daten ersetzen (benutzerdefinierte SQL).

Verwenden Sie die Funktion **Feldverweise ersetzen**, um den Fehler zu beheben. Weitere Informationen zum Ersetzen von Feldverweisen finden Sie unter [Feldverweise ersetzen](https://help.tableau.com/current/pro/desktop/de-de/howto_connect.htm).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

## Andere Artikel in diesem Abschnitt