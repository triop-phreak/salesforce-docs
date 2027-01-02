---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da4eec9c155d63e8d67fff5c43f595c0d952d0fbce8642e479cee53b0a8b7848
title: Konfigurieren von Tableau Server für OpenID Connect
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/openid_auth_server_config.md
canonical_url: https://help.tableau.com/current/server/de-de/openid_auth_server_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 707c134dfd27ddd31e36d3754305dfdca3b0ff2f6e4ca7f2e92b8c0509028878
description: Configure Tableau Cloud or TCM to use OpenID Connect for single sign-on.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Tableau Server für OpenID Connect

In diesem Thema wird beschrieben, wie Tableau Server für die Verwendung von OpenID Connect (OICD) für SSO (Single Sign-on) konfiguriert wird.Dies ist ein Schritt in einem mehrere Schritte umfassenden Prozess.Die folgenden Themen enthalten Informationen zur Konfiguration und Verwendung von OIDC mit Tableau Server.

1. [OpenID Connect](https://help.tableau.com/current/server/de-de/openid_auth.htm) – Übersicht
2. [Konfigurieren des Identitätsanbieters für OpenID Connect](https://help.tableau.com/current/server/de-de/openid_auth_idp_config.htm)
3. Konfigurieren von Tableau Server für OpenID Connect (an dieser Stelle befinden Sie sich gerade)
4. [Anmelden bei Tableau Server mit OpenID Connect](https://help.tableau.com/current/server/de-de/openid_auth_signing_in.htm)

**Hinweise:**

- Bevor Sie die hier beschriebenen Schritte ausführen, müssen Sie den OpenID-Identitätsanbieter (Identity Provider, IdP) wie in [Konfigurieren des Identitätsanbieters für OpenID Connect](https://help.tableau.com/current/server/de-de/openid_auth_idp_config.htm) beschrieben konfigurieren.
- Die in diesem Artikel beschriebenen Verfahren gelten möglicherweise auch für OIDC-Authentifizierung, die mit Identitätspools konfiguriert ist.Befolgen Sie jedoch zuerst [Bereitstellen und Authentifizieren von Benutzern mithilfe von Identitätspools](https://help.tableau.com/current/server/de-de/identity_pools.htm) und kehren Sie bei Bedarf zu diesem Artikel zurück.
- OIDC-SSO (Single Sign-On) wird von der REST API und von tabcmd nicht unterstützt.Zum Verwenden von [tabcmd](https://help.tableau.com/current/server/de-de/tabcmd.htm) oder der [REST API](https://help.tableau.com/current/api/rest_api/de-de/help.htm "Öffnet die Hilfe zur REST API in einer neuen Registerkarte.") müssen sich Benutzer mithilfe eines TableauID-Kontos bei Tableau Server anmelden.

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850.Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm).
2. Wählen Sie auf der Registerkarte KONFIGURATIONBenutzeridentität und Zugriff > Authentifizierungsmethode aus.
3. Wählen Sie im Dropdown-Menü unter AuthentifizierungsmethodeOpenID Connect aus.
4. Wählen Sie unter "OpenID Connect" OpenID-Authentifizierung für den Server aktivieren aus.
5. Geben Sie die OpenID-Konfigurationsinformation für Ihre Organisation ein:
    
    ![Bild einer OpenID Connect-Konfiguration in TSM](/tableau/current/de-de/server/de-de/Img/tsm_ui_oidc.png)
    
    **Hinweise:**
    
    - Für **Schritt 3:** Wenn Ihr Provider mit einer Konfigurationsdatei auf Ihrem lokalen Computer arbeitet (statt mit einer Datei, die über eine öffentliche URL bereitgestellt wird), können Sie die Datei mit dem Befehl [tsm authentication openid <commands>](https://help.tableau.com/current/server/de-de/cli_authentication_tsm.htm#TSMOIDC) spezifizieren.Eine lokale IdP-Konfigurationsdatei geben Sie mit dem Befehl `--metadata-file <file_path>` an.
    - Für **Schritt 4:** Ab Tableau Server 2025.3 können Sie SLO (Single Logout) aktivieren und eine URL angeben, zu der Benutzer nach der Abmeldung weitergeleitet werden sollen.
    - Für Schritt 5: Ab Tableau Server 2026.2 können Sie Benutzerattribute und deren Funktionen als Teil des OIDC-Authentifizierungsworkflows aktivieren.Weitere Informationen finden Sie unter [Benutzerattribute in OIDC-Claims](https://help.tableau.com/current/server/de-de/openid_auth.htm#user_attributes).
6. Klicken Sie nach der Eingabe Ihrer Konfigurationsdaten auf Ausstehende Änderungen speichern.
7. Klicken Sie oben auf der Seite auf Ausstehende Änderungen:
    
    ![Die Symbolleiste von Tableau Server Manager, in der angezeigt wird, dass es ausstehende Änderungen gibt.](/tableau/current/de-de/server/de-de/Img/tsm-ui-pending-changes-btn.png)
8. Klicken Sie auf Änderungen anwenden und neu starten.

Das Verfahren in diesem Abschnitt beschreibt, wie Sie die Befehlszeilenschnittstelle von TSM zum Konfigurieren von OpenID Connect verwenden.Sie können auch eine Konfigurationsdatei für die Erstkonfiguration von OpenID Connect verwenden.Siehe [openIDSettings-Entität](https://help.tableau.com/current/server/de-de/entity_openid.htm).

1. Legen Sie mithilfe des Befehls `configure` von [tsm authentication openid <commands>](https://help.tableau.com/current/server/de-de/cli_authentication_tsm.htm#TSMOIDC) die folgenden erforderlichen Optionen fest:
    
    - `--client-id <id>`: Gibt die Client-ID des Anbieters an, die Ihr IdP Ihrer Anwendung zugewiesen hat.Beispiel: `“xxxkjwdlnaoiloadjkwha"`.
    
    - `--client-secret <secret>`: Gibt den geheimen Client-Schlüssel für den Anbieter an.Dies ist ein Token, das von Tableau zur Verifizierung der Authentizität der Antwort vom Identitätsanbieter verwendet wird.Dieser Wert ist ein geheimer Schlüssel und sollte sicher aufbewahrt werden.Beispiel: `“xxxhfkjaw72123="`.
    
    - `--config-url <url>` oder `--metadata-file <file_path>`: Gibt den Speicherort der "json"-Anbieterkonfigurationsdatei an.Verwenden Sie `--config-url`, wenn der Anbieter eine öffentliche "JSON"-Discovery-Datei hostet.Geben Sie ansonsten stattdessen einen Pfad zum lokalen Computer und einen Dateinamen für `--metadata-file` an.
    
    - `--return-url <url>`:Die URL Ihres Servers.Dies ist normalerweise der öffentliche Name Ihres Servers, wie z. B. `"http://example.tableau.com"`.
    
    Führen Sie beispielsweise den folgenden Befehl aus:
    
    `tsm authentication openid configure --client-id “xxxkjwdlnaoiloadjkwha" --client-secret “xxxhfkjaw72123=" --config-url "https://example.com/openid-configuration" --return-url "http://tableau.example.com"`
    
    **Hinweis:** 
    
    - Es gibt weitere optionale Konfigurationsmöglichkeiten, die Sie für Open ID Connect mithilfe der [openIDSettings-Entität](https://help.tableau.com/current/server/de-de/entity_openid.htm) festlegen können.Alternativ können Sie [tsm authentication openid <commands>](https://help.tableau.com/current/server/de-de/cli_authentication_tsm.htm#TSMOIDC) verwenden.Wenn Sie darüber hinaus die Zuordnung von IdP-Claims konfigurieren müssen, lesen Sie die Informationen unter [Optionen für "openid map-claims"](https://help.tableau.com/current/server/de-de/cli_authentication_tsm.htm#Options2).
    - Ab Tableau Server 2025.3 können Sie [tsm authentication openid <commands>](https://help.tableau.com/current/server/de-de/cli_authentication_tsm.htm#TSMOIDC) verwenden, um optional Single Logout (SLO) zu aktivieren.
2. Geben Sie den folgenden Befehl ein, um Open ID Connect zu aktivieren:
    
    `tsm authentication openid enable`
3. Führen Sie `tsm pending-changes apply` aus, um die Änderungen zu übernehmen.
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply).

## Konfigurieren von OpenID für die Verwendung eines Forward-Proxys

Standardmäßig ignoriert Tableau Server die Proxy-Einstellungen und sendet alle OpenID-Anfragen direkt an den IdP.

Ab Tableau Server 2021.2.2 und höher können Sie Tableau Server so konfigurieren, dass der Proxy-Host und die Port-Einstellungen verwendet werden, um den OpenID-IdP zu kontaktieren, wenn Tableau so konfiguriert ist, dass ein Forward-Proxy für die Verbindung zum Internet verwendet wird.

Wie Sie Tableau Server konfigurieren, hängt davon ab, wie Sie den Forward-Proxy in Ihrer Organisation implementiert haben:

- Der Forward-Proxy wird auf dem Windows-Computer konfiguriert, auf dem Tableau Server ausgeführt wird.
- Tableau Server sendet den gesamten ausgehenden Datenverkehr direkt an einen Forward-Proxy-Server, der in Ihrer Organisation betrieben wird.

### Proxy-Konfiguration des Windows-Systems

Wenn Ihre Organisation einen Forward-Proxy auf jedem Windows-Computer konfiguriert hat, verwenden Sie diese Methode, um die System-Proxy-Konfiguration für OpenID auf Tableau Server zu verwenden.Führen Sie die folgenden Befehle aus:

tsm configuration set -k tomcat.useSystemProxies -v true

tsm pending-changes apply

### Forward-Proxyserver

Verwenden Sie den Befehl [tsm configuration set](https://help.tableau.com/current/server/de-de/cli_configuration_tsm.htm#TSMSet), um die Änderungen vorzunehmen.

- Verwenden Sie für HTTPS-Proxy-Hosts die folgenden Schlüssel-Wert-Paare:
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    Wenn sich Ihr Proxyserver beispielsweise unter `https://proxy.example.lan:8443` befindet, führen Sie die folgenden Befehle aus:
    
    tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan
    
    tsm configuration set -k tomcat.https.proxyPort -v 8443
    
    tsm pending-changes apply
- Verwenden Sie für HTTP-Proxy-Hosts die folgenden Schlüssel-Wert-Paare:
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    Nachdem Sie diese Schlüssel festgelegt haben, führen Sie `tsm pending-changes apply` aus.

## Anpassen und Steuern des Datenzugriffs mithilfe von Benutzerattributen

Bei Benutzerattributen handelt es sich um von Ihrer Organisation definierte Benutzermetadaten. Benutzerattribute können verwendet werden, um den Zugriff in einem typischen attributbasierten Zugriffssteuerungsmodell (Attribute-Based Access Control, ABAC) zu bestimmen. Benutzerattribute können jegliche Aspekte des Benutzerprofils umfassen, einschließlich Aufgabenbereiche, Abteilungszugehörigkeit, Managementebene usw. Sie können aber auch auf Kontextinformationen zur aktuellen Sitzung basieren, wie z. B. von wo aus sich der Benutzer angemeldet oder welche Sprache er eingestellt hat.

Indem Sie Benutzerattribute in Ihren Workflow einbeziehen, können Sie mithilfe des Datenzugriffs und der Personalisierung die Benutzererfahrung steuern und anpassen.

- **Datenzugriff**: Benutzerattribute können verwendet werden, um Datensicherheitsrichtlinien durchzusetzen. Dadurch wird sichergestellt, dass Benutzer nur die Daten sehen können, zu deren Anzeige sie berechtigt sind.
- **Personalisierung**: Durch die Übergabe von Benutzerattributen (wie Standort und Rolle) können Ihre Inhalte so angepasst werden, dass nur die Informationen angezeigt werden, die für den jeweiligen Benutzer, der auf den Inhalt zugreift, relevant sind – so kann jeder Benutzer die Informationen leichter finden, die er benötigt.

**Zusammenfassung der Schritte zum Übergeben von Benutzerattributen**

Der Prozess zur Aktivierung von Benutzerattributen in einem Workflow sieht zusammengefasst so aus:

1. Aktivieren Sie die Benutzerattributeinstellung.
2. Einbeziehen von Benutzerattributen in die Assertion
3. Stellen Sie sicher, dass der Inhaltsautor Benutzerattributfunktionen und entsprechende Filter verwendet
4. Überprüfen Sie den Inhalt

### Schritt 1: Aktivieren Sie die Benutzerattributeinstellung

Aus Sicherheitsgründen werden Benutzerattribute in einem Authentifizierungsworkflow nur validiert, wenn die Benutzerattributeinstellung von einem Server-Administrator aktiviert wurde.

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850. Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm).
2. Wählen Sie auf der Registerkarte KONFIGURATION Benutzeridentität und Zugriff (User Identity & Access) > Authentifizierungsmethode.
3. Wählen Sie im Dropdown-Menü unter Authentifizierungsmethode (Authentication Method) die Option SAML aus.
4. Aktivieren Sie in **Schritt 8** das Kontrollkästchen Erfassung von Benutzerattributen während der SAML-Authentifizierung aktivieren (Enable capture of user attributes during SAML authentication).
5. Wenn Sie fertig sind, gehen Sie wie folgt vor:
    
    1. Klicken Sie auf Ausstehende Änderungen speichern (Save Pending Changes).
    2. Klicken Sie oben auf der Seite auf die Schaltfläche Ausstehende Änderungen (Pending Changes).
    3. Klicken Sie auf Änderungen anwenden und neu starten (Apply Changes and Restart).

### Schritt 2: Einbeziehen von Benutzerattributen in die Assertion

Stellen Sie sicher, dass die Assertion die Benutzerattribute enthält.

**Hinweis:** Attribute in der SAML-Antwort unterliegen der Längenbeschränkung von maximal 4.096 Zeichen, mit Ausnahme von `scope`\- oder `scp`\-Attributen. Wenn die Attribute in der Antwort – einschließlich der Benutzerattribute – dieses Limit überschreiten, entfernt Tableau die Attribute und übergibt stattdessen das Attribut `ExtraAttributesRemoved`. Der Inhaltsautor kann dann eine Berechnung mit dem Attribut `ExtraAttributesRemoved` erstellen, um zu bestimmen, wie der Inhalt den Benutzern angezeigt werden soll, wenn das Attribut erkannt wurde.

**Beispiel**

Angenommen, Ihr Mitarbeiter Fred Suzuki ist Manager der Region Süd. Sie möchten sicherstellen, dass Fred bei der Überprüfung von Berichten nur Daten für die Region Süd sehen kann. In solch einem Szenario können Sie das Benutzerattribut „Region“ in die SAML-Antwort einfügen, wie im folgenden Beispiel gezeigt.

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### Schritt 3: Sicherstellen, dass der Inhaltsautor Attributfunktionen mit einfügt

Stellen Sie sicher, dass der Inhaltsautor die Benutzerattributfunktionen und zugehörige Filter mit einfügt, um zu steuern, welche Daten in seinen Inhalten angezeigt werden können. Um sicherzustellen, dass die Benutzerattribut-Assertionen an Tableau übergeben werden, muss der Inhalt eine der folgenden Benutzerattributfunktionen enthalten:

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

Welche Funktion der Inhaltsautor verwendet, hängt davon ab, ob die Benutzerattribute einen einzelnen Wert oder mehrere Werte zurückgeben sollen. Weitere Informationen zu diesen Funktionen und Beispiele dazu finden Sie unter [Benutzerfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm#user_attributes) in der Tableau-Hilfe.

**Hinweise:**

- Eine Vorschau von Inhalten mit diesen Funktionen ist nicht verfügbar, wenn sie in Tableau Desktop oder Tableau Cloud verfasst werden. Die Funktion gibt in diesem Fall NULL oder FALSE zurück. Um sicherzustellen, dass die Benutzerfunktionen wie erwartet funktionieren, empfehlen wir dem Autor, die Funktionen nach Bereitstellung der Inhalte zu überprüfen.
- Um sicherzustellen, dass Inhalte wie erwartet dargestellt werden, kann der Inhaltsautor eine Berechnung einfügen, die das Attribut `ExtraAttributesRemoved` verwendet, um 1) zu prüfen, ob dieses Attribut überhaupt vorhanden ist, und 2) zu bestimmen, was in diesem Fall mit dem Inhalt geschehen soll, z. B. eine Meldung anzeigen. Tableau wird das Attribut `ExtraAttributesRemoved` nur dann hinzufügen und alle anderen Attribute (außer `scp` oder `scope`) entfernen, wenn die Attribute in der SAML-XML länger als 4.096 Zeichen sind. Dies dient dazu, eine optimale Leistung zu gewährleisten und Speicherbeschränkungen einzuhalten.

**Beispiel**

In Fortsetzung des oben in [Schritt 2: Einbeziehen von Benutzerattributen in die Assertion](#step_pass_user_attribute) aufgeführten Beispiels kann der Autor `USERATTRIBUTEINCLUDES`einfügen, um die Benutzerattribut-Assertion „Region“ an eine Arbeitsmappe zu übergeben. Beispiel: `USERATTRIBUTEINCLUDES('Region', [Region])`, wobei „Region“ das Benutzerattribut und \[Region\] eine Spalte in den Daten ist. Mithilfe der neuen Berechnung kann der Autor eine Tabelle mit Manager- und Vertriebsdaten erstellen. Wenn die Berechnung hinzugefügt wird, gibt die Arbeitsmappe wie erwartet „False“-Werte zurück.

![](/tableau/current/de-de/server/de-de/Img/uaf_calc_view.png)

Um nur die Daten anzuzeigen, die in der eingebetteten Arbeitsmappe der Region Süd zugeordnet sind, kann der Autor einen Filter erstellen und ihn so anpassen, dass Werte angezeigt werden, wenn für die Region Süd „True“ festgelegt ist. Wenn der Filter angewendet wird, bleibt die Arbeitsmappe wie erwartet leer, da die Funktion „False“-Werte zurückgibt und der Filter so eingestellt ist, dass nur „True“-Werte angezeigt werden.

![](/tableau/current/de-de/server/de-de/Img/uaf_filter_view.png)

### Schritt 4: Überprüfen Sie den Inhalt

Überprüfen und validieren Sie den Inhalt.

**Beispiel**

Abschluss des obigen Beispiels von [Schritt 3: Sicherstellen, dass der Inhaltsautor Attributfunktionen mit einfügt](#step_include_uaf) Sie sehen, dass die Umsatzdaten in der Ansicht an Fred Suzuki angepasst wurden, da sein Benutzerkontext die Region Süd ist.

![](/tableau/current/de-de/server/de-de/Img/uaf_embedded_view_south.png)

Die Manager für die in der Arbeitsmappe dargestellten Regionen sollten den jeweiligen Wert sehen, der ihrer Region zugeordnet ist. Beispielsweise sieht Sawdie Pawthorne aus der Region West Daten speziell für ihre Region.

![](/tableau/current/de-de/server/de-de/Img/uaf_embedded_view_west.png)

Manager, deren Regionen in der Arbeitsmappe nicht repräsentiert sind, sehen eine leere Arbeitsmappe.

### Bekannte Probleme und Einschränkungen

Es gibt einige bekannte Probleme und Einschränkungen, die Sie bei der Arbeit mit Benutzerattributfunktionen berücksichtigen sollten.