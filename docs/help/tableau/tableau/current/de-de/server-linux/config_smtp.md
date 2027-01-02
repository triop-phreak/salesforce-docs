---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29799dc0867b719bda1da17a70d615acfb9779ccc58e352f61e74dac0c709580
title: Konfigurieren des SMTP-Setups
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/config_smtp.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/config_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16cc0b1efa76be6de52a107745716e4c4a3c8e1c977318418df56966d8f6e925
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren des SMTP-Setups

Tableau Server kann Server-Administratoren per E-Mail über Systemfehler informieren und Serverbenutzern eine E-Mail zu abonnierten Ansichten und datengesteuerten Warnungen senden. Als Erstes müssen Sie jedoch den SMTP-Server konfigurieren, den Tableau Server zum Senden von E-Mails nutzt. Führen Sie nach der Konfiguration von SMTP die Schritte zur Konfiguration von Benachrichtigungen aus ([Konfigurieren von Serverereignisbenachrichtigungen](https://help.tableau.com/current/server-linux/de-de/email.htm)). Wenn Sie den Server dann starten oder neu starten, wird eine E-Mail-Benachrichtigung ausgelöst. Diese bestätigt, dass Sie die Benachrichtigungen korrekt eingerichtet haben.

Für die Konfiguration von SMTP müssen Sie Tableau Server-Dienste neu starten.

## Sicheres SMTP

Um TLS für SMTP zu aktivieren und zu konfigurieren, müssen Sie, wie in diesem Thema beschrieben, das TSM-CLI verwenden. Tableau Server unterstützt nur STARTTLS (Opportunistic oder Explicit TLS).

Wenn Ihr Unternehmen keine öffentlichen Zertifikate zum Überprüfen von TLS-Verbindungen verwendet, können Sie ein privates Zertifikat in Tableau Server hochladen, um vertrauenswürdige Verbindungen zu überprüfen. Für weitere Informationen, siehe Befehl [tsm security custom-cert add](https://help.tableau.com/current/server-linux/de-de/cli_security_tsm.htm#custom-cert-add).

Sie können SMTP TLS auch nur für die Verschlüsselung konfigurieren, indem Sie den Zertifikatvalidierungsprozess deaktivieren. Weitere Informationen finden Sie im Abschnitt _Referenz für die Konfigurationsdatei_ auf der Registerkarte _TSM CLI verwenden_ weiter unten.

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850. Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/sign_in_tsm.htm).
2. Klicken Sie auf Benachrichtigungen in der Registerkarte Konfiguration und dann auf E-Mail-Server.
3. Eingabe der SMTP-Konfigurationsinformation für Ihre Organisation:
4. Klicken Sie nach der Eingabe Ihrer Konfigurationsdaten auf Ausstehende Änderungen speichern.
5. Klicken Sie oben auf der Seite auf Ausstehende Änderungen:
    
    ![Die Symbolleiste von Tableau Server Manager, in der angezeigt wird, dass es ausstehende Änderungen gibt.](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-pending-changes-btn.png)
6. Klicken Sie auf Änderungen anwenden und neu starten.
7. Führen Sie `tsm email test-smtp-connection` aus, um die Verbindungskonfiguration anzuzeigen und zu verifizieren. Siehe [tsm E-Mail Test-smtp-Verbindung](https://help.tableau.com/current/server-linux/de-de/cli_email.htm#tsm).

Für die anfängliche SMTP-Konfiguration wird empfohlen, die bereitgestellte Konfigurationsdateivorlage unten zu verwenden, um eine json-Datei zu erstellen. Sie können auch die unten aufgelisteten einzelnen Konfigurationsschlüssel mit der in [tsm configuration set](https://help.tableau.com/current/server-linux/de-de/cli_configuration_tsm.htm#TSMSet) beschriebenen Syntax einstellen.

1. Kopieren Sie folgende JSON-Vorlage in eine Datei.
    
    **Wichtig**: Die folgende Vorlage enthält allgemeine Optionen für die meisten Bereitstellungen. Nachdem Sie die Vorlage in eine Textdatei kopiert haben, müssen Sie die Werte der Option für Ihre SMTP-Serveranforderungen bearbeiten. Möglicherweise müssen Sie Optionen entfernen oder hinzufügen. Im folgenden Referenzabschnitt finden Sie weitere Informationen zu allen unterstützten SMTP-Schlüsseloptionen.
    
    {
    "configKeys": {
    	"svcmonitor.notification.smtp.server": "_SMTP server host name_",
    	"svcmonitor.notification.smtp.send\_account": "_SMTP user name_",
    	"svcmonitor.notification.smtp.port": 443,
    	"svcmonitor.notification.smtp.password": "_SMTP user account password_",
    	"svcmonitor.notification.smtp.ssl\_enabled": true,
    	"svcmonitor.notification.smtp.from\_address": "_From email address_",
    	"svcmonitor.notification.smtp.target\_addresses": "_To email address1,address2_",
    	"svcmonitor.notification.smtp.canonical\_url": "_Tableau Server URL_"
    	}
    }
2. Führen Sie den Befehl `tsm settings import -f file.json` aus, um die json-Datei mit den geeigneten Werten an Tableau Services Manager zu übergeben, um Tableau Server für SMTP zu konfigurieren. Tableau Services Manager validiert die Entitätswerte.
3. Führen Sie den Befehl `tsm pending-changes apply` aus, um die Änderungen anzuwenden. Siehe [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).
4. Führen Sie `tsm email test-smtp-connection` aus, um die Verbindungskonfiguration anzuzeigen und zu verifizieren. Siehe [tsm E-Mail Test-smtp-Verbindung](https://help.tableau.com/current/server-linux/de-de/cli_email.htm#tsm).

### SMTP-CLI-Konfigurationsreferenz

In dieser Tabelle werden alle Optionen aufgeführt, die zum Konfigurieren von SMTP mit TSM CLI verwendet werden können.

<table style="width: 100%;" class="simple-table"><thead><tr><th>Option</th><th>Beschreibung</th></tr></thead><tbody><tr><td><code>svcmonitor.notification.smtp.server</code></td><td>Adresse des SMTP-Servers.<p>Beispiel:</p><p><code>"svcmonitor.notification.smtp.server": "mail.example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.send_account</code></td><td>Benutzername für SMTP-Konto</td></tr><tr><td><code>svcmonitor.notification.smtp.port</code></td><td>Portnummer für SMTP-Server. Der Standardwert lautet 25.</td></tr><tr><td><code>svcmonitor.notification.smtp.password</code></td><td>Kennwort für SMTP-Serverkonto.<p>Beispiel:</p><p><code>"svcmonitor.notification.smtp.password":"password"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_enabled</code></td><td>Gibt an, ob die Verbindung zum SMTP-Server verschlüsselt ist. Der Standardwert lautet "false".</td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_required</code></td><td><p>Wenn diese Option aktiviert ist, verweigert Tableau Server die Verbindung mit SMTP-Servern ohne Verwendung von TLS. Die Option <code>svcmonitor.notification.smtp.ssl_enabled</code> muss auch auf "true" festgelegt werden.</p><p>Der Standardwert lautet „falsch“.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_check_server_identity</code></td><td><p>Wenn auf wahr gesetzt, überprüft Tableau Server die SMTP-Serveridentität gemäß <a href="http://www.ietf.org/rfc/rfc2595.txt" target="_blank">RFC 2595</a>. Diese zusätzlichen Überprüfungen basierend auf dem Inhalt des Serverzertifikats sollen Man-in-the-Middle-Angriffe verhindern.</p><p>Der Standardwert lautet „falsch“.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_trust_all_hosts
						</code></td><td><p>Wenn Sie TLS verwenden, vertrauen Sie Zertifikaten von allen E-Mail-Servern, wobei die Gültigkeit der Vertrauenskette des Zertifikats ignoriert wird. Wenn Sie diesen Schlüssel auf wahr setzen, wird TLS nur zum Verschlüsseln des Datenverkehrs zum SMTP-Host verwendet.</p><p>Der Standardwert lautet „falsch“.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_ciphers
						</code></td><td><p>Die standardmäßigen und unterstützten Sätze von Verschlüsselungssätzen werden durch die Version von JDK definiert, die mit Tableau Server installiert ist. Eine Liste der unterstützten Verschlüsselungen und der Standardverschlüsselungen finden Sie im folgenden Abschnitt <a href="#TLS_ciphers" class="xref">TLS-Verschlüsselungen</a>.</p><p>Um die von Tableau Server für SMTP-TLS-Verbindungen verwendeten Verschlüsselungssätze zu aktualisieren, geben Sie eine durch Leerstelle getrennte Liste von Verschlüsselungssätzen für diesen Wert ein. Beispiel: <code>"TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256 TLS_DHE_DSS_WITH_AES_128_GCM_SHA256 TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_versions
						</code></td><td><p>Die in dieser Version von Tableau Server aktivierten TLS-Standardversionen sind TLSv1, TLSv1.1, TLSv1.2 und TLSv1.3.</p><p>Die Unterstützung für die TLS-Version wird durch die Version von JDK definiert, die mit Tableau Server installiert ist.</p><p>Unterstützte Versionen von TLS sind <code>SSLv2Hello, SSLv3, TLSv1, TLSv1.1, TLSv1.2, TLSv1.3</code>.</p><p>Um die von Tableau Server für SMTP-TLS-Verbindungen verwendeten Versionen zu aktualisieren, geben Sie eine durch Leerzeichen getrennte Liste von Versionen für diesen Wert ein. Beispiel: <code>"TLSv1.2 TLSv1.3"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.from_address</code></td><td>E-Mail-Adresse, von der bei einem Systemausfall eine Benachrichtigung gesendet wird Die E-Mail-Adresse muss zwar über eine gültige Syntax verfügen (z.&nbsp;B. ITalerts@bigco.com oder noreply@mycompany), es muss sich jedoch nicht um ein aktives E-Mail-Konto auf Tableau Server handeln. (Bei einigen SMTP-Servern muss dies jedoch unter Umständen ein aktives E-Mail-Konto sein.)<p class="note"><strong>Hinweis</strong>:Sie können die systemweite E-Mail-Adresse auf Site-Basis überschreiben. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/sites.htm" class="xref">Was ist eine Site?</a>.</p><p>Beispiel:</p><p><code>"svcmonitor.notification.smtp.from_address": "donot-reply@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.target_addresses</code></td><td>E-Mail-Adresse für den Erhalt von Benachrichtigungen Falls E-Mail-Benachrichtigungen aktiviert werden, müssen Sie mindestens eine Adresse angeben. Mehrere Adressen werden durch Kommas getrennt.<p>Beispiel:</p><p><code>"svcmonitor.notification.smtp.target_addresses": "iluvdata@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.canonical_url</code></td><td>URL von Tableau Server. Geben Sie <code>http://</code> oder <code> https://</code> ein, gefolgt von dem Namen oder der IP-Adresse des Tableau-Servers. Wird in der Fußzeile der Abonnement-E-Mail verwendet.<p>Beispiel:</p><p><code>"svcmonitor.notification.smtp.canonical_url": "http://myserver.example.com"</code></p></td></tr></tbody></table>

### TLS-Verschlüsselungen

Im Folgenden finden Sie eine Liste der TLS-Verschlüsselungen, die von JDK unterstützt werden, das in Tableau Server enthalten ist. In dieser Version von Tableau Server sind alle diese Verschlüsselungen per Voreinstellung aktiviert. Sie können eine benutzerdefinierte Liste von Verschlüsselungen für Ihre SMTP-Konfiguration angeben, indem Sie, wie in der obigen Tabelle beschrieben. eine durch Leerzeichen getrennte Liste mit der Option `svcmonitor.notification.smtp.ssl_ciphers`, eingeben.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>TLS_RSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_RSA_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256</td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA256</p></td><td>TLS_DHE_RSA_WITH_AES_256_CBC_SHA256</td></tr><tr><td><p>TLS_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_EMPTY_RENEGOTIATION_INFO_SCSV</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_256_CBC_SHA</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_RSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256</td><td>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA</td></tr><tr><td>TLS_DHE_RSA_WITH_AES_128_GCM_SHA256</td><td><p>TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td>TLS_RSA_WITH_AES_128_CBC_SHA</td><td>TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384</td></tr><tr><td>TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384</td><td>TLS_AES_256_GCM_SHA384</td></tr><tr><td>TLS_AES_128_GCM_SHA256</td><td>&nbsp;</td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt