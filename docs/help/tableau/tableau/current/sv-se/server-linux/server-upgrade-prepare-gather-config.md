---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd44679f595f830f6961e8bcba304b980d23ce8863c494c92ff802ee291c9bd3
title: Serveruppgradering – Samla konfigurationsinformation
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server-upgrade-prepare-gather-config.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server-upgrade-prepare-gather-config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4dc83fb00e955c7b47e2c88988ae7b40e566e01f5310c8e132956a9e604a724d
description: Gather configuration details before a Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – Samla konfigurationsinformation

nästan alla konfigurationsdata sparas om du kör en uppgradering på plats (maskinvaran uppdateras inte som en del av uppgraderingen). Du behöver inte samla all konfigurationsinformation i det här fallet. Vi rekommenderar dock att du samlar in informationen enligt beskrivningen i detta ämne. Om uppgraderingen misslyckas har du i vilket fall en post med all konfigurationsinformation, om du behöver utföra en återställning. I vilket fall som helst kan du använda den konfigurationsinformation som samlats in för att kontrollera uppgraderingen när den är klar.

## Ta skärmdumpar

Ett relativt snabbt sätt att fånga den grundläggande konfigurationsinformationen är att ta skärmdumpar av TSM:s webbgränssnittssidor och administrationsdelen av Tableau Server.

Klicka dig igenom alla synliga sidor och ta skärmdumpar:

- [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm)
- [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/current/server-linux/sv-se/sign_in_server_admin.htm)

## Registrera objekträkningar

När du är i administrationsdelen av Tableau Server måste du räkna och registrera detta på varje plats:

- Projekt, arbetsböcker, vyer och datakällor
- Användare och grupper

## Registrera brandväggskonfigurationen

Om du har konfigurerat en lokal brandvägg för Tableau Server på Linux, är det en bra idé att kopiera konfigurationen för dina poster.

Vår konfigurationsdokumentation beskriver hur man använder [Firewalld](http://www.firewalld.org/) för att konfigurera brandväggen på driftsättningar av Tableau Server med enkel nod och med flera noder, som körs på RHEL/CentOS-driftsättningar. Läs mer i [Konfigurera en lokal brandvägg](https://help.tableau.com/current/server-linux/sv-se/config_firewall_linux.htm).

Kör följande kommando för att hämta brandväggskonfigurationen:

sudo firewall-cmd --list-all

## Kontrollera giltighetsdatum för TSM-styrenhetens certifikat

Kontrollera att TSM-styrenhetens certifikat fortfarande är giltigt.

Så här kontrollerar du giltighetsdatum för TSM-styrenhetens SSL-certifikat:

1. Öppna en terminalsession.
2. Skriv följande kommandon för att visa certifikatets giltighetsdatum:
    
    openssl s\_client -connect <tsm\_servername>:8850
    
    echo | openssl s\_client -connect <tsm\_servername>:8850 2>/dev/null | openssl x509 -noout -dates
3. Om certifikatet har gått ut kan du [öppna ett ärende](https://www.tableau.com/sv-se/support/case) med vårt supportteam, så ger de dig vägledning.

## Samla in resursfiler

Många av de stödda filer (certifikat, IdP-metadata, logotyper o.s.v.) som du laddar upp till Tableau Server är inte tillgängliga med TSM, efter att du har laddat upp dem. Filer som laddas upp och hanteras av klientfiltjänsten byter namn och döljs innan de distribueras över driftsättningen. Den här processen omvandlar även filattributen som krävs för Tableau-tjänsterna till parametrar. Detta har medfört att filter inte kartläggs till en enskild filplats i filsystemet för följande filer. Om du har laddat upp någon av följande filer, se till att ha kopior av dem sparade någon annanstans än på datorn som kör Tableau Server:

- SAML-certifikatfil
- SAML-nyckelfil
- SAML IdP-metadatafil
- OpenID.static.file
- Kerberos.keytab-fil
- LDAP Kerberos keytab-fil
- LDAP Kerberos conf-fil
- Ömsesidig SSL-certifikatfil
- Ömsesidig SSL-återkallningsfil
- Anpassningsfil för rubriklogotyp
- Anpassningsfil för inloggningslogotyp
- Anpassningsfil för kompakt logotyp

## Samla in anpassad konfigurationsinformation

Viss konfigurationsinformation visas inte på TSM- eller Tableau Server-webbsidorna. Det här avsnittet innehåller konfigurationsinformation som du kan behöva samla in, beroende på hur du har anpassat Tableau-driftsättningen.

### Säker SMTP

Du måste registrera de TLS-relaterade konfigurationer som inte ingår i e-postserverns konfiguration av TSM Web UI, om du har konfigurerat TLS för Tableau Server.

För att samla in TLS-relaterade konfigurationer måste du köra `tsm configuration get` med följande nyckelvärden:

- `svcmonitor.notification.smtp.ssl_enabled`
- `svcmonitor.notification.smtp.ssl_required`
- `svcmonitor.notification.smtp.ssl_check_server_identity`
- `svcmonitor.notification.smtp.ssl_trust_all_hosts`
- `svcmonitor.notification.smtp.ssl_ciphers`
- `svcmonitor.notification.smtp.ssl_versions`

För att till exempel hämta listan över chiffer som är konfigurerade för SMTP TLS, måste du köra följande kommando:

tsm configuration get -k svcmonitor.notification.smtp.ssl\_ciphers

Du hittar mer information om var och en av nycklarna ovan i avsnittet TSM CLI i [Konfigurera SMTP-inställningar](https://help.tableau.com/current/server-linux/sv-se/config_smtp.htm).

### Analystillägg

Du måste registrera konfigurationsinformationen, om du har konfigurerat analystillägg (tidigare kallade ”externa tjänster”). Uppgradering till Tableau Server 2020.2 eller senare tar bort hela konfigurationen för den här funktionen.

Kör följande kommando för att hämta konfigurationen för analystillägg från Tableau Server, från version 2019.1 till 2020.1:

tsm security vizql-extsvc-ssl list

Om du vill hämta lösenordet som lagras för analystilläggsanslutningen (i förekommande fall) kör du följande tsm-kommando:

tsm configuration get -k vizqlserver.rserve.password

Du bör också ha en kopia av certifikatet för analystillägg, om du har konfigurerat SSL.

### Extern lagringsplats

Detta gäller endast om du använder konfigurationen för extern lagringsplats med Tableau Server. Läs mer i [Extern Tableau Server-lagringsplats](https://help.tableau.com/current/server-linux/sv-se/server_external_repo.htm) om du är osäker på om detta gäller dig.

Om du använder en extern lagringsplats kan du behöva vidta ytterligare steg vid uppgradering.

- **Ingen versionsförändring** – om det inte finns någon versionsförändring i PostgreSQL krävs inga speciella åtgärder.
- **Mindre versionsförändring** – om det finns en mindre versionsförändring i PostgreSQL måste den externa lagringsplatsen uppgraderas innan du uppgraderar Tableau Server. I de flesta fall finns det metoder på plats för att göra det. Metoden som används beror på platsen där lagringsplatsen finns och ligger utanför omfattningen av den här dokumentationen.
- **Stor versionsförändring** – om det finns en större versionsförändring i PostgreSQL måste du följa stegen som beskrivs i [Uppgradera Tableau Server med en extern lagringsplats för en ny huvudversion av PostgreSQL](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_upgrade_postgres.htm).
    
    Stegen inkluderar:
    
    1. Skapa en ny instans av PostgreSQL-databasen. Mer information finns i:
        - [Skapa en PostgreSQL-databasinstans på AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_RDS.htm)
        - [Skapa en Azure Database PostgreSQL-instans på Azure](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_Azure.htm)
        - [Skapa en PostgreSQL-instans på Google Cloud](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_gcp.htm)
        - [Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm)
    2. Skapa en konfigurationsfil och ladda ner SSl-certifikatfilen för den nya instans som du har skapat i steg 1.
    
    Under uppgraderingen måste du peka till Tableau Server för den nya instansen med konfigurationsfilen. Uppgraderingen migrerar innehållet från den nuvarande externa lagringsplatsen till den nya instansen. Mer information finns i [Uppgradera Tableau Server med en extern lagringsplats för en ny huvudversion av PostgreSQL](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_upgrade_postgres.htm).

### Extern fillagring

Det krävs inga speciella steg, åtgärder eller konfigurationer när Tableau Server konfigurerad med extern fillagring uppgraderas. Tableau Server kan uppgraderas med den normala proceduren.

### Anpassning av port

Du måste du registrera de ändringar du har gjort, om du har ändrat det dynamiska portintervallet eller har konfigurerat portar manuellt för Tableau Server.

Kör följande kommando:

tsm topology list-ports

Mer information finns i [Tableau Services Manager-portar](https://help.tableau.com/current/server-linux/sv-se/ports.htm).

Fortsätt till [Serveruppgradering – Verifiera licensstatus](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-prepare-verify-licensing.htm)