---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4ce76f3cb5e340e569165a5225b5b911df81f19e402e989bb91767273333cbf
title: Installieren von Tableau Server mit externem PostgreSQL-Repository
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_external_repo_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_external_repo_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa3b597cd29e331e0591f3601822456efd634f102b927f35b25be69eb0ea6165
description: Install Tableau Server with an external PostgreSQL repository.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Tableau Server mit externem PostgreSQL-Repository

Diese Themenseite beschreibt, wie Sie Tableau Server installieren und konfigurieren, um einen externen Dienst für Tableau Server Repository zu verwenden.

## Vor der Installation

- Advanced Management muss auf Ihrem Tableau Server aktiviert sein.Weitere Informationen zu Advanced Management finden Sie unter [Über Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/de-de/itm_intro.htm).
- Ihre Tableau Server-Umgebung muss eine der folgenden sein:
    
    - Öffentliche Cloud-Services:
        - AWS Cloud Service.Weitere Informationen über Tableau Server-Installationen auf AWS finden Sie unter [Installieren von Tableau Server in Amazon Web Services](https://help.tableau.com/current/server-linux/de-de/ts_aws_welcome.htm).
        - Azure-Clouddienste.Weitere Informationen zur Tableau Server-Installationen auf AWS finden Sie unter [Installieren von Tableau Server auf Microsoft Azure](https://help.tableau.com/current/server/de-de/ts_azure_welcome.htm).
        - Google Cloud-Dienste.Weitere Informationen über Tableau Server-Installationen auf der Google Cloud finden Sie unter [Installieren von Tableau Server für das Gesundheitswesen auf der Google Cloud Platform](https://help.tableau.com/current/server/de-de/ts_gcp_welcome.htm).
    - Lokal: Dies ist Tableau Server, der auf der Hardware in Ihrer Organisation oder Ihrem Unternehmen und nicht in einer öffentlichen Cloud ausgeführt wird.
- Sie müssen über eine installierte und einsatzbereite Instanz der PostgreSQL-Datenbank verfügen.Sie benötigen außerdem den Endpunkt PostgreSQL-Datenbankinstanz.
    
    - Tableau Server auf **AWS**
        - Befolgen Sie für eine vollständig verwaltete Serveroption mit Amazon RDS die Anweisungen unter [Erstellen einer PostgreSQL-Datenbankinstanz auf dem AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_RDS.htm).
        - Für eine selbstverwaltete Serveroption: Verwenden Sie AWS EC2 und [Erstellen einer PostgreSQL-Datenbank als eigenständige Installation](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm).
    - Tableau Server auf **Azure:**
        - Für eine vollständig verwaltete Serveroption mit Azure DB siehe [Erstellen einer Azure Database-PostgreSQL-Instanz in Azure](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_Azure.htm).
        - Verwenden Sie für einen selbstverwalteten Server eine Azure-VM und [Erstellen einer PostgreSQL-Datenbank als eigenständige Installation](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm).
    - Tableau Server in **Google Cloud**:
        - Befolgen Sie für eine vollständig verwaltete Serveroption mit einer Google Cloud-PostgreSQL-Instanz die Anleitung unter [Erstellen einer PostgreSQL-Instanz in Google Cloud](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_gcp.htm).
        - Verwenden Sie für eine selbstverwaltete Serveroption eine Google Cloud-VM und [Erstellen einer PostgreSQL-Datenbank als eigenständige Installation](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm).[Erstellen einer PostgreSQL-Datenbank als eigenständige Installation](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm)
    - Lesen Sie bei lokaler Installation [Erstellen einer PostgreSQL-Datenbank als eigenständige Installation](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm).[Erstellen einer PostgreSQL-Datenbank als eigenständige Installation](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm)
- Herunterladen des SSL-Zertifikats:
    
    Sichere Verbindungen zwischen Tableau Server und dem externen Repository sind **nicht** erforderlich, werden jedoch empfohlen.
    
    Wenn Sie SSL-Verbindungen für die Kommunikation zwischen Tableau Server und dem externen Repository einrichten möchten, gehen Sie wie folgt vor:
    
    - Amazon RDS: Siehe [Verwenden von SSL zum Verschlüsseln der Verbindung zu einer DB-Instanz](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - Azure-Datenbank für PostgreSQL: Siehe [Konfigurieren der TLS-Konnektivität in Azure Database for PostgreSQL (Einzelserver)](https://docs.microsoft.com/de-de/azure/postgresql/concepts-ssl-connection-security).
    - Google Cloud-Datenbank: Siehe [SSL/TLS-Zertifikate konfigurieren](https://cloud.google.com/sql/docs/postgres/configure-ssl-instance#enforcing-ssl)
    - Eigenständige PostgreSQL-Datenbank: Das CA-Zertifikat, das Sie zum Konfigurieren von SSL für die Datenbank verwendet haben, sollte auf den Tableau Server-Anfangsknoten kopiert werden.Weitere Informationen zum Konfigurieren von SSL für Ihre PostgreSQL-Datenbank finden Sie unter [Konfigurieren von SSL](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm#configure-ssl).

## Installieren und Konfigurieren von Tableau Server

### Schritt 1: Erstellen einer geografischen Hierarchie

Erstellen Sie eine .json-Datei mit den folgenden Konfigurationseinstellungen:

{
 "flavor":"<flavor name>",
 "masterUsername":"<admin user name>",
 "masterPassword":"<password>", 
 "host":"<instance host name>",
 "port":5432
}

- **Flavor:** Dies ist die Art des externen Dienstes, den Sie für das Tableau Server-Repository verwenden werden.
    
    - Amazon RDS: Verwenden Sie "rds"
    - Azure-Datenbank: Verwenden Sie "azure"
    - Google Cloud-Datenbank: Verwenden Sie "gcp"
    - Eigenständige PostgreSQL-Datenbank: Verwenden Sie "generic"
- **masterUsername:**
    
    - Amazon RDS: Verwenden Sie "rails" für den Benutzernamen.Dies ist der Benutzer, den Sie beim Anlegen der RDS-Instanz angegeben haben.
        
        > [!IMPORTANT]
        > 
        > Sie müssen "rails" als masterUsername verwenden.Dies ist erforderlich, damit das externe Repository ordnungsgemäß mit Tableau Server arbeiten kann.
    - Azure Database, Google Cloud-PostgreSQL-Instanz oder eigenständige PostgreSQL-Datenbank: Wählen Sie einen Benutzernamen aus, der Ihren Anforderungen entspricht.Es wird empfohlen, **postgres** als Administratorbenutzernamen zu verwenden.Wenn Sie einen anderen Benutzernamen verwenden möchten, stellen Sie sicher, dass der Benutzername nicht mit **pg** oder **azure** beginnt.Der Benutzername darf auch nicht **rails**, **tblwgadmin, tableau, readonly** oder **tbladminviews** sein.
- **masterPassword:** Das ist das gleiche Kennwort, das Sie beim Erstellen der PostgreSQL-Datenbankinstanz angegeben haben.
- **host:** Das ist der Endpunkt Ihrer PostgreSQL-Datenbankinstanz.
- **port:** Der Datenbank-Port, den Sie beim Erstellen der PostgreSQL-Datenbankinstanz angegeben haben.

### Schritt 2: Tableau Server installieren und das externe Repository konfigurieren

**TSM CLI nutzen:**

1. [Installieren und Initialisieren von TSM](https://help.tableau.com/current/server-linux/de-de/setup.htm): Folgen Sie den in diesem Thema aufgeführten Verwenden der TSM-Befehlszeile\-Anweisungen und führen Sie die Schritte 1–5 aus, mit denen das Einrichtungsprogramm ausgeführt und TSM installiert wird.
2. [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate.htm): Geben Sie im Aktivierungsschritt den Tableau Server-Schlüssel und den Advanced Management\-Schlüssel an.Sie müssen den folgenden Befehl zweimal ausführen, zuerst mit dem Tableau Server-Lizenzschlüssel und dann mit dem Advanced Management Lizenzschlüssel:
    
    `tsm licenses activate -k <product key>`
3. [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/current/server-linux/de-de/config_general.htm): Folgen Sie den Verwenden der TSM-Befehlszeile\-Anweisungen, die in dem Thema zum Konfigurieren der Einstellungen für den Primärknoten aufgeführt sind.
    
    > [!IMPORTANT]
    > 
    > Wichtig!Führen Sie den Schritt **Initialisieren und Starten von Tableau Server** nicht aus, wenn Sie den ursprünglichen Knoten konfigurieren. Nachdem Sie die anderen Schritte im Thema [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/current/server-linux/de-de/config_general.htm) abgeschlossen haben, kehren Sie zu dieser Seite zurück, und befolgen Sie die restlichen Anweisungen.
4. Konfigurieren Sie Tableau Server so, dass das externe Repository verwendet wird, indem Sie die folgenden Befehle verwenden:

- Geben Sie die Einstellungen für das externe Repository anhand der .json-Datei an, die Sie im vorherigen Schritt erstellt haben:
    
    `tsm topology external-services repository enable -f <filename>.json -c <ssl certificate file>`
    
    Die .json-Datei ist die Datei, die Sie im ersten Schritt mit den Konfigurationseinstellungen erstellt haben.
    
    **Hinweis:** Das SSL-Zertifikat wird nur benötigt, wenn Sie verschlüsselte Verbindungen zwischen Tableau Server und dem externen Repository verwenden.Wenn dies für Sie nicht zwingend erforderlich ist, müssen Sie die Option "--no-ssl" angeben.In diesem Fall würde der TSM-Befehl wie folgt aussehen:  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`
- Übernehmen Sie die Änderungen:
    
    `tsm pending-changes apply`

### Schritt 3: Abschluss der tsm Initialisierung

So initialisieren und starten Sie Tableau Server:

`tsm initialize --start-server --request-timeout 1800`

### Schritt 4: Abschluss der Installation

[Hinzufügen eines Administratorkontos](https://help.tableau.com/current/server-linux/de-de/startup.htm) und schließen Sie die Installation ab.

## Wer kann dies tun?

Tableau Server-Administratoren können Tableau Server installieren und konfigurieren.