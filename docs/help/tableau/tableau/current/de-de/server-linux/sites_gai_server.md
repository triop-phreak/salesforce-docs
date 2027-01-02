---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 927c7e13effb552b5a1db35bb6a434fe54cc272001796f2af305159e6ac4e617
title: Aktivieren von KI in Tableau für Ihre Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82334835b3cf00b4bf29c4af8a15579e92581634ade4f150893bc43242ed3de8
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren von KI auf Ihrer Tableau Server-Site

_Wird in Tableau Server ab Version 2025.3 unterstützt._

**Hinweis**: Bei Verwendung von Tableau Agent in Tableau Server ist keine zusätzliche Kapazität für Core-basierte Umgebungen erforderlich.

Informationen zum Einrichten von Tableau Agent für Tableau Cloud finden Sie unter [Aktivieren von KI für Ihre Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).

Als Tableau Server-Administrator können Sie Funktionen der generativen KI für Ihre Site konfigurieren.Die Aktivierung von KI in Tableau ermöglicht Benutzern, mit Tableau Agent in der Webdokumenterstellung, in Tableau Prep und in Dashboards (Version 2026.3 und höher) zu interagieren. Sie können dadurch die Datenanalyse vereinfachen, Berechnungen erstellen, mehr über ihr Dashboard erfahren, Erkenntnisse gewinnen und Fragen zu ihren Daten stellen.

Ab Version 2025.3 unterstützt Tableau Server die direkte Verbindung mit KI-Modellen. Ab Version 2026.3 können Sie Anforderungen auch über ein benutzerdefiniertes Gateway (Beta) übertragen.

Weitere Informationen über Tableau Agent erhalten Sie in den folgenden Ressourcen:

- [Erstellen von Ansichten und Erkunden von Daten mit Tableau Agent](https://help.tableau.com/current/pro/desktop/de-de/desktop_einstein.htm)
- [Erstellen von Tableau Prep-Schemata mit Tableau Agent](https://help.tableau.com/current/prep/de-de/prep_einstein.htm)
- [Tableau Agent in Dashboards (Beta)](https://help.tableau.com/current/pro/desktop/de-de/dashboard_narratives_overview.htm)

## Überlegungen

KI in Tableau in Tableau Server basiert darauf, dass Sie über eine eigens hergestellte Verbindung Ihren eigenen LLM-Anbieter nutzen.Beachten Sie bei der Konfiguration von KI in Tableau für Tableau Server Folgendes:

### PII und Datensicherheit

Im Gegensatz zu Tableau Cloud erfolgt bei KI in Tableau für Tableau Server die Verbindung zu einem ausgewählten LLM-Anbieter direkt über Ihre Tableau Server-Bereitstellung oder über ein benutzerdefiniertes Gateway (ab Version 2026.3).Ihre Anfragen verwenden weder die Einstein-Vertrauensebene noch die zugehörigen Daten-Governance-Funktionen, einschließlich integrierter PII-Maskierung.Tableau sendet Ihre Benutzerfrage und eine kleine zufällige Stichprobe von Werten pro Feld an Ihr LLM-Anbieterkonto.Weitere Informationen finden Sie unter [KI in Tableau und Vertrauen](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm).

### Abrechnung

Wenn Sie eine Verbindung zu Tableau Agent in Tableau Server herstellen, werden Sie die Instanz Ihres eigenen LLM-Anbieters verwenden.Da Ihre Daten über diese dedizierte Verbindung fließen, durchlaufen Ihre Anfragen nicht die Einstein-Vertrauensebene, und es fallen keine damit verbundenen Kosten an.Ihre Nutzung wird direkt in Rechnung gestellt, gemäß Ihrer Vereinbarung mit Ihrem jeweiligen LLM-Anbieter.

### Einhaltung der Unternehmensrichtlinien

Anstatt eine direkte Verbindung zu Ihrem LLM-Anbieter herzustellen, können Sie ab Tableau Server, Version 2026.3, ein benutzerdefiniertes Gateway (Beta) konfigurieren.Auf diese Weise können Sie den KI-Datenverkehr an das Modell Ihrer Wahl weiterleiten und Richtlinien wie die benutzerdefinierte Protokollierung, die Begrenzung der Anforderungsrate und Zero-Trust-Netzwerkrichtlinien erzwingen.

Zur Nutzungsverfolgung und -prüfung sendet Tableau bei jeder `/chat/completions`\- und `/embeddings`\-Anforderung die Identität des anfordernden Benutzers in Form von benutzerdefinierten HTTP-Kopfzeilen an Ihr Gateway. Dadurch können Sie die Nutzung und die Anzahl der aktiven Benutzer direkt anhand der beim Gateway eingehenden Anforderungen erfassen, ohne auf Tableau Server-Protokolle zurückgreifen zu müssen.

**Hinweis**: Die Benutzeridentität wird in den Kopfzeilen der Anfragen übertragen, nicht im Textkörper.In dieser Betaversion verwendet der Anforderungstext eine benutzerdefinierte API-Spezifikation, die kein Benutzerfeld enthält.Verwenden Sie daher für die Protokollierung die Kopfzeilen und nicht die Nutzlast.

Für die Betaversion müssen Sie ein Zwischen-Gateway entsprechend der Beta-API-Spezifikation hinzufügen, damit Ihr LLM-Gateway Anforderungen von Tableau Agent empfangen kann.Weitere Informationen finden Sie unter [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta](https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta).

Tableau verwendet für Benutzeridentitätsanforderungen die folgenden Kopfzeilen:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Anforderungs-Kopfzeile</b></td><td><b>Beschreibung</b></td></tr><tr><td><code>Tableau-User</code></td><td>Der Anzeigename des Benutzers</td></tr><tr><td><code>Tableau-UserEmail</code></td><td>Die E-Mail-Adresse des Benutzers</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>Der Tableau-Site-Name</td></tr><tr><td><code>Tableau-LLMModel</code></td><td>Das verwendete Modell</td></tr></tbody></table>

**Best-Effort-Suche**: Für die Nutzerverfolgung ist ein erfolgreicher Suchvorgang erforderlich.Beispiel: Zu `Tableau-UserEmail` wird eine Suche nach dem Best-Effort-Prinzip unternommen.Wenn diese Kopfzeile nicht vorhanden ist und basierend auf Ihrer Serverkonfiguration ausgelassen wird, schlägt die Suche fehl, aber die Anforderung wird dennoch erfolgreich verarbeitet.Um genaue Daten zur Nutzerverfolgung zu erhalten, erstellen Sie Ihre Statistiken zu Nutzung/aktiven Benutzern mithilfe einer Kopfzeile, die immer vorhanden ist, z. B. `Tableau-User`.

## Voraussetzungen für die Aktivierung von KI in Tableau Server

Zum Konfigurieren und Aktivieren von Tableau Agent für Tableau Server benötigen Sie Folgendes:

- Die Rolle „Tableau Server-Administrator“.Die Site-Einstellung für KI in Tableau ist Site-spezifisch und ermöglicht bei Aktivierung allen Benutzern mit Zugriff auf diese Site die Nutzung der KI-Funktion.
- Aktives LLM-Anbieterkonto oder Endpunkt mit benutzerdefiniertem Gateway.Je nach Authentifizierungsmethode eine aktive Bereitstellung mit API-Schlüsseln, Endpunkt-URLs oder OAuth-Anmeldeinformationen
- Ihr API-Schlüssel.Sie benötigen ihn, um Tableau Server mit Ihrem OpenAI- oder Azure OpenAI LLM-Anbieter oder Ihrem benutzerdefinierten Gateway zu verbinden, wenn Sie den Authentifizierungsmodus mit API-Schlüssel verwenden.Wir empfehlen, die bewährten Standard-Sicherheitsverfahren zu befolgen und den API-Schlüssel regelmäßig zu rotieren.
- Wenn Sie Azure OpenAI verwenden, ein bereitgestelltes Chat-/Abschluss- und Einbettungsmodell in Azure.
- Die LLM-Modelle, die Tableau Agent für Aufgaben verwenden soll, wie etwa zum Verstehen der Benutzeranforderungen und zum Zurückgeben relevanter Ausgaben.Wenn Sie eine direkte OpenAI-Verbindung verwenden, können Sie ab Version 2026.3 einfach die vorgeschlagenen Standardwerte akzeptieren.Alternativ können Sie auch Ihre eigenen Modelle auswählen.Wenn Sie Azure OpenAI oder eine benutzerdefinierte Gateway-Verbindung verwenden, müssen Sie Ihre Modelle auswählen.
    
    Für beste Ergebnisse empfiehlt Tableau die folgenden Modelle:
    
    - Zum Verstehen von Benutzeranforderungen (kleines/schnelles Aufgabenmodell): gpt-4o-mini oder höher
    - Zum Ausführen von analytischen Aufgaben (komplexe Argumentation oder großes Modell): gpt-4o oder höher oder Claude Sonnet 4.6 oder höher
    - Prozessdatenkontext (Einbettungsmodell): text-embedding-3-small oder ein ähnliches kleines Einbettungsmodell, das von Ihrem LLM-Anbieter unterstützt wird.
- Wenn Sie mit Tableau Server einen Forward-Proxy verwenden, müssen Sie ihn für die Kommunikation mit dem LLM konfigurieren.Weitere Informationen finden Sie unter [Konfigurieren eines Forward-Proxys](#configure_fwd_proxy) weiter unten.

## Unterstützte Verbindungen

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Verbindungstyp</b></td><td><b>Unterstützter Host/Anbieter</b></td><td><b>Unterstützte Authentifizierungsmodi</b></td></tr><tr><td><b>OpenAI</b></td><td>OpenAI-API</td><td>API-Schlüssel</td></tr><tr><td><b>Azure OpenAI</b> (Tableau Server Version 2026.2 und höher)</td><td>Microsoft Azure OpenAI Service</td><td>API-Schlüssel</td></tr><tr><td><b>Benutzerdefiniertes Gateway (Beta)</b> (Tableau Server Version 2026.3 und höher)</td><td>Beliebiges Modell</td><td>Keine Authentifizierung, API-Schlüssel, OAuth</td></tr></tbody></table>

## Verfügbare Funktionen

In Tableau Server sind die folgenden KI in Tableau-Funktionen verfügbar:

- Tableau-Webdokumenterstellung: Erstellt Visualisierungen oder führt Aufgaben über eine gesprächsorientierte Benutzeroberfläche durch: Dies ermöglicht Ihnen das Analysieren von Daten, das Erstellen von Visualisierungen und Berechnungen und das Gewinnen von Erkenntnissen mithilfe von Tableau Agent in der Tableau Server-Webdokumenterstellung und in Tableau Desktop (Version 2025.3 und höher).Weitere Informationen zu Tableau Agent finden Sie unter [Erkunden Sie Ihre Daten mit Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein.htm).
- Tableau Agent in Dashboards (Beta): Erfordert Tableau Server+.Nicht verfügbar bei Verwendung eines benutzerdefinierten Gateways mit OAuth-Authentifizierung.Sie müssen sich für die Beta-Version anmelden, um diese Funktion zu aktivieren.Ermöglichen Sie Dashboard-Benutzern und -Autoren, schnell einen Überblick über ihr Dashboard oder Erkenntnisse zu den darin enthaltenen Visualisierungen zu erlangen.Sie können auch Fragen zu ihren Daten über Dashboard F&A stellen.Als Dashboard-Autor können Sie jede Funktion auf der Dashboard-Ebene aktivieren oder deaktivieren.Sie können die Dashboard-Erkenntnisse auch so konfigurieren, dass bestimmte Arbeitsblätter ein- oder ausgeschlossen werden oder der Fokus nur auf bestimmten Typen von Erkenntnissen liegt.Weitere Informationen erhalten Sie unter [Tableau Agent in Dashboards (Beta)](https://help.tableau.com/current/pro/desktop/de-de/dashboard_narratives_overview.htm).
    
    **Hinweis**: Tableau Agent in Dashboards setzt voraus, dass Benutzer über die Berechtigung KI-Zugriff und Abfrage vollständiger Daten für alle Arbeitsmappen verfügen, in denen sie Tableau Agent verwenden möchten.Die Berechtigung „Abfrage vollständiger Daten“ stellt sicher, dass der Tableau Agent Zugriff auf die zugrunde liegenden Daten hat, die er für seine Funktion benötigt.Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#DashboardAgent).
- Tableau Agent in Tableau Prep: Schlägt Schritte zum Aufbereiten und Umwandeln Ihrer Daten vor: Ermöglichen Sie Benutzern, mithilfe von Tableau Agent Daten aufzubereiten sowie berechnete Felder und Schemata zu erstellen.Diese Funktion ist in der Tableau Prep-Webdokumenterstellung, in Tableau Cloud und in Tableau Prep Builder (Version 2025.3 und höher) verfügbar.Weitere Informationen zu Tableau Agent in Tableau Prep finden Sie unter [Erstellen von Tableau Prep-Schemas mit Tableau Agent](https://help.tableau.com/current/prep/de-de/prep_einstein.htm).

## Konfigurieren von KI in Tableau

Die Schritte zum Konfigurieren von KI in Tableau und die Informationen, die Sie eingeben müssen, richten sich nach dem ausgewählten LLM-Anbieter.Die Konfiguration eines unterschiedlichen LLM-Anbieters pro Site wird unterstützt.

### Schritt 1: Stellen Sie eine Verbindung zu Ihrem LLM-Anbieter oder dem benutzerdefinierten Gateway her

1. Melden Sie sich bei Tableau Server als Serveradministrator an.
2. Klicken Sie auf der Site, für die Sie die generative KI-Funktionalität aktivieren möchten, auf Einstellungen.
3. Klicken Sie unter „KI in Tableau“ auf Verbinden.
    
    ![Die Tableau Server-Site-Einstellung zum Herstellen einer Verbindung mit einem LLM-Anbieter.](/tableau/current/de-de/server-linux/de-de/Img/tab_gai_server_connect_264.png)
4. Wählen Sie im Dialog Verbindung zu LLM herstellen Ihren Anbieter aus der Dropdown-Liste der LLM-Anbieter aus.
    
    ![Das Dialogfeld „Verbindung zu LLM herstellen“ in Tableau Server mit den Optionen der LLM-Modellanbieter.](/tableau/current/de-de/server-linux/de-de/Img/tab_gai_server_connect_dropdown_264.png)
5. Führen Sie entsprechend Ihrer Auswahl Folgendes durch:
    
    - OpenAI: Geben Sie Ihren API-Schlüssel ein.
    - Azure OpenAI: Geben Sie Ihren API-Schlüssel und den Ressourcennamen ein.
        
        **Hinweis**: Ihren Ressourcennamen können Sie in Ihrem Azure OpenAI-Portal in Ihrer Azure OpenAI-Endpunkt-URL finden.Wenn Ihre URL beispielsweise „https://acme-jsmith.openai.azure.com/“ lautet, ist Ihr Ressourcenname „acme-jsmith“.Hilfe bei der Fehlerbehebung finden Sie unter [Fehlerbehebung bei der Azure OpenAI-Integration](#Troubleshoot).
    - Benutzerdefiniertes Gateway (Beta): Akzeptieren Sie den Haftungsausschluss, um sich bei der Betaversion anzumelden.
        
        - Geben Sie die URL des benutzerdefinierten Gateways ein (Beispiel: https://gateway.example.com/v1).
            
            **Hinweis**: Stellen Sie sicher, dass Sie die richtige Version bei Ihrer URL des benutzerdefinierten Gateways verwenden.
        - Wählen Sie den Authentifizierungsmodus aus.
            
            - Keine Authentifizierung: Wählen Sie diese Option, wenn das Gateway über interne Netzwerkregeln gesichert ist (z. B. IP-Zulassungslisten oder VPC/VPN-Perimeter).
            - API-Schlüssel: Geben Sie den Token/Schlüssel ein, der von Ihrem internen API-Gateway benötigt wird.
            - OAuth: Geben Sie die erforderlichen OAuth-Clientdetails an:
                
                - Client-ID und Client-Geheimnis: Für die Anwendung verwendete Anmeldeinformationen, die von Ihrem Identitätsanbieter generiert wurden.
                - Weiterleitungs-URL: Der von Tableau Server benötigte Callback-Endpunkt.Geben Sie eine gültige URL ein, die mit `/auth/add_oauth_token` endet (Beispiel: `https://<your-server-name>/auth/add_oauth_token`).Wenn Sie HTTP anstelle von HTTPS verwenden, muss der Domänenname `localhost` lauten.
                - OAuth-Konfigurationsdatei: Laden Sie eine benutzerdefinierte XML-Konfigurationsdatei hoch, die für Ihren IDP konfiguriert ist.Weitere Informationen zu [XML Elementen](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements) finden Sie im Tableau Connector-SDK.
6. Klicken Sie auf Connect (Verbinden).

### Schritt 2: Konfigurieren Sie die Modelleinstellungen

Wenn Sie OpenAI verwenden, wählen Sie die empfohlenen Modelle aus (standardmäßig ausgewählt), und klicken Sie dann auf Übernehmen.Tableau empfiehlt diese Modelle für eine optimale Leistung.Die Modelle werden automatisch aktualisiert, wenn Tableau das empfohlene Modell ändert.

Wenn Sie Azure OpenAI oder ein benutzerdefiniertes Gateway verwenden, müssen Sie Ihre Modelle selbst auswählen.Bei Azure OpenAI müssen die von Ihnen ausgewählten Modelle zunächst bereitgestellt und benannt werden.Wählen Sie für das bereitgestellte Modell einen Namen aus.Geben Sie anschließend den Namen in das entsprechende Feld ein.

Manuell ausgewählte Modelle müssen Sie auch selbst verwalten, und die Einstellung muss aktualisiert werden. Wenn ein Modell nicht mehr unterstützt wird, müssen Sie die Einstellung entsprechend aktualisieren, damit Benutzer weiterhin auf Tableau Agent zugreifen können.

1. Klicken Sie auf Modelle bearbeiten.
2. Wählen Sie im Dialog Modelleinstellungen die Modell-IDs aus, die von Ihrem LLM-Host oder -Gateway bereitgestellt werden, oder geben Sie sie selbst ein:
    
    - Benutzeranfragen verstehen: Wählen Sie die Kennung des kleinen Modells aus oder geben Sie sie ein (z. B. gpt-4o-mini oder höher).
    - Visualisierungen, berechneten Feldern und Schemata erstellen: Wählen Sie die Kennung des primären Reasoning-Modells aus oder geben Sie sie ein (z. B. gpt-4o oder Claude Cloud 4.6).
    - Datenkontext verarbeiten: Wählen Sie die Kennung des Einbettungsmodells aus oder geben Sie sie ein (z. B. text-embedding-3-small).
        
        ![Dialogfeld für die Modelleinstellungen für Tableau Server.](/tableau/current/de-de/server-linux/de-de/Img/tab_gai_server_models_264.png)
3. Klicken Sie auf Übernehmen.

### Schritt 3: Aktivieren Sie KI-Funktionen für Benutzer

**Hinweis**: Tableau Agent in Dashboards erfordert Tableau Server Version 2026.3 oder höher und Tableau Server+ und ist nicht verfügbar, wenn ein benutzerdefiniertes Gateway mit OAuth-Authentifizierung verwendet wird.

1. Klicken Sie unter KI-Einstellungen nach Feature auf Einschalten für jede Funktion, die Sie Benutzern auf dieser Site zur Verfügung stellen möchten (Tableau Agent in der Webdokumenterstellung, Tableau Agent in Tableau Prep, Tableau Agent in Dashboards (Beta)).
2. Klicken Sie oben auf der Seite Einstellungen auf Speichern.
    
    ![Site-Einstellungen für KI in Tableau für Tableau Server.](/tableau/current/de-de/server-linux/de-de/Img/tab_gai_server_AI_site_setting_264.png)

## Authentifizierung der Endbenutzer (OAuth-Gateways)

Wenn ein benutzerdefiniertes Gateway mit OAuth konfiguriert ist, werden Endbenutzer, die auf Tableau Agent zugreifen, aufgefordert, sich beim LLM-Gateway anzumelden und den Zugriff auf Tableau Agent zu erlauben.

1. Wenn Tableau Agent in einer Arbeitsmappen- oder Erstellungssitzung geöffnet wird, wird nach der Eingabe einer Frage im Agent-Bereich eine Option zum Anmelden beim LLM-Gateway angezeigt.
2. Durch Anklicken von Anmelden öffnet sich der OAuth/Identity-Provider-Anmeldebildschirm Ihres Unternehmens in einem separaten Browserfenster.
3. Nach der Authentifizierung wird der Benutzer wieder zu Tableau weitergeleitet und kann Tableau Agent verwenden.

## Konfigurieren eines Forward-Proxys

Wenn Tableau Server für die Verbindung mit dem Internet einen Forward-Proxy verwendet, können Sie Tableau Server so konfigurieren, dass für die Kommunikation mit dem LLM die Host- und Port-Einstellungen des Proxys verwendet werden.

Verwenden Sie den Befehl [tsm configuration set](https://help.tableau.com/current/server/de-de/cli_configuration_tsm.htm#TSMSet), um die Änderungen vorzunehmen.

- Verwenden Sie für HTTPS-Proxy-Hosts die folgenden Schlüssel-Wert-Paare:
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    Wenn sich Ihr Proxyserver beispielsweise unter https://proxy.example.lan:8443 befindet, führen Sie die folgenden Befehle aus:
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan`
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443`
    
    `tsm pending-changes apply`
    
    Dadurch wird Tableau Server neu gestartet.Berücksichtigen Sie dies bei der Konfiguration Ihrer Produktionsumgebung.
- Verwenden Sie für HTTP-Proxy-Hosts die folgenden Schlüssel-Wert-Paare:
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    Nachdem Sie diese Schlüssel festgelegt haben, führen Sie Folgendes aus:
    
    `tsm pending-changes apply`
    
    Dadurch wird Tableau Server neu gestartet.Berücksichtigen Sie dies bei der Konfiguration Ihrer Produktionsumgebung.

## Fehlerbehebung bei der Azure OpenAI-Integration

Wenn beim Konfigurieren oder Herstellen einer Verbindung zu Azure OpenAI für Tableau Agent Fehler auftreten, führen Sie die folgenden Schritte aus, um den Netzwerkzugriff zu testen, Bereitstellungsnamen zu überprüfen und häufige API-Fehlercodes aufzulösen.

### Überprüfen von Netzwerkkonnektivität und API-Zugriff

Führen Sie curl-Befehle direkt in einem Terminalfenster oder einer Eingabeaufforderung auf dem Tableau Server-Host aus, um zu überprüfen, ob Netzwerksicherheitsrichtlinien, Proxys und Zertifikate eine ausgehende Kommunikation mit Azure zulassen.

#### Testen der Modellerkennung

Verwenden Sie den folgenden „curl“-Befehl, um zu überprüfen, dass Tableau Server den Endpunkt Ihrer Azure-Ressource erreichen und Modelle auflisten kann:

**Hinweis**: Ihren Ressourcennamen können Sie in Ihrem Azure OpenAI-Portal in Ihrer Azure OpenAI-Endpunkt-URL finden.Wenn Ihre URL beispielsweise „https://acme-jsmith.openai.azure.com/“ lautet, ist Ihr Ressourcenname „acme-jsmith“.

**Windows**

PowerShell-Befehl:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**MacOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### Testen von Chat-Vervollständigungen (Inferenz)

Verwenden Sie den folgenden „curl“-Befehl, um zu überprüfen, dass Ihre spezifische Bereitstellung Antworten generieren kann:

**Windows**

PowerShell-Befehl:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"
$env:DEPLOYMENT\_NAME ="<DEPLOYMENT\_NAME>

curl.exe -sS -i -X POST
"https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/chat/completions" \`
-H "Content-Type: application/json" \`
-H "api-key: $env:API\_KEY"	\`		
--% -d "{\\"model\\": \\"%DEPLOYMENT\_NAME%\\", \\"messages\\": \[{\\"role\\": \\"user\\", \\"content\\": \\"Test connection\\"}\], \\"max\_completion\_tokens\\": 100}"

**MacOS**

curl -sS -i -X POST
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/chat/completions" \\
	-H "Content-Type: application/json" \\
	-H "api-key: <YOUR\_API\_KEY>" \\
	-d '{
		"model": "<DEPLOYMENT\_NAME>",
		"messages: \[
		  {"role": "user", "content": "Test connection"}
		\],
		"max\_completion\_tokens": 100
	  }'

### Bestätigen des Bereitstellungsnamens anstatt des Basismodellnamens

Ein häufiger Konfigurationsfehler besteht darin, den Namen des Basismodells (z. B. „gpt-4o“) anstelle des benutzerdefinierten Azure-Bereitstellungsnamens (z. B. „tableau-gpt-4o“) in die Tableau-Site-Einstellungen einzugeben.

- **Basismodellname**: Das zugrunde liegende LLM-Modell, das von OpenAI bereitgestellt wird (z. B. „gpt-4o“, „text-embedding-3-large“).
- **Azure-Bereitstellungsname**: Der benutzerdefinierte Alias, der dem Modell bei der Erstellung in Azure OpenAI Studio oder Azure AI Foundry zugewiesen wird.

> [!IMPORTANT]
> 
> **Wichtig**: Geben Sie in den Tableau-Site-Einstellungen sowohl für das Chat- als auch für das Einbettungsmodell immer den exakten Bereitstellungsnamen ein.Stellen Sie sicher, dass die der Bereitstellung zugewiesene Modellversion von Tableau Server unterstützt wird.

### Häufige Fehlercodes und Lösungen

Finden Sie Lösungen für häufige Fehler.

- **HTTP 500 / UNKNOWN\_ERROR** (HTTP 500, Unbekannter Fehler): Fehler beim Abrufen von Modellen
    
    - **Wahrscheinliche Ursache**: Netzwerkzugriffsproblem, falsch konfigurierter Endpunkt oder Zertifikatsblockierung auf dem Hostcomputer.
    - **Aktion**: Führen Sie den im Abschnitt [Testen der Modellerkennung](#Test_model_discovery) beschriebenen curl-Befehl auf dem Tableau Server-Host aus.Überprüfen Sie die Proxy-/Firewall-Einstellungen, und untersuchen Sie die tsm-Ausgabe und die Server-Backend-Protokolle.
        
        **Zusätzliche Ressourcen**:
        
        - [tsm security](https://help.tableau.com/current/server/de-de/cli_security_tsm.htm)
        - [Tableau Server-Dienst für die Erkundung von Serverinhalten (Content Exploration Service)](https://help.tableau.com/current/server/de-de/server_process_content-exploration.htm)
- **HTTP 404**: DeploymentNotFound (Bereitstellung nicht gefunden)
    
    - **Wahrscheinliche Ursache**: Der in Einstellungen angegebene Bereitstellungsname ist in Ihrer Azure-Ressource nicht vorhanden.
    - **Aktion**: Vergewissern Sie sich, dass Sie den benutzerdefinierten Azure-Bereitstellungsnamen (z. B. „tableau-gpt-4o“) anstatt des Basismodellnamens (z. B. „gpt-4o“) verwenden.
- **HTTP 401 / 403**: Nicht autorisiert / Verboten
    
    - **Wahrscheinliche Ursache**: Der API-Schlüssel ist ungültig oder es fehlen Azure-RBAC-Rollenberechtigungen.
    - **Aktion**: Überprüfen Sie den API-Schlüssel in den Tableau Server-Site-Einstellungen.Stellen Sie sicher, dass der Schlüssel oder die verwaltete Identität über aktive Berechtigungen für die Azure OpenAI-Ressource verfügt.