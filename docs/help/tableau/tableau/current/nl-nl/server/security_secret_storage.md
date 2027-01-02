---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd72eb6bdfeff17127849c99a6813dc1fa92a254f5f79c497eef50076eaee0f8
title: Servergeheimen beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/security_secret_storage.md
canonical_url: https://help.tableau.com/current/server/nl-nl/security_secret_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a9eb5bc761a54932d0ca3202cb10728ddea50b70a93451417c13c76562a4842
description: Understand and manage how Tableau Server stores secrets.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Servergeheimen beheren

Tableau Server moet een aantal geheimen opslaan die worden gebruikt om verschillende functies uit te voeren. Meestal gaat het hierbij om het beveiligen van interne communicatie, het communiceren met andere toepassingen of het besturingssysteem, of het mogelijk maken van beveiligde communicatie met clients. In deze context kan de term _geheim_ verwijzen naar een wachtwoord, een token of een andere tekenreeks die wordt gebruikt om de ene entiteit bij de andere te verifiëren.

Er zijn twee categorieën geheimen nodig om Tableau Server uit te voeren. De geheimen verschillen in de manier waarop ze worden gegenereerd:

- **Geheimen die door beheerders worden gegenereerd**. Hieronder vallen onder meer de referenties en bijbehorende geheimen voor het Uitvoeren als gebruiker-account en de SMTP-referenties die door Tableau Server worden gebruikt.
- **Geheimen die automatisch worden gegenereerd door verschillende processen in het systeem**. Er is bijvoorbeeld een geheim nodig om de communicatie tussen de Cluster Controller- en ZooKeeper-processen te beveiligen. Voor elke service en programmatische gebruiker die met Postgres communiceert, is een aantal verschillende wachtwoorden vereist.

De meeste geheimen worden versleuteld als ze niet worden gebruikt. Wanneer een geheim gebruikt moet worden, wordt het tijdens de uitvoering ontsleuteld.

In dit onderwerp wordt beschreven hoe geheimen worden opgeslagen en hoe u de opslag van geheimen in Tableau Server correct beheert.

## Begrijpen hoe de opslag van geheimen werkt

Tijdens de installatie genereert Tableau Server een primaire sleutel en slaat deze op in een Java-sleutelopslag. De primaire sleutel wordt gebruikt om een versleutelingssleutel voor configuratie te versleutelen die in het hele systeem wordt gebruikt.

Wanneer een nieuw geheim wordt gemaakt of bijgewerkt, wordt het geheim versleuteld met de versleutelingssleutel voor configuratie. De versleutelde waarde wordt vervolgens samen met de bijbehorende configuratieparameter opgeslagen in een YAML-bestand op de server. Parameters die een versleutelde waarde bevatten, gebruiken de opmaak: `ENC(<encrypted string>)`, waarbij `<encrypted string>` een met Base64 gecodeerde versleutelde tekenreeks is.

Wanneer tijdens de uitvoering een bepaald geheim moet worden gelezen, worden de versleutelde waarden in het geheugen gelezen en ontsleuteld met de versleutelingssleutel voor configuratie.

In het geval van in behandeling zijnde wijzigingen, waarbij geheimen worden ingevoerd tijdens een configuratiewijziging, wordt de gehele transactie versleuteld. Als u in dit scenario een geheim hebt ingevoerd en de in behandeling zijnde wijziging hebt opgeslagen, wordt het geheim naar de coördinatieservice verzonden (via versleutelde SSL). De coördinatieservice versleutelt het geheim en slaat het op totdat de in behandeling zijnde wijzigingen worden toegepast. Wanneer er wijzigingen worden doorgevoerd, wordt het geheim (nog steeds versleuteld) gepromoveerd naar de huidige configuratieversie.

Tableau Server versleutelt geheimen met 56-bits AES in de GCM-modus. De sleutels die voor veilige opslag worden gebruikt, verschillen van de assetsleutels die worden gebruikt om ingesloten databasereferenties te versleutelen voordat ze worden opgeslagen in de opslagplaats.

### Wie heeft toegang tot de primaire sleutel?

Bij een standaardinstallatie wordt de Java-sleutelopslag voor Tableau Server geïnstalleerd in de map `\ProgramData\Tableau\Tableau Server\data\tabsvc\crypto\keystores\`. Als u Tableau niet op een systeemstation hebt geïnstalleerd, is het pad `<install drive>:\Tableau\Tableau Server\data\tabsvc\crypto\keystores\`. Standaard hebben de volgende accounts toegang tot deze directory:

- Uitvoeren als gebruiker-account (indien geconfigureerd)
- Vooraf gedefinieerd lokaal NetworkService-account in Windows
- Vooraf gedefinieerd lokaal LocalSystem-account in Windows
- Leden van de groep Beheerders van de computer

### Configuratiegegevens importeren en exporteren

Tableau Services Manager beschikt nu over de mogelijkheid om configuratiegegevens te importeren en exporteren met behulp van [tsm settings export](https://help.tableau.com/current/server/nl-nl/cli_settings_tsm.htm#TSMExport).

**Opmerking**: Deze versie van Tableau Server biedt geen ondersteuning voor het herstellen van configuratiegegevens met behulp van een back-up. In plaats daarvan raden we aan de opdrachten voor het exporteren en importeren van de configuratie te gebruiken om een back-up te maken van de configuratiegegevens en deze te herstellen.

Hoewel configuratiegeheimen worden versleuteld wanneer ze intern op schijf worden opgeslagen, worden geheimen in platte tekst in het bestand geschreven als de configuratie naar een bestand wordt geëxporteerd. Het is aan de beheerder om maatregelen te nemen ter beveiliging van dit bestand. Er zijn verschillende opties beschikbaar:

- Schrijf het bestand naar een versleuteld bestandssysteem.
- Schrijf het bestand naar een directory waartoe op basis van de bestandssysteemmachtigingen alleen specifieke gebruikers of groepen toegang hebben.
- Versleutel het uitvoerbestand.

### Geheimen voor import- en exporttransacties beveiligen

Gebruik een toolset van derden, zoals OpenSSL, om de back-upuitvoer te versleutelen.

### Clusterknooppunten

Wanneer u een nieuw knooppunt aan uw Tableau Server-cluster toevoegt, dient u eerst het knooppuntconfiguratiebestand te genereren ([tsm-topologie](https://help.tableau.com/current/server/nl-nl/cli_topology_tsm.htm#topology-get-bootstrap-file)). Het knooppuntconfiguratiebestand bevat een kopie van het primaire sleutelopslagbestand dat wordt gebruikt voor het versleutelen van configuratiegeheimen.

**Belangrijk**: Wij raden u ten zeerste aan aanvullende maatregelen te nemen om het knooppuntconfiguratiebestand te beveiligen wanneer u een configuratiebestand met geheimen exporteert.

Bij [Tableau Server installeren en configureren op het nieuwe knooppunt](https://help.tableau.com/current/server/nl-nl/install_additional_nodes.htm) moet u het knooppuntconfiguratiebestand verstrekken aan de opdracht `initialize-tsm`.

### Registratie van gebeurtenissen inzake de opslag van geheimen

De volgende gebeurtenissen met betrekking tot de opslag van geheimen worden geregistreerd:

- Het genereren van nieuwe versleutelingssleutels
- Rollup of wijziging van versleutelingssleutel
- Versleuteling van een nieuwe waarde in het configuratiebestand

Zie [Werken met logboekbestanden](https://help.tableau.com/current/server/nl-nl/logs_working_with.htm) voor meer informatie over logbestanden en waar deze worden opgeslagen.

## Geheimen beheren

Als beheerder van Tableau Server is het periodiek bijwerken van geheimen uw belangrijkste taak met betrekking tot de opslag van geheimen. In sommige gevallen (bij het oplossen van problemen met de server of bij audits) moet u mogelijk een wachtwoord ophalen.

Voor andere bewerkingen, zoals het upgraden van versies, het maken en herstellen van back-ups of het toevoegen van nieuwe knooppunten aan een cluster, wordt de opslag van geheimen en gerelateerde processen automatisch beheerd door Tableau Server, zoals hierboven vermeld.

### Geheimen bijwerken

U dient geheimen regelmatig bij te werken, in overeenstemming met het beveiligingsbeleid van uw bedrijf.

Voer [tsm security regenerate-internal-tokens](https://help.tableau.com/current/server/nl-nl/cli_security_tsm.htm#regenerate-tokens) uit om de primaire sleutel en automatisch gegenereerde geheimen bij te werken.

### Wachtwoorden ophalen

Het kan zijn dat u een wachtwoord moet ophalen om problemen op te lossen of andere bewerkingen uit te voeren. U hebt bijvoorbeeld misschien de alleen-lezen Postgres-gebruikersreferenties nodig die door Tableau Server worden gegenereerd en versleuteld. Als dat het geval is, kunt u een tsm-opdracht uitvoeren die het wachtwoord voor u ophaalt en ontsleutelt.

Open de opdrachtprompt en voer een opdracht `tsm configuration get` uit voor een van de parameters die in de onderstaande tabel staan vermeld om een wachtwoord op te halen.

Typ bijvoorbeeld de volgende opdracht om een wachtwoord op te halen voor de alleen-lezen Postgres-gebruiker:

`tsm configuration get -k pgsql.readonly_password`

De opdracht retourneert het wachtwoord in platte tekst:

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

					</td></tr><tr><td>oauth.google.client_secret</td><td>Client secret of the Google Cloud Platform account. </td></tr><tr><td>oauth.quickbooks.consumer_secret</td><td>Consumer secret of the Intuit developer account. </td></tr><tr><td>oauth.salesforce.client_secret</td><td>Client secret of the Salesforce developer account. </td></tr><tr><td>pgsql.adminpassword</td><td><p>Wachtwoord voor de Postgres-gebruiker tblwgadmin.</p><p class="note"><b>Opmerking</b>: Hoewel de configuratieparameter is versleuteld in de configuratiebestanden van Tableau (tabsvc.yml, workgroup.yml), wordt dit wachtwoord in platte tekst opgeslagen in bestanden die door SAML worden gebruikt.</p></td></tr><tr><td>pgsql.readonly_password</td><td>Password for the readonly Postgres user.</td></tr><tr><td>pgsql.remote_password</td><td>Password for the tableau Postgres user.</td></tr><tr><td>redis.password </td><td><p>Wachtwoord voor Redis.</p><p class="note"><b>Opmerking</b>: Hoewel de configuratieparameter is versleuteld in de configuratiebestanden van Tableau (tabsvc.yml, workgroup.yml), staat de configuratie wel in platte tekst in het bestand redis.conf dat door de Redis-toepassing wordt gebruikt. Redis biedt geen ondersteuning voor versleutelde/beveiligde wachtwoorden.</p></td></tr><tr><td>servercrashupload.proxy_server_password</td><td>Password for custom proxy server used to upload crash reports.</td></tr><tr><td>service.runas.password</td><td>Password of the Run As users. Stored temporarily.</td></tr><tr><td>ssl.cert.file_bytes             
					</td><td>The content of one of the three SSL certificate files uploaded by the administrator. The certificate files are required to enable secure external connections to Tableau Server. </td></tr><tr><td>ssl.chain.file_bytes 
					</td><td>The chain file(s) for the certificates uploaded by the administrator for external SSL.</td></tr><tr><td>ssl.key.file_bytes</td><td>Key file(s) for the certificates uploaded by the administrator for external SSL.</td></tr><tr><td>ssl.key.passphrase</td><td>Optional passphrase used to protect the external SSL key.</td></tr><tr><td>svcmonitor.notification.smtp.password</td><td>SMTP Server password supplied by the administrator through TabConfig.exe.</td></tr><tr><td>tabadminservice.password</td><td>Password for the service that allows server admins to download log files through the web interface.</td></tr><tr><td>vizportal.openid.client_secret</td><td>This is the password ("provider client secret") used for  OpenID Connect SSO.</td></tr><tr><td>
                        vizqlserver.external_proxy_password
                    </td><td>Password used to authenticate to an external proxy.</td></tr><tr><td>wgserver.domain.password</td><td>Password used to bind to Active Directory. </td></tr><tr><td>wgserver.saml.key.passphrase</td><td>Passphrase used to access the PKCS#8 SAML key file.</td></tr><tr><td>zookeeper.tsm.password</td><td>Password that TSM&nbsp;uses to connect to Zookeeper coordination service</td></tr></tbody></table>