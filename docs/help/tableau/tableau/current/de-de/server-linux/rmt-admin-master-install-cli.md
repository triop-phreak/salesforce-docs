---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c06ca267b31c123ce6730243b8b05600bcdc5f82dac4a4c282ecd0dd5f920c1
title: Installieren des RMT-Servers über die Befehlszeile
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa16a9cd94d59cbdd6284a5a8925b3e90cb701f76fe18ea6b088cfaa318e29e2
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Installieren des RMT-Servers über die Befehlszeile

Der Resource Monitoring Tool\-Server (RMT-Server) hostet die Webanwendung, mit der Benutzer interagieren. Es übernimmt auch einen Großteil der Hintergrundverarbeitung, um die Daten der Agents zu sammeln und zu überwachen. Der RMT-Server muss auf dedizierter Hardware installiert werden.

In diesem Thema werden die Schritte beschrieben, mit denen Sie den RMT-Server über die Befehlszeile installieren können. Die Befehlszeileninstallation wird sowohl auf Windows- als auch auf Linux-Betriebssystemen unterstützt.

In dem Bestreben, uns an unserem Unternehmenswert der Gleichstellung auszurichten, haben wir nicht-inklusive Terminologie wo immer möglich geändert. Da die Änderung von Begriffen an bestimmten Stellen zu einer grundlegenden Änderung führen kann, behalten wir die vorhandene Terminologie bei. Daher werden Sie die Begriffe möglicherweise weiterhin in Befehlen und Optionen der Kommandozeile (CLI), Installationsordnern, Konfigurationsdateien und anderen Instanzen finden. Weitere Informationen finden Sie unter [Über Tableau-Hilfe](https://help.tableau.com/current/tableau/de-de/about-tableau-help.htm).

**So installieren Sie den RMT-Server:**

1. **Installieren des RMT-Servers:**
    
    1. Laden Sie die RPM- oder DEB-Datei für das RMT-Server-Installationsprogramm herunter und speichern Sie sie an einem Speicherort, auf den Sie von dem Computer aus zugreifen können, auf dem Sie den RMT-Server installieren möchten.
    2. Melden Sie sich auf dem Computer, auf dem der RMT-Server installiert werden soll, als Benutzer mit sudo-Zugriff an.
    3. Führen Sie den folgenden Befehl aus, um den RMT-Server zu installieren (wobei <version> im Format Hauptversion-Nebenversion-Wartungsversion angegeben wird):
        
        Für RHEL-ähnliche Distribution einschließlich CentOS:
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        Für Ubuntu-Distributionen:
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    Damit werden das Paket und die erforderlichen Komponenten (wie RabbitMQ, Erlang und eine PostgreSQL-Datenbank) installiert. Die PostgreSQL-Datenbank wird verwendet, um die von Tableau Server erfassten Nutzungsdaten zu speichern. Anschließend wird der RMT-Server installiert.
2. **Initialisieren von RMT Server:**
    
    Sie müssen die Endbenutzer-Lizenzvereinbarung (EULA) ausdrücklich akzeptieren, wenn Sie RMT Server initialisieren. Sie haben auch die Möglichkeit, nicht standardmäßige Konfigurationen anzugeben. Führen Sie diesen Befehl aus, um RMT Server mit einer Standardkonfiguration zu initialisieren:
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    Die Lizenzvereinbarung für Endbenutzer (EULA) finden Sie im Ordner `/opt/tableau/tabrmt/master/docs`.
    
    Ab Version 2023.1 können Sie ein benutzerdefiniertes ausführendes Konto angeben, das von RMT verwendet werden soll, sowie andere Konfigurationsoptionen. In der Standardeinstellung erstellt und verwendet RMT ein Konto namens `rmt-master`, unter dem es ausgeführt wird. Um ein benutzerdefiniertes ausführendes Konto anzugeben, das von RMT Server verwendet werden soll, geben Sie die Option `--unprivileged-user` mit an, wenn Sie das Initialisierungsskript ausführen. Informationen zu sämtlichen verfügbaren Schaltern für das `initialize-rmt-master`\-Skript finden Sie unter [Optionen des RMT-Server-Initialisierungsskripts](https://help.tableau.com/current/server-linux/de-de/rmt-install-init-server-opts.htm#RMTServerInitOpts).
3. **Konfigurieren des RMT-Servers:**
    1. Führen Sie den folgenden Befehl als `tabrmt-master`\-Benutzer aus:
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        Die Konfigurationsoptionen können entweder über die Eingabeaufforderung oder eine Konfigurationsdatei bereitgestellt werden. Wenn Sie keine Optionen angeben, werden die Standardwerte angewendet, ausgenommen das Administratorkennwort. Der Administrator-Benutzername wird auf „admin“ festgelegt. Sie werden aufgefordert, das Kennwort anzugeben.
        
        Beispielbefehl mit dem erforderlichen Kennwortparameter:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        In der folgenden Tabelle sind die erforderlichen und einige häufig verwendete Optionen aufgeführt, die zum Konfigurieren des RMT-Servers verwendet werden. Eine vollständige Liste der Konfigurationsoptionen finden Sie unter [rmtadmin Befehlszeilenprogramm](https://help.tableau.com/current/server-linux/de-de/rmt-admin-cmdline.htm).
        
        **Hinweis:** Wenn Sie die HTTPS-Option als erforderlich festlegen, stellen Sie so eine sichere Kommunikation zwischen dem RMT-Server und den Benutzern sicher. Wenn Sie HTTPS für die Kommunikation fordern, müssen Sie auch einen Modus für das Zertifikat auswählen, das für diese Kommunikation verwendet werden soll. Die folgende Tabelle enthält die verschiedenen Optionen. Weitere Informationen zu diesen Modi und Zertifikaten finden Sie unter [SSL-Zertifikatmodus und Anforderungen](https://help.tableau.com/current/server-linux/de-de/rmt-admin-installation.htm#SSL-Linux).
        
        <table class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Option</th><th>Erforderlich?</th><th><p>Standard</p></th><th>Beschreibung</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Ja</p><p>Das Kennwort kann in der Befehlszeile angegeben oder über eine Datei mit dem zu verwendenden Kennwort bereitgestellt werden. Bei fehlender Angabe werden Sie aufgefordert, das Kennwort einzugeben.</p></td><td>k. A.</td><td>Das Kennwort für den Administratorbenutzer.</td></tr><tr><td>admin-password-file</td><td><p>Nein</p><p>Das Kennwort kann in der Befehlszeile angegeben oder über eine Datei mit dem zu verwendenden Kennwort bereitgestellt werden. Bei fehlender Angabe werden Sie aufgefordert, das Kennwort einzugeben.</p></td><td>k. A.</td><td><p>Die Datei, in der das Kennwort für den Administratorbenutzer gespeichert ist.</p><p class="note"><b>Hinweis:</b> Der <code>tabrmt-master</code>-Benutzer muss Zugriff auf diese Datei haben.</p></td></tr><tr><td>admin-username</td><td>Nein</td><td>admin</td><td>Der Benutzername für den Administratorbenutzer.</td></tr><tr><td>http-port</td><td>Nein</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>Nein</td><td>True</td><td>Der http-Datenverkehr wird an HTTPS umgeleitet.</td></tr><tr><td>https-certificate-mode</td><td>Nein</td><td><p><b>"Standard"</b></p><p>Verfügbare Optionen:</p><p>Standard</p><p>Lokal</p></td><td><p>Der Typ der Zertifikatsuche, die für das HTTPS-Zertifikat ausgeführt werden soll.</p><p><b>Standard:</b> Dieser Modus verwendet das standardmäßige selbstsignierte Zertifikat, das vom Installationsprogramm bereitgestellt wird.</p><p><b>Lokal:</b> Mit diesem Modus können Sie ein dateibasiertes Zertifikat im Ordner <i>/var/opt/tableau/tabrmt/master/config</i> angeben.</p></td></tr><tr><td>https-certificate-local-name</td><td><p>Nein</p><p>Hinweis: Wenn keine Angabe erfolgt, wird <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> mit einem selbstsignierten Zertifikat installiert, das für die HTTPS-Kommunikation verwendet wird.</p></td><td>NULL</td><td>Der Name der HTTPS-Zertifikatdatei ohne die Dateierweiterung.</td></tr><tr><td>https-certificate-local-password</td><td>Nein</td><td>NULL</td><td>Das Kennwort, das für das HTTPS-Zertifikat verwendet werden soll.</td></tr><tr><td>https-certificate-local-password-file</td><td>Nein</td><td>NULL</td><td>Der Pfad zu der Datei, die das Kennwort enthält, das für das HTTPS-Zertifikat verwendet werden soll.</td></tr></tbody></table>
4. **Erstellen einer Umgebung:**
    
    1. Führen Sie den folgenden Befehl aus, um eine Umgebung zu erstellen:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Konfigurieren Sie die Umgebung mithilfe der für diesen Befehl verfügbaren Optionen. Nachfolgend sind einige wichtige Konfigurationsoptionen aufgeführt, die Sie berücksichtigen sollten:
        
        - Die Tableau Server-REST API- und die Tableau Server-Repository-Konfigurationen werden für die Kommunikation mit Tableau Server verwendet. Die Tableau Server-Repository-Konfiguration ist optional, sie ist jedoch eine bevorzugte Methode für den Zugriff auf Tableau Server.
        - Sie haben die Möglichkeit, eine sichere verschlüsselte Verbindung zu konfigurieren, wenn RMT eine Verbindung mit dem Tableau Server-Repository herstellt. Um SSL-Verbindungen zwischen RMT und der Tableau Server-Repository-Datenbank verwenden zu können, muss Tableau Server für die Verwendung von SSL konfiguriert sein. Weitere Informationen finden Sie unter [Konfigurieren von SSL für die interne Postgres-Kommunikation](https://help.tableau.com/current/server-linux/de-de/ssl_config_postgres.htm).
        
        In der folgenden Tabelle sind einige der gebräuchlichsten Optionen aufgeführt. Eine vollständige Liste der Konfigurationsoptionen finden Sie unter [rmtadmin Befehlszeilenprogramm](https://help.tableau.com/current/server-linux/de-de/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Option</th><th>Erforderlich?</th><th>Standard</th><th>Beschreibung</th></tr></thead><tbody><tr><td>--name</td><td>Ja</td><td>k. A.</td><td>Der Name der Umgebung.</td></tr><tr><td>--gateway-url</td><td><p>Ja</p><p>&nbsp;</p></td><td>k. A.</td><td><p>Die URL, die für den Zugriff auf das Tableau Server-Gateway verwendet wird.</p></td></tr><tr><td>--version</td><td>Ja</td><td>k. A.</td><td>Die Tableau Server-Version, die von dieser Umgebung überwacht werden soll.</td></tr><tr><td>--api-username</td><td>Nein</td><td>NULL</td><td>Der Benutzername des Kontos, das zum Herstellen einer Verbindung mit Tableau Server-APIs verwendet wird. Das Benutzerkonto sollte ein Tableau Server-Administrator mit Zugriff auf alle Tableau Server-Sites sein.</td></tr><tr><td>--api-password</td><td><p>Nein</p><p>(Wenn Sie den Tableau-API-Benutzernamen angeben, geben Sie entweder das Kennwort oder den Dateipfad und die Datei an, in der sich das Kennwort befindet.)</p></td><td><p>NULL</p></td><td><p>Das Kennwort des Tableau Server-API-Benutzerkontos, das zum Herstellen einer Verbindung mit Tableau Server-APIs verwendet wird.</p></td></tr><tr><td>--api-password-file</td><td>Nein</td><td>NULL</td><td>Der Pfad zu und der Name der Datei, die das Kennwort des Tableau Server-API-Benutzerkontos enthält.</td></tr><tr><td>--repository-server</td><td>Ja</td><td><p>NULL</p></td><td>Dies ist der Servername für die PostgreSQL-Datenbank, die mit Tableau Server installiert wird.</td></tr><tr><td>--repository-port</td><td>Ja</td><td>NULL</td><td>Die Portnummer der Tableau Server-Repository-Datenbank.</td></tr><tr><td>--repository-username</td><td>Ja</td><td>NULL</td><td><p>Der Benutzername, der zum Herstellen einer Verbindung mit der PostgreSQL-Datenbank verwendet wird, die mit dem Tableau Server-Repository installiert wird.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> greift aus Leistungsgründen direkt auf die Tableau Server-Repository-Datenbank zu. Damit dies funktioniert, muss der Zugriff auf das Repository mit einem Passwort für den <b>nur leseberechtigten</b> Datenbankbenutzer aktiviert sein. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/perf_collect_server_repo.htm#Get" class="xref">Aktivieren des Zugriffs auf das Tableau Server-Repository</a>.</p></td></tr><tr><td>--repository-password</td><td>Ja</td><td>NULL</td><td><p>Das Kennwort für das Benutzerkonto, das zum Herstellen einer Verbindung mit der PostgreSQL-Datenbank verwendet wird, die mit dem Tableau Server installiert wird.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> greift aus Leistungsgründen direkt auf die Tableau Server-Repository-Datenbank zu. Damit dies funktioniert, muss der Zugriff auf das Repository mit einem Passwort für den <b>nur leseberechtigten</b> Datenbankbenutzer aktiviert sein. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/perf_collect_server_repo.htm#Get" class="xref">Aktivieren des Zugriffs auf das Tableau Server-Repository</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Nein</td><td>NULL</td><td>Der Pfad und Name der Datei, in der sich das Kennwort für das Benutzerkonto befindet, mit dem eine Verbindung mit der PostgreSQL-Datenbank hergestellt wird, die mit Tableau Server installiert wird.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Nein</p></td><td>Prefer</td><td><p>Tableau Server-Repository-SSL-Modus:</p><p>Wählen Sie <b>Prefer</b> (SSL bevorzugen) oder <b>Require</b> (SSL erfordern) aus, um SSL-Verbindungen zum Tableau-Repository zu konfigurieren.</p><p>Oder wählen Sie <b>Disable</b> (SSL deaktivieren) aus, wenn Tableau Server-Repository-Verbindungen niemals über SSL hergestellt werden sollen.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Nein</p></td><td>NULL</td><td>Sie können entweder den von Tableau Server generierten Fingerabdruck angeben oder die Datei <b>server.crt</b> auf den Computer kopieren, auf dem der RMT-Server (Resource Monitoring Tool) ausgeführt wird. Wenn Sie die Zertifikatdatei kopieren, müssen Sie den Fingerabdruck nicht bereitstellen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/ssl_config_direct_cx.htm" class="xref">Konfigurieren von Postgres-SSL zum Erlauben direkter Verbindungen von Clients</a>.</td></tr></tbody></table>
    2. Laden Sie die Bootstrap-Datei in einen Speicherort herunter, auf den von den Tableau Server-Knoten aus zugegriffen werden kann.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **Optionaler Schritt – nur bei Nichtverwendung einer SSD:** Der Resource Monitoring Tool ist standardmäßig für SSD‘s optimiert. Wenn Sie keine SSD-Hardware verwenden, führen Sie folgenden Befehl aus:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**So installieren Sie den RMT-Server:**

1. **Ausführen des Setup-Programms für den RMT-Server:**
    
    1. Laden Sie das Installationsprogramm für den RMT-Server herunter und speichern Sie es an einem Speicherort, auf den Sie von dem Computer aus zugreifen können, auf dem Sie den RMT-Server installieren möchten.
    2. Öffnen Sie die Eingabeaufforderung als Administrator.
    3. Navigieren Sie zu dem Speicherort, an dem Sie das Installationsprogramm für den RMT-Server gespeichert haben, und führen Sie die EXE-Datei mithilfe des folgenden Befehls aus:
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **Hinweis:** Verwenden Sie den Switch "/silent" oder "/quiet", um das Setup unbeaufsichtigt und ohne Anzeige von Benutzeroberfläche oder Eingabeaufforderungen auszuführen.
        
        Der Standard-Installationsorder befindet sich in der Regel in folgendem Verzeichnis_: C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_. Führen Sie den folgenden Befehl aus, um einen anderen Installationsspeicherort bereitzustellen:
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        Eine vollständige Liste aller Installationsbefehl-Eigenschaften und Switches finden Sie in [diesem Abschnitt](#Windows-install-switches) unten.
    
    Damit werden das Paket und die erforderlichen Komponenten (wie RabbitMQ, Erlang und eine PostgreSQL-Datenbank) installiert. Die PostgreSQL-Datenbank wird verwendet, um die von Tableau Server erfassten Nutzungsdaten zu speichern. Anschließend wird der RMT-Server installiert.
2. **Konfigurieren des RMT-Servers:**
    1. Führen Sie folgenden Befehl aus und stellen Sie die Optionen bereit:
        
        `rmtadmin master-setup [options]`
        
        Die Konfigurationsoptionen können entweder über die Eingabeaufforderung oder eine Konfigurationsdatei bereitgestellt werden. Wenn Sie keine Optionen angeben, werden die Standardwerte angewendet, ausgenommen das Administratorkennwort. Der Administrator-Benutzername wird auf "admin" festgelegt. Sie werden aufgefordert, das Kennwort anzugeben.
        
        Beispielbefehl mit dem erforderlichen Kennwortparameter:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        In der folgenden Tabelle sind die erforderlichen und einige häufig verwendete Optionen aufgeführt, die zum Konfigurieren des RMT-Servers verwendet werden. Eine vollständige Liste der Konfigurationsoptionen finden Sie unter [rmtadmin Befehlszeilenprogramm](https://help.tableau.com/current/server-linux/de-de/rmt-admin-cmdline.htm).
        
        **Hinweis:** Wenn Sie die HTTPS-Option als erforderlich festlegen, stellen Sie so eine sichere Kommunikation zwischen dem RMT-Server und den Benutzern sicher. Wenn Sie HTTPS für die Kommunikation fordern, müssen Sie auch einen Modus für das Zertifikat auswählen, das für diese Kommunikation verwendet werden soll. Die folgende Tabelle enthält die verschiedenen Optionen. Weitere Informationen zu diesen Modi und Zertifikaten finden Sie unter [Installieren des Tableau Resource Monitoring Tools](https://help.tableau.com/current/server-linux/de-de/rmt-admin-installation.htm#ssl-win).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col></colgroup><thead><tr><th>Option</th><th>Erforderlich?</th><th>Standard</th><th>Beschreibung</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Ja</p><p>Das Kennwort kann in der Befehlszeile angegeben oder über eine Datei mit dem zu verwendenden Kennwort bereitgestellt werden. Bei fehlender Angabe werden Sie aufgefordert, das Kennwort einzugeben.</p></td><td>k. A.</td><td>Das Kennwort für den Administratorbenutzer.</td></tr><tr><td>admin-password-file</td><td><p>Nein</p><p>Das Kennwort kann in der Befehlszeile angegeben oder über eine Datei mit dem zu verwendenden Kennwort bereitgestellt werden. Bei fehlender Angabe werden Sie aufgefordert, das Kennwort einzugeben.</p></td><td>k. A.</td><td>Die Datei, in der das Kennwort für den Administratorbenutzer gespeichert ist.</td></tr><tr><td>admin-username</td><td>Nein</td><td>admin</td><td>Der Benutzername für den Administratorbenutzer.</td></tr><tr><td>http-port</td><td>Nein</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>Nein</td><td>True</td><td>Der http-Datenverkehr wird an HTTPS umgeleitet.</td></tr><tr><td>https-certificate-mode</td><td>Nein</td><td><p><b>Standard </b></p><p>Verfügbare Optionen:</p><ul><li>Standard</li><li>Speicher</li><li>Lokal</li></ul></td><td><p>Der Typ der Zertifikatsuche, die für das HTTPS-Zertifikat ausgeführt werden soll.</p><p><b>Standard:</b> Dieser Modus verwendet das standardmäßige selbstsignierte Zertifikat, das vom Installationsprogramm bereitgestellt wird.</p><p><b>Speicher:</b> Ermöglicht Ihnen die Eingabe des Fingerabdrucks eines Zertifikats im Windows-Zertifikatspeicher.</p><p><b>Lokal:</b> Mit diesem Modus können Sie ein dateibasiertes Zertifikat im Ordner <i>&lt;Installationsverzeichnis&gt;\config</i> erstellen. Der Standardspeicherort lautet <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i>.</p></td></tr><tr><td>https-certificate-store-thumbprint</td><td>Nein</td><td>NULL</td><td>Der HTTPS-Zertifikat-Hash/-Fingerabdruck, nach dem im "Speicher"-Zertifikatsmodus gesucht werden soll.</td></tr><tr><td>https-certificate-local-name</td><td>Nein</td><td><p>NULL</p><p>Hinweis: Wenn keine Angabe erfolgt, wird <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> mit einem selbstsignierten Zertifikat installiert, das für die HTTPS-Kommunikation verwendet wird.</p></td><td>Der Name der HTTPS-Zertifikatdatei ohne die Dateierweiterung.</td></tr><tr><td>https-certificate-local-password</td><td>Nein</td><td>NULL</td><td>Das Kennwort, das für das HTTPS-Zertifikat verwendet werden soll.</td></tr><tr><td>https-certificate-local-password-file</td><td>Nein</td><td>NULL</td><td>Der Pfad zu der Datei, die das Kennwort enthält, das für das HTTPS-Zertifikat verwendet werden soll.</td></tr></tbody></table>
3. **Erstellen einer Umgebung:**
    
    1. Führen Sie den folgenden Befehl aus, um eine Umgebung zu erstellen:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Konfigurieren Sie die Umgebung mithilfe der für diesen Befehl verfügbaren Optionen. Nachfolgend sind einige wichtige Konfigurationsoptionen aufgeführt, die Sie berücksichtigen sollten:
        
        - Die Tableau Server-REST API- und die Tableau Server-Repository-Konfigurationen werden für die Kommunikation mit Tableau Server verwendet. Die Tableau Server-Repository-Konfiguration ist optional, sie ist jedoch eine bevorzugte Methode für den Zugriff auf Tableau Server.
        - Sie haben die Möglichkeit, eine sichere verschlüsselte Verbindung zu konfigurieren, wenn RMT eine Verbindung mit dem Tableau Server-Repository herstellt. Um SSL-Verbindungen zwischen RMT und der Tableau Server-Repository-Datenbank verwenden zu können, muss Tableau Server für die Verwendung von SSL konfiguriert sein. Weitere Informationen finden Sie unter [Konfigurieren von SSL für die interne Postgres-Kommunikation](https://help.tableau.com/current/server-linux/de-de/ssl_config_postgres.htm).
        
        In der folgenden Tabelle sind einige der gebräuchlichsten Optionen aufgeführt. Eine vollständige Liste der Konfigurationsoptionen finden Sie unter [rmtadmin Befehlszeilenprogramm](https://help.tableau.com/current/server-linux/de-de/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Option</th><th>Erforderlich?</th><th>Standard</th><th>Beschreibung</th></tr></thead><tbody><tr><td>--name</td><td>Ja</td><td>k. A.</td><td>Der Name der Umgebung.</td></tr><tr><td>--gateway-url</td><td><p>Ja</p><p>&nbsp;</p></td><td>k. A.</td><td><p>Die URL, die für den Zugriff auf das Tableau Server-Gateway verwendet wird.</p></td></tr><tr><td>--version</td><td>Ja</td><td>k. A.</td><td>Die Tableau Server-Version, die von dieser Umgebung überwacht werden soll.</td></tr><tr><td>--api-username</td><td>Nein</td><td>NULL</td><td>Der Benutzername des Kontos, das zum Herstellen einer Verbindung mit Tableau Server-APIs verwendet wird. Das Benutzerkonto sollte ein Tableau Server-Administrator mit Zugriff auf alle Tableau Server-Sites sein.</td></tr><tr><td>--api-password</td><td><p>Nein</p><p>(Wenn Sie den Tableau-API-Benutzernamen angeben, geben Sie entweder das Kennwort oder den Dateipfad und die Datei an, in der sich das Kennwort befindet.)</p></td><td><p>NULL</p></td><td><p>Das Kennwort des Tableau Server-API-Benutzerkontos, das zum Herstellen einer Verbindung mit Tableau Server-APIs verwendet wird.</p></td></tr><tr><td>--api-password-file</td><td>Nein</td><td>NULL</td><td>Der Pfad zu und der Name der Datei, die das Kennwort des Tableau Server-API-Benutzerkontos enthält.</td></tr><tr><td>--repository-server</td><td>Ja</td><td><p>NULL</p></td><td>Dies ist der Servername für die PostgreSQL-Datenbank, die mit Tableau Server installiert wird.</td></tr><tr><td>--repository-port</td><td>Ja</td><td>NULL</td><td>Die Portnummer der Tableau Server-Repository-Datenbank.</td></tr><tr><td>--repository-username</td><td>Ja</td><td>NULL</td><td><p>Der Benutzername, der zum Herstellen einer Verbindung mit der PostgreSQL-Datenbank verwendet wird, die mit dem Tableau Server-Repository installiert wird.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> greift aus Leistungsgründen direkt auf die Tableau Server-Repository-Datenbank zu. Damit dies funktioniert, muss der Zugriff auf das Repository mit einem Passwort für den <b>nur leseberechtigten</b> Datenbankbenutzer aktiviert sein. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/perf_collect_server_repo.htm#Get" class="xref">Aktivieren des Zugriffs auf das Tableau Server-Repository</a>.</p></td></tr><tr><td>--repository-password</td><td>Ja</td><td>NULL</td><td><p>Das Kennwort für das Benutzerkonto, das zum Herstellen einer Verbindung mit der PostgreSQL-Datenbank verwendet wird, die mit dem Tableau Server installiert wird.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> greift aus Leistungsgründen direkt auf die Tableau Server-Repository-Datenbank zu. Damit dies funktioniert, muss der Zugriff auf das Repository mit einem Passwort für den <b>nur leseberechtigten</b> Datenbankbenutzer aktiviert sein. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/perf_collect_server_repo.htm#Get" class="xref">Aktivieren des Zugriffs auf das Tableau Server-Repository</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Nein</td><td>NULL</td><td>Der Pfad und Name der Datei, in der sich das Kennwort für das Benutzerkonto befindet, mit dem eine Verbindung mit der PostgreSQL-Datenbank hergestellt wird, die mit Tableau Server installiert wird.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Nein</p></td><td>Prefer</td><td><p>Tableau Server-Repository-SSL-Modus:</p><p>Wählen Sie <b>Prefer</b> (SSL bevorzugen) oder <b>Require</b> (SSL erfordern) aus, um SSL-Verbindungen zum Tableau-Repository zu konfigurieren.</p><p>Oder wählen Sie <b>Disable</b> (SSL deaktivieren) aus, wenn Tableau Server-Repository-Verbindungen niemals über SSL hergestellt werden sollen.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Nein</p></td><td>NULL</td><td>Sie können entweder den von Tableau Server generierten Fingerabdruck angeben oder die Datei <b>server.crt</b> auf den Computer kopieren, auf dem der RMT-Server (Resource Monitoring Tool) ausgeführt wird. Wenn Sie die Zertifikatdatei kopieren, müssen Sie den Fingerabdruck nicht bereitstellen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/ssl_config_direct_cx.htm" class="xref">Konfigurieren von Postgres-SSL zum Erlauben direkter Verbindungen von Clients</a>.</td></tr></tbody></table>
    2. Laden Sie die Bootstrap-Datei in einen Speicherort herunter, auf den von den Tableau Server-Knoten aus zugegriffen werden kann.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### Windows-Installationseigenschaften und -Switches

Switches:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Switch</th><th>Beschreibung</th><th>Kommentare</th></tr></thead><tbody><tr><td><code>/install | /uninstall</code></td><td>Führen Sie die Installation aus, um <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> zu installieren oder zu deinstallieren.</td><td><p>Standardmäßig erfolgt die Installation. Dabei wird die Benutzeroberfläche und alle Eingabeaufforderungen angezeigt. Wenn bei einer Neuinstallation kein Verzeichnis mit der InstallFolder-Eigenschaft angegeben wird, wird folgendes Verzeichnis angenommen: C<i>:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>. Wenn <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> bereits installiert ist, nimmt Setup den Speicherort der aktuellen Installation an.</p><p>Um <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> einschließlich des Datenverzeichnisses vollständig zu entfernen, verwenden Sie <code>/uninstall DELTEDATADIR=1</code></p></td></tr><tr><td><code>/passive</code></td><td>Setup mit minimaler Benutzeroberfläche und ohne Eingabeaufforderungen ausführen.</td><td>&nbsp;</td></tr><tr><td><code>/quiet | /silent</code></td><td>Setup im unbeaufsichtigten und vollständig automatischen Modus ausführen. Es werden weder die Webschnittstelle noch Eingabeaufforderungen angezeigt.</td><td>Verwenden Sie entweder "/quiet" oder "/silent", nicht beides.</td></tr><tr><td><code>/norestart</code></td><td>Setup ausführen, ohne Windows neu zu starten, auch wenn ein Neustart erforderlich ist.</td><td>In bestimmten seltenen Fällen kann ein Neustart nicht unterdrückt werden, auch wenn diese Option verwendet wird. Das ist höchstwahrscheinlich der Fall, wenn ein früherer Systemneustart übersprungen wurde. Wenn beispielsweise der Neustart während der Installation anderer Software übersprungen wurde.</td></tr><tr><td><code>/log &lt;log-file&gt;</code></td><td>Die Informationen werden in der angegebenen Datei und unter dem angegebenen Pfad gespeichert. Standardmäßig werden Protokolldateien im Verzeichnis %TEMP% erstellt, die Benennungskonvention ist wie folgt: Tableau_Resource_Monitoring_Tool_&lt;Versionscode&gt;.</td><td><p>Wenn kein Speicherort angegeben wird, wird das Protokoll in den TEMP-Ordner geschrieben - <i>C:\Users\&lt;Benutzername&gt;\AppData\Local\Temp</i>. Überprüfen Sie diese Protokolldatei nach der Installation auf Fehler.</p><p>Beispiel: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p></td></tr></tbody></table>

Eigenschaften:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Eigenschaft</th><th>Beschreibung</th><th>Kommentare</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>In einem angegebenen, nicht standardmäßigen Installationsort installieren.</td><td><p>Gibt den Speicherort für die RMT-Installation an. Wenn Sie diese Option nicht verwenden, wird RMT unter <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i> installiert.</p><p>Beispiel: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Die Lizenzvereinbarung für Endbenutzer akzeptieren. Für die stille, automatische und passive Installation sowohl auf dem Anfangs- als auch auf allen weiteren Knoten erforderlich. 1 = wahr, EULA akzeptieren, 0 = falsch, EULA nicht akzeptieren.</td><td>Ist dies bei der Verwendung von "/passive", "/silent" oder "/quiet" nicht enthalten, schlägt die Einrichtung ohne Rückmeldung fehl. Wenn er enthalten, aber auf 0 gesetzt ist, schlägt Setup fehl.</td></tr></tbody></table>

## Wer kann dies tun?

Zum Installieren des Resource Monitoring Tools müssen Sie über Folgendes verfügen:

**Windows**

- Administratorberechtigungen für den Computer, auf dem Sie Resource Monitoring Tool installieren.
- Site-Rolle „Tableau Server-Administrator“
- Resource Monitoring Tool\-Administratorkonto.

Linux

- Vollständiger sudo-Zugriff für das Benutzerkonto, das zum Installieren des Agenten verwendet wird.
- Administratorkonto des Resource Monitoring Tool

## Nächster Schritt

[Installieren des Agenten mithilfe der Befehlszeile](https://help.tableau.com/current/server-linux/de-de/rmt-admin-agent-install-cli.htm)