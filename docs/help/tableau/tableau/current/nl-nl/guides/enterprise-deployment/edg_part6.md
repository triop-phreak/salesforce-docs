---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e3bac17b5a1e0c0ab772d10ecda8653ad37fe074609c981e1840986e505715a
title: Deel 6 - Configuratie na de installatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/enterprise-deployment/edg_part6.md
canonical_url: https://help.tableau.com/current/guides/enterprise-deployment/nl-nl/edg_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c89884f0f584fd894051ea5e432294e3ae3a88a8d534aeae2ca68fea0d11f463
description: "Part 6: post-installation configuration of SSL/TLS from the load balancer to Tableau Server."
---
[Doorgaan naar hoofdinhoud](#main-content)

# Deel 6 - Configuratie na de installatie

**Opmerking:** Tableau werkt de Gids voor bedrijfsbrede implementatie niet langer bij. Hoewel we de hier beschreven referentiearchitectuur nog steeds aanbevelen als een geldig implementatiemodel voor Tableau Server in AWS, kunnen specifieke configuratieprocedures sinds de laatste update zijn gewijzigd. Vergelijk deze stappen altijd met de meest recente documentatie in de [Help van Tableau Server](https://help.tableau.com/current/server/nl-nl/get_started_server.htm) om de nauwkeurigheid te waarborgen.

## SSL/TLS configureren van loadbalancer tot Tableau Server

Sommige organisaties hebben een end-to-end-versleutelingskanaal nodig van de client naar de backendservice. De standaardreferentiearchitectuur zoals tot dusver beschreven, specificeert SSL van de client tot de loadbalancer die op de weblaag van uw organisatie wordt uitgevoerd.

In dit gedeelte wordt beschreven hoe u SSL/TLS configureert voor Tableau Server en de onafhankelijke gateway in de voorbeeld-AWS-referentiearchitectuur. Zie [Voorbeeld: SSL/TLS configureren in AWS-referentiearchitectuur](https://help.tableau.com/current/guides/enterprise-deployment/nl-nl/edg_part_app-apache.htm#Example:) voor een configuratievoorbeeld waarin wordt beschreven hoe u SSL/TLS configureert op Apache in de AWS-referentiearchitectuur.

Op dit moment wordt TLS niet ondersteund op de backend Tableau Server-processen die in het bereik 8000-9000 worden uitgevoerd. Om TLS in te schakelen, moet u de onafhankelijke gateway configureren met een relayverbinding met de Tableau Server.

In deze procedure wordt beschreven hoe u TLS inschakelt en configureert op de onafhankelijke gateway naar Tableau Server en op Tableau Server naar de onafhankelijke gateway. De procedure versleutelt het relayverkeer via HTTPS/443 en het housekeepingverkeer via HTTPS/21319.

De Linux-procedures in dit voorbeeld tonen opdrachten voor RHEL-achtige distributies. De hier gebruikte opdrachten zijn specifiek ontwikkeld met de Amazon Linux 2-distributie. Als u de Ubuntu-distributie gebruikt, moet u de opdrachten dienovereenkomstig bewerken.

De richtlijnen hier zijn aanbevelingen voor de specifieke AWS-voorbeeldreferentiearchitectuur in deze gids. Daarom zijn optionele configuraties niet inbegrepen. Zie _TLS configureren op onafhankelijke gateway_ ([Linux](https://help.tableau.com/current/server-linux/nl-nl/server_tsig_configure_tls.htm)) voor volledige referentiedocumentatie.

### Voordat u TLS configureert

Voer de TLS-configuraties buiten kantooruren uit. Voor de configuratie is minimaal één herstart van Tableau Server vereist. Als u een volledige implementatie van een referentiearchitectuur met vier knooppunten uitvoert, kan het even duren voordat Tableau Server opnieuw is opgestart.

- Controleer of clients via HTTP verbinding kunnen maken met Tableau Server. Het configureren van TLS met de onafhankelijke gateway is een proces dat uit meerdere stappen bestaat en waarbij mogelijk wat probleemoplossing nodig is. Daarom raden wij aan om te beginnen met een volledig operationele Tableau Server-implementatie voordat u TLS configureert.
- Verzamel TLS/SSL-certificaten, sleutels en gerelateerde assets. U hebt SSL-certificaten nodig voor de onafhankelijke gateways en voor Tableau Server. Om certificaatbeheer en -implementatie te vereenvoudigen en als best practice voor de beveiliging, raden we aan om certificaten te gebruiken die zijn gegenereerd door een grote, vertrouwde externe certificeringsinstantie (CA). U kunt er ook voor kiezen om zelfondertekende certificaten te genereren of certificaten van een PKI voor TLS te gebruiken.
    
    In de voorbeeldconfiguratie in dit onderwerp worden de volgende assetnamen ter illustratie gebruikt:
    
    - `tsig-ssl.crt`: het TLS/SSL-certificaat voor de onafhankelijke gateway.
    - `tsig-ssl.key`: de privésleutel voor `tsig-ssl.crt` op de onafhankelijke gateway.
    - `ts-ssl.crt`: het TLS/SSL-certificaat voor Tableau Server.
    - `ts-ssl.key`: de privésleutel voor `tsig-ssl.crt` op Tableau Server.
    - `tableau-server-CA.pem`: het basiscertificaat voor de CA die de certificaten voor de Tableau Server-computers genereert. Dit certificaat is doorgaans niet vereist als u certificaten van grote, vertrouwde derde partijen gebruikt.
    - `rootTSIG-CACert.pem`: het basiscertificaat voor de CA die de certificaten genereert voor de onafhankelijke gateway-computers. Dit certificaat is doorgaans niet vereist als u certificaten van grote, vertrouwde derde partijen gebruikt.
    - Er zijn nog andere certificaten en belangrijke bestandsassets vereist voor SAML. Deze worden gedetailleerd beschreven in Deel 5 van deze handleiding.
    - Hebt u voor uw implementatie van een certificaatketenbestand nodig? Raadpleeg dan het Knowledge Base-artikel [TLS configureren op onafhankelijke gateway bij gebruik van een certificaat met een certificaatketen](https://kb.tableau.com/articles/HowTo/configure-tls-on-independent-gateway-when-using-intermediate-certificate?lang=nl-nl).
- Controleer of u toegang hebt tot IdP. Als u een IdP gebruikt voor verificatie, moet u waarschijnlijk wijzigingen aanbrengen in de URL's van de ontvanger en de bestemming bij de IdP nadat u SSL/TLS hebt geconfigureerd.

### De onafhankelijke gateway-computers voor TLS configureren

De configuratie van TLS kan een foutgevoelig proces zijn. Omdat het veel tijd kan kosten om problemen in twee instanties van de onafhankelijke gateway op te lossen, raden we aan om TLS in te schakelen en te configureren op de EDG-implementatie met slechts één onafhankelijke gateway. Nadat u hebt gecontroleerd of TLS in de hele implementatie werkt, configureert u de tweede onafhankelijke gateway-computer.

#### Stap 1: distribueer certificaten en sleutels naar de onafhankelijke gateway-computer

U kunt de bestanden naar elke willekeurige map distribueren, zolang de tsig-httpd-gebruiker leesrechten voor de bestanden heeft. De paden naar deze bestanden worden in andere procedures vermeld. We zullen in dit hele onderwerp de voorbeeldpaden onder `/etc/ssl` gebruiken zoals ze hieronder weergegeven zijn.

1. Maak een map voor de privésleutel:
    
    sudo mkdir -p /etc/ssl/private
2. Kopieer de certificaat- en sleutelbestanden naar de `/etc/ssl`\-paden. Bijvoorbeeld:
    
    sudo cp tsig-ssl.crt /etc/ssl/certs/
    
    sudo cp tsig-ssl.key /etc/ssl/private/
3. (Optioneel) Als u een zelfondertekend certificaat of PKI-certificaat voor SSL/TLS op Tableau Server gebruikt, moet u het CA-rootcertificaatbestand ook naar de onafhankelijke gateway-computer kopiëren. Bijvoorbeeld:
    
    sudo cp tableau-server-CA.pem /etc/ssl/certs/

#### Stap 2: werk de omgevingsvariabelen voor TLS bij

U moet de poort- en protocolomgevingsvariabelen voor de configuratie van de onafhankelijke gateway bijwerken.

Wijzig deze waarden door het bestand `/etc/opt/tableau/tableau_tsig/environment.bash`, als volgt bij te werken:

TSIG\_HK\_PROTOCOL="https"
TSIG\_PORT="443"
TSIG\_PROTOCOL="https"

#### Stap 3: werk het stubconfiguratiebestand voor het HK-protocol bij

Bewerk handmatig het stubconfiguratiebestand (`/var/opt/tableau/tableau_tsig/config/httpd.conf.stub`) om TLS-gerelateerde Apache-httpd-richtlijnen in te stellen voor het housekeeping (HK)-protocol.

Het stubconfiguratiebestand bevat een blok met TLS-gerelateerde richtlijnen waar een opmerking met een `#TLS#`\-markering bij staat. Verwijder de markeringen uit de richtlijnen zoals in het onderstaande voorbeeld. Houd er rekening mee dat er in het voorbeeld gebruik wordt gemaakt van een root-CA-certificaat voor het SSL-certificaat dat wordt gebruikt op Tableau Server met de `SSLCACertificateFile`\-optie.

#TLS# SSLPassPhraseDialog exec:/path/to/file
<VirtualHost \*:${TSIG\_HK\_PORT}>
SSLEngine on
#TLS# SSLHonorCipherOrder on
#TLS# SSLCompression off
SSLCertificateFile /etc/ssl/certs/tsig-ssl.crt
SSLCertificateKeyFile /etc/ssl/private/tsig-ssl.key
SSLCACertificateFile /etc/ssl/certs/tableau-server-CA.pem
#TLS# SSLCARevocationFile /path/to/file
</VirtualHost>

Deze wijzigingen gaan verloren als u de onafhankelijke gateway opnieuw installeert. Wij raden aan om een reservekopie te maken.

#### Stap 4: kopieer het stubbestand en start de service opnieuw

1. Kopieer het bestand dat u in de laatste stap hebt bijgewerkt om httpd.conf bij te werken met de wijzigingen:
    
    cp /var/opt/tableau/tableau\_tsig/config/httpd.conf.stub /var/opt/tableau/tableau\_tsig/config/httpd.conf
2. Start de onafhankelijke gateway-service opnieuw:
    
    sudo su - tableau-tsig
    systemctl --user restart tsig-httpd
    exit

Nadat u de service opnieuw hebt opgestart, is de onafhankelijke gateway niet operationeel totdat u de volgende stappen op Tableau Server uitvoert. Nadat u de stappen op Tableau Server hebt voltooid, zal de onafhankelijke gateway de wijzigingen oppikken en online gaan.

### Tableau Server-knooppunt 1 voor TLS configureren

Voer deze stappen uit op knooppunt 1 van de Tableau Server-implementatie.

#### Stap 1: kopieer certificaten en sleutels en stop TSM

1. Controleer of u de externe SSL-certificaten en -sleutels van Tableau Server naar knooppunt 1 hebt gekopieerd.
2. Om de downtime tot een minimum te beperken, raden we u aan TSM te stoppen, de volgende stappen uit te voeren en TSM opnieuw te starten nadat de wijzigingen zijn toegepast:
    
    `tsm stop`

#### Stap 2: stel certificaatassets in en schakel de configuratie van de onafhankelijke gateway in

1. Geef de locatie van certificaat- en sleutelbestanden voor de onafhankelijke gateway op. Deze paden verwijzen naar de locatie op de onafhankelijke gateway-computers. Houd er rekening mee dat in dit voorbeeld wordt aangenomen dat hetzelfde certificaat en sleutelpaar worden gebruikt om HTTPS- en housekeeping-verkeer te beschermen:
    
    tsm configuration set -k gateway.tsig.ssl.cert.file\_name -v /etc/ssl/certs/tsig-ssl.crt --force-keys 
    tsm configuration set -k gateway.tsig.ssl.key.file\_name -v /etc/ssl/private/tsig-ssl.key --force-keys
2. Schakel TLS in voor HTTPS- en HK-protocollen voor de onafhankelijke gateway:
    
    tsm configuration set -k gateway.tsig.ssl.enabled -v true --force-keys
    tsm configuration set -k gateway.tsig.hk.ssl.enabled -v true --force-keys
3. (Optioneel) Als u een zelfondertekend certificaat of PKI-certificaat gebruikt voor SSL/TLS op de onafhankelijke gateway, moet u het CA-rootcertificaatbestand uploaden. Het CA-rootcertificaatbestand is het rootcertificaat dat werd gebruikt om de certificaten voor de onafhankelijke gateway-computers te genereren. Bijvoorbeeld:
    
    tsm security custom-cert add -c rootTSIG-CACert.pem
4. (Optioneel) Als u een zelfondertekend certificaat of PKI-certificaat voor SSL/TLS op Tableau Server gebruikt, moet u het CA-rootcertificaatbestand naar de onafhankelijke gateway-directory `/etc/ssl/certs` kopiëren. Het CA-rootcertificaatbestand is het rootcertificaat dat is gebruikt om de certificaten voor de Tableau Server-computers te genereren. Nadat u het certificaat naar de onafhankelijke gateway hebt gekopieerd, moet u de locatie van het certificaat op knooppunt 1 opgeven met de volgende tsm-opdracht. Bijvoorbeeld:
    
    tsm configuration set -k gateway.tsig.ssl.proxy.gateway\_relay\_cluster.cacertificatefile -v /etc/ssl/certs/tableau-server-CA.pem --force-keys
5. (Optioneel: alleen voor testdoeleinden) Als u zelfondertekende certificaten of PKI-certificaten tussen computers deelt en de onderwerpnamen op de certificaten daarom niet overeenkomen met de computernamen, moet u certificaatverificatie uitschakelen. 
    
    tsm configuration set -k gateway.tsig.ssl.proxy.verify -v optional\_no\_ca --force-keys

#### Stap 3: schakel 'externe SSL' in voor Tableau Server en pas de wijzigingen toe

1. Schakel 'Externe SSL' op Tableau Server in en configureer dit:
    
    tsm security external-ssl enable --cert-file ts-ssl.crt --key-file ts-ssl.key
2. Pas de wijzigingen toe.
    
    tsm pending-changes apply

#### Stap 4: werk het JSON-configuratiebestand van de gateway bij en start tsm

1. Werk het configuratiebestand van de onafhankelijke gateway bij (bijvoorbeeld `tsig.json`) aan de Tableau Server-zijde om het `https`\-protocol voor de onafhankelijke gateway-objecten op te geven:
    
    "protocol" : "https",
2. Verwijder (of maak een opmerking) over de verbindingsgegevens voor de tweede instantie van de onafhankelijke gateway. Controleer de JSON in een externe editor voordat u deze opslaat.
    
    Nadat u TLS voor de ene instantie van de onafhankelijke gateway hebt geconfigureerd en gevalideerd, werkt u dit JSON-bestand bij met de verbindingsgegevens voor de tweede instantie van de onafhankelijke gateway.
3. Voer de volgende opdracht uit om de configuratie van de onafhankelijke gateway bij te werken:
    
    tsm topology external-services gateway update -c tsig.json
4. Start TSM.
    
    tsm start
5. Terwijl TSM start, meldt u zich aan bij de onafhankelijke gateway-instantie en start u de `tsig-httpd`\-service opnieuw op:
    
    sudo su - tableau-tsig
    
    systemctl --user restart tsig-httpd
    
    exit

### IdP-verificatiemodule-URL's bijwerken naar HTTPS

Als u een externe identiteitsprovider voor Tableau hebt geconfigureerd, moet u waarschijnlijk de retour-URL's bijwerken in het IdP-beheerdashboard.

Als u bijvoorbeeld een Okta-toepassing voor voorafgaande verificatie gebruikt, moet u de toepassing zodanig bijwerken dat deze het HTTPS-protocol gebruikt voor de ontvangers-URL en de bestemmings-URL.

### AWS-Load Balancer voor HTTPS configureren

Als u implementeert met AWS Load Balancer zoals uiteengezet in deze handleiding, configureert u de AWS Load Balancer opnieuw om HTTPS-verkeer te verzenden naar de computers waarop de onafhankelijke gateway wordt uitgevoerd:

1. Bestaande HTTP-doelgroep verwijderen:
    
    Ga naar Target Groups (Doelgroepen) en selecteer de HTTP-doelgroep die is geconfigureerd voor de Load Balancer. Klik op Acties en vervolgens op Verwijderen.
2. Maak een HTTPS-doelgroep:
    
    Target groups \> Create target group (Doelgroepen) > Doelgroep maken)
    
    - Selecteer Instances (Instanties).
    - Voer een doelgroepnaam in, bijvoorbeeld `TG-internal-HTTPS`.
    - Selecteer uw VPC.
    - Protocol: HTTPS 443
    - Voeg de te lezen codelijst toe via Health checks (Statuscontroles) > Advanced health checks settings (Geavanceerde instellingen voor statuscontroles) > Success codes (Succescodes): `200,303`.
    - Klik op Create (Maken).
3. Selecteer de doelgroep die u zojuist hebt gemaakt en klik vervolgens op het tabblad Targets (Doelen): 
    
    - Klik op Edit (Bewerken).
    - Selecteer de EC2-instantie waarop de door u geconfigureerde onafhankelijke gateway van Tableau Server wordt uitgevoerd en klik dan op Toevoegen aan geregistreerd.
    - Klik op Opslaan.
4. Nadat u de doelgroep hebt aangemaakt, moet u 'stickiness' (sessieaffiniteit) inschakelen:
    
    - Open de AWS-pagina voor de doelgroep (EC2\> Load Balancing (Taakverdeling) > Target Groups (Doelgroepen)) en selecteer de doelgroepinstantie die u zojuist hebt ingesteld. Selecteer in het menu Action (Actie) de optie Edit attributes (Attributen bewerken).
    - Selecteer op de pagina Edit attributes (Attributen bewerken) de optie Stickiness (sessieaffiniteit), geef een duur van `1 day` (1 dag) op en klik vervolgens op Save changes (Wijzigingen opslaan).
5. Werk de listenerregels bij op de loadbalancer. Selecteer de loadbalancer die u voor deze implementatie hebt geconfigureerd en klik vervolgens op het tabblad Listeners.
    
    - Klik voor HTTP:80 op View/edit rules (Regels weergeven/bewerken). Klik op de resulterende pagina Rules (Regels) op het bewerkingspictogram (eenmaal bovenaan de pagina en vervolgens nogmaals naast de regel) om de regel te bewerken. Verwijder de bestaande THEN-regel en vervang deze door te klikken op Actie toevoegen > Redirect to... (Omleiden naar...). Geef in de resulterende THEN-configuratie `HTTPS` en poort `443` op en laat de overige opties op de standaardinstellingen staan. Sla de instelling op en klik vervolgens op Update (Bijwerken).
    - Klik voor HTTPS:443 op View/edit rules (Regels weergeven/bewerken). Klik op de resulterende pagina Rules (Regels) op het bewerkingspictogram (eenmaal bovenaan de pagina en vervolgens nogmaals naast de regel) om de regel te bewerken. Verwijder de bestaande THEN-regel en vervang deze door te klikken op Actie toevoegen > Doorsturen naar.... Geef de Doelgroep op voor de HTTPS-groep die u zojuist hebt gemaakt. Schakel Stickiness in onder Group-level stickiness (Sessieaffiniteit op groepsniveau) en stel de duur in op 1 dag. Sla de instelling op en klik vervolgens op Update (Bijwerken).
6. Werk de inactiviteitstime-out voor de loadbalancer bij naar 400 seconden. Selecteer de Load Balancer die u voor deze implementatie hebt geconfigureerd en klik vervolgens op Acties > Kenmerken bewerken. Stel Time-out bij inactiviteit in op `400` seconden, en klik dan op Opslaan.

## TLS valideren

Om de TLS-functionaliteit te valideren, meldt u zich aan bij Tableau Server met de openbare URL (bijvoorbeeld https://tableau.example.com) met het Tableau-beheerdersaccount dat u aan het begin van deze procedure hebt gemaakt.

Start TSM niet of krijgt u andere foutmeldingen? Raadpleeg dan [Problemen met de onafhankelijke gateway van Tableau Server oplossen](https://help.tableau.com/current/guides/enterprise-deployment/nl-nl/edg_part7.htm#Troubles).

## Tweede instantie van de onafhankelijke gateway voor SSL configureren

Nadat u de eerste instantie van de onafhankelijke gateway succesvol hebt geconfigureerd, implementeert u de tweede instantie.

Voor het proces voor de implementatie van de tweede onafhankelijke gateway moet u de volgende stappen doorlopen:

1. Op de geconfigureerde (eerste) instantie van de onafhankelijke gateway: kopieer de volgende bestanden naar de overeenkomstige locaties op de tweede instantie van de onafhankelijke gateway:
    
    - `/etc/ssl/certs/tsig-ssl.crt`
    - `/etc/ssl/private/tsig-ssl.key` (U moet de `private`\-directory op de tweede instantie aanmaken).
    - `/var/opt/tableau/tableau_tsig/config/httpd.conf.stub`
    - `/etc/opt/tableau/tableau_tsig/environment.bash`
2. Op knooppunt 1 van de Tableau Server-implementatie: werk het verbindingsbestand (`tsig.json`) bij met de verbindingsgegevens van de tweede onafhankelijke gateway.
    
    Zie hier een voorbeeld van een verbindingsbestand (`tsig.json`):
    
    {
    "independentGateways": \[
     {
       "id": "ip-10-0-1-169.ec2.internal",
       "host": "ip-10-0-1-169.ec2.internal",
       "port": "21319",
       "protocol" : "https",
       "authsecret": "13660-27118-29070-25482-9518-22453"
     },
     {
       "id": "ip-10-0-2-230.ec2.internal",
       "host": "ip-10-0-2-230.ec2.internal",
       "port": "21319",
       "protocol" : "https",
       "authsecret": "9055-27834-16487-27455-30409-7292"
     }\]
     }
3. Op knooppunt 1 van de Tableau Server-implementatie: voer de volgende opdrachten uit om de configuratie bij te werken:
    
    tsm stop
    
    tsm topology external-services gateway update -c tsig.json
    
    tsm start
4. Op beide instanties van de onafhankelijke gateway: terwijl Tableau Server wordt gestart, start u het `tsig-httpd`\-proces op beide instanties van de onafhankelijke gateway:
    
    sudo su - tableau-tsig
    
    systemctl --user restart tsig-httpd
    
    exit
5. In AWS EC2>Target groups (Doelgroepen): werk de doelgroep bij met de EC2-instantie waarop de tweede onafhankelijke gateway-instantie wordt uitgevoerd.
    
    Selecteer de doelgroep die u zojuist hebt gemaakt en klik vervolgens op het tabblad Targets (Doelen): 
    
    - Klik op Bewerken.
    - Selecteer de EC2-instantie van de tweede onafhankelijke gateway-computer en klik vervolgens op Toevoegen aan geregistreerd. Klik op Opslaan.

## SSL configureren voor Postgres

U kunt optioneel SSL (TLS) configureren voor de Postgres-verbinding voor de externe opslagplaatsverbinding op Tableau Server.

Om certificaatbeheer en -implementatie te vereenvoudigen en als best practice voor de beveiliging, raden we aan om certificaten te gebruiken die zijn gegenereerd door een grote, vertrouwde externe certificeringsinstantie (CA). U kunt er ook voor kiezen om zelfondertekende certificaten te genereren of certificaten van een PKI voor TLS te gebruiken.

In deze procedure wordt beschreven hoe u OpenSSL kunt gebruiken om een zelfondertekend certificaat te genereren op de Postgres-host op een RHEL-achtige Linux-distributie in de voorbeeld-AWS-referentiearchitectuur.

Nadat u het SSL-certificaat hebt gegenereerd en ondertekend, moet u het CA-certificaat kopiëren naar de Tableau-host.

**Op de host waarop Postgress draait:**

1. Genereer een root-certificeringsverificatiesleutel ofwel CA-sleutel (certificate authority):
    
    openssl genrsa -out pgsql-rootCAKey.pem 2048
2. Maak het root-CA-certificaat:
    
    openssl req -x509 -sha256 -new -nodes -key pgsql-rootCAKey.pem -days 3650 -out pgsql-rootCACert.pem
    
    U wordt gevraagd waarden in te voeren voor de certificaatvelden. Bijvoorbeeld:
    
    Country Name (2 letter code) \[XX\]:US
    State or Province Name (full name) \[\]:Washington
    Locality Name (eg, city) \[Default City\]:Seattle
    Organization Name (eg, company) \[Default Company Ltd\]:Tableau
    Organizational Unit Name (eg, section) \[\]:Operations
    Common Name (eg, Postgres server's hostname) \[\]:ip-10-0-1-189.us-west-1.compute.internal
    Email Address \[\]:example@tableau.com
3. Maak het certificaat en de bijbehorende sleutel (`server.csr` en `server.key` in het onderstaande voorbeeld) voor de Postgres-computer. De onderwerpnaam voor het certificaat moet overeenkomen met de EC2-privé-DNS-naam van de Postgres-host. De onderwerpnaam wordt ingesteld met de optie `-subj` in de notatie `"/CN=<private DNS name>"`, bijvoorbeeld:
    
    openssl req -new -nodes -text -out server.csr -keyout server.key -subj "/CN=ip-10-0-1-189.us-west-1.compute.internal"
4. Onderteken het nieuwe certificaat met het CA-certificaat dat u in stap 2 hebt gemaakt. De volgende opdracht geeft het certificaat ook weer in de `crt`\-notatie:
    
    openssl x509 -req -in server.csr -days 3650 -CA pgsql-rootCACert.pem -CAkey pgsql-rootCAKey.pem -CAcreateserial -out server.crt
5. Kopieer de crt- en key-bestanden naar het Postgres `/var/lib/pgsql/13/data/`\-pad:
    
    sudo cp server.crt /var/lib/pgsql/13/data/
    
    sudo cp server.key /var/lib/pgsql/13/data/
6. Schakel over op rootgebruiker:
    
    sudo su
7. Stel machtigingen in voor de cer- en key-bestanden. Voer de volgende opdrachten uit:
    
    cd /var/lib/pgsql/13/data
    chown postgres.postgres server.crt
    chown postgres.postgres server.key
    chmod 0600 server.crt
    chmod 0600 server.key
8. Werk het configuratiebestand pg\_haba bij, `/var/lib/pgsql/13/data/pg_hba.conf` om md5-vertrouwen op te geven:
    
    Wijzig de bestaande verbindingsverklaringen van
    
    `host all all 10.0.30.0/24 password` en
    
    `host all all 10.0.31.0/24 password`
    
    naar
    
    `host all all 10.0.30.0/24 md5` en
    
    `host all all 10.0.31.0/24 md5`.
9. Werk het PostgreSQL-bestand bij, `/var/lib/pgsql/13/data/postgresql.conf`, door deze regel toe te voegen:
    
    ssl = on
10. Verlaat de root-gebruikermodus:
    
    exit
11. Start Postgres opnieuw:
    
    sudo systemctl restart postgresql-13

### Optioneel: schakel certificaatvertrouwensvalidatie in op Tableau Server voor Postgres SSL

Als u de installatieprocedure in [Deel 4 – Tableau Server installeren en configureren](https://help.tableau.com/current/guides/enterprise-deployment/nl-nl/edg_part4.htm) hebt gevolgd, wordt Tableau Server geconfigureerd met optionele SSL voor de Postgres-verbinding. Dit betekent dat de configuratie van SSL op Postgres (zoals hierboven beschreven) resulteert in een gecodeerde verbinding.

Als u certificaatvertrouwensvalidatie voor de verbinding wilt vereisen, moet u de volgende opdracht uitvoeren op Tableau Server om de Postgres-hostverbinding opnieuw te configureren:

tsm topology external-services repository replace-host -f <filename>.json -c CACert.pem

Waarbij `<filename>.json` het verbindingsbestand is dat beschreven wordt in [Externe Postgres configureren](https://help.tableau.com/current/guides/enterprise-deployment/nl-nl/edg_part4.htm#Configur3) en `CACert.pem` het CA-certificaatbestand voor het SSL/TLS-certificaat dat door Postgres wordt gebruikt.

Optioneel: SSL-connectiviteit verifiëren

Om de SSL-connectiviteit te verifiëren, moet u het volgende doen:

- Installeer de Postgres-client op Tableau Server-knooppunt 1.
- Kopieer het rootcertificaat dat u in de vorige procedure hebt gemaakt naar de Tableau-host.
- Maak verbinding met de Postgres-server vanaf knooppunt 1

### Postgres-client op knooppunt 1 installeren

Dit is een voorbeeld van hoe u Postgres versie 13.4 installeert. Installeer dezelfde versie als die u voor de externe opslagplaats gebruikt.

1. Maak en bewerk op knooppunt 1 het bestand pgdg.repo in het pad`/etc/yum.repos.d`. Vul het bestand met de volgende configuratiegegevens.  
    
    \[pgdg13\]
    name=PostgreSQL 13 for RHEL/CentOS 7 - x86\_64
    baseurl=https://download.postgresql.org/pub/repos/yum/13/redhat/rhel-7-x86\_64
    enabled=1
    gpgcheck=0
2. Installeer de Postgres-client:
    
    sudo yum install postgresql13-13.4-1PGDG.rhel7.x86\_64

### Rootcertificaat naar knooppunt 1 kopiëren

Kopieer het CA-certificaat (`pgsql-rootCACert.pem`) naar de Tableau-host:

scp ec2-user@<private-DNS-name-of-Postgress-host>:/home/ec2-user/pgsql-rootCACert.pem /home/ec2-user

### Verbinding maken met Postgres-host via SSL vanaf knooppunt 1

Voer de volgende opdracht uit vanaf knooppunt 1 en geef daarbij het IP-adres van de Postgres-serverhost en het root-CA-certificaat op:

psql "postgresql://postgres@<IP-address>:5432/postgres?sslmode=verify-ca&sslrootcert=pgsql-rootCACert.pem"

Bijvoorbeeld:

 psql "postgresql://postgres@10.0.1.189:5432/postgres?sslmode=verify-ca&sslrootcert=pgsql-rootCACert.pem"

Postgres vraagt u om het wachtwoord. Als het gelukt is om u aan te melden, zal de shell het volgende retourneren:

psql (13.4)
SSL connection (protocol: TLSv1.2, cipher: ECDHE-RSA-AES256-GCM-SHA384, bits: 256, compression: off)
Type "help" for help.
postgres=#

## SMTP- en gebeurtenismeldingen configureren

Tableau Server stuurt e-mailmeldingen naar beheerders en gebruikers. Om dit mogelijk te maken, moet u Tableau Server configureren om e-mail naar uw e-mailserver te sturen. U moet ook de gebeurtenistypen, drempelwaarden en abonnementsgegevens opgeven die u wilt verzenden.

Voor de initiële configuratie van SMTP en meldingen raden we u aan de onderstaande configuratiebestandsjabloon te gebruiken om een JSON-bestand te maken. U kunt ook een willekeurige configuratiesleutel instellen die hieronder wordt vermeld met de syntaxis die wordt beschreven in _tsm configuration set_ ([Linux](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration_tsm.htm#TSMSet)).

Voer deze procedure uit op knooppunt 1 in uw Tableau Server-implementatie:

1. Kopieer de volgende JSON-sjabloon naar een bestand. Pas het bestand aan met uw SMTP-configuratieopties en de abonnements- en waarschuwingsmeldingen voor uw organisatie.
    
    - Zie _Referentie configuratie SMTP CLI_ ([Linux](https://help.tableau.com/current/server-linux/nl-nl/config_smtp.htm#config_reference)) voor een lijst en beschrijving van alle SMTP-opties.
    - Zie het CLI-gedeelte van _Server-gebeurtenismelding configureren_ ([Linux](https://help.tableau.com/current/server-linux/nl-nl/email.htm)) voor een lijst en beschrijving van alle opties voor meldingsgebeurtenissen.
    
    {
    "configKeys": {
    	"svcmonitor.notification.smtp.server": "_SMTP server host name_",
    	"svcmonitor.notification.smtp.send\_account": "_SMTP user name_",
    	"svcmonitor.notification.smtp.port": 443,
    	"svcmonitor.notification.smtp.password": "_SMTP user account password_",
    	"svcmonitor.notification.smtp.ssl\_enabled": true,
    	"svcmonitor.notification.smtp.from\_address": "_From email address_",
    	"svcmonitor.notification.smtp.target\_addresses": "_To email address1,address2_",
    	"svcmonitor.notification.smtp.canonical\_url": "_Tableau Server URL_",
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
2. Voer `tsm settings import -f file.json` uit om het JSON-bestand door te geven aan Tableau Services Manager.
3. Voer de opdracht `tsm pending-changes apply` uit om de wijzigingen toe te passen.
4. Voer de opdracht `tsm email test-smtp-connection` uit om de verbindingsconfiguratie te bekijken en te verifiëren.

## PostgreSQL-stuurprogramma installeren

Om beheerdersweergaven op Tableau Server te bekijken, moet de PostgreSQL-driver op knooppunt 1 van de Tableau Server-implementatie zijn geïnstalleerd.

1. Ga naar de pagina [Tableau-stuurprogramma downloaden](https://www.tableau.com/nl-nl/support/drivers) en kopieer de URL voor het PostgreSQL-jarbestand.
2. Voer de volgende procedure uit op elk knooppunt van de Tableau-implementatie:

- Maak het volgende bestandspad:
    
    `sudo mkdir -p /opt/tableau/tableau_driver/jdbc`
- Download de nieuwste versie van het PostgreSQL-jarbestand via het nieuwe pad. Bijvoorbeeld:
    
    `sudo wget https://downloads.tableau.com/drivers/linux/postgresql/postgresql-42.2.22.jar`

4. Start Tableau Server opnieuw op het initiële knooppunt:
    
    `tsm restart`

## Sterk wachtwoordbeleid configureren

Als u Tableau Server niet implementeert met een IdP-verificatieoplossing, raden wij u aan het standaardwachtwoordbeleid van Tableau aan te scherpen.

Als u Tableau Server implementeert met een IdP, moet u het wachtwoordbeleid beheren met de IdP.

De volgende procedure bevat JSON-configuratie voor het instellen van wachtwoordbeleid op Tableau Server. Zie _Lokale verificatie_ ([Linux](https://help.tableau.com/current/server-linux/nl-nl/local_auth.htm)) voor meer informatie over de onderstaande opties.

1. Kopieer de volgende JSON-sjabloon naar een bestand. Vul de codewaarden in met de configuratie van uw wachtwoordbeleid.
    
    {
     "configKeys": {
    	"wgserver.localauth.policies.mustcontainletters.enabled": true,
    	"wgserver.localauth.policies.mustcontainuppercase.enabled": true,
    	"wgserver.localauth.policies.mustcontainnumbers.enabled": true,
    	"wgserver.localauth.policies.mustcontainsymbols.enabled": true,
    	"wgserver.localauth.policies.minimumpasswordlength.enabled": true,
    	"wgserver.localauth.policies.minimumpasswordlength.value": 12,
    	"wgserver.localauth.policies.maximumpasswordlength.enabled": false,
    	"wgserver.localauth.policies.maximumpasswordlength.value": 255,
    	"wgserver.localauth.passwordexpiration.enabled": true,
    	"wgserver.localauth.passwordexpiration.days": 90,
    	"wgserver.localauth.ratelimiting.maxbackoff.minutes": 60,
    	"wgserver.localauth.ratelimiting.maxattempts.enabled": false,
    	"wgserver.localauth.ratelimiting.maxattempts.value": 5,
    	"vizportal.password\_reset": true	
     }
    }
2. Voer `tsm settings import -f file.json` uit om het JSON-bestand door te geven aan Tableau Services Manager om Tableau Server te configureren.
3. Voer de opdracht `tsm pending-changes apply` uit om de wijzigingen toe te passen.