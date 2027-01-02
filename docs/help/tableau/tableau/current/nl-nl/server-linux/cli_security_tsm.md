---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fac7b0865c4f1cf300d6ea717e4dd374767083cb098cb023a87d0b833b51956
title: tsm security
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_security_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_security_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16704efdafca01142b7efd9f752dd377df8d757a54f6ad4e775e37b856d2ac6b
description: Reference for tsm security commands to configure external gateway SSL and repository (Postgres) SSL.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm security

Gebruik de `tsm security`\-opdrachten om Tableau Server\-ondersteuning te configureren voor externe SSL (gateway) of opslagplaats-SSL (Postgres).De SSL-configuratie van de opslagplaats omvat de optie om SSL in te schakelen via directe verbindingen van Tableau-clients (waaronder Tableau Desktop, Tableau Mobile en webbrowsers) naar de opslagplaats.

- [tsm security authorize-credential-migration](#authorize-credential-migration)
- [tsm security cancel-credential-migrations](#cancel-credential-migrations)

- tsm security coordination-service-internal-cert
    - [tsm security coordination-service-internal-cert set](#coordination-service-internal-cert-set)
    - [tsm security coordination-service-internal-cert reset](#coordination-service-internal-cert-reset)
    - [tsm security coordination-service-internal-cert list](#coordination-service-internal-cert-list)
- tsm security custom-cert
    - [tsm security custom-cert add](#custom-cert-add)
    - [tsm security custom-cert delete](#custom-cert-delete)
    - [tsm security custom-cert list](#custom-cert-list)

- tsm security custom-indexandsearch-ssl
    - [tsm security custom-indexandsearch-ssl add](#custom-indexsearch-add)
    - [tsm security custom-indexandsearch-ssl list](#custom-indexsearch-list)

- tsm security custom-tsm-ssl
    - [tsm security custom-tsm-ssl disable](#custom-tsm-ssl-disable)
    - [tsm security custom-tsm-ssl enable](#custom-tsm-ssl-enable)
    - [tsm security custom-tsm-ssl list](#custom-tsm-ssl-list)

- tsm security external-ssl
    - [tsm security external-ssl disable](#external-ssl-disable)
    - [tsm security external-ssl enable](#external-ssl-enable)
    - [tsm security external-ssl list](#external-ssl-list)
- tsm security internal-cert
    - [tsm security internal-cert list](#internal-cert-list)
    - [tsm security internal-cert reset](#internal-cert-reset)
    - [tsm security internal-cert reset-all](#internal-cert-reset-all)
    - [tsm security internal-cert set](#internal-cert-set)
    - [tsm security internal-cert set-all](#internal-cert-set-all)
- tsm security kms
    - [tsm security kms set-mode aws](#kms-set-aws)
    - [tsm security kms set-mode azure](#kms-set-azure)
    - [tsm security kms set-mode local](#kms-set-local)
    - [tsm security kms status](#kms-status)
- tsm security maestro-rserve-ssl
    - [tsm security maestro-rserve-ssl disable](#maestro-rserve-ssl-disable)
    - [tsm security maestro-rserve-ssl enable](#maestro-rserve-ssl-enable)
- tsm security maestro-tabpy-ssl
    - [tsm security maestro-tabpy-ssl disable](#maestro-tabpy-ssl-disable)
    - [tsm security maestro-tabpy-ssl enable](#maestro-tabpy-ssl-enable)
- [tsm security regenerate-internal-tokens](#regenerate-tokens)
- tsm security repository-ssl
    - [tsm security repository-ssl disable](#postgres-ssl-disable)
    - [tsm security repository-ssl enable](#postres-ssl-enable)
    - [tsm security repository-ssl get-certificate-file](#postgres-ssl-cert)
    - [tsm security repository-ssl list](#postgres-ssl-list)
- [tsm security rotate-coordination-service-secrets](#tsm_security_rotate-coordination-service-secrets)
- Vanaf versie 2020.2 gebruikt u de Tableau Server-beheerderpagina's om de analyse-uitbreidingen Rserve en TabPy te configureren.Zie [Verbindingen met analyse-uitbreidingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_r_tabpy.htm).

## Vereisten

Voordat u SSL configureert, moet u certificaten aanschaffen en deze vervolgens kopiëren naar de computer waarop het Tableau Server gateway-proces.Er zijn aanvullende voorbereidingen vereist voor het mogelijk maken van directe verbindingen vanaf clients.Zie de volgende artikelen voor meer informatie:

[SSL configureren voor extern HTTP-verkeer naar en vanaf Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/ssl_config.htm)

[SSL configureren voor interne Postgres-communicatie](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_postgres.htm)

 Zie [Wederkerige SSL-verificatie configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm) en [tsm authentication mutual-ssl commands](https://help.tableau.com/current/server-linux/nl-nl/cli_authentication_tsm.htm#TSMMutualSSL) voor meer informatie over wederzijdse (tweerichtings-) SSL.

## tsm security authorize-credential-migration

Autoriseert een Tableau-gebruiker om ingesloten referenties te migreren van een Tableau Server\-installatie naar een Tableau Cloud\-website met behulp van Content Migration Tool.Voor zowel Tableau Server als Tableau Cloud moet u een Advanced Management-licentie hebben om inhoud te migreren.Zie [Werkmappen en databronnen met ingesloten referenties migreren](https://help.tableau.com/current/server-linux/nl-nl/cmt-migration_embedded_credentials.htm) voor meer informatie.

U kunt de autorisatie annuleren via de [`tsm security cancel-credential-migrations`](#cancel-credential-migrations)\-opdracht.

### Overzicht

`tsm security authorize-credential-migration --source-site-url-namespace <Tableau Server site ID> --destination-site-url-namespace <Tableau Cloud site ID> --destination-server-url <Tableau Cloud site url> --authorized-migration-runner <username> --destination-public-encryption-key <public key>`

### Opties

\--source-site-url-namespace

Vereist.Site-ID van de Tableau Server\-site.De site-ID wordt als unieke identificatiecode voor de site gebruikt in de URL.

Een site met de naam West Coast Sales kan bijvoorbeeld west-coast-sales als site-ID hebben.

\--destination-site-url-namespace

Vereist.Site-ID van de Tableau Cloud\-site.De site-ID wordt als unieke identificatiecode voor de site gebruikt in de URL.

\--destination-server-url

Vereist.URL van de pod waarop uw Tableau Cloud\-site wordt geïmplementeerd.De URL die u opgeeft, moet een afsluitende schuine streep bevatten (`/`).

De pod wordt weergegeven in het eerste gedeelte van de site-URL nadat u zich hebt aangemeld bij Tableau Cloud.Bijvoorbeeld, `https://10az.online.tableau.com/` is de pod voor de Verenigde Staten - West (10AZ).Zie de pagina [Salesforce Trust](https://status.salesforce.com/products/tableau) voor meer informatie over pods.

\--authorized-migration-runner

Vereist.Gebruikersnaam van de Tableau Server\-gebruiker geautoriseerd om ingesloten referenties te migreren.

\--destination-public-encryption-key

Vereist.Geef de openbare sleutel op die is gegenereerd op de Tableau Cloud\-site.

\--expiration-time-in-days

Optioneel.Aantal dagen voordat de autorisatie verloopt.De standaardwaarde is 7 dagen.

**Versie:** buiten gebruik gesteld in versie 2023.1.Vanaf 2023.1.0 is deze optie niet meer geldig en wordt bij gebruik een foutmelding weergegeven.De vervalwaarde is in code vastgelegd als 7 dagen.

### Voorbeeld

In het volgende voorbeeld wordt gebruiker 'beheerder' geautoriseerd om werkmappen en gepubliceerde databronnen met ingesloten referenties te migreren van Tableau Server-site 'VoorbeeldA' naar Tableau Cloud-site 'VoorbeeldB'.De autorisatie vervalt over 9 dagen.

`tsm security authorize-credential-migration --source-site-url-namespace ExampleA --destination-site-url-namespace ExampleB --destinationServerUrl https://10ay.online.tableau.com/ --authorized-migration-runner admin --destination-public-encryption-key <public key> --expiration-time-in-days 9`

## tsm security cancel-credential-migrations

Annuleert verleende autorisaties voor het migreren van ingesloten referenties met behulp van Content Migration Tool.Zie Werkmappen en databronnen migreren met ingesloten referenties voor meer informatie.

### Overzicht

`tsm security cancel-credential-migrations --source-site-url-namespace <Tableau Server site ID>`

### Opties

\--source-site-url-namespace

Vereist.Site-ID van de Tableau Server\-site.De site-ID wordt als unieke identificatiecode voor de site gebruikt in de URL.

Een site met de naam West Coast Sales kan bijvoorbeeld west-coast-sales als site-ID hebben.

## tsm security coordination-service-internal-cert list

**Versie:** toegevoegd in versie 2026.3.0.

Geef het geconfigureerde certificaat van de coördinatieservice (ZooKeeper) weer.

### Overzicht

`tsm security coordination-service-internal-cert list [global options]`

## tsm security coordination-service-internal-cert reset

**Versie:** toegevoegd in versie 2026.3.0.

Zet de coördinatieservice (ZooKeeper) terug naar een door TSM gegenereerd, zelfondertekend certificaat.Net als bij het instellen van het certificaat wordt zo een rolling rotatie voor het hele cluster gestart.

### Overzicht

`tsm security coordination-service-internal-cert reset [global options]`

## tsm security coordination-service-internal-cert set

**Versie:** toegevoegd in versie 2026.3.0.

Stel een aangepast mTLS-certificaat in voor de coördinatieservice (ZooKeeper).Aangezien de coördinatieservice een aparte ZooKeeper-naamruimte en een rotatie in drie fasen gebruikt, is deze geconfigureerd met een eigen opdracht in plaats van met `[tsm security internal-cert set](#internal-cert-set)`.

Als u dit certificaat instelt, begint een rolling rotatie van drie fasen (dual-trust) die ongeveer 10 tot 15 minuten duurt voor het hele cluster.

**Let op**: vanwege een circulaire afhankelijkheid kan het lastig zijn om een mislukte rotatie van de coördinatieservice te herstellen en brengt het speciale herstelpad downtime met zich mee.Vanwege het grote belang van deze uitrol raden we u aan om de compatibiliteit van dit servicecertificaat eerst in een niet-productieomgeving te valideren.Zie [Interne aangepaste certificaten configureren voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/internal-certs-server.htm#recover-coordination-service-cert) voor informatie over herstelstappen.

### Overzicht

`tsm security coordination-service-internal-cert set --server-cert <file.crt> --server-key <file.key> --client-cert <file.crt> --client-key <file.key> [--server-chain <file.crt>] [--client-chain <file.crt>] [--server-passphrase <passphrase>] [--client-passphrase <passphrase>] [global options]`

### Opties

\--server-cert <file.crt>

Vereist.Geef het pad naar een geldig met PEM gecodeerd X.509-servercertificaatbestand op.

\--server-key <file.key>

Vereist.Geef het pad naar een geldig RSA- of ECC-privésleutelbestand voor de server (PKCS#1 of PKCS#8) op.

\--client-cert <file.crt>

Vereist.Geef het pad naar een geldig met PEM gecodeerd X.509-clientcertificaatbestand op.

\--client-key <file.key>

Vereist.Geef het pad naar een geldig RSA- of ECC-privésleutelbestand voor de client (PKCS#1 of PKCS#8) op.

\--server-chain <file.crt>

Optioneel.Geef het pad naar het ketenbestand voor het servercertificaat op.

\--client-chain <file.crt>

Optioneel.Geef het pad naar het ketenbestand voor het clientcertificaat op.

\--server-passphrase <passphrase>

Optioneel.De wachtwoordzin voor een versleuteld privésleutelbestand voor de server.

\--client-passphrase <passphrase>

Optioneel.De wachtwoordzin voor een versleuteld privésleutelbestand voor de client.

## tsm security custom-cert add

Deze opdracht is specifiek bedoeld voor verbindingen tussen een SMTP-server en Tableau Server.

Voegt een aangepast CA-certificaat toe aan Tableau Server.Dit certificaat wordt optioneel gebruikt om vertrouwen tot stand te brengen voor TLS-communicatie tussen een SMTP-server en Tableau Server.

Als er al een aangepast certificaat bestaat, mislukt deze opdracht.U kunt het bestaande aangepaste certificaat verwijderen met behulp van de `tsm security custom-cert delete`\-opdracht.

**Opmerking**: Het certificaat dat u met deze opdracht toevoegt, kan door andere Tableau Server-services voor TLS-verbindingen worden gebruikt.

Als onderdeel van uw noodherstelplan raden we u aan een back-up van het certificaatbestand op een veilige locatie buiten de Tableau Server te bewaren.Het certificaatbestand dat u aan Tableau Server toevoegt, worden door de clientbestandsservice opgeslagen en gedistribueerd naar andere knooppunten.Het bestand wordt echter niet opgeslagen in een herstelbare indeling.Zie [Tableau Server - Clientbestandsservice](https://help.tableau.com/current/server-linux/nl-nl/server_process_cfs.htm).

### Overzicht

`tsm security custom-cert add --cert-file <file.crt> [global options]`

### Opties

\-c, --cert-file <file.crt>

Vereist.Geef de naam op van een certificaatbestand in een geldig PEM- of DER-formaat.

## tsm security custom-cert delete

Deze opdracht is specifiek bedoeld voor verbindingen tussen een SMTP-server en Tableau Server.

Verwijdert het bestaande aangepaste certificaat van de server.Als u dit doet, kunt u een nieuw aangepast certificaat toevoegen.

### Overzicht

`tsm security custom-cert delete[global options]`

## tsm security custom-cert list

Deze opdracht is specifiek bedoeld voor verbindingen tussen een SMTP-server en Tableau Server.

Geef de details weer van het aangepaste certificaat dat wordt gebruikt voor verbindingen tussen een SMTP-server en Tableau Server.

### Overzicht

`tsm security custom-cert list[global options]`

## tsm security custom-indexandsearch-ssl add

Voeg aangepaste certificaten toe voor een indexerings- en zoekserver voor Tableau Server 2023.1 en nieuwer.De SSL-implementatie is gebaseerd op de TLS-implementatie van Opensearch.org.Zie [TLS-certificaten configureren](https://opensearch.org/docs/latest/security/configuration/tls/) (in het Engels) voor meer informatie.

\--admin <file.crt>

Vereist.

Beheerder-certificaatbestand.Geef het pad op naar een geldig PEM-gecodeerd x509-certificaat met de uitbreiding .crt.

\--admin-key <file.key>

Vereist.

Geef het pad op naar een geldig RSA- of DSA-privésleutelbestand (PKCS#8), volgens afspraak met de uitbreiding .key.

\-- ca <file.crt>

Vereist.

Vertrouwd CA-bestand.Geef het pad op naar een geldig PEM-gecodeerd x509-certificaat met de uitbreiding .crt.

\--node <file.crt>

Vereist.

Knooppunt-certificaatbestand.Geef het pad op naar een geldig PEM-gecodeerd x509-certificaat met de uitbreiding .crt.Met deze opdracht wordt dit certificaat naar elk knooppunt in het cluster gedistribueerd.Gebruik een wildcard-certificaat om de volledige reeks Distinguished Names (DN's) van knooppunten in één certificaat toe te staan.

\-- node-key <file.key>

Vereist.

Geef het pad op naar een geldig RSA- of DSA-privésleutelbestand (PKCS#8), volgens afspraak met de uitbreiding .key.

### Overzicht

`tsm security custom-indexandsearch-ssl add --node <file.crt> --admin <file.crt> --node-key <file.key> --admin-key <file.key> --ca <file.crt> [parameters] [global options]`

## tsm security custom-indexandsearch-ssl list

Geef details weer van de aangepaste certificaatconfiguratie van de indexerings- en zoekserver-SSL.

### Overzicht

`tsm security custom-indexandsearch-ssl list[global options]`

## tsm security custom-tsm-ssl disable

Schakel het aangepaste SSL-certificaat uit voor verbindingen met de TSM-controller.Keer terug naar een automatisch beheerd, zelfondertekend certificaat.

### Overzicht

`tsm security custom-tsm-ssl disable [global options]`

## tsm security custom-tsm-ssl enable

Schakel het aangepaste SSL-certificaat in voor verbindingen met TSM-beheercontroller voor Tableau Server 2023.1 en nieuwer.Als u SSL al hebt ingeschakeld en een verlopen certificaat moet updaten, gebruikt u deze opdracht.

\-cf,--cert-file <file.crt>

Vereist.

Geef het pad op naar een geldig PEM-gecodeerd x509-certificaat met de uitbreiding .crt.De onderwerpnaam op het certificaat moet overeenkomen met de hostnaam of het IP-adres van de Tableau-computer waarop de TSM-beheercontroller wordt uitgevoerd.Standaard wordt de TSM-beheercontroller uitgevoerd op het initiële knooppunt van een Tableau Server-implementatie.

\-kf,--key-file <file.key>

Vereist.

Geef het pad op naar geldig RSA- of DSA-privésleutelbestand (PKCS#8), volgens afspraak met de uitbreiding .key.Deze sleutel kan niet met een wachtwoord worden beveiligd.

\--chain-file <file.crt>

Optioneel.

Geef het pad op naar een certificaatketenbestand (.crt)

Het ketenbestand is een aaneenschakeling van alle certificaten die de certificaatketen voor het servercertificaat vormen.

Alle certificaten in het bestand moeten x509 PEM-gecodeerd zijn en het bestand moet de uitbreiding .crt hebben (niet .pem).

\--skip-validation

Optioneel

Gebruik deze optie om de rootverificatie van de certificaatautoriteit over te slaan.

### Overzicht

`tsm security custom-tsm-ssl enable --key-file <file.key> --cert-file <file.crt> [global options]`

## tsm security custom-tsm-ssl list

Geef de details van een TSM-configuratie met aangepast certificaat weer.

### Overzicht

`tsm security custom-tsm-ssl list[global options]`

## tsm security external-ssl disable

Verwijdert de bestaande SSL-configuratie-instellingen van de server en stopt met het coderen van verkeer tussen externe clients en de server.

### Overzicht

`tsm security external-ssl disable [global options]`

## tsm security external-ssl enable

Schakel certificaat- en sleutelbestanden in en specificeer deze voor SSL via externe HTTP-communicatie.

### Overzicht

`tsm security external-ssl enable --cert-file <file.crt> --key-file <file.key> [options] [global options]`

### Opties

\--cert-file <file.crt>

Vereist.Geef de naam op van een geldig PEM-gecodeerd x509-certificaat met de uitbreiding .crt.

\--key-file <file.key>

Vereist.Geef een geldig RSA- of DSA-privésleutelbestand op, volgens afspraak met de uitbreiding .key.

\--chain-file <chainfile.crt>

Geef het certificaatketenbestand (.crt) op

Voor Tableau Desktop op Mac is een certificaatketenbestand vereist.In sommige gevallen kan voor Tableau Mobile een certificaatketenbestand vereist zijn.

Sommige certificaataanbieders geven twee certificaten uit voor Apache.Het tweede certificaat is een ketenbestand, dat een aaneenschakeling is van alle certificaten die de certificaatketen voor het servercertificaat vormen.

Alle certificaten in het bestand moeten x509 PEM-gecodeerd zijn en het bestand moet de uitbreiding .crt hebben (niet .pem).

\--passphrase

Optioneel.Wachtwoordzin voor het certificaatbestand.De wachtwoordzin die u invoert, wordt in uitgeschakelde toestand gecodeerd.

**Opmerking:** als u een certificaatsleutelbestand met een wachtwoordzin maakt, kunt u de SSL-certificaatsleutel niet opnieuw gebruiken voor SAML.

\--protocols <list protocols>

Optioneel.Vermeld de versies van het Transport Layer Security (TLS)-protocol dat u wilt toestaan of niet toestaan.

TLS is een verbeterde versie van SSL.Tableau Server gebruikt TLS om verbindingen te verifiëren en te versleutelen.Geaccepteerde waarden omvatten protocolversies die door Apache worden ondersteund.Om een protocol niet toe te staan, plaatst u een minteken (-) vóór de protocolversie.

Standaardinstelling: `"all, -SSLv2, -SSLv3"`

Deze standaard staat expliciet niet toe dat clients SSL v2- of SSL v3-protocollen gebruiken om verbinding te maken met Tableau Server.We raden u echter aan ook TLS v1 en TLS v1.1 niet toe te staan.

Voordat u een specifieke versie van TLS weigert, moet u controleren of de browsers waarmee uw gebruikers verbinding maken met Tableau Server TLS v1.2 ondersteunen.Mogelijk moet u de ondersteuning voor TLSv1.1 behouden totdat de browsers zijn bijgewerkt.

Als u TLS v1 of v1.1 niet hoeft te ondersteunen, gebruikt u de volgende opdracht om TLS v1.2 toe te staan (met behulp van de waarde `all`), en SSL v2, SSL v3, TLS v1 en TLS v1.1 expliciet te weigeren.

`tsm security external-ssl enable --cert-file file.crt --key-file file.key --protocols "all -SSLv2 -SSLv3 -TLSv1 -TLSv1.1"`

## tsm security external-ssl list

Toont een lijst met instellingen gerelateerd aan de configuratie van externe SSL gateway.De lijst bevat de namen van de certificaatbestanden die in gebruik zijn, maar niet hun locatie.

### Overzicht

`tsm security external-ssl list [global options]`

## tsm security internal-cert list

**Versie:** toegevoegd in versie 2026.3.0.

Geef de geconfigureerde interne certificaten weer.Voer de opdracht uit zonder de optie `--name` om de namen van beschikbare services weer te geven.Geef `--name` op om de configuratie voor één service weer te geven.

### Overzicht

`tsm security internal-cert list [--name <service>] [global options]`

### Opties

\--name <service>

Optioneel.De naam van één interne service.Als u dit weglaat, geeft de opdracht de namen van beschikbare services weer.

## tsm security internal-cert reset

**Versie:** toegevoegd in versie 2026.3.0.

Zet één interne service terug naar een door TSM gegenereerd, zelfondertekend certificaat.Meestal is het uitvoeren van deze opdracht na een fout voldoende om de service terug te zetten naar een opgeschoonde status met een zelfondertekend certificaat.

Met deze opdracht zet u een lopende wijziging klaar.Voer `tsm pending-changes apply` uit om deze toe te passen.

### Overzicht

`tsm security internal-cert reset --name <service> [global options]`

### Opties

\--name <service>

Vereist.De naam van de interne service die opnieuw moet worden ingesteld.Voer `tsm security internal-cert list` uit om de namen van beschikbare services te zien.

## tsm security internal-cert reset-all

**Versie:** toegevoegd in versie 2026.3.0.

Zet alle interne services terug naar een door TSM gegenereerd, zelfondertekend certificaat.Meestal is het uitvoeren van deze opdracht na een fout voldoende om alle services terug te zetten naar een opgeschoonde status met een zelfondertekend certificaat.

Net als [`tsm security internal-cert set-all`](#internal-cert-set-all) wordt deze opdracht onmiddellijk uitgevoerd en wordt Tableau Server opnieuw gestart.U voert geen afzonderlijke `tsm pending-changes apply`\-opdracht uit.U kunt `--ignore-prompt` gebruiken om de bevestiging voor opnieuw starten over te slaan.

### Overzicht

`tsm security internal-cert reset-all [--exclude <targets>] [--ignore-prompt] [global options]`

### Opties

\--exclude <targets>

Optioneel.Een lijst met doelen die u wilt uitsluiten van het opnieuw instellen.Geldige doelen zijn `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService` of elke individuele servicenaam die wordt geretourneerd door `tsm security internal-cert list`.

\--ignore-prompt

Optioneel.Voer het opnieuw starten (indien nodig) uit zonder om bevestiging te vragen.

## tsm security internal-cert set

**Versie:** toegevoegd in versie 2026.3.0.

Stel een aangepast certificaat in voor één interne service.Voor mTLS-services moet u ook het clientcertificaat en de clientsleutel opgeven met de opties `--client-cert-file` en `--client-key-file`.

Met deze opdracht zet u een lopende wijziging klaar.Voer `tsm pending-changes apply` uit om deze toe te passen.

**Opmerking**: deze opdracht gebruikt de optie `--chain` om het certificaatketenbestand op te geven.De bulkopdracht [`tsm security internal-cert set-all`](#internal-cert-set-all) gebruikt `--chain-file` om hetzelfde doel te bereiken.

### Overzicht

`tsm security internal-cert set --name <service> --cert-file <file.crt> --key-file <file.key> [--chain <file.crt>] [--passphrase <passphrase>] [--client-cert-file <file.crt>] [--client-key-file <file.key>] [--client-chain <file.crt>] [--client-passphrase <passphrase>] [global options]`

### Opties

\--name <service>

Vereist.De naam van de interne service die moet worden geconfigureerd.Voer `tsm security internal-cert list` uit om de namen van beschikbare services te zien.

\--cert-file <file.crt>

Vereist.Geef het pad naar een geldig met PEM gecodeerd X.509-servercertificaatbestand op.

\--key-file <file.key>

Vereist.Geef het pad naar een geldig RSA- of ECC-privésleutelbestand (PKCS#1 of PKCS#8) op.

\--chain <file.crt>

Optioneel.Geef het pad naar het certificaatketenbestand op.Zie de [tsm security](#internal-cert-prerequisites) voor ketenvereisten.

\--passphrase <passphrase>

Optioneel.De wachtwoordzin voor een versleuteld privésleutelbestand.

\--client-cert-file <file.crt>

Vereist voor mTLS-services.Geef het pad naar een geldig met PEM gecodeerd X.509-clientcertificaatbestand op.

\--client-key-file <file.key>

Vereist voor mTLS-services.Geef het pad naar een geldig RSA- of ECC-privésleutelbestand voor de client (PKCS#1 of PKCS#8) op.

\--client-chain <file.crt>

Optioneel.Geef voor mTLS-services het pad naar het ketenbestand voor het clientcertificaat op.

\--client-passphrase <passphrase>

Optioneel.Voor mTLS-services is dit de wachtwoordzin voor een versleuteld privésleutelbestand voor de client.

### Voorbeeld

In het volgende voorbeeld stelt u een aangepast certificaat in voor de `hyper`\-service en past u vervolgens de lopende wijziging toe:

`tsm security internal-cert set --name hyper --cert-file server.crt --key-file server.key --chain chain.crt`

`tsm pending-changes apply`

## tsm security internal-cert set-all

**Versie:** toegevoegd in versie 2026.3.0.

Pas één certificaatset in een keer toe op alle interne services.Zo configureert u de 12 interne certificaattypen samen met de drie reeds bestaande subsystemen (Opslagplaats-SSL, TSM-controller-SSL en OpenSearch) voor in totaal 15 interne certificaten.

**Opmerking**: de opdracht `set-all` is handig als u hetzelfde certificaatmateriaal op alle services wilt toepassen.Vanuit beveiligingsoogpunt is het beter om elk certificaat afzonderlijk in te stellen met [`tsm security internal-cert set`](#internal-cert-set).

In tegenstelling tot `tsm security internal-cert set` wordt deze opdracht onmiddellijk uitgevoerd: deze stopt, herconfigureert en herstart Tableau Server zelf.U voert geen afzonderlijke `tsm pending-changes apply`\-opdracht uit.U kunt `--ignore-prompt` gebruiken om de bevestiging voor opnieuw starten over te slaan.

De uitrol vindt in grofweg drie groepen plaats: zakelijke services, TSM-controller en coördinatieservice.Als er halverwege een storing optreedt, stopt de uitrol op dat punt.Gebruik [`tsm security internal-cert reset-all`](#internal-cert-reset-all) om terug te keren naar een opgeschoonde staat of los het probleem op en pas de opdracht opnieuw toe.

**Opmerking**: deze opdracht gebruikt de optie `--chain-file` om het certificaatketenbestand op te geven.De opdracht [`tsm security internal-cert set`](#internal-cert-set) voor één service gebruikt `--chain` om hetzelfde doel te bereiken.

### Overzicht

`tsm security internal-cert set-all --cert-file <file.crt> --key-file <file.key> --client-cert-file <file.crt> --client-key-file <file.key> [--chain-file <file.crt>] [--passphrase <passphrase>] [--client-passphrase <passphrase>] [--exclude <targets>] [--ignore-prompt] [global options]`

### Opties

\--cert-file <file.crt>

Vereist.Geef het pad naar een geldig met PEM gecodeerd X.509-servercertificaatbestand op.Dit certificaat is gekoppeld aan de knooppunt- en servicecertificaten.

\--key-file <file.key>

Vereist.Geef het pad naar een geldig RSA- of ECC-privésleutelbestand voor de server (PKCS#1 of PKCS#8) op.

\--client-cert-file <file.crt>

Vereist.Geef het pad naar een geldig met PEM gecodeerd X.509-clientcertificaatbestand op.Dit certificaat is gekoppeld aan de ActiveMQ-client en de OpenSearch-beheerder.

\--client-key-file <file.key>

Vereist.Geef het pad naar een geldig RSA- of ECC-privésleutelbestand voor de client (PKCS#1 of PKCS#8) op.

\--chain-file <file.crt>

Optioneel.Geef het pad naar het certificaatketenbestand op.Deze keten is gekoppeld aan de OpenSearch-certificaatautoriteit.Zie de [tsm security](#internal-cert-prerequisites) voor ketenvereisten.

\--passphrase <passphrase>

Optioneel.De wachtwoordzin voor een versleuteld privésleutelbestand voor de server.

\--client-passphrase <passphrase>

Optioneel.De wachtwoordzin voor een versleuteld privésleutelbestand voor de client.

\--exclude <targets>

Optioneel.Een lijst met doelen die u wilt uitsluiten van de bewerking.Geldige doelen zijn `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService` of elke individuele servicenaam die wordt geretourneerd door `tsm security internal-cert list`.

Als u het gedeelde certificaat wilt gebruiken voor alle services op één na, sluit u die service hier uit en overschrijft u deze vervolgens door de eigen `tsm security internal-cert set`\-opdracht van de service.De laatst toegepaste opdracht bepaalt welk certificaat in gebruik is.

\--ignore-prompt

Optioneel.Voer het opnieuw starten (indien nodig) uit zonder om bevestiging te vragen.Met deze optie onderdrukt u alleen de prompt, de functie voor opnieuw starten blijft ongewijzigd.

### Voorbeeld

In het volgende voorbeeld wordt één certificaatset toegepast op alle interne services behalve de TSM-controller, zonder dat u wordt gevraagd om opnieuw op te starten:

`tsm security internal-cert set-all --cert-file server.crt --key-file server.key --client-cert-file client.crt --client-key-file client.key --chain-file chain.crt --exclude controllerSSL --ignore-prompt`

## tsm security kms set-mode aws  

Stel de KMS-modus in op AWS.

U hebt de volledige ARN-string van AWS KMS nodig.Deze tekenreeks staat in het gedeelte 'Algemene configuratie' van de AWS KMS-beheerpagina's.De ARN wordt in dit formaat weergegeven: arn:aws:kms:<region>:<account>:key/<CMK\_ID>, bijvoorbeeld: `arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567`.

Zie [AWS-sleutelbeheersysteem](https://help.tableau.com/current/server-linux/nl-nl/security_kms_aws.htm) voor meer informatie.

### Overzicht

`tsm security kms set-mode aws --key-arn "<arn>" --aws-region "<region>" [global options]`

### Opties

\--key-arn

Vereist.De `--key-arn`\-optie neemt een directe tekenreekskopie over van de ARN in de sectie 'Algemene configuratie' op de AWS KMS-beheerpagina's.

\--aws-region

Vereist.Geef een regio op zoals weergegeven in de kolom Regio in de [Amazon API Gateway-tabel](https://docs.aws.amazon.com/general/latest/gr/rande.html) (in het Engels).

### Voorbeeld

Als uw AWS KMS-instantie bijvoorbeeld wordt uitgevoerd in de regio `us-west-2`, uw rekeningnummer is `867530990073` en uw CMK-sleutel is `1abc23de-fg45-6hij-7k89-1l0mn1234567`, dan zou de opdracht zijn:

`tsm security kms set-mode aws --aws-region "us-west-2" --key-arn "arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567"`

## tsm security kms set-mode azure  

Stel de KMS-modus in op Azure Key Vault.

**Opmerking:** De KMS-modus wordt tijdens het uitvoeren van `tsm security kms status` weergegeven als 'Azure Key Vault', maar u stelt het in als 'azure'.

U hebt de naam van de Azure Key Vault en de naam van de sleutel in Azure nodig.

Zie [Azure Key Vault](https://help.tableau.com/current/server-linux/nl-nl/security_kms_azure.htm) voor meer informatie.

### Overzicht

`tsm security kms set-mode azure --key-name "<key_name>" --vault-name "<vault_name>" [global options]`

### Opties

\--key-name

Vereist.De naam van de asymmetrische sleutel die is opgeslagen in de Azure Key Vault.

\--vault-name

Vereist.Naam van de Azure Key Vault.

### Voorbeeld

Als uw Azure Key Vault bijvoorbeeld de naam `tabsrv-keyvault` heeft en uw sleutel is `tabsrv-sandbox-key01`, dan is de opdracht:

`tsm security kms set-mode azure --key-name "tabsrv-sandbox-key01" --vault-name "tabsrv-keyvault"`

## tsm security kms set-mode local  

Stel de KMS-modus in of stel deze opnieuw in op lokaal.Lokaal is de standaard KMS-modus.Zie [Tableau Server-sleutelbeheersysteem](https://help.tableau.com/current/server-linux/nl-nl/security_kms.htm) voor meer informatie.

### Overzicht

`tsm security kms set-mode local [global options]`

## tsm security kms status  

Bekijk de status van de KMS-configuratie.De geretourneerde status omvat:

- Status: OK geeft aan dat de KMS toegankelijk is via Tableau, of via het controllerknooppunt bij een installatie met meerdere knooppunten.
- Modus: Lokaal, AWS of Azure Key Vault.Geeft aan welke KMS-modus wordt gebruikt.
- Primaire versleutelingssleutel versleutelen en ontsleutelen:
    
    KMS slaat een verzameling primaire extractsleutels (MEK's) op.Elke MEK heeft:
    
    - Een ID, bijvoorbeeld 8ddd70df-be67-4dbf-9c35-1f0aa2421521
    - De status 'sleutel voor versleutelen of ontsleutelen' of 'sleutel voor alleen ontsleutelen'.Als een sleutel voor 'versleutelen of ontsleutelen' is, versleutelt Tableau Server daarmee nieuwe data.Anders wordt de sleutel alleen gebruikt voor ontsleutelen
    - Een tijdstempel voor het maken, bijvoorbeeld 'Aangemaakt op: 2019-05-29T23:46:54Z.'
    - Eerste overgang naar versleutelen en ontsleutelen: een tijdstempel die aangeeft wanneer de sleutel een versleutelings- of ontsleutelingssleutel is geworden.
    - Overgang naar alleen ontsleutelen: een tijdstempel die aangeeft wanneer de sleutel is overgeschakeld naar alleen ontsleutelen.

Andere geretourneerde waarden zijn afhankelijk van de KMS-modus.

Wanneer de KMS-modus AWS is, wordt het volgende geretourneerd:

- De ARN (ID) van de primaire sleutel van de klant (CMK).
- De regio waarin de CMK zich bevindt.
- De ID van de primaire rootsleutel (RMK) die wordt gebruikt.De RMK is een sleutel die wordt versleuteld door de CMK.Tableau Server ontsleutelt de CMK door AWS KMS aan te roepen.De RMK wordt vervolgens gebruikt om de primaire extractsleutel (MEK) te versleutelen/ontsleutelen.De RMK kan veranderen, maar er zal er maar één tegelijk zijn.

Wanneer de KMS-modus Azure Key Vault is, wordt het volgende geretourneerd:

- Vault-naam: de naam van de Azure Key Vault.
- Azure Key Vault-sleutelnaam: de naam van de sleutel in de kluis.

### Overzicht

`tsm security kms status [global options]`

## tsm security maestro-rserve-ssl disable  

Schakel de Rserve-verbinding uit.

Zie [R (Rserve)-scripts in uw flow gebruiken](https://help.tableau.com/current/prep/nl-nl/prep_scripts._R.htm#configure-rserve-server-for-tableau-server).

## tsm security maestro-rserve-ssl enable  

Configureer een verbinding tussen een Rserve-server en Tableau Server versie 2019.3 of hoger.

Zie [R (Rserve)-scripts in uw flow gebruiken](https://help.tableau.com/current/prep/nl-nl/prep_scripts._R.htm#configure-rserve-server-for-tableau-server).

### Overzicht

`tsm security maestro-rserve-ssl enable --connection-type <maestro-rserve-secure | maestro-rserve> --rserve-host <Rserve IP address or host name> --rserve-port <Rserve port> --rserve-username <Rserve username> --rserve-password <Rserve password> --rserve-connect-timeout-ms <RServe connect timeout>`

### Opties

\--connection-type

Selecteer `maestro-rserve-secure` om een beveiligde verbinding in te schakelen of `maestro-rserve` om een onbeveiligde verbinding in te schakelen.Als u `maestro-rserve-secure` selecteert, geeft u het pad naar het certificaatbestand op in de opdrachtregel.

\--rserve-host

Host

\--rserve-port

Poort

\--rserve-username

Gebruikersnaam

\--rserve-password

Wachtwoord

\--rserve-connect-timeout-ms

De verbindingstime-out in milliseconden.Bijvoorbeeld `--rserve-connect-timeout-ms 900000`.

## tsm security maestro-tabpy-ssl disable  

Schakel de TabPy-verbinding uit.

Zie [Python-scripts in uw flow gebruiken](https://help.tableau.com/current/prep/nl-nl/prep_scripts_TabPy.htm) voor meer informatie.

## tsm security maestro-tabpy-ssl enable  

Configureer een verbinding tussen een TabPy-server en Tableau Server versie 2019.3 of hoger.

Zie [Python-scripts in uw flow gebruiken](https://help.tableau.com/current/prep/nl-nl/prep_scripts_TabPy.htm) voor meer informatie.

### Overzicht

`tsm security maestro-tabpy-ssl enable --connection-type <maestro-tabpy-secure | maestro-tabpy> --tabpy-host <TabPy IP address or host name> --tabpy-port <TabPy port> --tabpy-username <TabPy username> --tabpy-password <TabPy password> --tabpy-connect-timeout-ms <TabPy connect timeout>`

### Opties

\--connection-type

Selecteer `maestro-tabpy-secure` om een beveiligde verbinding in te schakelen of `maestro-tabpy` om een onbeveiligde verbinding in te schakelen.Als u `maestro-tabpy-secure` selecteert, geeft u het certificaatbestand -cf<certificate file path> op in de opdrachtregel.

\--tabpy-host

Host

\--tabpy-port

Poort

\--tabpy-username

Gebruikersnaam

\--tabpy-password

Wachtwoord

\--tabpy-connect-timeout-ms

De verbindingstime-out in milliseconden.Bijvoorbeeld `--tabpy-connect-timeout-ms 900000`.

## tsm security regenerate-internal-tokens  

Met deze opdracht worden de volgende bewerkingen uitgevoerd:

1. Stopt Tableau Server als deze wordt uitgevoerd.
2. Genereert nieuwe interne SSL-certificaten voor de Postgres-opslagplaats, de zoekserver.
3. Genereert nieuwe wachtwoorden voor alle intern beheerde wachtwoorden.
4. Werkt alle Postgres-opslagplaatswachtwoorden bij.
5. Genereert een nieuwe versleutelingssleutel voor het beheer van assetsleutels en versleutelt de assetsleuteldata met de nieuwe sleutel.
6. Genereert een nieuwe versleutelingssleutel voor configuratiegeheimen (primaire sleutel) en versleutelt daarmee de configuratie.
7. Herconfigureert Tableau Server en werkt deze bij met al deze geheimen.Bij een gedistribueerde implementatie distribueert deze opdracht ook de herconfiguratie en updates over alle knooppunten in het cluster.
8. Genereert opnieuw een nieuwe primaire sleutel, voegt deze toe aan het primaire sleutelopslagbestand en maakt vervolgens nieuwe beveiligingstokens voor intern gebruik.
9. Start Tableau Server.

Als u van plan bent een knooppunt aan uw cluster toe te voegen nadat u deze opdracht hebt uitgevoerd, moet u een nieuw knooppuntconfiguratiebestand genereren om de tokens, sleutels en geheimen bij te werken die door deze opdracht worden gegenereerd.Zie [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_additional_nodes.htm).

Zie [Servergeheimen beheren](https://help.tableau.com/current/server-linux/nl-nl/security_secret_storage.htm) voor meer informatie over interne wachtwoorden.

### Overzicht

`tsm security regenerate-internal-tokens [options] [global options]`

### Opties

\--ignore-prompt

Optioneel.

Start opnieuw (indien nodig) zonder prompt.Deze optie onderdrukt alleen de prompt.Het heeft geen invloed op het opnieuw opstarten zelf.

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid.De standaardwaarde is 1800 (30 minuten).

## tsm security repository-ssl disable

Stop met het versleutelen van verkeer tussen de opslagplaats en andere servercomponenten, en stop met de ondersteuning voor directe verbindingen van Tableau-clients.

Hiermee verwijdert u het certificaat- en sleutelbestand dat u gebruikt.Als u een aangepast certificaat gebruikt (een optie vanaf versie 2026.2.0)

Vanaf versie 2026.2.0 worden met deze opdracht zowel het aangepaste certificaat als het sleutelbestand verwijderd als u een aangepast SSL-certificaat en sleutel gebruikt voor versleutelde communicatie met de opslagplaats.Als u de SSL-opslagplaats opnieuw wilt inschakelen, moet u de bestanden opnieuw aanleveren.

### Overzicht

`tsm security repository-ssl disable [global-options]`

## tsm security repository-ssl enable

Met deze opdracht werd SSL-versleuteling ingeschakeld voor communicatie met de PostgreSQL-opslagplaats.Het gebruik en het gedrag van de opdracht zijn afhankelijk van uw versie van Tableau Server.

### Versies tot en met 2025.3.x

- Lokale opslagplaats
    
    Als de opslagplaats lokaal is, gebruikt u deze opdracht om SSL-versleuteling in te schakelen en om de `.crt`\- en `.key`\-bestanden van de server te genereren die worden gebruikt voor versleuteld verkeer tussen de Postgres-opslagplaats en andere servercomponenten.
- Externe opslagplaats
    
    Bij gebruik van een externe opslagplaats zorgt de opdracht ervoor dat de `.crt`\- en `.key`\-bestanden van de server worden geïmporteerd. Hiermee wordt het verkeer tussen de externe PostgreSQL-opslagplaats en Tableau Server-componenten versleuteld.

Als u dit inschakelt, heb u ook de mogelijkheid om SSL in te schakelen via directe verbindingen van Tableau-clients naar de server.

### Versie 2026.2.0 of hoger

Naast de hierboven beschreven opdrachtfunctionaliteit hebt u vanaf versie 2026.2.0 ook de mogelijkheid om een aangepast certificaat op te geven door het pad naar een geldig PEM-gecodeerd x509-certificaatbestand en een sleutelbestand op te nemen.Als u een aangepast certificaat gebruikt, kunnen de opties voor de opslagplaats-SSL niet worden gewijzigd in de TSM-webinterface.Zie de [Opties](#RepoEnable-Options) voor meer informatie over hoe u Tableau kunt configureren voor het gebruik van een aangepast certificaat voor een opslagplaats-SSL.

### Overzicht

`tsm security repository-ssl enable [options] [global options]`

### Opties

\-i, --internal-only

Optioneel.Deze optie wordt alleen gebruikt als de opslagplaats lokaal is voor Tableau Server.Deze optie mag niet worden gebruikt voor Tableau Server die is geconfigureerd met een externe opslagplaats.

Wanneer deze is ingesteld op `--internal-only`, gebruikt Tableau Server SSL tussen de opslagplaats en andere servercomponenten, en wordt SSL ondersteund, maar is SSL niet vereist voor directe verbinding via **tableau**\- of **readonly**\-gebruikers.

Als deze optie niet is ingesteld, vereist Tableau Server SSL voor verkeer tussen de opslagplaats en andere servercomponenten, evenals voor directe verbindingen vanaf Tableau-clients (voor verbindingen via **tableau**\- of **readonly**\-gebruikers).

Wanneer u deze optie opgeeft, moet u ook de stappen uitvoeren die worden beschreven in [Postgres SSL configureren om directe verbindingen van clients toe te staan](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_direct_cx.htm).

\-c, --certificate

Optioneel.Het gedrag van deze optie is afhankelijk van uw versie van Tableau Server:

- Versie 2021.4.0 tot 2025.3.x: deze optie is alleen van toepassing op Tableau Server geconfigureerd met een an externe opslagplaats en kan worden gebruikt om SSL-verbindingen na de installatie in of uit te schakelen.Met deze optie kunt u het gebruik van SSL/TSL-verbindingen tussen Tableau Server en de externe opslagplaats inschakelen.Wanneer u deze optie gebruikt, geeft u het volledige pad naar het SSL-certificaatbestand op, inclusief de bestandsnaam voor de externe opslagplaats.Dit bestand is hetzelfde als het bestand dat wordt gebruikt bij het inschakelen van de externe opslagplaats.
- Versies 2026.2.x en later: deze optie is van toepassing op zowel installaties in de interne opslagplaats als in de externe opslagplaats en kan na de installatie worden gebruikt om SSL-verbindingen in of uit te schakelen.Deze optie kan ook worden gebruikt om een aangepast certificaat op te geven wanneer u ook het volledige pad naar het SSL-certificaatbestand opneemt, inclusief de bestandsnaam, en de optie `--key-file` gebruikt om het RSA- of DSA-privésleutelbestand op te geven dat aan het certificaat is gekoppeld.

\--key-file

Toegevoegd in versie 2026.2.0

Optioneel.Geef een geldig RSA- of DSA-privésleutelbestand op met de extensie `.key`.Gebruik dit in combinatie met de optie `--certificate` om een aangepast SSL-certificaat op te geven.

\--passphrase

Toegevoegd in versie 2026.2.0

Optioneel.Sleutelbestanden kunnen desgewenst met een wachtwoordzin worden beveiligd.Controleer of het bijbehorende cryptografische algoritme wordt ondersteund door de versie van Tableau Server die u gebruikt.Tableau Server gebruikt OpenSSL om met een wachtwoord beveiligde sleutelbestanden te openen.

\--chain-file

Toegevoegd in versie 2026.2.0

Optioneel.Indien van toepassing, geeft u het pad op naar een geldig certificaatketenbestand dat het servercertificaat bevat, gevolgd door de tussenliggende CA-certificaten.

## tsm security repository-ssl get-certificate-file

Haal het openbare certificaatbestand op dat wordt gebruikt voor SSL-communicatie met de Tableau-opslagplaats.Het certificaatbestand wordt automatisch gedistribueerd naar interne clients van de opslagplaats in het Tableau Server-cluster.Om externe clients in staat te stellen via SSL verbinding te maken met de opslagplaats, moet u het openbare certificaatbestand naar elke client kopiëren.

Vanaf versie 2026.2.0 wordt met deze opdracht ook het openbare certificaat opgehaald wanneer aangepaste opslagplaatscertificaten zijn ingeschakeld.

Deze opdracht werkt alleen voor Tableau Server die een lokale opslagplaats gebruikt en resulteert in een fout wanneer Tableau Server wordt geconfigureerd met een externe opslagplaats.

### Overzicht

`tsm security repository-ssl get-certificate-file [global-options]`

### Opties

\-f, --file

Vereist.

Volledig pad en bestandsnaam (met de extensie `.cert`) waar het certificaatbestand moet worden opgeslagen.Als er een duplicaatbestand bestaat, wordt dit overschreven.

## tsm security repository-ssl list

Retourneert de bestaande SSL-configuratie van de opslagplaats (Postgres).

### Overzicht

`tsm security repository-ssl list [global-options]`

## tsm security rotate-coordination-service-secrets

**Versie:** Toegevoegd in versie 2022.1

Genereert nieuwe certificaten, sleutels en vertrouwensarchieven die door de Coördinatieservice worden gebruikt voor beveiligde verbindingen.

### Overzicht

`tsm security rotate-coordination-service-secrets [options][global options]`

### Opties

\--coord-svc-restart-timeout <seconds>

Optioneel.

Wacht het opgegeven aantal seconden totdat de Coördinatieservice opnieuw is opgestart.Standaard: 1.200 (20 minuten).

\--ignore-prompt

Optioneel.

Start opnieuw (indien nodig) zonder prompt.

\--request-timeout <seconds>

Optioneel.

Wacht gedurende het opgegeven aantal seconden totdat de opdracht is voltooid.Standaard: 1.800 (30 minuten).

## Algemene opties

\-h, --help

Optioneel.

Toon de opdracht help.

\-p, --password <password>

Vereist, samen met `-u` of `--username` als er geen sessie wordt uitgevoerd.

Geef het wachtwoord op voor de gebruiker die wordt opgegeven in `-u` of `--username`.

Als het wachtwoord spaties of speciale tekens bevat, plaatst u deze tussen aanhalingstekens:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.