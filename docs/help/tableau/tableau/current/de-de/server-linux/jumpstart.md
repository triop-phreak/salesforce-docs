---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 572f94636bf8b7e1101200833e8ecd6976e9434d3f4966096da2a4b6125a3f75
title: Schnellstartinstallation
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4936773296a08d49f23d1237df781eae10b0350d8de9de68e8685269d7b1543
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Schnellstartinstallation

In diesem Thema werden alle Schritte beschrieben, die zum Ausführen einer Grund- oder Schnellstartinstallation von Tableau Server mithilfe der Befehlszeile erforderlich sind. Die hier beschriebene Konfiguration dient dazu, einen schnellen und einfachen Weg für eine Tableau Server-Installation auf einem Computer bereitzustellen, auf dem eine unterstützte CentOS- oder Ubuntu-Distribution von Linux läuft. Verwenden Sie dieses Verfahren als Praxisübung vor der tatsächlichen Serverbereitstellung, um Erfahrung mit der Installation und Verwaltung von Tableau Server und Benutzererfahrung zu sammeln.

**Wichtig**: Verwenden Sie dieses Verfahren nicht als eigenständige Ressource für die Bereitstellung von Tableau Server in einer Produktionsumgebung. Informationen zum Bereitstellen des Tableau Servers in einer Produktionsumgebung finden Sie im Inhalt unter [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/install_config_top.htm).

Mithilfe der Verfahren in diesem Thema installieren Sie eine Instanz von Tableau Server für Linux mit den folgenden Eigenschaften:

- Betriebssystem: Unterstützte RHEL-ähnliche Linux-Distribution oder Ubuntu. (Seit Juli 2022 unterstützt Tableau keine Debian-Distributionen mehr. Weitere Informationen finden Sie in [diesem Tableau Community-Beitrag](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).)
- Identitätsspeicher: lokale Authentifizierung
- Gateway-Port: 80
- Tableau Server-Administratorkonto: admin

## Voraussetzungen

Lesen Sie die Themenseite [Vor der Installation ...](https://help.tableau.com/current/server-linux/de-de/requ.htm). Bei dem unten beschriebenen Verfahren wird vorausgesetzt, dass Sie Linux entsprechend den in diesem Thema angegebenen Umgebungsanforderungen auf einer konformen Hardware installiert haben.

Beachten Sie, dass der Computer, auf dem Sie die Installation durchführen, die Hardware-Mindestanforderungen erfüllen muss, die unter [Hardware-Mindestanforderungen und -Mindestempfehlungen für Tableau Server](https://help.tableau.com/current/server-linux/de-de/server_hardware_min.htm) aufgeführt sind. Das Installationsprogramm installiert Tableau Server nicht auf Systemen, die nicht die Hardware-Mindestanforderungen erfüllen.

## Schritt 1: Installieren des Tableau Server-Pakets und Starten des Tableau Services Manager

Installieren Sie Tableau Server mit dem Paket-Manager Ihrer Distribution und führen Sie dann ein Skript aus, um den Tableau Services Manager (TSM) zu initialisieren. Bei dem Tableau Services Manager handelt es sich um ein Verwaltungs-Toolset, das zur Installation, Konfiguration und Verwaltung von Tableau-Diensten dient.

Das Initialisierungsskript ist im installierten Paket enthalten. Weitere Informationen finden Sie unter [Installieren und Initialisieren von TSM](https://help.tableau.com/current/server-linux/de-de/setup.htm).

1. Melden Sie sich als ein Benutzer mit Zugriff als `sudo` bei dem Computer an, auf dem Sie Tableau Server installieren möchten.
2. Navigieren Sie zum Verzeichnis, in das Sie das Tableau Server-Installationspaket kopiert haben.
3. Verwenden Sie den Paket-Manager zum Installieren des Tableau Server-Pakets.
    
    Führen Sie die Installation nicht an einem Speicherort mit einem symbolischen Link oder in einem Verzeichnis auf einem NFS-Volume (Network File System) durch.
    
    - Führen Sie für RHEL-ähnlichen Bereitstellungen, einschließlich CentOS, die folgenden Befehle aus, wobei `<version>` als Große-Kleine-Wartung formatiert wird (Beispiel: `2019-2-5`):
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **Hinweis:** Wenn Sie `yum` nutzen, um Tableau Server zu installieren, werden alle abhängigen Pakete automatisch heruntergeladen und installiert. Dies ist die bevorzugte Methode für die Installation von Tableau. Wenn Ihre Organisation die Nutzung von `yum` nicht gestattet und Sie daher bei der Installation `rpm -i` verwenden, müssen Sie auch alle abhängigen Pakete einzeln installieren.
    - Führen Sie unter Ubuntu die folgenden Befehle aus, wobei `<version>` als Große-Kleine-Wartung formatiert wird (Beispiel: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. Navigieren Sie zum Verzeichnis `scripts`:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
    
    : Aktualisiert die Umgebungseinstellungen.
5. Führen Sie folgendes Skript aus, um TSM zu starten:
    
    `sudo ./initialize-tsm --accepteula`
6. Schließen Sie die Terminal-Sitzung nach Abschluss der Initialisierung:
    
    `exit` oder `logout`

## Schritt 2: Aktivieren und Registrieren von Tableau Server

Bevor Sie Tableau Server konfigurieren können, müssen Sie eine Lizenz aktivieren und Tableau Server registrieren. Weitere Informationen finden Sie unter [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate.htm).

1. Öffnen Sie eine Bash-Sitzung und melden Sie sich mit demselben Konto an, das Sie zuvor zum Ausführen von `initialize-tsm`verwendet haben.
2. Aktivieren Sie die Tableau Server-Lizenz. Führen Sie den folgenden Befehl aus:
    
    `[tsm licenses](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm) activate -k <license_key>`
3. Registrieren Sie Tableau Server. Erzeugen Sie eine Vorlage, die Sie bearbeiten können, indem Sie den folgenden Befehl ausführen:
    
    `[tsm register](https://help.tableau.com/current/server-linux/de-de/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. Öffnen Sie ein Textbearbeitungsprogramm, geben Sie die Registrierungsdatei ein, speichern Sie sie und übermitteln Sie sie mit folgendem Befehl:
    
    `[tsm register](https://help.tableau.com/current/server-linux/de-de/cli_register_tsm.htm) --file /path/to/registration_file.json`

## Schritt 3: Konfigurieren des lokalen Identitätsspeichers

Sie müssen die Einstellungen des Identitätsspeichers konfigurieren. Dieses Verfahren vereinfacht die Installation, indem der Identitätsspeicher auf lokale Authentifizierung eingestellt wird. Arbeitsmappenbeispiele werden standardmäßig installiert. Weitere Informationen zur Anpassung dieser Standardwerte finden Sie unter [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/current/server-linux/de-de/config_general.htm).

- Übergeben Sie die Konfigurationsdatei mit folgendem Befehl:
    
    ``[tsm settings](https://help.tableau.com/current/server-linux/de-de/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## Schritt 4: Abschließen der Installation

In den letzten Schritten der Installation wenden Sie die Änderungen an, initialisieren und starten den TSM und erstellen dann das Administratorkonto. Weitere Details zu diesen Schritten finden Sie unter [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/current/server-linux/de-de/config_general.htm).

1. Wenden Sie die Konfigurationen an, die sie in den vorherigen Schritten vorgenommen haben. Führen Sie den folgenden Befehl aus:

`[tsm pending-changes](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm) apply`

3. Initialisieren und starten Sie Tableau Server. Führen Sie den folgenden Befehl aus:

`[tsm initialize](https://help.tableau.com/current/server-linux/de-de/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. Erstellen Sie das Tableau Server-Administratorkonto. Führen Sie den folgenden Befehl aus:
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/de-de/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    Wobei `'<password>'` ein starkes Kennwort ist. Schließen Sie das Kennwort und weitere Argumente in einfache Anführungszeichen ein.

Verwenden Sie das von Ihnen erstellte `admin`\-Konto, um auf die Admin-Webseiten von Tableau Server zuzugreifen. Siehe [Anmelden beim Administrationsbereich von Tableau Server](https://help.tableau.com/current/server-linux/de-de/sign_in_server_admin.htm).

## Schritt 5: Installieren von PostgreSQL-Treibern

Um zu prüfen, ob Tableau Server installiert ist und ordnungsgemäß ausgeführt wird, und um die Verwaltungsansichten zu überprüfen, müssen Sie den PostgreSQL-Treiber installieren.

1. Laden Sie die PostgreSQL-Treiber von der [Seite "Treiber-Download"](https://www.tableau.com/de-de/support/drivers) herunter.
2. Kopieren Sie die .jar-Datei in diesen Ordner (Sie müssen ihn möglicherweise manuell erstellen): `/opt/tableau/tableau_driver/jdbc`.
3. Starten Sie TSM neu:
    
    `tsm restart`
4. Um zu bestätigen, dass die Treiberinstallation erfolgreich war, navigieren Sie zu [Verwaltungsansichten](https://help.tableau.com/current/server-linux/de-de/adminview.htm) Tableau Server.