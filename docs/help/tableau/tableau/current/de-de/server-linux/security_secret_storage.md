---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da21f68c315c9da517f3195abbf3eff2de8dfbe5ebc2566eae9cf63164910e50
title: Verwalten von Servergeheimnissen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/security_secret_storage.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/security_secret_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c23ff7ee5b826ad69cfe14d4adc861b47201c330943e91ba5168c3d62381cb3
description: Understand and manage how Tableau Server stores secrets.
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Servergeheimnissen

Tableau Server muss bestimmte Geheimnisse zum Ausführen verschiedener Funktionen speichern. Dabei handelt es sich üblicherweise um die Sicherung der internen Kommunikation, die Kommunikation mit anderen Anwendungen oder dem Betriebssystem oder um die Bereitstellung einer sicheren Kommunikation mit Clients. In diesem Kontext kann sich der Begriff _Geheimnis_ auf ein Kennwort, ein Token oder eine andere Zeichenfolge beziehen, die zum Authentifizieren von Entitäten verwendet wird.

Es existieren zwei Kategorien von Geheimnissen, die für die Ausführung von Tableau Server erforderlich sind. Sie unterscheiden sich danach, wie die Geheimnisse generiert werden:

- **Von Administratoren generierte Geheimnisse** Dazu zählen Anmeldeinformationen und die zugehörigen Geheimnisse für das Konto "Als Benutzer ausführen" und die von Tableau Server verwendeten SMTP-Anmeldeinformationen.
- **Von verschiedenen Prozessen im System automatisch generierte Geheimnisse** Ein Geheimnis ist beispielsweise zum Schutz der Kommunikation zwischen dem Cluster Controller und ZooKeeper-Prozessen erforderlich. Zudem sind für jeden Dienst und programmatischen Benutzer, der mit Postgres kommuniziert, zahlreiche verschiedene Kennwörter erforderlich.

Die meisten Geheimnisse werden im Leerlauf verschlüsselt. Wenn es benötigt wird, erfolgt die Entschlüsselung des Geheimnisses zur Laufzeit.

In diesem Thema werden die Funktion der Geheimnisspeicherung und die Anforderungen an die ordnungsgemäße Verwaltung der Speicherung von Geheimnissen in Tableau Server beschrieben.

## Funktionsweise der Geheimnisspeicherung

Bei der Installation generiert und speichert Tableau Server einen Master-Schlüssel in einem Java-Schlüsselspeicher. Der Master-Schlüssel dient der Verschlüsselung eines Verschlüsselungsschlüssels für die Konfiguration, der im gesamten System verwendet wird.

Bei jeder Erstellung oder Aktualisierung eines neuen Geheimnisses wird das Geheimnis mit dem Verschlüsselungsschlüssel für die Konfiguration verschlüsselt. Anschließend wird der verschlüsselte Wert mit dem entsprechenden Konfigurationsparameter in einer YAML-Datei auf dem Server gespeichert. Für Parameter mit einem verschlüsselten Format wird das Format `ENC(<encrypted string>)` verwendet, wobei die `<encrypted string>` eine Base64-codierte verschlüsselte Zeichenfolge ist.

Wenn zur Laufzeit der Zugriff auf ein bestimmtes Geheimnis erforderlich ist, werden die verschlüsselten Werte in den Speicher gelesen und mit dem Verschlüsselungsschlüssel für die Konfiguration entschlüsselt.

Bei ausstehenden Änderungen, bei denen bei einer Konfigurationsänderung Geheimnisse eingegeben werden, wird die gesamte Transaktion verschlüsselt. In diesem Szenario wird das Geheimnis nach Eingabe des Geheimnisses und dem anschließenden Speichern der ausstehenden Änderungen an den Koordinationsdienst übertragen (über verschlüsseltes SSL). Der Koordinationsdienst verschlüsselt das Geheimnis und speichert es, bis die ausstehenden Änderungen angewendet sind. Wenn Änderungen angewendet werden, wird das (noch verschlüsselte) Geheimnis zur aktuellen Konfigurationsversion heraufgestuft.

Tableau Server verschlüsselt Geheimnisse mithilfe von 256-Bit-AES im GCM-Modus. Die für die sichere Speicherung verwendeten Schlüssel unterscheiden sich von den Ressourcenschlüsseln, die vor dem Speichern im Repository zum Verschlüsseln der eingebetteten Datenbankanmeldeinformationen verwendet werden.

### Wer hat Zugriff auf den Master-Schlüssel?

In einer Standardinstallation wird der Java-Schlüsselspeicher für Tableau Server in den Ordner `/var/opt/tableau/tableau_server/data/tabsvc/config` für jeden Dienst auf diesem Knoten unter `/tabsvc/keystores` repliziert.

Beispiel:

`/var/opt/tableau/tableau_server/data/tabsvc/config/tabadminagent_<version_number>/tabsvc/keystores/tableauserver.jks`.

Bei Verwendung eines benutzerdefinierten Installationsverzeichnisses finden sich die Schlüsselspeicherdateien unter .

`<install directory>/tableau_server/data/tabsvc/config/<service name_#.version_number>/tabsvc/keystores`

Die folgenden Benutzer und Gruppen haben standardmäßig Zugriff auf dieses Verzeichnis:

- root
- tableau (Benutzer)
- Mitglieder der Gruppe 'tableau'

### Importieren und Exportieren von Konfigurationsinformationen

Tableau Services Manager führt die Möglichkeit ein, Konfigurationsinformationen mithilfe von [tsm settings export](https://help.tableau.com/current/server-linux/de-de/cli_settings_tsm.htm#TSMExport) zu importieren und zu exportieren.

**Hinweis**:Diese Version von Tableau Server unterstützt nicht das Wiederherstellen von Konfigurationsinformationen aus einer Sicherung. Stattdessen wird empfohlen, die Befehle zum Exportieren und Importieren der Konfiguration zum Sichern und Wiederherstellen der Konfigurationsinformationen zu verwenden.

Während Konfigurationsgeheimnisse verschlüsselt werden, wenn sie intern auf dem Datenträger gespeichert werden, wenn die Konfiguration in eine Datei exportiert wird, werden Geheimnisse in die Datei als Nur-Text geschrieben. Es obliegt dem Administrator, Maßnahmen zum Schutz dieser Datei zu ergreifen. Es stehen verschiedene Optionen zur Verfügung:

- Schreiben Sie die Datei in ein verschlüsseltes Dateisystem.
- Schreiben Sie die Datei in ein Verzeichnis, das durch Dateisystemberechtigungen auf bestimmte Benutzer oder Gruppen beschränkt ist.
- Verschlüsseln Sie die Ausgabedatei.

### Sichern von Geheimnissen für Import- und Exportvorgänge

In diesem Abschnitt wird beschrieben, wie die Sicherungsausgabe mit PGP verschlüsselt wird. Bei dieser Methode erstellen Sie eine benannte Pipe und geben diese als Dateiargument an. Dies verwenden Sie anschließend als Eingabe, um die Sicherungsausgabe mit GPG zu verschlüsseln. Der Vorteil besteht darin, dass die Geheimnisse niemals in Nur-Text auf die Festplatte geschrieben werden. Es müssen GPG und ein privater Schlüssel vorhanden sein. Ein Beispiel dieser Methode wird im folgenden Abschnitt gezeigt.

Im Beispiel in diesem Abschnitt wird eine Möglichkeit beschrieben, wie Geheimnisse übergeben werden, um sie auf einem separaten Computer zu speichern.

Weitere Informationen finden Sie unter den folgenden externen Verweisen:

- [File encryption on the command line](http://backreference.org/2014/08/15/file-encryption-on-the-command-line/)
- [mkfifo(1) - Linux-Manpage](https://linux.die.net/man/1/mkfifo)

Beispiel: Verschlüsseln und Exportieren

Im Folgenden finden Sie ein Beispiel zum Sichern der Datei beim Exportieren der Konfiguration.

`mkfifo -m 600 /tmp/secure1 && (gpg --symmetric --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt --cipher-algo AES256 --output encrypted.enc < /tmp/secure1 &) && tsm settings export -f /tmp/secure1 && rm /tmp/secure1`

Vorgangsdetails:

- Erstellen Sie eine Named Pipe, wobei der Zugriff entsprechend den Dateiberechtigungen für den aktuellen Benutzer auf Lesen und Schreiben begrenzt ist.
    
    `mkfifo -m 600 /tmp/secure1`
- Rufen Sie GPG auf, um die an die Named Pipe gesendeten Daten zu verschlüsseln, und schieben Sie sie in den Hintergrund in einen getrennten Prozess. Dadurch wird das Warten auf Daten blockiert. Dadurch ergibt sich eine Datei, die die verschlüsselten Daten enthält.
    
    `gpg --symmetric --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt --cipher-algo AES256 --output encrypted.enc < /tmp/secure1 &`
- Rufen Sie TSM auf, um die Konfiguration zu exportieren, und geben Sie die Named Pipe als das Dateiargument an.
    
    `tsm settings export -f /tmp/secure1`
- Löschen Sie die Named Pipe.
    
    `rm /tmp/secure1`

Die verschlüsselten Dateien befinden sich in der Datei "encrypted.enc".

**Beispiel: Entschlüsseln und Importieren**

Im Folgenden finden Sie ein Beispiel zum Entschlüsseln und Importieren der Konfiguration.

`mkfifo -m 600 /tmp/secret2 && (gpg --decrypt --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt encrypted.enc > /tmp/secret2 &) && tsm settings import -f /tmp/secret2 && rm /tmp/secret2`

Vorgangsdetails:

- Erstellen Sie eine Named Pipe, wobei der Zugriff entsprechend den Dateiberechtigungen für den aktuellen Benutzer auf Lesen und Schreiben begrenzt ist.
    
    `mkfifo -m 600 /tmp/secure2`
- Entschlüsseln Sie die Konfiguration, und senden Sie sie an die Named Pipe. Versetzen Sie diese in den Hintergrund in einen separaten Prozess. Dadurch wird das Warten, gelesen zu werden, blockiert.
    
    `gpg --decrypt --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt encrypted.enc > /tmp/secret2 &`
- Führen Sie den Befehl zum Importieren der TSM-Konfiguration aus, und melden Sie sich dabei bei Bedarf an.
    
    `tsm settings import -f /tmp/secret2`
- Löschen Sie die Named Pipe.
    
    `rm /tmp/secure1`

Die ausstehende Konfiguration enthält die importierte Konfiguration.

Führen Sie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply) aus, um die Änderungen durchzuführen. Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).

### Clusterknoten

Beim Hinzufügen eines neuen Knotens zu Ihrem Tableau Server-Cluster müssen Sie zunächst die Knotenkonfigurationsdatei ([tsm topology](https://help.tableau.com/current/server-linux/de-de/cli_topology_tsm.htm#topology-get-bootstrap-file)) konfigurieren. Die Knotenkonfigurationsdatei enthält eine Kopie der Master-Keystore-Datei, die zum Verschlüsseln der Konfigurationsgeheimnisse verwendet wird.

**Wichtig**: Beim Export sollte eine Konfigurationsdatei mit Geheimnissen unbedingt durch zusätzliche Maßnahmen geschützt werden.

Beim [Installieren und Konfigurieren von Tableau Server auf dem neuen Knoten](https://help.tableau.com/current/server-linux/de-de/install_additional_nodes.htm) müssen Sie die Knotenkonfigurationsdatei im Befehl `initialize-tsm` bereitstellen. Sie können eine ähnliche Technik zu der oben beschriebenen zum Entschlüsseln der Inhalte der zuvor verschlüsselten Datei verwenden und sie mittels einer Named Pipe an den Befehl `initialize-tsm` senden.

### Ereignisprotokollierung für den Geheimnisspeicher

Es werden die folgenden Ereignisse protokolliert, die mit der Speicherung von Geheimnissen in Zusammenhang stehen:

- Generierung neuer Verschlüsselungsschlüssel
- Rollup oder Änderung des Verschlüsselungsschlüssels
- Verschlüsselung eines neuen Werts in der Konfigurationsdatei

Weitere Informationen zu Protokolldateien und zu deren Speicherplatz finden Sie unter [Arbeiten mit Protokolldateien](https://help.tableau.com/current/server-linux/de-de/logs_working_with.htm).

## Verwalten von Geheimnissen

Bezüglich des Geheimnisspeichers ist die wichtigste Aufgabe eines Tableau Server-Administrators das regelmäßige Aktualisieren der Geheimnisse. In einigen Fällen (Problembehebung des Servers oder Audit) müssen Sie möglicherweise ein Kennwort abrufen.

Bei anderen Vorgängen (beispielsweise bei Versionsupgrades, Sicherungen und Wiederherstellungen oder beim Hinzufügen neuer Knoten zu einem Cluster) erledigt Tableau Server die Speicherung der Geheimnisse und die zugehörigen Prozesse wie zuvor erwähnt automatisch.

### Aktualisieren von Geheimnissen

Sie sollten Geheimnisse gemäß der Sicherheitsrichtlinie Ihres Unternehmens regelmäßig aktualisieren.

Zur Aktualisierung des Hauptschlüssels und der automatisch generierten Geheimnisse führen Sie [tsm security regenerate-internal-tokens](https://help.tableau.com/current/server-linux/de-de/cli_security_tsm.htm#regenerate-tokens) aus.

### Abrufen von Kennwörtern

In einigen Fällen müssen Sie für die Problembehebung oder andere Vorgänge möglicherweise ein Kennwort abrufen. Beispielsweise benötigen Sie u. U. die schreibgeschützten Postgres-Benutzeranmeldeinformationen, die von Tableau Server generiert und verschlüsselt werden. In diesen Fällen können Sie einen TSM-Befehl ausführen, mit dessen Hilfe das Kennwort für Sie abgerufen und entschlüsselt wird.

Öffnen Sie zum Abrufen eines Kennworts die Eingabeaufforderung, und stellen Sie den Befehl `tsm configuration get` für einen der in der folgenden Tabelle aufgeführten Parameter aus.

Geben Sie beispielsweise zum Abrufen eines Kennworts für den schreibgeschützten Postgres-Benutzer den folgenden Befehl ein:

`tsm configuration get -k pgsql.readonly_password`

Der Befehl gibt das Kennwort als Klartext zurück:

`$ tsm configuration get -k pgsql.readonly_password`

`password`

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>Configuration Parameter</th><th>Description</th></tr><tr><td>clustercontroller.zookeeper.password</td><td>Password for cluster controller to connect to zookeeper.</td></tr><tr><td>indexandsearchserver.client.password             
						

					</td><td>Password for logging into Index and Search Server. 

					</td></tr><tr><td>indexandsearchserver.ssl.admin.cert.bytes             
					</td><td>Admin certificate that is used for administrative access to the Index and Search Server. The admin certificate is used to generate the node certificate. 

					</td></tr><tr><td>indexandsearchserver.ssl.admin.key.file_bytes 
					</td><td>Certificate key for administrative access to the Index and Search Server. 

					</td></tr><tr><td>indexandsearchserver.ssl.node.cert.bytes </td><td>Certificate that is used for Index and Search Server node-to-node communication.

					</td></tr><tr><td>            
						indexandsearchserver.ssl.node.key.file_bytes             
					</td><td>Certificate key that is used for Index and Search Server node-to-node communication.</td></tr><tr><td>indexandsearchserver.ssl.root.cert.bytes             
					</td><td>Certificate that is used to sign the admin and node certificates . This certificate is used by TSM&nbsp;for health check and by NLP&nbsp;to connect to Index and Search Server. 

					</td></tr><tr><td>indexandsearchserver.ssl.root.key.file_bytes </td><td>Certificate key for root certificate.

					</td></tr><tr><td>filestore.zookeeper.password</td><td>Password for filestore to connect to zookeeper.</td></tr><tr><td>hyper.connection.init_password 

					</td><td>Password used to initialize the Hyper database for user <code>tableau_internal_user</code> and is then used for connecting to Hyper.

					</td></tr><tr><td>jdbc.password</td><td>Password for the rails Postgres user.</td></tr><tr><td>kms.persistent_store 

					</td><td>A collection of master encryption keys (MEKs) used by the Key Management System.

					</td></tr><tr><td>maestro.rserve.password             
						</td><td>Password for connecting to an external Rserve instance used by Tableau Prep Conductor for running flows that have nodes with R scripts. 

					</td></tr><tr><td>maestro.tabpy.password</td><td>Password for connecting to an external TabPy (Python server) instance used by Tableau Prep Conductor for running flows that have nodes with Python scripts. 

					</td></tr><tr><td>oauth.google.client_secret</td><td>Client secret of the Google Cloud Platform account. </td></tr><tr><td>oauth.quickbooks.consumer_secret</td><td>Consumer secret of the Intuit developer account. </td></tr><tr><td>oauth.salesforce.client_secret</td><td>Client secret of the Salesforce developer account. </td></tr><tr><td>pgsql.adminpassword</td><td><p>Kennwort für den tblwgadmin Postgres-Benutzer</p><p class="note"><b>Hinweis:</b> Obwohl der Konfigurationsparameter in den Konfigurationsdateien von Tableau (tabsvc.yml, workgroup.yml) verschlüsselt ist, wird dieses Kennwort als Klartext in Dateien gespeichert, die vom SAML verwendet werden.</p></td></tr><tr><td>pgsql.readonly_password</td><td>Password for the readonly Postgres user.</td></tr><tr><td>pgsql.remote_password</td><td>Password for the tableau Postgres user.</td></tr><tr><td>redis.password </td><td><p>Kennwort für Redis.</p><p class="note"><b>Hinweis:</b> Obwohl der Konfigurationsparameter in den Konfigurationsdateien von Tableau (tabsvc.yml, workgroup.yml) verschlüsselt ist, erfolgt die Konfiguration dennoch in Form von Klartext in der Datei "redis.conf", die von der Redis-Anwendung verwendet wird. Redis unterstützt keine verschlüsselten/gesicherten Kennwörter.</p></td></tr><tr><td>servercrashupload.proxy_server_password</td><td>Password for custom proxy server used to upload crash reports.</td></tr><tr><td>service.runas.password</td><td>Password of the Run As users. Stored temporarily.</td></tr><tr><td>ssl.cert.file_bytes             
					</td><td>The content of one of the three SSL certificate files uploaded by the administrator. The certificate files are required to enable secure external connections to Tableau Server. </td></tr><tr><td>ssl.chain.file_bytes 
					</td><td>The chain file(s) for the certificates uploaded by the administrator for external SSL.</td></tr><tr><td>ssl.key.file_bytes</td><td>Key file(s) for the certificates uploaded by the administrator for external SSL.</td></tr><tr><td>ssl.key.passphrase</td><td>Optional passphrase used to protect the external SSL key.</td></tr><tr><td>svcmonitor.notification.smtp.password</td><td>SMTP Server password supplied by the administrator through TabConfig.exe.</td></tr><tr><td>tabadminservice.password</td><td>Password for the service that allows server admins to download log files through the web interface.</td></tr><tr><td>vizportal.openid.client_secret</td><td>This is the password ("provider client secret") used for  OpenID Connect SSO.</td></tr><tr><td>
                        vizqlserver.external_proxy_password
                    </td><td>Password used to authenticate to an external proxy.</td></tr><tr><td>wgserver.domain.password</td><td>Password used to bind to Active Directory. </td></tr><tr><td>wgserver.saml.key.passphrase</td><td>Passphrase used to access the PKCS#8 SAML key file.</td></tr><tr><td>zookeeper.tsm.password</td><td>Password that TSM&nbsp;uses to connect to Zookeeper coordination service</td></tr></tbody></table>