---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7328320583c57591a968aad75b7a65b6c9d2a95eacb01289fe159bd92aa95f42
title: Hantera serverhemligheter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/security_secret_storage.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/security_secret_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 448451cd750355b6fe4a1e2a819f90764c4e982dce31955acd1311e241cfdf13
description: Understand and manage how Tableau Server stores secrets.
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera serverhemligheter

Tableau Server behöver lagra ett antal hemligheter som används för att utföra olika funktioner, t.ex. för att skydda intern kommunikation, för att kommunicera med andra program eller operativsystemet eller för att skydda kommunikationen med klienter. I den här kontexten kan _hemligheten_ vara ett lösenord, en token eller en annan sträng som används för att autentisera en entitet mot en annan.

Det finns två kategorier med hemligheter som krävs för att köra Tableau Server. Skillnaden mellan dem ligger i hur hemligheterna genereras.

- **Hemligheter genereras av administratörer.** Exempel på dessa hemligheter är inloggningsuppgifter och associerade hemligheter för ”Kör som”-användarkontot och SMTP-inloggningsuppgifterna som används av Tableau Server.
- **Hemligheter som genereras automatiskt av olika processer i systemet.** Till exempel krävs en hemlighet för att skydda kommunikationen mellan Cluster Controller- och ZooKeeper-processerna. Och ett antal olika lösenord krävs för varje tjänst och programmeringsanvändare som kommunicerar med Postgres.

De flesta hemligheter krypteras i vila. När en hemlighet behövs avkrypteras den i samband med körningen.

Det här avsnittet beskriver hur hemligheter fungerar och vad du behöver göra för att hantera lagringen av hemligheter i Tableau Server.

## Förstå hur lagringen av hemligheter fungerar

Under installationen genererar och lagrar Tableau Server en huvudnyckel i ett Java-nyckelarkiv. Huvudnyckeln används för att kryptera en konfigurationskrypteringsnyckel som används i hela systemet.

När en ny hemlighet skapas eller uppdateras krypteras hemligheten med konfigurationskrypteringsnyckeln. Det krypterade värdet lagras sedan med motsvarande konfigurationsparameter i en YAML-fil på servern. Parametrar som innehåller ett krypterat värde har formatet `ENC(<encrypted string>)`, där `<encrypted string>` är en Base64-kodad krypterad sträng.

När en hemlighet behövs vid körtillfället läses de krypterade värdena in i minnet och avkrypteras med konfigurationskrypteringsnyckeln.

Om det finns väntande ändringar och du anger hemligheter i samband med en konfigurationsändring krypteras hela transaktionen. När du har angett hemligheten och sparar den väntande ändringen skickas hemligheten till samordningstjänsten (via krypterad SSL). Samordningstjänsten krypterar hemligheten och lagrar den tills de väntande ändringarna tillämpas. När ändringarna tillämpas uppgraderas hemligheten (som fortfarande är krypterad) till den senaste konfigurationsversionen.

Tableau Server krypterar hemligheter med 256-bit AES i GCM-läge. Nycklarna som används för säker lagring skiljer sig från resursnycklarna som används för att kryptera inbäddade databasinloggningsuppgifter innan de lagras på lagringsplatsen.

### Vem kan komma åt huvudnyckeln?

I en standardinstallation replikeras Java-nyckelarkivet för Tableau Server till mappen `/tabsvc/keystores` för varje tjänst på noden under `/var/opt/tableau/tableau_server/data/tabsvc/config`.

Exempel:

`/var/opt/tableau/tableau_server/data/tabsvc/config/tabadminagent_<version_number>/tabsvc/keystores/tableauserver.jks`.

Om du använder en anpassad installationskatalog hittar du filerna för nyckelarkivet under

`<install directory>/tableau_server/data/tabsvc/config/<service name_#.version_number>/tabsvc/keystores`

Som standard har följande användare och grupper åtkomst till den här katalogen:

- rot
- tableau (användare)
- medlemmar i gruppen ”tableau”.

### Importera och exportera konfigurationsinformation

Med Tableau Services Manager kan du importera och exportera konfigurationsinformation med [export av tsm-inställningar](https://help.tableau.com/current/server-linux/sv-se/cli_settings_tsm.htm#TSMExport).

**Obs!** I den här versionen av Tableau Server går det inte att återställa konfigurationsinformation från en säkerhetskopia. I stället rekommenderar vi att du använder export- och importkommandona för att säkerhetskopiera och återställa konfigurationsinformation.

Konfigurationshemligheter krypteras när de lagras internt på en disk, men när konfigurationen exporteras till en fil skrivs hemligheterna till filen i klartext. Det är administratörens ansvar att skydda den här filen. Du kan välja mellan flera olika alternativ:

- Skriv filen till ett krypterat filsystem.
- Skriv filen till en katalog som endast specifika användare eller grupper med behörighet till filsystemet kan komma åt.
- Kryptera utdatafilen.

### Skydda hemligheter vid import- och exportåtgärder

Det här avsnittet beskriver hur du krypterar den resulterande säkerhetskopian med PGP. Med den här metoden skapar du en namngiven pipa som du använder som filargument och använder sedan detta som indata till gpg för att kryptera den. Fördelen är att hemligheterna aldrig skrivs till disken i klartext. gpg och en privat nyckel måste vara tillgängliga. Ett exempel på den här metoden finns i avsnittet nedan.

Exemplet i det här avsnittet beskriver ett sätt att hantera hemligheter genom att lagra dem på en separat dator.

Mer information finns i följande externa referenser.

- [Filkryptering på kommandoraden (på engelska)](http://backreference.org/2014/08/15/file-encryption-on-the-command-line/)
- [mkfifo(1) – manualsida för Linux (på engelska)](https://linux.die.net/man/1/mkfifo)

Exempel: kryptera och exportera

Följande exempel illustrerar hur du skyddar filen när du exporterar konfigurationen.

`mkfifo -m 600 /tmp/secure1 && (gpg --symmetric --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt --cipher-algo AES256 --output encrypted.enc < /tmp/secure1 &) && tsm settings export -f /tmp/secure1 && rm /tmp/secure1`

Så här ser processen ut:

- Skapa en namngiven pipa med begränsad läs- och skrivåtkomst för den aktuella användaren.
    
    `mkfifo -m 600 /tmp/secure1`
- Anropa gpg för att kryptera data som skickas till den namngivna pipan och kör processen separat i bakgrunden, så att den inte blockerar andra processer när den väntar på data. Resultatet är en fil med krypterade data.
    
    `gpg --symmetric --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt --cipher-algo AES256 --output encrypted.enc < /tmp/secure1 &`
- Anropa tsm för att exportera konfigurationen och ange den namngivna pipan som filargument.
    
    `tsm settings export -f /tmp/secure1`
- Ta bort den namngivna pipan.
    
    `rm /tmp/secure1`

Krypterade data finns i filen ”encrypted.enc”.

**Exempel: avkryptera och importera**

Följande exempel illustrerar hur du avkrypterar och importerar konfigurationen.

`mkfifo -m 600 /tmp/secret2 && (gpg --decrypt --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt encrypted.enc > /tmp/secret2 &) && tsm settings import -f /tmp/secret2 && rm /tmp/secret2`

Så här ser processen ut:

- Skapa en namngiven pipa med begränsad läs- och skrivåtkomst för den aktuella användaren.
    
    `mkfifo -m 600 /tmp/secure2`
- Avkryptera konfigurationen och skicka den till den namngivna pipan. Kör processen separat i bakgrunden så att den inte blockerar andra processer när den väntar på att bli läst.
    
    `gpg --decrypt --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt encrypted.enc > /tmp/secret2 &`
- Kör import-kommandot för tsm-konfigurationen och logga in om det behövs.
    
    `tsm settings import -f /tmp/secret2`
- Ta bort den namngivna pipan.
    
    `rm /tmp/secure1`

Den väntande konfigurationen innehåller den importerade konfigurationen.

Checka in ändringarna genom att köra [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply). Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

### Klusternoder

När du lägger till en ny nod i Tableau Server-klustret måste du först generera konfigurationsfilen för noden ([tsm topology](https://help.tableau.com/current/server-linux/sv-se/cli_topology_tsm.htm#topology-get-bootstrap-file)). Konfigurationsfilen för noden innehåller en kopia av den primära nyckelarkivfilen som används för att kryptera konfigurationshemligheterna.

**Viktigt:** Vi rekommenderar starkt att du vidtar ytterligare åtgärder för att skydda konfigurationsfilen för noden när du exporterar en konfigurationsfil med hemligheter.

När du [installerar och konfigurerar Tableau Server på den nya noden](https://help.tableau.com/current/server-linux/sv-se/install_additional_nodes.htm) måste du ange konfigurationsfilen för noden i kommandot `initialize-tsm`. Du kan använda en liknande metod som den ovan för att avkryptera innehållet i filen som tidigare krypterades och skicka den via en namngiven pipa till kommandot `initialize-tsm`.

### Händelseloggning för lagring av hemligheter

Följande händelser som rör lagringen av hemligheter loggas:

- Genereringen av nya krypteringsnycklar.
- Krypteringsnycklar förnyas eller ändras.
- Krypteringen av ett nytt värde i konfigurationsfilen.

Mer information om loggfiler och var de lagras finns i [Arbeta med loggfiler](https://help.tableau.com/current/server-linux/sv-se/logs_working_with.htm).

## Hantera hemligheter

Som Tableau Server-administratör är den viktigaste uppgiften när det gäller lagringen av hemligheter att regelbundet uppdatera hemligheterna. I vissa fall (felsökning eller granskning av servrar) kan du behöva hämta ett lösenord.

När det gäller andra åtgärder, som att uppgradera versioner, säkerhetskopiera och återställa eller lägga till nya noder i ett kluster, hanterar Tableau Server (som du sett ovan) lagringen av hemligheter och relaterade processer automatiskt.

### Uppdatera hemligheter

Du bör uppdatera hemligheter med jämna mellanrum, baserat på företagets säkerhetspolicy.

Du kan uppdatera huvudnyckeln och automatiskt genererade hemligheter genom att köra [tsm security regenerate-internal-tokens](https://help.tableau.com/current/server-linux/sv-se/cli_security_tsm.htm#regenerate-tokens).

### Hämta lösenord

I vissa fall kan du behöva hämta ett lösenord för felsökning eller för andra åtgärder. Du kan till exempel behöva readonly-inloggningsuppgifterna för Postgres som genereras och krypteras av Tableau Server. I dessa fall kan du köra ett tsm-kommando som hämtar och dekrypterar lösenordet åt dig.

Du kan hämta ett lösenord genom att öppna kommandotolken och köra ett `tsm configuration get`\-kommando för någon av parametrarna som anges i tabellen nedan.

Om du till exempel vill hämta ett lösenord för en readonly-användare i Postgres skriver du följande kommando:

`tsm configuration get -k pgsql.readonly_password`

Kommandot returnerar lösenordet i klartext:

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

					</td></tr><tr><td>oauth.google.client_secret</td><td>Client secret of the Google Cloud Platform account. </td></tr><tr><td>oauth.quickbooks.consumer_secret</td><td>Consumer secret of the Intuit developer account. </td></tr><tr><td>oauth.salesforce.client_secret</td><td>Client secret of the Salesforce developer account. </td></tr><tr><td>pgsql.adminpassword</td><td><p>Lösenord för tblwgadmin-användaren i Postgres.</p><p class="note"><b>Obs!</b> Även om konfigurationsparametern är krypterad i Tableaus konfigurationsfiler (tabsvc.yml och workgroup.yml) så lagras det här lösenordet i klartext i filer som används av SAML.</p></td></tr><tr><td>pgsql.readonly_password</td><td>Password for the readonly Postgres user.</td></tr><tr><td>pgsql.remote_password</td><td>Password for the tableau Postgres user.</td></tr><tr><td>redis.password </td><td><p>Lösenord för Redis.</p><p class="note"><b>Obs!</b> Även om konfigurationsparametern är krypterad i Tableaus konfigurationsfiler (tabsvc.yml och workgroup.yml) så lagras konfigurationen i klartext i redis.conf-filen som används av Redis-programmet. Redis stöder inte krypterade/skyddade lösenord.</p></td></tr><tr><td>servercrashupload.proxy_server_password</td><td>Password for custom proxy server used to upload crash reports.</td></tr><tr><td>service.runas.password</td><td>Password of the Run As users. Stored temporarily.</td></tr><tr><td>ssl.cert.file_bytes             
					</td><td>The content of one of the three SSL certificate files uploaded by the administrator. The certificate files are required to enable secure external connections to Tableau Server. </td></tr><tr><td>ssl.chain.file_bytes 
					</td><td>The chain file(s) for the certificates uploaded by the administrator for external SSL.</td></tr><tr><td>ssl.key.file_bytes</td><td>Key file(s) for the certificates uploaded by the administrator for external SSL.</td></tr><tr><td>ssl.key.passphrase</td><td>Optional passphrase used to protect the external SSL key.</td></tr><tr><td>svcmonitor.notification.smtp.password</td><td>SMTP Server password supplied by the administrator through TabConfig.exe.</td></tr><tr><td>tabadminservice.password</td><td>Password for the service that allows server admins to download log files through the web interface.</td></tr><tr><td>vizportal.openid.client_secret</td><td>This is the password ("provider client secret") used for  OpenID Connect SSO.</td></tr><tr><td>
                        vizqlserver.external_proxy_password
                    </td><td>Password used to authenticate to an external proxy.</td></tr><tr><td>wgserver.domain.password</td><td>Password used to bind to Active Directory. </td></tr><tr><td>wgserver.saml.key.passphrase</td><td>Passphrase used to access the PKCS#8 SAML key file.</td></tr><tr><td>zookeeper.tsm.password</td><td>Password that TSM&nbsp;uses to connect to Zookeeper coordination service</td></tr></tbody></table>