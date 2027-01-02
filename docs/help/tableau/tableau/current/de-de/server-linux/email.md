---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c170bf9ebf4b7f8da38f8f26c4279ef1c763300deb3978f4dc71c00bde34e148
title: Konfigurieren von Serverereignisbenachrichtigungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/email.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c0ea5ee53744f1d40f18779c30920cb82b24920cd31561036c8d4e75bee8733
description: Configure Tableau Server event notifications for content updates and other server events.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Serverereignisbenachrichtigungen

Ein Tableau Services Manager (TSM)-Administrator kann Tableau Server so konfigurieren, dass Benachrichtigungen für die folgenden Ereignisse zulässig sind:

- Inhaltsaktualisierungen
    - Extraktfehler (standardmäßig aktiviert)
    - Abonnementansichten für Benutzer (standardmäßig deaktiviert)
- Serverzustandsüberwachung
    - Serverstatusänderungen (standardmäßig deaktiviert)
    - Desktop-Lizenzberichterstattung (standardmäßig deaktiviert)
- Laufwerkspeicher
    - E-Mail-Warnungen, sobald der Festplattenplatz die vorkonfigurierten Grenzwerte unterschreitet oder unter diesen Grenzwerten bleibt (standardmäßig deaktiviert)
    - Aufzeichnen des Nutzungsverlaufs (standardmäßig aktiviert)

**Hinweis:** Zum Konfigurieren von Abonnements oder Benachrichtigungen muss SMTP konfiguriert sein. Weitere Informationen finden Sie unter [Konfigurieren des SMTP-Setups](https://help.tableau.com/current/server-linux/de-de/config_smtp.htm).

1. Öffnen Sie TSM in einem Browser:
    
    `https://<tsm-computer-name>:8850`.
    
    Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/sign_in_tsm.htm).
2. Klicken Sie auf der Registerkarte Konfiguration auf Benachrichtigungen und dann auf Ereignisse.
3. Konfigurieren der Benachrichtigungseinstellungen für Ihre Organisation:
    
    - Inhaltsaktualisierungen
        - Senden von E-Mail-Benachrichtigungen für fehlgeschlagene Extraktaktualisierungen
            
            Wenn diese Option aktiviert ist (Standardeinstellung), kann ein Serveradministrator das Senden von E-Mail-Benachrichtigungen konfigurieren, wenn die Extraktaktualisierungen fehlschlagen. Diese Nachrichten werden auf Site-Ebene konfiguriert, sodass selbst wenn diese Option aktiviert ist, Nachrichten nur gesendet werden, wenn die Option E-Mail an Besitzer von Datenquelle und Arbeitsmappe senden, wenn geplante Aktualisierung fehlschlägt für eine Site aktiviert ist (dies ist standardmäßig aktiviert). Einzelheiten dazu finden Sie unter [Aktivieren der Planung für die Extraktaktualisierung und Fehlerbenachrichtigung](https://help.tableau.com/current/server-linux/de-de/schedule_enable.htm).
        - Für Benutzer den Empfang von E-Mails für Ansichten aktivieren, die sie abonniert haben
            
            Wenn diese Option aktiviert ist (standardmäßig ist sie deaktiviert), kann ein Serveradministrator eine Site so konfigurieren, dass Abonnement-E-Mails gesendet werden. Diese E-Mail-Nachrichten werden auf Site-Ebene konfiguriert und können nur konfiguriert werden, wenn diese Option aktiviert ist. Einzelheiten dazu finden Sie unter [Einrichten einer Site für Abonnements](https://help.tableau.com/current/server-linux/de-de/subscribe.htm).
            
            Wenn Benutzer eine Arbeitsmappe oder Ansicht abonnieren, erhalten sie in regelmäßigen Abständen per E-Mail eine Momentaufnahme der Ansicht, damit sie die letzten Aktualisierungen sehen können, ohne sich bei Tableau Server anmelden zu müssen.
            
            Damit Benutzer PDF-Renderings an Abonnement-E-Mails anfügen können, wählen Sie Benutzern das Hinzufügen von Anhängen zu abonnierten Ansichten gestatten aus.
    - Serverzustandsüberwachung
        - Senden von E-Mails für Tableau Server-Prozessereignisse (Aktiv, Ausgefallen und Failover)
            
            Tableau Server sendet eine E-Mail-Nachricht, wenn die Daten-Engine-, Gateway- oder Repository-Serverprozesse angehalten oder neu gestartet werden oder wenn der Tableau Server-Ausgangsknoten angehalten oder neu gestartet wird.
            
            Bei einer Einzelserver-Installation (alle Prozesse auf dem gleichen Computer) werden Zustandsbenachrichtigungen nur gesendet, wenn Tableau Server ausgeführt wird. Es werden keine "Ausgefallen"-Warnungen gesendet. Wenn Sie eine für Failover konfigurierte verteilte Installation ausführen, bedeutet die Warnung INAKTIV, dass das aktive Repository oder eine Daten-Engine-Instanz ausgefallen ist, und die nachfolgende Warnung AKTIV bedeutet, dass die passive Instanz (Repository) oder eine sekundäre Instanz (Daten-Engine) dieses Prozesses aktiv ist.
            
            **Hinweis:** Tableau Server ist auf Selbstkorrektur ausgelegt. Wenn ein Dienst oder Prozess nicht mehr reagiert oder ausfällt, versucht Tableau Server, ihn neu zu starten. Dies kann 15 bis 30 Minuten dauern. Aus diesem Grund kann eine sofortige Reaktion auf Dienst- oder Prozessalarme kontraproduktiv sein, insbesondere in einer Installation mit redundanten Diensten, die Anfragen während eines Neustarts verarbeiten können.
        - Aktivieren der Tableau Desktop\-Lizenzberichterstattung
            
            Lizenzberichtsdaten stammen aus Tableau Desktop und werden an Tableau Server gesendet. Wenn diese Option aktiviert ist, generiert Tableau Server den Verwaltungsbericht für die Desktop-Lizenzberichterstattung und zeigt ihn an. Weitere Informationen zum Bericht finden Sie unter [Tableau Desktop-Lizenznutzung](https://help.tableau.com/current/server-linux/de-de/adminview_desktop_license_usage.htm).
        - Laufwerkspeicher
            
            Sie können Benachrichtigungen (Warnungen) über den verbleibenden Festplattenplatz auf Ihrem Tableau Server aktivieren.
            
            - Senden von E-Mails, wenn nicht genutzter Speicherplatz unter Schwellenwerte fällt
                
                Sie können Tableau Server so konfigurieren, dass E-Mail-Benachrichtigungen gesendet werden, sobald die Auslastung des Festplattenplatzes auf einem Knotenpunkt einen Grenzwert unterschreitet oder unter dem Grenzwert bleibt. Zudem können Sie konfigurieren, wie oft Grenzwert-Benachrichtigungen gesendet werden.
                
                Es gibt zwei Schwellenwerte, die Sie festlegen müssen: Warnschwelle und Kritischer Schwellenwert. Die Schwellenwerte werden als Prozentsatz des verbliebenen Datenträgerspeicherplatzes angegeben. Der kritische Schwellenwert muss unterhalb des Warnschwellenwerts liegen.
                
                Geben Sie auch die Option Schwellenwert-Warnung senden aller an. Dadurch wird bestimmt, wie häufig (in Minuten) Warnungen und kritische Benachrichtigungen gesendet werden sollen. Der Standardwert ist 60 Minuten.
            - Aufzeichnen von Speicherplatznutzungsinformationen und Schwellenwertverletzungen für die Verwendung in benutzerdefinierten Verwaltungsansichten
                
                Wenn Sie Tableau Server so konfigurieren, dass die Datenträgerspeichernutzung aufgezeichnet wird, werden die Informationen zum freien Datenträgerspeicherplatz im Repository gespeichert, und Sie können den Nutzungsverlauf über die Verwaltungsansichten abrufen.
4. Klicken Sie nach Eingabe Ihrer Konfigurationsinformationen auf Ausstehende Änderungen speichern.
5. Klicken Sie oben auf der Seite auf Ausstehende Änderungen:
    
    ![Die Symbolleiste von Tableau Server Manager, in der angezeigt wird, dass es ausstehende Änderungen gibt.](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-pending-changes-btn.png)
6. Klicken Sie auf Änderungen anwenden und neu starten.

Die verschiedenen zuvor beschriebenen Benachrichtigungswerte können mit dem Befehl [tsm configuration set](https://help.tableau.com/current/server-linux/de-de/cli_configuration_tsm.htm#TSMSet) individuell eingestellt werden. Alternativ können Sie eine JSON-Datei erstellen, mit der Sie alle Konfigurationswerte in einem Vorgang übergeben. Beide Methoden werden in diesem Abschnitt beschrieben.

### Individuelles Einstellen der Benachrichtigungswerte

In der folgenden Tabelle finden Sie eine Übersicht über die Schlüssel/Wert-Paare zu den zuvor in diesem Thema beschriebenen Ereignissen. Zum Einstellen eines einzelnen Schlüssel/Wert-Paars verwenden Sie den Befehl [tsm configuration set](https://help.tableau.com/current/server-linux/de-de/cli_configuration_tsm.htm#TSMSet) mit der folgenden Syntax:

`tsm configuration set -k <config.key> -v <config_value>`

Führen Sie beispielsweise folgenden Befehl aus, wenn Sie bei Auftragsfehlern Benachrichtigungen wünschen:

`tsm configuration set -k backgrounder.notifications_enabled -v true`

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><th>Benachrichtigungsoption</th><th>Schlüssel</th><th>Wert</th></tr><tr><td>Extrakt-Fehler oder Schema-Ausführungsfehler</td><td><code>backgrounder.notifications_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Aktivieren von Abonnementansichten für Benutzer</td><td><code>subscriptions.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>PDF-Anhänge für Abonnements aktivieren</td><td><code>subscriptions.attachments_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Maximale Anlagengröße (MB) für Abonnementbenachrichtigungen</td><td><code>subscriptions.max_attachment_size_megabytes</code></td><td>ganzzahliger Wert, Standard ist <code>150</code></td></tr><tr><td>Serverstatusänderungen</td><td><code>svcmonitor.notification.smtp.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Lizenzberichte</td><td><code>features.DesktopReporting</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Grenzwerte für verbleibenden Speicher: E-Mail-Benachrichtigung aktivieren</td><td><code>storage.monitoring.email_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Grenzwerte für verbleibenden Speicher: Prozentsatz für Warnung</td><td><code>storage.monitoring.warning_percent</code></td><td>Ganzzahl, zum Beispiel <code>20</code></td></tr><tr><td>Grenzwerte für verbleibenden Speicher: Prozentsatz für kritische Warnung</td><td><code>storage.monitoring.critical_percent</code></td><td>Ganzzahl, zum Beispiel <code>15</code></td></tr><tr><td>Einstellen des E-Mail-Intervalls</td><td><code>storage.monitoring.email_interval_min</code></td><td>Ganzzahl in Minuten, zum Beispiel <code>25</code></td></tr><tr><td>Aufzeichnen des Nutzungsverlaufs</td><td><code>storage.monitoring.record_history_enabled</code></td><td><code>true</code> | <code>false</code></td></tr></tbody></table>

Nachdem Sie mit dem Festlegen von Werten fertig sind, müssen Sie den folgenden Befehl ausführen:

`tsm pending-changes apply`

Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).

### Einstellen aller Benachrichtigungswerte in einer JSON-Datei

Sie können alle Benachrichtigungseinstellungen in einer Konfiguration zusammenfassen und als JSON-Datei übergeben.

Kopieren und bearbeiten Sie die folgende Vorlage, um eine Datei für Ihre Konfiguration zu erstellen.

{
  "configKeys": {
    "backgrounder.notifications\_enabled": true,
    "subscriptions.enabled": true,
    "subscriptions.attachments\_enabled": true,
    "subscriptions.max\_attachment\_size\_megabytes": 150,
    "svcmonitor.notification.smtp.enabled": true,
    "features.DesktopReporting": true,
    "storage.monitoring.email\_enabled": true,
    "storage.monitoring.warning\_percent": 20,
    "storage.monitoring.critical\_percent": 15,
    "storage.monitoring.email\_interval\_min": 25,
    "storage.monitoring.record\_history\_enabled": true
  }
}

Nachdem Sie die Datei gespeichert haben, können Sie sie mit dem folgenden Befehl übergeben:

`[tsm settings import](https://help.tableau.com/current/server-linux/de-de/cli_settings_tsm.htm#TSMSet) -f <path-to-file.json>`

Zum Anwenden der Änderungen führen Sie den folgenden Befehl aus:

`tsm pending-changes apply`

Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).