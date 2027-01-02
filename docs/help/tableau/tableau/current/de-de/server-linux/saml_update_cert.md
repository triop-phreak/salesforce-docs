---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73b5ccb48d5d316e0bbc739014bcd1edcb7008357f2ff56fb0787e62f4ef07cd
title: SAML-Zertifikat aktualisieren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/saml_update_cert.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/saml_update_cert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 366ee9f5e5123f9b13fe47322b49bc3dd7d394046d167102970c01dcd4cb2099
description: Update the SAML certificate in Tableau Server for server-wide or site-specific SAML.
---
[Zum Hauptinhalt springen](#main-content)

# SAML-Zertifikat aktualisieren

Wenn Sie die SAML-Authentifizierung konfiguriert haben, müssen Sie das Zertifikat möglicherweise regelmäßig aktualisieren. In einigen Fällen müssen Sie möglicherweise das Zertifikat für betriebliche Änderungen in Ihrer IT-Umgebung ändern. In beiden Fällen müssen Sie TSM oder die Seite "Site-Authentifizierung" verwenden, um das bereits konfigurierte SAML-Zertifikat zu aktualisieren.

Im Folgenden finden Sie die Schritte zum Aktualisieren des Zertifikats und der Schlüsseldateien für serverübergreifende und Site-spezifische SAML-Implementierungen.

## Aktualisierungszertifikat für serverübergreifendes SAML

Führen Sie die folgenden Schritte aus, um das Zertifikat (und ggf. die entsprechende Schlüsseldatei) für das serverübergreifende SAML zu ändern oder zu aktualisieren:

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850. Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/sign_in_tsm.htm).
2. Beenden Sie Tableau Server.
    
    Sie können dies entweder über die TSM-Web-Benutzeroberfläche tun, indem Sie auf Tableau Server läuft klicken und Tableau Server stoppen auswählen, oder über die Befehlszeile mit dem Befehl `[tsm stop](https://help.tableau.com/current/server-linux/de-de/cli_stop_tsm.htm)`.
3. Wählen Sie auf der Registerkarte Konfiguration die Option Benutzeridentität und Access und dann die Registerkarte Authentifizierungsmethode.
    
    ![Benutzerauthentifizierungseinstellungen für Tableau Services Manager](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-user-auth.png "Bild")
4. Wählen Sie für Authentifizierungsmethode die Option SAML aus.
5. Schließen Sie die Schritte 1 bis 4 in der GUI ab, um die SAML-Zertifikatsdatei zu aktualisieren und Metadaten zwischen Tableau Server und Ihrem IdP auszutauschen.
    
    ![SAML-Konfigurationsfenster.](/tableau/current/de-de/server-linux/de-de/Img/saml_config.png)
6. Klicken Sie nach Eingabe Ihrer Konfigurationsinformationen auf Ausstehende Änderungen speichern.
7. Klicken Sie oben auf der Seite auf Ausstehende Änderungen:
    
    ![Die Symbolleiste von Tableau Server Manager, in der angezeigt wird, dass es ausstehende Änderungen gibt.](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-pending-changes-btn.png)
8. Klicken Sie auf Änderungen anwenden und neu starten.

Nachdem Sie das Zertifikat geändert haben, müssen Sie `tsm pending-changes apply` ausführen, um die Tableau Server-Dienste neu zu starten. Außerdem wird empfohlen, alle anderen Dienste auf dem Computer neu zu starten, die das SAML-Zertifikat verwenden. Wenn Sie ein Stammzertifikat auf dem Betriebssystem ändern, müssen Sie den Computer neu starten.

## Aktualisieren des Zertifikats für Site-spezifisches SAML

Das für Tableau-Site-Metadaten verwendete Zertifikat wird von Tableau bereitgestellt und ist nicht konfigurierbar. Wenn das Zertifikat für Site-spezifisches SAML aktualisiert werden soll, müssen Sie ein neues Zertifikat zu Ihrem IdP hochladen und die Metadaten erneut mit Tableau Server austauschen.

1. Melden Sie sich Server- oder Site-Administrator an, und wählen Sie Einstellungen > Authentifizierung aus.
2. Wählen Sie unter „Authentifizierungstypen“ die Option Verbindung bearbeiten aus, um sie zu erweitern.
3. Öffnen Sie eine neue Registerkarte oder ein neues Fenster und melden Sie sich bei Ihrem IdP-Konto an.
4. Verwenden Sie die Anweisungen in der Dokumentation des IdP, um ein neues SAML-Zertifikat hochzuladen.
5. Laden Sie die neue XML-Metadatendatei herunter, die für Tableau Server bereitgestellt werden soll.
6. Kehren Sie auf die Seite Authentifizierung in Tableau Server zurück, und importieren Sie in Schritt 4 der Benutzeroberfläche die Metadatendatei, die Sie von dem IdP heruntergeladen haben.
7. Klicken Sie auf die Schaltfläche Übernehmen.