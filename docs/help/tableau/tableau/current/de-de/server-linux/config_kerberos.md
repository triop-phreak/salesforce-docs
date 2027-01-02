---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e00af23b02aa31e50615479624c467e31a173e69a3604e01b566e4cdab622dc
title: Konfigurieren von Kerberos
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/config_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/config_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b8c407afb4e2477dbfe051b5a9eb089fc31cfc0f85b1ac5a2b37947faaec7a8
description: Configure Tableau Server for Kerberos to provide single sign-on across your organization.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Kerberos

Sie können Tableau Server für die Verwendung von Kerberos konfigurieren. Dies ermöglicht Ihnen, eine Single Sign-on-Umgebung (SSO) für alle Anwendungen in Ihrer Organisation bereitzustellen. Bevor Sie Tableau Server für Kerberos konfigurieren, stellen Sie sicher, dass Ihre Umgebung die [Kerberos-Anforderungen](https://help.tableau.com/current/server-linux/de-de/kerberos_requ.htm) erfüllt.

**Hinweis:** Die eingeschränkte Kerberos-Delegierung für SSO zu Tableau Server wird nicht unterstützt. (Die eingeschränkte Delegierung für Datenquellen wird unterstützt). Weitere Informationen finden Sie unter "Single-Sign On (SSO)" in [Kerberos-Anforderungen](https://help.tableau.com/current/server-linux/de-de/kerberos_requ.htm).

Um Kerberos zu konfigurieren, müssen Sie Kerberos zunächst aktivieren und dann eine keytab-Datei zur Benutzerauthentifizierung festlegen. Die angegebene keytab-Datei muss mit dem Namen des Internetanbieters für Tableau Server konfiguriert sein, um die Benutzerauthentifizierung zu ermöglichen. Wenn Sie die Kerberos-Authentifizierung für Datenquellen verwenden, sollten diese Anmeldeinformationen in der keytab-Datei enthalten sein, die Sie bei der Kerberos-Konfiguration auf Tableau Server angeben.

Als Teil Ihres Disaster Recovery-Plans wird empfohlen, eine Sicherung der Keytab-Datei an einem sicheren Speicherort außerhalb von Tableau Server aufzubewahren. Die Keytab-Datei, die Sie Tableau Server hinzufügen, wird vom Client-Dateidienst gespeichert und an andere Knoten verteilt. Die Datei wird jedoch nicht in einem wiederherstellbaren Format gespeichert. Siehe [Tableau Server-Clientdateidienst](https://help.tableau.com/current/server-linux/de-de/server_process_cfs.htm).

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850. Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/sign_in_tsm.htm).
2. Klicken Sie auf der Registerkarte Konfiguration auf Benutzeridentität und Zugriff und dann auf Authentifizierungsmethode.
3. Wählen Sie im Dropdown-Menü unter Authentifizierungsmethode die Option Kerberos aus.
4. Wählen Sie unter "Kerberos" die Option Kerberos für Single Sign-on (SSO) aktivieren aus.
5. Klicken Sie zum Kopieren der keytab-Datei auf den Server auf Datei auswählen und navigieren Sie auf Ihrem Computer zu dieser Datei.
    
    ![Screenshot "Konfigurieren von Kerberos"](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-kerberos.png)
6. Klicken Sie nach der Eingabe Ihrer Konfigurationsdaten auf Ausstehende Änderungen speichern.
7. Klicken Sie oben auf der Seite auf Ausstehende Änderungen:
    
    ![Die Symbolleiste von Tableau Server Manager, in der angezeigt wird, dass es ausstehende Änderungen gibt.](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-pending-changes-btn.png)
8. Klicken Sie auf Änderungen anwenden und neu starten.

1. Kopieren Sie die keytab-Datei auf den Computer, auf dem Tableau Server ausgeführt wird. Führen Sie anschließend den folgenden Befehl aus, um die Berechtigungen für die Datei festzulegen:
    
    `chmod 644 "/path/keytab_file"`
    
    Wenn Sie Tableau Server in einer verteilten Cluster-Bereitstellung ausführen, müssen Sie die keytab-Datei auf jedem Knoten manuell verteilen und dann die Berechtigungen festlegen. Kopieren Sie die keytab-Datei in das gleiche Verzeichnis auf jedem Knoten im Cluster. Führen Sie nach dem Kopieren der keytab-Datei auf jeden Knoten und nach dem Festlegen der Berechtigungen für jede Datei die folgenden TSM-Befehle auf den jeweiligen Knoten aus. Die Konfiguration wird auf jeden Knoten propagiert.
2. Geben Sie folgenden Befehl ein, um den Speicherort und den Namen der keytab-Datei anzugeben:
    
    `tsm authentication kerberos configure --keytab-file <path-to-keytab_file>`
3. Geben Sie den folgenden Befehl ein, um Kerberos zu aktivieren:
    
    `tsm authentication kerberos enable`
4. Führen Sie `tsm pending-changes apply` aus, um die Änderungen zu übernehmen.
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).

## Bestätigen Ihrer SSO-Konfiguration

Wenn Tableau Server erneut gestartet wurde, testen Sie die Kerberos-Konfiguration in einem Webbrowser auf einem anderen Computer, indem Sie den Namen des Tableau Server im URL-Fenster eingeben:

![In einem leeren Webbrowser-Fenster wird in der Adressleiste "http://tableau\_server" angezeigt.](/tableau/current/de-de/server-linux/de-de/Img/saml_browser.png)

Sie sollten automatisch bei Tableau Server authentifiziert werden.