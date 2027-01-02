---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce25329dfa2b7534e869e97faa30a6f02a65d771fd05bf991794e1974584f4ee
title: Konfigurieren von Server-Absturzberichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/crashdata_server_config_keys.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/crashdata_server_config_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e63950b32dd7c26f0e80593c3f69f5818f4a7bf2189303036e524db5ed0c4a33
description: Enable and configure the Server Crash Reporter, including proxy settings.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Server-Absturzberichten

Die Server-Absturzberichterstellung ist standardmäßig deaktiviert. In diesem Thema wird beschrieben, wie Berichte über Serverabstürze aktiviert und konfiguriert werden. Absturzberichte werden verschlüsselt und an Tableau gesendet. Weitere Informationen finden Sie unter [Bericht über Serverabstürze](https://help.tableau.com/current/server-linux/de-de/crashdata_server.htm).

Wenn Ihre Organisation einen Proxyserver zum Herstellen einer Verbindung mit dem Internet verwendet, müssen Sie den Bericht über Serverabstürze für die Verwendung des Proxys konfigurieren. Auch wenn Sie Tableau Server bereits für die Verwendung eines Proxys konfiguriert haben, müssen Sie den Bericht über Serverabstürze separat konfigurieren. Um Proxy für den Bericht über Serverabstürze zu konfigurieren, müssen Sie die TSM CLI-Prozedur verwenden, wie in diesem Thema beschrieben.

**Wichtig:** Aktivieren Sie die Absturzberichterstellung nicht, wenn Ihre Daten Datenschutzrichtlinien unterliegen.

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850. Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/sign_in_tsm.htm).
2. Klicken Sie auf die Registerkarte Wartung.
3. Wählen Sie im Bericht über Serverabstürze unter "Weitere Wartungsaufgaben" die Option Absturzberichte aktivieren:
    
    ![Ein Bericht über Serverabstürze mit der Option, die Absturzberichterstattung zu aktivieren.](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-crash-reporter.png)
4. Geben Sie die Tageszeit an, zu der Absturzberichte auf Tableau hochgeladen werden sollen.
5. Klicken Sie abschließend auf Ausstehende Änderungen und dann auf Änderungen anwenden und neu starten.

Verwenden Sie die Konfigurationsdateivorlage unten zum Erstellen einer .json-Datei. Nachdem Sie die entsprechenden Werte für die Optionen eingegeben haben, übermitteln Sie die "json"-Datei und wenden Sie dann die Einstellungen mithilfe folgender Befehle an:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).

Da die Konfigurationsdatei die Klasse "configKey" verwendet, werden die von Ihnen übermittelten Werte nicht vom TSM validiert, wie dies bei Verwendung der Klasse "configEntities" der Fall wäre. Sie können einzelne Optionen mithilfe der Befehle [tsm configuration](https://help.tableau.com/current/server-linux/de-de/cli_configuration_tsm.htm) verifizieren und festlegen.

### Einstellungen für Absturzberichte

Die Einstellungen für den Absturzbericht in der nachfolgenden Vorlage legen eine Reihe von Optionen fest, um Tableau Server so zu konfigurieren, dass Absturzberichte an Tableau gesendet werden.

### Konfigurationsvorlage

Verwenden Sie diese Vorlage zum Konfigurieren der Gateway-Einstellungen.

Weitere Einzelheiten zu Konfigurationsdateien, Entitäten und Schlüsseln finden Sie im Abschnitt [Beispiel für eine Konfigurationsdatei](https://help.tableau.com/current/server-linux/de-de/config_file_example.htm).

 {
	"configKeys": {
	 "servercrashupload.enabled": "true",
	 "servercrashupload.scheduled\_time": "1:00:00 UTC",
	 "servercrashupload.proxy\_server\_host": " ,
	 "servercrashupload.proxy\_server\_port": " ,
	 "servercrashupload.proxy\_server\_username": " ,
	 "servercrashupload.proxy\_server\_password": " ,
	 "servercrashupload.preserve\_upload\_packages": "false",
	 "servercrashupload.delete\_completed\_dumps": "false"
	 }
 }

### Referenz für die Konfigurationsdatei

Diese Tabelle beinhaltet Schlüssel, die Sie zum Konfigurieren der Absturzberichterstellung festlegen können.

servercrashupload.enabled

Standard: `false`.

Legen Sie diesen auf `true` fest, um die Absturzberichterstellung zu aktivieren.

servercrashupload.scheduled\_time

Standard: `1:00:00 UTC`

Legt die geplante Zeit fest, zu der Absturz-Uploads beginnen. Geben Sie die Tageszeit im 24-Stunden-Format ein.

servercrashupload.proxy\_server\_host

Wenn Ihre Organisation einen Proxy-Server zur Kommunikation mit dem Internet verwendet, geben Sie den Hostnamen an.

servercrashupload.proxy\_server\_port

Wenn Ihre Organisation einen Proxy-Server zur Kommunikation mit dem Internet verwendet, geben Sie die Portnummer an.

servercrashupload.proxy\_server\_username

Wenn der Proxy-Server eine Authentifizierung erfordert, geben Sie den Benutzernamen mit diesem Schlüssel an.

servercrashupload.proxy\_server\_password

Wenn der Proxy-Server eine Authentifizierung erfordert, geben Sie das Kennwort mit diesem Schlüssel an.

servercrashupload.preserve\_upload\_packages

Standard: `false`.

Um alle Pakete zu speichern, die für einen Absturzbericht erstellt werden, legen Sie diesen Schlüssel auf `true` fest.

Standardmäßig werden Pakete im Verzeichnis `/var/opt/tableau/tableau_server/data/tabsvc/clustercontroller/tabcrashreporter` gespeichert.

servercrashupload.delete\_completed\_dumps

Standard: `false`.

Zum Löschen aller Abbilddateien nach dem Senden legen Sie diesen Schlüssel auf `true` fest.