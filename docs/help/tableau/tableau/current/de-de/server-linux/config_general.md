---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a940f02821b5dd6f90aeb70da828b44d7caa21c7883ff28c616c3a1c1206cef
title: Konfigurieren der Einstellungen für den ursprünglichen Knoten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/config_general.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b682f042b1d4263510e32e22837811c5076fc873a1d837d0ce5e8bd71109bc0
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der Einstellungen für den ursprünglichen Knoten

Auf dieser Themenseite wird die Konfiguration ausschlaggebender Servereinstellungen als Teil der anfänglichen Tableau Server-Installation beschrieben.

## Voraussetzungen

Bevor Sie mit den in diesem Thema beschriebenen Vorgehensweisen fortfahren, sollten Sie die unter [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/install_config_top.htm) beschriebenen Voraussetzungen erfüllen:

- [Installieren und Initialisieren von TSM](https://help.tableau.com/current/server-linux/de-de/setup.htm)
- [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate.htm)

Unter Umständen müssen Sie auch Ihre lokale Firewall für Tableau Server-Datenverkehr konfigurieren. Informationen finden Sie unter [Konfigurieren der lokalen Firewall](https://help.tableau.com/current/server-linux/de-de/config_firewall_linux.htm).

Nach dem Aktivieren und Registrieren von Tableau Server wird im Installationsprogramm die Einstellungsseite angezeigt.

**Hinweis**: Wenn Sie den Tableau-Server so konfigurieren müssen, dass er sich mit einem LDAP-Verzeichnis verbindet, das nicht Active Directory ist, dann müssen Sie den TSM CLI verwenden.

![Ein Konfigurationsformular, mit dem Sie Identitätsspeicher, Gateway-Port, Produktnutzungsdaten und Beispielarbeitsmappen festlegen können.](/tableau/current/de-de/server-linux/de-de/Img/config_setup_default_lin.png)

### Einstellungen des Identitätsspeichers

Sie müssen die Einstellungen des Identitätsspeichers für den Tableau Server-Computer konfigurieren. Durch den Identitätsspeicher werden Tableau Server-Konten verwaltet. Sie können den Identitätsspeicher zur Synchronisierung mit einem externen Verzeichnis (zum Beispiel OpenLDAP oder Active Directory) oder zur Verwaltung und Speicherung von Konten auf Tableau Server konfigurieren. Wenn Sie eine Single Sing-On Lösung (OpenID, SAML, Kerberos etc.) verwenden, lesen Sie die folgenden Themenseiten, bevor Sie den Identitätsspeicher konfigurieren:

- [Identitätsspeicher](https://help.tableau.com/current/server-linux/de-de/plan_identity_store.htm)
- [Authentifizierung](https://help.tableau.com/current/server-linux/de-de/security_auth.htm)

**Wichtig**: Nach dem Konfigurieren und Anwenden der Einstellungen des Identitätsspeichers können diese nicht geändert werden.

Wenn Sie Active Directory auswählen, füllt Tableau Server die Felder Domäne und NetBIOS auf dem Computer aus, auf dem Sie das Setup ausführen. In einigen Fällen zeigt das Setup diese Attribute möglicherweise nicht an. Weitere Informationen dazu, wie Tableau Server eine Verbindung zu Active Directory herstellt und mit Active Directory kommuniziert, finden Sie unter [Benutzerverwaltung in Bereitstellungen mit externen Identitätsspeichern](https://help.tableau.com/current/server-linux/de-de/users_manage_ad.htm).

Für Tableau Server ist Schreibzugriff auf Active Directory erforderlich.

Sie können eine einfache Bindung oder eine GSSAPI-Bindung verwenden, um Tableau Server mit Active Directory zu authentifizieren. Wenn Tableau Server Zugriff auf Domänen außerhalb der Domäne benötigt, in der Sie eine Installation vornehmen, müssen Sie doppelte Bindungskonten erstellen. Weitere Informationen finden Sie unter [Doppelte Bindungskonten für Domänenvertrauensstellung](https://help.tableau.com/current/server-linux/de-de/runas_domain.htm#Duplicat).

Es wird empfohlen, einen verschlüsselten Kanal für LDAP zu konfigurieren. Siehe [Konfigurieren des verschlüsselten Kanals für den externen LDAP-Identitätsspeicher](https://help.tableau.com/current/server-linux/de-de/config_encrypt_ldap.htm).

**Einfache LDAP-Bindung**

![Fenster „Identitätsspeicher“ mit einer Meldung, die warnt, dass Sie den Identitätsspeicher nach der Initialisierung nicht mehr ändern können.](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-setup-id-store-ad-linux.png)

Wenn Sie eine einfache Bindung zum Authentifizieren mit Active Directory verwenden, geben Sie ein Domänenkonto und ein Kennwort ein.

**LDAP-GSSAPI-Bindung**

![Fenster „Identitätsspeicher“ mit einer Meldung, die warnt, dass Sie den Identitätsspeicher nach der Initialisierung nicht mehr ändern können.](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-setup-id-store-ad-linux-gssapi.png)

Für eine Bindung mit GSSAPI können Sie eine Bindung mit Anmeldeinformationen oder mit einer Keytab-Datei erstellen. Wenn Sie eine Keytab-Datei verwenden, wird empfohlen, eine Keytab speziell für den Tableau Server-Dienst zu erstellen. Siehe [Einführung in keytab-Anforderungen](https://help.tableau.com/current/server-linux/de-de/kerberos_keytab.htm).

### Gateway-Port

Der Standard-Port für den Internetzugriff auf Tableau Server (via HTTP) ist Port 80. Wenn das Installationsprogramm bei der Installation von Tableau Server feststellt, dass Port 80 bereits verwendet wird, wird ein anderer Port (z. B. 8000) im Feld für die Portnummer verwendet und angezeigt.

Sie müssen den Port möglicherweise aus anderen mit dem Netzwerk zusammenhängenden Gründen ändern. Wenn dem Tableau Server-Host z .B. eine Hardware-Firewall oder ein Proxy vorgeschaltet ist, wäre ein Back-End-System auf Port 80 ungeeignet.

![Die Standard-Gateway-Portnummer ist 80.](/tableau/current/de-de/server-linux/de-de/Img/config_setup_gw.png)

### Produktnutzungsdaten

Standardmäßig teilt der Tableau Server Nutzungsdaten mit Tableau, was uns hilft, besser zu verstehen, wie Sie unsere Produkte verwenden, Ihr Gesamterlebnis zu verbessern und hochintelligente Funktionen zu entwickeln, die Tableau noch leistungsfähiger machen.

Deaktivieren Sie diese Option, wenn Sie nicht möchten, dass Nutzungsdaten an Tableau gesendet werden.

![Option zum Deaktivieren der Möglichkeit, Nutzungsdaten an Tableau zu senden.](/tableau/current/de-de/server-linux/de-de/Img/config_setup_prod_usage.png)

Sie können diese Einstellung auch nach der Installation, auf der Registerkarte TSM Maintenance im TSM Web UI oder über die TSM CLI ändern. Für weitere Informationen, siehe [Server-Nutzungsdaten](https://help.tableau.com/current/server-linux/de-de/usage_data_server.htm).

### Installieren von Beispielarbeitsmappen

Standardmäßig installiert Tableau Server Beispielarbeitsmappen auf der Standardsite, wenn Sie den Server initialisieren.

![Konfigurations-Setup-Feld mit der Option zum Einschließen von Beispielarbeitsmappen.](/tableau/current/de-de/server-linux/de-de/Img/config_setup_samples.png)

Alternativ können Sie Beispiele nach der Installation mithilfe des tabcmd-Befehls [publishsamples](https://help.tableau.com/current/server-linux/de-de/tabcmd_cmd.htm#publishsamples) veröffentlichen.

### Initialisierung der Installation

Klicken Sie nach dem Konfigurieren der Optionen auf dieser Seite auf Initialisieren.

Dieser Vorgang kann eine Weile dauern. Nach Abschluss der Initialisierung wird folgende Seite angezeigt:

![Dialogfeld „Initialisierung erfolgreich abgeschlossen“.](/tableau/current/de-de/server-linux/de-de/Img/config_setup_initialize_complete.png)

Konfigurieren Sie zunächst den Identitätsspeicher, die Gateway-Einstellungen und die Installation von Beispielarbeitsmappen Wenden Sie anschließend die Änderungen an, verifizieren Sie optional Ihre LDAP-Verbindung, und initialisieren Sie dann Tableau Server.

### Konfigurieren der Einstellungen des Identitätsspeichers

Sie müssen die Einstellungen des Identitätsspeichers für den Tableau Server-Computer konfigurieren.

**Wichtig**: Nach dem Konfigurieren und Anwenden der Einstellungen des Identitätsspeichers können diese nicht geändert werden.

Verwenden Sie die json-Vorlage in der [identityStore-Entität](https://help.tableau.com/current/server-linux/de-de/entity_identity_store.htm) zum Erstellen einer JSON-Datei. Nachdem Sie die entsprechenden Werte in den Optionen eingegeben haben, können Sie die JSON-Datei mit diesem Befehl weitergeben:

`tsm settings import -f path-to-file.json`.

### Konfigurieren von Gateway-Einstellungen (optional)

Abhängig von Ihren Netzwerkanforderungen müssen Sie unter Umständen die Gateway-Einstellungen für den Tableau Server-Computer konfigurieren. Wenn Sie beispielsweise SSL aktivieren oder den Zugriff auf Tableau Server mit einem Reverseproxy konfigurieren, müssen Sie unter Umständen die Gateway-Einstellungen konfigurieren. Weitere Informationen finden Sie unter [gatewaySettings-Entität](https://help.tableau.com/current/server-linux/de-de/entity_gateway.htm).

Verwenden Sie die json-Vorlage in der [gatewaySettings-Entität](https://help.tableau.com/current/server-linux/de-de/entity_gateway.htm) zum Erstellen einer JSON-Datei. Nachdem Sie die entsprechenden Werte in den Optionen eingegeben haben, können Sie die JSON-Datei mit diesem Befehl weitergeben:

`tsm settings import -f path-to-json-file.json`.

### Konfiguration der Produktnutzungsdaten (optional)

Standardmäßig gibt Tableau Server Nutzungsdaten an Tableau weiter, um uns zu helfen, besser zu verstehen, wie Sie unsere Produkte einsetzen. Dies ermöglicht es uns, Ihr Gesamterlebnis zu verbessern und hochintelligente Funktionen zu entwickeln, die Tableau noch leistungsfähiger machen.

Tableau sammelt nur Verhaltens- und Nutzungsdaten, niemals einen Ihrer vertraulichen Datenbankwerte, und Ihre Nutzungsdaten werden niemals weitergegeben oder verkauft. Der alleinige Zweck ist es, Ihr Tableau-Erlebnis zu verbessern.

Wenn Sie keine Produktnutzungsdaten gemeinsam nutzen möchten, verwenden Sie die json-Vorlage in [shareProductUsageDataSettings Entity](https://help.tableau.com/current/server-linux/de-de/entity_usage.htm), um eine json-Datei zu erstellen, und geben Sie einen Wert von `false` an. Dann übergeben Sie die json-Datei mit diesem Befehl:

`tsm settings import -f path-to-json-file.json`.

Sie können diese Einstellung auch nach der Installation, auf der Registerkarte "TSM Wartung" oder über TSM CLI ändern. Für weitere Informationen, siehe [Server-Nutzungsdaten](https://help.tableau.com/current/server-linux/de-de/usage_data_server.htm).

### Konfigurieren der Installation von Beispielarbeitsmappen (optional)

Standardmäßig installiert Tableau Server Beispielarbeitsmappen auf der Standardsite, wenn Sie den Server initialisieren.

Wenn Sie die Beispielarbeitsmappen nicht während der Installation installieren möchten, führen Sie den folgenden Befehl aus:

`tsm configuration set -k install.component.samples -v false`

Sie können Beispiele nach der Installation mithilfe des Befehls [publishsamples](https://help.tableau.com/current/server-linux/de-de/tabcmd_cmd.htm#publishsamples) tabcmd veröffentlichen.

### Anwenden von ausstehenden Konfigurationsänderungen

Sie haben die anfängliche Konfiguration erstellt und festgelegt, jetzt müssen Sie sie anwenden. Wenn Sie Konfigurationsänderungen anwenden, überprüft TSM die Einstellungen, die Sie festgelegt haben, bevor sie übergeben werden.

Um Tableau Server-Konfigurationsänderungen anzuwenden, führen Sie diesen Befehl aus:

`tsm pending-changes apply`

Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).

Nachdem dieser Befehl ausgeführt wurde, werden die TSM-Prozesse ausgeführt, und Tableau Server ist konfiguriert, wird aber nicht ausgeführt.

### Überprüfen der LDAP-Konfiguration (optional)

Wenn Ihr Identitätsspeicher LDAP verwendet, sollten Sie die LDAP-Konnektivität überprüfen, bevor Sie den Vorgang fortsetzen.

Führen Sie dazu die folgenden Befehle aus, bevor Sie den Server initialisieren:

`tsm user-identity-store verify-user-mappings -v <user name>`

`tsm user-identity-store verify-group-mappings -v <group name>`

Benutzer- und Gruppennamen müssen gültige Namen sein, die auf dem LDAP-Server existieren, mit dem Sie eine Verbindung herstellen. Wenn Ihre LDAP-Verbindung korrekt eingerichtet ist, werden die Benutzer- oder Gruppenattribute an die Shell zurückgegeben. Wenn Ihre Verbindung nicht korrekt eingerichtet ist, wird ein Fehler zurückgegeben.

### Initialisieren und Starten von Tableau Server

- Verwenden Sie zum Initialisieren und Starten von Tableau Server die Option `--start-server`:
    
    `tsm initialize --start-server --request-timeout 1800`
    
    Dies spart Zeit, indem der Server nach der Initialisierung gestartet wird.
- Wenn Sie Tableau Server nach der Initialisierung erneut konfigurieren möchten, sollten Sie die Option `--start-server` deaktiviert lassen:
    
    `tsm initialize --request-timeout 1800`
    
    Dadurch wird der Server nach der Initialisierung angehalten.

Starten Sie Tableau Server. Wenn Sie die Option `--start-server` während der Initialisierung nicht verwendet und die Konfiguration von Tableau Server abgeschlossen haben, sollten Sie den folgenden Befehl verwenden, um den Server zu starten:

`tsm start --request-timeout 900`

**Hinweis:** Wenn beim Installieren oder Konfigurieren von Tableau Server Zeitüberschreitungen auftreten, müssen Sie möglicherweise einen längeren Zeitüberschreitungswert angeben. Weitere Informationen finden Sie unter [Fehlerhafte Installation aufgrund von Zeitüberschreitungen](https://help.tableau.com/current/server-linux/de-de/troubleshoot_linux.htm#InstallTimeout).

## Nächster Schritt

Erstellen Sie nach Abschluss der Initialisierung das Tableau Server-Benutzerkonto für Administratoren. Weitere Informationen finden Sie unter [Hinzufügen eines Administratorkontos](https://help.tableau.com/current/server-linux/de-de/startup.htm).

## Andere Artikel in diesem Abschnitt